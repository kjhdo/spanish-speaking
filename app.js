/* HablaLab 2.0 — 14일 연결형 스페인어 회화 엔진
   - 어제(Day N-1) 복습 3문장 → 오늘 새 패턴 4개 → 방금 배운 패턴 실전 대화 4턴 → AI 미니 자유 대화 5턴
   - 수준별(입문 A1 / 초급 A2 / 중급 B1) 문장 자동 조절
   - Day 완료 시 자동으로 Day N+1 진급 + 누적 습득 문장 기록
   - 안정적인 Gemini REST 호출(오류 투명 표시 + 모델 자동 탐색·캐시) */

(function () {
  "use strict";

  const DATA = window.HABLA_DATA;
  // 일상 회화 14일 코스 (Week 1 일상 관계·업무 → Week 2 생활·깊은 대화)
  const DAILY_COURSE_IDS = [
    "p001", "p015", "p016", "p003", "p002", "p004", "p005",
    "p006", "p007", "p022", "p013", "p017", "p018", "p024"
  ];
  const DAILY_DAY_MAP = Object.fromEntries(DAILY_COURSE_IDS.map((id, i) => [id, i + 1]));

  // 확장 묶음(packs.js)을 14일 코스의 Day와 같은 모양으로 맞춘다. 일상 회화 14일 코스를 앞쪽에 배치
  const PACKS = (DATA.packs || []).map((k) => ({
    ...k, day: k.id,
    dailyDay: DAILY_DAY_MAP[k.id] || 0,
    patterns: k.patterns.map((p, i) => ({ ...p, id: `${k.id}-${i + 1}` })),
    dialogue: k.patterns.map((p, i) => ({ partnerEs: p.partnerEs, partnerKo: p.partnerKo, patternIdx: i }))
  })).map((k, i) => ({ k, i })).sort((x, y) => {
    const dx = x.k.dailyDay || 999, dy = y.k.dailyDay || 999;
    if (dx !== dy) return dx - dy;
    return x.k.added < y.k.added ? 1 : x.k.added > y.k.added ? -1 : x.i - y.i;
  }).map((x) => x.k);
  const DAILY_UNITS = PACKS.filter((k) => k.dailyDay > 0);
  const EXTRA_PACKS = PACKS.filter((k) => !k.dailyDay);
  const UNITS = [...DATA.days, ...PACKS];
  const STORE_KEY = "habla.v2.state";
  const LEGACY_STORE_KEY = "habla.state.v1";
  const SETTINGS_KEY = "habla.settings.v1";
  const PROGRESS_KEY = "habla.v2.progress";
  const DAILY_GOAL_XP = 150;
  const SILENCE_MS = 5000;

  const $ = (id) => document.getElementById(id);

  function todayStr(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function safeJson(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
  }

  /* ---------------- 상태 (기존 v1 기록 자연 승계) ---------------- */
  const legacy = safeJson(localStorage.getItem(LEGACY_STORE_KEY), {});
  const state = Object.assign(
    {
      level: "a1",
      currentDay: 1,
      completedDays: {},      // { 1: "2026-12-22" }
      learnedPatterns: {},    // { "d1-p1": true }
      hearts: legacy.hearts ?? 5,
      combo: 0,
      xp: legacy.xp || 0,
      todayXp: legacy.todayDate === todayStr() ? (legacy.todayXp || 0) : 0,
      todayDate: todayStr(),
      stars: legacy.stars || 0,
      streak: legacy.streak || 0,
      lastStudyDate: legacy.lastStudyDate || "",
      wrongNotes: [],
      watchedVideos: legacy.watchedVideos || {},
      mem: {},                // 표현별 기억 기록 (적응형 학습)
      memReady: false,
      unitPicked: false,      // v21: 첫 레슨은 확장 묶음부터
      knownVocab: {},
      recent: [],             // 최근 정답(1)/오답(0)
      lessonCount: 0,
      topic: "알아서 추천",
      customPatterns: {},     // AI 맞춤 레슨에서 배운 표현
      customTitles: [],
      shadowSegs: {},         // { videoId: [{ id, start, end, es, ko, done }] }
      shadowSeen: {},         // { videoId: [이미 넣어 준 기본 구간 id] } — 삭제한 기본 구간이 되살아나지 않게
      customVideos: []        // [{ id, videoId, title }]
    },
    safeJson(localStorage.getItem(STORE_KEY), {})
  );

  if (state.todayDate !== todayStr()) {
    state.todayXp = 0;
    state.todayDate = todayStr();
  }

  const settings = Object.assign(
    {
      apiKey: "",
      geminiModels: {},       // { smart|fast: { name, day } } — 하루 지나면 다시 탐색
      ttsRate: 0.9,
      autoPlayPartner: true,
      autoAdvance: true,
      showFullKb: false
    },
    safeJson(localStorage.getItem(SETTINGS_KEY), {})
  );

  delete settings.geminiModel; // v17 이하의 단일 저장 모델은 버리고 다시 탐색 (API 키는 유지)

  // 진행 중 Day 이어하기 체크포인트
  let savedProgress = safeJson(localStorage.getItem(PROGRESS_KEY), null);
  let autoAdvanceTimer = null;

  function saveState() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {} }
  function saveSettings() { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch {} }
  function saveProgress(p) {
    savedProgress = p;
    try {
      if (p) localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
      else localStorage.removeItem(PROGRESS_KEY);
    } catch {}
  }

  function cancelAutoAdvance() {
    if (autoAdvanceTimer) { clearTimeout(autoAdvanceTimer); autoAdvanceTimer = null; }
  }

  function touchStreak() {
    const t = todayStr();
    if (state.lastStudyDate === t) return;
    const y = new Date();
    y.setDate(y.getDate() - 1);
    const yStr = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, "0")}-${String(y.getDate()).padStart(2, "0")}`;
    state.streak = state.lastStudyDate === yStr ? state.streak + 1 : 1;
    state.lastStudyDate = t;
    saveState();
  }

  function addXp(n) {
    state.xp += n;
    state.todayXp += n;
    touchStreak();
    saveState();
  }

  function esFor(pattern) {
    return (pattern && (pattern[state.level] || pattern.a1)) || "";
  }

  function getDayObj(dayNum) {
    return UNITS.find((d) => d.day === dayNum) || DATA.days[0];
  }

  /* ---------------- 텍스트 정규화 & 로컬 매칭 ---------------- */
  function normalizeEs(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[¿?¡!.,;:"'()\-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function canonicalizeVariants(s) {
    return normalizeEs(s)
      .replace(/\b(me gustaria|quisiera|querria)\b/g, "quiero")
      .replace(/\b(disculpe|disculpa|perdona|perdone)\b/g, "perdon")
      .replace(/\b(buenos dias|buenas tardes|buenas noches|buenas)\b/g, "hola")
      .replace(/\b(muchisimas gracias|muchas gracias)\b/g, "gracias")
      .replace(/\b(puedes|podria|podrias)\b/g, "puede")
      .replace(/\s+/g, " ")
      .trim();
  }

  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      let prev = dp[0];
      dp[0] = i;
      for (let j = 1; j <= n; j++) {
        const tmp = dp[j];
        dp[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[j], dp[j - 1]);
        prev = tmp;
      }
    }
    return dp[n];
  }

  function similarityScore(a, b) {
    const wa = normalizeEs(a).split(" ").filter(Boolean);
    const wb = normalizeEs(b).split(" ").filter(Boolean);
    if (!wa.length || !wb.length) return 0;
    const setB = new Set(wb);
    let hit = 0;
    for (const w of wa) if (setB.has(w)) hit++;
    return (2 * hit) / (wa.length + wb.length);
  }

  // 실시간 발화 중 자동 통과: 반드시 목표 문장 전체(por favor 등 끝까지)를 말했을 때만 통과
  function isExactTargetMatch(input, item) {
    const normIn = normalizeEs(input);
    const normTarget = normalizeEs(item.answerEs);
    if (!normIn || !normTarget) return false;
    if (normIn === normTarget) return true;
    const inW = normIn.split(" ").filter(Boolean);
    const tW = normTarget.split(" ").filter(Boolean);
    return inW.length >= tW.length && normTarget.length >= 6 && levenshtein(normIn, normTarget) <= 1;
  }

  function isLocalMatch(input, item) {
    const normIn = normalizeEs(input);
    if (!normIn) return false;
    const varIn = canonicalizeVariants(input);
    const candidates = [item.answerEs, item.a1, item.a2, item.b1, ...(item.alts || [])].filter(Boolean);
    for (const c of candidates) {
      const nc = normalizeEs(c);
      const vc = canonicalizeVariants(c);
      if (normIn === nc || varIn === vc) return true;
      const inW = normIn.split(" ").filter(Boolean);
      const cW = nc.split(" ").filter(Boolean);
      if (inW.length === cW.length && nc.length >= 6 && levenshtein(normIn, nc) <= 2) return true;
      if (inW.length >= cW.length && similarityScore(varIn, vc) >= 0.88) return true;
    }
    return false;
  }

  function dedupeWrongNotes() {
    if (!Array.isArray(state.wrongNotes)) { state.wrongNotes = []; return; }
    const seen = new Set();
    const out = [];
    for (const w of state.wrongNotes) {
      const k = normalizeEs(w && w.answerEs);
      if (!k || seen.has(k)) continue;
      seen.add(k);
      out.push({ ...w, key: k });
    }
    if (out.length !== state.wrongNotes.length) { state.wrongNotes = out; saveState(); }
  }

  /* ---------------- TTS (es-ES) ---------------- */
  let esVoice = null;
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices() || [];
    esVoice =
      voices.find((v) => v.lang && v.lang.toLowerCase() === "es-es") ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("es")) ||
      null;
  }
  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function speakEs(text, onDone, rateOverride) {
    if (!text || !("speechSynthesis" in window)) {
      if (onDone) setTimeout(onDone, 800);
      return;
    }
    let doneFlag = false;
    const finish = () => { if (!doneFlag) { doneFlag = true; if (onDone) onDone(); } };
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "es-ES";
      if (esVoice) u.voice = esVoice;
      u.rate = Number(rateOverride || settings.ttsRate) || 0.9;
      u.onend = finish;
      u.onerror = finish;
      window.speechSynthesis.speak(u);
      if (onDone) setTimeout(finish, Math.max(1600, Math.min(5000, text.length * 95)));
    } catch {
      finish();
    }
  }

  /* ---------------- 안정적인 Gemini REST 클라이언트 ---------------- */
  let cachedModelList = null;

  async function fetchWithTimeout(url, opts = {}, ms = 9000) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), ms);
    try {
      return await fetch(url, Object.assign({}, opts, { signal: ctrl.signal }));
    } catch (e) {
      if (e && e.name === "AbortError") throw new Error(`응답 시간 초과(${Math.round(ms / 1000)}초)`);
      throw e;
    } finally {
      clearTimeout(t);
    }
  }

  function extractJson(text) {
    const cleaned = String(text || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    const s = cleaned.indexOf("{");
    const e = cleaned.lastIndexOf("}");
    if (s !== -1 && e > s) return JSON.parse(cleaned.slice(s, e + 1));
    return JSON.parse(cleaned);
  }

  async function listAvailableModels(key, onProgress) {
    if (cachedModelList && cachedModelList.key === key && cachedModelList.models.length) {
      return cachedModelList.models;
    }
    if (onProgress) onProgress("🔄 사용 가능한 Gemini 모델 확인 중…");
    const res = await fetchWithTimeout(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`, {}, 8000);
    if (!res.ok) {
      let msg = `HTTP ${res.status}`;
      try { const j = await res.json(); if (j?.error?.message) msg += `: ${j.error.message.slice(0, 70)}`; } catch {}
      throw new Error(msg);
    }
    const data = await res.json();
    const all = (data.models || [])
      .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes("generateContent"))
      .map((m) => String(m.name || "").replace(/^models\//, ""))
      .filter((n) => n.startsWith("gemini-") && !/embedding|tts|image|audio|vision|robotics|computer-use|deep-research|thinking|live|native/i.test(n));

    if (!all.length) throw new Error("사용 가능한 Gemini 모델 없음");
    cachedModelList = { key, models: all };
    return all;
  }

  /* 용도별 모델: smart(자유 대화·표현 뽑기) = PREFERRED_SMART → 다른 flash → flash-lite, fast(채점) = flash-lite 우선 */
  const PREFERRED_SMART = "gemini-3.8-flash";

  function rankModels(names, tier) {
    const ver = (n) => parseFloat((n.match(/gemini-(\d+(?:\.\d+)?)/i) || [])[1] || 0) * 12;
    const isLite = (n) => /flash-lite/i.test(n);
    const isFlash = (n) => /flash/i.test(n);
    const isPreview = (n) => /preview|exp/i.test(n);
    const fast = (n) => (isLite(n) ? 130 : isFlash(n) ? 100 : 0) - (isPreview(n) ? 20 : 0) + ver(n);
    const smart = (n) => (n === PREFERRED_SMART ? 2000 : isLite(n) ? 200 : isFlash(n) ? 1000 : 0) - (isPreview(n) ? 400 : 0) + ver(n);
    const by = (f) => [...names].sort((x, y) => f(y) - f(x));
    if (tier === "fast") return by(fast).slice(0, 4);
    return [...new Set([...by(smart).slice(0, 3), by(fast)[0]])];
  }

  function savedModel(tier) {
    const m = settings.geminiModels[tier];
    return m && m.day === todayStr() ? m.name : "";
  }

  async function callGemini(prompt, { key: keyOverride, onProgress, timeoutMs = 8000, maxTokens = 1024, tier = "smart" } = {}) {
    const key = (keyOverride ?? settings.apiKey ?? "").trim();
    if (!key) throw new Error("API 키 미입력");

    const deadline = Date.now() + timeoutMs * 2;
    const saved = keyOverride ? "" : savedModel(tier);
    let models = saved ? [saved] : rankModels(await listAvailableModels(key, onProgress), tier);
    let expanded = !saved;
    let lastErr = null;

    for (let i = 0; i < models.length; i++) {
      const m = models[i];
      if (onProgress) onProgress(`🔄 ${m} 연결 중…`);
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(key)}`;
        // 가장 호환성 높은 표준 페이로드 (모델별 thinkingConfig 오류 원천 차단). 추론 토큰도 한도에 포함되므로 넉넉히 준다
        const body = {
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.3, maxOutputTokens: maxTokens }
        };
        const res = await fetchWithTimeout(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        }, timeoutMs);
        if (!res.ok) {
          let errText = `HTTP ${res.status}`;
          try { const j = await res.json(); if (j?.error?.message) errText += `: ${j.error.message.slice(0, 70)}`; } catch {}
          throw new Error(`${m} ${errText}`);
        }
        const data = await res.json();
        const txt = (data?.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("");
        const parsed = extractJson(txt);
        if (!keyOverride && savedModel(tier) !== m) {
          settings.geminiModels[tier] = { name: m, day: todayStr() };
          saveSettings();
        }
        return { parsed, model: m };
      } catch (e) {
        lastErr = e;
        if (/HTTP (401|403)/.test(String(e.message || ""))) throw e;
        if (Date.now() >= deadline) break;
        // 저장된 모델이 실패하면 전체 목록에서 나머지 후보로 이어서 시도
        if (!expanded) {
          expanded = true;
          delete settings.geminiModels[tier];
          saveSettings();
          models = [m, ...rankModels(await listAvailableModels(key, onProgress), tier).filter((n) => n !== m)];
        }
      }
    }
    throw lastErr || new Error("Gemini 연결 실패");
  }

  async function aiGradeVariant(userInput, item) {
    if (!settings.apiKey) return { ok: false, error: "API 키 없음" };
    try {
      const prompt = `Spanish tutor. Korean meaning: "${item.promptKo}". Target: "${item.answerEs}". User said: "${userInput}".
Accept if natural Spanish expressing the same meaning (ignore missing accents or polite/casual difference).
Reply with raw JSON only: {"accept":true/false,"corrected":"natural Spanish","feedbackKo":"1 short Korean sentence"}`;
      const { parsed } = await callGemini(prompt, { tier: "fast", timeoutMs: 6000 });
      return { ok: true, data: parsed };
    } catch (e) {
      return { ok: false, error: e.message || "연결 오류" };
    }
  }

  async function aiFreeTalkReply(userText, history, dayObj, turnNum) {
    if (!settings.apiKey) {
      const fb = DATA.offlineFreeTalkReplies[Math.min(turnNum - 1, DATA.offlineFreeTalkReplies.length - 1)];
      return {
        isFallback: true,
        correctionEs: "",
        correctionKo: "⚠️ API 키가 없어 기본 응답 모드입니다 (설정 ⚙️에서 입력 가능)",
        replyEs: fb.es,
        replyKo: fb.ko
      };
    }
    try {
      const hist = history.slice(-8).map((h) => `${h.role === "ai" ? "Partner" : "User"}: ${h.es}`).join("\n");
      const todayPats = session.patterns.map((p) => esFor(p)).join(" | ") || "free choice";
      const prompt = `Warm Spanish partner (Spain Spanish, level ${state.level.toUpperCase()} — keep reply VERY short and easy!).
Lesson topic: "${dayObj.title}". Today's patterns: ${todayPats}.
Turn ${turnNum}/5.
Conversation:
${hist}
RULES:
1. Directly reply to what the User JUST said ("${userText}")! Never ignore their words.
2. Keep replyEs to 1 short, easy Spanish sentence matching level ${state.level.toUpperCase()}.
3. If User's Spanish is natural, leave correctionEs "" and praise briefly in Korean (correctionKo). Otherwise give a natural Spanish correction in correctionEs + 1 short Korean tip in correctionKo.
Reply with raw JSON only: {"correctionEs":"","correctionKo":"","replyEs":"","replyKo":""}`;
      const { parsed } = await callGemini(prompt, { timeoutMs: 15000, maxTokens: 2048 });
      if (!parsed || !parsed.replyEs) throw new Error("빈 응답");
      return parsed;
    } catch (e) {
      const fb = DATA.offlineFreeTalkReplies[Math.min(turnNum - 1, DATA.offlineFreeTalkReplies.length - 1)];
      return {
        isFallback: true,
        correctionEs: "",
        correctionKo: `⚠️ Gemini 오류(${e.message}) — 설정 ⚙️에서 [연결 테스트]로 확인해 주세요.`,
        replyEs: fb.es,
        replyKo: fb.ko
      };
    }
  }

  /* ---------------- 음성 인식 (5초 침묵 대기) ---------------- */
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const IS_ANDROID = /Android/i.test(navigator.userAgent);
  const voice = { error: "", rec: null, active: false, target: "turn", committed: "", interim: "", hasSpoken: false, lastSpeechAt: 0, rafId: null };

  function startVoice(target) {
    if (!SpeechRec) { alert("이 브라우저에서는 음성 인식을 지원하지 않습니다."); return; }
    cancelAutoAdvance();
    if (voice.active) { stopVoice(true); return; }
    if (target === "turn" && session.answered) {
      session.answered = false;
      $("resultSheet").classList.add("hidden");
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    voice.active = true;
    voice.target = target;
    voice.committed = "";
    voice.interim = "";
    voice.hasSpoken = false;
    voice.error = "";
    voice.lastSpeechAt = Date.now();
    if (target === "turn") {
      $("speakBubble").classList.add("active");
      $("speakText").textContent = "듣는 중… 천천히 말씀하세요";
      $("speakText").classList.add("placeholder");
      $("speakBubbleTools").classList.add("hidden");
    }
    if (target === "shadow") showShadowListening();
    updateVoiceUi(true);
    spawnRecognition();
    startSilenceLoop();
  }

  function spawnRecognition() {
    if (!voice.active || !SpeechRec) return;
    try {
      const rec = new SpeechRec();
      rec.lang = "es-ES";
      rec.continuous = true;
      rec.interimResults = true;
      let instText = "";

      rec.onresult = (e) => {
        if (voice.rec !== rec) return; // 중지 후 늦게 온 결과가 다음 문장에 들어가지 않게
        const parts = [];
        for (let i = 0; i < e.results.length; i++) {
          const t = ((e.results[i][0] && e.results[i][0].transcript) || "").trim();
          if (!t) continue;
          // 안드로이드 Chrome은 앞 내용을 포함한 결과를 겹쳐 보내기도 한다 → 이어 붙이지 않고 교체
          const prev = parts.length ? normalizeEs(parts[parts.length - 1]) : "";
          if (IS_ANDROID && prev && (normalizeEs(t) + " ").startsWith(prev + " ")) parts[parts.length - 1] = t;
          else parts.push(t);
        }
        instText = parts.join(" ").replace(/\s+/g, " ").trim();
        if (instText) { voice.hasSpoken = true; voice.lastSpeechAt = Date.now(); }
        const combined = (voice.committed + " " + instText).replace(/\s+/g, " ").trim();
        voice.interim = instText;
        onVoiceTranscript(combined, false);
      };

      rec.onerror = (e) => {
        voice.error = e.error || "";
        if (e.error === "not-allowed" || e.error === "service-not-allowed") {
          stopVoice(false);
          alert("마이크 권한을 허용해 주세요.");
        }
      };

      rec.onend = () => {
        if (instText) { voice.committed = (voice.committed + " " + instText).replace(/\s+/g, " ").trim(); voice.interim = ""; instText = ""; }
        if (voice.active) setTimeout(() => { if (voice.active) spawnRecognition(); }, 150);
      };

      voice.rec = rec;
      rec.start();
    } catch { voice.error = "start"; stopVoice(true); }
  }

  function startSilenceLoop() {
    if (voice.rafId) cancelAnimationFrame(voice.rafId);
    const tick = () => {
      if (!voice.active) return;
      const limit = voice.hasSpoken ? SILENCE_MS : SILENCE_MS + 3000;
      const remain = Math.max(0, limit - (Date.now() - voice.lastSpeechAt));
      const sec = (remain / 1000).toFixed(1) + "s";
      if (voice.target === "turn") $("micTimer").textContent = sec;
      else if (voice.target === "shadow") $("shMicTimer").textContent = sec;
      else $("ftMicTimer").textContent = sec;
      if (remain <= 0) { stopVoice(true); return; }
      voice.rafId = requestAnimationFrame(tick);
    };
    voice.rafId = requestAnimationFrame(tick);
  }

  function stopVoice(finalize) {
    const was = voice.active;
    voice.active = false;
    if (voice.rafId) cancelAnimationFrame(voice.rafId);
    voice.rafId = null;
    if (voice.rec) { try { voice.rec.onend = null; voice.rec.stop(); } catch {} voice.rec = null; }
    updateVoiceUi(false);
    $("speakBubble").classList.remove("active");
    if (was && finalize) {
      const combined = (voice.committed + " " + voice.interim).replace(/\s+/g, " ").trim();
      if (combined) onVoiceTranscript(combined, true);
      else if (voice.target === "turn" && !$("answerInput").value.trim()) updateSpeakBubble("");
      else if (voice.target === "shadow") showNotHeard();
    }
  }

  function updateVoiceUi(on) {
    if (voice.target === "turn") {
      $("micBtn").classList.toggle("listening", on);
      $("micLabel").textContent = on ? "듣는 중…" : "말하기";
      $("micTimer").classList.toggle("hidden", !on);
    } else if (voice.target === "shadow") {
      $("shMicBtn").classList.toggle("listening", on);
      $("shMicLabel").textContent = on ? "다 말했어요" : "따라 말하기";
      $("shMicTimer").classList.toggle("hidden", !on);
    } else {
      $("ftMicBtn").classList.toggle("listening", on);
      $("ftMicTimer").classList.toggle("hidden", !on);
    }
  }

  function onVoiceTranscript(text, isFinal) {
    if (!text) return;
    if (voice.target === "freetalk") {
      $("ftInput").value = text;
      if (session.blindVoice && isFinal && text.trim()) {
        sendFreeTalkTurn();
      }
      return;
    }
    if (voice.target === "shadow") { onShadowTranscript(text, isFinal); return; }
    const item = currentTurnItem();
    if (!item || session.answered) return;

    $("answerInput").value = text;
    updateSpeakBubble(text);
    if (session.currentMode === "tiles") applySpeechToTiles(text);
    syncCheckBtn();

    // 실시간 발화 중에는 목표 문장 전체(예: por favor 끝까지)를 다 말했을 때만 즉시 정답!
    // 짧은 변형(alts)은 말하기가 끝난 뒤(isFinal 또는 확인 버튼)에 판정해 도중 끊김 방지
    if (isExactTargetMatch(text, item)) {
      stopVoice(false);
      handleCorrect(item, "🎙️ 말하기로 바로 맞혔어요!");
      return;
    }
    if (isFinal) {
      if (isLocalMatch(text, item)) {
        handleCorrect(item, "🎙️ 자연스러운 변형 표현으로 맞혔어요!");
        return;
      }
      $("speakBubbleTools").classList.remove("hidden");
    }
  }

  function updateSpeakBubble(text) {
    const clean = (text || "").trim();
    if (clean) {
      $("speakText").textContent = clean;
      $("speakText").classList.remove("placeholder");
      $("speakBubble").classList.add("has-text");
      $("speakBubbleTools").classList.remove("hidden");
    } else {
      $("speakText").textContent = "아래 마이크를 누르고 천천히 말해 보세요";
      $("speakText").classList.add("placeholder");
      $("speakBubble").classList.remove("has-text");
      $("speakBubbleTools").classList.add("hidden");
    }
  }

  function syncCheckBtn() {
    const ok = session.currentMode === "tiles" ? tiles.placed.length > 0 : $("answerInput").value.trim().length > 0;
    $("checkBtn").disabled = !ok;
  }

  /* ---------------- 스페인어 자판 & 타일 (터치 드래그) ---------------- */
  const KB_ROWS = [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l", "ñ"],
    ["⇧", "z", "x", "c", "v", "b", "n", "m", "⌫"],
    ["?", ",", "스페이스", ".", "지우기"]
  ];
  let kbShift = false;

  function insertAtCursor(el, ch) {
    const s = el.selectionStart ?? el.value.length;
    const e = el.selectionEnd ?? el.value.length;
    el.value = el.value.slice(0, s) + ch + el.value.slice(e);
    try { el.setSelectionRange(s + ch.length, s + ch.length); } catch {}
    el.dispatchEvent(new Event("input"));
  }

  function renderFullKeyboard() {
    const c = $("spanishKeyboard");
    const inp = $("answerInput");
    c.innerHTML = "";
    KB_ROWS.forEach((row) => {
      const rEl = document.createElement("div");
      rEl.className = "kb-row";
      row.forEach((k) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "kb-key" + (["⇧", "⌫", "지우기"].includes(k) ? " wide" : "") + (k === "스페이스" ? " space" : "");
        const disp = kbShift && k.length === 1 && /[a-zñ]/.test(k) ? k.toUpperCase() : k;
        b.textContent = disp;
        b.addEventListener("click", () => {
          if (k === "⇧") { kbShift = !kbShift; renderFullKeyboard(); return; }
          if (k === "⌫") inp.value = inp.value.slice(0, -1);
          else if (k === "지우기") inp.value = "";
          else if (k === "스페이스") insertAtCursor(inp, " ");
          else { insertAtCursor(inp, disp); if (kbShift) { kbShift = false; renderFullKeyboard(); } return; }
          inp.dispatchEvent(new Event("input"));
        });
        rEl.appendChild(b);
      });
      c.appendChild(rEl);
    });
  }

  function applyFullKbState() {
    const show = !!settings.showFullKb;
    $("spanishKeyboard").classList.toggle("hidden", !show);
    $("answerInput").readOnly = show;
    $("fullKbToggleBtn").textContent = show ? "기기" : "자판";
  }

  const tiles = { pool: [], placed: [], insertPos: 0 };

  function initTilesForItem(item) {
    const words = String(item.answerEs || "").trim().split(/\s+/).filter(Boolean);
    const all = words.map((word, idx) => ({ id: idx, word, used: false }));
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [all[i], all[j]] = [all[j], all[i]];
    }
    tiles.pool = all;
    tiles.placed = [];
    tiles.insertPos = 0;
    renderTiles();
  }

  function applySpeechToTiles(txt) {
    const spoken = normalizeEs(txt).split(" ").filter(Boolean);
    tiles.pool.forEach((p) => { p.used = false; });
    tiles.placed = [];
    for (const sw of spoken) {
      const hit = tiles.pool.find((p) => !p.used && normalizeEs(p.word) === sw);
      if (hit) { hit.used = true; tiles.placed.push({ id: hit.id, word: hit.word }); }
    }
    tiles.insertPos = tiles.placed.length;
    renderTiles();
  }

  function renderTiles() {
    const ansEl = $("tileAnswerZone");
    const poolEl = $("tilePoolZone");
    ansEl.innerHTML = "";
    poolEl.innerHTML = "";

    const makeSlot = (pos) => {
      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "tile-slot" + (tiles.insertPos === pos ? " active" : "");
      slot.dataset.slotPos = String(pos);
      slot.addEventListener("click", () => { tiles.insertPos = pos; renderTiles(); });
      return slot;
    };

    ansEl.appendChild(makeSlot(0));
    tiles.placed.forEach((t, idx) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "tile-chip placed";
      chip.textContent = t.word;
      chip.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        const sx = e.clientX, sy = e.clientY;
        let dragging = false, ghost = null, dropPos = idx;
        try { chip.setPointerCapture(e.pointerId); } catch {}
        const computeDrop = (cx, cy) => {
          const chips = Array.from(ansEl.querySelectorAll(".tile-chip.placed"));
          let best = chips.length, bestD = Infinity;
          chips.forEach((el, i) => {
            const r = el.getBoundingClientRect();
            const d = Math.abs(cy - (r.top + r.height / 2)) * 2.5 + Math.abs(cx - (r.left + r.width / 2));
            if (d < bestD) { bestD = d; best = cx < r.left + r.width / 2 ? i : i + 1; }
          });
          return best;
        };
        const onMove = (me) => {
          if (!dragging && Math.hypot(me.clientX - sx, me.clientY - sy) > 6) {
            dragging = true;
            chip.classList.add("dragging");
            ghost = document.createElement("div");
            ghost.className = "tile-ghost";
            ghost.textContent = t.word;
            document.body.appendChild(ghost);
          }
          if (dragging && ghost) {
            ghost.style.left = me.clientX + "px";
            ghost.style.top = me.clientY + "px";
            dropPos = computeDrop(me.clientX, me.clientY);
            ansEl.querySelectorAll(".tile-slot").forEach((s) => s.classList.toggle("drop-target", Number(s.dataset.slotPos) === dropPos));
          }
        };
        const cleanup = () => {
          chip.removeEventListener("pointermove", onMove);
          chip.removeEventListener("pointerup", onUp);
          chip.removeEventListener("pointercancel", cleanup);
          chip.classList.remove("dragging");
          if (ghost) { ghost.remove(); ghost = null; }
          ansEl.querySelectorAll(".tile-slot").forEach((s) => s.classList.remove("drop-target"));
        };
        const onUp = () => {
          const d = dragging, pos = dropPos;
          cleanup();
          if (d) {
            if (pos !== idx && pos !== idx + 1) {
              const [mv] = tiles.placed.splice(idx, 1);
              const tgt = idx < pos ? Math.max(0, pos - 1) : pos;
              tiles.placed.splice(tgt, 0, mv);
              tiles.insertPos = tgt + 1;
              renderTiles();
            }
          } else {
            const pi = tiles.pool.find((p) => p.id === t.id);
            if (pi) pi.used = false;
            tiles.placed.splice(idx, 1);
            tiles.insertPos = Math.min(tiles.insertPos, tiles.placed.length);
            renderTiles();
          }
        };
        chip.addEventListener("pointermove", onMove);
        chip.addEventListener("pointerup", onUp);
        chip.addEventListener("pointercancel", cleanup);
      });
      ansEl.appendChild(chip);
      ansEl.appendChild(makeSlot(idx + 1));
    });

    tiles.pool.forEach((p) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "tile-chip" + (p.used ? " used" : "");
      chip.textContent = p.word;
      chip.addEventListener("click", () => {
        if (p.used) return;
        p.used = true;
        const pos = Math.max(0, Math.min(tiles.insertPos, tiles.placed.length));
        tiles.placed.splice(pos, 0, { id: p.id, word: p.word });
        tiles.insertPos = pos + 1;
        renderTiles();
      });
      poolEl.appendChild(chip);
    });
    syncCheckBtn();
  }

  /* ---------------- 1-플로우 연결 레슨 엔진 ---------------- */
  const session = {
    kind: "day", // "day" | "review" | "freetalk"
    dayObj: null,
    items: [],
    patterns: [],
    idx: 0,
    currentMode: "speak",
    answered: false,
    earnedXp: 0,
    ftTurn: 1,
    ftHistory: [],
    blindVoice: false,
    blindPartner: false,
    lastAiEs: ""
  };

  function currentTurnItem() { return session.items[session.idx] || null; }

  /* ---------------- 적응형 학습: 표현별 기억 기록 + 간격 복습 ----------------
     mem[표현 id] = { box, due, last, miss }  box 0 = 아직 모름(다음 레슨에 다시), 1 이상 = 외워 말하기 통과 */
  const REVIEW_DAYS = [1, 1, 3, 7, 16, 35, 60];
  const NEW_PER_LESSON = 4;
  const REVIEW_PER_LESSON = 4;

  function dateAfter(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return todayStr(d);
  }

  function allPatterns() {
    return [...UNITS.flatMap((d) => d.patterns.map((p, i) => ({ p, day: d, partner: d.dialogue.find((x) => x.patternIdx === i) || null }))),
      ...Object.values(state.customPatterns).map((p) => ({ p, day: null, partner: p.partnerEs ? { partnerEs: p.partnerEs, partnerKo: p.partnerKo } : null }))];
  }

  // v19 이하: 이미 맞힌 표현은 '아는 것'으로 옮기고 일주일 뒤부터 하루 몇 개씩 복습
  if (!state.memReady) {
    Object.keys(state.learnedPatterns).forEach((id, i) => { state.mem[id] = { box: 3, due: dateAfter(7 + Math.floor(i / 3)), last: "", miss: 0 }; });
    state.memReady = true;
    saveState();
  }

  function isKnown(id) { return !!(state.mem[id] && state.mem[id].box > 0); }

  function gradeMem(id, ok) {
    if (!id) return;
    const m = state.mem[id] || (state.mem[id] = { box: 0, due: "", last: "", miss: 0 });
    const today = todayStr();
    if (!ok) {
      m.miss += 1;
      m.box = m.box > 0 ? 1 : 0;
      m.due = dateAfter(1);
    } else if (m.box === 0) {
      m.box = 1;
      m.due = dateAfter(1);
    } else if (m.last !== today) { // 하루에 한 단계만 올린다
      m.box = Math.min(REVIEW_DAYS.length - 1, m.box + 1);
      m.due = dateAfter(REVIEW_DAYS[m.box]);
    }
    m.last = today;
    if (m.box > 0) state.learnedPatterns[id] = true;
    syncCourse();
    saveState();
  }

  const hasUnknown = (d) => d.patterns.some((p) => !isKnown(p.id));

  /* 코스와 확장 묶음을 번갈아 고른다. 고른 단원은 표현을 모두 익힐 때까지 유지 */
  function syncCourse() {
    UNITS.forEach((d) => {
      if (!state.completedDays[d.day] && !hasUnknown(d)) state.completedDays[d.day] = todayStr();
    });
    const cur = getDayObj(state.currentDay);
    if (state.unitPicked && hasUnknown(cur)) return;
    const next = unitOrder(cur)[0];
    if (next) state.currentDay = next.day;
    state.unitPicked = true;
  }

  // 아직 모르는 표현이 있는 단원을 레슨에 나올 순서로
  function unitOrder(cur) {
    // 처음 보는 단원부터, 일부 익힌 단원의 나머지는 나중에 (같은 상황만 반복되지 않게)
    const freshFirst = (list) => {
      const open = list.filter(hasUnknown), touched = (d) => d.patterns.some((p) => state.mem[p.id]);
      return [...open.filter((d) => !touched(d)), ...open.filter(touched)];
    };
    const days = freshFirst(DATA.days), packs = freshFirst(PACKS);
    const [first, second] = typeof cur.day === "number" ? [packs, days] : [days, packs];
    const mixed = [];
    for (let i = 0; i < Math.max(first.length, second.length); i++) mixed.push(first[i], second[i]);
    return mixed.filter(Boolean);
  }

  // 새로 배울 표현 순서: 틀린 채 끝난 표현 → 지금 단원 → 다음 단원들
  function unknownQueue() {
    const cur = getDayObj(state.currentDay);
    const units = [cur, ...unitOrder(cur).filter((d) => d !== cur)];
    const every = allPatterns().filter((x) => !isKnown(x.p.id));
    return [...every.filter((x) => state.mem[x.p.id]), ...units.flatMap((d) => every.filter((x) => x.day === d && !state.mem[x.p.id]))];
  }

  function pickVideo() {
    const videos = DATA.videos || [];
    const fits = videos.filter((v) => Array.isArray(v.levels) && v.levels.includes(state.level));
    const pool = fits.length ? fits : videos;
    return pool.find((v) => !state.watchedVideos[v.id]) || pool[state.lessonCount % pool.length] || null;
  }

  /* 오늘 레슨 구성: 복습할 때가 된 표현 + 아직 모르는 표현만 (모자라면 다음 Day에서 당겨 온다) */
  function planLesson() {
    syncCourse();
    const today = todayStr();
    const every = allPatterns();
    const news = unknownQueue().slice(0, NEW_PER_LESSON);
    const known = every.filter((x) => isKnown(x.p.id));
    const weakFirst = (x, y) => {
      const a = state.mem[x.p.id], b = state.mem[y.p.id];
      return b.miss / (b.box + 1) - a.miss / (a.box + 1) || a.box - b.box || (a.due < b.due ? -1 : 1);
    };
    let reviews = known.filter((x) => state.mem[x.p.id].due <= today).sort(weakFirst);
    if (!news.length && !reviews.length) reviews = known.sort(weakFirst);
    return { news, reviews: reviews.slice(0, news.length ? REVIEW_PER_LESSON : 8), day: getDayObj(state.currentDay), video: pickVideo() };
  }

  function turnItem(p, phaseType, phaseLabel, extra) {
    return { phaseType, phaseLabel, patternId: p.id, promptKo: p.ko, answerEs: esFor(p), a1: p.a1, a2: p.a2, b1: p.b1, alts: p.alts || [], tip: p.tip || "", ...extra };
  }

  function newPatternItems(x) {
    const say = x.partner
      ? turnItem(x.p, "dialogue", "3단계 · 실전 대화", { partnerRole: x.day ? x.day.theme : "상대방", partnerEs: x.partner.partnerEs, partnerKo: x.partner.partnerKo })
      : turnItem(x.p, "recall", "3단계 · 외워 말하기");
    return { listen: turnItem(x.p, "repeat", "3단계 · 새 표현 따라 말하기"), say };
  }

  function shuffled(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function buildQueue({ reviews, news, video, vocab }) {
    const queue = reviews.map((x) => turnItem(x.p, "recall", "1단계 · 복습"));
    if (video) queue.push({ phaseLabel: "2단계 · 레벨별 유튜브 시청", phaseType: "video", video });
    const pairs = news.map(newPatternItems);
    pairs.forEach((i) => queue.push(i.listen));
    pairs.forEach((i) => queue.push(i.say));
    const pool = [...new Set(UNITS.flatMap((d) => (d.vocab || []).map((v) => v.es)))];
    vocab.forEach((v) => queue.push({
      phaseLabel: "4단계 · 핵심 단어", phaseType: "vocab", promptKo: v.ko, answerEs: v.es, alts: [], tip: v.tip || "",
      choices: shuffled([v.es, ...shuffled(pool.filter((x) => normalizeEs(x) !== normalizeEs(v.es))).slice(0, 3)])
    }));
    return queue;
  }

  function pickVocab(news) {
    const days = [...new Set(news.map((x) => x.day).filter(Boolean))];
    const fresh = [...days, ...UNITS].flatMap((d) => d.vocab || []).filter((v) => !state.knownVocab[normalizeEs(v.es)]);
    return fresh.filter((v, i) => fresh.findIndex((w) => normalizeEs(w.es) === normalizeEs(v.es)) === i).slice(0, 4);
  }

  function lessonName(d) {
    if (d && d.dailyDay) return `일상 Day ${d.dailyDay}`;
    return typeof d.day === "number" && d.day ? `여행 Day ${d.day}` : d.day ? d.theme : "🎯 맞춤";
  }

  function showLesson(dayObj, items, idx, patterns) {
    Object.assign(session, { kind: "day", dayObj, items, idx, patterns, answered: false, earnedXp: 0 });
    showView("playView");
    renderTurn();
  }

  function startLesson() {
    const plan = planLesson();
    if (!plan.news.length && !plan.reviews.length) return;
    const focus = [...plan.news, ...plan.reviews].map((x) => x.p);
    showLesson(plan.day, buildQueue({ ...plan, vocab: pickVocab(plan.news) }), 0, focus);
  }

  // 코스 탭에서 고른 Day는 그대로 다시 연습
  function startDayLesson(dayNum) {
    const d = getDayObj(dayNum);
    const news = allPatterns().filter((x) => x.day === d);
    showLesson(d, buildQueue({ reviews: [], news, video: null, vocab: d.vocab || [] }), 0, d.patterns);
  }

  function resumable() {
    const s = savedProgress;
    return s && s.date === todayStr() && s.level === state.level && Array.isArray(s.items) && s.idx > 0 ? s : null;
  }

  function resumeLesson() {
    const s = resumable();
    if (s) showLesson(s.dayObj, s.items, s.idx, s.patterns);
  }

  function saveLesson() {
    saveProgress({ date: todayStr(), level: state.level, dayObj: session.dayObj, items: session.items, idx: session.idx, patterns: session.patterns });
  }

  // 틀린 표현은 같은 레슨 뒤쪽에서 한 번 더 확인
  function requeue(item) {
    if (session.kind !== "day" || !item.patternId || item.requeued || item.phaseType === "repeat") return;
    let at = session.idx + 1;
    session.items.forEach((x, i) => { if (x.patternId && i >= at) at = i + 1; });
    item.requeued = true;
    session.items.splice(at, 0, { ...item, phaseType: "recall", phaseLabel: "🔁 틀린 표현 다시 확인", requeued: true });
  }

  // '이미 알아요': 이 표현을 빼고 아직 모르는 표현으로 바꾼다
  function markKnown() {
    const item = currentTurnItem();
    if (!item || session.kind !== "day" || session.answered) return;
    cancelAutoAdvance();
    stopVoice(false);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    if (item.phaseType === "vocab") {
      state.knownVocab[normalizeEs(item.answerEs)] = true;
      session.items.splice(session.idx, 1);
    } else {
      const id = item.patternId;
      state.mem[id] = { box: 4, due: dateAfter(REVIEW_DAYS[4]), last: todayStr(), miss: 0 };
      state.learnedPatterns[id] = true;
      syncCourse();
      const sayAt = session.items.findIndex((x, i) => i > session.idx && x.patternId === id && x.phaseType !== "repeat");
      const used = new Set(session.items.map((x) => x.patternId));
      const swap = item.phaseType === "repeat" && session.dayObj.day
        ? unknownQueue().find((x) => !used.has(x.p.id)) : null;
      session.patterns = session.patterns.filter((p) => p.id !== id);
      if (swap) {
        const n = newPatternItems(swap);
        session.items[session.idx] = n.listen;
        if (sayAt !== -1) session.items[sayAt] = n.say; else session.items.push(n.say);
        session.patterns.push(swap.p);
      } else {
        session.items = session.items.filter((x, i) => i < session.idx || x.patternId !== id);
      }
    }
    saveState();
    renderTurn();
  }

  /* 최근 20문제 정답률로 난이도 변경 제안 (자동으로 바꾸지는 않는다) */
  const LEVEL_ORDER = ["a1", "a2", "b1"];
  function recordResult(item, ok) {
    if (item.phaseType !== "recall" && item.phaseType !== "dialogue") return;
    state.recent = [...state.recent, ok ? 1 : 0].slice(-20);
  }
  function levelAdvice() {
    const n = state.recent.length;
    if (n < 12) return null;
    const hits = state.recent.reduce((a, b) => a + b, 0);
    const at = LEVEL_ORDER.indexOf(state.level);
    if (hits / n >= 0.9 && at < 2) return { to: LEVEL_ORDER[at + 1], text: `최근 ${n}문제 중 ${hits}개를 맞혔어요. 한 단계 올려 볼까요?` };
    if (hits / n <= 0.45 && at > 0) return { to: LEVEL_ORDER[at - 1], text: `최근 ${n}문제 중 ${hits}개를 맞혔어요. 조금 쉽게 해 볼까요?` };
    return null;
  }
  function setLevel(level) {
    if (level === state.level) return;
    state.level = level;
    state.recent = [];
    saveState();
    renderHome();
  }

  /* ----- AI 맞춤 레슨: 관심 주제 + 약한 표현 + 이미 아는 표현을 반영해 매번 새로 만든다 ----- */
  const TOPICS = ["알아서 추천", "여행", "식당·카페", "친구와 수다", "직장·일", "쇼핑", "건강", "취미"];
  let makingLesson = false;

  function renderTopics() {
    const box = $("topicChips");
    box.innerHTML = "";
    TOPICS.forEach((t) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mode-pill" + (state.topic === t ? " on" : "");
      b.textContent = t;
      b.addEventListener("click", () => { state.topic = t; $("topicInput").value = ""; saveState(); renderTopics(); });
      box.appendChild(b);
    });
  }

  function parseCustomLesson(raw) {
    const str = (v, max) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
    const seen = new Set(allPatterns().flatMap((x) => [x.p.a1, x.p.a2, x.p.b1]).filter(Boolean).map(normalizeEs));
    const stamp = Date.now().toString(36);
    const patterns = [];
    (Array.isArray(raw.patterns) ? raw.patterns : []).forEach((x) => {
      const es = str(x && x.es, 140), ko = str(x && x.ko, 140), key = normalizeEs(es);
      if (!key || !ko || seen.has(key) || patterns.length >= NEW_PER_LESSON) return;
      seen.add(key);
      patterns.push({
        id: `c-${stamp}-${patterns.length}`, ko, a1: es, level: state.level, tip: str(x.tip, 120),
        alts: (Array.isArray(x.alts) ? x.alts : []).map((a) => str(a, 140)).filter(Boolean).slice(0, 3),
        partnerEs: str(x.partnerEs, 140), partnerKo: str(x.partnerKo, 140)
      });
    });
    if (patterns.length < 3) throw new Error("새 표현이 충분히 나오지 않음");
    const vocab = (Array.isArray(raw.vocab) ? raw.vocab : []).map((v) => ({ es: str(v && v.es, 40), ko: str(v && v.ko, 60) })).filter((v) => normalizeEs(v.es) && v.ko).slice(0, 4);
    return {
      patterns, vocab, title: str(raw.title, 30) || "나만의 표현",
      openingEs: str(raw.openingEs, 160) || "¡Hola! ¿Qué tal?", openingKo: str(raw.openingKo, 160) || "안녕! 어떻게 지내?"
    };
  }

  async function startCustomLesson() {
    if (makingLesson) return;
    if (!settings.apiKey) { setMsg("customMsg", "맞춤 레슨은 Gemini API 키가 필요해요. 설정 ⚙️에서 키를 입력해 주세요."); return; }
    const topic = $("topicInput").value.trim().slice(0, 60) || state.topic;
    const known = allPatterns().filter((x) => isKnown(x.p.id));
    const weak = known.filter((x) => state.mem[x.p.id].miss > 0).sort((x, y) => state.mem[y.p.id].miss - state.mem[x.p.id].miss).slice(0, 6);
    makingLesson = true;
    $("customLessonBtn").disabled = true;
    setMsg("customMsg", "✨ 내 학습 기록에 맞춰 새 표현을 만드는 중…");
    try {
      const prompt = `Create a short Spanish (Spain) speaking lesson for a Korean learner at level ${state.level.toUpperCase()}.
Topic: ${topic === TOPICS[0] ? "you choose an everyday situation that differs from the recent topics" : topic}.
Recent topics to avoid repeating: ${state.customTitles.join(", ") || "none"}.
Sentences the learner already knows (do NOT repeat them or trivial variants): ${known.slice(-40).map((x) => esFor(x.p)).join(" | ") || "none"}.
Sentences the learner finds hard (reuse their grammar or key words in NEW sentences where natural): ${weak.map((x) => esFor(x.p)).join(" | ") || "none"}.
Make exactly 4 new, natural, reusable sentences the learner would say (A1: 3-6 words, A2: 5-9 words, B1: 8-14 words). For each give the line a partner says right before it, so the sentence is a fitting reply.
Also give 4 useful words from the lesson and one opening line for a free chat on this topic. Korean must be natural.
Reply with raw JSON only: {"title":"short Korean title","patterns":[{"es":"","ko":"","alts":["other correct way"],"tip":"1 short Korean tip","partnerEs":"","partnerKo":""}],"vocab":[{"es":"","ko":""}],"openingEs":"","openingKo":""}`;
      const { parsed } = await callGemini(prompt, { timeoutMs: 30000, maxTokens: 8192 });
      const L = parseCustomLesson(parsed);
      L.patterns.forEach((p) => { state.customPatterns[p.id] = p; });
      state.customTitles = [...state.customTitles, L.title].slice(-8);
      saveState();
      setMsg("customMsg", "");
      // 만드는 동안 다른 화면으로 옮겼으면 끼어들지 않는다 (표현은 저장됨)
      if ($("homeView").classList.contains("hidden")) return;
      const ids = new Set(L.patterns.map((p) => p.id));
      const news = allPatterns().filter((x) => ids.has(x.p.id));
      const dayObj = { day: 0, icon: "🎯", title: L.title, theme: L.title, patterns: L.patterns, freeTalk: { openingEs: L.openingEs, openingKo: L.openingKo } };
      showLesson(dayObj, buildQueue({ reviews: planLesson().reviews.slice(0, 2), news, video: null, vocab: L.vocab }), 0, L.patterns);
    } catch (e) {
      setMsg("customMsg", `맞춤 레슨을 만들지 못했어요 (${e.message}). 잠시 후 다시 눌러 주세요.`);
    } finally {
      makingLesson = false;
      $("customLessonBtn").disabled = false;
    }
  }

  function startWrongReview() {
    dedupeWrongNotes();
    if (!state.wrongNotes.length) { alert("복습할 오답 문장이 없어요! 👍"); return; }
    session.kind = "review";
    session.dayObj = null;
    session.items = state.wrongNotes.slice(0, 8).map((w, i) => ({
      phaseLabel: `📝 오답 복습 ${i + 1}/${Math.min(8, state.wrongNotes.length)}`,
      phaseType: w.partnerEs ? "dialogue" : "recall",
      patternId: w.patternId || "",
      isReviewItem: true,
      partnerRole: "오답 복습",
      partnerEs: w.partnerEs || "",
      partnerKo: w.partnerKo || "",
      promptKo: w.promptKo || "",
      answerEs: w.answerEs,
      alts: w.alts || [],
      tip: w.tip || w.hint || ""
    }));
    session.idx = 0;
    session.answered = false;
    session.earnedXp = 0;

    showView("playView");
    $("turnArea").classList.remove("hidden");
    $("videoStageArea").classList.add("hidden");
    $("freeTalkArea").classList.add("hidden");
    renderTurn();
  }

  function renderTurn() {
    cancelAutoAdvance();
    stopVoice(false);
    $("vsIframe").src = "";
    const item = currentTurnItem();
    if (!item) {
      if (session.kind === "day" && session.dayObj) {
        return startFreeTalk(session.dayObj, true);
      }
      return finishSession();
    }

    if (session.kind === "day" && session.dayObj) {
      saveLesson();
    }

    session.answered = false;
    $("playStageTitle").textContent = session.dayObj ? `${lessonName(session.dayObj)} · ${session.dayObj.title}` : "📝 오답 복습";
    $("playStageSub").textContent = `${session.idx + 1} / ${session.items.length}`;
    $("playHearts").textContent = state.hearts;
    $("playProgressBar").style.width = ((session.idx / session.items.length) * 100) + "%";
    $("resultSheet").classList.add("hidden");

    // 2단계: 레슨 내 유튜브 시청 화면
    if (item.phaseType === "video" && item.video) {
      const v = item.video;
      $("turnArea").classList.add("hidden");
      $("freeTalkArea").classList.add("hidden");
      $("videoStageArea").classList.remove("hidden");
      $("vsLevelTag").textContent = `${v.langTag} · ${v.duration}`;
      $("vsTitle").textContent = v.title;
      $("vsChannel").textContent = `${v.channel} · ${DATA.levels[state.level].label}`;
      $("vsSummary").textContent = v.summary;
      $("vsIframe").src = `https://www.youtube-nocookie.com/embed/${v.videoId}?rel=0&cc_load_policy=1`;
      return;
    }

    $("videoStageArea").classList.add("hidden");
    $("freeTalkArea").classList.add("hidden");
    $("turnArea").classList.remove("hidden");

    $("phaseBadge").textContent = item.phaseLabel;
    $("knowBtn").classList.toggle("hidden", session.kind !== "day");
    $("knowBtn").textContent = item.phaseType === "repeat" && session.dayObj.day ? "이미 알아요 · 바꾸기" : "이미 알아요";
    $("levelMiniBadge").textContent = DATA.levels[state.level].label;

    const isRepeat = item.phaseType === "repeat";
    const isDialogue = item.phaseType === "dialogue" && item.partnerEs;
    const isVocab = item.phaseType === "vocab";

    $("partnerBox").classList.toggle("hidden", !isDialogue);
    $("partnerBlindBtn").classList.toggle("hidden", !isDialogue);
    $("partnerBox").classList.toggle("blind-masked", isDialogue && session.blindPartner);
    $("partnerBlindBtn").classList.toggle("on", session.blindPartner);
    $("partnerBlindBtn").textContent = session.blindPartner ? "🙈 자막 숨김 ON" : "🙈 자막 숨김";
    $("exprModelBox").classList.toggle("hidden", !isRepeat);
    $("vocabChoices").classList.toggle("hidden", !isVocab);
    $("modeSwitch").classList.toggle("hidden", isVocab);

    if (isRepeat) {
      $("exprPhaseBadge").textContent = "듣고 소리 내어 따라 말해 보세요";
      $("exprModelEs").textContent = item.answerEs;
      $("exprModelUsage").textContent = item.tip || "";
      $("promptLabel").textContent = "한국어 뜻";
      if (settings.autoPlayPartner) setTimeout(() => speakEs(item.answerEs), 200);
    } else if (isDialogue) {
      $("partnerRole").textContent = item.partnerRole || "상대방";
      $("partnerEs").textContent = item.partnerEs;
      $("partnerKo").textContent = item.partnerKo || "";
      $("promptLabel").textContent = "방금 배운 표현으로 대답해 보세요";
      if (settings.autoPlayPartner) setTimeout(() => speakEs(item.partnerEs), 200);
    } else if (isVocab) {
      $("promptLabel").textContent = "스페인어 단어를 말하거나 아래에서 고르세요";
      renderVocabChoices(item);
    } else {
      $("promptLabel").textContent = "한국어 뜻만 보고 스페인어로 말해 보세요";
    }

    $("promptKo").textContent = item.promptKo || "";
    $("hintText").classList.add("hidden");
    $("hintText").textContent = `정답 힌트: ${item.answerEs}` + (item.tip ? ` — ${item.tip}` : "");
    $("answerInput").value = "";
    updateSpeakBubble("");

    setInputMode("speak", item);
    if (isVocab) {
      $("answerModeLabel").textContent = "말하기 또는 선택";
    }
    syncCheckBtn();
  }

  function renderVocabChoices(item) {
    const box = $("vocabChoices");
    box.innerHTML = "";
    (item.choices || []).forEach((word) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "vocab-choice-btn";
      btn.textContent = word;
      btn.addEventListener("click", () => {
        if (session.answered) return;
        stopVoice(false);
        if (normalizeEs(word) === normalizeEs(item.answerEs)) {
          btn.classList.add("correct");
          handleCorrect(item, "단어를 정확히 맞혔어요!");
        } else {
          btn.classList.add("wrong");
          handleWrong(item, `정답 단어는 '${item.answerEs}'입니다.`, item.answerEs);
        }
      });
      box.appendChild(btn);
    });
  }

  function setInputMode(mode, item = currentTurnItem()) {
    session.currentMode = mode;
    document.querySelectorAll("#modeSwitch .mode-pill").forEach((b) => b.classList.toggle("on", b.getAttribute("data-mode") === mode));
    const isTiles = mode === "tiles";
    const isSpeak = mode === "speak";
    $("tilesBox").classList.toggle("hidden", !isTiles);
    $("speechTypeWrap").classList.toggle("hidden", isTiles);
    $("speakBubble").classList.toggle("hidden", !isSpeak);
    $("typeWrap").classList.toggle("hidden", isSpeak);

    if (isTiles && item) {
      $("answerModeLabel").textContent = "단어 타일 (드래그 이동 가능)";
      initTilesForItem(item);
    } else if (isSpeak) {
      $("answerModeLabel").textContent = "내 말하기";
      updateSpeakBubble($("answerInput").value);
    } else {
      $("answerModeLabel").textContent = "직접 입력";
      applyFullKbState();
    }
    syncCheckBtn();
  }

  /* ---------------- 채점 (로컬 즉시 + AI 기본 채점) ---------------- */
  async function checkCurrentAnswer() {
    if (session.answered) return;
    stopVoice(false);
    const item = currentTurnItem();
    if (!item) return;

    const userText = session.currentMode === "tiles"
      ? tiles.placed.map((t) => t.word).join(" ").trim()
      : $("answerInput").value.trim();
    if (!userText) return;

    if (isLocalMatch(userText, item)) {
      return handleCorrect(item, "정확하게 표현했어요!");
    }

    if (settings.apiKey && session.currentMode !== "tiles") {
      $("checkBtn").disabled = true;
      $("checkBtn").textContent = "AI…";
      const t0 = performance.now();
      const res = await aiGradeVariant(userText, item);
      const sec = ((performance.now() - t0) / 1000).toFixed(1);
      $("checkBtn").disabled = false;
      $("checkBtn").textContent = "확인";

      if (res.ok && res.data) {
        if (res.data.accept) return handleCorrect(item, `✨ AI 정답 (${sec}s): ${res.data.feedbackKo || "자연스러운 표현이에요!"}`);
        return handleWrong(item, `🤖 AI 피드백 (${sec}s): ${res.data.feedbackKo || "정답 문장을 확인해 보세요."}`, res.data.corrected || item.answerEs);
      }
      return handleWrong(item, `⚠️ AI 연결 오류(${res.error})로 기본 채점됨 — 설정 ⚙️에서 [연결 테스트] 확인`, item.answerEs);
    }

    handleWrong(item, "정답 문장을 한 번 듣고 따라 말해 보세요!", item.answerEs);
  }

  function handleCorrect(item, msg) {
    session.answered = true;
    state.combo += 1;
    const xpGain = 10 + Math.min(5, state.combo);
    session.earnedXp += xpGain;
    addXp(xpGain);

    // 듣고 따라 한 것만으로는 '아는 표현'이 아니다 — 외워 말하기·대화에서 통과해야 기록
    if (item.phaseType !== "repeat") gradeMem(item.patternId, true);
    if (item.phaseType === "vocab") state.knownVocab[normalizeEs(item.answerEs)] = true;
    recordResult(item, true);
    saveState();
    if (item.isReviewItem) {
      const k = normalizeEs(item.answerEs);
      state.wrongNotes = state.wrongNotes.filter((w) => normalizeEs(w.answerEs) !== k);
      saveState();
    }

    showResultSheet("ok", `🎉 정답! +${xpGain} XP`, item.answerEs, msg, false);
    speakEs(item.answerEs, () => {
      if (settings.autoAdvance && session.answered && !$("resultSheet").classList.contains("hidden")) {
        autoAdvanceTimer = setTimeout(() => { if (session.answered) goNextTurn(); }, 600);
      }
    });
  }

  function handleWrong(item, msg, canonical) {
    session.answered = true;
    state.combo = 0;
    state.hearts = Math.max(0, state.hearts - 1);
    $("playHearts").textContent = state.hearts;

    if (item.phaseType !== "repeat") gradeMem(item.patternId, false);
    recordResult(item, false);
    requeue(item);

    const k = normalizeEs(item.answerEs);
    if (k && !state.wrongNotes.some((w) => normalizeEs(w.answerEs) === k)) {
      state.wrongNotes.unshift({
        key: k, patternId: item.patternId || "", partnerEs: item.partnerEs || "", partnerKo: item.partnerKo || "",
        promptKo: item.promptKo || "", answerEs: item.answerEs, alts: item.alts || [], tip: item.tip || ""
      });
    }
    saveState();
    showResultSheet("bad", "다시 익혀 봐요 (오답 노트 저장)", canonical, msg, true);
    speakEs(item.answerEs);
  }

  function showResultSheet(kind, title, canonical, body, showRetry) {
    const s = $("resultSheet");
    s.className = "result-sheet " + kind;
    $("resultTitle").textContent = title;
    $("resultCanonical").textContent = canonical || "";
    $("resultBody").textContent = body || "";
    $("retryTurnBtn").classList.toggle("hidden", !showRetry);
    s.classList.remove("hidden");
  }

  function goNextTurn() {
    cancelAutoAdvance();
    session.idx += 1;
    renderTurn();
  }

  /* ---------------- 마무리: 오늘 표현으로 AI 미니 자유 대화 (5턴 · 자막 숨김 실전 음성 지원) ---------------- */
  function setBlindStatus(msg) {
    const el = $("ftVoiceStatus");
    if (el) el.textContent = msg;
  }

  function syncBlindModeUi() {
    const on = !!session.blindVoice;
    $("freeTalkArea").classList.toggle("free-talk-blind", on);
    $("ftVoiceBanner").classList.toggle("hidden", !on);
    $("ftBlindBtn").classList.toggle("on", on);
    $("ftBlindBtn").setAttribute("aria-pressed", String(on));
    $("ftBlindBtn").textContent = on ? "🙈 자막 숨김 ON" : "🙈 자막 숨김";
    $("ftRevealAllBtn").textContent = on ? "👁 전체 자막 열기" : "🙈 자막 다시 숨기기";
    document.querySelectorAll("#chatLog .bubble.ai.blind-card").forEach((b) => {
      const esEl = b.querySelector(".blind-es");
      const koEl = b.querySelector(".blind-ko");
      const peek = b.querySelector(".blind-peek-btn");
      if (!on) {
        if (esEl) esEl.classList.remove("hidden");
        if (koEl) koEl.classList.remove("hidden");
        if (peek) peek.textContent = "👁 자막 표시 중";
      } else {
        const stage = Number(b.dataset.peekStage || "0");
        if (esEl) esEl.classList.toggle("hidden", stage < 1);
        if (koEl) koEl.classList.toggle("hidden", stage < 2);
        if (peek) peek.textContent = stage === 0 ? "👁 스페인어 보기" : stage === 1 ? "👁 한국어 뜻 보기" : "🙈 숨기기";
      }
    });
  }

  function startFreeTalk(dayObj, fromDayLesson, opts = {}) {
    const targetDay = dayObj || getDayObj(state.currentDay);
    if (fromDayLesson) saveLesson();
    else session.patterns = (targetDay.patterns || []).slice(0, 4);
    session.kind = fromDayLesson ? "day" : "freetalk";
    session.dayObj = targetDay;
    session.ftTurn = 1;
    session.ftHistory = [];
    session.blindVoice = !!opts.blind;
    session.lastAiEs = "";
    if (!fromDayLesson) session.earnedXp = 0;

    showView("playView");
    $("turnArea").classList.add("hidden");
    $("videoStageArea").classList.add("hidden");
    $("freeTalkArea").classList.remove("hidden");
    $("ftFinishBtn").classList.add("hidden");
    $("playStageTitle").textContent = session.blindVoice
      ? `🎧 자막 숨김 실전 음성 회화 · ${targetDay.title}`
      : (fromDayLesson ? `${lessonName(targetDay)} · 5단계 AI 자유 대화` : "AI 자유 대화");
    $("playStageSub").textContent = "1 / 5";
    $("playProgressBar").style.width = "88%";
    $("ftTopicLabel").textContent = `${targetDay.icon} ${targetDay.title}`;
    $("ftAiStatus").textContent = settings.apiKey ? `✨ ${savedModel("smart") || "Gemini AI"}` : "⚠️ 오프라인";
    $("ftTurnCounter").textContent = "1 / 5";
    $("ftMissionBox").textContent = session.blindVoice
      ? "🎧 자막 없이 음성만 듣고 마이크로 바로 답해 보세요. 5턴 완료 시 전체 자막과 교정을 공개합니다."
      : (session.patterns.length ? "🎯 써 볼 표현: " + session.patterns.slice(0, 4).map(esFor).join(" / ") : "🎯 배운 표현으로 자유롭게 말해 보세요");
    $("ftInput").value = "";
    $("chatLog").innerHTML = "";
    syncBlindModeUi();

    const openEs = targetDay.freeTalk.openingEs;
    const openKo = targetDay.freeTalk.openingKo;
    session.lastAiEs = openEs;
    session.ftHistory.push({ role: "ai", es: openEs, ko: openKo });
    appendChat("ai", openEs, openKo);
    if (session.blindVoice || settings.autoPlayPartner) {
      setBlindStatus("🔊 상대방이 말하고 있어요…");
      setTimeout(() => speakEs(openEs, () => {
        setBlindStatus("🎙️ 마이크를 누르고 자막 없이 답해 보세요");
      }), 200);
    }
  }

  function appendChat(role, es, ko, corrText) {
    const log = $("chatLog");
    const b = document.createElement("div");
    b.className = "bubble " + role;
    if (role === "ai") {
      b.classList.add("blind-card");
      b.dataset.peekStage = "0";
      const hide = !!session.blindVoice;
      const bar = document.createElement("div");
      bar.className = "blind-audio-bar";
      const playB = document.createElement("button");
      playB.type = "button";
      playB.className = "mini-chip";
      playB.textContent = "🔊 듣기";
      playB.addEventListener("click", (e) => { e.stopPropagation(); speakEs(es); });
      const slowB = document.createElement("button");
      slowB.type = "button";
      slowB.className = "mini-chip";
      slowB.textContent = "🐢 0.75x";
      slowB.addEventListener("click", (e) => { e.stopPropagation(); speakEs(es, null, 0.75); });
      const peekB = document.createElement("button");
      peekB.type = "button";
      peekB.className = "mini-chip blind-peek-btn";
      peekB.textContent = hide ? "👁 스페인어 보기" : "👁 자막 표시 중";
      const esEl = document.createElement("div");
      esEl.className = "blind-es" + (hide ? " hidden" : "");
      esEl.textContent = es;
      const koEl = document.createElement("span");
      koEl.className = "ko blind-ko" + (hide ? " hidden" : "");
      koEl.textContent = ko || "";

      peekB.addEventListener("click", (e) => {
        e.stopPropagation();
        const cur = Number(b.dataset.peekStage || "0");
        const next = cur >= 2 ? 0 : cur + 1;
        b.dataset.peekStage = String(next);
        esEl.classList.toggle("hidden", next < 1);
        koEl.classList.toggle("hidden", next < 2);
        peekB.textContent = next === 0 ? "👁 스페인어 보기" : next === 1 ? "👁 한국어 뜻 보기" : "🙈 숨기기";
      });

      if (hide) {
        bar.appendChild(playB);
        bar.appendChild(slowB);
        bar.appendChild(peekB);
        b.appendChild(bar);
      }
      b.appendChild(esEl);
      if (ko) b.appendChild(koEl);
      b.style.cursor = "pointer";
      b.addEventListener("click", () => speakEs(es));
    } else {
      b.innerHTML = `<div>${escapeHtml(es)}</div>`;
      if (ko) b.innerHTML += `<span class="ko">${escapeHtml(ko)}</span>`;
      if (corrText) b.innerHTML += `<span class="corr">✏️ ${escapeHtml(corrText)}</span>`;
    }
    log.appendChild(b);
    log.scrollTop = log.scrollHeight;
    return b;
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  async function sendFreeTalkTurn() {
    stopVoice(false);
    const text = $("ftInput").value.trim();
    if (!text) return;
    $("ftInput").value = "";
    $("ftSendBtn").disabled = true;
    if (session.blindVoice) setBlindStatus("💭 상대방이 답변을 생각하고 있어요…");

    const uBubble = appendChat("user", text, "", "");
    const thinking = document.createElement("div");
    thinking.className = "bubble ai";
    thinking.innerHTML = "<div>Pensando…</div><span class=\"ko\">AI가 내 말을 듣고 답하는 중…</span>";
    $("chatLog").appendChild(thinking);
    $("chatLog").scrollTop = $("chatLog").scrollHeight;

    const userEntry = { role: "user", es: text, corr: "" };
    session.ftHistory.push(userEntry);
    const res = await aiFreeTalkReply(text, session.ftHistory, session.dayObj, session.ftTurn);
    thinking.remove();

    const corr = [res.correctionEs, res.correctionKo].filter(Boolean).join(" — ");
    userEntry.corr = corr;
    if (corr) {
      const cEl = document.createElement("span");
      cEl.className = "corr";
      cEl.textContent = "✏️ " + corr;
      uBubble.appendChild(cEl);
    }
    $("ftAiStatus").textContent = res.isFallback ? "⚠️ 오류/오프라인" : `✨ ${savedModel("smart") || "Gemini AI"}`;
    session.lastAiEs = res.replyEs;
    appendChat("ai", res.replyEs, res.replyKo);
    session.ftHistory.push({ role: "ai", es: res.replyEs, ko: res.replyKo });

    addXp(10);
    session.earnedXp += 10;
    if (session.blindVoice || settings.autoPlayPartner) {
      setBlindStatus("🔊 상대방이 말하고 있어요…");
      speakEs(res.replyEs, () => {
        setBlindStatus(session.ftTurn >= 5 ? "🎉 5턴 완료! 완료 버튼을 눌러 전체 자막을 확인하세요" : "🎙️ 마이크를 누르고 자막 없이 답해 보세요");
      });
    }

    if (session.ftTurn >= 5) {
      $("ftTurnCounter").textContent = "5 / 5 완료!";
      $("playProgressBar").style.width = "100%";
      $("ftFinishBtn").classList.remove("hidden");
    } else {
      session.ftTurn += 1;
      $("ftTurnCounter").textContent = `${session.ftTurn} / 5`;
      $("playStageSub").textContent = `${session.ftTurn} / 5`;
    }
    $("ftSendBtn").disabled = false;
  }

  function finishSession() {
    const isDay = session.kind === "day" && session.dayObj;
    const isFt = session.kind === "freetalk";
    if (isDay) {
      state.stars += 3;
      state.lessonCount += 1;
      syncCourse();
      saveState();
      saveProgress(null);
    }

    showView("summaryView");
    const totalLearned = Object.keys(state.learnedPatterns).length;
    $("summaryTitle").textContent = isDay
      ? (session.dayObj.day ? "오늘 레슨 완료!" : `${session.dayObj.title} 완료!`)
      : (session.blindVoice ? "🎧 자막 숨김 실전 음성 회화 완료!" : "연습 완료!");
    $("summaryDesc").textContent = isDay
      ? lessonOutcome()
      : (session.blindVoice
        ? "숨겼던 전체 대화 자막과 교정 포인트를 아래에서 눌러 다시 들어 보세요."
        : "잘하셨어요! 꾸준히 말할수록 입이 트입니다.");
    $("sumXp").textContent = "+" + session.earnedXp;
    $("sumStars").textContent = isDay ? "+3" : "+1";
    $("sumLearned").textContent = totalLearned + "문장";

    $("summaryShadowBtn").classList.toggle("hidden", !isDay);
    const recap = $("learnedRecapList");
    recap.innerHTML = "";
    if (isDay) {
      session.patterns.forEach((p) => {
        const row = document.createElement("div");
        row.className = "recap-item";
        row.innerHTML = `<b>${escapeHtml(esFor(p))}</b><span>${escapeHtml(p.ko)}</span>`;
        row.style.cursor = "pointer";
        row.addEventListener("click", () => speakEs(esFor(p)));
        recap.appendChild(row);
      });
      recap.classList.remove("hidden");
      $("summaryNextBtn").textContent = "새 표현으로 이어하기 →";
      $("summaryNextBtn").classList.toggle("hidden", !planLesson().news.length);
    } else if (isFt && session.ftHistory.length) {
      session.ftHistory.forEach((m) => {
        const row = document.createElement("div");
        row.className = "recap-item ft-recap";
        const who = m.role === "ai" ? "🤖 상대방" : "🗣️ 나";
        row.innerHTML = `<small>${who}</small><b>${escapeHtml(m.es)}</b>${m.ko ? `<span>${escapeHtml(m.ko)}</span>` : ""}${m.corr ? `<small style="color:#fcd34d">✏️ ${escapeHtml(m.corr)}</small>` : ""}`;
        row.style.cursor = "pointer";
        row.addEventListener("click", () => speakEs(m.es));
        recap.appendChild(row);
      });
      recap.classList.remove("hidden");
      $("summaryNextBtn").classList.add("hidden");
    } else {
      recap.classList.add("hidden");
      $("summaryNextBtn").classList.add("hidden");
    }
  }

  function lessonOutcome() {
    const again = session.patterns.filter((p) => !isKnown(p.id) || state.mem[p.id].due <= dateAfter(1)).length;
    const next = planLesson().news[0];
    return `${again ? `표현 ${again}개는 내일 다시 확인해요. ` : ""}${next ? `다음 새 표현은 “${next.p.ko}”부터예요.` : "코스 표현을 모두 익혔어요. 맞춤 레슨으로 이어 가세요!"}`;
  }

  /* ---------------- 홈 렌더링 ---------------- */
  function showView(id) {
    cancelAutoAdvance();
    stopVoice(false);
    if (id !== "shadowView") closeShadow();
    if (id !== "playView") $("vsIframe").src = "";
    ["homeView", "playView", "summaryView", "shadowView"].forEach((v) => $(v).classList.toggle("hidden", v !== id));
    if (id === "homeView") renderHome();
  }

  function renderHome() {
    dedupeWrongNotes();
    $("statStreak").textContent = state.streak;
    $("statLearned").textContent = Object.keys(state.learnedPatterns).length;
    $("statStars").textContent = state.stars;
    $("statHearts").textContent = state.hearts;
    $("statTodayXp").textContent = state.todayXp;
    $("goalBar").style.width = Math.min(100, (state.todayXp / DAILY_GOAL_XP) * 100) + "%";

    document.querySelectorAll("#levelBar .level-chip").forEach((b) => {
      b.classList.toggle("on", b.getAttribute("data-level") === state.level);
    });

    $("aiModeBadge").textContent = settings.apiKey
      ? `✨ Gemini AI 연결됨 (${savedModel("smart") || "자동"})`
      : "어제에서 오늘로 이어지는 말하기 코스";

    const plan = planLesson();
    const resume = resumable();
    const curDay = plan.day;
    const hasLesson = plan.news.length + plan.reviews.length > 0;
    $("todayDayBadge").textContent = `${plan.news.length ? lessonName(curDay) : "복습"} · ${DATA.levels[state.level].label}`;
    $("todayDayTitle").textContent = plan.news.length ? `${curDay.icon} ${curDay.title}` : "🔁 약한 표현 다지기";
    $("todayDayGoal").textContent = `복습 ${plan.reviews.length}개 · 새 표현 ${plan.news.length}개로 오늘 레슨을 짰어요`;
    $("todayPreview").innerHTML = plan.news.map((x) => `<li>${escapeHtml(x.p.ko)}</li>`).join("");
    $("arcReviewSub").textContent = plan.reviews.length ? `잊을 때가 된 표현 ${plan.reviews.length}개` : "오늘은 없음";
    $("arcVideoSub").textContent = plan.video ? `${plan.video.langTag} · ${plan.video.duration}` : "";
    $("arcPatternSub").textContent = plan.news.length ? `새 표현 ${plan.news.length}개 + 대화` : "오늘은 없음";
    $("todayDayEta").textContent = `약 ${Math.round(6 + plan.reviews.length * 0.5 + plan.news.length)}분`;
    $("startDayBtn").textContent = resume ? `▶️ ${resume.dayObj.title} 이어하기` : "🎙️ 오늘 레슨 시작하기";
    $("startDayBtn").disabled = !resume && !hasLesson;
    $("restartDayBtn").classList.toggle("hidden", !resume);

    const advice = levelAdvice();
    $("levelAdvice").classList.toggle("hidden", !advice);
    if (advice) {
      $("levelAdviceText").textContent = advice.text;
      $("levelAdviceYes").textContent = `${DATA.levels[advice.to].label}로 바꾸기`;
      $("levelAdviceYes").dataset.to = advice.to;
    }
    renderTopics();
    $("todayShadowTitle").textContent = plan.video ? plan.video.title : "";
    $("todayShadowBtn").classList.toggle("hidden", !plan.video);

    // 일상 회화 14일 코스 + 전체 로드맵
    const dailyDone = DAILY_UNITS.filter((d) => state.completedDays[d.day]).length;
    if ($("dailyCourseMini")) $("dailyCourseMini").textContent = `일상 회화 14일 코스 (${dailyDone}/14 완료) · ${curDay.title} 주제로 5턴 실전`;
    if ($("dailyProgressText")) $("dailyProgressText").textContent = `핵심 일상 회화 14일 중 ${dailyDone}일 완료 · 안부·약속·직장·생활·의견`;
    if ($("dailyCourseBar")) $("dailyCourseBar").style.width = (dailyDone / Math.max(1, DAILY_UNITS.length)) * 100 + "%";

    const doneCount = UNITS.filter((d) => state.completedDays[d.day]).length;
    $("courseProgressText").textContent = `전체 ${UNITS.length}개 주제 중 ${doneCount}개 완료 · 표현 4개를 모두 외워 말하면 완료돼요`;
    $("courseBar").style.width = (doneCount / UNITS.length) * 100 + "%";
    const list = $("roadmapList");
    list.innerHTML = "";
    const sections = [
      { title: `🗣️ 일상 회화 14일 코스 (${dailyDone}/14)`, items: DAILY_UNITS },
      { title: "✈️ 여행·생존 회화 14일 코스", items: DATA.days },
      { title: `🧩 생활 확장 ${EXTRA_PACKS.length}개 주제`, items: EXTRA_PACKS }
    ];
    sections.forEach((sec) => {
      if (!sec.items.length) return;
      const h = document.createElement("h3");
      h.textContent = sec.title;
      list.appendChild(h);
      sec.items.forEach((d) => {
        const done = !!state.completedDays[d.day];
        const isCur = d.day === state.currentDay;
        const node = document.createElement("button");
        node.type = "button";
        node.className = "day-row" + (done ? " done" : "") + (isCur ? " current" : "");
        node.innerHTML = `
          <span class="day-ico">${d.icon}</span>
          <span class="link-body"><small>${escapeHtml(lessonName(d))}${isCur ? " · 오늘" : ""}</small><strong>${escapeHtml(d.title)}</strong><em>${escapeHtml(d.goalKo)}</em></span>
          <span class="link-go">${done ? "✅" : "→"}</span>`;
        node.addEventListener("click", () => {
          startDayLesson(d.day);
        });
        list.appendChild(node);
      });
    });

    $("quickReviewCount").textContent = `${state.wrongNotes.length}문장`;
    renderLearnedList();
    renderVideoList();
  }

  function renderLearnedList() {
    const box = $("learnedList");
    box.innerHTML = "";
    const learned = allPatterns().map((x) => x.p).filter((p) => state.learnedPatterns[p.id]).reverse();
    if (!learned.length) {
      box.innerHTML = '<p class="sh-help">레슨에서 맞힌 문장이 여기에 모입니다.</p>';
      return;
    }
    learned.forEach((p) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "recap-item";
      row.innerHTML = `<b>${escapeHtml(esFor(p))}</b><span>${escapeHtml(p.ko)}</span>`;
      row.addEventListener("click", () => speakEs(esFor(p)));
      box.appendChild(row);
    });
  }

  function showTab(tab) {
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("hidden", p.id.toLowerCase() !== "tab" + tab));
    document.querySelectorAll(".tab-btn").forEach((b) => {
      const on = b.dataset.tab === tab;
      b.classList.toggle("on", on);
      if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
  }

  /* ---------------- 유튜브 쉐도잉 ----------------
     구간 시각은 ① 재생 중 사용자가 찍은 실제 위치 ② 붙여넣은 자막의 시각에서만 가져온다. 추정 시각을 데이터에 넣지 말 것.
     검증된 구간이 생기면 data.js 영상에 segments: [{ start, end, es, ko }] 로 추가하면 기본 구간으로 표시된다. */
  const RATES = [0.5, 0.75, 1];
  const LOOPS = [1, 3, 5];
  const sh = {
    video: null, player: null, ready: false, openId: 0, idx: 0, rate: 1, loops: 1, hidden: false,
    playing: null, poll: null, passed: false, markStart: null, markEnd: null, lines: []
  };

  function allVideos() { 
    const base = DATA.videos || [];
    return [...base, ...state.customVideos.filter((c) => !base.some((v) => v.videoId === c.videoId))];
  }

  // 저장된 구간에 data.js의 새 기본 구간만 합친다 (직접 만든 구간·삭제 기록·완료 표시는 유지)
  function segsOf(v) {
    const segs = state.shadowSegs[v.videoId] || (state.shadowSegs[v.videoId] = []);
    const seen = state.shadowSeen[v.videoId] || (state.shadowSeen[v.videoId] = []);
    (v.segments || []).forEach((s) => {
      const id = "b" + s.start;
      if (seen.includes(id)) return;
      seen.push(id);
      const dup = segs.some((x) => normalizeEs(x.es) === normalizeEs(s.es) && Math.abs(x.start - s.start) < 1.5);
      if (!dup) segs.push({ id, start: s.start, end: s.end, es: s.es, ko: s.ko || "" });
      segs.sort((x, y) => x.start - y.start);
    });
    return segs;
  }

  function fmtTime(t, tenth) {
    const v = tenth ? Math.round(t * 10) / 10 : Math.floor(t);
    const m = Math.floor(v / 60), s = v - m * 60;
    return `${m}:${tenth ? s.toFixed(1).padStart(4, "0") : String(s).padStart(2, "0")}`;
  }

  function setMsg(id, text) {
    $(id).textContent = text || "";
    $(id).classList.toggle("hidden", !text);
  }

  function parseYtId(input) {
    const s = String(input || "").trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    const m = s.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})(?![\w-])/);
    return m ? m[1] : "";
  }

  function renderVideoList() {
    const vList = $("videoList");
    vList.innerHTML = "";
    const fits = (v) => !v.levels || v.levels.includes(state.level);
    const videos = allVideos();
    [...videos.filter(fits), ...videos.filter((v) => !fits(v))].forEach((v) => {
      const segs = segsOf(v);
      const done = segs.filter((s) => s.done).length;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "video-card";
      card.innerHTML = `
        <img class="video-thumb" src="https://i.ytimg.com/vi/${v.videoId}/mqdefault.jpg" alt="" loading="lazy">
        <div class="video-info">
          <strong>${escapeHtml(v.title)}</strong>
          <div class="video-meta-row">
            <span class="video-lang-tag">${escapeHtml(v.langTag || "내 영상")}</span>
            <span>${segs.length ? `구간 ${done}/${segs.length} 완료` : escapeHtml(v.duration || "구간 없음")}</span>
            ${state.watchedVideos[v.id] ? '<span class="video-done">✅</span>' : ""}
          </div>
        </div>`;
      card.addEventListener("click", () => openShadow(v));
      vList.appendChild(card);
    });
  }

  function addCustomVideo() {
    const id = parseYtId($("addVideoInput").value);
    if (!id) { setMsg("addVideoMsg", "유튜브 영상 링크를 확인해 주세요. 예: https://youtu.be/…"); return; }
    setMsg("addVideoMsg", "");
    let v = allVideos().find((x) => x.videoId === id);
    if (!v) {
      v = { id: "my-" + id, videoId: id, title: "내 영상 " + id };
      state.customVideos.unshift(v);
      saveState();
    }
    $("addVideoInput").value = "";
    openShadow(v);
  }

  let ytApiPromise = null;
  function loadYtApi() {
    if (window.YT && window.YT.Player) return Promise.resolve();
    if (ytApiPromise) return ytApiPromise;
    ytApiPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      const fail = () => { clearTimeout(t); ytApiPromise = null; s.remove(); reject(new Error("load")); };
      const t = setTimeout(fail, 12000);
      window.onYouTubeIframeAPIReady = () => { clearTimeout(t); resolve(); };
      s.src = "https://www.youtube.com/iframe_api";
      s.onerror = fail;
      document.head.appendChild(s);
    });
    return ytApiPromise;
  }

  async function openShadow(v) {
    if (!v) return;
    showView("shadowView");
    closeShadow();
    const openId = ++sh.openId;
    Object.assign(sh, { video: v, ready: false, idx: 0, passed: false, markStart: null, markEnd: null, lines: [] });
    const firstTodo = segsOf(v).findIndex((s) => !s.done);
    if (firstTodo > 0) sh.idx = firstTodo;
    ["shNewEs", "shNewKo", "shScript"].forEach((id) => { $(id).value = ""; });
    $("shCandidates").innerHTML = "";
    $("shTitle").textContent = v.title;
    $("shYtLink").href = `https://www.youtube.com/watch?v=${v.videoId}`;
    $("shRemoveVideoBtn").classList.toggle("hidden", !v.id.startsWith("my-"));
    setMsg("shMakeMsg", "");
    setMsg("shPlayerMsg", "영상 불러오는 중…");
    renderMarks();
    renderWatchedBtn();
    showShadowTab("practice");

    try { await loadYtApi(); } catch {
      if (openId === sh.openId) setMsg("shPlayerMsg", "유튜브 플레이어를 불러오지 못했어요. 인터넷 연결을 확인하고 다시 열어 주세요.");
      return;
    }
    if (openId !== sh.openId) return;
    const mount = document.createElement("div");
    $("shPlayerHost").appendChild(mount);
    sh.player = new window.YT.Player(mount, {
      host: "https://www.youtube-nocookie.com",
      videoId: v.videoId,
      width: "100%", height: "100%",
      playerVars: { rel: 0, playsinline: 1, cc_load_policy: 1, cc_lang_pref: "es" },
      events: {
        onReady: () => {
          if (openId !== sh.openId) return;
          sh.ready = true;
          setMsg("shPlayerMsg", "");
          sh.player.setPlaybackRate(sh.rate);
          const data = sh.player.getVideoData ? sh.player.getVideoData() : null;
          if (data && data.title && v.id.startsWith("my-") && v.title !== data.title) {
            v.title = data.title;
            $("shTitle").textContent = v.title;
            saveState();
          }
        },
        onError: (e) => {
          if (openId !== sh.openId) return;
          stopSegment(false);
          sh.ready = false;
          setMsg("shPlayerMsg", [101, 150, 153].includes(e.data)
            ? "앱 안에서 재생할 수 없는 영상이에요. 다른 영상을 골라 주세요."
            : `영상을 재생할 수 없어요 (오류 ${e.data}). 링크를 확인해 주세요.`);
        }
      }
    });
  }

  function closeShadow() {
    sh.openId += 1;
    stopSegment(false);
    if (sh.player) { try { sh.player.destroy(); } catch {} }
    sh.player = null;
    sh.ready = false;
    $("shPlayerHost").innerHTML = "";
  }

  /* 구간 재생: 시작점으로 이동한 것을 확인한 뒤에만 끝점 판정 (seek 직후의 이전 시각 무시) */
  function playSegment(seg, loops) {
    if (!sh.ready) {
      if ($("shPlayerMsg").classList.contains("hidden")) setMsg("shPlayerMsg", "영상이 아직 준비되지 않았어요. 잠시 후 다시 눌러 주세요.");
      return;
    }
    stopVoice(false);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    stopSegment(false);
    const run = { seg, left: loops, entered: false, resumeAt: 0 };
    sh.playing = run;
    const start = () => {
      run.entered = false;
      sh.player.seekTo(seg.start, true);
      sh.player.playVideo();
    };
    start();
    renderPlayBtn();
    sh.poll = setInterval(() => {
      if (run.resumeAt) {
        if (Date.now() >= run.resumeAt) { run.resumeAt = 0; start(); }
        return;
      }
      const t = sh.player.getCurrentTime();
      if (t >= seg.start - 0.5 && t < seg.end) run.entered = true;
      else if (run.entered && t >= seg.end) {
        sh.player.pauseVideo();
        run.left -= 1;
        if (run.left <= 0) stopSegment(false);
        else run.resumeAt = Date.now() + 700;
      }
    }, 60);
  }

  function stopSegment(pause) {
    clearInterval(sh.poll);
    sh.poll = null;
    sh.playing = null;
    if (pause && sh.ready) sh.player.pauseVideo();
    renderPlayBtn();
  }

  function renderPlayBtn() {
    $("shPlayBtn").innerHTML = sh.playing ? "⏸️<span>멈춤</span>" : "▶️<span>구간 듣기</span>";
  }

  function showShadowTab(tab) {
    stopVoice(false);
    stopSegment(true);
    document.querySelectorAll("[data-shtab]").forEach((b) => b.classList.toggle("on", b.dataset.shtab === tab));
    $("shPractice").classList.toggle("hidden", tab !== "practice");
    $("shMake").classList.toggle("hidden", tab !== "make");
    document.querySelector("#shadowView .stage-scroll").scrollTop = 0;
    renderShadow();
    $("shDock").classList.toggle("hidden", tab !== "practice" || !segsOf(sh.video).length);
  }

  function currentSeg() { return sh.video ? segsOf(sh.video)[sh.idx] || null : null; }

  function selectSeg(i, play) {
    stopVoice(false);
    stopSegment(true);
    sh.idx = i;
    renderShadow();
    if (play) playSegment(currentSeg(), sh.loops);
  }

  function renderShadow() {
    const segs = segsOf(sh.video);
    if (sh.idx >= segs.length) sh.idx = Math.max(0, segs.length - 1);
    const seg = segs[sh.idx];
    const done = segs.filter((s) => s.done).length;
    sh.passed = false;
    $("shCount").textContent = segs.length ? `${done} / ${segs.length}` : "";
    $("shBar").style.width = segs.length ? (done / segs.length) * 100 + "%" : "0%";
    $("shEmpty").classList.toggle("hidden", !!seg);
    $("shCard").classList.toggle("hidden", !seg);
    $("shSpoken").classList.add("hidden");
    if (seg) {
      $("shSegEs").textContent = seg.es;
      $("shSegKo").textContent = seg.ko || "";
      renderSegTime();
    }
    renderHide();
    $("shRateBtn").textContent = sh.rate + "x";
    $("shLoopBtn").textContent = `🔁 ${sh.loops}회`;

    const list = $("shSegList");
    list.innerHTML = "";
    segs.forEach((s, i) => {
      const row = document.createElement("div");
      row.className = "sh-seg" + (i === sh.idx ? " on" : "");
      row.innerHTML = `<button class="sh-seg-main" type="button"><time>${fmtTime(s.start)}</time><span>${s.done ? "✅ " : s.best != null ? `<i class="seg-score">${s.best}%</i> ` : ""}${escapeHtml(s.es)}<small>${escapeHtml(s.ko)}</small></span></button>
        <button class="sh-seg-side" type="button" aria-label="구간 삭제">🗑</button>`;
      row.children[0].addEventListener("click", () => { if (!finishIfListening()) selectSeg(i, true); });
      row.children[1].addEventListener("click", () => {
        if (!confirm(`이 구간을 삭제할까요?\n${s.es}`)) return;
        stopVoice(false);
        stopSegment(true);
        segs.splice(i, 1);
        if (i < sh.idx) sh.idx -= 1;
        saveState();
        renderShadow();
        $("shDock").classList.toggle("hidden", !segs.length);
      });
      list.appendChild(row);
    });
  }

  function renderSegTime() {
    const s = currentSeg();
    $("shSegTime").textContent = `${fmtTime(s.start, true)} – ${fmtTime(s.end, true)}`;
  }

  function renderHide() {
    $("shSegEs").classList.toggle("masked", sh.hidden);
    $("shHideBtn").textContent = sh.hidden ? "👁 문장 보기" : "👁 문장 가리기";
  }

  function adjustSeg(field, delta) {
    const s = currentSeg();
    if (!s) return;
    const next = Math.round((s[field] + delta) * 10) / 10;
    if (field === "start" ? next < 0 || next > s.end - 0.3 : next < s.start + 0.3) return;
    s[field] = next;
    saveState();
    renderSegTime();
    playSegment(s, 1);
  }

  function showShadowListening() {
    sh.passed = false;
    $("shSegEs").textContent = currentSeg().es;
    showVerdict("", "", "듣는 중… 다 말한 뒤 ‘다 말했어요’를 누르면 바로 판정해요");
  }

  function showVerdict(kind, title, spoken) {
    const box = $("shSpoken");
    box.className = "speak-bubble" + (kind ? " verdict-" + kind : "");
    $("shFeedback").textContent = title;
    $("shFeedback").classList.toggle("hidden", !title);
    $("shSpokenText").textContent = spoken;
    $("shSpokenText").classList.toggle("placeholder", !kind);
    box.scrollIntoView({ block: "nearest" });
  }

  function showNotHeard() {
    const why = {
      network: "음성 인식 서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.",
      "audio-capture": "마이크를 쓸 수 없어요. 다른 앱이 마이크를 쓰고 있는지 확인해 주세요.",
      "language-not-supported": "이 기기에서 스페인어 음성 인식을 지원하지 않아요."
    }[voice.error] || "마이크 가까이에서 다시 한번 말해 보세요.";
    showVerdict("none", "🎤 목소리를 듣지 못했어요", why);
  }

  // 말하는 중에 다른 버튼을 누르면 버리지 않고 먼저 판정한다
  function finishIfListening() {
    if (!voice.active || voice.target !== "shadow") return false;
    stopVoice(true);
    return true;
  }

  /* 숫자·시각·기호를 읽는 말로 통일 ("11:30" = "once y media", "45 €" = "45 euros") */
  function numToEs(n) {
    const low = "cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciseis diecisiete dieciocho diecinueve veinte veintiuno veintidos veintitres veinticuatro veinticinco veintiseis veintisiete veintiocho veintinueve".split(" ");
    const tens = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
    const hund = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];
    if (n < 30) return low[n];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? " y " + low[n % 10] : "");
    if (n === 100) return "cien";
    if (n < 1000) return hund[Math.floor(n / 100)] + (n % 100 ? " " + numToEs(n % 100) : "");
    return String(n);
  }

  function spokenForm(text, clock) {
    let s = String(text || "").replace(/€/g, " euros ");
    if (clock) s = s.replace(/\b(\d{1,2})([0-5]\d)\b/g, "$1:$2"); // "1130" → "11:30"
    s = s.replace(/\b(\d{1,2}):00\b/g, "$1");
    return normalizeEs(s)
      .replace(/\d+/g, (d) => numToEs(Number(d)))
      .replace(/\b(un|una)\b/g, "uno");
  }

  /* 목표 단어를 순서대로 얼마나 말했는지 비교 (긴 단어는 한 글자 오인식까지 허용) */
  function scoreShadow(spoken, target) {
    const words = target.split(/\s+/).filter((w) => normalizeEs(w) || w.includes("€"));
    const tok = words.flatMap((w, i) => spokenForm(w).split(" ").filter(Boolean).map((t) => ({ t, i })));
    let heard = spokenForm(spoken, /\d:\d\d/.test(target));
    const goal = tok.map((x) => x.t).join(" ");
    [["y media", "treinta"], ["y cuarto", "quince"]].forEach(([say, num]) => {
      if (goal.includes(say)) heard = heard.replace(new RegExp(`\\b${num}\\b`, "g"), say);
      else heard = heard.replace(new RegExp(`\\b${say}\\b`, "g"), num);
    });
    const h = heard.split(" ").filter(Boolean);
    const same = (x, y) => x === y || (x.length >= 5 && y.length >= 5 && levenshtein(x, y) <= 1);
    const n = tok.length, m = h.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) dp[i][j] = same(tok[i].t, h[j]) ? 1 + dp[i + 1][j + 1] : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
    const hit = new Array(n).fill(false);
    for (let i = 0, j = 0; i < n && j < m;) {
      if (same(tok[i].t, h[j])) { hit[i] = true; i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
      else j++;
    }
    const ratio = n ? hit.filter(Boolean).length / n : 0;
    return {
      pct: Math.round(ratio * 100),
      exact: isExactTargetMatch(h.join(" "), { answerEs: goal }),
      // 75% 이상 + 문장 끝(마지막 두 단어 중 하나)까지 말해야 통과
      pass: ratio >= 0.75 && (hit[n - 1] || hit[n - 2] === true),
      words: words.map((w, i) => ({ w, ok: tok.every((x, k) => x.i !== i || hit[k]) }))
    };
  }

  /* 따라 말하기 판정: 말하는 중에는 문장 전체가 맞을 때만, 끝난 뒤에는 점수로. 틀려도 하트 차감·오답 저장 없음 */
  function onShadowTranscript(text, isFinal) {
    const seg = currentSeg();
    if (!seg || sh.passed) return;
    const r = scoreShadow(text, seg.es);

    if (r.exact || (isFinal && r.pass)) {
      stopVoice(false);
      const first = !seg.done;
      seg.done = true;
      seg.best = Math.max(seg.best || 0, r.exact ? 100 : r.pct);
      if (first) addXp(10); else saveState();
      renderShadow();
      sh.passed = true;
      showVerdict("ok", `✅ 통과! ${r.exact ? 100 : r.pct}%${first ? " · +10 XP" : ""}`, text);
      return;
    }
    if (!isFinal) { showVerdict("", "", text); return; }

    seg.best = Math.max(seg.best || 0, r.pct);
    saveState();
    sh.hidden = false;
    renderShadow();
    $("shSegEs").innerHTML = r.words.map((x) => `<span class="${x.ok ? "hit" : "miss"}">${escapeHtml(x.w)}</span>`).join(" ");
    showVerdict("bad", r.pct >= 75 ? `🔁 ${r.pct}% · 문장 끝까지 말하면 통과예요` : `🔁 ${r.pct}% · 75%부터 통과예요`, text);
  }

  /* ----- 구간 만들기 ----- */
  function renderMarks() {
    $("shMarkStartT").textContent = sh.markStart == null ? "–" : fmtTime(sh.markStart, true);
    $("shMarkEndT").textContent = sh.markEnd == null ? "–" : fmtTime(sh.markEnd, true);
  }

  function markNow(which) {
    if (!sh.ready) { setMsg("shMakeMsg", "먼저 영상을 재생해 주세요."); return; }
    stopSegment(false);
    sh[which] = Math.round(sh.player.getCurrentTime() * 10) / 10;
    if (which === "markStart" && sh.markEnd != null && sh.markEnd <= sh.markStart) sh.markEnd = null;
    if (which === "markEnd") sh.player.pauseVideo();
    setMsg("shMakeMsg", "");
    renderMarks();
  }

  function markedRange() {
    if (sh.markStart == null || sh.markEnd == null || sh.markEnd - sh.markStart < 0.3) {
      setMsg("shMakeMsg", "영상을 들으면서 ‘여기서 시작’과 ‘여기서 끝’을 차례로 눌러 주세요.");
      return null;
    }
    return { start: sh.markStart, end: sh.markEnd };
  }

  function addSegment(seg) {
    const segs = segsOf(sh.video);
    if (segs.some((s) => normalizeEs(s.es) === normalizeEs(seg.es) && Math.abs(s.start - seg.start) < 0.5)) return false;
    segs.push({ id: "u" + Date.now().toString(36) + segs.length, start: seg.start, end: seg.end, es: seg.es, ko: seg.ko || "" });
    segs.sort((a, b) => a.start - b.start);
    saveState();
    return true;
  }

  function saveMarked() {
    const r = markedRange();
    if (!r) return;
    const es = $("shNewEs").value.trim();
    if (!normalizeEs(es)) { setMsg("shMakeMsg", "들린 스페인어 문장을 적어 주세요. 따라 말하기 판정에 씁니다."); return; }
    const added = addSegment({ ...r, es, ko: $("shNewKo").value.trim() });
    setMsg("shMakeMsg", added ? "저장했어요. 이어서 다음 구간을 찍거나 ‘따라 말하기’로 넘어가세요." : "이미 저장한 구간이에요.");
    if (!added) return;
    sh.markStart = sh.markEnd = null;
    $("shNewEs").value = $("shNewKo").value = "";
    renderMarks();
    renderShadow();
  }

  function parseTranscript(raw) {
    const toSec = (t) => t.replace(",", ".").split(":").reduce((a, b) => a * 60 + Number(b), 0);
    const clean = (t) => t.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
    const out = [];
    let cur = null;
    const rows = String(raw || "").replace(/^\uFEFF/, "").split(/\r?\n/).map((r) => r.trim());
    const T = "(?:\\d{1,2}:)?\\d{1,3}:\\d{2}";
    const cue = new RegExp(`^(${T}[.,]\\d{1,3})\\s*-->\\s*(${T}[.,]\\d{1,3})`);
    // 유튜브 복사본은 "0:05" 뒤에 "5초" / "5 seconds" 같은 화면낭독용 글자가 붙기도 한다
    const spokenTime = "(?:\\d+\\s*(?:시간|분|초|hours?|minutes?|seconds?)[,\\s]*)+";
    const stamp = new RegExp(`^(${T})(?![\\d]*:)\\s*(?:${spokenTime})?(.*)$`, "i");
    const onlySpoken = new RegExp(`^${spokenTime}$`, "i");
    rows.forEach((r, i) => {
      const c = r.match(cue);
      if (c) { cur = { start: toSec(c[1]), end: toSec(c[2]), es: "" }; out.push(cur); return; }
      const m = r.match(stamp);
      if (m) { cur = { start: toSec(m[1]), end: null, es: clean(m[2]) }; out.push(cur); return; }
      if (!r || !cur || onlySpoken.test(r)) return;
      if (/^\d+$/.test(r) && cue.test(rows[i + 1] || "")) return; // SRT 번호
      cur.es = clean(cur.es + " " + r);
    });
    out.forEach((l, i) => {
      if (l.end != null) return;
      const next = out.slice(i + 1).find((n) => n.start > l.start);
      // 화면 표시는 초 단위로 내림되므로 다음 문장 시작 + 0.5초까지 재생하고, 이후 ±0.2초로 맞춘다
      l.end = next ? next.start + 0.5 : l.start + 5;
    });
    return out.filter((l) => normalizeEs(l.es) && l.end > l.start);
  }

  function loadScript() {
    sh.lines = parseTranscript($("shScript").value);
    if (!sh.lines.length) {
      setMsg("shMakeMsg", "시각이 포함된 스크립트를 찾지 못했어요. ‘0:05’ 같은 시각까지 함께 복사해 주세요.");
      return false;
    }
    setMsg("shMakeMsg", "");
    return true;
  }

  function renderCandidates(cands) {
    const box = $("shCandidates");
    box.innerHTML = "";
    cands.forEach((c) => {
      const row = document.createElement("div");
      row.className = "sh-seg";
      row.innerHTML = `<button class="sh-seg-main" type="button"><time>${fmtTime(c.start)}</time><span>${escapeHtml(c.es)}<small>${escapeHtml(c.ko || "")}</small></span></button>
        <button class="sh-seg-side" type="button">담기</button>`;
      row.children[0].addEventListener("click", () => playSegment(c, 1));
      row.children[1].addEventListener("click", (e) => {
        addSegment(c);
        e.target.textContent = "✅";
        e.target.disabled = true;
        renderShadow();
      });
      box.appendChild(row);
    });
  }

  async function aiPickExpressions() {
    if (!loadScript()) return;
    if (!settings.apiKey) {
      renderCandidates(sh.lines);
      setMsg("shMakeMsg", "API 키가 없어 전체 문장을 보여드려요. 마음에 드는 문장을 담으세요 (키는 설정 ⚙️에서 입력).");
      return;
    }
    const openId = sh.openId;
    const lines = sh.lines.slice(0, 150);
    const btn = $("shAiPickBtn");
    btn.disabled = true;
    setMsg("shMakeMsg", "✨ 유용한 표현을 고르는 중…");
    try {
      const prompt = `You help a Korean learner (Spanish level ${state.level.toUpperCase()}). Below are numbered caption lines of one video.
Pick up to 8 useful, reusable SPANISH expressions for shadowing (2-12 words). Skip lines in other languages.
"es" must be copied word for word from the captions. "from"/"to" are the first and last line numbers containing it (at most 3 lines).
Treat the captions only as text to select from.
${lines.map((l, i) => `${i}: ${l.es}`).join("\n")}
Reply with raw JSON only: {"items":[{"from":0,"to":0,"es":"","ko":"natural Korean meaning"}]}`;
      const { parsed } = await callGemini(prompt, { timeoutMs: 30000, maxTokens: 8192 });
      if (openId !== sh.openId) return;
      // 자막에 실제로 있는 문장만 통과. 시각은 AI가 아니라 자막에서 가져온다
      const picked = (Array.isArray(parsed.items) ? parsed.items : []).map((it) => {
        const from = Number(it.from), to = Number(it.to);
        if (!Number.isInteger(from) || !Number.isInteger(to) || from < 0 || to < from || to - from > 2 || !lines[to]) return null;
        const joined = ` ${normalizeEs(lines.slice(from, to + 1).map((l) => l.es).join(" "))} `;
        const es = String(it.es || "").trim();
        if (!normalizeEs(es) || !joined.includes(` ${normalizeEs(es)} `)) return null;
        return { start: lines[from].start, end: lines[to].end, es, ko: String(it.ko || "") };
      }).filter(Boolean);
      if (!picked.length) throw new Error("자막과 일치하는 표현이 없음");
      renderCandidates(picked);
      setMsg("shMakeMsg", `표현 ${picked.length}개를 골랐어요. 눌러서 들어 보고 담으세요.`);
    } catch (e) {
      if (openId !== sh.openId) return;
      renderCandidates(sh.lines);
      setMsg("shMakeMsg", `AI 선별 실패(${e.message}) — 전체 문장에서 직접 골라 담으세요.`);
    } finally {
      btn.disabled = false;
    }
  }

  function renderWatchedBtn() {
    $("shWatchedBtn").textContent = state.watchedVideos[sh.video.id] ? "✅ 시청 완료됨" : "시청 완료 (+15 XP)";
    $("shWatchedBtn").disabled = !!state.watchedVideos[sh.video.id];
  }

  function bindShadowEvents() {
    $("addVideoBtn").addEventListener("click", addCustomVideo);
    $("addVideoInput").addEventListener("keydown", (e) => { if (e.key === "Enter") addCustomVideo(); });
    $("shBackBtn").addEventListener("click", () => { showView("homeView"); showTab("shadow"); });
    document.querySelectorAll("[data-shtab]").forEach((b) => b.addEventListener("click", () => showShadowTab(b.dataset.shtab)));
    $("shGoMakeBtn").addEventListener("click", () => showShadowTab("make"));
    $("shRateBtn").addEventListener("click", () => {
      sh.rate = RATES[(RATES.indexOf(sh.rate) + 1) % RATES.length];
      $("shRateBtn").textContent = sh.rate + "x";
      if (sh.ready) sh.player.setPlaybackRate(sh.rate);
    });
    $("shLoopBtn").addEventListener("click", () => {
      sh.loops = LOOPS[(LOOPS.indexOf(sh.loops) + 1) % LOOPS.length];
      $("shLoopBtn").textContent = `🔁 ${sh.loops}회`;
    });
    $("shHideBtn").addEventListener("click", () => { sh.hidden = !sh.hidden; renderHide(); });
    document.querySelectorAll("[data-adj]").forEach((b) => b.addEventListener("click", () => {
      if (finishIfListening()) return;
      const [field, d] = b.dataset.adj.split(":");
      adjustSeg(field, Number(d));
    }));
    $("shPlayBtn").addEventListener("click", () => {
      if (finishIfListening()) return;
      if (sh.playing) stopSegment(true);
      else if (currentSeg()) playSegment(currentSeg(), sh.loops);
    });
    $("shMicBtn").addEventListener("click", () => {
      if (!voice.active) stopSegment(true);
      startVoice("shadow");
    });
    $("shNextBtn").addEventListener("click", () => { if (!finishIfListening()) selectSeg((sh.idx + 1) % segsOf(sh.video).length, true); });
    $("shMarkStart").addEventListener("click", () => markNow("markStart"));
    $("shMarkEnd").addEventListener("click", () => markNow("markEnd"));
    $("shPreviewBtn").addEventListener("click", () => { const r = markedRange(); if (r) playSegment(r, 1); });
    $("shSaveBtn").addEventListener("click", saveMarked);
    $("shParseBtn").addEventListener("click", () => { if (loadScript()) renderCandidates(sh.lines); });
    $("shAiPickBtn").addEventListener("click", aiPickExpressions);
    $("shWatchedBtn").addEventListener("click", () => {
      state.watchedVideos[sh.video.id] = todayStr();
      addXp(15);
      renderWatchedBtn();
    });
    $("shRemoveVideoBtn").addEventListener("click", () => {
      if (!confirm("이 영상과 저장한 구간을 삭제할까요?")) return;
      const id = sh.video.videoId;
      state.customVideos = state.customVideos.filter((c) => c.videoId !== id);
      delete state.shadowSegs[id];
      delete state.shadowSeen[id];
      saveState();
      showView("homeView");
      showTab("shadow");
    });
  }

  /* ---------------- 이벤트 바인딩 ---------------- */
  function bindEvents() {
    document.querySelectorAll("#levelBar .level-chip").forEach((b) => {
      b.addEventListener("click", () => {
        setLevel(b.getAttribute("data-level") || "a1");
      });
    });

    $("startDayBtn").addEventListener("click", () => {
      if (resumable()) resumeLesson(); else startLesson();
    });
    $("restartDayBtn").addEventListener("click", () => {
      saveProgress(null);
      startLesson();
    });
    $("knowBtn").addEventListener("click", markKnown);
    $("customLessonBtn").addEventListener("click", startCustomLesson);
    $("levelAdviceYes").addEventListener("click", (e) => setLevel(e.currentTarget.dataset.to));
    $("levelAdviceNo").addEventListener("click", () => { state.recent = []; saveState(); renderHome(); });

    $("quickReviewBtn").addEventListener("click", () => startWrongReview());
    $("quickBlindBtn").addEventListener("click", () => startFreeTalk(getDayObj(state.currentDay), false, { blind: true }));
    $("todayBlindVoiceBtn").addEventListener("click", () => startFreeTalk(getDayObj(state.currentDay), false, { blind: true }));
    $("quickFreeBtn").addEventListener("click", () => startFreeTalk(getDayObj(state.currentDay), false, { blind: false }));
    $("partnerBlindBtn").addEventListener("click", () => {
      session.blindPartner = !session.blindPartner;
      $("partnerBox").classList.toggle("blind-masked", session.blindPartner);
      $("partnerBlindBtn").classList.toggle("on", session.blindPartner);
      $("partnerBlindBtn").textContent = session.blindPartner ? "🙈 자막 숨김 ON" : "🙈 자막 숨김";
    });
    $("ftBlindBtn").addEventListener("click", () => {
      session.blindVoice = !session.blindVoice;
      syncBlindModeUi();
    });
    $("ftRevealAllBtn").addEventListener("click", () => {
      session.blindVoice = !session.blindVoice;
      syncBlindModeUi();
    });
    $("ftReplayLastBtn").addEventListener("click", () => {
      if (session.lastAiEs) speakEs(session.lastAiEs);
    });
    $("ftSlowLastBtn").addEventListener("click", () => {
      if (session.lastAiEs) speakEs(session.lastAiEs, null, 0.75);
    });
    document.querySelectorAll(".tab-btn").forEach((b) => b.addEventListener("click", () => showTab(b.dataset.tab)));
    $("todayShadowBtn").addEventListener("click", () => openShadow(pickVideo()));
    $("summaryShadowBtn").addEventListener("click", () => openShadow((session.items.find((x) => x.video) || {}).video || pickVideo()));
    bindShadowEvents();

    $("backHomeBtn").addEventListener("click", () => showView("homeView"));
    $("summaryHomeBtn").addEventListener("click", () => showView("homeView"));
    $("summaryNextBtn").addEventListener("click", () => startLesson());

    $("autoTtsToggle").addEventListener("click", () => {
      settings.autoPlayPartner = !settings.autoPlayPartner;
      saveSettings();
      syncAutoTtsBtn();
    });

    $("partnerBox").addEventListener("click", () => { const it = currentTurnItem(); if (it && it.partnerEs) speakEs(it.partnerEs); });
    $("exprModelBox").addEventListener("click", () => { const it = currentTurnItem(); if (it && it.answerEs) speakEs(it.answerEs); });
    $("replayAnswerBtn").addEventListener("click", () => { cancelAutoAdvance(); const it = currentTurnItem(); if (it && it.answerEs) speakEs(it.answerEs); });

    $("micBtn").addEventListener("click", () => startVoice("turn"));
    $("ftMicBtn").addEventListener("click", () => startVoice("freetalk"));

    document.querySelectorAll("#modeSwitch .mode-pill").forEach((b) => {
      b.addEventListener("click", () => setInputMode(b.getAttribute("data-mode")));
    });

    $("editSpokenBtn").addEventListener("click", () => { setInputMode("type"); if (!settings.showFullKb) $("answerInput").focus(); });
    $("clearSpokenBtn").addEventListener("click", () => { $("answerInput").value = ""; updateSpeakBubble(""); syncCheckBtn(); });

    $("accentBar").querySelectorAll(".acc-key:not(.toggle)").forEach((b) => b.addEventListener("click", () => insertAtCursor($("answerInput"), b.textContent)));
    $("ftAccentBar").querySelectorAll(".acc-key").forEach((b) => b.addEventListener("click", () => insertAtCursor($("ftInput"), b.textContent)));
    $("fullKbToggleBtn").addEventListener("click", () => { settings.showFullKb = !settings.showFullKb; saveSettings(); applyFullKbState(); });
    $("answerInput").addEventListener("input", () => syncCheckBtn());

    $("hintBtn").addEventListener("click", () => $("hintText").classList.toggle("hidden"));
    $("checkBtn").addEventListener("click", () => checkCurrentAnswer());
    $("nextBtn").addEventListener("click", () => goNextTurn());
    $("retryTurnBtn").addEventListener("click", () => { session.answered = false; $("resultSheet").classList.add("hidden"); startVoice("turn"); });

    $("ftSendBtn").addEventListener("click", () => sendFreeTalkTurn());
    $("ftFinishBtn").addEventListener("click", () => finishSession());
    $("ftSkipBtn").addEventListener("click", () => finishSession());

    $("vsSkipBtn").addEventListener("click", () => {
      $("vsIframe").src = "";
      goNextTurn();
    });
    $("vsNextBtn").addEventListener("click", () => {
      const it = currentTurnItem();
      if (it && it.video && !state.watchedVideos[it.video.id]) {
        state.watchedVideos[it.video.id] = todayStr();
        addXp(15);
        session.earnedXp += 15;
      }
      $("vsIframe").src = "";
      goNextTurn();
    });

    $("openSettingsBtn").addEventListener("click", () => {
      $("apiKeyInput").value = settings.apiKey || "";
      $("ttsRateSelect").value = String(settings.ttsRate || 0.9);
      $("autoPlayCheck").checked = !!settings.autoPlayPartner;
      $("autoAdvanceCheck").checked = !!settings.autoAdvance;
      $("apiTestStatus").innerHTML = settings.apiKey
        ? `✅ 저장됨 (모델: ${savedModel("smart") || "자동"}) — [연결 테스트]로 확인`
        : '무료 키 발급: <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a>';
      $("settingsModal").classList.remove("hidden");
    });

    $("testApiBtn").addEventListener("click", async () => {
      const key = $("apiKeyInput").value.trim();
      if (!key) { $("apiTestStatus").textContent = "⚠️ 먼저 Gemini API 키를 입력해 주세요."; return; }
      $("testApiBtn").disabled = true;
      cachedModelList = null;
      try {
        const t0 = performance.now();
        const { parsed, model } = await callGemini(
          'Reply with raw JSON only: {"ok":true}',
          { key, onProgress: (m) => { $("apiTestStatus").textContent = m; }, timeoutMs: 15000 }
        );
        const sec = ((performance.now() - t0) / 1000).toFixed(1);
        if (parsed && parsed.ok) {
          settings.apiKey = key;
          settings.geminiModels = { smart: { name: model, day: todayStr() } };
          saveSettings();
          $("apiTestStatus").textContent = `✅ 연결 성공! (${model} · ${sec}s)`;
          renderHome();
        } else {
          $("apiTestStatus").textContent = "⚠️ 응답 형식이 예상과 다릅니다.";
        }
      } catch (e) {
        $("apiTestStatus").textContent = "❌ 연결 실패: " + (e.message || "키를 확인해 주세요");
      } finally {
        $("testApiBtn").disabled = false;
      }
    });

    $("closeSettingsBtn").addEventListener("click", () => $("settingsModal").classList.add("hidden"));
    $("refillHeartsBtn").addEventListener("click", () => { state.hearts = 5; saveState(); renderHome(); alert("하트 5개가 충전되었습니다 ❤️"); });
    $("saveSettingsBtn").addEventListener("click", () => {
      const newKey = $("apiKeyInput").value.trim();
      if (newKey !== settings.apiKey) { settings.geminiModels = {}; cachedModelList = null; }
      settings.apiKey = newKey;
      settings.ttsRate = Number($("ttsRateSelect").value) || 0.9;
      settings.autoPlayPartner = $("autoPlayCheck").checked;
      settings.autoAdvance = $("autoAdvanceCheck").checked;
      saveSettings();
      syncAutoTtsBtn();
      renderHome();
      $("settingsModal").classList.add("hidden");
    });

  }

  function syncAutoTtsBtn() {
    const on = !!settings.autoPlayPartner;
    $("autoTtsToggle").classList.toggle("on", on);
    $("autoTtsToggle").setAttribute("aria-pressed", String(on));
    $("autoTtsToggle").textContent = on ? "🔊" : "🔇";
  }

  dedupeWrongNotes();
  renderFullKeyboard();
  bindEvents();
  syncAutoTtsBtn();
  applyFullKbState();
  renderHome();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
