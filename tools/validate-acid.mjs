// validate-acid.mjs — 验证 α-H 酸性半定量模型的识别与估算（Node，不需要浏览器）
// 用法：node tools/validate-acid.mjs
// 直接执行 parts/03e_acid.js 的真实源码（vm），避免测试复制一份公式后漂移。
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = readFileSync(new URL('../parts/03e_acid.js', import.meta.url), 'utf8');
const AA = vm.runInNewContext(source + '\nAlphaAcid;', {});
const near = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol;

/* ---------- 分子搭建小工具（只关心拓扑；坐标填空占位） ---------- */
function Builder(){
  this.atoms = [];
  this.bonds = [];
}
Builder.prototype.add = function (el){
  const i = this.atoms.length;
  this.atoms.push({ el: el, key: el + i, pos: [i * 1.15, 0, 0] });
  return i;
};
Builder.prototype.bond = function (a, b, o){
  this.bonds.push({ i: a, j: b, order: o || 1 });
  return this;
};
Builder.prototype.hs = function (c, n){
  const out = [];
  for (let k = 0; k < n; k++){ const i = this.add('H'); this.bond(c, i, 1); out.push(i); }
  return out;
};
Builder.prototype.mol = function (){
  return { atoms: this.atoms, bonds: this.bonds, fragments: [] };
};
/* 苯环：6 个芳香碳，返回索引数组 */
function addRing(b){
  const ring = [];
  for (let k = 0; k < 6; k++) ring.push(b.add('C'));
  for (let k = 0; k < 6; k++) b.bond(ring[k], ring[(k + 1) % 6], 1.5);
  return ring;
}

let passed = 0, failed = 0;
function test(name, fn){
  try { fn(); console.log('✓ ' + name); passed++; }
  catch (e){ console.log('✗ ' + name + '  → ' + (e && e.message)); failed++; }
}
const siteOf = (m, opts) => AA.analyzeAlphaH(m, opts);
const findC = (analysis, cIdx) => analysis.sites.find(s => s.cIdx === cIdx);

/* ---------- 1. 单基型识别 ---------- */
test('乙醛：只识别甲基 C–H（醛基氢不是 α-H）', () => {
  const b = new Builder();
  const c0 = b.add('C'), o = b.add('O'), c1 = b.add('C');
  b.bond(c0, o, 2); b.bond(c0, c1, 1); b.hs(c1, 3); b.hs(c0, 1); // 醛基 H
  const r = AA.analyzeAlphaH(b.mol());
  assert.equal(r.count, 1);
  assert.equal(r.sites[0].cIdx, c1);
  assert.equal(r.sites[0].hCount, 3);
  assert.equal(r.sites[0].classKey, 'aldehyde');
  assert.ok(r.sites[0].pKa < 18 && r.sites[0].pKa > 15, 'pKa=' + r.sites[0].pKa);
});

test('丙酮：两个甲基 α-碳都识别，pKa≈19.3（水）', () => {
  const b = new Builder();
  const c0 = b.add('C'), o = b.add('O'), m1 = b.add('C'), m2 = b.add('C');
  b.bond(c0, o, 2); b.bond(c0, m1, 1); b.bond(c0, m2, 1);
  b.hs(m1, 3); b.hs(m2, 3);
  const r = AA.analyzeAlphaH(b.mol());
  assert.equal(r.count, 2);
  assert.equal(r.hCount, 6);
  for (const s of r.sites){
    assert.equal(s.classKey, 'ketone');
    assert.ok(near(s.pKa, 19.3, 0.05), 'pKa=' + s.pKa);
    assert.ok(s.pKa >= s.pKaRange[0] && s.pKa <= s.pKaRange[1]);
  }
});

test('乙酸乙酯：只识别乙酰甲基（O–CH2 的 H 不算 α-H）', () => {
  const b = new Builder();
  const c0 = b.add('C'), o1 = b.add('O'), o2 = b.add('O'), me = b.add('C'), ch2 = b.add('C'), ch3 = b.add('C');
  b.bond(c0, o1, 2); b.bond(c0, o2, 1); b.bond(c0, me, 1);
  b.bond(o2, ch2, 1); b.bond(ch2, ch3, 1);
  b.hs(me, 3); b.hs(ch2, 2); b.hs(ch3, 3);
  const r = AA.analyzeAlphaH(b.mol());
  assert.equal(r.count, 1);
  assert.equal(r.sites[0].cIdx, me);
  assert.equal(r.sites[0].classKey, 'ester');
  assert.ok(near(r.sites[0].pKa, 24.0, 0.05), 'pKa=' + r.sites[0].pKa);
});

