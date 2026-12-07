# 电子云课堂 · 教学说明

> 面向有机化学 / 结构化学入门的交互课程层。它不改变原有半定量模型、Crystal Lab 或 Quantum Data 的科学边界，只负责把已有能力组织成可讲的步骤、可观察的证据与可检查的理解。
>
> **视觉系统**：v2.12.0 起全站使用 AXON 布局；v2.12.3 起主色为 **Cyan Glow #7fe7ff**——纯黑、系统等宽字体、1px 细线。课程中心、自由实验台、创造模式、Quantum Data 与 Crystal Lab 共用同一套令牌。

## 定位

电子云课堂把项目包装成三件事：

1. **课程中心**：8 节短课、4 个单元，显示学习进度与建议下一课。
2. **引导式课堂**：每课 3 步，自动切换分子、显示模式、创造模式、α-H 面板、晶体实验室或 Quantum Data；每课 3 个检查点。
3. **课堂投影**：加宽讲义、放大字号；手机端是“上方 3D + 下方讲义抽屉”，不把电子云完全遮住。

默认打开课程中心。需要直接做实验时用 ?free=1；需要直接进入某一课时用 ?lesson=<id>；α-H 示例仍可用 ?acid=<key>。

## 课程地图

| 单元 | 课 | 核心概念 | 自动演示 | 检查点 |
|---|---|---|---|---|
| 01 电子云的语言 | 01 电子云不是轨道 | 概率密度、ρ 读数、色图映射 | 苯 · Total | 3 |
| 01 电子云的语言 | 02 诱导效应：电负性的拉力 | σ 诱导、远近衰减、与共轭竞争 | 氟苯 / 甲苯 · Inductive | 3 |
| 02 π 电子的秩序 | 03 共轭：电子的接力 | +M / −M、邻对位、F 的双重身份 | 苯酚 / 硝基苯 · Resonance | 3 |
| 02 π 电子的秩序 | 04 芳香性：4n + 2 的判据 | Hückel 计数、芳香 vs 饱和环 | 创造模式载入苯 | 3 |
| 03 结构与酸性 | 05 给电子还是吸电子？ | σI / σR 分解、OMe / NH2 / NO2 | 苯甲醚 + OMe 信息卡 | 3 |
| 03 结构与酸性 | 06 α-H 酸性：共轭碱的稳定 | α-H、共轭碱稳定、pKa 锚点 | 丙酮 / 乙酰丙酮示例 | 3 |
| 04 从分子到材料 | 07 晶体：周期与配位 | 周期镜像、边界折算、NaCl 配位 | 侧栏按钮载入 Crystal Lab · NaCl | 3 |
| 04 从分子到材料 | 08 真实数据：从模型到 DFT | Cube 本地解析、轨道相位、证据等级 | Quantum Data 面板 | 3 |

课程数据在 parts/02b_classroom_lessons.js。每课 3 步、共 24 步；每步一个检查点，共 24 个。

## 课堂交互

- **课程中心**：左侧 320px 可滚动课程卡片列（8 节课，可用 10 个标签过滤），右上角圆形计数显示下一课，右侧是 `[info] / [aims] / [exploring] / [connect]` 说明列；`[connect]` 包含开始、自由实验台、晶体实验室与重置进度。
- **课堂侧栏**：标题、本课问题、步骤进度、观察提示、试一试提示与检查点。答题后立即给出解释；完成最后一课的最后一个检查点后才能记录完成。
- **投影模式**：侧栏加宽到 430px，正文和选项字号增大；桌面底部仪器台自动让出侧栏宽度。设置保存在 localStorage。
- **进度**：键 ec_classroom_v2；保存 completed、answers、visited、lastLesson、lastStep、projector。课程中心可“重置进度”，会清除本机保存的记录。
- **响应式**：≤900px 时顶栏压缩为 56px；课程中心隐藏卡片与标签，说明列落在底部并提供 `JUMP TO LESSON`；课堂侧栏变成 54dvh 的方形底部抽屉；3D 相机自动放大取景并上移，保证分子位于顶栏与抽屉之间。
- **色图**：默认 Cyan Glow，保留 AXON 单色、Plasma / Inferno / Viridis / Cool-Warm；第 1 课侧栏提供课内快捷按钮。
- **深链接**：
  - ?lesson=cloud / induction / resonance / aromatic / substituents / acid / crystal / quantum
  - ?free=1 跳过课程中心
  - ?acid=acetone 打开 α-H 示例（?acid=1 只打开面板）

