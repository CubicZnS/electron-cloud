/* ================= 电子云课堂 · 课程内容（纯数据，无 DOM / three.js） =================
   教学定位：这是半定量可视化课程，不是量子化学计算。
   - 每课 3 步，步骤里的 setup 由 Classroom UI 执行（载入分子 / 模式 / 面板）。
   - quiz.answer 为 options 的 0-based 下标；24 道检查点用于课堂互动，不进入评分。
   - 文案中的数值与 parts/03_core.js、docs/ALPHA_H_ACIDITY.md 的模型一致；
     修改模型常数时请同步本文件与 docs/CLASSROOM.md。
*/
const CLASSROOM_VERSION = "2.12.1";

const CLASSROOM_UNITS = [
  {
    id: "language", no: "01", title: "电子云的语言", en: "THE LANGUAGE OF CLOUDS",
    subtitle: "先学会读图，再谈电子效应。", tone: "cyan"
  },
  {
    id: "pi", no: "02", title: "π 电子的秩序", en: "ORDER OF π ELECTRONS",
    subtitle: "共轭让电子跨越键与键之间的边界。", tone: "violet"
  },
  {
    id: "structure", no: "03", title: "结构与酸性", en: "STRUCTURE & ACIDITY",
    subtitle: "取代基如何改写一个分子的电子性格。", tone: "copper"
  },
  {
    id: "materials", no: "04", title: "从分子到材料", en: "FROM MOLECULES TO MATERIALS",
    subtitle: "周期、配位，以及真实量子数据的入口。", tone: "teal"
  }
];