test('乙酰胺 / 乙酸：酰胺 α-H 与羧酸 α-H 分类正确，O–H 不误判', () => {
  const b = new Builder();
  const c0 = b.add('C'), o = b.add('O'), n = b.add('N'), me = b.add('C');
  b.bond(c0, o, 2); b.bond(c0, n, 1); b.bond(c0, me, 1);
  b.hs(n, 2); b.hs(me, 3);
  const amide = AA.analyzeAlphaH(b.mol());
  assert.equal(amide.count, 1);
  assert.equal(amide.sites[0].classKey, 'amide');

  const b2 = new Builder();
  const c1 = b2.add('C'), o1 = b2.add('O'), oh = b2.add('O'), hh = b2.add('H'), me2 = b2.add('C');
  b2.bond(c1, o1, 2); b2.bond(c1, oh, 1); b2.bond(oh, hh, 1); b2.bond(c1, me2, 1); b2.hs(me2, 3);
  const acid = AA.analyzeAlphaH(b2.mol());
  assert.equal(acid.count, 1);
  assert.equal(acid.sites[0].classKey, 'acid');
  assert.equal(acid.sites[0].hCount, 3); // 只数 C–H，不数 O–H
});

test('乙腈 / 硝基甲烷：腈 α-H 与硝基烷 α-H 分类正确', () => {
  const b = new Builder();
  const cn = b.add('C'), n = b.add('N'), me = b.add('C');
  b.bond(cn, n, 3); b.bond(cn, me, 1); b.hs(me, 3);
  const nitrile = AA.analyzeAlphaH(b.mol());
  assert.equal(nitrile.count, 1);
  assert.equal(nitrile.sites[0].classKey, 'nitrile');

  const b2 = new Builder();
  const nn = b2.add('N'), o1 = b2.add('O'), o2 = b2.add('O'), me2 = b2.add('C');
  b2.bond(nn, o1, 2); b2.bond(nn, o2, 1); b2.bond(nn, me2, 1); b2.hs(me2, 3);
  const nitro = AA.analyzeAlphaH(b2.mol());
  assert.equal(nitro.count, 1);
  assert.equal(nitro.sites[0].classKey, 'nitro');
  assert.ok(near(nitro.sites[0].pKa, 10.2, 0.05), 'pKa=' + nitro.sites[0].pKa);
});

/* ---------- 2. 双活化 ---------- */
test('乙酰丙酮：中心 CH2 识别为 β-二酮双活化，且强于单酮', () => {
  const b = new Builder();
  const c = b.add('C'), c1 = b.add('C'), o1 = b.add('O'), m1 = b.add('C'), c2 = b.add('C'), o2 = b.add('O'), m2 = b.add('C');
  b.bond(c, c1, 1); b.bond(c1, o1, 2); b.bond(c1, m1, 1);
  b.bond(c, c2, 1); b.bond(c2, o2, 2); b.bond(c2, m2, 1);
  b.hs(c, 2); b.hs(m1, 3); b.hs(m2, 3);
  const r = AA.analyzeAlphaH(b.mol());
  const central = findC(r, c);
  assert.ok(central, 'central site missing');
  assert.equal(central.classKey, 'ketone|ketone');
  assert.ok(central.hCount === 2);
  assert.ok(near(central.pKa, 9.0, 0.05), 'pKa=' + central.pKa);
  assert.ok(central.pKa < 19.3, 'must be more acidic than acetone');
  assert.ok(r.count >= 2, 'terminal acetyl methyls are also alpha-H');
});

test('丙二腈：双腈活化 pKa 低于单腈', () => {
  const b = new Builder();
  const c = b.add('C'), n1 = b.add('C'), nn1 = b.add('N'), n2 = b.add('C'), nn2 = b.add('N');
  b.bond(c, n1, 1); b.bond(n1, nn1, 3); b.bond(c, n2, 1); b.bond(n2, nn2, 3); b.hs(c, 2);
  const r = AA.analyzeAlphaH(b.mol());
  assert.equal(r.count, 1);
  assert.equal(r.sites[0].classKey, 'nitrile|nitrile');
  assert.ok(near(r.sites[0].pKa, 11.2, 0.05), 'pKa=' + r.sites[0].pKa);
});