## 添加或修改一节课

只改课程数据，不需要碰计算或渲染管线。课程对象的字段：

    {
      id: "cloud", unit: "language", no: 1,
      title: "电子云不是轨道", en: "A CLOUD, NOT AN ORBIT",
      question: "云越亮，电子就越多吗？",
      summary: "……", minutes: 5, tone: "cyan",
      goals: ["……", "……", "……"],
      steps: [
        {
          title: "先看一朵苯的电子云",
          setup: { molecule: "benzene", mode: "total" },
          body: "……", observe: "……", try: "……",
          quiz: { q: "……", options: ["……", "……", "……"], answer: 1, explain: "……" }
        }
      ],
      takeaway: "……"
    }

setup 支持的字段：

| 字段 | 作用 | 取值 |
|---|---|---|
| molecule | 载入预设分子 | MOLECULE_LIST 的 key |
| mode | 显示模式 | total / inductive / resonance |
| creator | 打开创造模式 | true / false |
| creatorLoad | 在创造模式载入苯 | benzene |
| quantum | 打开 Quantum Data | true / false |
| acidExample | 载入 α-H 示例并聚焦酸性面板 | acetone / acetylacetone / malononitrile / nitromethane / acetaldehyde |
| info | 打开图例中某个基团的信息卡 | MOLECULE_DATA.fragments 的 key，如 OMe |
| crystal | 打开晶体实验室并载入模板 | 目前为 NaCl（按模板名匹配） |

字段约定：

- quiz.answer 是 0-based 下标；每题 3 个选项；每题都要有 explain。
- tone 取 cyan / violet / copper / teal，只影响课堂侧栏强调色。
- 每课建议 3 步；最后一步必须有检查点，完成判定依赖它。
- 新分子 / 新基团 / 新晶体模板必须先存在；不要在教学数据里写尚未实现的 key。
- 修改课程数量时同步更新课程中心统计（目前写死 8 / 45 分钟 / 24 个检查点）。

修改后：

    node tools/build.mjs
    node tools/validate-classroom.mjs
    node tools/validate-acid.mjs
    node tools/validate-crystal.mjs

浏览器手工检查：桌面课程中心 → 第 1 课 → 答对/答错 → 下一步 → 完成；手机 390×844 课程中心与课堂抽屉；投影模式；?free=1；?lesson=acid、crystal、quantum 三个特殊课。

## 科学边界

- 前 6 课中的粒子云是**半定量教学模型**（Hammett / Taft / Yukawa–Tsuno σ 驱动），不是量子化学计算；ρ 是相对读数，不是电子计数。
- α-H 酸性是**水相文献锚点的半定量估算**，不处理温度、位阻、溶剂效应；水相与 DMSO 不可换算。详见 docs/ALPHA_H_ACIDITY.md。
- 晶体课的 MACE 结果是**结构弛豫**，不是电子密度；真实密度仍需外部 DFT 导出 Cube / CHGCAR 后经 Quantum Data 导入。
- Quantum Data 的 Cube 在浏览器本地解析，不上传；半定量字段与导入字段不能混用。
- 课程文案中的 σ 常数、pKa、配位数与边界折算必须与 parts/03_core.js、parts/03c_crystal.js、parts/03e_acid.js 及 docs 保持一致；修改模型常数时同步课程数据并在检查点里保留“半定量 / 非量子”的限定。

## 维护检查清单

- [ ] 课程数据通过 tools/validate-classroom.mjs（版本、课数、步骤、setup、检查点）。
- [ ] index.html 已重新构建，且没有新的外部字体 / 图片依赖。
- [ ] 桌面 1600×1000 与手机 390×844 均无横向溢出。
- [ ] 课堂侧栏、底部仪器台、投影模式互不重叠。
- [ ] ?lesson=acid 打开的是紧凑 α-H 面板，不是空白 2D 画布。
- [ ] ?lesson=crystal 点击侧栏按钮载入 NaCl，退出晶体实验室后课堂侧栏恢复。
- [ ] 完成最后一课后 localStorage 进度与课程中心显示一致。
- [ ] README / CHANGELOG / MEMORY 与版本号同步。
