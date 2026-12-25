/* 배포 버전 +1: index.html ?v=, 설정 화면 표시, sw.js 캐시 이름을 함께 올린다 */
const fs = require("fs"), path = require("path");
const at = (f) => path.join(__dirname, "..", f);
const cur = Number(fs.readFileSync(at("sw.js"), "utf8").match(/habla-v(\d+)/)[1]), next = cur + 1;
for (const f of ["index.html", "sw.js"]) {
  const s = fs.readFileSync(at(f), "utf8");
  fs.writeFileSync(at(f), s.replaceAll(`?v=${cur}"`, `?v=${next}"`).replaceAll(`>v${cur}<`, `>v${next}<`).replaceAll(`habla-v${cur}`, `habla-v${next}`));
}
console.log(`v${cur} -> v${next}`);
