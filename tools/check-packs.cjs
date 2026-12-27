/* packs.js·basics.js·videos.js 형식·중복·길이 검사 */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
global.window = {};
require(path.join(root, "data.js"));
["packs.js", "basics.js", "videos.js", "stories.js", "i18n.js"].forEach((f) => require(path.join(root, f)));
const { days, packs, basics, stories, idioms, picks, videos } = window.HABLA_DATA, EN = window.HABLA_I18N;
const errors = [];
const bad = (at, msg) => errors.push(`${at}: ${msg}`);
const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[¿?¡!.,;:"'()\-]/g, " ").replace(/\s+/g, " ").trim();
const ES = /^[\p{Script=Latin}\d\s¿?¡!.,;:"'%€-]+$/u, KO = /\p{Script=Hangul}/u;
const es = (at, s) => { if (typeof s !== "string" || !norm(s) || !ES.test(s) || s !== s.trim()) bad(at, `스페인어 아님: ${s}`); };
const ko = (at, s) => { if (typeof s !== "string" || !KO.test(s)) bad(at, `한국어 아님: ${s}`); };
const LIMIT = { a1: 8, a2: 11, b1: 16 };

const owner = new Map(), koSeen = new Map(), ids = new Set();
const claim = (at, s) => { const k = norm(s); if (owner.has(k) && owner.get(k) !== at) bad(at, `중복 문장: ${s} (${owner.get(k)})`); owner.set(k, at); };
days.forEach((d) => d.patterns.forEach((p) => ["a1", "a2", "b1"].forEach((l) => owner.set(norm(p[l]), p.id))));
const en = (at, s) => { if (typeof s !== "string" || !s.trim() || KO.test(s)) bad(at, `영어 아님: ${s}`); };
const UNUSED = ["en", "missionKo", "desc", "level"]; // 화면에 나오지 않는 항목
// 데이터의 모든 한국어에 영어가 있어야 한다 (묶음 안의 "en" 또는 i18n.js)
const checkEn = (at, x, own = {}) => {
  if (typeof x === "string") { if (KO.test(x)) en(`${at} 번역`, own[x] || EN[x] || `(없음) ${x}`); return; }
  if (x && typeof x === "object") Object.entries(x).forEach(([k, v]) => { if (k === "summary" && !x.kind) return; if (!UNUSED.includes(k)) checkEn(at, v, x.en || own); });
};
const uniqueEn = (at, list, own = {}) => { const t = list.map((s) => own[s] || EN[s]); t.forEach((x, i) => { if (x && t.indexOf(x) !== i) bad(at, `서로 다른 표현의 영어가 같음: ${x}`); }); };
// 긴 읽기 지문과 새 문장
const moreSeen = new Map();
const checkStory = (at, s, small) => {
  if (!s) return bad(at, "story(긴 지문) 필요");
  en(`${at}.story`, s.title);
  if (!Array.isArray(s.text) || s.text.length < 9) return bad(at, "지문은 9문장 이상");
  s.text.forEach(([a, b]) => { es(`${at}.story`, a.replace(/[—…]/g, " ").trim()); en(`${at}.story`, b); });
  const all = s.text.map((x) => x[0]).join(" "), words = norm(all).split(" ").length;
  if (words < (small ? 50 : 80)) bad(at, `지문이 짧음 (${words}단어)`);
  if (!Array.isArray(s.qs) || s.qs.length !== 4) bad(at, "읽기 문제 4개 필요");
  else s.qs.forEach((q) => { en(`${at}.story`, q.q); (q.options || []).forEach((o) => en(`${at}.story`, o)); if (new Set(q.options).size !== 3) bad(at, `보기는 서로 다른 3개: ${q.q}`); });
  if (!Array.isArray(s.gap) || new Set(s.gap).size !== 3) bad(at, "gap은 서로 다른 낱말 3개");
  else if ((all.match(new RegExp(`(?<!\\p{L})${s.gap[0]}(?!\\p{L})`, "giu")) || []).length !== 1) bad(at, `gap 낱말은 지문에 한 번만: ${s.gap[0]}`);
  if (!Array.isArray(s.more) || s.more.length !== 6) return bad(at, "more는 6문장");
  uniqueEn(`${at}.more`, s.more.map((x) => x[1]), Object.fromEntries(s.more.map((x) => [x[1], x[1]])));
  s.more.forEach(([a, b]) => {
    es(`${at}.more`, a); en(`${at}.more`, b);
    if (norm(a).split(" ").length > 10) bad(`${at}.more`, `10단어까지: ${a}`);
    const k = norm(a);
    if (moreSeen.has(k) || owner.has(k)) bad(`${at}.more`, `중복 문장: ${a} (${moreSeen.get(k) || owner.get(k)})`);
    moreSeen.set(k, at);
  });
};
basics.forEach((k) => {
  const at = k.id;
  if (!/^b\d{2}$/.test(at) || ids.has(at)) bad(at, "입문 id는 b01 형식");
  ids.add(at);
  if (k.patterns.length !== 4 || k.vocab.length !== 6) bad(at, "표현 4개, 단어 6개");
  k.patterns.forEach((p, i) => {
    const w = `${at}-${i + 1}`;
    ko(w, p.ko); ko(w, p.partnerKo); es(w, p.a1); es(w, p.partnerEs); claim(w, p.a1);
    p.alts.forEach((x) => es(`${w}.alts`, x));
    if (norm(p.a1).split(" ").length > 6) bad(w, "입문 문장은 6단어까지");
  });
  k.vocab.forEach((v) => { es(`${at}.vocab`, v.es); ko(`${at}.vocab`, v.ko); if (!v.ico) bad(at, `그림 없음: ${v.es}`); });
});
idioms.forEach((x) => { es("idioms", x.es); ko("idioms", x.ko); });
const vids = new Set(videos.map((v) => v.videoId));
picks.forEach((v) => {
  if (!/^[\w-]{11}$/.test(v.videoId) || vids.has(v.videoId)) bad(v.id, "videoId가 잘못됐거나 겹침");
  vids.add(v.videoId);
  if (!v.id || !v.title || !v.kind || !Array.isArray(v.levels) || !v.levels.length || v.levels.some((l) => !["a1", "a2", "b1"].includes(l))) bad(v.id, "id·title·kind·levels 필요");
});
packs.forEach((k) => {
  const at = k.id || "(id 없음)";
  if (!/^p\d{3,}$/.test(at) || ids.has(at)) bad(at, "id는 p001 형식이고 겹치면 안 됨");
  ids.add(at);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(k.added || "")) bad(at, "added 날짜 필요");
  if (!k.icon) bad(at, "icon 필요");
  ["title", "theme", "goalKo"].forEach((f) => ko(`${at}.${f}`, k[f]));
  if (!Array.isArray(k.patterns) || k.patterns.length !== 4) return bad(at, "patterns는 4개");
  k.patterns.forEach((p, i) => {
    const w = `${at}-${i + 1}`;
    ko(w, p.ko); ko(w, p.tip); ko(w, p.partnerKo); es(w, p.partnerEs);
    if (koSeen.has(p.ko)) bad(w, `같은 한국어 뜻: ${p.ko}`);
    koSeen.set(p.ko, w);
    Object.keys(LIMIT).forEach((l) => {
      es(`${w}.${l}`, p[l]);
      claim(w, p[l]);
      const n = norm(p[l]).split(" ").length;
      if (n > LIMIT[l]) bad(`${w}.${l}`, `너무 김 (${n}단어)`);
    });
    if (!Array.isArray(p.alts)) bad(w, "alts는 배열"); else p.alts.forEach((x) => es(`${w}.alts`, x));
  });
  if (!Array.isArray(k.vocab) || k.vocab.length !== 4) bad(at, "vocab은 4개");
  else k.vocab.forEach((v) => { es(`${at}.vocab`, v.es); ko(`${at}.vocab`, v.ko); });
  es(`${at}.freeTalk`, k.freeTalk && k.freeTalk.openingEs);
  ko(`${at}.freeTalk`, k.freeTalk && k.freeTalk.openingKo);
});
[...basics, ...days.map((d) => ({ ...d, id: `d${d.day}` })), ...packs].forEach((k) => {
  if (k.story && stories[k.id]) bad(k.id, "지문이 packs.js와 stories.js에 둘 다 있음");
  checkStory(k.id, k.story || stories[k.id], k.id[0] === "b");
  checkEn(k.id, k);
  uniqueEn(k.id, k.patterns.map((p) => p.ko), k.en);
  uniqueEn(`${k.id}.vocab`, k.vocab.map((v) => v.ko), k.en);
});
const { days: _d, basics: _b, packs: _p, stories: _s, ...rest } = window.HABLA_DATA;
checkEn("기타", rest);
// 화면 글: tr("…")와 tr`…`에 영어가 있는지
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
[...app.matchAll(/\btr\((["'])((?:\\.|(?!\1).)*)\1/g)].map((m) => m[2].replace(/\\n/g, "\n").replace(/\\(.)/g, "$1"))
  .concat(app.split(/\btr`/).slice(1).map((x) => { // tr`…${값}…` → "…{0}…"
    let out = "", n = 0;
    for (let i = 0; i < x.length && x[i] !== "`"; i++) {
      if (x[i] !== "$" || x[i + 1] !== "{") { out += x[i]; continue; }
      let depth = 0; i++;
      do { if (x[i] === "{") depth++; if (x[i] === "}") depth--; i++; } while (depth);
      i--; out += `{${n++}}`;
    }
    return out.replace(/\\n/g, "\n");
  }))
  .filter((k) => KO.test(k)).forEach((k) => en("app.js 번역", EN[k] || EN[k.replace("|ui", "")] || `(없음) ${k}`));
const html = fs.readFileSync(path.join(root, "index.html"), "utf8"), sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
const v = sw.match(/habla-v(\d+)/)[1];
if (!html.includes(`packs.js?v=${v}"`) || !sw.includes(`packs.js?v=${v}"`) || !html.includes(`>v${v}<`)) bad("버전", "index.html과 sw.js 버전이 다름");
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`OK v${v}: 입문 ${basics.length}단원, 지문 ${Object.keys(stories).length + packs.filter((k) => k.story).length}개, 추천 영상 ${picks.length}개, 묶음 ${packs.length}개, 표현 ${packs.length * 4}개`);
