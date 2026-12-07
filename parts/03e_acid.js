/* ================= α-H 酸性（半定量模型 · 水相参考标度） ================= */
/* 识别：与 π-受体（C=O / C≡N / NO₂ / 芳环）直接相邻的 sp³ 碳上的 C–H。
   估算：文献基型锚点（水相 pKa）+ 可解释修正（双活化、α-位诱导取代、α-烷基、芳基共轭）。
   这是教学用半定量模型，不是量子 pKa 计算；未做溶剂 / 温度 / 位阻校正，
   只适合同一标度内的相对比较。文献锚点、校正对与缺失数据见 docs/ALPHA_H_ACIDITY.md。
   本文件不依赖 DOM / three.js，可用 Node 直接加载做验证。 */

const ACID_SOLVENT = "水相参考（~25 °C）";

/* 酸性等级（按估算 pKa 划分；pKa 越小酸性越强） */
const ACID_GRADES = [
  { key:"veryStrong", zh:"很强", max: 10.0 },
  { key:"strong",     zh:"强",   max: 15.0 },
  { key:"medium",     zh:"中等", max: 23.0 },
  { key:"weak",       zh:"弱",   max: 36.0 },
  { key:"veryWeak",   zh:"极弱", max: 99.0 },
];

/* 酸性色阶：红 = 强（pKa 小）→ 琥珀 → 绿 → 青蓝 = 弱（pKa 大） */
const ACID_STOPS = [
  [0.00, [255, 96, 74]],
  [0.16, [255, 143, 70]],
  [0.34, [255, 199, 96]],
  [0.56, [176, 226, 150]],
  [0.78, [96, 204, 236]],
  [1.00, [122, 148, 255]],
];
const ACID_PKA_MIN = 6;
const ACID_PKA_MAX = 48;

/* 基型锚点（水相）。anchor 为参考 pKa，spread 为显示半区间；src 记录代表化合物与数据等级。
   数值来自 docs/ALPHA_H_ACIDITY.md 表 A / §4.2.1（水相列）；标注 estimated 的是近似锚点。 */
const ACID_CLASS = {
  aldehyde: { zh:"醛 α-H",              anchor:16.7, spread:0.4, src:"乙醛 16.7（水，A1）" },
  ketone:   { zh:"单酮 α-H",            anchor:19.3, spread:0.3, src:"丙酮 19.3（水，A2）" },
  acid:     { zh:"羧酸 α-H",            anchor:24.0, spread:2.0, src:"乙酸 α-C–H ≈24（水，C 级近似，A5）", estimated:true },
  ester:    { zh:"酯 α-H",              anchor:24.0, spread:0.5, src:"乙酸乙酯 24（水，A6）" },
  amide:    { zh:"酰胺 α-H",            anchor:25.0, spread:2.0, src:"乙酰胺 ≈25（水，C 级近似；叔酰胺 ≈35，A8/A9）", estimated:true },
  nitrile:  { zh:"腈 α-H",              anchor:25.0, spread:0.5, src:"乙腈 25（水，A10）" },
  nitro:    { zh:"硝基烷 α-H",          anchor:10.2, spread:0.3, src:"硝基甲烷 10.2（水，A13）" },
  benzylic: { zh:"苄位 C–H（非典型 α-H）", anchor:41.0, spread:1.0, src:"甲苯 41（水，A16）" },
};

