/* HablaLab 2.0 — 14일 연결형 스페인어 회화 엔진
   - 어제(Day N-1) 복습 3문장 → 오늘 새 패턴 4개 → 방금 배운 패턴 실전 대화 4턴 → AI 미니 자유 대화 5턴
   - 수준별(입문 A1 / 초급 A2 / 중급 B1) 문장 자동 조절
   - Day 완료 시 자동으로 Day N+1 진급 + 누적 습득 문장 기록
   - 안정적인 Gemini REST 호출(오류 투명 표시 + 모델 자동 탐색·캐시) */

(function () {
  "use strict";

  const DATA = window.HABLA_DATA;
  const STORE_KEY = "habla.v2.state";
  const LEGACY_STORE_KEY = "habla.state.v1";
  const SETTINGS_KEY = "habla.settings.v1";
  const PROGRESS_KEY = "habla.v2.progress";
  const DAILY_GOAL_XP = 150;
  const SILENCE_MS = 5000;

  const $ = (id) => document.getElementById(id);

  function todayStr() {
    const d = new Date();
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
      watchedVideos: legacy.watchedVideos || {}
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
      geminiModel: "",
      ttsRate: 0.9,
      autoPlayPartner: true,
      autoAdvance: true,
      showFullKb: false
    },
    safeJson(localStorage.getItem(SETTINGS_KEY), {})
  );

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
    return DATA.days.find((d) => d.day === dayNum) || DATA.days[0];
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

  function speakEs(text, onDone) {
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
      u.rate = Number(settings.ttsRate) || 0.9;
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

    // 빠르고 안정적인 flash-lite / flash 우선 (thinking 없는 빠른 응답 우선)
    const score = (n) => {
      let s = 0;
      if (/flash-lite/i.test(n)) s += 130;
      else if (/flash/i.test(n)) s += 100;
      if (/preview|exp/i.test(n)) s -= 20;
      const v = n.match(/gemini-(\d+(?:\.\d+)?)/i);
      if (v) s += parseFloat(v[1]) * 12;
      return s;
    };
    const models = all.sort((a, b) => score(b) - score(a)).slice(0, 4);
    if (!models.length) throw new Error("사용 가능한 Gemini 모델 없음");
    cachedModelList = { key, models };
    return models;
  }

  async function callGemini(prompt, keyOverride, onProgress, timeoutMs = 8000) {
    const key = (keyOverride ?? settings.apiKey ?? "").trim();
    if (!key) throw new Error("API 키 미입력");

    let models = [];
    if (!keyOverride && settings.geminiModel) {
      models = [settings.geminiModel];
    } else {
      models = await listAvailableModels(key, onProgress);
    }

    let lastErr = null;
    for (let i = 0; i < models.length; i++) {
      const m = models[i];
      if (onProgress) onProgress(`🔄 ${m} 연결 중 (${i + 1}/${models.length})…`);
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(key)}`;
        // 가장 호환성 높은 표준 페이로드 (모델별 thinkingConfig 오류 원천 차단)
        const body = {
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 220 }
        };
        const res = await fetchWithTimeout(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        }, timeoutMs);

        if (!res.ok) {
          let errText = `HTTP ${res.status}`;
          try { const j = await res.json(); if (j?.error?.message) errText += `: ${j.error.message.slice(0, 70)}`; } catch {}
          lastErr = new Error(`${m} ${errText}`);
          if (res.status === 401 || res.status === 403) throw lastErr;
          // 캐시된 모델이 실패하면 전체 목록으로 1회 재탐색
          if (!keyOverride && models.length === 1) {
            settings.geminiModel = "";
            saveSettings();
            cachedModelList = null;
            return await callGemini(prompt, key, onProgress, timeoutMs);
          }
          continue;
        }
        const data = await res.json();
        const txt = (data?.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("");
        const parsed = extractJson(txt);
        if (key === settings.apiKey && settings.geminiModel !== m) {
          settings.geminiModel = m;
          saveSettings();
        }
        return { parsed, model: m };
      } catch (e) {
        lastErr = e;
        if (String(e.message || "").match(/HTTP (401|403)/)) throw e;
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
      const { parsed } = await callGemini(prompt, null, null, 6000);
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
      const todayPats = dayObj.patterns.map((p) => esFor(p)).join(" | ");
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
      const { parsed } = await callGemini(prompt, null, null, 9000);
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
  const voice = { rec: null, active: false, target: "turn", committed: "", interim: "", hasSpoken: false, lastSpeechAt: 0, rafId: null };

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
    voice.lastSpeechAt = Date.now();
    if (target === "turn") {
      $("speakBubble").classList.add("active");
      $("speakText").textContent = "듣는 중… 천천히 말씀하세요";
      $("speakText").classList.add("placeholder");
      $("speakBubbleTools").classList.add("hidden");
    }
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
        let f = "", inter = "";
        for (let i = 0; i < e.results.length; i++) {
          const r = e.results[i];
          const t = (r[0] && r[0].transcript) || "";
          if (r.isFinal) f += " " + t; else inter += " " + t;
        }
        instText = (f + " " + inter).replace(/\s+/g, " ").trim();
        if (instText) { voice.hasSpoken = true; voice.lastSpeechAt = Date.now(); }
        const combined = (voice.committed + " " + instText).replace(/\s+/g, " ").trim();
        voice.interim = instText;
        onVoiceTranscript(combined, false);
      };

      rec.onerror = (e) => {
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
    } catch { stopVoice(false); }
  }

  function startSilenceLoop() {
    if (voice.rafId) cancelAnimationFrame(voice.rafId);
    const tick = () => {
      if (!voice.active) return;
      const limit = voice.hasSpoken ? SILENCE_MS : SILENCE_MS + 3000;
      const remain = Math.max(0, limit - (Date.now() - voice.lastSpeechAt));
      const sec = (remain / 1000).toFixed(1) + "s";
      if (voice.target === "turn") $("micTimer").textContent = sec;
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
    }
  }

  function updateVoiceUi(on) {
    if (voice.target === "turn") {
      $("micBtn").classList.toggle("listening", on);
      $("micLabel").textContent = on ? "듣는 중…" : "말하기";
      $("micTimer").classList.toggle("hidden", !on);
    } else {
      $("ftMicBtn").classList.toggle("listening", on);
      $("ftMicTimer").classList.toggle("hidden", !on);
    }
  }

  function onVoiceTranscript(text, isFinal) {
    if (!text) return;
    if (voice.target === "freetalk") { $("ftInput").value = text; return; }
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
    idx: 0,
    currentMode: "speak",
    answered: false,
    earnedXp: 0,
    ftTurn: 1,
    ftHistory: []
  };

  function currentTurnItem() { return session.items[session.idx] || null; }

  function pickVideoForDay(dayObj) {
    const videos = DATA.videos || [];
    if (!videos.length) return null;
    const levelMatched = videos.filter((v) => Array.isArray(v.levels) && v.levels.includes(state.level));
    const pool = levelMatched.length ? levelMatched : videos;
    return pool[(dayObj.day - 1) % pool.length] || videos[0];
  }

  function buildDayQueue(dayObj) {
    const queue = [];

    // 1. 지난 시간(Day N-1) 복습 3문장
    if (dayObj.day > 1) {
      const prevDay = getDayObj(dayObj.day - 1);
      prevDay.patterns.slice(0, 3).forEach((p, i) => {
        queue.push({
          phaseLabel: `1단계 · 지난 시간 복습 ${i + 1}/3`,
          phaseType: "recall",
          patternId: p.id,
          promptKo: p.ko,
          answerEs: esFor(p),
          a1: p.a1, a2: p.a2, b1: p.b1, alts: p.alts || [],
          tip: p.tip
        });
      });
    }

    // 2. 레벨별 유용한 유튜브 시청
    const dayVideo = pickVideoForDay(dayObj);
    if (dayVideo) {
      queue.push({
        phaseLabel: "2단계 · 레벨별 유튜브 시청",
        phaseType: "video",
        video: dayVideo
      });
    }

    // 3. 레벨별 유용한 표현 연습 (핵심 4패턴 따라 말하기 → 외워 말하기 → 실전 4턴 대화)
    dayObj.patterns.forEach((p, i) => {
      queue.push({
        phaseLabel: `3단계 · 표현 ${i + 1}/4 따라 말하기`,
        phaseType: "repeat",
        patternId: p.id,
        promptKo: p.ko,
        answerEs: esFor(p),
        a1: p.a1, a2: p.a2, b1: p.b1, alts: p.alts || [],
        tip: p.tip
      });
      queue.push({
        phaseLabel: `3단계 · 표현 ${i + 1}/4 외워 말하기`,
        phaseType: "recall",
        patternId: p.id,
        promptKo: p.ko,
        answerEs: esFor(p),
        a1: p.a1, a2: p.a2, b1: p.b1, alts: p.alts || [],
        tip: p.tip
      });
    });

    dayObj.dialogue.forEach((d, i) => {
      const p = dayObj.patterns[d.patternIdx] || dayObj.patterns[0];
      queue.push({
        phaseLabel: `3단계 · 실전 대화 ${i + 1}/4`,
        phaseType: "dialogue",
        patternId: p.id,
        partnerRole: dayObj.theme,
        partnerEs: d.partnerEs,
        partnerKo: d.partnerKo,
        promptKo: p.ko,
        answerEs: esFor(p),
        a1: p.a1, a2: p.a2, b1: p.b1, alts: p.alts || [],
        tip: p.tip
      });
    });

    // 4. 오늘 핵심 단어 연습 (4단어: 말하기 또는 4지선다)
    const allVocabPool = DATA.days.flatMap((d) => (d.vocab || []).map((v) => v.es));
    (dayObj.vocab || []).forEach((v, i) => {
      const distractors = allVocabPool.filter((x) => normalizeEs(x) !== normalizeEs(v.es));
      const pickedDist = [];
      while (pickedDist.length < 3 && distractors.length) {
        const r = Math.floor(Math.random() * distractors.length);
        const w = distractors.splice(r, 1)[0];
        if (!pickedDist.includes(w)) pickedDist.push(w);
      }
      const choices = [v.es, ...pickedDist];
      for (let j = choices.length - 1; j > 0; j--) {
        const k = Math.floor(Math.random() * (j + 1));
        [choices[j], choices[k]] = [choices[k], choices[j]];
      }
      queue.push({
        phaseLabel: `4단계 · 핵심 단어 ${i + 1}/${dayObj.vocab.length}`,
        phaseType: "vocab",
        promptKo: v.ko,
        answerEs: v.es,
        choices,
        alts: [],
        tip: v.tip || ""
      });
    });

    return queue;
  }

  function startDayLesson(dayNum, resumeIdx = 0) {
    const dayObj = getDayObj(dayNum);
    session.kind = "day";
    session.dayObj = dayObj;
    session.items = buildDayQueue(dayObj);
    session.idx = Math.min(resumeIdx, session.items.length - 1);
    session.answered = false;
    session.earnedXp = 0;

    showView("playView");
    $("turnArea").classList.remove("hidden");
    $("videoStageArea").classList.add("hidden");
    $("freeTalkArea").classList.add("hidden");
    renderTurn();
  }

  function startWrongReview() {
    dedupeWrongNotes();
    if (!state.wrongNotes.length) { alert("복습할 오답 문장이 없어요! 👍"); return; }
    session.kind = "review";
    session.dayObj = null;
    session.items = state.wrongNotes.slice(0, 8).map((w, i) => ({
      phaseLabel: `📝 오답 복습 ${i + 1}/${Math.min(8, state.wrongNotes.length)}`,
      phaseType: w.partnerEs ? "dialogue" : "recall",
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
      saveProgress({ day: session.dayObj.day, idx: session.idx, date: todayStr() });
    }

    session.answered = false;
    $("playStageTitle").textContent = session.dayObj ? `Day ${session.dayObj.day} · ${session.dayObj.title}` : "📝 오답 복습";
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
    $("levelMiniBadge").textContent = DATA.levels[state.level].label;

    const isRepeat = item.phaseType === "repeat";
    const isDialogue = item.phaseType === "dialogue" && item.partnerEs;
    const isVocab = item.phaseType === "vocab";

    $("partnerBox").classList.toggle("hidden", !isDialogue);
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

    if (item.patternId) {
      state.learnedPatterns[item.patternId] = true;
      saveState();
    }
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

    const k = normalizeEs(item.answerEs);
    if (k && !state.wrongNotes.some((w) => normalizeEs(w.answerEs) === k)) {
      state.wrongNotes.unshift({
        key: k, partnerEs: item.partnerEs || "", partnerKo: item.partnerKo || "",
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

  /* ---------------- 마무리: 오늘 표현으로 AI 미니 자유 대화 (5턴) ---------------- */
  function startFreeTalk(dayObj, fromDayLesson) {
    const targetDay = dayObj || getDayObj(state.currentDay);
    session.kind = fromDayLesson ? "day" : "freetalk";
    session.dayObj = targetDay;
    session.ftTurn = 1;
    session.ftHistory = [];

    showView("playView");
    $("turnArea").classList.add("hidden");
    $("videoStageArea").classList.add("hidden");
    $("freeTalkArea").classList.remove("hidden");
    $("ftFinishBtn").classList.add("hidden");
    $("playStageTitle").textContent = `Day ${targetDay.day} · 5단계 AI 자유 대화`;
    $("playStageSub").textContent = "1 / 5";
    $("playProgressBar").style.width = "88%";
    $("ftTopicLabel").textContent = `${targetDay.icon} ${targetDay.title}`;
    $("ftAiStatus").textContent = settings.apiKey ? `✨ ${settings.geminiModel || "Gemini AI"}` : "⚠️ 오프라인";
    $("ftTurnCounter").textContent = "1 / 5";
    $("ftMissionBox").textContent = "🎯 미션: " + targetDay.freeTalk.missionKo;
    $("ftInput").value = "";
    $("chatLog").innerHTML = "";

    session.ftHistory.push({ role: "ai", es: targetDay.freeTalk.openingEs });
    appendChat("ai", targetDay.freeTalk.openingEs, targetDay.freeTalk.openingKo);
    if (settings.autoPlayPartner) setTimeout(() => speakEs(targetDay.freeTalk.openingEs), 200);
  }

  function appendChat(role, es, ko, corrText) {
    const log = $("chatLog");
    const b = document.createElement("div");
    b.className = "bubble " + role;
    b.innerHTML = `<div>${escapeHtml(es)}</div>`;
    if (ko) b.innerHTML += `<span class="ko">${escapeHtml(ko)}</span>`;
    if (corrText) b.innerHTML += `<span class="corr">✏️ ${escapeHtml(corrText)}</span>`;
    if (role === "ai") { b.style.cursor = "pointer"; b.addEventListener("click", () => speakEs(es)); }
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

    const uBubble = appendChat("user", text, "", "");
    const thinking = appendChat("ai", "Pensando…", "AI가 내 말을 듣고 답하는 중…");

    session.ftHistory.push({ role: "user", es: text });
    const res = await aiFreeTalkReply(text, session.ftHistory, session.dayObj, session.ftTurn);
    thinking.remove();

    const corr = [res.correctionEs, res.correctionKo].filter(Boolean).join(" — ");
    if (corr) {
      const cEl = document.createElement("span");
      cEl.className = "corr";
      cEl.textContent = "✏️ " + corr;
      uBubble.appendChild(cEl);
    }
    $("ftAiStatus").textContent = res.isFallback ? "⚠️ 오류/오프라인" : `✨ ${settings.geminiModel || "Gemini AI"}`;
    appendChat("ai", res.replyEs, res.replyKo);
    session.ftHistory.push({ role: "ai", es: res.replyEs });

    addXp(10);
    session.earnedXp += 10;
    if (settings.autoPlayPartner) speakEs(res.replyEs);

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
    if (isDay) {
      const d = session.dayObj.day;
      state.completedDays[d] = todayStr();
      session.dayObj.patterns.forEach((p) => { state.learnedPatterns[p.id] = true; });
      state.stars += 3;
      // 완료한 Day 다음 날로 자동 진급!
      if (state.currentDay <= d) {
        state.currentDay = d < DATA.days.length ? d + 1 : 1;
      }
      saveState();
      saveProgress(null);
    }

    showView("summaryView");
    const totalLearned = Object.keys(state.learnedPatterns).length;
    $("summaryTitle").textContent = isDay ? `Day ${session.dayObj.day} 완료!` : "연습 완료!";
    $("summaryDesc").textContent = isDay
      ? `다음 레슨은 Day ${state.currentDay} (${getDayObj(state.currentDay).title})로 자동 이어집니다.`
      : "잘하셨어요! 꾸준히 말할수록 입이 트입니다.";
    $("sumXp").textContent = "+" + session.earnedXp;
    $("sumStars").textContent = isDay ? "+3" : "+1";
    $("sumLearned").textContent = totalLearned + "문장";

    const recap = $("learnedRecapList");
    recap.innerHTML = "";
    if (isDay) {
      session.dayObj.patterns.forEach((p) => {
        const row = document.createElement("div");
        row.className = "recap-item";
        row.innerHTML = `<b>${escapeHtml(esFor(p))}</b><span>${escapeHtml(p.ko)}</span>`;
        row.style.cursor = "pointer";
        row.addEventListener("click", () => speakEs(esFor(p)));
        recap.appendChild(row);
      });
      recap.classList.remove("hidden");
      $("summaryNextBtn").textContent = `Day ${state.currentDay} 바로 이어하기 →`;
      $("summaryNextBtn").classList.remove("hidden");
    } else {
      recap.classList.add("hidden");
      $("summaryNextBtn").classList.add("hidden");
    }
  }

  /* ---------------- 홈 렌더링 ---------------- */
  function showView(id) {
    cancelAutoAdvance();
    stopVoice(false);
    ["homeView", "playView", "summaryView"].forEach((v) => $(v).classList.toggle("hidden", v !== id));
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
      ? `✨ Gemini AI 연결됨 (${settings.geminiModel || "자동"})`
      : "어제에서 오늘로 이어지는 말하기 코스";

    const curDay = getDayObj(state.currentDay);
    const curVid = pickVideoForDay(curDay);
    $("todayDayBadge").textContent = `DAY ${curDay.day} · ${DATA.levels[state.level].label}`;
    $("todayDayTitle").textContent = `${curDay.icon} ${curDay.title}`;
    $("todayDayGoal").textContent = curDay.goalKo;
    $("arcReviewSub").textContent = curDay.day > 1 ? `Day ${curDay.day - 1} 핵심 3문장` : "Day 1은 영상부터!";
    $("arcVideoSub").textContent = curVid ? `${curVid.langTag} · ${curVid.duration}` : "3분 워밍업";
    $("arcPatternSub").textContent = `핵심 4문장 + 실전 대화 (${DATA.levels[state.level].label})`;
    $("todayDayEta").textContent = curDay.day > 1 ? "약 12분" : "약 10분";

    const canResume = savedProgress && savedProgress.day === curDay.day && savedProgress.idx > 0;
    $("startDayBtn").textContent = canResume ? `▶️ Day ${curDay.day} 이어하기` : `🎙️ Day ${curDay.day} 시작하기`;
    $("restartDayBtn").classList.toggle("hidden", !canResume);

    // 14일 로드맵
    const strip = $("roadmapStrip");
    strip.innerHTML = "";
    DATA.days.forEach((d) => {
      const done = !!state.completedDays[d.day];
      const isCur = d.day === state.currentDay;
      const node = document.createElement("button");
      node.type = "button";
      node.className = "day-node" + (done ? " done" : "") + (isCur ? " current" : "");
      node.innerHTML = `
        <div class="day-node-top">
          <span>DAY ${d.day}</span>
          <span>${done ? "✅" : isCur ? "▶" : d.icon}</span>
        </div>
        <strong>${d.title}</strong>
      `;
      node.addEventListener("click", () => startDayLesson(d.day, 0));
      strip.appendChild(node);
    });

    $("quickReviewCount").textContent = `${state.wrongNotes.length}문장`;

    // 유튜브 8편
    const videos = DATA.videos || [];
    if (videos.length) {
      const nextV = videos.find((v) => !state.watchedVideos[v.id]) || videos[0];
      $("todayVideoMeta").textContent = nextV.duration;
      $("todayVideoBanner").dataset.vidId = nextV.id;

      const vList = $("videoList");
      vList.innerHTML = "";
      videos.forEach((v) => {
        const done = !!state.watchedVideos[v.id];
        const card = document.createElement("button");
        card.type = "button";
        card.className = "video-card";
        card.innerHTML = `
          <img class="video-thumb" src="https://i.ytimg.com/vi/${v.videoId}/mqdefault.jpg" alt="${escapeHtml(v.title)}" loading="lazy">
          <div class="video-info">
            <strong>${escapeHtml(v.title)}</strong>
            <div class="video-meta-row">
              <span class="video-lang-tag">${escapeHtml(v.langTag)}</span>
              <span>${escapeHtml(v.channel)} · ${escapeHtml(v.duration)}</span>
              ${done ? '<span class="video-done">✅</span>' : ""}
            </div>
          </div>
        `;
        card.addEventListener("click", () => openVideoModal(v));
        vList.appendChild(card);
      });
    }
  }

  let activeVideo = null;
  function openVideoModal(v) {
    activeVideo = v;
    $("vmTag").textContent = `${v.langTag} · ${v.level}`;
    $("vmTitle").textContent = v.title;
    $("vmChannel").textContent = `${v.channel} · ${v.duration}`;
    $("vmSummary").textContent = v.summary;
    $("vmYtLink").href = `https://www.youtube.com/watch?v=${v.videoId}`;
    $("vmIframe").src = `https://www.youtube-nocookie.com/embed/${v.videoId}?rel=0&cc_load_policy=1`;
    $("vmCompleteBtn").textContent = state.watchedVideos[v.id] ? "✅ 시청 완료됨" : "✅ 시청 완료 (+15 XP)";
    $("videoModal").classList.remove("hidden");
  }

  function closeVideoModal() {
    $("vmIframe").src = "";
    $("videoModal").classList.add("hidden");
    activeVideo = null;
  }

  /* ---------------- 이벤트 바인딩 ---------------- */
  function bindEvents() {
    document.querySelectorAll("#levelBar .level-chip").forEach((b) => {
      b.addEventListener("click", () => {
        state.level = b.getAttribute("data-level") || "a1";
        saveState();
        renderHome();
      });
    });

    $("startDayBtn").addEventListener("click", () => {
      const idx = savedProgress && savedProgress.day === state.currentDay ? (savedProgress.idx || 0) : 0;
      startDayLesson(state.currentDay, idx);
    });
    $("restartDayBtn").addEventListener("click", () => {
      saveProgress(null);
      startDayLesson(state.currentDay, 0);
    });

    $("quickReviewBtn").addEventListener("click", () => startWrongReview());
    $("quickFreeBtn").addEventListener("click", () => startFreeTalk(getDayObj(state.currentDay), false));
    $("todayVideoBanner").addEventListener("click", () => {
      const id = $("todayVideoBanner").dataset.vidId;
      const v = (DATA.videos || []).find((x) => x.id === id) || (DATA.videos || [])[0];
      if (v) openVideoModal(v);
    });

    $("backHomeBtn").addEventListener("click", () => showView("homeView"));
    $("summaryHomeBtn").addEventListener("click", () => showView("homeView"));
    $("summaryNextBtn").addEventListener("click", () => startDayLesson(state.currentDay, 0));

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
        ? `✅ 저장됨 (모델: ${settings.geminiModel || "자동"}) — [연결 테스트]로 확인`
        : '무료 키 발급: <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a>';
      $("settingsModal").classList.remove("hidden");
    });

    $("testApiBtn").addEventListener("click", async () => {
      const key = $("apiKeyInput").value.trim();
      if (!key) { $("apiTestStatus").textContent = "⚠️ 먼저 Gemini API 키를 입력해 주세요."; return; }
      $("testApiBtn").disabled = true;
      cachedModelList = null;
      settings.geminiModel = "";
      try {
        const t0 = performance.now();
        const { parsed, model } = await callGemini(
          'Reply with raw JSON only: {"ok":true}',
          key,
          (m) => { $("apiTestStatus").textContent = m; },
          8000
        );
        const sec = ((performance.now() - t0) / 1000).toFixed(1);
        if (parsed && parsed.ok) {
          settings.apiKey = key;
          settings.geminiModel = model;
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
      if (newKey !== settings.apiKey) { settings.geminiModel = ""; cachedModelList = null; }
      settings.apiKey = newKey;
      settings.ttsRate = Number($("ttsRateSelect").value) || 0.9;
      settings.autoPlayPartner = $("autoPlayCheck").checked;
      settings.autoAdvance = $("autoAdvanceCheck").checked;
      saveSettings();
      syncAutoTtsBtn();
      renderHome();
      $("settingsModal").classList.add("hidden");
    });

    $("closeVideoBtn").addEventListener("click", () => closeVideoModal());
    $("vmCompleteBtn").addEventListener("click", () => {
      if (!activeVideo) return;
      if (!state.watchedVideos[activeVideo.id]) { state.watchedVideos[activeVideo.id] = todayStr(); addXp(15); }
      saveState();
      closeVideoModal();
      renderHome();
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
