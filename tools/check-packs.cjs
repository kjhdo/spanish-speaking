/* packs.js 형식·중복·길이 검사 */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
global.window = {};
require(path.join(root, "data.js"));
require(path.join(root, "packs.js"));
const { days, packs } = window.HABLA_DATA;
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
const html = fs.readFileSync(path.join(root, "index.html"), "utf8"), sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
const v = sw.match(/habla-v(\d+)/)[1];
if (!html.includes(`packs.js?v=${v}"`) || !sw.includes(`packs.js?v=${v}"`) || !html.includes(`>v${v}<`)) bad("버전", "index.html과 sw.js 버전이 다름");
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`OK v${v}: 묶음 ${packs.length}개, 표현 ${packs.length * 4}개`);
