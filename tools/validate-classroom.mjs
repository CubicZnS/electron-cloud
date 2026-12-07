// 电子云课堂课程数据校验（无需浏览器）
// 用法：node tools/validate-classroom.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataSrc = readFileSync(join(ROOT, "parts", "02_data.js"), "utf8");
const lessonSrc = readFileSync(join(ROOT, "parts", "02b_classroom_lessons.js"), "utf8");
const MOLECULE_DATA = vm.runInNewContext(dataSrc + "\n;MOLECULE_DATA", {});
const { CLASSROOM_VERSION, CLASSROOM_UNITS, CLASSROOM_LESSONS } = vm.runInNewContext(
  lessonSrc + "\n;({ CLASSROOM_VERSION, CLASSROOM_UNITS, CLASSROOM_LESSONS })",
  {}
);
const README = readFileSync(join(ROOT, "README.md"), "utf8");
const CHANGELOG = readFileSync(join(ROOT, "CHANGELOG.md"), "utf8");

const MOLECULE_KEYS = new Set(Object.keys(MOLECULE_DATA.molecules || {}));
const FRAGMENT_KEYS = new Set(Object.keys(MOLECULE_DATA.fragments || {}));
const SETUP_KEYS = new Set(["molecule", "mode", "creator", "quantum", "acidExample", "creatorLoad", "info", "crystal", "colormap"]);
const ACID_EXAMPLES = new Set(["acetone", "acetylacetone", "malononitrile", "nitromethane", "acetaldehyde"]);
const TONES = new Set(["cyan", "violet", "copper", "teal"]);
const MODES = new Set(["total", "inductive", "resonance"]);
const UNITS = new Set(CLASSROOM_UNITS.map((u) => u.id));

let passed = 0;
let failed = 0;
function test(name, fn) {
  try { fn(); console.log("✓ " + name); passed++; }
  catch (e) { console.error("✗ " + name + "\n    " + e.message); failed++; }
}
function nonEmpty(v, label) {
  assert.equal(typeof v, "string", label + " 必须是字符串");
  assert.ok(v.trim().length > 0, label + " 不能为空");
}
function textLength(v, min, label) {
  nonEmpty(v, label);
  assert.ok(v.length >= min, label + " 太短（" + v.length + " < " + min + "）");
}

test("版本号与 README/CHANGELOG 一致", () => {
  assert.match(CLASSROOM_VERSION, /^\d+\.\d+\.\d+$/);
  assert.ok(README.includes("v" + CLASSROOM_VERSION), "README 未写 v" + CLASSROOM_VERSION);
  assert.ok(CHANGELOG.includes("[v" + CLASSROOM_VERSION + "]"), "CHANGELOG 缺少 [v" + CLASSROOM_VERSION + "]");
  assert.ok(!CHANGELOG.includes("[Unreleased]"), "CHANGELOG 仍有 Unreleased 段");
});

test("课程结构与数量", () => {
  assert.equal(CLASSROOM_UNITS.length, 4);
  assert.equal(CLASSROOM_LESSONS.length, 8);
  assert.equal(new Set(CLASSROOM_UNITS.map((u) => u.id)).size, 4);
  assert.equal(new Set(CLASSROOM_LESSONS.map((l) => l.id)).size, 8);
  assert.equal(CLASSROOM_LESSONS.map((l) => l.no).join(","), "1,2,3,4,5,6,7,8");
  CLASSROOM_UNITS.forEach((u) => {
    nonEmpty(u.no, "unit.no");
    nonEmpty(u.title, "unit.title");
    nonEmpty(u.subtitle, "unit.subtitle");
    assert.equal(CLASSROOM_LESSONS.filter((l) => l.unit === u.id).length, 2, u.id + " 应有两课");
  });
});

test("课程元数据完整", () => {
  CLASSROOM_LESSONS.forEach((l) => {
    const at = "lesson " + l.id;
    assert.ok(UNITS.has(l.unit), at + " 的 unit 无效");
    assert.ok(TONES.has(l.tone), at + " 的 tone 无效");
    nonEmpty(l.en, at + ".en");
    nonEmpty(l.title, at + ".title");
    textLength(l.question, 6, at + ".question");
    textLength(l.summary, 12, at + ".summary");
    textLength(l.takeaway, 20, at + ".takeaway");
    assert.ok(Number.isFinite(l.minutes) && l.minutes >= 4 && l.minutes <= 8, at + ".minutes");
    assert.ok(Array.isArray(l.goals) && l.goals.length === 3, at + " 应有 3 条目标");
    l.goals.forEach((g) => textLength(g, 4, at + ".goal"));
  });
});

