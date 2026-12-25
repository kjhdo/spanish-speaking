/* 브라우저 동작 검사: node tools/smoke.cjs (playwright 필요). 외부 서비스는 가짜로 대체 */
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png" };
function everyId() {
  global.window = {};
  require(path.join(ROOT, "data.js"));
  require(path.join(ROOT, "packs.js"));
  const { days, packs } = window.HABLA_DATA;
  return [...days.flatMap((d) => d.patterns.map((p) => p.id)), ...packs.flatMap((k) => k.patterns.map((_, i) => `${k.id}-${i + 1}`))];
}
let bad = 0;
const ok = (c, m) => { console.log(c ? "ok  " : "FAIL", m); if (!c) bad++; };

function fakes([state, settings]) {
  if (window !== window.top) return;
  if (!localStorage["habla.v2.state"]) localStorage["habla.v2.state"] = JSON.stringify(state);
  if (!localStorage["habla.settings.v1"]) localStorage["habla.settings.v1"] = JSON.stringify(settings);
  class Rec { start() { window.__rec = this; } stop() {} }
  window.SpeechRecognition = window.webkitSpeechRecognition = Rec;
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

  const run = async (name, state, fn) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: "block", timezoneId: "UTC" });
    await ctx.route((u) => u.hostname !== "localhost", (r) => r.abort());
    await ctx.addInitScript(fakes, [state, { autoAdvance: false, autoPlayPartner: false }]);
    const p = await ctx.newPage(), errs = [];
    p.setDefaultTimeout(5000);
    p.on("pageerror", (e) => errs.push(e.message));
    p.on("dialog", (d) => d.accept());
    const h = {
      state: () => p.evaluate(() => JSON.parse(localStorage["habla.v2.state"])),
      answer: async () => (await p.textContent("#hintText")).replace("정답 힌트: ", "").split(" — ")[0],
      preview: () => p.locator("#todayPreview li").allTextContents(),
      type: async (t) => { await p.click("[data-mode=type]"); await p.fill("#answerInput", t); await p.click("#checkBtn"); },
      // 자유 대화가 나올 때까지 정답으로 진행. miss 문장은 외워 말하기에서 한 번 틀린다
      walk: async (miss) => {
        const seen = [];
        for (let i = 0; i < 60 && !(await p.isVisible("#freeTalkArea")); i++) {
          if (await p.isVisible("#videoStageArea")) { await p.click("#vsNextBtn"); continue; }
          const a = await h.answer(), phase = await p.textContent("#phaseBadge");
          seen.push({ phase, a });
          if (await p.isVisible("#vocabChoices")) await p.evaluate((x) => [...document.querySelectorAll(".vocab-choice-btn")].find((b) => b.textContent === x).click(), a);
          else if (miss === a && !phase.includes("따라")) { miss = null; await h.type("zzz"); } else await h.type(a);
          await p.click("#nextBtn");
        }
        return seen;
      }
    };
    try { await p.goto(url, { waitUntil: "domcontentloaded" }); await fn(p, h); } catch (e) { ok(false, `${name}: ${e.message.split("\n")[0]}`); }
    ok(!errs.length, `${name}: 오류 없음 ${errs}`);
    await ctx.close();
  };

  await Promise.all([
    run("새 표현 순환", { level: "a1", currentDay: 1, learnedPatterns: { "d1-p1": true } }, async (p, h) => {
      const first = await h.preview();
      ok(first.length === 4 && !first.some((x) => x.includes("라떼")), `첫 레슨: ${first}`);
      await p.click("#startDayBtn");
      const seen = await h.walk();
      ok(!seen.some((x) => /café con leche, por/.test(x.a)), "아는 표현은 안 나옴");
      ok(seen.filter((x) => x.phase.startsWith("3단계")).length === 8, "새 표현 4개를 듣고 말하기");
      await p.click("#backHomeBtn");
      ok((await p.textContent("#startDayBtn")).includes("이어하기"), "같은 날 이어하기");
      await p.evaluate(() => { const k = "habla.v2.progress", x = JSON.parse(localStorage[k]); x.date = "2020-01-01"; localStorage[k] = JSON.stringify(x); });
      await p.reload({ waitUntil: "domcontentloaded" });
      const next = await h.preview();
      ok(next.length === 4 && !next.some((x) => first.includes(x)), `다음 날 (자유 대화 안 끝냄): ${next}`);
      ok(!next.some((x) => /아이스|설탕/.test(x)), "손댄 카페 단원은 뒤로");
      ok(typeof (await h.state()).currentDay === "number", "다음은 기본 코스 차례");
    }),
    run("오답과 마무리", { level: "b1" }, async (p, h) => {
      await p.click("#startDayBtn");
      await p.click("#vsNextBtn");
      const miss = await h.answer();
      const seen = await h.walk(miss);
      ok(seen.filter((x) => x.phase.startsWith("🔁") && x.a === miss).length === 1, "틀린 표현 다시 확인");
      await p.click("#ftSkipBtn");
      ok(await p.isVisible("#summaryNextBtn"), "완료 화면");
    }),
    run("이미 알아요·음성", { level: "a2" }, async (p, h) => {
      await p.click("#startDayBtn");
      await p.click("#vsNextBtn");
      const a = await h.answer();
      await p.click("#knowBtn");
      const b = await h.answer();
      ok(a !== b, `바꾸기: ${a} → ${b}`);
      await p.click("#micBtn");
      await p.evaluate((x) => say(x.split(" ").slice(0, -1).join(" ")), b);
      ok(await p.isHidden("#resultSheet"), "문장 끝까지 말해야 통과");
      await p.evaluate((x) => say(x), b);
      ok(await p.isVisible("#resultSheet"), "음성 통과");
    }),
    run("모두 익힌 뒤", { level: "a1", memReady: true, mem: Object.fromEntries(everyId().map((id, i) => [id, { box: 3, due: "2099-01-01", last: "", miss: i === 9 ? 3 : 0 }])) }, async (p, h) => {
      ok((await h.preview()).length === 0 && (await p.textContent("#todayDayTitle")).includes("약한"), "약한 표현 복습으로 전환");
      await p.click("#startDayBtn");
      ok((await h.answer()).length > 0, "복습 시작");
    }),
    run("코스 탭 전체", { level: "a1" }, async (p, h) => {
      const n = await p.evaluate(() => window.HABLA_DATA.days.length + window.HABLA_DATA.packs.length);
      await p.click("[data-tab=course]");
      ok((await p.locator(".day-row").count()) === n, `주제 ${n}개 표시`);
      await p.locator(".day-row").nth(14).click();
      ok((await h.answer()).length > 0, "묶음 바로 연습");
    })
  ]);
  await browser.close();
  server.close();
  console.log(bad ? `실패 ${bad}건` : "모두 통과");
  process.exit(bad ? 1 : 0);
})();