/* 双活化 / 多活化组合锚点（key = 各 EWG 类型排序后 join("|")）。水相表 A。 */
const ACID_COMBO = {
  "ketone|ketone":   { zh:"β-二酮（双活化）",   anchor:9.0,  spread:0.3,  src:"乙酰丙酮 9.0（水，A21）" },
  "ketone|ester":    { zh:"β-酮酯（双活化）",   anchor:10.7, spread:0.4,  src:"乙酰乙酸乙酯 10.7（水，A22）" },
  "ester|ester":     { zh:"β-二酯（双活化）",   anchor:12.9, spread:0.4,  src:"丙二酸二乙酯 12.9（水，B，A23）" },
  "nitrile|nitrile": { zh:"双腈（双活化）",     anchor:11.2, spread:0.5,  src:"丙二腈 11.2（水，B，A26）" },
  "ester|nitrile":   { zh:"氰基乙酸酯（双活化）", anchor:9.0, spread:1.0, src:"氰基乙酸乙酯 9（水，C 级近似，A28）", estimated:true },
  "nitro|nitro":     { zh:"二硝基活化",          anchor:3.6, spread:0.2,  src:"二硝基甲烷 3.6（水，A29）" },
  "aldehyde|ketone": { zh:"醛+酮双活化",        anchor:9.0, spread:2.5, estimated:true },
  "aldehyde|ester":  { zh:"醛+酯双活化",        anchor:10.5, spread:2.5, estimated:true },
  "aldehyde|nitrile":{ zh:"醛+腈双活化",        anchor:8.5, spread:2.5, estimated:true },
  "aldehyde|nitro":  { zh:"醛+硝基双活化",      anchor:5.0, spread:2.5, estimated:true },
  "ketone|nitrile":  { zh:"酮+腈双活化",        anchor:9.5, spread:3.0, estimated:true },
  "ketone|nitro":    { zh:"酮+硝基双活化",      anchor:5.5, spread:3.0, estimated:true },
  "ester|nitro":     { zh:"酯+硝基双活化",      anchor:6.5, spread:3.0, estimated:true },
  "nitrile|nitro":   { zh:"腈+硝基双活化",      anchor:6.0, spread:3.0, estimated:true },
};

/* 诱导取代参数（Taft σ_I 量级；与 parts/03_core.js GROUPS 中现有 σ_I 一致）。
   K = 6.0：由水相 α-氯丙酮（≈−2.8 = 6.0 × σ_I(Cl)=0.47）与 DMSO α-氟苯乙酮（≈−3.0）标定；
   其它元素/基团为同法方向性估计。 */
const ACID_SIGMA_I = { F:0.54, Cl:0.47, Br:0.45, I:0.39, OH:0.25, OMe:0.30, NH2:0.12, CF3:0.42 };
const ACID_K_INDUCTIVE = 6.0;
const ACID_CF3_DELTA = -3.0;  // α-CF3：直接值缺失，按表 B 建议 −3 ± 1.5 取方向性估计
const ACID_ALKYL_WATER = 0.5; // 水相酮 α-烷基 ≈0 至 +0.7（B13）；其它基型水相缺失 → 估计
const ACID_ALKYL_NITRO = [-1.7, -0.9]; // 硝基烷水相：1°→2° −1.7，2°→3° −0.9（B9/B10）
const ACID_ARYL_WATER = { nitrile:-4.0 }; // α-C 上的芳基：水相只有腈的标定（B17）；酮的水相标定是羰基侧芳基（单独处理）
const ACID_CARBONYL_ARYL_WATER = -1.0; // 羰基侧的芳基：丙酮→苯乙酮（水，B19）
const ACID_THIRD_EWG = -3.15; // 第三个 EWG 水相增量（乙酰丙酮→三乙酰甲烷，B35）
const ACID_PKA_CLAMP = [-2, 52];

function acidClamp(v, a, b){ return v < a ? a : (v > b ? b : v); }

function acidGrade(pKa){
  for (let i = 0; i < ACID_GRADES.length; i++){
    if (pKa < ACID_GRADES[i].max) return ACID_GRADES[i];
  }
  return ACID_GRADES[ACID_GRADES.length - 1];
}

function acidStrengthT(pKa){
  return acidClamp((pKa - ACID_PKA_MIN) / (ACID_PKA_MAX - ACID_PKA_MIN), 0, 1);
}

function acidColor(pKa){
  const t = acidStrengthT(pKa);
  let i = 1;
  while (i < ACID_STOPS.length - 1 && t > ACID_STOPS[i][0]) i++;
  const a = ACID_STOPS[i - 1], b = ACID_STOPS[i];
  const f = (t - a[0]) / Math.max(b[0] - a[0], 1e-9);
  return [
    Math.round(a[1][0] + (b[1][0] - a[1][0]) * f),
    Math.round(a[1][1] + (b[1][1] - a[1][1]) * f),
    Math.round(a[1][2] + (b[1][2] - a[1][2]) * f),
  ];
}

function acidColorCSS(pKa){
  const c = acidColor(pKa);
  return "rgb(" + c[0] + "," + c[1] + "," + c[2] + ")";
}

/* ================= 拓扑识别 ================= */
function acidAdjacency(mol){
  const n = mol.atoms.length;
  const adj = new Array(n);
  for (let i = 0; i < n; i++) adj[i] = [];
  for (let bi = 0; bi < mol.bonds.length; bi++){
    const b = mol.bonds[bi];
    adj[b.i].push({ j:b.j, o:b.order, bi:bi });
    adj[b.j].push({ j:b.i, o:b.order, bi:bi });
  }
  return adj;
}

