/* 브라우저 동작 검사: node tools/smoke.cjs (playwright 필요). 외부 서비스는 가짜로 대체 */
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const SHOTS = process.env.SHOTS || ""; // 폴더를 주면 휴대폰 크기 화면을 저장
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png" };
global.window = {};
["data.js", "packs.js", "basics.js", "stories.js"].forEach((f) => require(path.join(ROOT, f)));
const DATA = window.HABLA_DATA;
let bad = 0;
const ok = (c, m) => { console.log(c ? "ok  " : "FAIL", m); if (!c) bad++; };
const DAY1 = "2027-03-01", DAY2 = "2027-03-02", DAY3 = "2027-03-03";

// 가짜 Gemini. mode[모델] = 상태 코드 | "hang"(응답 없음) | "no-thinking"(thinkingConfig가 있으면 400) | "bad-key"
async function gemini(p, mode) {
  const g = { mode, calls: [], urls: [], keys: [] };
  await p.route("**/generativelanguage.googleapis.com/**", (r) => {
    const q = r.request(), url = q.url();
    if (q.method() === "OPTIONS") return r.continue();
    g.urls.push(url);
    g.keys.push(q.headers()["x-goog-api-key"]);
    if (q.method() === "GET") return r.fulfill({ json: { models: ["gemini-3.5-flash-lite", "gemini-9-flash", "gemini-3.6-flash", "gemini-3.8-flash"].map((n) => ({ name: "models/" + n, supportedGenerationMethods: ["generateContent"] })) } });
    const model = url.match(/models\/([^:]+):/)[1], thinking = q.postDataJSON().generationConfig.thinkingConfig, m = g.mode[model];
    g.calls.push({ model, thinking });
    if (m === "hang") return;
    if (m === "bad-key") return r.fulfill({ status: 400, json: { error: { message: "API key not valid: SECRET-KEY" } } });
    if (m === "no-thinking" && thinking) return r.fulfill({ status: 400, json: { error: { message: "Thinking level is not supported" } } });
    if (typeof m === "number") return r.fulfill({ status: m, json: { error: { message: "x" } } });
    r.fulfill({ json: { candidates: [{ content: { parts: [{ text: '{"ok":true,"replyEs":"Hola","replyKo":"안녕"}' }] } }] } });
  });
  return g;
}

function fakes([state, settings]) {
  if (window !== window.top) return;
  if (state && !localStorage["habla.v2.state"]) localStorage["habla.v2.state"] = JSON.stringify(state);
  if (!localStorage["habla.settings.v1"]) localStorage["habla.settings.v1"] = JSON.stringify(settings);
  class Rec { start() { window.__rec = this; } stop() {} }
  window.SpeechRecognition = window.webkitSpeechRecognition = Rec;
  // 가짜 유튜브 플레이어: yt.at으로 재생 위치를, yt.end()로 재생 끝을 흉내 낸다
  window.yt = { at: 0, len: 100, log: [], end: () => yt.on.onStateChange({ data: 0 }) };
  window.YT = { Player: class { constructor(m, o) { yt.on = o.events; yt.opt = o; yt.at = o.playerVars.start || 0; setTimeout(() => o.events.onReady()); } setPlaybackRate() {} getCurrentTime() { return yt.at; } getDuration() { return yt.len; } seekTo(t) { yt.at = t; yt.log.push("seek" + t); } playVideo() {} pauseVideo() { yt.log.push("pause"); } destroy() {} } };
  window.say = (t) => { const r = [{ transcript: t }]; r.isFinal = false; window.__rec.onresult({ results: [r] }); };
}