test('硝基丙酮：酮+硝基组合被识别，且比单酮强', () => {
  const b = new Builder();
  const c = b.add('C'), c1 = b.add('C'), o1 = b.add('O'), m1 = b.add('C'), n = b.add('N'), o2 = b.add('O'), o3 = b.add('O');
  b.bond(c, c1, 1); b.bond(c1, o1, 2); b.bond(c1, m1, 1);
  b.bond(c, n, 1); b.bond(n, o2, 2); b.bond(n, o3, 1);
  b.hs(c, 2); b.hs(m1, 3);
  const r = AA.analyzeAlphaH(b.mol());
  const s = findC(r, c);
  assert.ok(s, 'central site missing');
  assert.equal(s.classKey, 'ketone|nitro');
  assert.ok(s.pKa < 19.3, 'pKa=' + s.pKa);
});

/* ---------- 3. 苄位 H 与可开关 ---------- */
test('甲苯：默认识别苄位 H，关闭 includeBenzylic 后不识别', () => {
  const b = new Builder();
  const ring = addRing(b);
  const me = b.add('C');
  b.bond(ring[0], me, 1); b.hs(me, 3);
  const on = AA.analyzeAlphaH(b.mol());
  assert.equal(on.count, 1);
  assert.equal(on.sites[0].benzylic, true);
  assert.equal(on.sites[0].classKey, 'benzylic');
  assert.ok(on.sites[0].pKa > 38, 'pKa=' + on.sites[0].pKa);
  const off = AA.analyzeAlphaH(b.mol(), { includeBenzylic: false });
  assert.equal(off.count, 0);
});

test('苯乙腈：芳基共轭使 pKa 低于乙腈', () => {
  const b = new Builder();
  const ring = addRing(b);
  const ch2 = b.add('C'), cn = b.add('C'), n = b.add('N');
  b.bond(ring[0], ch2, 1); b.bond(ch2, cn, 1); b.bond(cn, n, 3); b.hs(ch2, 2);
  const r = AA.analyzeAlphaH(b.mol());
  assert.equal(r.count, 1);
  assert.equal(r.sites[0].classKey, 'nitrile');
  assert.ok(near(r.sites[0].pKa, 21.0, 0.1), 'pKa=' + r.sites[0].pKa);
});

/* ---------- 4. 阴性（不得误报） ---------- */
test('苯 / 苯甲醛 / 苯甲酸 / 苯酚 / 甲醇：没有 α-H', () => {
  const benzene = new Builder(); addRing(benzene);
  assert.equal(AA.analyzeAlphaH(benzene.mol()).count, 0);

  const benzaldehyde = new Builder();
  const ring = addRing(benzaldehyde);
  const c = benzaldehyde.add('C'), o = benzaldehyde.add('O'), h = benzaldehyde.add('H');
  benzaldehyde.bond(ring[0], c, 1); benzaldehyde.bond(c, o, 2); benzaldehyde.bond(c, h, 1);
  assert.equal(AA.analyzeAlphaH(benzaldehyde.mol()).count, 0);

  const benzoic = new Builder();
  const ring2 = addRing(benzoic);
  const c2 = benzoic.add('C'), o2 = benzoic.add('O'), oh = benzoic.add('O'), hh = benzoic.add('H');
  benzoic.bond(ring2[0], c2, 1); benzoic.bond(c2, o2, 2); benzoic.bond(c2, oh, 1); benzoic.bond(oh, hh, 1);
  assert.equal(AA.analyzeAlphaH(benzoic.mol()).count, 0);

  const phenol = new Builder();
  const ring3 = addRing(phenol);
  const op = phenol.add('O'), hp = phenol.add('H');
  phenol.bond(ring3[0], op, 1); phenol.bond(op, hp, 1);
  assert.equal(AA.analyzeAlphaH(phenol.mol()).count, 0);

  const methanol = new Builder();
  const cm = methanol.add('C'), om = methanol.add('O'), hm = methanol.add('H');
  methanol.bond(cm, om, 1); methanol.bond(om, hm, 1); methanol.hs(cm, 3);
  assert.equal(AA.analyzeAlphaH(methanol.mol()).count, 0);
});