const CLASSROOM_LESSONS = [
  {
    id: "cloud", unit: "language", no: 1,
    title: "电子云不是轨道",
    en: "A CLOUD, NOT AN ORBIT",
    question: "云越亮，电子就越多吗？",
    summary: "先把粒子云读对：亮度对应概率密度，而不是电子运动的轨迹。",
    minutes: 5, tone: "cyan",
    goals: ["区分电子云与经典轨道", "用 ρ 读数比较空间位置", "知道色图只改变视觉映射"],
    steps: [
      {
        title: "先看一朵苯的电子云",
        setup: { molecule: "benzene", mode: "total", },
        body: "画面里的每一个粒子都不是一颗电子。粒子按电子密度加权采样，所以<b>越亮的区域，电子出现的概率越高</b>。这是概率云，不是电子绕核运动的轨迹。",
        observe: "先不要动。观察苯环上下两片更密的云，以及环中心相对稀疏的区域。",
        try: "按住拖动旋转，滚轮缩放，从侧面看 π 云的厚度。",
        quiz: {
          q: "粒子云中更亮、更密的区域表示什么？",
          options: ["那里的电子数量一定更多", "电子出现在那里的概率更高", "那里的电子运动得更快"],
          answer: 1,
          explain: "粒子云是概率密度的可视化。亮点多表示采样到该处的概率更高，而不是数出了更多电子。"
        }
      },
      {
        title: "把鼠标停在碳原子上",
        setup: { molecule: "benzene", mode: "total", },
        body: "悬停任意一个碳原子，会显示相对电子密度 ρ。苯环的基准值定义为 1.00；这个读数随显示模式（Total / Inductive / Resonance）实时变化。",
        observe: "依次悬停六个碳。苯的对称性意味着六个碳的 ρ 应该相同——它们都等于 1.00。",
        try: "记住这个基准：后面所有“更富”或“更缺”的判断，都是相对它而言。",
        quiz: {
          q: "如果某个碳显示 ρ = 1.20，最合理的解释是？",
          options: ["它比苯环基准多出 20% 的电子数", "它的相对电子密度高于苯环基准", "它已经失去一个电子"],
          answer: 1,
          explain: "ρ 是半定量模型里的相对密度读数，不是电子计数。它描述趋势，不是精确的量子化学布居数。"
        }
      },
      {
        title: "换一张色图，数据并没有变",
        setup: { molecule: "benzene", mode: "total", colormap: "viridis" },
        body: "顶栏（或本步骤内的快捷按钮）的色图选择器把同一个密度场映射成不同颜色。Plasma、Inferno、Viridis 或 Cyan Glow 只改变视觉编码，不改变粒子位置，也不改变物理量。",
        observe: "依次切换几张色图。密度高的区域始终更亮，只是颜色不同。",
        try: "在课程结束后打开 Quantum Data，导入真实 Cube，仍然使用同一套色图。",
        quiz: {
          q: "切换色图时，哪一项发生了变化？",
          options: ["电子密度的数值", "分子的几何结构", "密度到颜色的映射"],
          answer: 2,
          explain: "色图只是把数值映射为颜色。数据、几何与采样权重都不变。"
        }
      }
    ],
    takeaway: "你已能区分“云”和“轨道”：画面的亮度是概率密度，ρ 读数是相对基准，色图只是视觉编码。"
  },
  {
    id: "induction", unit: "language", no: 2,
    title: "诱导效应：电负性的拉力",
    en: "INDUCTION: THE PULL OF ELECTRONEGATIVITY",
    question: "为什么氟苯的环更“缺电子”？",
    summary: "沿 σ 骨架传递的静电拉扯，不需要 π 电子参与。",
    minutes: 5, tone: "cyan",
    goals: ["理解 σ 诱导的远近衰减", "比较 F 与 CH₃ 的方向", "知道诱导与共轭可以相互竞争"],
    steps: [
      {
        title: "把共轭关掉，只看诱导",
        setup: { molecule: "fluorobenzene", mode: "inductive", },
        body: "Inductive 模式只打开诱导项。氟的 σ<sub>I</sub> = +0.54，是强吸电子基；它沿 C–F 键把电子密度往环外拉。",
        observe: "看 C–F 一侧与环的另一侧。靠近氟的区域明显更暗，远端仍有影响但已经减弱。",
        try: "旋转到侧面，比较环平面的上下方：诱导模式主要改变骨架上的电子分布。",
        quiz: {
          q: "氟苯中，氟对苯环的诱导效应是？",
          options: ["给电子", "吸电子", "没有影响"],
          answer: 1,
          explain: "F 的电负性远高于 C，σ<sub>I</sub> 为正表示吸电子。诱导效应通过 σ 骨架传递，并随距离衰减。"
        }
      },
      {
        title: "换一个弱给电子的甲基",
        setup: { molecule: "toluene", mode: "inductive", },
        body: "甲苯的甲基 σ<sub>I</sub> ≈ −0.01，诱导效应很弱；它主要通过超共轭向环内弱给电子。对比氟苯，方向正好相反。",
        observe: "甲苯的环没有出现氟苯那样一侧明显变暗的“抽空”现象。",
        try: "在两瓶样本之间来回切换：氟苯 → 甲苯 → 氟苯，观察密度重心移动。",
        quiz: {
          q: "在诱导模式下，哪个分子的苯环更富电子？",
          options: ["氟苯", "甲苯", "两者一样"],
          answer: 1,
          explain: "甲基弱给电子，氟强吸电子。这个比较只讨论诱导项，不包含共轭。"
        }
      },
      {
        title: "当诱导与共轭方向相反",
        setup: { molecule: "fluorobenzene", mode: "total", },
        body: "氟还有孤对电子，可以通过 π 共轭向环内给电子（+M）。诱导吸电子、共轭给电子，两个方向相反；氟苯的总效应仍以诱导吸电子为主。",
        observe: "切到 Total：环的净结果没有 Inductive 模式那么极端，但整体仍偏向缺电子。",
        try: "点击环上任意碳，弹出基团选择器；试试把 F 换成 CF₃、NO₂ 或 NH₂，比较方向。",
        quiz: {
          q: "氟苯的净电子效应是？",
          options: ["强给电子", "强吸电子", "给电子与吸电子完全抵消"],
          answer: 1,
          explain: "F 的 −I 强于 +M，净效应吸电子。σ<sub>p</sub> ≈ +0.06 仍为正，说明对位也略缺电子。"
        }
      }
    ],
    takeaway: "诱导效应是 σ 骨架上的静电拉力，方向和强度由电负性差决定；当共轭参与时，要比较两项的净结果。"
  },
  {
    id: "resonance", unit: "pi", no: 3,
    title: "共轭：电子的接力",
    en: "CONJUGATION: THE π RELAY",
    question: "孤对电子如何跑到环的另一侧？",
    summary: "π 体系把取代基的给电子或吸电子能力送到邻位与对位。",
    minutes: 5, tone: "violet",
    goals: ["识别 +M 与 −M 的方向", "理解邻/对位的选择性", "比较诱导与共轭的竞争"],
    steps: [
      {
        title: "苯酚：氧的孤对进入环",
        setup: { molecule: "phenol", mode: "resonance", },
        body: "羟基氧上有一对孤对电子，可以通过 p–π 共轭进入苯环。共振模式单独显示这一项：电子密度被送到<b>邻位和对位</b>。",
        observe: "对比邻位、间位、对位三个区域。邻位与对位的云更密，间位相对较空。",
        try: "点开左下角图例里的 OH 徽章，查看 σ<sub>I</sub> 与 σ<sub>R</sub> 的分解。",
        quiz: {
          q: "苯酚的 −OH 主要通过哪种方式向环内给电子？",
          options: ["σ 诱导", "+M 共轭", "−M 共轭"],
          answer: 1,
          explain: "氧的孤对通过 p–π 共轭给电子，σ<sub>p</sub> = −0.37，邻/对位增密。"
        }
      },
      {
        title: "硝基苯：反向的接力",
        setup: { molecule: "nitrobenzene", mode: "resonance", },
        body: "硝基没有可给出的孤对，而是把环上的 π 电子拉向自己。这是 −M 共轭，同样在邻位与对位留下电子密度的“空洞”。",
        observe: "与苯酚对照：苯酚的环上出现亮斑，硝基苯的环上出现暗斑。",
        try: "在 Resonance 与 Total 之间切换。Total 模式把诱导与共轭叠加，方向一致时效果更强。",
        quiz: {
          q: "硝基苯的 −NO₂ 通过共轭向环内？",
          options: ["给电子", "吸电子", "既不给出也不吸收"],
          answer: 1,
          explain: "−NO₂ 是强 −M 基，σ<sub>p</sub> = +0.78。它与 −I 方向一致，使环明显缺电子。"
        }
      },
      {
        title: "氟的“双重身份”",
        setup: { molecule: "fluorobenzene", mode: "total", },
        body: "氟是理解竞争的好例子：诱导上强吸电子（−I），共轭上弱给电子（+M）。只看一个模式会得到片面的结论，必须看总效应。",
        observe: "先在 Resonance 看邻/对位的弱增密，再回 Total 看净结果。",
        try: "把 F 换成 NH₂，对比“强 +M”如何改写整个环的密度分布。",
        quiz: {
          q: "对氟苯而言，最准确的描述是？",
          options: ["只有吸电子", "只有给电子", "诱导吸电子、共轭给电子，净效应吸电子"],
          answer: 2,
          explain: "F 的 −I 大于 +M，因此总效应仍是吸电子；但环上的邻/对位并非完全均匀。"
        }
      }
    ],
    takeaway: "共轭把取代基的电子效应送到邻/对位；判断净结果时，永远要把诱导与共轭放在一起看。"
  },
  {
    id: "aromatic", unit: "pi", no: 4,
    title: "芳香性：4n + 2 的判据",
    en: "AROMATICITY: THE 4n + 2 RULE",
    question: "为什么苯特别稳定？",
    summary: "用创造模式画出环，观察 Hückel 规则如何自动识别芳香性。",
    minutes: 5, tone: "violet",
    goals: ["理解 4n+2 的 π 电子计数", "区分芳香环与饱和环", "知道工具自动芳香化的边界"],
    steps: [
      {
        title: "画一个交替单双的六元环",
        setup: { molecule: "benzene", mode: "total", creator: true, creatorLoad: "benzene" },
        body: "创造模式把交替单双键的六元环识别为芳香环，并按 Hückel 规则芳香化。苯有 6 个 π 电子：4n + 2 中取 n = 1。",
        observe: "左侧画布显示六元环，应用后会识别为 Benzene。3D 视图中的六个 C–C 键长趋于一致。",
        try: "在画布上继续加碳或改变键级，观察识别结果如何变化。",
        quiz: {
          q: "苯的 π 电子数是多少？",
          options: ["4", "6", "8"],
          answer: 1,
          explain: "六个碳各提供一个 p 电子，共 6 个 π 电子；4n + 2 中 n = 1。"
        }
      },
      {
        title: "饱和环为什么不芳香",
        setup: { molecule: "benzene", mode: "total", creator: true },
        body: "环己烷全部是单键，没有连续的 p 轨道，也没有离域 π 体系。工具不会把全单键的环自动芳香化，它保持 sp³ 碳架。",
        observe: "创造模式只画碳架；芳香化判据是“交替单双 + 4n+2”，不是“看起来像六元环”。",
        try: "试着画一个全单键的六元环，再把它改成交替单双，比较识别结果。",
        quiz: {
          q: "环己烷是否满足芳香性判据？",
          options: ["满足，因为是六元环", "不满足，因为没有离域 π 体系", "只有在加热时满足"],
          answer: 1,
          explain: "六元环只是形状。芳香性需要平面、环状、连续共轭，并且 π 电子数满足 4n+2。"
        }
      },
      {
        title: "把规则推广到更大的环",
        setup: { molecule: "benzene", mode: "total", creator: true },
        body: "4n+2 不只属于苯。n = 0 是 2 个 π 电子，n = 2 是 10 个 π 电子。萘有 10 个 π 电子，因此也芳香。",
        observe: "记住计数方式：数参与共轭的 p 电子，而不是数碳原子或双键个数。",
        try: "在创造模式里搭一个共轭片段，看看工具能否识别；不能识别时，它不会假装芳香。",
        quiz: {
          q: "下列哪一组 π 电子数满足 4n + 2？",
          options: ["4 和 8", "6 和 10", "5 和 7"],
          answer: 1,
          explain: "6 = 4×1+2，10 = 4×2+2。4 和 8 属于 4n，是反芳香/非芳香体系常见的计数。"
        }
      }
    ],
    takeaway: "芳香性不是“六元环”的同义词；只有连续共轭且 π 电子数为 4n+2 的环状体系才满足 Hückel 判据。"
  },
  {
    id: "substituents", unit: "structure", no: 5,
    title: "给电子还是吸电子？",
    en: "ELECTRON-DONATING OR WITHDRAWING?",
    question: "一个取代基如何改写整个环？",
    summary: "用 σ 常数把诱导与共轭拆开，读懂取代基的“电子性格”。",
    minutes: 6, tone: "copper",
    goals: ["读图例中的 σ<sub>I</sub>/σ<sub>R</sub> 分解", "比较 OMe、NH₂、NO₂ 的方向", "知道 σ 常数是经验参数"],
    steps: [
      {
        title: "从苯甲醚开始",
        setup: { molecule: "anisole", mode: "total", },
        body: "甲氧基的 σ<sub>p</sub> = −0.27：对位给电子。氧的孤对通过共轭进入环，同时氧的电负性又带来诱导吸电子。总效应由两者共同决定。",
        observe: "看环上邻/对位与间位的差异。Total 模式把两项叠加，读数是净结果。",
        try: "切换 Resonance，单独看共轭给电子把密度送到哪里。",
        quiz: {
          q: "OMe 的 σ<sub>p</sub> = −0.27 说明它对位主要？",
          options: ["给电子", "吸电子", "没有共轭作用"],
          answer: 0,
          explain: "σ<sub>p</sub> 为负表示对位电子密度增加。OMe 的 +M 共轭强于其 −I 诱导。"
        }
      },
      {
        title: "把基团拆成两项看",
        setup: { molecule: "anisole", mode: "total", info: "OMe" },
        body: "点开图例里的 OMe 徽章。σ<sub>I</sub> = +0.30 表示诱导吸电子；σ<sub>p</sub> − σ<sub>m</sub> = −0.39 表示共轭给电子。符号相反并不矛盾，它们描述的是不同的传递机制。",
        observe: "信息卡里同时列出 Inductive、Resonance 与 Overall。先看方向，再看大小。",
        try: "再点开 NO₂：σ<sub>I</sub> 与 σ<sub>R</sub> 同为正，两项都吸电子，效果叠加。",
        quiz: {
          q: "OMe 的 σ<sub>I</sub> = +0.30 表示？",
          options: ["诱导给电子", "诱导吸电子", "共轭给电子"],
          answer: 1,
          explain: "σ<sub>I</sub> 为正表示诱导吸电子。氧的电负性把 σ 电子拉向自己，但它同时又能通过 π 共轭给出电子。"
        }
      },
      {
        title: "把最强的给体与最强的受体放在一起",
        setup: { molecule: "aniline", mode: "total", },
        body: "NH₂ 是最强的 +M 基之一（σ<sub>p</sub> = −0.66），NO₂ 是强 −M/−I 基（σ<sub>p</sub> = +0.78）。在推-拉体系里，两者会进一步增强共轭。",
        observe: "在苯胺与硝基苯之间切换，比较环内亮暗分布的方向。",
        try: "点击环上碳，尝试把 NH₂ 换成 NO₂，观察整个环的密度翻转。",
        quiz: {
          q: "下列取代基中，+M 给电子能力最强的是？",
          options: ["NH₂", "OH", "OMe"],
          answer: 0,
          explain: "σ<sub>p</sub>：NH₂ −0.66，OH −0.37，OMe −0.27。氮的给电子共轭最强。"
        }
      }
    ],
    takeaway: "取代基的电子性格由诱导与共轭共同决定；σ 常数是经验参数，用来比较趋势，不是量子化学计算值。"
  },
  {
    id: "acid", unit: "structure", no: 6,
    title: "α-H 酸性：共轭碱的稳定",
    en: "α-H ACIDITY: STABILIZING THE CONJUGATE BASE",
    question: "为什么乙酰丙酮比丙酮酸得多？",
    summary: "用半定量 pKa 锚点，把“酸性”与共轭碱的离域稳定联系起来。",
    minutes: 6, tone: "copper",
    goals: ["识别 α-H 位点", "理解共轭碱稳定与 pKa 的关系", "知道这是半定量估算而非量子计算"],
    steps: [
      {
        title: "找到丙酮的 α-H",
        setup: { molecule: "benzene", mode: "total", creator: true, acidExample: "acetone" },
        body: "α-H 是与羰基相邻的 sp³ C–H。丙酮的水相 pKa ≈ 19.3；去质子后，负电荷可以被羰基的 π* 轨道离域稳定。",
        observe: "打开 α-H 面板后，α-H 球被高亮。悬停高亮的 H，可看到 pKa、位点类型与溶剂说明。",
        try: "切换 ① 高亮 / ② 共轭箭头 / ③ 去质子示意，观察三种表达。",
        quiz: {
          q: "丙酮 α-H 的水相 pKa 约为？",
          options: ["9.0", "19.3", "41"],
          answer: 1,
          explain: "丙酮约 19.3；9.0 是乙酰丙酮，41 是甲苯的苄位 C–H。数值是文献锚点的半定量估算。"
        }
      },
      {
        title: "两个羰基的接力",
        setup: { molecule: "benzene", mode: "total", creator: true, acidExample: "acetylacetone" },
        body: "乙酰丙酮有两个羰基，共轭碱的负电荷可以同时离域到两侧，稳定性显著提高，pKa 降到 ≈ 9.0。酸的强弱，本质上是共轭碱的稳定程度。",
        observe: "对比丙酮与乙酰丙酮的位点列表：pKa 数值与酸性色阶的位置明显不同。",
        try: "点一下乙酰丙酮的 α-H，再用 ② 共轭箭头看两侧羰基如何分担负电荷。",
        quiz: {
          q: "乙酰丙酮酸性更强的主要原因是？",
          options: ["分子更大", "共轭碱可被两个羰基离域稳定", "甲基更多"],
          answer: 1,
          explain: "两个羰基共同稳定烯醇负离子，降低去质子化的能量代价，因此 pKa 更小。"
        }
      },
      {
        title: "去质子示意不是新分子",
        setup: { molecule: "benzene", mode: "total", creator: true, acidExample: "acetone" },
        body: "③ 去质子示意会隐藏真实的 H，画出一个外移的 H⁺ 与 α-C 的 δ⁻ 光晕。它只是讲解图，不改变分子拓扑，也不改变粒子密度场。",
        observe: "切换到 ③ 档，注意 α-C 周围的 δ⁻ 标记与离去的 H⁺。退出该档后结构恢复。",
        try: "尝试把 α-H 换成更强的吸电子基（如 CN、NO₂），观察半定量 pKa 的变化方向。",
        quiz: {
          q: "去质子示意模式会修改当前分子的真实拓扑吗？",
          options: ["会，生成去质子化产物", "不会，只是显示示意", "会，并重新计算电子密度"],
          answer: 1,
          explain: "它只改变显示，不改原子列表、键或粒子场。pKa 是模型估算，不是从电子云反推的量子结果。"
        }
      }
    ],
    takeaway: "酸性的统一语言是共轭碱的稳定性：离域越充分，pKa 越小。这里的数值是水相文献锚点的半定量比较，不跨溶剂换算。"
  },
  {
    id: "crystal", unit: "materials", no: 7,
    title: "晶体：周期与配位",
    en: "CRYSTALS: PERIODICITY & COORDINATION",
    question: "为什么晶胞显示 27 个球，却只算 8 个原子？",
    summary: "走进 Crystal Lab：周期镜像、边界折算与真实结构弛豫。",
    minutes: 6, tone: "teal",
    goals: ["建立晶胞与周期镜像的概念", "理解边界原子折算", "分清结构弛豫与电子密度计算"],
    steps: [
      {
        title: "载入岩盐 NaCl",
        setup: { molecule: "benzene", mode: "total", crystal: "NaCl" },
        body: "晶体实验室用周期晶格描述固体。NaCl 的岩盐结构中，每个 Na⁺ 周围有 6 个 Cl⁻，每个 Cl⁻ 周围也有 6 个 Na⁺，配位数都是 6。",
        observe: "点下方「打开晶体实验室」按钮；左侧会自动载入 NaCl 的 1×1×1 晶胞。旋转模型看八面体配位，看完点右上角 ✕ 返回课堂。",
        try: "点击任意球，右侧会显示它的独立位点与近邻信息。",
        quiz: {
          q: "NaCl 岩盐结构中 Na⁺ 的配位数是？",
          options: ["4", "6", "8"],
          answer: 1,
          explain: "岩盐是面心立方双原子结构，阳离子与阴离子均为 6 配位（八面体）。"
        }
      },
      {
        title: "边界球为什么只算一部分",
        setup: { molecule: "benzene", mode: "total", crystal: "NaCl" },
        body: "以单套 FCC 子晶格为例：1×1×1 显示 14 个球 = 8 个角 × 1/8 + 6 个面 × 1/2 = 4 个独立原子。NaCl 由 Na⁺ 与 Cl⁻ 两套 FCC 子晶格组成，所以界面显示 27 个球，折算为 8 个原子。显示的是几何图像，计算与导出只数独立原子。",
        observe: "点下方按钮重新打开晶体实验室，看右侧的成分与原子数读数：NaCl 的 1×1×1 显示 27 个球，独立原子数为 8。切换超胞尺寸，观察显示球数与独立原子数的关系。",
        try: "点击一个角上的球，注意它与相邻晶胞共享；替换它会同时改变所有镜像。",
        quiz: {
          q: "对单套 FCC 子晶格，14 个显示球折算为多少个独立原子？",
          options: ["4", "8", "14"],
          answer: 0,
          explain: "8 个角各占 1/8，6 个面各占 1/2，总计 4。NaCl 有两套子晶格，因此独立原子数为 8。"
        }
      },
      {
        title: "能弛豫结构，但不生成电子云",
        setup: { molecule: "benzene", mode: "total", crystal: "NaCl" },
        body: "Crystal Lab 可选本地 MACE-MPA-0 引擎做结构弛豫，比较能量、力与位移；它<b>不计算电子密度</b>。真实电子密度需要在外部 DFT 软件中算完后，经 Quantum Data 导入 Cube 或 CHGCAR。",
        observe: "点下方按钮打开晶体实验室；右侧结果栏比较的是结构量，电子密度的入口始终是 Quantum Data。看完点右上角 ✕ 返回课堂。",
        try: "在本机运行引擎后，试试 02 位点与掺杂，或导出 POSCAR 做外部 DFT。",
        quiz: {
          q: "晶体实验室会直接计算并输出电子密度吗？",
          options: ["会，由 MACE 生成", "不会，只做结构建模与弛豫", "只有金属会"],
          answer: 1,
          explain: "MACE 是机器学习势，输出结构能量与力，不输出电子波函数或密度。真实密度仍需 DFT 等外部计算。"
        }
      }
    ],
    takeaway: "晶体图像要把“显示镜像”和“独立原子”分开；结构弛豫与电子密度计算是两条不同的证据链。"
  },
  {
    id: "quantum", unit: "materials", no: 8,
    title: "真实数据：从模型到 DFT",
    en: "REAL DATA: FROM MODEL TO DFT",
    question: "什么时候该相信粒子云，什么时候该导入 Cube？",
    summary: "认识 Quantum Data：本地解析真实标量场，并诚实标注数据来源。",
    minutes: 6, tone: "teal",
    goals: ["知道 Cube/CHGCAR 的导入边界", "区分电子密度与分子轨道", "明确半定量与量子数据的差别"],
    steps: [
      {
        title: "Cube 文件在本地解析",
        setup: { molecule: "benzene", mode: "total", quantum: true },
        body: "Quantum Data 接受 Gaussian cubegen、Multiwfn、VASP 等导出的 Cube/CHGCAR。文件只在浏览器内存中解析，不上传；上限 64 MB、400 万体素。",
        observe: "打开面板，拖入一个 .cube 文件。状态会依次显示读取、校验、应用；成功后图例明确标注 Imported electron density。",
        try: "没有文件也可以先按“导入”按钮查看格式说明，不会发起上传。",
        quiz: {
          q: "导入的 Cube 文件会被上传到服务器吗？",
          options: ["会，用于云计算", "不会，只在本地浏览器解析", "只有超过 64 MB 才上传"],
          answer: 1,
          explain: "解析完全在本地内存中进行。网络仅用于加载页面依赖；没有上传接口。"
        }
      },
      {
        title: "密度场与轨道不是一回事",
        setup: { molecule: "benzene", mode: "total", quantum: true },
        body: "电子密度是非负标量场；分子轨道有正负相位。带符号的字段会用双色显示，并在 ψ = 0 处留下节点面。HOMO/LUMO 标签由用户指定，工具不会假装自动识别。",
        observe: "如果导入的是轨道 Cube，图例会切换为相位色标；密度 Cube 则保持单色密度色图。",
        try: "找一份 HOMO/LUMO Cube，对比节点面与密度云的区别。",
        quiz: {
          q: "分子轨道的正负相位在工具中如何显示？",
          options: ["同一套单色密度色图", "双色相位色图", "灰球"],
          answer: 1,
          explain: "带符号的场使用双色 LUT，正相位暖色、负相位冷色，节点面处没有粒子。"
        }
      },
      {
        title: "给结论标注证据等级",
        setup: { molecule: "benzene", mode: "total", quantum: true },
        body: "半定量模式的粒子云由 Hammett/Taft σ 参数驱动，用来讲趋势；真实 Cube 来自量子化学计算，用来核对具体体系。两者不能混为一谈，也不能把半定量云当成 DFT 结果。",
        observe: "看导入模式：Total/Inductive/Resonance 与官能团替换会被禁用并说明原因，避免把两套数据源混用。",
        try: "用真实 Cube 验证一个你熟悉的分子，再把结论写进报告，注明数据来源。",
        quiz: {
          q: "半定量模式的粒子云是量子化学计算的结果吗？",
          options: ["是，使用了密度泛函", "不是，是由经验 σ 参数驱动的教学模型", "是，但只对苯环有效"],
          answer: 1,
          explain: "它是半定量教学演示：Hammett/Taft σ 参数决定密度因子。只有导入的 Cube/CHGCAR 才来自外部量子计算。"
        }
      }
    ],
    takeaway: "把模型与证据分开：半定量云讲趋势，Cube/CHGCAR 讲具体体系，界面上的来源标签必须保留。"
  }
];
