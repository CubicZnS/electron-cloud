// merge-acid-fragments.mjs — 从 PubChem 3D SDF 提取羰基碎片 COCH3（乙酰基，来源苯乙酮）、
// COOMe（甲氧羰基，来源苯甲酸甲酯）、CONH2（氨甲酰基，来源苯甲酰胺），合并进 MOLECULE_DATA.fragments。
// 只写 fragments：不向 MOLECULE_DATA.molecules 添加预设分子（创造模式经 GROUP_KEYS 使用这些碎片）。
// 网络失败或几何校验不通过时回退到 gen-molecules.mjs 的 idealFragments()（文档化理想几何），
// 并打印 FALLBACK 说明（离线可复现）。
// 用法：node tools/merge-acid-fragments.mjs
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);

// 复用 gen-molecules.mjs 的提取函数与离线理想几何（同 tools/merge-cf3-cooh.mjs 的 new Function 做法）
let src = fs.readFileSync(new URL("./gen-molecules.mjs", import.meta.url), "utf8");
const i = src.indexOf("async function fetchSDF");
const j = src.indexOf("// ---------- 主流程");
if (i < 0 || j < 0) throw new Error("gen-molecules.mjs 结构变化：fetchSDF/extractFragments/idealFragments 切片定位失败");
const code = src.slice(i, j);
const m = {};
new Function("module", "exports", "require", code + "\nmodule.exports={fetchSDF,parseSDF,extractFragments,idealFragments};")(m, m.exports, require);
const { fetchSDF, parseSDF, extractFragments, idealFragments } = m.exports;

const TARGETS = [
  { name: "acetophenone",    key: "COCH3", zh: "乙酰基（酮）" },
  { name: "methyl benzoate", key: "COOMe", zh: "甲氧羰基（酯）" },
  { name: "benzamide",       key: "CONH2", zh: "氨甲酰基（酰胺）" },
];
// 元素顺序即 PubChem 提取顺序（BFD 从羰基碳开始），理想几何按同一顺序定义
const EXPECT_ELEMENTS = { COCH3: "C,O,C,H,H,H", COOMe: "C,O,O,C,H,H,H", CONH2: "C,O,N,H,H" };

const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
// 验收几何区间：attach C–C 1.44–1.50 Å；C=O 1.19–1.26 Å；C–H 0.95–1.12 Å；attachOrder = 1
function checkFragment(key, frag){
  const errs = [];
  if (!frag || !Array.isArray(frag.atoms)) return ["缺 atoms"];
  const els = frag.atoms.map((a) => a.el).join(",");
  if (els !== EXPECT_ELEMENTS[key]) errs.push("元素/原子数=" + els + "（期望 " + EXPECT_ELEMENTS[key] + "）");
  const attach = Math.hypot(...frag.atoms[0].p);
  if (attach < 1.44 || attach > 1.50) errs.push("attach=" + attach.toFixed(3) + " 不在 1.44–1.50");
  let co = 0;
  for (const b of frag.bonds){
    const e1 = frag.atoms[b[0]].el, e2 = frag.atoms[b[1]].el, o = b[2] || 1;
    const d = dist(frag.atoms[b[0]].p, frag.atoms[b[1]].p);
    const pair = e1 + "-" + e2;
    if ((pair === "C-O" || pair === "O-C") && o === 2){
      co++;
      if (d < 1.19 || d > 1.26) errs.push("C=O=" + d.toFixed(3) + " 不在 1.19–1.26");
    }
    if ((pair === "C-H" || pair === "H-C") && (d < 0.95 || d > 1.12)) errs.push("C–H=" + d.toFixed(3) + " 不在 0.95–1.12");
  }
  if (co < 1) errs.push("缺 C=O 双键");
  if (frag.attachOrder !== 1) errs.push("attachOrder=" + frag.attachOrder + "（期望 1）");
  return errs;
}

const dataPath = path.join(import.meta.dirname, "..", "parts", "02_data.js");
const raw = fs.readFileSync(dataPath, "utf8");
const DATA = JSON.parse(raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1));
const ideal = idealFragments();
let changed = false, usedFallback = false;
const report = [];
for (const t of TARGETS){
  let frag = null, source = "pubchem", fallbackReason = null;
  try {
    const sdf = await fetchSDF(t.name);
    const mol = parseSDF(sdf);
    const ex = extractFragments(mol);
    if (!ex.fragments.length) throw new Error("未提取到碎片");
    frag = { atoms: ex.fragments[0].atoms, bonds: ex.fragments[0].bonds, attachOrder: ex.fragments[0].attachOrder };
  } catch (e) {
    fallbackReason = e.message;
  }
  if (frag){
    const errs = checkFragment(t.key, frag);
    if (errs.length){ fallbackReason = "PubChem 碎片校验失败: " + errs.join("; "); frag = null; }
  }
  if (!frag){
    const idealFrag = ideal[t.key];
    if (!idealFrag) throw new Error(t.key + " 无理想几何回退");
    frag = { atoms: idealFrag.atoms, bonds: idealFrag.bonds, attachOrder: 1 };
    const errs = checkFragment(t.key, frag);
    if (errs.length) throw new Error(t.key + " 理想几何回退也校验失败: " + errs.join("; "));
    source = "ideal(fallback)";
    usedFallback = true;
    console.log("FALLBACK " + t.key + " : " + fallbackReason);
  }
  DATA.fragments[t.key] = { atoms: frag.atoms, bonds: frag.bonds, attachOrder: frag.attachOrder };
  changed = true;
  const attach = Math.hypot(...frag.atoms[0].p).toFixed(3);
  report.push(t.key + " <- " + t.name + " [" + source + "] atoms=" + frag.atoms.length + " bonds=" + frag.bonds.length + " attach=" + attach + " Å");
}
if (changed){
  const js = "const MOLECULE_DATA = " + JSON.stringify(DATA) + ";";
  fs.writeFileSync(dataPath, js, "utf8");
  console.log("written: " + dataPath + " (" + Buffer.byteLength(js) + " bytes)");
}
report.forEach((r) => console.log("  " + r));
console.log("fragments: " + Object.keys(DATA.fragments).join(","));
console.log("usedFallback=" + usedFallback + " changed=" + changed);