test('空分子 / 无键分子不抛异常', () => {
  assert.equal(AA.analyzeAlphaH(null).count, 0);
  assert.equal(AA.analyzeAlphaH({ atoms: [], bonds: [] }).count, 0);
  const single = new Builder(); single.add('C');
  assert.equal(AA.analyzeAlphaH(single.mol()).count, 0);
});

/* ---------- 5. 修正项与排序 ---------- */
test('2-丁酮：仲碳 α-H 比甲基 α-H 略不酸（烷基给电子）', () => {
  const b = new Builder();
  const c0 = b.add('C'), o = b.add('O'), me1 = b.add('C'), ch2 = b.add('C'), ch3 = b.add('C');
  b.bond(c0, o, 2); b.bond(c0, me1, 1); b.bond(c0, ch2, 1); b.bond(ch2, ch3, 1);
  b.hs(me1, 3); b.hs(ch2, 2); b.hs(ch3, 3);
  const r = AA.analyzeAlphaH(b.mol());
  const methylSite = findC(r, me1), methyleneSite = findC(r, ch2);
  assert.ok(methylSite && methyleneSite);
  assert.ok(methyleneSite.pKa > methylSite.pKa, 'CH2 ' + methyleneSite.pKa + ' vs CH3 ' + methylSite.pKa);
});

test('2-硝基丙烷：硝基烷系列中烷基取代反而更酸（pKa 更低）', () => {
  const b = new Builder();
  const n = b.add('N'), o1 = b.add('O'), o2 = b.add('O'), ch = b.add('C'), m1 = b.add('C'), m2 = b.add('C');
  b.bond(n, o1, 2); b.bond(n, o2, 1); b.bond(n, ch, 1); b.bond(ch, m1, 1); b.bond(ch, m2, 1);
  b.hs(ch, 1); b.hs(m1, 3); b.hs(m2, 3);
  const r = AA.analyzeAlphaH(b.mol());
  assert.equal(r.count, 1);
  assert.ok(r.sites[0].pKa < 10.2, 'pKa=' + r.sites[0].pKa);
});

test('α-氯代丙酮比丙酮更酸（诱导吸电子）', () => {
  const b = new Builder();
  const c0 = b.add('C'), o = b.add('O'), ch2 = b.add('C'), cl = b.add('Cl'), me = b.add('C');
  b.bond(c0, o, 2); b.bond(c0, ch2, 1); b.bond(c0, me, 1); b.bond(ch2, cl, 1);
  b.hs(ch2, 2); b.hs(me, 3);
  const r = AA.analyzeAlphaH(b.mol());
  const s = findC(r, ch2);
  assert.ok(s, 'chloro-alpha site missing');
  assert.ok(s.pKa < 19.3, 'pKa=' + s.pKa);
  assert.ok(near(s.pKa, 19.3 + AA.constants.K_INDUCTIVE * -0.47, 0.15), 'pKa=' + s.pKa);
});

/* ---------- 6. 输出结构与色阶 ---------- */
test('输出结构完整、区间包含 pKa、排序从强到弱', () => {
  const b = new Builder();
  const c0 = b.add('C'), o = b.add('O'), m1 = b.add('C'), m2 = b.add('C');
  b.bond(c0, o, 2); b.bond(c0, m1, 1); b.bond(c0, m2, 1); b.hs(m1, 3); b.hs(m2, 3);
  const r = AA.analyzeAlphaH(b.mol());
  assert.equal(r.solvent, AA.solvent);
  for (const s of r.sites){
    for (const k of ['id', 'cIdx', 'hIdxs', 'classKey', 'classZh', 'pKa', 'pKaRange', 'grade', 'gradeZh', 'contributions', 'acceptors']){
      assert.ok(k in s, 'missing field ' + k);
    }
    assert.ok(s.pKa >= s.pKaRange[0] && s.pKa <= s.pKaRange[1]);
    assert.ok(s.acceptors.length >= 1);
    assert.ok(s.contributions.length >= 1);
  }
  for (let i = 1; i < r.sites.length; i++) assert.ok(r.sites[i - 1].pKa <= r.sites[i].pKa);
  assert.ok(AA.acidSiteForAtom(r, r.sites[0].hIdxs[0]) === r.sites[0]);
  assert.ok(AA.acidSiteForAtom(r, r.sites[0].cIdx) === r.sites[0]);
  assert.equal(AA.acidSiteForAtom(r, 9999), null);
});