function acidIsSp3Carbon(mol, adj, ci){
  const list = adj[ci];
  for (let k = 0; k < list.length; k++){
    if (list[k].o > 1.05) return false;
  }
  return true;
}

function acidMaxOrderTo(mol, adj, ai, el){
  let mo = 0;
  for (const nb of adj[ai]){
    if (mol.atoms[nb.j].el === el && nb.o > mo) mo = nb.o;
  }
  return mo;
}

/* 羰基类型：酸 / 酯 / 酰胺 / 醛 / 酮（看羰基碳的其它邻居，顺序重要） */
function acidCarbonylSub(mol, adj, ci){
  let hasOH = false, hasO = false, hasN = false, hasH = false;
  for (const nb of adj[ci]){
    const el = mol.atoms[nb.j].el;
    if (el === "O"){
      if (nb.o >= 1.5) continue;
      hasO = true;
      for (const o2 of adj[nb.j]) if (mol.atoms[o2.j].el === "H") hasOH = true;
    } else if (el === "N"){
      hasN = true;
    } else if (el === "H"){
      hasH = true;
    }
  }
  if (hasOH) return "acid";
  if (hasO) return "ester";
  if (hasN) return "amide";
  if (hasH) return "aldehyde";
  return "ketone";
}

function acidIsCarbonylC(mol, adj, ci){
  if (mol.atoms[ci].el !== "C") return false;
  return acidMaxOrderTo(mol, adj, ci, "O") >= 1.5;
}

function acidIsNitrileC(mol, adj, ci){
  if (mol.atoms[ci].el !== "C") return false;
  return acidMaxOrderTo(mol, adj, ci, "N") >= 2.5;
}

function acidIsNitroN(mol, adj, ni){
  if (mol.atoms[ni].el !== "N") return false;
  let nO = 0, sumO = 0, nC = 0;
  for (const nb of adj[ni]){
    const el = mol.atoms[nb.j].el;
    if (el === "O"){ nO++; sumO += nb.o; }
    else if (el === "C") nC++;
  }
  return nO >= 2 && sumO >= 2.5 && nC >= 1;
}

function acidIsAromaticC(mol, adj, ci){
  if (mol.atoms[ci].el !== "C") return false;
  for (const nb of adj[ci]){
    if (nb.o >= 1.45 && nb.o < 1.9 && mol.atoms[nb.j].el === "C") return true;
  }
  return false;
}

/* 与指定 sp³ 碳相邻的 EWG 描述表 */
function acidEwgsOfCarbon(mol, adj, ci){
  const out = [];
  for (const nb of adj[ci]){
    const ai = nb.j;
    const el = mol.atoms[ai].el;
    if (nb.o > 1.05) continue;
    if (el === "C"){
      if (acidIsCarbonylC(mol, adj, ai)){
        const sub = acidCarbonylSub(mol, adj, ai);
        const acceptors = [];
        for (const o2 of adj[ai]) if (mol.atoms[o2.j].el === "O" && o2.o >= 1.5) acceptors.push(o2.j);
        out.push({ type:"carbonyl", sub:sub, center:ai, acceptors:acceptors, centerAryl:acidArylNeighbors(mol, adj, ai).length > 0 });
      } else if (acidIsNitrileC(mol, adj, ai)){
        const acceptors = [];
        for (const n2 of adj[ai]) if (mol.atoms[n2.j].el === "N" && n2.o >= 2.5) acceptors.push(n2.j);
        out.push({ type:"nitrile", sub:"nitrile", center:ai, acceptors:acceptors });
      }
    } else if (el === "N" && acidIsNitroN(mol, adj, ai)){
      const acceptors = [];
      for (const o2 of adj[ai]) if (mol.atoms[o2.j].el === "O") acceptors.push(o2.j);
      out.push({ type:"nitro", sub:"nitro", center:ai, acceptors:acceptors });
    }
  }
  return out;
}

/* 芳环共轭邻居（用于苄位识别与芳基稳定化修正） */
function acidArylNeighbors(mol, adj, ci){
  const out = [];
  for (const nb of adj[ci]){
    if (nb.o > 1.05) continue;
    if (acidIsAromaticC(mol, adj, nb.j)) out.push(nb.j);
  }
  return out;
}