(async () => {
  const server = http.createServer((q, r) => {
    let f = path.join(ROOT, path.normalize(decodeURIComponent(new URL(q.url, "http://x").pathname)));
    if (f.endsWith(path.sep)) f += "index.html";
    fs.readFile(f, (e, d) => { r.statusCode = e ? 404 : 200; r.setHeader("content-type", TYPES[path.extname(f)] || "text/plain"); r.end(d); });
  });
  await new Promise((r) => server.listen(0, r));
  const url = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch();

  const run = async (name, state, fn, opts = {}) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block", timezoneId: "Asia/Seoul", deviceScaleFactor: SHOTS ? 2 : 1 });
    await ctx.route((u) => u.hostname !== "localhost", (r) => r.abort());
    if (opts.videos) await ctx.route("**/videos.js*", (r) => r.fulfill({ contentType: "text/javascript", body: opts.videos }));
    await ctx.addInitScript(fakes, [state, { autoAdvance: false, autoPlayPartner: false, apiKey: "", ...(opts.en ? {} : { lang: "ko" }), ...opts.settings }]);
    const p = await ctx.newPage(), errs = [];
    p.setDefaultTimeout(5000);
    p.on("pageerror", (e) => errs.push(e.message + (e.stack.match(/app\.js[^)\s]*/) || [""])[0]));
    p.on("dialog", (d) => d.accept());
    const h = {
      day: (d) => p.clock.setFixedTime(new Date(`${d}T10:00:00+09:00`)),
      load: () => p.goto(url, { waitUntil: "domcontentloaded" }),
      state: () => p.evaluate(() => JSON.parse(localStorage["habla.v2.state"])),
      item: () => p.evaluate(() => { const s = JSON.parse(localStorage["habla.v2.progress"] || "null"); return s && s.items[s.idx]; }),
      shot: async (n, full) => { if (SHOTS) await p.screenshot({ path: path.join(SHOTS, n + ".png"), fullPage: !!full }); },
      type: async (t) => { if (await p.isVisible("#modeSwitch")) await p.click("[data-mode=type]"); await p.fill("#answerInput", t); await p.click("#checkBtn"); },
      choose: (t) => p.evaluate((x) => [...document.querySelectorAll(".vocab-choice-btn")].find((b) => b.textContent === x).click(), t),
      build: (es) => p.evaluate((words) => words.forEach((w) => [...document.querySelectorAll("#tilePoolZone .tile-chip:not(.used)")].find((b) => b.textContent === w).click()), es.split(/\s+/)),
      // 화면에 보이는 한글을 모은다 (언어 고르기 칸은 빼고)
      hangul: () => p.evaluate(() => {
        const H = /[가-힣]/, out = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const shown = (e) => e && e.getClientRects().length && !e.closest("#langSelect, label[for=langSelect], script");
        while (w.nextNode()) if (H.test(w.currentNode.nodeValue) && shown(w.currentNode.parentElement)) out.push(w.currentNode.nodeValue.trim());
        document.querySelectorAll("[title],[aria-label],[placeholder]").forEach((e) => ["title", "aria-label", "placeholder"].forEach((a) => { if (H.test(e.getAttribute(a) || "")) out.push(e.getAttribute(a)); }));
        return out;
      }),
      solve: async (it) => {
        if (it.choices) await h.choose(it.correct || it.answerEs);
        else if (it.pairs) await p.evaluate((pairs) => pairs.forEach((x) => { [["es", x.es], ["ko", x.ko]].forEach(([s, t]) => [...document.querySelectorAll(`.match-btn[data-side=${s}]`)].find((b) => b.textContent === t && !b.disabled).click()); }), it.pairs);
        else if (it.mode === "tiles") { await h.build(it.answerEs); await p.click("#checkBtn"); }
        else await h.type(it.answerEs);
      },
      // 지금 레슨을 끝까지 정답으로 진행하고 나온 문제 유형을 돌려준다
      walk: async (each) => {
        const types = [];
        for (let i = 0; i < 60 && !(await p.isVisible("#summaryView")) && !(await p.isVisible("#freeTalkArea")); i++) {
          const it = await h.item();
          types.push(it.phaseType);
          if (each) await each(it, i);
          if (it.phaseType === "story") { await p.click("#storyNextBtn"); continue; }
          await h.solve(it);
          await p.click("#nextBtn");
        }
        return types;
      },
      talk: async (n) => { for (let i = 0; i < n; i++) { await p.fill("#ftInput", "Hola, muy bien"); await p.click("#ftSendBtn"); await p.waitForFunction((k) => document.querySelectorAll(".bubble.user").length === k && !document.querySelector("#ftSendBtn").disabled, i + 1); } }
    };
    try { await h.day(DAY1); await h.load(); await fn(p, h); } catch (e) { ok(false, `${name}: ${e.message.split("\n")[0]}`); }
    ok(!errs.length, `${name}: 오류 없음 ${[...new Set(errs)]}`);
    await ctx.close();
  };

  const allDone = Object.fromEntries([...DATA.basics.map((x) => x.id), ...DATA.days.map((x) => x.day), ...DATA.packs.map((x) => x.id)].map((k, i) => [k, `2026-0${1 + (i % 9)}-10`]));

  await Promise.all([
    run("하루 루틴과 다음 날 보너스", null, async (p, h) => {
      await h.shot("01-home", false);
      ok((await p.textContent("#nextTitle")).includes("첫인사"), "입문 첫 단원부터 시작");
      ok((await p.locator(".rt").allTextContents()).join().includes("단어") && !(await p.locator(".rt").allTextContents()).join().includes("쓰기"), "쓰기는 아직 루틴에 없음");
      await p.click("#startDayBtn");
      const shots = { word: { 0: "02-word", 6: "03-match" }, listen: { 0: "04-listen", 2: "05-listen-build" }, speak: { 4: "06-speak" }, read: { 0: "07-story", 1: "07-read" } };
      const want = { word: "pickKo,match,vocab,build", listen: "hearKo,hearBuild", speak: "repeat,dialogue", read: "story,read" };
      for (const s of ["word", "listen", "speak", "read"]) {
        const types = await h.walk((it, i) => (shots[s][i] ? h.shot(shots[s][i]) : null));
        ok(want[s].split(",").every((t) => types.includes(t)), `${s} 레슨 문제 유형: ${[...new Set(types)]}`);
        if (s === "word") { ok(await p.isVisible("#sumStreakBox"), "첫 레슨 뒤 연속 일수 축하"); await h.shot("08-streak"); }
        await p.click("#summaryNextBtn");
      }
      await p.click("#ftSkipBtn");
      ok(!(await h.state()).routine.skills.talk, "말하지 않은 AI 대화는 완료가 아님");
      await p.click("#startDayBtn");
      await h.talk(3);
      await h.shot("09-talk");
      await p.click("#ftSkipBtn");
      let s = await h.state();
      ok(s.routine.done && s.lastRoutine === DAY1 && s.streak === 1 && s.pathDone.b01, "루틴 완주, 단원 완료, 연속 1일");
      await h.shot("10-routine-done");
      await p.click("#summaryHomeBtn");
      ok(await p.isHidden("#bonusCard"), "보너스는 당일에는 없음");
      await h.day(DAY2);
      await h.load();
      ok(await p.isVisible("#bonusCard"), "다음 날 보너스 상자");
      await h.shot("11-bonus");
      await p.click("#bonusCard");
      await h.shot("12-bonus-open", true);
      const xp = (await h.state()).xp;
      await p.click("#startDayBtn");
      await h.solve(await h.item());
      s = await h.state();
      ok(s.xp - xp === 2 * (10 + Math.min(5, s.combo)), `보너스 날 XP 2배 (+${s.xp - xp})`);
      ok(s.streak === 2, "연속 2일");
    }),
    run("기존 기록 옮기기", {
      level: "b1", currentDay: 7, streak: 12, lastStudyDate: "2027-02-28", xp: 3400, stars: 41, hearts: 2, memReady: true, unitPicked: true,
      completedDays: { 1: "2026-12-22", p001: "2026-12-26" }, learnedPatterns: { "d1-p1": true }, mem: { "d1-p1": { box: 3, due: "2027-03-01", last: "", miss: 1 } },
      wrongNotes: [{ key: "con hielo", answerEs: "Con hielo", promptKo: "아이스로" }],
      customVideos: [{ id: "my-abcdefghijk", videoId: "abcdefghijk", title: "내 영상" }], shadowSegs: { abcdefghijk: [{ id: "x", start: 1, end: 3, es: "Hola", ko: "안녕" }] }
    }, async (p, h) => {
      const s = await h.state();
      ok(s.streak === 12 && s.xp === 3400 && s.stars === 41 && s.wrongNotes.length === 1, "연속·XP·별·오답 유지");
      ok(s.customVideos.length === 1 && s.shadowSegs.abcdefghijk.length === 1, "내 영상과 구간 유지");
      ok((await p.evaluate(() => JSON.parse(localStorage["habla.settings.v1"]).apiKey)) === "KEEP", "API 키 유지");
      ok(s.pathDone[1] && s.pathDone.p001 && s.level === "a1" && s.currentDay === "b01", "익힌 단원은 완료, 길은 입문부터");
      ok(await p.isVisible("#introCard"), "안내 카드");
      ok((await p.textContent("#heroStreak")) === "12" && (await p.locator("#heroWeek .wd.on").count()) === 6, "지난 연속 일수가 요일에 표시");
      await p.click("[data-tab=record]");
      await h.shot("13-record", true);
      await p.click("[data-tab=practice]");
      ok((await p.textContent("#dueReviewCount")).startsWith("1"), "복습할 표현 유지");
      await h.shot("14-practice");
      await p.click("#quickReviewBtn");
      await h.type("Con hielo");
      await p.click("#nextBtn");
      ok(!(await h.state()).wrongNotes.length && (await h.state()).hearts === 5, "오답 복습을 마치면 하트 충전");
    }, { settings: { apiKey: "KEEP" } }),
    run("연속 보호권", { streak: 6, lastStudyDate: DAY1, memReady: true, xp: 10 }, async (p, h) => {
      await h.day(DAY3);
      await h.load();
      let s = await h.state();
      ok(s.streak === 6 && s.freezes === 0 && s.studyDays[DAY2] === "freeze", "하루 빠지면 보호권으로 유지");
      await p.click("#startDayBtn");
      await h.solve(await h.item());
      s = await h.state();
      ok(s.streak === 7 && s.freezes === 1, "7일 연속이면 보호권 1개");
      await h.day("2027-03-08");
      await h.load();
      s = await h.state();
      ok(s.streak === 0 && s.bestStreak === 7, "오래 빠지면 0일, 최고 기록은 유지");
    }),
    run("말하기와 하트", null, async (p, h) => {
      await p.locator(".unit.cur .node").nth(2).click();
      const it = await h.item();
      await p.click("#micBtn");
      await p.evaluate((x) => say(x.split(" ").slice(0, -1).join(" ")), it.answerEs);
      ok(await p.isHidden("#resultSheet"), "문장 끝까지 말해야 통과");
      await p.click("#checkBtn");
      ok(await p.isVisible("#resultSheet") && (await h.state()).hearts === 5, "말하기 오답은 하트를 깎지 않음");
      await p.click("#retryTurnBtn");
      await p.evaluate((x) => say(x), it.answerEs);
      ok(await p.evaluate(() => document.querySelector("#resultSheet").classList.contains("ok")), "음성 통과");
      await p.click("#nextBtn");
      await h.type("zzz");
      ok((await h.state()).hearts === 4, "입력 오답은 하트 1개");
      await p.click("#nextBtn");
      const b = await h.item();
      await p.click("#knowBtn");
      ok((await h.item()).answerEs !== b.answerEs, "이미 알아요");
      await p.click("#backHomeBtn");
      ok((await p.textContent("#startDayBtn")) === "이어하기", "이어하기");
      await p.click("#restartDayBtn");
      const w = await h.item();
      await p.evaluate((right) => [...document.querySelectorAll(".vocab-choice-btn")].find((x) => x.textContent !== right).click(), w.correct);
      await p.click("#nextBtn");
      const types = await h.walk();
      ok((await h.item()) === null && types.filter((t) => t === "pickKo").length === 6, "틀린 단어가 끝에 다시 나옴");
      ok((await p.textContent("#sumAcc")) !== "100%", "정답률 표시");
    }),
    run("건너뛰기 시험과 쓰기", null, async (p, h) => {
      const koOf = {};
      DATA.basics.forEach((u) => u.patterns.forEach((x) => { koOf[x.a1] = x.ko; koOf[x.partnerEs] = x.partnerKo; }));
      Object.values(DATA.stories).forEach((x) => x.more.forEach(([es, en]) => { koOf[es] = en; }));
      await p.click("#skipTestBtn");
      for (let i = 0; i < 10; i++) {
        if (await p.isVisible("#hearBox")) await h.choose(koOf[await p.textContent("#hearText")]);
        else { await h.build((await p.textContent("#hintText")).replace("정답 힌트: ", "").split(" — ")[0]); await p.click("#checkBtn"); }
        await p.click("#nextBtn");
      }
      ok((await p.textContent("#summaryTitle")).includes("건너뛰었어요"), "10문제 정답이면 입문 건너뛰기");
      await p.click("#summaryHomeBtn");
      ok((await p.locator(".unit.cur .node").count()) === 6, "쓰기 레슨이 열림");
      await p.locator(".unit.cur .node").nth(4).click();
      const types = await h.walk((it, i) => (i === 0 ? h.shot("15-write") : null));
      ok(types.includes("write") && types.includes("dictate"), "문장 쓰기와 받아쓰기");
      await p.click("#summaryHomeBtn");
      await h.shot("16-path", true);
    }),
    run("Gemini 앞 모델 시간 초과", null, async (p, h) => {
      const g = await gemini(p, { "gemini-3.8-flash": "hang" });
      await p.setViewportSize({ width: 320, height: 640 });
      await p.click("#openSettingsBtn");
      const [card, btn] = [await p.locator("#settingsModal .modal-card").boundingBox(), await p.locator("#testApiBtn").boundingBox()];
      ok(btn.x + btn.width <= card.x + card.width && btn.x >= card.x, "320px 화면에서 연결 테스트 버튼이 카드 안");
      await p.selectOption("#aiModeSelect", "smart");
      await p.fill("#apiKeyInput", "SECRET-KEY");
      const t0 = Date.now();
      await p.click("#testApiBtn");
      await p.waitForFunction(() => /성공/.test(document.querySelector("#apiTestStatus").textContent), null, { timeout: 14000 });
      ok((await p.textContent("#apiTestStatus")).includes("gemini-3.5-flash-lite") && Date.now() - t0 < 11000, `시간 초과 뒤 바로 flash-lite 성공 (${((Date.now() - t0) / 1000).toFixed(1)}초)`);
      ok((await p.textContent("#apiTestStatus")).includes("gemini-3.8-flash: 응답 시간 초과(8초)"), `성공해도 앞 모델의 실패 이유 표시: ${(await p.textContent("#apiTestStatus")).replace(/\n/g, " ")}`);
      ok(g.calls.map((x) => x.model).join() === "gemini-3.8-flash,gemini-3.5-flash-lite", `시도 순서: ${g.calls.map((x) => x.model)}`);
      ok(JSON.stringify(g.calls.map((x) => x.thinking)) === '[{"thinkingLevel":"low"},{"thinkingLevel":"minimal"}]', "모델별 thinkingConfig");
      ok(g.urls.every((u) => !u.includes("SECRET-KEY")) && g.keys.every((k) => k === "SECRET-KEY"), "키는 주소가 아니라 헤더로");
      const s = await p.evaluate(() => JSON.parse(localStorage["habla.settings.v1"]));
      ok(s.apiKey === "SECRET-KEY" && s.geminiModels.smart.name === "gemini-3.5-flash-lite", "성공한 모델을 그날 기억");
    }),
    run("Gemini 400·실패 이유", null, async (p, h) => {
      const g = await gemini(p, { "gemini-3.8-flash": "no-thinking" });
      const test = async (re) => { await p.click("#testApiBtn"); await p.waitForFunction((x) => new RegExp(x).test(document.querySelector("#apiTestStatus").textContent) && !document.querySelector("#testApiBtn").disabled, re); return p.textContent("#apiTestStatus"); };
      await p.click("#openSettingsBtn");
      await p.selectOption("#aiModeSelect", "smart");
      await p.fill("#apiKeyInput", "SECRET-KEY");
      ok((await test("성공")).includes("gemini-3.8-flash"), "400이면 같은 모델로 다시 시도해 성공");
      ok(g.calls.length === 2 && g.calls.every((x) => x.model === "gemini-3.8-flash") && g.calls[0].thinking && !g.calls[1].thinking, "재시도에는 thinkingConfig 없음");
      Object.assign(g.mode, { "gemini-3.8-flash": 429, "gemini-3.6-flash": 503, "gemini-9-flash": 404, "gemini-3.5-flash-lite": 500 });
      g.calls.length = 0;
      const msg = await test("실패");
      ok(["gemini-3.8-flash: 한도 초과", "gemini-3.6-flash: Google 서버 오류", "gemini-9-flash: 쓸 수 없는 모델", "gemini-3.5-flash-lite: Google 서버 오류"].every((x) => msg.includes(x)), `모델별 실패 이유: ${msg.replace(/\n/g, " ")}`);
      ok(!g.calls.find((x) => x.model === "gemini-9-flash").thinking, "표에 없는 모델에는 thinkingConfig를 안 보냄");
      g.mode["gemini-3.8-flash"] = "bad-key";
      g.calls.length = 0;
      const key = await test("키 오류");
      ok(g.calls.length === 1 && !key.includes("SECRET-KEY"), "키 오류면 바로 멈추고 키는 화면에 안 보임");
    }),
    run("AI 모델 선택", null, async (p, h) => {
      const g = await gemini(p, {}), L = "gemini-3.5-flash-lite", S = "gemini-3.8-flash";
      const open = async () => { await p.click("[data-tab=practice]"); await p.click("#quickFreeBtn"); };
      const talk = async () => { g.calls.length = 0; await p.fill("#ftInput", "hola"); await p.click("#ftSendBtn"); await p.waitForFunction(() => !document.querySelector("#ftSendBtn").disabled); return g.calls.map((x) => x.model).join(); };
      const stored = () => p.evaluate(() => JSON.parse(localStorage["habla.settings.v1"]));
      await open();
      ok((await talk()) === S, "자유 대화 기본값은 3.8부터 (v25에서 저장된 빠름도 한 번 옮김)");
      await p.click("#backHomeBtn");
      await p.click("#openSettingsBtn");
      ok((await p.inputValue("#aiModeSelect")) === "smart", "설정 기본값은 3.8 Flash 우선");
      await p.selectOption("#aiModeSelect", "fast");
      await p.click("#saveSettingsBtn");
      await p.reload({ waitUntil: "domcontentloaded" });
      await open();
      ok((await talk()) === L, "직접 고른 빠름은 유지되고 flash-lite부터");
      await p.click("#backHomeBtn");
      await p.click("#openSettingsBtn");
      await p.selectOption("#aiModeSelect", "smart");
      await p.click("#saveSettingsBtn");
      const s = await stored();
      ok(s.aiMode === "smart" && !Object.keys(s.geminiModels).length && s.apiKey === "K", "선택을 바꾸면 모델 기억만 지움");
      g.mode[S] = 503;
      await open();
      ok((await talk()) === `${S},${L}`, "3.8 우선: 막히면 바로 flash-lite");
      ok((await talk()) === L, "같은 대화에서는 막힌 3.8을 다시 기다리지 않음");
      g.mode[L] = 503;
      ok(!(await talk()).includes(S) && !(await talk()).includes(S), "flash-lite까지 실패해도 같은 대화에서 3.8을 반복하지 않음");
      g.mode = {};
      await p.click("#backHomeBtn");
      await open();
      ok((await talk()) === S, "새 대화에서는 3.8을 다시 시도");
      ok((await talk()) === S, "성공한 3.8을 계속 사용");
    }, { settings: { apiKey: "K", aiMode: "fast", rateMoved: true } }),
    run("음성 속도", null, async (p, h) => {
      const rate = () => p.evaluate(() => JSON.parse(localStorage["habla.settings.v1"]).ttsRate);
      const shown = () => p.evaluate(() => document.querySelector("#ttsRateSelect").selectedOptions[0]?.textContent || "");
      const save = async (v) => { await p.click("#openSettingsBtn"); if (v) await p.selectOption("#ttsRateSelect", v); await p.click("#saveSettingsBtn"); await p.reload({ waitUntil: "domcontentloaded" }); };
      ok((await rate()) === 1, "저장된 0.9를 1.0으로 옮김");
      await p.click("#openSettingsBtn");
      ok((await shown()).startsWith("1.0x"), "속도 1이면 칸에 1.0x 표시");
      await p.evaluate(() => { document.querySelector("#ttsRateSelect").selectedIndex = -1; });
      await p.click("#saveSettingsBtn");
      ok((await rate()) === 1, "빈 칸으로 저장해도 속도 유지");
      await save("0.9");
      ok((await rate()) === 0.9, "옮긴 뒤 직접 고른 0.9는 유지");
      await save();
      ok((await rate()) === 0.9, "다시 열고 저장해도 0.9 유지");
    }, { settings: { apiKey: "K", ttsRate: 0.9 } }),
    run("모든 단원 레슨 만들기", { level: "a2", memReady: true, completedDays: allDone, streak: 3, lastStudyDate: DAY1 }, async (p, h) => {
      const n = Object.keys(allDone).length;
      const res = await p.evaluate(() => {
        const out = { units: 0, lessons: 0, bad: [] };
        const secs = document.querySelectorAll(".path-sec").length;
        for (let i = 0; i < secs; i++) { const b = document.querySelectorAll(".sec-banner")[i]; if (b.getAttribute("aria-expanded") !== "true") b.click(); }
        const total = document.querySelectorAll(".unit").length;
        for (let u = 0; u < total; u++) {
          const unit = () => document.querySelectorAll(".unit")[u];
          if (!unit().querySelector(".trail")) unit().querySelector(".unit-head").click();
          out.units++;
          const seen = {};
          for (let k = 0; k < 5; k++) {
            unit().querySelectorAll(".node")[k].click();
            const s = JSON.parse(localStorage["habla.v2.progress"]);
            const at = `${s.dayObj.day}/${s.step}`;
            out.lessons++;
            if (s.items.length < 5) out.bad.push(`${at}: 문제 ${s.items.length}개`);
            s.items.forEach((x) => {
              if (x.choices && (new Set(x.choices).size !== x.choices.length || x.choices.length < 3 || !x.choices.includes(x.correct || x.answerEs))) out.bad.push(`${at} ${x.phaseType}: ${x.choices}`);
              if (!x.pairs && !x.passage && !x.answerEs) out.bad.push(`${at} ${x.phaseType}: 답 없음`);
            });
            // 듣기·쓰기·단어의 문장은 서로 겹치지 않고, 말하기의 핵심 표현도 아니다
            s.items.filter((x) => x.answerEs && !["pickKo", "vocab"].includes(x.phaseType)).forEach((x) => {
              if (x.phaseType === "recall") return; // 지난 표현 복습
              const other = seen[x.answerEs];
              if (other && other !== s.step) out.bad.push(`${at}: ${other}에 나온 문장 ${x.answerEs}`);
              seen[x.answerEs] = s.step;
            });
            document.querySelector("#backHomeBtn").click();
          }
        }
        return out;
      });
      ok(res.units === n && res.lessons === n * 5 && !res.bad.length, `단원 ${res.units}/${n}개, 레슨 ${res.lessons}개 ${res.bad.slice(0, 5).join(" / ")}`);
      ok((await h.state()).replay !== "", "모두 끝내면 오래된 단원부터 다시");
    }),
    run("추천 영상", null, async (p, h) => {
      await p.click("[data-tab=shadow]");
      ok((await p.locator(".video-card").first().textContent()).includes("드라마"), "추천 목록이 맨 위에, 종류 표시");
      await h.shot("17-videos");
      await p.click("[data-vlevel=b1]");
      ok(!(await p.locator(".video-card").allTextContents()).join().includes("시험 드라마"), "레벨을 바꾸면 목록이 바뀜");
      await p.click("[data-tab=today]");
      ok((await p.textContent("#todayVideoTitle")) === "시험 드라마", "오늘의 추천 영상");
      await p.click("#todayVideoBtn");
      await p.click("#shWatchedBtn");
      const s = await h.state();
      ok(s.routine.video && s.streak === 1 && !s.routine.done, "영상은 선택 항목으로 기록");
    }, { videos: 'window.HABLA_DATA.picks = [{ id: "rec-test", videoId: "zzzzzzzzzzz", title: "시험 드라마", channel: "c", duration: "5분", levels: ["a1"], kind: "드라마", langTag: "ES", summary: "s" }];' }),
    run("영어가 기본", {
      level: "a2", memReady: true, pathReady: true, introSeen: true, currentDay: "p001", streak: 3, lastStudyDate: "2027-02-28", xp: 500, lastRoutine: "2027-02-28", idiomCount: 2,
      completedDays: allDone, pathDone: { ...allDone, p001: undefined }, pathSteps: {}, routine: { date: "", need: [], skills: {} }, freezes: 1, bestStreak: 3, studyDays: { "2027-02-28": "full" },
      learnedPatterns: { "p001-1": true, "c-1-0": true }, mem: { "p001-1": { box: 1, due: DAY1, last: "", miss: 1 } }, recent: Array(20).fill(1),
      wrongNotes: [{ key: "leche", answerEs: "leche", promptKo: "🥛 우유", tip: "leche = 우유" }, { key: "x", patternId: "p001-1", answerEs: "¿Qué tal todo?", promptKo: "요즘 어떻게 지내?", partnerEs: "¡Hola! ¡Qué alegría verte!", partnerKo: "안녕! 만나서 정말 반갑다!" }],
      customPatterns: { "c-1-0": { id: "c-1-0", ko: "직접 만든 문장이에요.", a1: "Es mi frase.", level: "a2", tip: "", alts: [], partnerEs: "", partnerKo: "" } },
      watchedVideos: { [DATA.videos[1].id]: "2027-02-01" }, videoXp: {},
      shadowSegs: { [DATA.videos[1].videoId]: [{ id: "b" + DATA.videos[1].segments[0].start, start: 1, end: 3, es: "Hola", ko: "물론이죠. 여기 있습니다." }] }, shadowSeen: { [DATA.videos[1].videoId]: ["b" + DATA.videos[1].segments[0].start] }
    }, async (p, h) => {
      const clean = async (at) => { const x = await h.hangul(); ok(!x.length, `한글 없음: ${at} ${[...new Set(x)].slice(0, 6).join(" / ")}`); };
      await gemini(p, {}).then((g) => p.route("**/generativelanguage.googleapis.com/**:generateContent", (r) => {
        const n = (r.request().postDataJSON().contents[0].parts[0].text.match(/^\[.*\]$/m) || ["[]"])[0];
        if (r.request().postData().includes("Translate each Korean")) return r.fulfill({ json: { candidates: [{ content: { parts: [{ text: JSON.stringify({ items: JSON.parse(n).map(() => "My own sentence.") }) }] } }] } });
        return r.fulfill({ json: { candidates: [{ content: { parts: [{ text: '{"ok":true,"replyEs":"Hola","replyMeaning":"Hello","correctionEs":"","correctionNote":"Nice!"}' }] } }] } });
      }));
      ok(await p.evaluate(() => document.documentElement.lang === "en"), "설정이 없던 휴대폰도 영어로 시작");
      let s = await h.state();
      ok(s.streak === 3 && s.xp === 500 && s.wrongNotes.length === 2 && Object.keys(s.watchedVideos).length === 1, "연속·XP·오답·본 영상 유지");
      await p.waitForFunction(() => localStorage["habla.v2.state"].includes("My own sentence"), null, { timeout: 8000 });
      ok(true, "예전 맞춤 레슨의 한국어 뜻을 영어로 옮김");
      await h.shot("20-home-en");
      await p.click("#bonusCard");
      await p.evaluate(() => { document.querySelectorAll(".sec-banner[aria-expanded=false]").forEach((_, i) => document.querySelectorAll(".sec-banner[aria-expanded=false]")[0].click()); });
      await clean("학습");
      await p.click("[data-tab=shadow]");
      for (const l of ["a1", "a2", "b1"]) { await p.click(`[data-vlevel=${l}]`); if ((await p.getAttribute("#watchedToggle", "aria-expanded")) !== "true") await p.click("#watchedToggle"); await clean(`영상 ${l}`); }
      for (const t of ["practice", "record"]) { await p.click(`[data-tab=${t}]`); await clean(t); }
      await p.click("#openSettingsBtn"); await clean("설정"); await h.shot("21-settings-en"); await p.click("#closeSettingsBtn");
      await p.click("[data-tab=shadow]");
      await p.locator(".video-card").last().click();
      await clean("영상 화면"); await p.click("[data-shtab=make]"); await clean("구간 만들기"); await p.click("#shBackBtn");
      await p.click("[data-tab=practice]"); await p.click("#quickReviewBtn"); await p.click("#hintBtn");
      ok((await p.textContent("#promptKo")).includes("milk"), "예전 오답의 뜻도 영어"); await clean("오답 복습");
      await h.type("zz"); await clean("오답 결과"); await p.click("#nextBtn"); await clean("오답 2"); await p.click("#backHomeBtn");
      await p.click("[data-tab=today]");
      for (let i = 0; i < 5; i++) {
        await p.click(i ? "#summaryNextBtn" : "#startDayBtn");
        const bad = [];
        await h.walk(async (it, k) => { bad.push(...await h.hangul()); if (it.phaseType === "story") { await p.click("#readKoBtn"); await h.shot("22-story-en", true); } if (k === 2) await h.shot(`23-lesson-en-${i}`); });
        ok(!bad.length, `한글 없음: 레슨 ${i} ${bad.slice(0, 4)}`);
        await clean("레슨 완료");
      }
      await p.click("#summaryNextBtn"); await h.talk(2); await clean("AI 대화"); await h.shot("24-talk-en"); await p.click("#backHomeBtn");
      await p.click("#openSettingsBtn"); await p.selectOption("#langSelect", "ko"); await Promise.all([p.waitForNavigation(), p.click("#saveSettingsBtn")]);
      ok((await p.textContent(".tab-btn.on")).includes("학습") && (await p.textContent("#startDayBtn")).includes("시작하기"), "설정에서 한국어로 바꾸기");
      ok((await p.textContent("#refillHeartsBtn")).includes("하트") && (await p.locator("#refillHeartsBtn svg").count()) === 1, "기호는 번역된 다음 아이콘으로 바뀜");
      ok((await p.textContent("#shMicLabel")) === "따라 말하기" && (await p.getAttribute("#ftInput", "placeholder")).includes("입력"), "한국어 화면 글");
      await p.click("#openSettingsBtn"); await p.selectOption("#langSelect", "en"); await Promise.all([p.waitForNavigation(), p.click("#saveSettingsBtn")]);
      ok((await p.textContent(".tab-btn.on")).includes("Learn") && (await h.state()).xp > 500, "다시 영어로, 기록 유지");
    }, { en: true, settings: { apiKey: "K" } }),
    run("힌트와 긴 지문", null, async (p, h) => {
      const raw = await p.evaluate(() => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), out = []; while (w.nextNode()) if (/[🔥⭐❤⚙🧊🎙🔊💬🎧📖✅]/u.test(w.currentNode.nodeValue) && !w.currentNode.parentElement.closest("x-i, select, script, .day-ico")) out.push(w.currentNode.nodeValue); return out; });
      ok(!raw.length && (await p.textContent("#statStreak")) === "0", `화면 기호는 모두 아이콘 ${raw.slice(0, 4)}`);
      await p.click("#startDayBtn");
      ok((await p.textContent("#exprModelEs")) === (await h.item()).answerEs && !(await p.textContent("#exprModelUsage")), "뜻 고르기: 그림과 도움말이 먼저 보이지 않음");
      await h.shot("25-word-nohint");
      const it = await h.item();
      await h.solve(it);
      ok((await p.textContent("#resultBody")).includes(it.correct), "답한 뒤 도움말");
      await p.click("#nextBtn");
      let vocab = 0;
      await h.walk(async (x) => {
        if (x.phaseType !== "vocab" || vocab++) return;
        ok(await p.isHidden("#vocabChoices"), "단어 말하기: 보기가 닫혀 있음");
        await h.shot("26-vocab-closed");
        await p.click("#showChoicesBtn");
        ok((await p.locator(".vocab-choice-btn:visible").count()) === 4, "버튼을 눌러야 보기 4개");
      });
      ok(vocab === 4, "단어 말하기 4문제");
      await p.click("#summaryHomeBtn");
      await p.locator(".unit.cur .node").nth(3).click();
      ok((await p.locator(".read-line").count()) >= 9 && await p.isHidden(".read-line small >> nth=0"), "긴 지문, 해석은 숨김");
      await p.locator(".read-line").first().click();
      ok((await p.locator(".read-line small:visible").count()) === 1, "문장을 누르면 그 문장만 해석");
      let gap = false;
      const types = await h.walk(async (x) => { if (x.gap) { gap = (await p.textContent("#readEs")).includes("____") && await p.isHidden("#readKoBtn") && !(await p.locator(".read-line small:visible").count()); await h.shot("27-gap"); } });
      ok(gap && types.join() === "story,read,read,read,read,read", "지문 하나에 문제 4개와 빈칸 1개");
      // 같은 듣기를 다시 해도 문장이 바뀐다
      const heard = [];
      for (let i = 0; i < 2; i++) {
        await p.click("#summaryHomeBtn");
        await p.locator(".unit.cur .node").nth(1).click();
        await h.item();
        heard.push(await p.evaluate(() => JSON.parse(localStorage["habla.v2.progress"]).items.map((x) => x.answerEs)));
        await h.walk();
      }
      const same = heard[0].filter((x) => heard[1].includes(x)).length;
      ok(same === 0, `듣기를 다시 하면 새 문장 (겹침 ${same}/${heard[0].length})`);
    }, { en: true }),
    run("음성 뒤 글 고치기", null, async (p, h) => {
      const later = async () => { await p.clock.setFixedTime(new Date(`${DAY1}T10:01:00+09:00`)); await p.waitForTimeout(300); }; // 침묵 5초가 지난 뒤
      await p.locator(".unit.cur .node").nth(2).click();
      await p.click("#micBtn");
      await p.evaluate(() => say("hola que tal amigo"));
      await p.click("#editSpokenBtn");
      ok((await p.inputValue("#answerInput")) === "hola que tal amigo" && !(await p.evaluate(() => document.querySelector("#micBtn").classList.contains("listening"))), "고치기를 누르면 인식을 끝내고 글은 그대로");
      await p.fill("#answerInput", "hola buenas");
      await p.evaluate(() => say("hola que tal amigo mio"));
      await later();
      ok((await p.inputValue("#answerInput")) === "hola buenas", `한 번 고친 글이 그대로 남음 (${await p.inputValue("#answerInput")})`);
      await h.day(DAY1);
      await p.click("#micBtn");
      await p.evaluate(() => say("hola uno"));
      await p.focus("#answerInput");
      await p.keyboard.type("!");
      await later();
      ok((await p.inputValue("#answerInput")).includes("!"), "입력칸을 바로 눌러 고쳐도 남음");
      await h.day(DAY1);
      await p.click("[data-mode=tiles]");
      await p.click("#micBtn");
      const w = await p.locator("#tilePoolZone .tile-chip").allTextContents();
      await p.evaluate((x) => say(x), w[0]);
      const n = await p.locator(".tile-chip.placed").count();
      await p.locator("#tilePoolZone .tile-chip:not(.used)").first().click();
      await later();
      ok((await p.locator(".tile-chip.placed").count()) === n + 1, "타일로 고친 것도 남음");
      await h.day(DAY1);
      await p.click("#backHomeBtn");
      await p.click("[data-tab=practice]");
      await p.click("#quickFreeBtn");
      await p.click("#ftMicBtn");
      await p.evaluate(() => say("me gusta el te"));
      await p.fill("#ftInput", "me gusta el café");
      await p.evaluate(() => say("me gusta el te verde"));
      await later();
      ok((await p.inputValue("#ftInput")) === "me gusta el café", "자유 대화에서도 고친 글이 남음");
    }, { en: true }),
    run("길어진 AI 대화", null, async (p, h) => {
      const sent = [];
      let reply = { replyEs: "¡Qué bien!", replyMeaning: "Great!", questionEs: "¿Prefieres té o café?", questionMeaning: "Do you prefer tea or coffee?" };
      await gemini(p, {});
      await p.route("**/generativelanguage.googleapis.com/**:generateContent", (r) => { sent.push(r.request().postDataJSON().contents[0].parts[0].text); return r.fulfill({ json: { candidates: [{ content: { parts: [{ text: JSON.stringify(reply) }] } }] } }); });
      const last = () => p.locator(".bubble.ai .blind-es").last().textContent();
      const say1 = async (t) => { const n = await p.locator(".bubble.ai .blind-es").count(); await p.fill("#ftInput", t); await p.click("#ftSendBtn"); await p.waitForFunction((k) => document.querySelectorAll(".bubble.ai .blind-es").length === k + 1 && !document.querySelector("#ftSendBtn").disabled, n); };
      await p.click("[data-tab=practice]");
      await p.click("#quickFreeBtn");
      ok((await p.textContent("#playStageSub")) === "1 / 8", "입문 대화는 8번 말하기");
      await say1("Sí");
      ok((await last()) === "¡Qué bien! ¿Prefieres té o café?" && sent[0].includes("only 1 word"), "반응 뒤에 질문, 단답이면 고르기 쉬운 질문을 요청");
      reply = { replyEs: "Muy bien.", replyMeaning: "Very good." };
      await say1("Me gusta mucho el café con leche");
      ok((await last()).includes("?") && !sent[1].includes("answered with only"), `AI가 질문을 빠뜨려도 질문으로 이어 감: ${await last()}`);
      for (let i = 2; i < 8; i++) await say1(`Frase número ${i} de hoy`);
      ok(await p.isVisible("#ftFinishBtn") && await p.isVisible("#ftMoreBtn"), "8번 뒤 끝내기와 더 말하기");
      await h.shot("31-talk-end");
      ok(sent[7].includes("User: Sí") && sent[7].includes("número 6"), "대화 처음부터 기억");
      await p.click("#ftMoreBtn");
      ok((await p.textContent("#playStageSub")) === "9 / 13" && await p.isHidden("#ftMoreBtn"), "5번 더");
      for (let i = 0; i < 5; i++) await say1("Seguimos hablando un poco");
      await say1("Y todavía un poco más");
      ok((await p.textContent("#playStageSub")) === "15 / 18", "끝에서 그냥 말해도 이어짐");
      reply = { replyEs: "¡Hasta luego!", replyMeaning: "See you!" };
      await say1("Adiós, hasta luego");
      ok((await last()) === "¡Hasta luego!", "내가 작별하면 질문을 붙이지 않음");
      await p.click("#ftSkipBtn");
      ok(await p.isVisible("#summaryView") && (await h.state()).routine.skills.talk, "언제든 끝낼 수 있음");
    }, { en: true, settings: { apiKey: "K" } }),
    run("준비된 답도 질문으로", null, async (p, h) => {
      await p.click("[data-tab=practice]");
      await p.click("#quickFreeBtn");
      await h.talk(8);
      const all = (await p.locator(".bubble.ai .blind-es").allTextContents()).slice(1), en = (await p.locator(".bubble.ai .blind-ko").allTextContents()).join("");
      ok(all.length === 8 && all.every((x) => x.endsWith("?")) && new Set(all).size === 8, "AI 없이도 8번 모두 다른 질문");
      ok(!en.includes("|") && !/[가-힣]/.test(en), "뜻은 영어");
    }, { en: true }),
    run("긴 영상 조각", null, async (p, h) => {
      const at = async (t) => { await p.evaluate((x) => { yt.at = x; }, t); await p.waitForTimeout(620); };
      const chip = (i) => p.locator(".part-chip").nth(i);
      await p.click("[data-tab=shadow]");
      const cards = await p.locator(".video-card").allTextContents();
      ok(cards.findIndex((x) => x.includes("part 1/")) > cards.findIndex((x) => x.includes("Sitcom 4")) && cards.filter((x) => x.includes("part 1/")).length === 4, "6분 이내 영상이 먼저, 긴 영상은 조각으로");
      ok(!cards.some((x) => /\b(1\d|2\d) min\b/.test(x)), "6분 넘는 길이가 보이지 않음");
      await p.locator(".video-card", { hasText: "Goldilocks" }).click();
      await p.waitForFunction(() => window.yt.on && yt.opt);
      ok((await p.evaluate(() => yt.opt.host)) === "https://www.youtube.com", "로그인 정보를 쓸 수 있는 유튜브 주소");
      ok((await p.locator(".part-chip").count()) === 3, "15분 영상은 5분씩 3조각");
      await p.evaluate(() => { yt.len = 900; });
      await at(296); await at(298);
      await h.shot("32-parts");
      const xp = (await h.state()).xp;
      await at(300.5);
      let s = await h.state();
      ok(s.xp === xp + 10 && s.videoParts["rec-salsa-bears"][0] && !s.watchedVideos["rec-salsa-bears"] && (await p.evaluate(() => yt.log.at(-1))) === "pause", "조각 끝에서 멈추고 완료, 영상 전체는 아직");
      await h.shot("33-part-done");
      await p.click("#shNextPartBtn");
      ok((await p.evaluate(() => yt.log.at(-1))) === "seek295" && await chip(1).getAttribute("aria-current") === "true", "다음 조각은 5초 앞에서 시작");
      await at(420); await at(422);
      await p.evaluate(() => { document.querySelector("#shYtLink").addEventListener("click", (e) => e.preventDefault()); });
      await p.click("#shYtLink");
      ok((await p.getAttribute("#shYtLink", "href")).endsWith("&t=422s"), "유튜브 앱에서 보던 자리부터");
      await p.click("#shBackBtn");
      ok((await p.locator(".list-head").first().textContent()) === "Keep watching" && (await p.locator(".video-card").first().textContent()).includes("part 2/3"), "보던 영상이 맨 위에");
      await p.locator(".video-card").first().click();
      await p.waitForFunction(() => yt.opt.playerVars.start === 422);
      ok(await chip(1).getAttribute("aria-current") === "true", "멈춘 자리에서 이어 보기");
      await p.waitForTimeout(100);
      await at(860);
      s = await h.state();
      ok(!s.videoParts["rec-salsa-bears"][1] && await chip(2).getAttribute("aria-current") === "true", "건너뛴 조각은 본 것으로 치지 않음");
      await p.evaluate(() => { yt.at = 900; yt.end(); });
      s = await h.state();
      ok(s.videoParts["rec-salsa-bears"][2] && !s.watchedVideos["rec-salsa-bears"], "영상 끝에 닿아도 빠진 조각이 있으면 전체 완료가 아님");
      await chip(1).click();
      await at(400);
      const before = (await h.state()).xp;
      await p.click("#shWatchedBtn");
      s = await h.state();
      ok(s.watchedVideos["rec-salsa-bears"] && s.xp === before + 30, "모든 조각을 보면 전체 완료");
      await p.click("#shWatchedBtn");
      s = await h.state();
      ok(!s.watchedVideos["rec-salsa-bears"] && Object.keys(s.videoParts["rec-salsa-bears"]).join() === "0,2", "취소하면 그 조각만 되돌림");
      await p.click("#shWatchedBtn");
      ok((await h.state()).xp === before + 30, "XP는 한 번만");
    }, { en: true }),
    run("다 본 영상", null, async (p, h) => {
      const cards = () => p.locator(".video-card").count();
      await p.click("[data-tab=shadow]");
      const n = await cards(), title = await p.locator(".video-card strong").first().textContent();
      ok(await p.locator("#watchedToggle").count() === 0, "본 영상이 없으면 접힌 칸도 없음");
      await p.locator(".video-card").first().click();
      ok(await p.isVisible("#shWatchedBtn"), "다 봤어요 버튼이 영상 바로 아래 보임");
      await h.shot("28-video");
      await p.waitForFunction(() => window.yt.on);
      await p.waitForTimeout(100);
      const xp0 = (await h.state()).xp;
      await p.evaluate(() => { yt.at = 50; yt.end(); });
      ok((await h.state()).xp === xp0 + 20 && (await p.textContent("#shWatchedBtn")).startsWith("✅"), "끝까지 재생하면 자동으로 체크, +20 XP");
      await p.click("#shWatchedBtn");
      ok(!Object.keys((await h.state()).watchedVideos).length, "눌러서 취소");
      await p.click("#shWatchedBtn");
      ok((await h.state()).xp === xp0 + 20, "XP는 영상마다 한 번");
      await p.click("#shBackBtn");
      ok((await cards()) === n - 1 && (await p.getAttribute("#watchedToggle", "aria-expanded")) === "false", "추천 목록에서 빠지고 접힌 칸으로");
      await p.locator("#watchedToggle").scrollIntoViewIfNeeded();
      await h.shot("29-watched-closed");
      await p.click("#watchedToggle");
      ok((await cards()) === n && (await p.locator(".video-card").last().textContent()).includes(title) && (await p.locator(".video-card").last().locator(".video-done").count()) === 1, "펼치면 체크 표시와 함께 보임");
      await p.locator(".video-card").last().scrollIntoViewIfNeeded();
      await h.shot("30-watched-open");
      await p.locator(".video-card").first().click();
      await p.waitForTimeout(100);
      await p.evaluate(() => { yt.at = 96; });
      await p.waitForFunction(() => document.querySelector("#shWatchedBtn").textContent.startsWith("✅"));
      ok(Object.keys((await h.state()).watchedVideos).length === 2, "95%를 넘겨도 체크");
    }, { en: true })
  ]);
  await browser.close();
  server.close();
  console.log(bad ? `실패 ${bad}건` : "모두 통과");
  process.exit(bad ? 1 : 0);
})();