test('等级与颜色：pKa 越小越强（暖色），强酸/极弱等级正确', () => {
  assert.equal(AA.acidGrade(8).key, 'veryStrong');
  assert.equal(AA.acidGrade(12).key, 'strong');
  assert.equal(AA.acidGrade(19).key, 'medium');
  assert.equal(AA.acidGrade(30).key, 'weak');
  assert.equal(AA.acidGrade(43).key, 'veryWeak');
  assert.ok(AA.acidStrengthT(10) < AA.acidStrengthT(40));
  const strong = AA.acidColor(10), weak = AA.acidColor(40);
  assert.ok(strong[0] > weak[0], 'strong should be warmer: ' + strong + ' vs ' + weak);
  assert.ok(weak[2] > strong[2], 'weak should be bluer: ' + strong + ' vs ' + weak);
  for (const v of [6, 10, 19, 26, 43, 52]) {
    for (const c of AA.acidColor(v)) assert.ok(c >= 0 && c <= 255);
  }
});

/* ---------- 7. 水相文献锚点与特殊基型 ---------- */
test('苯乙酮：羰基侧芳基使 pKa 18.3（水，B19）', () => {
  const b = new Builder();
  const ring = addRing(b);
  const c0 = b.add('C'), o = b.add('O'), me = b.add('C');
  b.bond(ring[0], c0, 1); b.bond(c0, o, 2); b.bond(c0, me, 1); b.hs(me, 3);
  const r = AA.analyzeAlphaH(b.mol());
  assert.equal(r.count, 1);
  assert.equal(r.sites[0].classKey, 'ketone');
  assert.ok(near(r.sites[0].pKa, 18.3, 0.1), 'pKa=' + r.sites[0].pKa);
});

test('苯乙腈：α-芳基共轭水相 −4.0 → pKa 21', () => {
  const b = new Builder();
  const ring = addRing(b);
  const ch2 = b.add('C'), cn = b.add('C'), n = b.add('N');
  b.bond(ring[0], ch2, 1); b.bond(ch2, cn, 1); b.bond(cn, n, 3); b.hs(ch2, 2);
  const r = AA.analyzeAlphaH(b.mol());
  assert.ok(near(r.sites[0].pKa, 21.0, 0.1), 'pKa=' + r.sites[0].pKa);
});

test('氰基乙酸酯：酯+腈双活化 ≈9.0（C 级近似）', () => {
  const b = new Builder();
  const c = b.add('C'), c1 = b.add('C'), o1 = b.add('O'), o2 = b.add('O'), me = b.add('C'), cn = b.add('C'), n = b.add('N');
  b.bond(c, c1, 1); b.bond(c1, o1, 2); b.bond(c1, o2, 1); b.bond(o2, me, 1);
  b.bond(c, cn, 1); b.bond(cn, n, 3); b.hs(c, 2); b.hs(me, 3);
  const r = AA.analyzeAlphaH(b.mol());
  const s = findC(r, c);
  assert.ok(s, 'central site missing');
  assert.equal(s.classKey, 'ester|nitrile');
  assert.ok(near(s.pKa, 9.0, 0.1), 'pKa=' + s.pKa);
});

test('丙二酸二乙酯：β-二酯 12.9（水，B）', () => {
  const b = new Builder();
  const c = b.add('C'), c1 = b.add('C'), o1 = b.add('O'), o2 = b.add('O'), e1 = b.add('C');
  const c2 = b.add('C'), o3 = b.add('O'), o4 = b.add('O'), e2 = b.add('C');
  b.bond(c, c1, 1); b.bond(c1, o1, 2); b.bond(c1, o2, 1); b.bond(o2, e1, 1);
  b.bond(c, c2, 1); b.bond(c2, o3, 2); b.bond(c2, o4, 1); b.bond(o4, e2, 1);
  b.hs(c, 2); b.hs(e1, 3); b.hs(e2, 3);
  const r = AA.analyzeAlphaH(b.mol());
  const s = findC(r, c);
  assert.ok(s && s.classKey === 'ester|ester');
  assert.ok(near(s.pKa, 12.9, 0.1), 'pKa=' + s.pKa);
});

