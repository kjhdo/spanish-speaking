/* HablaLab v5 — 원스크린 음성 우선 스페인어 회화 엔진
   - 100dvh 고정 레이아웃 + 하단 도크/슬라이드업 결과 시트 (화면 출렁임 0)
   - 5초 침묵 대기 음성 인식 + 정답 시 원어민 음성(es-ES) 재생 후 부드러운 자동 전환
   - 말하기 화면에서 거대 가상 키보드 제거 → 입력/수정 시 1줄 스페인어 특수문자 바 + 접이식 풀자판 */

(function () {
  "use strict";

  const DATA = window.HABLA_DATA;
  const STORE_KEY = "habla.state.v1";
  const ROUTINE_KEY = "habla.routine.v1";
  const SETTINGS_KEY = "habla.settings.v1";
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

  /* ---------------- 저장소 ---------------- */
  const state = Object.assign(
    {
      hearts: 5,
      combo: 0,
      maxCombo: 0,
      xp: 0,
      todayXp: 0,
      todayDate: todayStr(),
      stars: 0,
      streak: 0,
      lastStudyDate: "",
      wrongNotes: [],
      scenarioStars: {},
      watchedVideos: {},
      masteredExprIds: {},
      nextScenarioIdx: 0
    },
    safeJson(localStorage.getItem(STORE_KEY), {})
  );

  if (state.todayDate !== todayStr()) {
    state.todayXp = 0;
    state.todayDate = todayStr();
  }

  // 기존 오답 노트 중복 자동 정리 (정규화된 스페인어 문장 기준 1개만 유지)
  function dedupeWrongNotes() {
    if (!Array.isArray(state.wrongNotes)) { state.wrongNotes = []; return; }
    const seen = new Set();
    const clean = [];
    for (const w of state.wrongNotes) {
      const norm = normalizeEs(w && w.answerEs);
      if (!norm || seen.has(norm)) continue;
      seen.add(norm);
      clean.push({ ...w, key: norm });
    }
    if (clean.length !== state.wrongNotes.length) {
      state.wrongNotes = clean;
      saveState();
    }
  }

  const settings = Object.assign(
    {
      apiKey: "",
      geminiModel: "",
      geminiFastModel: "",
      ttsRate: 0.9,
      autoPlayPartner: true,
      autoAdvance: true,
      showFullKb: false
    },
    safeJson(localStorage.getItem(SETTINGS_KEY), {})
  );

  let routine = safeJson(localStorage.getItem(ROUTINE_KEY), null);
  let autoAdvanceTimer = null;

  function cancelAutoAdvance() {
    if (autoAdvanceTimer) {
      clearTimeout(autoAdvanceTimer);
      autoAdvanceTimer = null;
    }
  }

  function saveState() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {} }
  function saveSettings() { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch {} }
  function saveRoutine() {
    try {
      if (routine) localStorage.setItem(ROUTINE_KEY, JSON.stringify(routine));
      else localStorage.removeItem(ROUTINE_KEY);
    } catch {}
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

  function addXp(amount) {
    state.xp += amount;
    state.todayXp += amount;
    touchStreak();
    saveState();
  }

  /* ---------------- 텍스트 정규화 & 매칭 ---------------- */
  function normalizeEs(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[¿?¡!.,;:"'()\-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function tokenizeEs(s) {
    return String(s || "").trim().split(/\s+/).filter(Boolean);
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

  function canonicalizeVariants(s) {
    return normalizeEs(s)
      .replace(/\b(me gustaria|quisiera|querria)\b/g, "quiero")
      .replace(/\b(disculpe|disculpa|perdona)\b/g, "perdon")
      .replace(/\b(buenos dias|buenas tardes|buenas noches|buenas)\b/g, "hola")
      .replace(/\b(muchisimas gracias|muchas gracias)\b/g, "gracias")
      .replace(/\b(puedes|podria|podrias)\b/g, "puede")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isLocalMatch(input, item) {
    const normIn = normalizeEs(input);
    if (!normIn) return false;
    const varIn = canonicalizeVariants(input);
    const candidates = [item.answerEs || item.es, ...(item.alts || [])].filter(Boolean);
    for (const c of candidates) {
      const nc = normalizeEs(c);
      const vc = canonicalizeVariants(c);
      if (normIn === nc || varIn === vc) return true;
      const inWords = normIn.split(" ").filter(Boolean);
      const cWords = nc.split(" ").filter(Boolean);
      if (inWords.length === cWords.length && nc.length >= 8 && levenshtein(normIn, nc) <= 2) return true;
      if (inWords.length >= cWords.length && similarityScore(varIn, vc) >= 0.88) return true;
    }
    return false;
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
      if (onDone) setTimeout(onDone, 900);
      return;
    }
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      if (onDone) onDone();
    };
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "es-ES";
      if (esVoice) u.voice = esVoice;
      u.rate = Number(settings.ttsRate) || 0.9;
      u.onend = done;
      u.onerror = done;
      window.speechSynthesis.speak(u);
      // 일부 모바일 브라우저에서 onend 미발생 대비 폴백
      const estMs = Math.max(1800, Math.min(5500, text.length * 95));
      if (onDone) setTimeout(done, estMs);
    } catch {
      done();
    }
  }

  /* ---------------- 음성 인식 (5초 침묵 대기, 조기 종료 방지) ---------------- */
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const voice = {
    rec: null,
    active: false,
    target: "turn",
    committed: "",
    interim: "",
    hasSpoken: false,
    lastSpeechAt: 0,
    rafId: null
  };

  function startVoice(target) {
    if (!SpeechRec) {
      alert("이 브라우저에서는 음성 인식을 지원하지 않습니다. Chrome 또는 Safari 최신 버전에서 이용해 주세요.");
      return;
    }
    cancelAutoAdvance();
    if (voice.active) {
      stopVoice(true);
      return;
    }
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
      rec.maxAlternatives = 3;

      let instanceText = "";

      rec.onresult = (e) => {
        let fullFinal = "";
        let fullInterim = "";
        for (let i = 0; i < e.results.length; i++) {
          const r = e.results[i];
          const t = (r[0] && r[0].transcript) || "";
          if (r.isFinal) fullFinal += " " + t;
          else fullInterim += " " + t;
        }
        instanceText = (fullFinal + " " + fullInterim).replace(/\s+/g, " ").trim();
        if (instanceText) {
          voice.hasSpoken = true;
          voice.lastSpeechAt = Date.now();
        }
        const combined = (voice.committed + " " + instanceText).replace(/\s+/g, " ").trim();
        voice.interim = instanceText;
        onVoiceTranscript(combined, false);
      };

      rec.onerror = (e) => {
        if (e.error === "not-allowed" || e.error === "service-not-allowed") {
          stopVoice(false);
          alert("마이크 권한이 필요합니다. 브라우저 주소창에서 마이크를 허용해 주세요.");
        }
      };

      rec.onend = () => {
        if (instanceText) {
          voice.committed = (voice.committed + " " + instanceText).replace(/\s+/g, " ").trim();
          voice.interim = "";
          instanceText = "";
        }
        if (voice.active) {
          setTimeout(() => {
            if (voice.active) spawnRecognition();
          }, 150);
        }
      };

      voice.rec = rec;
      rec.start();
    } catch {
      stopVoice(false);
    }
  }

  function startSilenceLoop() {
    if (voice.rafId) cancelAnimationFrame(voice.rafId);
    const tick = () => {
      if (!voice.active) return;
      const elapsed = Date.now() - voice.lastSpeechAt;
      const limit = voice.hasSpoken ? SILENCE_MS : SILENCE_MS + 3000;
      const remain = Math.max(0, limit - elapsed);

      if (voice.target === "turn") {
        $("micTimer").textContent = (remain / 1000).toFixed(1) + "s";
      } else {
        $("ftMicTimer").textContent = (remain / 1000).toFixed(1) + "s";
      }

      if (remain <= 0) {
        stopVoice(true);
        return;
      }
      voice.rafId = requestAnimationFrame(tick);
    };
    voice.rafId = requestAnimationFrame(tick);
  }

  function stopVoice(finalize) {
    const wasActive = voice.active;
    voice.active = false;
    if (voice.rafId) cancelAnimationFrame(voice.rafId);
    voice.rafId = null;
    if (voice.rec) {
      try { voice.rec.onend = null; voice.rec.stop(); } catch {}
      voice.rec = null;
    }
    updateVoiceUi(false);
    $("speakBubble").classList.remove("active");
    if (wasActive && finalize) {
      const combined = (voice.committed + " " + voice.interim).replace(/\s+/g, " ").trim();
      if (combined) onVoiceTranscript(combined, true);
      else if (voice.target === "turn" && !$("answerInput").value.trim()) {
        $("speakText").textContent = "아래 마이크를 누르고 천천히 스페인어로 말해 보세요";
        $("speakText").classList.add("placeholder");
      }
    }
  }

  function updateVoiceUi(listening) {
    if (voice.target === "turn") {
      $("micBtn").classList.toggle("listening", listening);
      $("micLabel").textContent = listening ? "듣는 중…" : "말하기";
      $("micTimer").classList.toggle("hidden", !listening);
    } else {
      $("ftMicBtn").classList.toggle("listening", listening);
      $("ftMicTimer").classList.toggle("hidden", !listening);
    }
  }

  function onVoiceTranscript(text, isFinal) {
    if (!text) return;
    if (voice.target === "freetalk") {
      $("ftInput").value = text;
      return;
    }
    const item = currentTurnItem();
    if (!item || session.answered) return;

    $("answerInput").value = text;
    updateSpeakBubble(text);

    if (session.currentMode === "tiles") {
      applySpeechToTiles(text);
    } else if (session.currentMode === "fill" && item.blankAnswer) {
      renderFillPreview(item, text);
    }
    syncCheckBtn();

    // 정답 문장 말하면 즉시 정답!
    if (isLocalMatch(text, item)) {
      stopVoice(false);
      handleCorrect(item, "🎙️ 말하기로 바로 맞혔어요!");
      return;
    }

    // 오인식 시 하트 차감 없이 확인/수정 후 채점 가능
    if (isFinal) {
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
      $("speakText").textContent = "아래 마이크를 누르고 천천히 스페인어로 말해 보세요";
      $("speakText").classList.add("placeholder");
      $("speakBubble").classList.remove("has-text");
      $("speakBubbleTools").classList.add("hidden");
    }
  }

  function syncCheckBtn() {
    let hasInput = false;
    if (session.currentMode === "tiles") {
      hasInput = tiles.placed.length > 0;
    } else {
      hasInput = $("answerInput").value.trim().length > 0;
    }
    $("checkBtn").disabled = !hasInput;
  }

  /* ---------------- 컴팩트 스페인어 특수문자 바 + 접이식 풀자판 ---------------- */
  const KB_ROWS = [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l", "ñ"],
    ["⇧", "z", "x", "c", "v", "b", "n", "m", "⌫"],
    ["?", ",", "스페이스", ".", "지우기"]
  ];
  let kbShift = false;

  function insertAtCursor(inputEl, ch) {
    const start = inputEl.selectionStart ?? inputEl.value.length;
    const end = inputEl.selectionEnd ?? inputEl.value.length;
    inputEl.value = inputEl.value.slice(0, start) + ch + inputEl.value.slice(end);
    const nextPos = start + ch.length;
    try { inputEl.setSelectionRange(nextPos, nextPos); } catch {}
    inputEl.dispatchEvent(new Event("input"));
  }

  function renderFullKeyboard() {
    const container = $("spanishKeyboard");
    const inputEl = $("answerInput");
    container.innerHTML = "";
    KB_ROWS.forEach((row) => {
      const rowEl = document.createElement("div");
      rowEl.className = "kb-row";
      row.forEach((k) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "kb-key";
        if (k === "⇧" || k === "⌫" || k === "지우기") btn.classList.add("wide");
        if (k === "스페이스") btn.classList.add("space");
        const disp = kbShift && k.length === 1 && /[a-zñ]/.test(k) ? k.toUpperCase() : k;
        btn.textContent = disp;
        btn.addEventListener("click", () => {
          if (k === "⇧") {
            kbShift = !kbShift;
            renderFullKeyboard();
            return;
          }
          if (k === "⌫") inputEl.value = inputEl.value.slice(0, -1);
          else if (k === "지우기") inputEl.value = "";
          else if (k === "스페이스") insertAtCursor(inputEl, " ");
          else {
            insertAtCursor(inputEl, disp);
            if (kbShift) { kbShift = false; renderFullKeyboard(); }
            return;
          }
          inputEl.dispatchEvent(new Event("input"));
        });
        rowEl.appendChild(btn);
      });
      container.appendChild(rowEl);
    });
  }

  function applyFullKbState() {
    const show = !!settings.showFullKb;
    $("spanishKeyboard").classList.toggle("hidden", !show);
    $("answerInput").readOnly = show;
    $("fullKbToggleBtn").textContent = show ? "기기" : "자판";
  }

  /* ---------------- 타일 빌더 (터치 Pointer Events 드래그 + 삽입 커서) ---------------- */
  const tiles = { pool: [], placed: [], insertPos: 0 };

  function initTilesForItem(item) {
    const words = tokenizeEs(item.answerEs || item.es);
    const extras = (item.distractors || []).slice(0, 3);
    const all = [...words, ...extras].map((word, idx) => ({ id: idx, word, used: false }));
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [all[i], all[j]] = [all[j], all[i]];
    }
    tiles.pool = all;
    tiles.placed = [];
    tiles.insertPos = 0;
    renderTiles();
  }

  function applySpeechToTiles(transcript) {
    const spoken = normalizeEs(transcript).split(" ").filter(Boolean);
    tiles.pool.forEach((p) => { p.used = false; });
    tiles.placed = [];
    for (const sw of spoken) {
      const hit = tiles.pool.find((p) => !p.used && normalizeEs(p.word) === sw);
      if (hit) {
        hit.used = true;
        tiles.placed.push({ id: hit.id, word: hit.word });
      }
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
      slot.addEventListener("click", () => {
        tiles.insertPos = pos;
        renderTiles();
      });
      return slot;
    };

    ansEl.appendChild(makeSlot(0));
    tiles.placed.forEach((t, idx) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "tile-chip placed";
      chip.dataset.placedIdx = String(idx);
      chip.textContent = t.word;

      chip.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        const startX = e.clientX;
        const startY = e.clientY;
        let isDragging = false;
        let ghost = null;
        let dropPos = idx;

        try { chip.setPointerCapture(e.pointerId); } catch {}

        const computeDropPos = (cx, cy) => {
          const chips = Array.from(ansEl.querySelectorAll(".tile-chip.placed"));
          if (!chips.length) return 0;
          let bestPos = chips.length;
          let bestDist = Infinity;
          chips.forEach((el, i) => {
            const r = el.getBoundingClientRect();
            const midX = r.left + r.width / 2;
            const midY = r.top + r.height / 2;
            const dist = Math.abs(cy - midY) * 2.5 + Math.abs(cx - midX);
            if (dist < bestDist) {
              bestDist = dist;
              bestPos = cx < midX ? i : i + 1;
            }
          });
          return bestPos;
        };

        const highlightSlot = (pos) => {
          ansEl.querySelectorAll(".tile-slot").forEach((s) => {
            s.classList.toggle("drop-target", Number(s.dataset.slotPos) === pos);
          });
        };

        const onMove = (me) => {
          if (!isDragging && Math.hypot(me.clientX - startX, me.clientY - startY) > 6) {
            isDragging = true;
            chip.classList.add("dragging");
            ghost = document.createElement("div");
            ghost.className = "tile-ghost";
            ghost.textContent = t.word;
            document.body.appendChild(ghost);
          }
          if (isDragging && ghost) {
            ghost.style.left = me.clientX + "px";
            ghost.style.top = me.clientY + "px";
            dropPos = computeDropPos(me.clientX, me.clientY);
            highlightSlot(dropPos);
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
          const dragged = isDragging;
          const targetPos = dropPos;
          cleanup();
          if (dragged) {
            if (targetPos !== idx && targetPos !== idx + 1) movePlacedTile(idx, targetPos);
          } else {
            const poolItem = tiles.pool.find((p) => p.id === t.id);
            if (poolItem) poolItem.used = false;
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

  function movePlacedTile(fromIdx, toIdx) {
    const [moved] = tiles.placed.splice(fromIdx, 1);
    const target = fromIdx < toIdx ? Math.max(0, toIdx - 1) : toIdx;
    tiles.placed.splice(target, 0, moved);
    tiles.insertPos = target + 1;
    renderTiles();
  }

  /* ---------------- Gemini API (라이브 모델 자동 탐색 + JSON 안전 파싱) ---------------- */
  let resolvedGeminiModels = null;

  function extractJson(text) {
    const cleaned = String(text || "").trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    return JSON.parse(cleaned);
  }

  async function fetchWithTimeout(url, opts = {}, ms = 9000) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      return await fetch(url, Object.assign({}, opts, { signal: ctrl.signal }));
    } catch (e) {
      if (e && e.name === "AbortError") throw new Error(`시간 초과 (${Math.round(ms / 1000)}초)`);
      throw e;
    } finally {
      clearTimeout(timer);
    }
  }

  async function discoverGeminiModels(key, onProgress) {
    if (resolvedGeminiModels && resolvedGeminiModels.key === key && resolvedGeminiModels.list.length) {
      return resolvedGeminiModels.list;
    }
    if (onProgress) onProgress("🔄 사용 가능한 Gemini 모델 조회 중…");
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`;
    const res = await fetchWithTimeout(url, {}, 8000);
    if (!res.ok) {
      let msg = `HTTP ${res.status}`;
      try { const j = await res.json(); if (j?.error?.message) msg += `: ${j.error.message.slice(0, 80)}`; } catch {}
      throw new Error(`모델 목록 조회 실패 (${msg})`);
    }
    const data = await res.json();
    const all = (data.models || [])
      .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes("generateContent"))
      .map((m) => String(m.name || "").replace(/^models\//, ""))
      .filter((n) => n.startsWith("gemini-") && !/embedding|tts|image|audio|vision|robotics|computer-use|deep-research|thinking|live|native/i.test(n));

    const scoreChat = (n) => {
      let s = 0;
      if (/flash/i.test(n)) s += 100;
      if (/lite/i.test(n)) s -= 15;
      if (/preview|exp/i.test(n)) s -= 15;
      const ver = n.match(/gemini-(\d+(?:\.\d+)?)/i);
      if (ver) s += parseFloat(ver[1]) * 20;
      return s;
    };
    const scoreFast = (n) => {
      let s = 0;
      if (/flash-lite/i.test(n)) s += 150;
      else if (/flash/i.test(n)) s += 90;
      if (/preview|exp/i.test(n)) s -= 15;
      const ver = n.match(/gemini-(\d+(?:\.\d+)?)/i);
      if (ver) s += parseFloat(ver[1]) * 15;
      return s;
    };
    const chatList = [...all].sort((a, b) => scoreChat(b) - scoreChat(a)).slice(0, 4);
    const fastList = [...all].sort((a, b) => scoreFast(b) - scoreFast(a)).slice(0, 4);
    if (!chatList.length) throw new Error("사용 가능한 Gemini 텍스트 모델이 없습니다.");
    resolvedGeminiModels = { key, list: chatList, fastList, active: chatList[0], activeFast: fastList[0] };
    return chatList;
  }

  function buildThinkingConfig(model) {
    // Gemini 3.x+는 thinkingLevel: "low" 사용 (minimal은 3.8-flash에서 400 오류, thinkingBudget:0도 3.x에서 400 오류)
    const verMatch = String(model || "").match(/gemini-(\d+(?:\.\d+)?)/i);
    const ver = verMatch ? parseFloat(verMatch[1]) : 3;
    if (ver >= 3) return { thinkingLevel: "low" };
    if (ver >= 2.5) return { thinkingBudget: 0 };
    return null;
  }

  async function callGeminiJson(prompt, apiKeyOverride, onProgress, opts = {}) {
    const key = (apiKeyOverride ?? settings.apiKey ?? "").trim();
    if (!key) throw new Error("NO_API_KEY");
    const useFast = !!opts.fast;
    const timeoutMs = opts.timeoutMs || (useFast ? 6000 : 10000);
    const maxTokens = opts.maxOutputTokens || (useFast ? 100 : 240);

    let models = [];
    const cached = useFast ? settings.geminiFastModel : settings.geminiModel;
    if (!opts.forceDiscover && cached && key === settings.apiKey) {
      models = [cached];
    } else {
      await discoverGeminiModels(key, onProgress);
      models = useFast ? (resolvedGeminiModels.fastList || resolvedGeminiModels.list) : resolvedGeminiModels.list;
    }

    let lastErr = null;
    for (let i = 0; i < models.length; i++) {
      const model = models[i];
      if (onProgress) onProgress(`🔄 ${model} 연결 중 (${i + 1}/${models.length})…`);
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`;
        const baseCfg = {
          responseMimeType: "application/json",
          temperature: useFast ? 0.1 : 0.5,
          maxOutputTokens: maxTokens
        };
        const tCfg = buildThinkingConfig(model);
        const doPost = (includeThinking) => fetchWithTimeout(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: includeThinking && tCfg
              ? Object.assign({}, baseCfg, { thinkingConfig: tCfg })
              : baseCfg
          })
        }, timeoutMs);

        let res = await doPost(true);
        if (res.status === 400 && tCfg) res = await doPost(false);

        if (!res.ok) {
          let errMsg = `HTTP ${res.status}`;
          try {
            const errJson = await res.json();
            if (errJson?.error?.message) errMsg += `: ${errJson.error.message.slice(0, 80)}`;
          } catch {}
          lastErr = new Error(`${model} ${errMsg}`);
          if (res.status === 401 || res.status === 403) throw lastErr;
          if (!opts.forceDiscover && models.length === 1) {
            if (useFast) settings.geminiFastModel = "";
            else settings.geminiModel = "";
            return await callGeminiJson(prompt, apiKeyOverride, onProgress, Object.assign({}, opts, { forceDiscover: true }));
          }
          continue;
        }
        const data = await res.json();
        const txt = (data?.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("");
        if (resolvedGeminiModels) {
          if (useFast) resolvedGeminiModels.activeFast = model;
          else resolvedGeminiModels.active = model;
        }
        if (key === settings.apiKey) {
          if (useFast && settings.geminiFastModel !== model) { settings.geminiFastModel = model; saveSettings(); }
          if (!useFast && settings.geminiModel !== model) { settings.geminiModel = model; saveSettings(); }
        }
        return extractJson(txt);
      } catch (e) {
        lastErr = e;
        if (String(e.message || "").match(/HTTP (401|403)/)) throw e;
      }
    }
    throw lastErr || new Error("Gemini API 실패");
  }

  async function aiGradeVariant(userInput, item) {
    if (!settings.apiKey) return null;
    try {
      const prompt = `Spanish tutor. Korean intent: "${item.promptKo || item.ko}". Ref: "${item.answerEs || item.es}". User: "${userInput}".
Accept if natural Spanish with same meaning (minor accent/tú-usted ok).
JSON ONLY: {"accept":boolean,"corrected":"Spanish","feedbackKo":"1 short Korean sentence"}`;
      return await callGeminiJson(prompt, null, null, { fast: true, timeoutMs: 6000, maxOutputTokens: 100 });
    } catch {
      return null;
    }
  }

  async function aiFreeTalkReply(userText, history, topic, turnNum) {
    if (!settings.apiKey) {
      const fallback = DATA.offlineFreeTalkReplies[Math.min(turnNum - 1, DATA.offlineFreeTalkReplies.length - 1)];
      return {
        isFallback: true,
        correctionEs: "",
        correctionKo: "⚠️ Gemini API 키가 저장되지 않아 오프라인 고정 응답 모드입니다. 홈 우측 상단 ⚙️에서 키를 입력·저장해 주세요.",
        replyEs: fallback.es,
        replyKo: fallback.ko
      };
    }
    try {
      const histText = history.slice(-10).map((h) => `${h.role === "ai" ? "Partner" : "Learner"}: ${h.es}`).join("\n");
      const prompt = `You are a warm, attentive Spanish conversation partner (Spain Spanish, casual tú form) chatting with a Korean learner.
Topic: "${topic.title}"
Turn: ${turnNum} of 10.
Full conversation so far:
${histText}

CRITICAL RULES:
1. You MUST directly react to the EXACT meaning and details of the learner's latest message ("${userText}") — never ignore what they said or give a generic unrelated question!
2. If the learner wrote in Korean or mixed Korean/Spanish, kindly understand what they meant, show how to say it naturally in Spanish in correctionEs, and reply to the content!
3. Check the learner's Spanish gently:
   - If natural, leave correctionEs as "" and put a brief warm Korean compliment in correctionKo.
   - If there's a grammar/wording error or a more natural way, put the improved Spanish sentence in correctionEs and a 1-sentence Korean explanation in correctionKo.
4. Reply naturally in 1–2 short, conversational Spanish sentences (replyEs) + natural Korean translation (replyKo). Ask a follow-up question directly connected to what the learner just told you (unless turn == 10, then wrap up warmly referencing what you talked about).
Return JSON ONLY: {"correctionEs": "", "correctionKo": "", "replyEs": "", "replyKo": ""}`;
      const res = await callGeminiJson(prompt);
      if (!res || !res.replyEs) throw new Error("Empty replyEs");
      return res;
    } catch (e) {
      const fallback = DATA.offlineFreeTalkReplies[Math.min(turnNum - 1, DATA.offlineFreeTalkReplies.length - 1)];
      return {
        isFallback: true,
        correctionEs: "",
        correctionKo: `⚠️ Gemini 연결 오류(${e.message || "네트워크"})로 기본 응답이 표시됐습니다. 설정 ⚙️에서 [연결 테스트]를 눌러 확인해 주세요.`,
        replyEs: fallback.es,
        replyKo: fallback.ko
      };
    }
  }

  /* ---------------- 세션 상태 ---------------- */
  const session = {
    isRoutine: false,
    kind: "scenario",
    title: "",
    role: "상대방",
    items: [],
    idx: 0,
    currentMode: "speak",
    answered: false,
    earnedXp: 0,
    earnedStars: 0,
    bestCombo: 0,
    scenarioId: null,
    ftTopic: null,
    ftTurn: 1,
    ftHistory: []
  };

  function currentTurnItem() { return session.items[session.idx] || null; }

  function showView(id) {
    cancelAutoAdvance();
    stopVoice(false);
    ["homeView", "playView", "summaryView"].forEach((v) => $(v).classList.toggle("hidden", v !== id));
    if (id === "homeView") renderHome();
  }

  function renderHome() {
    $("statStreak").textContent = state.streak;
    $("statHearts").textContent = state.hearts;
    $("statStars").textContent = state.stars;
    $("statCombo").textContent = state.combo;
    $("statTodayXp").textContent = state.todayXp;
    $("goalBar").style.width = Math.min(100, (state.todayXp / DAILY_GOAL_XP) * 100) + "%";

    const wrongLen = Math.min(8, state.wrongNotes.length);
    $("reviewCountBadge").textContent = wrongLen > 0 ? `${wrongLen}문장` : "없음 (건너뜀)";
    $("quickReviewCount").textContent = state.wrongNotes.length;
    $("routineEta").textContent = wrongLen > 0 ? "약 15분" : "약 12분";

    const nextSc = pickNextUncompletedScenario();
    $("routineScenarioLabel").textContent = `${nextSc.icon} ${nextSc.title} (8턴)`;

    const stepOrder = ["review", "expressions", "scenario", "freetalk"];
    const stepItems = document.querySelectorAll("#routineStepList li");
    const isTodayRoutineActive = routine && !routine.completed && (!routine.date || routine.date === todayStr());
    if (isTodayRoutineActive) {
      $("startRoutineBtn").textContent = "▶️ 루틴 이어하기";
      $("restartRoutineBtn").classList.remove("hidden");
      const curIdx = stepOrder.indexOf(routine.step);
      stepItems.forEach((li) => {
        const i = stepOrder.indexOf(li.getAttribute("data-rstep"));
        li.classList.toggle("done", i < curIdx);
        li.classList.toggle("active", i === curIdx);
      });
    } else {
      $("startRoutineBtn").textContent = "🎙️ 오늘 루틴 시작";
      $("restartRoutineBtn").classList.add("hidden");
      stepItems.forEach((li) => li.classList.remove("done", "active"));
    }

    $("aiModeBadge").textContent = settings.apiKey ? "✨ Gemini AI 채점·대화 ON" : "기본 채점 모드";

    const grid = $("scenarioGrid");
    grid.innerHTML = "";
    DATA.scenarios.forEach((sc) => {
      const st = state.scenarioStars[sc.id] || 0;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "scenario-card";
      btn.innerHTML = `
        <div class="scenario-top">
          <span>${sc.icon}</span>
          <span class="scenario-stars">${"⭐".repeat(Math.min(3, st)) || "☆☆☆"}</span>
        </div>
        <strong>${sc.title}</strong>
        <small>${sc.subtitle}</small>
      `;
      btn.addEventListener("click", () => startScenario(sc.id, false));
      grid.appendChild(btn);
    });

    // 오늘의 워밍업 추천 영상 + 8편 리스트
    const videos = DATA.videos || [];
    if (videos.length) {
      const unwatched = videos.find((v) => !(state.watchedVideos && state.watchedVideos[v.id])) || videos[state.nextScenarioIdx % videos.length];
      $("todayVideoTitle").textContent = unwatched.title;
      const doneToday = !!(state.watchedVideos && state.watchedVideos[unwatched.id]);
      $("todayVideoMeta").textContent = doneToday ? "✅ 완료" : `${unwatched.langTag} · ${unwatched.duration}`;
      $("todayVideoBanner").dataset.vidId = unwatched.id;

      const vList = $("videoList");
      vList.innerHTML = "";
      videos.forEach((v) => {
        const done = !!(state.watchedVideos && state.watchedVideos[v.id]);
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
    if (!v) return;
    activeVideo = v;
    $("vmTag").textContent = `${v.langTag} · ${v.level}`;
    $("vmTitle").textContent = v.title;
    $("vmChannel").textContent = `${v.channel} · ${v.duration}`;
    $("vmSummary").textContent = v.summary;
    $("vmYtLink").href = `https://www.youtube.com/watch?v=${v.videoId}`;
    $("vmIframe").src = `https://www.youtube-nocookie.com/embed/${v.videoId}?rel=0&cc_load_policy=1`;
    const already = !!(state.watchedVideos && state.watchedVideos[v.id]);
    $("vmCompleteBtn").textContent = already ? "✅ 시청 완료됨" : "✅ 시청 완료 (+15 XP)";
    $("videoModal").classList.remove("hidden");
  }

  function closeVideoModal() {
    $("vmIframe").src = "";
    $("videoModal").classList.add("hidden");
    activeVideo = null;
  }

  /* ---------------- 루틴 진행 ---------------- */
  function pickNextUncompletedScenario() {
    // 아직 별(완료 기록)이 없는 상황을 우선 선택해 이미 배운 상황 반복 방지
    const n = DATA.scenarios.length;
    for (let i = 0; i < n; i++) {
      const idx = (state.nextScenarioIdx + i) % n;
      const sc = DATA.scenarios[idx];
      if (!state.scenarioStars[sc.id]) {
        state.nextScenarioIdx = idx;
        return sc;
      }
    }
    return DATA.scenarios[state.nextScenarioIdx % n];
  }

  function startOrResumeRoutine(forceNew) {
    // 날짜가 바뀐 이전 루틴은 자동으로 새 오늘 루틴으로 갱신
    const isStaleDay = routine && routine.date && routine.date !== todayStr();
    if (forceNew || !routine || routine.completed || isStaleDay) {
      const sc = pickNextUncompletedScenario();
      routine = {
        date: todayStr(),
        step: state.wrongNotes.length > 0 ? "review" : "expressions",
        scenarioId: sc.id,
        itemIdx: 0,
        ftTurn: 1,
        completed: false
      };
      saveRoutine();
    }
    runRoutineStep();
  }

  function runRoutineStep() {
    if (!routine) return showView("homeView");
    if (routine.step === "review") {
      if (!state.wrongNotes.length) {
        routine.step = "expressions";
        routine.itemIdx = 0;
        saveRoutine();
        return runRoutineStep();
      }
      startReview(true, routine.itemIdx || 0);
    } else if (routine.step === "expressions") {
      startExpressions(true, routine.itemIdx || 0);
    } else if (routine.step === "scenario") {
      startScenario(routine.scenarioId, true, routine.itemIdx || 0);
    } else if (routine.step === "freetalk") {
      startFreeTalk(true, routine.ftTurn || 1);
    } else {
      routine.completed = true;
      state.nextScenarioIdx = (state.nextScenarioIdx + 1) % DATA.scenarios.length;
      saveState();
      saveRoutine();
      showView("homeView");
    }
  }

  function advanceRoutineStep() {
    if (!routine) return showView("homeView");
    const nextMap = { review: "expressions", expressions: "scenario", scenario: "freetalk", freetalk: "done" };
    const next = nextMap[routine.step];
    if (next === "done") {
      routine.completed = true;
      state.nextScenarioIdx = (state.nextScenarioIdx + 1) % DATA.scenarios.length;
      saveState();
      saveRoutine();
      showView("homeView");
      return;
    }
    routine.step = next;
    routine.itemIdx = 0;
    routine.ftTurn = 1;
    saveRoutine();
    runRoutineStep();
  }

  function startReview(isRoutine, startIdx = 0) {
    const items = state.wrongNotes.slice(0, 8).map((w) => ({ ...w, mode: "speak", isReviewItem: true }));
    if (!items.length) { alert("복습할 오답 문장이 없어요!"); return; }
    beginTurnSession({ isRoutine, kind: "review", title: "1단계 · 오답 복습", role: "오답 복습", items, idx: Math.min(startIdx, items.length - 1) });
  }

  function startExpressions(isRoutine, startIdx = 0) {
    if (!state.masteredExprIds) state.masteredExprIds = {};
    // 아직 마스터하지 않은 새 표현 8개를 우선 선별 (전부 마스터하면 1회전 리셋)
    let unlearned = DATA.expressions.filter((e) => !state.masteredExprIds[e.id]);
    if (unlearned.length < 8) {
      const rest = DATA.expressions.filter((e) => state.masteredExprIds[e.id]);
      if (unlearned.length === 0) {
        state.masteredExprIds = {};
        saveState();
        unlearned = DATA.expressions.slice();
      } else {
        unlearned = unlearned.concat(rest);
      }
    }
    const picked = unlearned.slice(0, 8);
    const items = [];
    picked.forEach((e, i) => {
      items.push({ exprId: e.id, exprPhase: "repeat", exprNum: i + 1, promptKo: e.ko, answerEs: e.es, alts: e.alts || [], usage: e.usage, mode: "speak" });
      items.push({ exprId: e.id, exprPhase: "recall", exprNum: i + 1, promptKo: e.ko, answerEs: e.es, alts: e.alts || [], usage: e.usage, mode: "speak" });
    });
    beginTurnSession({ isRoutine, kind: "expressions", title: "2단계 · 유용한 표현", role: "표현 연습", items, idx: Math.min(startIdx, items.length - 1) });
  }

  function startScenario(scenarioId, isRoutine, startIdx = 0) {
    const sc = DATA.scenarios.find((s) => s.id === scenarioId) || DATA.scenarios[0];
    beginTurnSession({
      isRoutine, kind: "scenario", title: `${sc.icon} ${sc.title}`, role: sc.role,
      scenarioId: sc.id, items: sc.turns.map((t, i) => ({ ...t, key: `${sc.id}:${i}` })),
      idx: Math.min(startIdx, sc.turns.length - 1)
    });
  }

  function beginTurnSession(cfg) {
    Object.assign(session, {
      isRoutine: !!cfg.isRoutine, kind: cfg.kind, title: cfg.title, role: cfg.role || "상대방",
      scenarioId: cfg.scenarioId || null, items: cfg.items, idx: cfg.idx || 0,
      answered: false, earnedXp: 0, earnedStars: 0, bestCombo: 0
    });
    showView("playView");
    $("turnArea").classList.remove("hidden");
    $("freeTalkArea").classList.add("hidden");
    renderTurn();
  }

  /* ---------------- 턴 렌더링 ---------------- */
  function renderTurn() {
    cancelAutoAdvance();
    stopVoice(false);
    const item = currentTurnItem();
    if (!item) return finishTurnSession();

    if (session.isRoutine && routine) {
      routine.itemIdx = session.idx;
      saveRoutine();
    }

    session.answered = false;
    $("playStageTitle").textContent = session.title;
    $("playStageSub").textContent = `${session.idx + 1} / ${session.items.length}`;
    $("playHearts").textContent = state.hearts;
    $("playProgressBar").style.width = ((session.idx / session.items.length) * 100) + "%";
    $("resultSheet").classList.add("hidden");

    const isExpr = session.kind === "expressions";
    $("partnerBox").classList.toggle("hidden", isExpr || !item.partnerEs);
    $("exprModelBox").classList.toggle("hidden", !isExpr);

    if (isExpr) {
      const isRepeat = item.exprPhase === "repeat";
      $("exprPhaseBadge").textContent = isRepeat ? `표현 ${item.exprNum}/8 · 따라 말하기` : `표현 ${item.exprNum}/8 · 외워 말하기`;
      $("exprModelEs").textContent = isRepeat ? item.answerEs : "🙈 뜻만 보고 스페인어로 말해 보세요";
      $("exprModelUsage").textContent = isRepeat ? item.usage : "기억이 안 나면 좌측 💡 힌트를 눌러 보세요";
      $("promptLabel").textContent = isRepeat ? "소리 내어 따라 말하세요" : "한국어 뜻을 보고 외워서 말하세요";
      if (isRepeat && settings.autoPlayPartner) setTimeout(() => speakEs(item.answerEs), 220);
    } else if (item.partnerEs) {
      $("partnerRole").textContent = session.role;
      $("partnerEs").textContent = item.partnerEs;
      $("partnerKo").textContent = item.partnerKo || "";
      $("promptLabel").textContent = "이렇게 말해 보세요";
      if (settings.autoPlayPartner) setTimeout(() => speakEs(item.partnerEs), 220);
    } else {
      $("promptLabel").textContent = "스페인어로 말해 보세요";
    }

    $("promptKo").textContent = item.promptKo || "";
    $("hintText").classList.add("hidden");
    $("hintText").textContent = item.hint || item.usage || item.answerEs;
    $("answerInput").value = "";
    updateSpeakBubble("");

    const hasBlank = Boolean(item.blankTemplate && item.blankAnswer);
    document.querySelectorAll("#modeSwitch .mode-pill").forEach((b) => {
      const m = b.getAttribute("data-mode");
      b.classList.toggle("hidden", m === "fill" && !hasBlank);
    });
    $("modeSwitch").classList.toggle("hidden", isExpr);

    setInputMode(isExpr ? "speak" : (item.mode || "speak"), item);
    syncCheckBtn();
  }

  function setInputMode(mode, item = currentTurnItem()) {
    session.currentMode = mode;
    document.querySelectorAll("#modeSwitch .mode-pill").forEach((b) => {
      b.classList.toggle("on", b.getAttribute("data-mode") === mode);
    });

    const isTiles = mode === "tiles";
    const isSpeak = mode === "speak";
    const isFill = mode === "fill";

    $("tilesBox").classList.toggle("hidden", !isTiles);
    $("speechTypeWrap").classList.toggle("hidden", isTiles);
    $("speakBubble").classList.toggle("hidden", !isSpeak);
    $("typeWrap").classList.toggle("hidden", isSpeak);
    $("fillSentence").classList.toggle("hidden", !isFill);

    if (isTiles && item) {
      $("answerModeLabel").textContent = "단어 타일 (드래그 이동 가능)";
      initTilesForItem(item);
    } else if (isFill && item) {
      $("answerModeLabel").textContent = "빈칸 채우기";
      renderFillPreview(item, $("answerInput").value);
    } else if (isSpeak) {
      $("answerModeLabel").textContent = "내 말하기";
      updateSpeakBubble($("answerInput").value);
    } else {
      $("answerModeLabel").textContent = "직접 입력";
      applyFullKbState();
    }
    syncCheckBtn();
  }

  function renderFillPreview(item, val) {
    const clean = (val || "").trim() || "____";
    $("fillSentence").innerHTML = String(item.blankTemplate || "").replace("____", `<span class="fill-blank">${clean}</span>`);
  }

  /* ---------------- 채점 & 하단 슬라이드 시트 (초고속 flash-lite AI 기본 채점) ---------------- */
  let lastCheckedText = "";

  async function checkCurrentAnswer() {
    if (session.answered) return;
    stopVoice(false);
    const item = currentTurnItem();
    if (!item) return;

    const userText = session.currentMode === "tiles"
      ? tiles.placed.map((t) => t.word).join(" ").trim()
      : $("answerInput").value.trim();

    if (!userText) return;
    lastCheckedText = userText;

    // 1. 정확·변형 일치 시 0ms 즉시 통과
    if (session.currentMode === "fill" && item.blankAnswer && normalizeEs(userText) === normalizeEs(item.blankAnswer)) {
      return handleCorrect(item, "빈칸을 정확히 채웠어요!");
    }
    if (isLocalMatch(userText, item)) {
      return handleCorrect(item, "정확하게 표현했어요!");
    }

    // 2. AI 채점 기본 적용 (flash-lite + thinkingLevel:"low"로 초고속 채점)
    if (settings.apiKey && session.currentMode !== "tiles" && session.currentMode !== "fill") {
      $("checkBtn").disabled = true;
      $("checkBtn").textContent = "AI…";
      const t0 = performance.now();
      const aiRes = await aiGradeVariant(userText, item);
      const sec = ((performance.now() - t0) / 1000).toFixed(1);
      $("checkBtn").disabled = false;
      $("checkBtn").textContent = "확인";
      if (aiRes) {
        if (aiRes.accept) {
          return handleCorrect(item, `✨ AI 정답 (${sec}s): ${aiRes.feedbackKo || "자연스러운 표현이에요!"}`);
        }
        return handleWrong(item, `🤖 AI 피드백 (${sec}s): ${aiRes.feedbackKo || "정답 문장을 확인해 보세요."}`, aiRes.corrected || item.answerEs);
      }
    }

    handleWrong(item, "정답 문장을 한 번 듣고 따라 말해 보세요!", item.answerEs);
  }

  async function runAiRecheck() {
    const item = currentTurnItem();
    if (!item || !lastCheckedText || !settings.apiKey) return;
    const btn = $("aiRecheckBtn");
    btn.disabled = true;
    btn.textContent = "확인 중…";
    const aiRes = await aiGradeVariant(lastCheckedText, item);
    btn.disabled = false;
    btn.textContent = "✨ AI 재채점";
    if (!aiRes) {
      $("resultBody").textContent = "AI 응답이 지연됐습니다. 다시 시도하거나 계속 진행해 주세요.";
      return;
    }
    if (aiRes.accept) {
      // 하트 복구 + 방금 추가된 오답 노트 제거 + 정답 전환
      state.hearts = Math.min(5, state.hearts + 1);
      $("playHearts").textContent = state.hearts;
      const targetNorm = normalizeEs(item.answerEs);
      state.wrongNotes = state.wrongNotes.filter((w) => normalizeEs(w.answerEs) !== targetNorm);
      saveState();
      handleCorrect(item, `✨ AI 변형 인정: ${aiRes.feedbackKo || "자연스러운 표현이에요!"}`);
    } else {
      $("resultBody").textContent = `🤖 AI 피드백: ${aiRes.feedbackKo || "조금 더 자연스러운 표현으로 익혀 보세요."}`;
      if (aiRes.corrected) $("resultCanonical").textContent = aiRes.corrected;
      btn.classList.add("hidden");
    }
  }

  function handleCorrect(item, msg) {
    session.answered = true;
    state.combo += 1;
    state.maxCombo = Math.max(state.maxCombo, state.combo);
    session.bestCombo = Math.max(session.bestCombo, state.combo);
    const xpGain = 10 + Math.min(10, state.combo);
    session.earnedXp += xpGain;
    addXp(xpGain);

    // 오답 복습 성공 시 정규화 문장 기준으로 중복 포함 전부 삭제
    if (item.isReviewItem) {
      const targetNorm = normalizeEs(item.answerEs);
      state.wrongNotes = state.wrongNotes.filter((w) => normalizeEs(w.answerEs) !== targetNorm);
      saveState();
    }
    // 유용한 표현 2단계(외워 말하기)까지 통과하면 마스터 기록 → 다음 루틴에서 새 표현 출제
    if (item.exprId && item.exprPhase === "recall") {
      if (!state.masteredExprIds) state.masteredExprIds = {};
      state.masteredExprIds[item.exprId] = todayStr();
      saveState();
    }

    showResultSheet("ok", `🎉 정답! +${xpGain} XP · ⚡${state.combo}`, item.answerEs, msg, false);
    speakEs(item.answerEs, () => {
      if (settings.autoAdvance && session.answered && !$("resultSheet").classList.contains("hidden")) {
        autoAdvanceTimer = setTimeout(() => {
          if (session.answered) goNextTurn();
        }, 650);
      }
    });
  }

  function handleWrong(item, msg, canonical) {
    session.answered = true;
    state.combo = 0;
    state.hearts = Math.max(0, state.hearts - 1);
    $("playHearts").textContent = state.hearts;

    // 정규화된 스페인어 정답 기준으로 중복 저장 원천 차단
    const normKey = normalizeEs(item.answerEs);
    if (normKey && !state.wrongNotes.some((w) => normalizeEs(w.answerEs) === normKey)) {
      state.wrongNotes.unshift({
        key: normKey, partnerEs: item.partnerEs || "", partnerKo: item.partnerKo || "",
        promptKo: item.promptKo || "", answerEs: item.answerEs, alts: item.alts || [],
        hint: item.hint || item.usage || ""
      });
    }
    saveState();

    showResultSheet("bad", "다시 익혀 봐요 (오답 노트 저장)", canonical, msg, true);
    speakEs(item.answerEs);
  }

  function showResultSheet(kind, title, canonical, body, showRetry) {
    const sheet = $("resultSheet");
    sheet.className = "result-sheet " + kind;
    $("resultTitle").textContent = title;
    $("resultCanonical").textContent = canonical || "";
    $("resultBody").textContent = body || "";
    $("retryTurnBtn").classList.toggle("hidden", !showRetry);
    const canAiRecheck = showRetry && Boolean(settings.apiKey) && session.currentMode !== "tiles" && session.currentMode !== "fill";
    $("aiRecheckBtn").classList.toggle("hidden", !canAiRecheck);
    sheet.classList.remove("hidden");
  }

  function goNextTurn() {
    cancelAutoAdvance();
    session.idx += 1;
    renderTurn();
  }

  function finishTurnSession() {
    const starsEarned = session.kind === "scenario" ? 3 : 1;
    session.earnedStars += starsEarned;
    state.stars += starsEarned;
    if (session.scenarioId) {
      state.scenarioStars[session.scenarioId] = Math.max(state.scenarioStars[session.scenarioId] || 0, starsEarned);
      // 상황을 완료하면 즉시 다음 상황으로 포인터 이동 (자유 대화까지 안 가도 같은 상황 반복 방지)
      const finishedIdx = DATA.scenarios.findIndex((s) => s.id === session.scenarioId);
      if (finishedIdx !== -1) {
        state.nextScenarioIdx = (finishedIdx + 1) % DATA.scenarios.length;
      }
    }
    saveState();

    showView("summaryView");
    $("summaryTitle").textContent = `${session.title} 완료!`;
    $("summaryDesc").textContent = session.isRoutine
      ? "흐름 아주 좋아요! 다음 단계로 이어서 갈까요?"
      : "멋지게 완주했어요!";
    $("sumXp").textContent = "+" + session.earnedXp;
    $("sumStars").textContent = "+" + session.earnedStars;
    $("sumCombo").textContent = session.bestCombo;
    $("summaryNextBtn").classList.toggle("hidden", !session.isRoutine);
  }

  /* ---------------- 4단계: AI 자유 대화 ---------------- */
  function startFreeTalk(isRoutine, startTurn = 1) {
    session.isRoutine = !!isRoutine;
    session.kind = "freetalk";
    session.title = "4단계 · AI 자유 대화";
    session.ftTopic = DATA.freeTalkTopics[state.nextScenarioIdx % DATA.freeTalkTopics.length];
    session.ftTurn = startTurn;
    session.ftHistory = [];
    session.earnedXp = 0;

    showView("playView");
    $("turnArea").classList.add("hidden");
    $("freeTalkArea").classList.remove("hidden");
    $("playStageTitle").textContent = session.title;
    $("playStageSub").textContent = `${session.ftTurn} / 10`;
    $("playHearts").textContent = state.hearts;
    $("playProgressBar").style.width = (((session.ftTurn - 1) / 10) * 100) + "%";
    $("ftTopicLabel").textContent = "주제: " + session.ftTopic.title;
    $("ftAiStatus").textContent = settings.apiKey ? "✨ Gemini AI" : "⚠️ 오프라인 모드";
    $("ftTurnCounter").textContent = `${session.ftTurn} / 10`;
    $("ftFinishBtn").classList.add("hidden");
    $("ftInput").value = "";
    $("chatLog").innerHTML = "";

    session.ftHistory.push({ role: "ai", es: session.ftTopic.openingEs });
    appendChat("ai", session.ftTopic.openingEs, session.ftTopic.openingKo);
    if (settings.autoPlayPartner) setTimeout(() => speakEs(session.ftTopic.openingEs), 220);
  }

  function appendChat(role, es, ko, corrText) {
    const log = $("chatLog");
    const b = document.createElement("div");
    b.className = "bubble " + role;
    b.innerHTML = `<div>${escapeHtml(es)}</div>`;
    if (ko) b.innerHTML += `<span class="ko">${escapeHtml(ko)}</span>`;
    if (corrText) b.innerHTML += `<span class="corr">✏️ ${escapeHtml(corrText)}</span>`;
    if (role === "ai") {
      b.style.cursor = "pointer";
      b.addEventListener("click", () => speakEs(es));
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

    const userBubble = appendChat("user", text, "", "");
    const thinkingBubble = appendChat("ai", "Pensando…", "AI가 내 말을 듣고 답변을 준비 중입니다…");

    session.ftHistory.push({ role: "user", es: text });
    const res = await aiFreeTalkReply(text, session.ftHistory, session.ftTopic, session.ftTurn);
    thinkingBubble.remove();

    const corrSummary = [res.correctionEs, res.correctionKo].filter(Boolean).join(" — ");
    if (corrSummary) {
      const corrEl = document.createElement("span");
      corrEl.className = "corr";
      corrEl.textContent = "✏️ " + corrSummary;
      userBubble.appendChild(corrEl);
    }
    $("ftAiStatus").textContent = res.isFallback ? "⚠️ 오류/오프라인" : "✨ Gemini AI";

    appendChat("ai", res.replyEs, res.replyKo);
    session.ftHistory.push({ role: "ai", es: res.replyEs });

    addXp(10);
    session.earnedXp += 10;
    if (settings.autoPlayPartner) speakEs(res.replyEs);

    if (session.ftTurn >= 10) {
      $("ftTurnCounter").textContent = "10 / 10 완료!";
      $("playProgressBar").style.width = "100%";
      $("ftFinishBtn").classList.remove("hidden");
    } else {
      session.ftTurn += 1;
      $("ftTurnCounter").textContent = `${session.ftTurn} / 10`;
      $("playStageSub").textContent = `${session.ftTurn} / 10`;
      $("playProgressBar").style.width = (((session.ftTurn - 1) / 10) * 100) + "%";
      if (session.isRoutine && routine) { routine.ftTurn = session.ftTurn; saveRoutine(); }
    }
    $("ftSendBtn").disabled = false;
  }

  /* ---------------- 이벤트 ---------------- */
  function bindEvents() {
    $("startRoutineBtn").addEventListener("click", () => startOrResumeRoutine(false));
    $("restartRoutineBtn").addEventListener("click", () => startOrResumeRoutine(true));
    $("quickReviewBtn").addEventListener("click", () => startReview(false));
    $("quickExprBtn").addEventListener("click", () => startExpressions(false));
    $("quickFreeBtn").addEventListener("click", () => startFreeTalk(false));

    $("backHomeBtn").addEventListener("click", () => showView("homeView"));
    $("summaryHomeBtn").addEventListener("click", () => showView("homeView"));
    $("summaryNextBtn").addEventListener("click", () => advanceRoutineStep());

    $("autoTtsToggle").addEventListener("click", () => {
      settings.autoPlayPartner = !settings.autoPlayPartner;
      saveSettings();
      syncAutoTtsBtn();
    });

    $("partnerBox").addEventListener("click", () => {
      const it = currentTurnItem();
      if (it && it.partnerEs) speakEs(it.partnerEs);
    });
    $("exprModelBox").addEventListener("click", () => {
      const it = currentTurnItem();
      if (it && it.answerEs) speakEs(it.answerEs);
    });
    $("replayAnswerBtn").addEventListener("click", () => {
      cancelAutoAdvance();
      const it = currentTurnItem();
      if (it && it.answerEs) speakEs(it.answerEs);
    });

    $("micBtn").addEventListener("click", () => startVoice("turn"));
    $("ftMicBtn").addEventListener("click", () => startVoice("freetalk"));

    document.querySelectorAll("#modeSwitch .mode-pill").forEach((b) => {
      b.addEventListener("click", () => setInputMode(b.getAttribute("data-mode")));
    });

    $("editSpokenBtn").addEventListener("click", () => {
      setInputMode("type");
      if (!settings.showFullKb) $("answerInput").focus();
    });
    $("clearSpokenBtn").addEventListener("click", () => {
      $("answerInput").value = "";
      updateSpeakBubble("");
      syncCheckBtn();
    });

    // 컴팩트 1줄 스페인어 특수문자 바
    $("accentBar").querySelectorAll(".acc-key:not(.toggle)").forEach((btn) => {
      btn.addEventListener("click", () => insertAtCursor($("answerInput"), btn.textContent));
    });
    $("ftAccentBar").querySelectorAll(".acc-key").forEach((btn) => {
      btn.addEventListener("click", () => insertAtCursor($("ftInput"), btn.textContent));
    });
    $("fullKbToggleBtn").addEventListener("click", () => {
      settings.showFullKb = !settings.showFullKb;
      saveSettings();
      applyFullKbState();
    });

    $("answerInput").addEventListener("input", () => {
      const it = currentTurnItem();
      if (session.currentMode === "fill" && it) renderFillPreview(it, $("answerInput").value);
      syncCheckBtn();
    });

    $("hintBtn").addEventListener("click", () => $("hintText").classList.toggle("hidden"));
    $("checkBtn").addEventListener("click", () => checkCurrentAnswer());
    $("aiRecheckBtn").addEventListener("click", () => runAiRecheck());
    $("nextBtn").addEventListener("click", () => goNextTurn());
    $("retryTurnBtn").addEventListener("click", () => {
      session.answered = false;
      $("resultSheet").classList.add("hidden");
      startVoice("turn");
    });

    $("ftSendBtn").addEventListener("click", () => sendFreeTalkTurn());
    $("ftFinishBtn").addEventListener("click", () => {
      state.stars += 3;
      saveState();
      if (session.isRoutine && routine) {
        routine.completed = true;
        state.nextScenarioIdx = (state.nextScenarioIdx + 1) % DATA.scenarios.length;
        saveState();
        saveRoutine();
      }
      showView("summaryView");
      $("summaryTitle").textContent = "🎉 오늘의 스페인어 루틴 완료!";
      $("summaryDesc").textContent = "오답 복습부터 AI 자유 대화 10턴까지 모두 완주했어요!";
      $("sumXp").textContent = "+" + session.earnedXp;
      $("sumStars").textContent = "+3";
      $("sumCombo").textContent = state.combo;
      $("summaryNextBtn").classList.add("hidden");
    });

    $("openSettingsBtn").addEventListener("click", () => {
      $("apiKeyInput").value = settings.apiKey || "";
      $("ttsRateSelect").value = String(settings.ttsRate || 0.9);
      $("autoPlayCheck").checked = !!settings.autoPlayPartner;
      $("autoAdvanceCheck").checked = !!settings.autoAdvance;
      $("apiTestStatus").innerHTML = settings.apiKey
        ? "✅ API 키 저장됨 ([연결 테스트]로 정상 동작 확인 가능)"
        : '무료 키 발급: <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a>';
      $("settingsModal").classList.remove("hidden");
    });
    $("testApiBtn").addEventListener("click", async () => {
      const key = $("apiKeyInput").value.trim();
      if (!key) {
        $("apiTestStatus").textContent = "⚠️ 먼저 Gemini API 키를 입력해 주세요.";
        return;
      }
      $("testApiBtn").disabled = true;
      $("apiTestStatus").textContent = "🔄 Gemini 연결 확인 중…";
      resolvedGeminiModels = null;
      try {
        const r = await callGeminiJson(
          'Return JSON ONLY: {"ok": true, "msg": "¡Hola!"}',
          key,
          (msg) => { $("apiTestStatus").textContent = msg; }
        );
        if (r && r.ok) {
          settings.apiKey = key;
          saveSettings();
          const activeModel = (resolvedGeminiModels && resolvedGeminiModels.active) || "gemini";
          $("apiTestStatus").textContent = `✅ 연결 성공! (${activeModel}) 실시간 AI 자유 대화가 활성화됐습니다.`;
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
    $("todayVideoBanner").addEventListener("click", () => {
      const id = $("todayVideoBanner").dataset.vidId;
      const v = (DATA.videos || []).find((x) => x.id === id) || (DATA.videos || [])[0];
      if (v) openVideoModal(v);
    });
    $("closeVideoBtn").addEventListener("click", () => closeVideoModal());
    $("vmCompleteBtn").addEventListener("click", () => {
      if (!activeVideo) return;
      if (!state.watchedVideos) state.watchedVideos = {};
      if (!state.watchedVideos[activeVideo.id]) {
        state.watchedVideos[activeVideo.id] = todayStr();
        addXp(15);
      }
      saveState();
      closeVideoModal();
      renderHome();
    });
    $("refillHeartsBtn").addEventListener("click", () => {
      state.hearts = 5;
      saveState();
      renderHome();
      alert("하트 5개가 충전되었습니다 ❤️");
    });
    $("saveSettingsBtn").addEventListener("click", () => {
      settings.apiKey = $("apiKeyInput").value.trim();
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
