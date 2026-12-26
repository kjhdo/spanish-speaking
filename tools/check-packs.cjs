/* packs.js·basics.js·videos.js 형식·중복·길이 검사 */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
global.window = {};
require(path.join(root, "data.js"));
["packs.js", "basics.js", "videos.js"].forEach((f) => require(path.join(root, f)));
const { days, packs, basics, reads, idioms, picks, videos } = window.HABLA_DATA;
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
// 읽기 지문: 문제 1개 이상, 보기 3개, 첫 보기가 정답
const checkRead = (at, x) => {
  es(`${at}.read`, x.es.replace(/[—«»\n]/g, " ").trim()); ko(`${at}.read`, x.ko);
  if (!Array.isArray(x.qs) || !x.qs.length) return bad(at, "읽기 문제 필요");
  x.qs.forEach((q) => { ko(`${at}.read`, q.q); if (!Array.isArray(q.options) || new Set(q.options).size !== 3) bad(at, `보기는 서로 다른 3개: ${q.q}`); });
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
const readable = new Set([...basics.map((k) => k.id), ...days.map((d) => String(d.day)), ...packs.map((k) => k.id)]);
Object.entries(reads).forEach(([id, x]) => { if (!readable.has(id)) bad(id, "지문의 단원이 없음"); checkRead(id, x); });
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
  if (k.read) checkRead(at, k.read);
  es(`${at}.freeTalk`, k.freeTalk && k.freeTalk.openingEs);
  ko(`${at}.freeTalk`, k.freeTalk && k.freeTalk.openingKo);
});
const html = fs.readFileSync(path.join(root, "index.html"), "utf8"), sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
const v = sw.match(/habla-v(\d+)/)[1];
if (!html.includes(`packs.js?v=${v}"`) || !sw.includes(`packs.js?v=${v}"`) || !html.includes(`>v${v}<`)) bad("버전", "index.html과 sw.js 버전이 다름");
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`OK v${v}: 입문 ${basics.length}단원, 지문 ${Object.keys(reads).length}개, 추천 영상 ${picks.length}개, 묶음 ${packs.length}개, 표현 ${packs.length * 4}개`);