test('三乙酰甲烷：第三个 EWG 增量 −3.15 → ≈5.85（水，B35）', () => {
  const b = new Builder();
  const central = b.add('C');
  for (let k = 0; k < 3; k++){
    const c = b.add('C'), o = b.add('O'), me = b.add('C');
    b.bond(central, c, 1); b.bond(c, o, 2); b.bond(c, me, 1); b.hs(me, 3);
  }
  b.hs(central, 1);
  const r = AA.analyzeAlphaH(b.mol());
  const s = findC(r, central);
  assert.ok(s, 'central site missing');
  assert.equal(s.classKey, 'multi');
  assert.ok(near(s.pKa, 5.85, 0.1), 'pKa=' + s.pKa);
});

test('α-CF3 丙酮：方向性 −3（直接值缺失，B4/B6–B8）', () => {
  const b = new Builder();
  const c0 = b.add('C'), o = b.add('O'), ch2 = b.add('C'), cf = b.add('C'), me = b.add('C');
  b.bond(c0, o, 2); b.bond(c0, ch2, 1); b.bond(c0, me, 1);
  b.bond(ch2, cf, 1);
  for (let k = 0; k < 3; k++){ const f = b.add('F'); b.bond(cf, f, 1); }
  b.hs(ch2, 2); b.hs(me, 3);
  const r = AA.analyzeAlphaH(b.mol());
  const s = findC(r, ch2);
  assert.ok(s, 'alpha site missing');
  assert.ok(near(s.pKa, 16.3, 0.1), 'pKa=' + s.pKa);
  assert.ok(s.estimated === true, 'CF3 correction must be marked estimated');
});

test('苯基硝基甲烷：水相芳基数据缺失 → pKa 不硬改，区间加宽并标估算', () => {
  const b = new Builder();
  const ring = addRing(b);
  const ch2 = b.add('C'), n = b.add('N'), o1 = b.add('O'), o2 = b.add('O');
  b.bond(ring[0], ch2, 1); b.bond(ch2, n, 1); b.bond(n, o1, 2); b.bond(n, o2, 1); b.hs(ch2, 2);
  const r = AA.analyzeAlphaH(b.mol());
  assert.equal(r.count, 1);
  assert.ok(near(r.sites[0].pKa, 10.2, 0.1), 'pKa=' + r.sites[0].pKa);
  assert.equal(r.sites[0].estimated, true);
  assert.ok((r.sites[0].pKaRange[1] - r.sites[0].pKaRange[0]) > 1.0, 'range should widen');
});

test('乙酸/乙酰胺水相锚点 ≈24/25', () => {
  const b = new Builder();
  const c0 = b.add('C'), o1 = b.add('O'), o2 = b.add('O'), h = b.add('H'), me = b.add('C');
  b.bond(c0, o1, 2); b.bond(c0, o2, 1); b.bond(o2, h, 1); b.bond(c0, me, 1); b.hs(me, 3);
  const acid = AA.analyzeAlphaH(b.mol());
  assert.ok(near(acid.sites[0].pKa, 24.0, 0.1), 'pKa=' + acid.sites[0].pKa);

  const b2 = new Builder();
  const c1 = b2.add('C'), o = b2.add('O'), n = b2.add('N'), m = b2.add('C');
  b2.bond(c1, o, 2); b2.bond(c1, n, 1); b2.bond(c1, m, 1); b2.hs(n, 2); b2.hs(m, 3);
  const amide = AA.analyzeAlphaH(b2.mol());
  assert.ok(near(amide.sites[0].pKa, 25.0, 0.1), 'pKa=' + amide.sites[0].pKa);
});

test('苯基丙酮：酮的 α-C 芳基水相缺失 → 不硬改 pKa，区间加宽并标估算', () => {
  const b = new Builder();
  const ring = addRing(b);
  const ch2 = b.add('C'), c0 = b.add('C'), o = b.add('O'), me = b.add('C');
  b.bond(ring[0], ch2, 1); b.bond(ch2, c0, 1); b.bond(c0, o, 2); b.bond(c0, me, 1);
  b.hs(ch2, 2); b.hs(me, 3);
  const r = AA.analyzeAlphaH(b.mol());
  const site = findC(r, ch2);
  assert.ok(site, 'alpha-C site missing');
  assert.ok(near(site.pKa, 19.3, 0.1), 'pKa=' + site.pKa);
  assert.equal(site.estimated, true);
  assert.ok((site.pKaRange[1] - site.pKaRange[0]) > 1.0, 'range should widen');
});

console.log('\n==== ' + passed + ' PASS / ' + failed + ' FAIL ====');
process.exit(failed ? 1 : 0);