function acidIsCF3Carbon(mol, adj, ci){
  let nF = 0, nH = 0, nOther = 0;
  for (const nb of adj[ci]){
    const el = mol.atoms[nb.j].el;
    if (el === "F" && nb.o <= 1.05) nF++;
    else if (el === "H") nH++;
    else nOther++;
  }
  return nF >= 3 && nH === 0 && nOther === 1;
}

function acidClassAnchorOf(e){
  const t = e.type === "carbonyl" ? e.sub : e.type;
  const cls = ACID_CLASS[t] || ACID_CLASS.ketone;
  return cls.anchor;
}

/* 选取组合锚点：n=1 单基型；n=2 组合表；n≥3 取最强双活化再叠加第三个 EWG 增量 */
function acidBaseClass(ewgs){
  const types = ewgs.map(function (e){ return e.type === "carbonyl" ? e.sub : e.type; });
  if (types.length === 1){
    const cls = ACID_CLASS[types[0]] || ACID_CLASS.ketone;
    return { key:types[0], zh:cls.zh, anchor:cls.anchor, spread:cls.spread, src:cls.src, estimated:!!cls.estimated };
  }
  if (types.length === 2){
    const key = types.slice().sort().join("|");
    const combo = ACID_COMBO[key];
    if (combo) return { key:key, zh:combo.zh, anchor:combo.anchor, spread:combo.spread, src:combo.src || "", estimated:!!combo.estimated };
    const minAnchor = Math.min.apply(null, ewgs.map(acidClassAnchorOf));
    return { key:key, zh:"双活化（估算）", anchor:Math.max(-1, minAnchor - 10), spread:3.5, src:"", estimated:true };
  }
  /* 三个及以上 EWG：找最强的一对做基准，再按水相第三个 EWG 增量递减 */
  let bestAnchor = 99, bestKey = "";
  for (let i = 0; i < types.length; i++){
    for (let j = i + 1; j < types.length; j++){
      const key = [types[i], types[j]].sort().join("|");
      const combo = ACID_COMBO[key];
      const a = combo ? combo.anchor : Math.max(-1, Math.min(acidClassAnchorOf(ewgs[i]), acidClassAnchorOf(ewgs[j])) - 10);
      if (a < bestAnchor){ bestAnchor = a; bestKey = key; }
    }
  }
  const anchor = Math.max(-1, bestAnchor + ACID_THIRD_EWG * (types.length - 2));
  return { key:"multi", zh:"多重活化（估算）", anchor:anchor, spread:3.0, src:"", estimated:true };
}