test("每课 3 个步骤与 3 个检查点", () => {
  let quizzes = 0;
  CLASSROOM_LESSONS.forEach((l) => {
    assert.equal(l.steps.length, 3, l.id + " 应为 3 步");
    l.steps.forEach((s, i) => {
      nonEmpty(s.title, l.id + " step " + (i + 1) + ".title");
      textLength(s.body, 30, l.id + " step " + (i + 1) + ".body");
      nonEmpty(s.observe, l.id + " step " + (i + 1) + ".observe");
      if (s.quiz) {
        quizzes++;
        assert.ok(Array.isArray(s.quiz.options) && s.quiz.options.length === 3, l.id + " step " + (i + 1) + " 应有 3 个选项");
        assert.ok(Number.isInteger(s.quiz.answer) && s.quiz.answer >= 0 && s.quiz.answer < s.quiz.options.length, l.id + " step " + (i + 1) + " answer 越界");
        assert.equal(new Set(s.quiz.options).size, s.quiz.options.length, l.id + " step " + (i + 1) + " 选项重复");
        nonEmpty(s.quiz.q, l.id + " step " + (i + 1) + ".quiz.q");
        textLength(s.quiz.explain, 10, l.id + " step " + (i + 1) + ".quiz.explain");
      }
    });
    assert.ok(l.steps[0].quiz && l.steps[1].quiz && l.steps[2].quiz, l.id + " 每一步都应有检查点");
  });
  assert.equal(quizzes, 24, "检查点总数应为 24");
});

test("setup 字段均能由现有 UI 执行", () => {
  CLASSROOM_LESSONS.forEach((l) => {
    l.steps.forEach((s, i) => {
      const at = l.id + " step " + (i + 1);
      assert.ok(s.setup && typeof s.setup === "object", at + " 缺少 setup");
      Object.keys(s.setup).forEach((k) => assert.ok(SETUP_KEYS.has(k), at + " 未知 setup 字段 " + k));
      if (s.setup.molecule) assert.ok(MOLECULE_KEYS.has(s.setup.molecule), at + " molecule 不存在：" + s.setup.molecule);
      if (s.setup.mode) assert.ok(MODES.has(s.setup.mode), at + " mode 无效");
      if (s.setup.info) assert.ok(FRAGMENT_KEYS.has(s.setup.info), at + " info 不存在：" + s.setup.info);
      if (s.setup.acidExample) assert.ok(ACID_EXAMPLES.has(s.setup.acidExample), at + " acidExample 无效");
      if (s.setup.creatorLoad) assert.equal(s.setup.creatorLoad, "benzene");
      if (s.setup.crystal) assert.equal(typeof s.setup.crystal, "string");
      assert.ok(Object.keys(s.setup).length > 0, at + " setup 为空");
    });
  });
});

test("操作路径覆盖课堂交互", () => {
  const all = CLASSROOM_LESSONS.flatMap((l) => l.steps.map((s) => s.setup));
  assert.ok(all.some((s) => s.creator), "缺少创造模式步骤");
  assert.ok(all.some((s) => s.quantum), "缺少 Quantum Data 步骤");
  assert.ok(all.some((s) => s.acidExample), "缺少 α-H 示例步骤");
  assert.ok(all.some((s) => s.crystal), "缺少晶体实验室步骤");
  assert.ok(all.some((s) => s.info), "缺少基团信息卡步骤");
  assert.ok(all.some((s) => s.mode === "inductive"), "缺少诱导模式步骤");
  assert.ok(all.some((s) => s.mode === "resonance"), "缺少共轭模式步骤");
});

test("文案不含脚本/模板注入与过期标记", () => {
  const text = JSON.stringify({ CLASSROOM_UNITS, CLASSROOM_LESSONS });
  assert.ok(!/<script/i.test(text), "含 <script>");
  assert.ok(!/javascript:/i.test(text), "含 javascript: URL");
  assert.ok(!/TODO|FIXME|TBD/.test(text), "含 TODO/FIXME");
  assert.ok(!/Unreleased/.test(text), "含 Unreleased");
});

console.log("\nCLASSROOM_OK " + passed + "/" + (passed + failed));
if (failed > 0) process.exit(1);
