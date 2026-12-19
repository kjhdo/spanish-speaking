/* HablaLab — 스페인어 회화 게임 엔진
   - 음성 우선 원칙: 5초 침묵 또는 마이크 재클릭까지 계속 듣기 (조기 종료 금지)
   - 정답 말하면 즉시 정답 + 정답 음성(es-ES) 자동 재생
   - 오인식 시 하트 차감 없이 텍스트/타일 확인 후 채점
   - 루틴 고정 순서: 오답 복습(최대 8) → 유용한 표현 8개(따라→외워) → 상황 게임(8턴) → AI 자유 대화(10턴) */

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
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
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
      wrongNotes: [], // [{ key, partnerEs, partnerKo, promptKo, answerEs, alts, hint }]
      scenarioStars: {}, // { cafe: 3, ... }
      nextScenarioIdx: 0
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
      ttsRate: 0.9,
      autoPlayPartner: true,
      useDeviceKb: false
    },
    safeJson(localStorage.getItem(SETTINGS_KEY), {})
  );

  let routine = safeJson(localStorage.getItem(ROUTINE_KEY), null);

  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {}
  }
  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch {}
  }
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
    return String(s || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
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

  function isLocalMatch(input, item) {
    const normIn = normalizeEs(input);
    if (!normIn) return false;
    const candidates = [item.answerEs || item.es, ...(item.alts || [])].filter(Boolean);
    for (const c of candidates) {
      const nc = normalizeEs(c);
      if (normIn === nc) return true;
      // 단어 수가 같거나 더 많고, 95% 이상 일치할 때만 자동 통과 (끝 단어 누락 시 조기 통과 방지)
      const inWords = normIn.split(" ").filter(Boolean);
      const cWords = nc.split(" ").filter(Boolean);
      if (inWords.length >= cWords.length && similarityScore(normIn, nc) >= 0.95) return true;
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

  function speakEs(text) {
    if (!text || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "es-ES";
      if (esVoice) u.voice = esVoice;
      u.rate = Number(settings.ttsRate) || 0.9;
      window.speechSynthesis.speak(u);
    } catch {}
  }

  /* ---------------- 음성 인식 (5초 침묵까지 대기, 조기 종료 금지) ---------------- */
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const voice = {
    rec: null,
    active: false,
    target: "turn", // "turn" | "freetalk"
    committed: "",
    interim: "",
    hasSpoken: false,
    lastSpeechAt: 0,
    silenceTimer: null,
    rafId: null
  };

  function startVoice(target) {
    if (!SpeechRec) {
      alert("이 브라우저에서는 음성 인식을 지원하지 않습니다. Chrome 또는 Safari 최신 버전에서 이용해 주세요.");
      return;
    }
    if (voice.active) {
      stopVoice(true);
      return;
    }
    if (target === "turn" && session.answered) {
      // 이미 정답/오답 처리된 상태에서 다시 말하기를 누르면 재도전 가능하게 초기화
      session.answered = false;
      $("feedbackBox").classList.add("hidden");
      $("checkBtn").classList.remove("hidden");
      $("nextBtn").classList.add("hidden");
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    voice.active = true;
    voice.target = target;
    voice.committed = "";
    voice.interim = "";
    voice.hasSpoken = false;
    voice.lastSpeechAt = Date.now();
    if (target === "turn") {
      $("sttPreview").classList.remove("hidden");
      $("sttPreview").textContent = "🎙️ 듣는 중… 천천히 스페인어로 말씀하세요";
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

      // 인스턴스별 누적 텍스트 (안드로이드 Chrome에서 resultIndex가 0부터 다시 오는 중복 방지)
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
      const pct = Math.min(100, (remain / limit) * 100);

      if (voice.target === "turn") {
        $("silenceSecText").textContent = (remain / 1000).toFixed(1) + "s";
        $("silenceBar").style.width = pct + "%";
      } else {
        $("ftSilenceSecText").textContent = (remain / 1000).toFixed(1) + "s";
        $("ftSilenceBar").style.width = pct + "%";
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
    if (wasActive && finalize) {
      const combined = (voice.committed + " " + voice.interim).replace(/\s+/g, " ").trim();
      if (combined) onVoiceTranscript(combined, true);
    }
  }

  function updateVoiceUi(listening) {
    const isFt = voice.target === "freetalk";
    if (!isFt) {
      $("micBtn").classList.toggle("listening", listening);
      $("micLabel").textContent = listening
        ? "듣는 중… 다시 누르면 종료 (5초 침묵 시 자동 종료)"
        : "눌러서 스페인어로 말하기";
      $("silenceWrap").classList.toggle("hidden", !listening);
    } else {
      $("ftMicBtn").classList.toggle("listening", listening);
      $("ftMicLabel").textContent = listening
        ? "듣는 중… 다시 누르면 종료"
        : "눌러서 자유롭게 스페인어로 말하기";
      $("ftSilenceWrap").classList.toggle("hidden", !listening);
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

    $("sttPreview").classList.remove("hidden");
    $("sttPreview").textContent = `🎙️ 인식: "${text}"`;

    if (session.currentMode === "tiles") {
      applySpeechToTiles(text);
    } else if (session.currentMode === "fill" && item.blankAnswer) {
      // 빈칸 정답이 포함된 경우 빈칸만 채우거나 전체 입력
      $("answerInput").value = text;
      renderFillPreview(item, text);
    } else {
      $("answerInput").value = text;
    }

    // 정답 문장을 말하면 즉시 정답 처리!
    if (isLocalMatch(text, item)) {
      stopVoice(false);
      handleCorrect(item, "🎙️ 말하기로 바로 맞혔어요!");
      return;
    }

    // 오인식 시 하트 차감 없이 확인 후 채점 안내
    if (isFinal) {
      $("sttPreview").textContent = `🎙️ 인식: "${text}" — 오인식이면 하트 차감 없이 수정하거나 다시 말한 뒤 [채점하기]를 누르세요.`;
    }
  }

  /* ---------------- 앱 내 스페인어 자판 (ñ + 강세 기본 표시, 기기 키보드 토글) ---------------- */
  const KB_ROWS = [
    ["á", "é", "í", "ó", "ú", "ü", "ñ", "¿", "¡"],
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    ["⇧", "z", "x", "c", "v", "b", "n", "m", "⌫"],
    ["?", ",", "스페이스", ".", "지우기"]
  ];

  let kbShift = false;

  function renderKeyboard(containerEl, inputEl, onChange) {
    containerEl.innerHTML = "";
    KB_ROWS.forEach((row, rIdx) => {
      const rowEl = document.createElement("div");
      rowEl.className = "kb-row";
      row.forEach((k) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "kb-key";
        if (rIdx === 0) btn.classList.add("accent-key");
        if (k === "⇧" || k === "⌫" || k === "지우기") btn.classList.add("wide");
        if (k === "스페이스") btn.classList.add("space");
        const disp = kbShift && k.length === 1 && /[a-zñáéíóúü]/.test(k) ? k.toUpperCase() : k;
        btn.textContent = disp;
        btn.addEventListener("click", () => {
          if (k === "⇧") {
            kbShift = !kbShift;
            renderKeyboard(containerEl, inputEl, onChange);
            return;
          }
          if (k === "⌫") {
            inputEl.value = inputEl.value.slice(0, -1);
          } else if (k === "지우기") {
            inputEl.value = "";
          } else if (k === "스페이스") {
            inputEl.value += " ";
          } else {
            inputEl.value += disp;
            if (kbShift) {
              kbShift = false;
              renderKeyboard(containerEl, inputEl, onChange);
            }
          }
          if (onChange) onChange(inputEl.value);
        });
        rowEl.appendChild(btn);
      });
      containerEl.appendChild(rowEl);
    });
  }

  function applyKeyboardMode() {
    const dev = !!settings.useDeviceKb;
    $("spanishKeyboard").classList.toggle("hidden", dev);
    $("ftKeyboard").classList.toggle("hidden", dev);
    $("answerInput").readOnly = !dev;
    $("ftInput").readOnly = !dev;
    const label = dev ? "🇪🇸 스페인어 자판" : "📱 기기 키보드";
    $("kbToggleBtn").textContent = label;
    $("ftKbToggleBtn").textContent = label;
    if (dev) {
      $("answerInput").focus();
    }
  }

  /* ---------------- 타일 빌더 (위치 지정 삽입 + 드래그 정렬) ---------------- */
  const tiles = {
    pool: [],       // [{ id, word, used }]
    placed: [],     // [{ id, word }]
    insertPos: 0,
    dragIdx: null
  };

  function initTilesForItem(item) {
    const words = tokenizeEs(item.answerEs || item.es);
    const extras = (item.distractors || []).slice(0, 3);
    const all = [...words, ...extras].map((word, idx) => ({ id: idx, word, used: false }));
    // Fisher-Yates shuffle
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
    // 말한 단어를 순서대로 풀에서 매칭해 배치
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

    // 슬롯 0..placed.length (클릭하여 수동 삽입 위치 지정)
    const makeSlot = (pos) => {
      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "tile-slot" + (tiles.insertPos === pos ? " active" : "");
      slot.dataset.slotPos = String(pos);
      slot.title = `여기에 삽입 (${pos + 1}번째)`;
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

      // 모바일 터치 + 데스크톱 마우스 공용 Pointer Events 드래그 & 탭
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
            const dy = Math.abs(cy - midY);
            const dx = Math.abs(cx - midX);
            const dist = dy * 2.5 + dx;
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
          const dx = me.clientX - startX;
          const dy = me.clientY - startY;
          if (!isDragging && Math.hypot(dx, dy) > 6) {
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
          chip.removeEventListener("pointercancel", onCancel);
          chip.classList.remove("dragging");
          if (ghost) { ghost.remove(); ghost = null; }
          ansEl.querySelectorAll(".tile-slot").forEach((s) => s.classList.remove("drop-target"));
        };

        const onUp = () => {
          const dragged = isDragging;
          const targetPos = dropPos;
          cleanup();
          if (dragged) {
            if (targetPos !== idx && targetPos !== idx + 1) {
              movePlacedTile(idx, targetPos);
            }
          } else {
            // 짧게 탭하면 배치 해제
            const poolItem = tiles.pool.find((p) => p.id === t.id);
            if (poolItem) poolItem.used = false;
            tiles.placed.splice(idx, 1);
            tiles.insertPos = Math.min(tiles.insertPos, tiles.placed.length);
            renderTiles();
          }
        };

        const onCancel = () => cleanup();

        chip.addEventListener("pointermove", onMove);
        chip.addEventListener("pointerup", onUp);
        chip.addEventListener("pointercancel", onCancel);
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
  }

  function movePlacedTile(fromIdx, toIdx) {
    const [moved] = tiles.placed.splice(fromIdx, 1);
    const target = fromIdx < toIdx ? Math.max(0, toIdx - 1) : toIdx;
    tiles.placed.splice(target, 0, moved);
    tiles.insertPos = target + 1;
    renderTiles();
  }

  /* ---------------- Gemini API (선택: 변형 답 채점 + AI 자유 대화·교정) ---------------- */
  async function callGeminiJson(prompt) {
    if (!settings.apiKey) return null;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(settings.apiKey)}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json", temperature: 0.4 }
      })
    });
    if (!res.ok) throw new Error("Gemini HTTP " + res.status);
    const data = await res.json();
    const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    return JSON.parse(txt);
  }

  async function aiGradeVariant(userInput, item) {
    if (!settings.apiKey) return null;
    try {
      const prompt = `You are a friendly Spanish conversation tutor for a Korean learner.
Intended Korean meaning: "${item.promptKo || item.ko}"
Reference Spanish answer: "${item.answerEs || item.es}"
Learner's Spanish input: "${userInput}"
Decide if the learner's Spanish naturally and accurately conveys the intended meaning (minor missing accents or polite/casual variation like tú/usted is acceptable).
Return JSON ONLY: {"accept": boolean, "corrected": "natural Spanish sentence", "feedbackKo": "1 short Korean sentence explaining why it's good or how to fix it"}`;
      return await callGeminiJson(prompt);
    } catch {
      return null;
    }
  }

  async function aiFreeTalkReply(userText, history, topic, turnNum) {
    if (!settings.apiKey) {
      const fallback = DATA.offlineFreeTalkReplies[Math.min(turnNum - 1, DATA.offlineFreeTalkReplies.length - 1)];
      const hasEs = /[a-záéíóúñ¿¡]/i.test(userText) && userText.trim().split(/\s+/).length >= 2;
      return {
        correctionEs: hasEs ? "" : "Intenta escribir una frase completa en español.",
        correctionKo: hasEs
          ? "좋아요! 자연스럽게 이어서 말해 보세요. (설정에서 Gemini API 키를 넣으면 정밀 문법 교정이 활성화됩니다)"
          : "스페인어 문장으로 2단어 이상 말해 보세요!",
        replyEs: fallback.es,
        replyKo: fallback.ko
      };
    }
    try {
      const histText = history.slice(-6).map((h) => `${h.role}: ${h.es}`).join("\n");
      const prompt = `You are a warm, encouraging Spanish conversation partner (Spain Spanish) for a Korean learner.
Topic: "${topic.title}"
Current turn: ${turnNum} of 10.
Conversation so far:
${histText}
Learner just said: "${userText}"
1. Gently check the learner's Spanish. If natural, keep correctionEs empty and praise briefly in Korean. If there is a mistake or more natural phrasing, give correctionEs and a short Korean tip in correctionKo.
2. Reply naturally in 1-2 short Spanish sentences (replyEs) and Korean translation (replyKo). Ask an engaging follow-up question unless turnNum == 10 (then wrap up warmly).
Return JSON ONLY: {"correctionEs": "", "correctionKo": "", "replyEs": "", "replyKo": ""}`;
      return await callGeminiJson(prompt);
    } catch {
      const fallback = DATA.offlineFreeTalkReplies[Math.min(turnNum - 1, DATA.offlineFreeTalkReplies.length - 1)];
      return {
        correctionEs: "",
        correctionKo: "API 응답이 지연되어 기본 대화 모드로 이어갑니다.",
        replyEs: fallback.es,
        replyKo: fallback.ko
      };
    }
  }

  /* ---------------- 세션 / 루틴 상태 ---------------- */
  const session = {
    isRoutine: false,
    kind: "scenario", // "review" | "expressions" | "scenario" | "freetalk"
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
    // FreeTalk
    ftTopic: null,
    ftTurn: 1,
    ftHistory: []
  };

  function currentTurnItem() {
    return session.items[session.idx] || null;
  }

  /* ---------------- 뷰 전환 & 홈 렌더링 ---------------- */
  function showView(id) {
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

    const nextSc = DATA.scenarios[state.nextScenarioIdx % DATA.scenarios.length];
    $("routineScenarioLabel").textContent = `${nextSc.icon} ${nextSc.title} (8턴)`;

    // 루틴 이어하기 상태 반영
    const stepOrder = ["review", "expressions", "scenario", "freetalk"];
    const stepItems = document.querySelectorAll("#routineStepList li");
    if (routine && !routine.completed) {
      $("startRoutineBtn").textContent = "▶️ 루틴 이어하기";
      $("restartRoutineBtn").classList.remove("hidden");
      const curIdx = stepOrder.indexOf(routine.step);
      stepItems.forEach((li) => {
        const s = li.getAttribute("data-rstep");
        const i = stepOrder.indexOf(s);
        li.classList.toggle("done", i < curIdx);
        li.classList.toggle("active", i === curIdx);
      });
    } else {
      $("startRoutineBtn").textContent = "🎙️ 오늘 루틴 시작";
      $("restartRoutineBtn").classList.add("hidden");
      stepItems.forEach((li) => li.classList.remove("done", "active"));
    }

    $("aiModeBadge").textContent = settings.apiKey ? "✨ Gemini AI 채점·대화 ON" : "기본 채점 모드 (설정에서 API 키 추가 가능)";

    // 8개 상황 카드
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
  }

  /* ---------------- 루틴 시작 / 이어하기 ---------------- */
  function startOrResumeRoutine(forceNew) {
    if (forceNew || !routine || routine.completed) {
      const sc = DATA.scenarios[state.nextScenarioIdx % DATA.scenarios.length];
      const hasReview = state.wrongNotes.length > 0;
      routine = {
        date: todayStr(),
        step: hasReview ? "review" : "expressions",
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
      if (state.wrongNotes.length === 0) {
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
    const nextMap = {
      review: "expressions",
      expressions: "scenario",
      scenario: "freetalk",
      freetalk: "done"
    };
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

  /* ---------------- 단계별 시작 ---------------- */
  function startReview(isRoutine, startIdx = 0) {
    const items = state.wrongNotes.slice(0, 8).map((w) => ({
      ...w,
      mode: "speak",
      isReviewItem: true
    }));
    if (!items.length) {
      alert("복습할 오답 문장이 없어요! 훌륭합니다.");
      return;
    }
    beginTurnSession({
      isRoutine,
      kind: "review",
      title: "1단계 · 오답 복습",
      role: "오답 복습",
      items,
      idx: Math.min(startIdx, items.length - 1)
    });
  }

  function startExpressions(isRoutine, startIdx = 0) {
    // 8개 표현 × 2회전 (1: 따라 말하기, 2: 한국어 뜻만 보고 외워 말하기)
    const offset = (state.nextScenarioIdx * 2) % DATA.expressions.length;
    const picked = [];
    for (let i = 0; i < 8; i++) {
      picked.push(DATA.expressions[(offset + i) % DATA.expressions.length]);
    }
    const items = [];
    picked.forEach((e, i) => {
      items.push({
        exprPhase: "repeat",
        exprNum: i + 1,
        promptKo: e.ko,
        answerEs: e.es,
        alts: e.alts || [],
        usage: e.usage,
        mode: "speak"
      });
      items.push({
        exprPhase: "recall",
        exprNum: i + 1,
        promptKo: e.ko,
        answerEs: e.es,
        alts: e.alts || [],
        usage: e.usage,
        mode: "speak"
      });
    });
    beginTurnSession({
      isRoutine,
      kind: "expressions",
      title: "2단계 · 유용한 표현 8개",
      role: "표현 연습",
      items,
      idx: Math.min(startIdx, items.length - 1)
    });
  }

  function startScenario(scenarioId, isRoutine, startIdx = 0) {
    const sc = DATA.scenarios.find((s) => s.id === scenarioId) || DATA.scenarios[0];
    beginTurnSession({
      isRoutine,
      kind: "scenario",
      title: `${sc.icon} ${sc.title}`,
      role: sc.role,
      scenarioId: sc.id,
      items: sc.turns.map((t, i) => ({ ...t, key: `${sc.id}:${i}` })),
      idx: Math.min(startIdx, sc.turns.length - 1)
    });
  }

  function beginTurnSession(cfg) {
    Object.assign(session, {
      isRoutine: !!cfg.isRoutine,
      kind: cfg.kind,
      title: cfg.title,
      role: cfg.role || "상대방",
      scenarioId: cfg.scenarioId || null,
      items: cfg.items,
      idx: cfg.idx || 0,
      answered: false,
      earnedXp: 0,
      earnedStars: 0,
      bestCombo: 0
    });
    showView("playView");
    $("turnArea").classList.remove("hidden");
    $("freeTalkArea").classList.add("hidden");
    renderTurn();
  }

  /* ---------------- 턴 렌더링 ---------------- */
  function renderTurn() {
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

    // 상대 대사 vs 유용한 표현 모델
    const isExpr = session.kind === "expressions";
    $("partnerBox").classList.toggle("hidden", isExpr || !item.partnerEs);
    $("exprModelBox").classList.toggle("hidden", !isExpr);

    if (isExpr) {
      const isRepeat = item.exprPhase === "repeat";
      $("exprPhaseBadge").textContent = isRepeat
        ? `표현 ${item.exprNum}/8 · 따라 말하기`
        : `표현 ${item.exprNum}/8 · 뜻만 보고 외워 말하기`;
      $("exprModelEs").textContent = isRepeat ? item.answerEs : "🙈 스페인어 가림 — 기억해서 말해 보세요!";
      $("exprModelUsage").textContent = isRepeat ? item.usage : "막히면 [힌트]를 눌러 확인하세요.";
      $("promptLabel").textContent = isRepeat ? "뜻을 보며 소리 내어 따라 말하세요" : "한국어 뜻만 보고 외워서 말하세요";
      if (isRepeat && settings.autoPlayPartner) {
        setTimeout(() => speakEs(item.answerEs), 250);
      }
    } else if (item.partnerEs) {
      $("partnerRole").textContent = session.role;
      $("partnerEs").textContent = item.partnerEs;
      $("partnerKo").textContent = item.partnerKo || "";
      $("promptLabel").textContent = "스페인어로 대답해 보세요";
      if (settings.autoPlayPartner) {
        setTimeout(() => speakEs(item.partnerEs), 250);
      }
    } else {
      $("promptLabel").textContent = "스페인어로 말해 보세요";
    }

    $("promptKo").textContent = item.promptKo || "";
    $("hintText").classList.add("hidden");
    $("hintText").textContent = item.hint || item.usage || item.answerEs;
    $("sttPreview").classList.add("hidden");
    $("sttPreview").textContent = "";
    $("feedbackBox").classList.add("hidden");
    $("checkBtn").classList.remove("hidden");
    $("nextBtn").classList.add("hidden");
    $("answerInput").value = "";

    // 모드 탭 구성 (빈칸 없는 문제는 빈칸 탭 비활성화)
    const hasBlank = Boolean(item.blankTemplate && item.blankAnswer);
    document.querySelectorAll("#modeTabs .mode-tab").forEach((btn) => {
      const m = btn.getAttribute("data-mode");
      btn.classList.toggle("hidden", m === "fill" && !hasBlank);
    });
    $("modeTabs").classList.toggle("hidden", isExpr);

    const defaultMode = isExpr ? "speak" : (item.mode || "speak");
    setInputMode(defaultMode, item);
  }

  function setInputMode(mode, item = currentTurnItem()) {
    session.currentMode = mode;
    document.querySelectorAll("#modeTabs .mode-tab").forEach((b) => {
      b.classList.toggle("on", b.getAttribute("data-mode") === mode);
    });
    $("tilesBox").classList.toggle("hidden", mode !== "tiles");
    $("fillBox").classList.toggle("hidden", mode !== "fill");
    $("typeBox").classList.toggle("hidden", mode === "tiles");

    if (mode === "tiles" && item) {
      initTilesForItem(item);
    } else if (mode === "fill" && item) {
      $("answerInputLabel").textContent = "빈칸에 들어갈 스페인어 (말하거나 자판 입력)";
      renderFillPreview(item, $("answerInput").value);
    } else {
      $("answerInputLabel").textContent = mode === "speak"
        ? "말한 내용 확인 · 오인식 시 수정 가능"
        : "스페인어 직접 입력 (변형 표현도 인정)";
    }
    applyKeyboardMode();
  }

  function renderFillPreview(item, val) {
    const clean = (val || "").trim() || "____";
    $("fillSentence").innerHTML = String(item.blankTemplate || "").replace(
      "____",
      `<span class="fill-blank">${clean}</span>`
    );
  }

  /* ---------------- 채점 ---------------- */
  async function checkCurrentAnswer() {
    if (session.answered) return;
    stopVoice(false);
    const item = currentTurnItem();
    if (!item) return;

    let userText = "";
    if (session.currentMode === "tiles") {
      userText = tiles.placed.map((t) => t.word).join(" ").trim();
    } else {
      userText = $("answerInput").value.trim();
    }

    if (!userText) {
      showFeedback("warn", "먼저 말하거나 입력해 주세요", "마이크 버튼을 눌러 천천히 말하거나 자판/타일로 문장을 만들어 보세요.", "");
      return;
    }

    // 빈칸 모드: 빈칸 단어만 입력했거나 전체 문장을 말한 경우 모두 인정
    if (session.currentMode === "fill" && item.blankAnswer) {
      if (normalizeEs(userText) === normalizeEs(item.blankAnswer)) {
        return handleCorrect(item, "빈칸을 정확히 채웠어요!");
      }
    }

    if (isLocalMatch(userText, item)) {
      return handleCorrect(item, "정확하게 표현했어요!");
    }

    // 타이핑/말하기 변형 답 AI 채점 (API 키 설정 시)
    if (settings.apiKey) {
      $("checkBtn").disabled = true;
      $("checkBtn").textContent = "AI 채점 중…";
      const aiRes = await aiGradeVariant(userText, item);
      $("checkBtn").disabled = false;
      $("checkBtn").textContent = "채점하기";
      if (aiRes) {
        if (aiRes.accept) {
          return handleCorrect(item, `✨ AI 변형 답 인정: ${aiRes.feedbackKo || "자연스러운 스페인어 표현이에요!"}`);
        }
        return handleWrong(item, aiRes.feedbackKo || "조금 더 자연스러운 표현을 확인해 보세요.", aiRes.corrected || item.answerEs);
      }
    }

    handleWrong(item, "정답 문장을 소리 내어 한 번 더 따라 말해 보세요!", item.answerEs);
  }

  function handleCorrect(item, msg) {
    session.answered = true;
    state.combo += 1;
    state.maxCombo = Math.max(state.maxCombo, state.combo);
    session.bestCombo = Math.max(session.bestCombo, state.combo);
    const xpGain = 10 + Math.min(10, state.combo);
    session.earnedXp += xpGain;
    addXp(xpGain);

    // 오답 복습 성공 시 오답 노트에서 삭제!
    if (item.isReviewItem && item.key) {
      state.wrongNotes = state.wrongNotes.filter((w) => w.key !== item.key);
      saveState();
    }

    showFeedback("ok", `🎉 정답! (+${xpGain} XP · ⚡${state.combo}콤보)`, msg, item.answerEs);
    $("checkBtn").classList.add("hidden");
    $("nextBtn").classList.remove("hidden");
    // 정답 시 정답 문장 음성 자동 재생
    speakEs(item.answerEs);
  }

  function handleWrong(item, msg, canonical) {
    session.answered = true;
    state.combo = 0;
    state.hearts = Math.max(0, state.hearts - 1);
    $("playHearts").textContent = state.hearts;

    // 오답 노트에 저장 (중복 방지)
    const key = item.key || `${session.kind}:${normalizeEs(item.answerEs)}`;
    if (!state.wrongNotes.some((w) => w.key === key)) {
      state.wrongNotes.unshift({
        key,
        partnerEs: item.partnerEs || "",
        partnerKo: item.partnerKo || "",
        promptKo: item.promptKo || "",
        answerEs: item.answerEs,
        alts: item.alts || [],
        hint: item.hint || item.usage || ""
      });
    }
    saveState();

    showFeedback("bad", "다시 익혀 봐요 (오답 노트 저장됨)", msg, canonical);
    $("checkBtn").classList.add("hidden");
    $("nextBtn").classList.remove("hidden");
    speakEs(item.answerEs);
  }

  function showFeedback(kind, title, body, canonical) {
    const box = $("feedbackBox");
    box.className = "feedback-box " + kind;
    $("feedbackTitle").textContent = title;
    $("feedbackBody").textContent = body;
    $("feedbackCanonical").textContent = canonical || "";
    box.classList.remove("hidden");
  }

  function finishTurnSession() {
    const starsEarned = session.kind === "scenario" ? 3 : 1;
    session.earnedStars += starsEarned;
    state.stars += starsEarned;
    if (session.scenarioId) {
      state.scenarioStars[session.scenarioId] = Math.max(state.scenarioStars[session.scenarioId] || 0, starsEarned);
    }
    saveState();

    showView("summaryView");
    $("summaryTitle").textContent = `${session.title} 완료!`;
    $("summaryDesc").textContent = session.isRoutine
      ? "잘하셨어요! 다음 루틴 단계로 이어서 가볼까요?"
      : "멋지게 마쳤습니다. 매일 조금씩 말할수록 입이 트여요!";
    $("sumXp").textContent = "+" + session.earnedXp;
    $("sumStars").textContent = "+" + session.earnedStars;
    $("sumCombo").textContent = session.bestCombo;
    $("summaryNextBtn").classList.toggle("hidden", !session.isRoutine);
  }

  /* ---------------- 4단계: AI 자유 대화 & 교정 (10턴) ---------------- */
  function startFreeTalk(isRoutine, startTurn = 1) {
    session.isRoutine = !!isRoutine;
    session.kind = "freetalk";
    session.title = "4단계 · AI 자유 대화 & 교정";
    session.ftTopic = DATA.freeTalkTopics[state.nextScenarioIdx % DATA.freeTalkTopics.length];
    session.ftTurn = startTurn;
    session.ftHistory = [];
    session.earnedXp = 0;
    session.earnedStars = 0;
    session.bestCombo = 0;

    showView("playView");
    $("turnArea").classList.add("hidden");
    $("freeTalkArea").classList.remove("hidden");
    $("playStageTitle").textContent = session.title;
    $("playStageSub").textContent = `${session.ftTurn} / 10`;
    $("playHearts").textContent = state.hearts;
    $("playProgressBar").style.width = (((session.ftTurn - 1) / 10) * 100) + "%";
    $("ftTopicLabel").textContent = "주제: " + session.ftTopic.title;
    $("ftTurnCounter").textContent = `${session.ftTurn} / 10`;
    $("ftFinishBtn").classList.add("hidden");
    $("ftInput").value = "";
    $("chatLog").innerHTML = "";

    appendChat("ai", session.ftTopic.openingEs, session.ftTopic.openingKo);
    if (settings.autoPlayPartner) setTimeout(() => speakEs(session.ftTopic.openingEs), 250);
    applyKeyboardMode();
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
      b.title = "탭해서 다시 듣기";
      b.addEventListener("click", () => speakEs(es));
    }
    log.appendChild(b);
    log.scrollTop = log.scrollHeight;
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

    session.ftHistory.push({ role: "user", es: text });
    const res = await aiFreeTalkReply(text, session.ftHistory, session.ftTopic, session.ftTurn);

    const corrSummary = [res.correctionEs, res.correctionKo].filter(Boolean).join(" — ");
    appendChat("user", text, "", corrSummary);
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
      if (session.isRoutine && routine) {
        routine.ftTurn = session.ftTurn;
        saveRoutine();
      }
    }
    $("ftSendBtn").disabled = false;
  }

  /* ---------------- 이벤트 바인딩 ---------------- */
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

    $("replayPartnerBtn").addEventListener("click", () => {
      const it = currentTurnItem();
      if (it && it.partnerEs) speakEs(it.partnerEs);
    });
    $("replayModelBtn").addEventListener("click", () => {
      const it = currentTurnItem();
      if (it && it.answerEs) speakEs(it.answerEs);
    });
    $("replayAnswerBtn").addEventListener("click", () => {
      const it = currentTurnItem();
      if (it && it.answerEs) speakEs(it.answerEs);
    });

    $("micBtn").addEventListener("click", () => startVoice("turn"));
    $("ftMicBtn").addEventListener("click", () => startVoice("freetalk"));

    document.querySelectorAll("#modeTabs .mode-tab").forEach((b) => {
      b.addEventListener("click", () => setInputMode(b.getAttribute("data-mode")));
    });

    const toggleKb = () => {
      settings.useDeviceKb = !settings.useDeviceKb;
      saveSettings();
      applyKeyboardMode();
    };
    $("kbToggleBtn").addEventListener("click", toggleKb);
    $("ftKbToggleBtn").addEventListener("click", toggleKb);

    $("answerInput").addEventListener("input", () => {
      const it = currentTurnItem();
      if (session.currentMode === "fill" && it) renderFillPreview(it, $("answerInput").value);
    });

    $("hintBtn").addEventListener("click", () => $("hintText").classList.remove("hidden"));
    $("clearBtn").addEventListener("click", () => {
      $("answerInput").value = "";
      $("sttPreview").classList.add("hidden");
      const it = currentTurnItem();
      if (session.currentMode === "tiles" && it) initTilesForItem(it);
      if (session.currentMode === "fill" && it) renderFillPreview(it, "");
    });
    $("checkBtn").addEventListener("click", () => checkCurrentAnswer());
    $("nextBtn").addEventListener("click", () => {
      session.idx += 1;
      renderTurn();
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

    // 설정 모달
    $("openSettingsBtn").addEventListener("click", () => {
      $("apiKeyInput").value = settings.apiKey || "";
      $("ttsRateSelect").value = String(settings.ttsRate || 0.9);
      $("autoPlayCheck").checked = !!settings.autoPlayPartner;
      $("settingsModal").classList.remove("hidden");
    });
    $("closeSettingsBtn").addEventListener("click", () => $("settingsModal").classList.add("hidden"));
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
    $("autoTtsToggle").textContent = on ? "🔊 자동 ON" : "🔇 자동 OFF";
  }

  /* ---------------- 초기화 ---------------- */
  renderKeyboard($("spanishKeyboard"), $("answerInput"), (v) => {
    const it = currentTurnItem();
    if (session.currentMode === "fill" && it) renderFillPreview(it, v);
  });
  renderKeyboard($("ftKeyboard"), $("ftInput"));
  bindEvents();
  syncAutoTtsBtn();
  applyKeyboardMode();
  renderHome();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