/* 估算单个 α-碳位点 */
function acidEstimateSite(mol, adj, ci, ewgs, aryls, opts){
  const benzylic = !ewgs.length;
  const base = benzylic ? {
    key:"benzylic", zh:ACID_CLASS.benzylic.zh, anchor:ACID_CLASS.benzylic.anchor,
    spread:ACID_CLASS.benzylic.spread, src:ACID_CLASS.benzylic.src, estimated:false,
  } : acidBaseClass(ewgs);
  const contributions = [{ zh:base.zh + " 基准", delta:0, ref:base.src }];
  let pKa = base.anchor;
  let spread = base.spread;
  let estimated = !!base.estimated;
  if (ewgs.length >= 2){
    contributions.push({ zh:"双/多活化（" + ewgs.length + " 个吸电子基相邻）", delta:0, ref:"" });
  }
  const ewgCenters = {};
  for (const e of ewgs) ewgCenters[e.center] = true;

  /* 羰基侧的芳基（如苯乙酮）：水相 丙酮→苯乙酮 −1.0（B19）；仅单羰基基型使用 */
  if (!benzylic && ewgs.length === 1 && ewgs[0].type === "carbonyl" && ewgs[0].sub === "ketone" && ewgs[0].centerAryl){
    pKa += ACID_CARBONYL_ARYL_WATER;
    contributions.push({ zh:"羰基侧芳基共轭（水，丙酮→苯乙酮 −1.0）", delta:ACID_CARBONYL_ARYL_WATER, ref:"B19" });
  }

  /* α-位取代基修正 */
  let alkylCount = 0, arylCount = 0;
  const halogenCount = {};
  for (const nb of adj[ci]){
    const ai = nb.j;
    if (mol.atoms[ai].el === "H") continue;
    if (ewgCenters[ai]) continue;
    if (nb.o > 1.05) continue;
    const el = mol.atoms[ai].el;
    if (el === "F" || el === "Cl" || el === "Br" || el === "I"){
      halogenCount[el] = (halogenCount[el] || 0) + 1;
      const n = halogenCount[el];
      const factor = 1 + 0.5 * (n - 1); // 同碳第二个卤素增量约一半（B2）
      const d = -ACID_K_INDUCTIVE * ACID_SIGMA_I[el] * factor;
      pKa += d;
      estimated = true;
      contributions.push({ zh:"α-" + el + " 诱导（σ_I 标定" + (n > 1 ? "，第 " + n + " 个" : "") + "）", delta:d, ref:"B1/B2" });
    } else if (el === "O"){
      let isOH = false;
      for (const o2 of adj[ai]) if (mol.atoms[o2.j].el === "H") isOH = true;
      const d = -ACID_K_INDUCTIVE * (isOH ? ACID_SIGMA_I.OH : ACID_SIGMA_I.OMe);
      pKa += d;
      estimated = true;
      contributions.push({ zh:"α-" + (isOH ? "OH" : "OR") + " 诱导（方向性估计）", delta:d, ref:"" });
    } else if (el === "N"){
      const d = -ACID_K_INDUCTIVE * ACID_SIGMA_I.NH2;
      pKa += d;
      estimated = true;
      contributions.push({ zh:"α-N 诱导（方向性估计）", delta:d, ref:"" });
    } else if (el === "C"){
      if (acidIsCF3Carbon(mol, adj, ai)){
        pKa += ACID_CF3_DELTA;
        estimated = true;
        contributions.push({ zh:"α-CF₃ 诱导（直接值缺失，−3 ± 1.5 方向性估计）", delta:ACID_CF3_DELTA, ref:"B4/B6–B8" });
      } else if (acidIsAromaticC(mol, adj, ai)){
        arylCount++;
      } else {
        let hasPi = false;
        for (const c2 of adj[ai]) if (c2.o >= 1.45) hasPi = true;
        if (hasPi) continue; // 烯/炔共轭：本版不建模（见 docs/ALPHA_H_ACIDITY.md 限制）
        alkylCount++;
      }
    }
  }

  /* α-碳上的芳基：水相只有腈（−4.0）的 α-C 芳基标定；其余基型（含酮的 α-C 芳基）水相缺失 → 加宽区间 */
  if (!benzylic && arylCount > 0){
    const known = ACID_ARYL_WATER[base.key];
    if (known !== undefined){
      for (let k = 0; k < arylCount; k++){
        pKa += known;
        if (k > 0) estimated = true;
        contributions.push({ zh:"α-芳基共轭" + (k > 0 ? "（第 " + (k + 1) + " 个，线性外推）" : "（水相标定）"), delta:known, ref:k === 0 ? "B17" : "" });
      }
    } else {
      spread += 2.0;
      estimated = true;
      contributions.push({ zh:"α-芳基共轭（该基型水相数据缺失，仅加宽区间）", delta:0, ref:"" });
    }
  }

  /* α-烷基：水相硝基烷为负（更酸），酮 ≈0~+0.7；其它基型水相缺失 → +0.5 方向性估计 */
  if (alkylCount > 0){
    let d;
    if (!benzylic && ewgs.length === 1 && ewgs[0].type === "nitro"){
      d = ACID_ALKYL_NITRO[0] + ACID_ALKYL_NITRO[1] * (alkylCount - 1);
      pKa += d;
      contributions.push({ zh:"α-烷基 ×" + alkylCount + "（水相硝基烷：−1.7 / 再 −0.9）", delta:d, ref:"B9/B10" });
    } else {
      d = ACID_ALKYL_WATER * alkylCount;
      pKa += d;
      estimated = true;
      contributions.push({ zh:"α-烷基 ×" + alkylCount + "（水相酮 ≈+0.5/个；其它基型为估计）", delta:d, ref:"B13" });
    }
  }

  if (estimated) spread += 0.8;
  if (spread < 0.3) spread = 0.3;
  const lo0 = pKa - spread, hi0 = pKa + spread;
  const lo = acidClamp(lo0, ACID_PKA_CLAMP[0], ACID_PKA_CLAMP[1] - 0.1);
  const hi = acidClamp(hi0, lo + 0.4, ACID_PKA_CLAMP[1]);
  const p = acidClamp(pKa, ACID_PKA_CLAMP[0], ACID_PKA_CLAMP[1]);
  const grade = acidGrade(p);
  return {
    classKey:base.key, classZh:base.zh,
    pKa:+p.toFixed(1), pKaRange:[+lo.toFixed(1), +hi.toFixed(1)],
    grade:grade.key, gradeZh:grade.zh,
    solvent:ACID_SOLVENT, estimated:estimated,
    contributions:contributions,
    ewgTypes:ewgs.map(function (e){ return e.sub; }),
    ewgCenters:ewgs.map(function (e){ return e.center; }),
    acceptors:ewgs.reduce(function (a, e){ return a.concat(e.acceptors); }, []),
    benzylic:benzylic,
  };
}

/* 主入口：返回 { sites, count, hCount, ... }；sites 按酸性从强到弱排序 */
function analyzeAlphaH(mol, opts){
  const o = opts || {};
  const includeBenzylic = o.includeBenzylic !== false;
  const empty = { sites:[], count:0, hCount:0, includeBenzylic:includeBenzylic };
  if (!mol || !mol.atoms || !mol.atoms.length || !mol.bonds) return empty;
  const adj = acidAdjacency(mol);
  const atoms = mol.atoms;
  const byCarbon = {};
  let hCount = 0;
  for (let i = 0; i < atoms.length; i++){
    if (atoms[i].el !== "H") continue;
    const nbs = adj[i];
    if (nbs.length !== 1) continue;
    const cIdx = nbs[0].j;
    if (nbs[0].o > 1.05) continue;
    if (atoms[cIdx].el !== "C") continue;
    if (!acidIsSp3Carbon(mol, adj, cIdx)) continue;
    const ewgs = acidEwgsOfCarbon(mol, adj, cIdx);
    const aryls = acidArylNeighbors(mol, adj, cIdx);
    if (!ewgs.length && !(includeBenzylic && aryls.length)) continue;
    let rec = byCarbon[cIdx];
    if (!rec) rec = byCarbon[cIdx] = { cIdx:cIdx, hIdxs:[], aryls:aryls, ewgs:ewgs };
    rec.hIdxs.push(i);
    hCount++;
  }
  const sites = [];
  for (const key in byCarbon){
    const rec = byCarbon[key];
    const est = acidEstimateSite(mol, adj, rec.cIdx, rec.ewgs, rec.aryls, o);
    const site = est;
    site.id = "site" + sites.length;
    site.cIdx = rec.cIdx;
    site.hIdxs = rec.hIdxs;
    site.hCount = rec.hIdxs.length;
    site.carbonGroup = atoms[rec.cIdx].fragGroup || null;
    site.carbonKey = atoms[rec.cIdx].key || "";
    site.ringPos = atoms[rec.cIdx].ringPos;
    site.atomIdx = atoms[rec.cIdx].atomIdx;
    sites.push(site);
  }
  sites.sort(function (a, b){ return a.pKa - b.pKa; });
  for (let i = 0; i < sites.length; i++) sites[i].id = "site" + i;
  return { sites:sites, count:sites.length, hCount:hCount, includeBenzylic:includeBenzylic, solvent:ACID_SOLVENT };
}

/* 悬停/点击用：原子 → 位点（H 或 α-碳 都指向同一位点） */
function acidSiteForAtom(analysis, atomIdx){
  if (!analysis || !analysis.sites) return null;
  for (const s of analysis.sites){
    if (s.cIdx === atomIdx) return s;
    for (let k = 0; k < s.hIdxs.length; k++) if (s.hIdxs[k] === atomIdx) return s;
  }
  return null;
}

/* 给验证脚本与界面使用的导出对象 */
const AlphaAcid = {
  solvent: ACID_SOLVENT,
  grades: ACID_GRADES,
  classes: ACID_CLASS,
  combos: ACID_COMBO,
  sigmaI: ACID_SIGMA_I,
  constants: {
    K_INDUCTIVE:ACID_K_INDUCTIVE, CF3_DELTA:ACID_CF3_DELTA,
    ALKYL_WATER:ACID_ALKYL_WATER, ALKYL_NITRO:ACID_ALKYL_NITRO,
    ARYL_WATER:ACID_ARYL_WATER, CARBONYL_ARYL_WATER:ACID_CARBONYL_ARYL_WATER,
    THIRD_EWG:ACID_THIRD_EWG,
  },
  analyzeAlphaH: analyzeAlphaH,
  acidSiteForAtom: acidSiteForAtom,
  acidGrade: acidGrade,
  acidColor: acidColor,
  acidColorCSS: acidColorCSS,
  acidStrengthT: acidStrengthT,
};
