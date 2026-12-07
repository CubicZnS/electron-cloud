本项目采用语义化版本（SemVer）：主版本号 = 功能里程碑，次版本号 = 兼容性新功能，补丁号 = 修复。

## [v2.12.3] — 2026-12-07 · UI：主色切换为 Cyan Glow

### 变更

- 全局强调色由紫色 `#aa88ff` 切换为 **Cyan Glow `#7fe7ff`**：顶栏活动态、画质、课程按钮、底部仪器台、分子芯片、标签活动态、课堂侧栏、Crystal Lab、创造模式与 Quantum Data 全部同步为青色系。
- 品牌轨道图标、课程中心选中标签、LIVE 指示、说明列标题、退出按钮、进度条与主操作均使用 Cyan Glow；黑色文字用于青色实心控件以保证对比度。
- 默认电子密度色图由 `axon` 单色/薰衣草改为 **`ice`（Cyan Glow）**；`axon` 仍保留为可选色图，Plasma / Inferno / Viridis / Cool-Warm 不变。
- 课堂侧栏的每课强调色（toneMap）统一为 Cyan Glow，不再按单元返回紫/铜/青。
- 布局、课程结构、Crystal Lab 数据面板与所有计算/数据逻辑不变。

### 验证

- 桌面 1600×1000：课程中心、自由实验台、课堂侧栏、Crystal Lab、Quantum Data 均为青色主色；默认云图为 Cyan Glow。
- 移动端 390×844：课程中心与课堂抽屉主色同步，退出按钮保持可点。
- `node tools/build.mjs` SYNTAX_OK；classroom 7/7、acid 26/26、sigma 15/15、cube 80/80、crystal 22/22、engine-UI 23/23。
- **未验证**：真实高 DPI/触摸观感；本版只改视觉令牌与默认色图，不改模型或数据结构。

## [v2.12.2] — 2026-12-07 · UI：移除课程中心右侧说明列的大黑框；新增退出课堂模式按钮

### 变更

- 删除 `#classroom .ch-about::before` 的深色径向遮罩，右侧 `[info] / [aims] / [exploring] / [connect]` 说明列不再覆盖半屏黑框；粒子云与说明文字重新配平：桌面云团回到视口 50% 中心并按可用列宽取景，1600 宽度下说明文字落在云团右侧暗区。
- 课程中心右上角新增「退出课堂」按钮（图标 + 中文标签），课堂顶栏新增同功能的快捷退出按钮；两者都进入自由探索，保留当前分子、最后步骤与课程进度，并关闭课堂工具面板。
- 移动端：退出按钮收为 40px 图标；课程中心仍保留底部说明列渐变，课堂抽屉保持方形。
- `Classroom.toFree` 现在同时处理课程中心与课堂侧栏两种退出路径；不改变 Crystal Lab / Cube 的独立取景。
- 小屏（≤1180）隐藏舞台装饰标签，避免与说明列/云团边缘发生文字碰撞。

### 验证

- 课程中心（1600×1000、1024×768、390×844）：右侧黑框消失，退出按钮可点击并回到自由探索；移动端图标与计数器不重叠。
- 课堂（?lesson=cloud）：顶栏退出按钮可见，点击后 `lesson-mode` 移除、侧栏隐藏、顶栏/底部仪器台恢复。
- `node tools/build.mjs` SYNTAX_OK；classroom 7/7、acid 26/26、sigma 15/15、cube 80/80、crystal 22/22、engine-UI 23/23。
- **未验证**：真实触摸手感、高 DPI；本次不改分子/Cube/晶体计算。

## [v2.12.1] — 2026-12-07 · 修复：分子旋转中心对齐质心；α-H 呼吸高亮居中

### 修复

- **分子旋转中心**：OrbitControls 之前固定绕世界原点旋转，取代基/官能团会改变分子质心，导致转动中心偏离分子重心。新增原子量表和 `moleculeCenterOfMass()`；在 `applyMol()` 中把控件目标设为当前分子的质心，并同步平移相机相同的量，保持用户当前视角的相对构图不变。`resetStageView()` 也以质心为相机/目标的基准。Cube 导入和 Crystal Lab 继续使用各自的居中取景，不混用。
- **α-H 呼吸高亮**：α-H 光晕 Sprite 之前沿 C–H 方向外移 0.34 Å，视觉上偏离 H 球中心；现在直接居中在 H 原子坐标，并关闭该高亮 Sprite 的深度测试，使呼吸脉冲始终围绕 H 球中心而不是一侧。
- 诊断接口：`__APP.getMoleculeCenter()` / `__APP.getFocus()` / `__APP.getAcidHalos()`，便于回归核对质心与高亮位置；不参与产品逻辑。

### 验证

- 硝基苯：`getMoleculeCenter()` 与按原子量重算的质心一致（约 x = −1.0302, y = 0.5948, z ≈ 0），控件目标同值；切回苯后目标回到原点。C–H 高亮位置与 6 个 α-H 原子坐标逐项相等。
- `node tools/build.mjs`：SYNTAX_OK；`validate-classroom` 7/7、`validate-acid` 26/26、`validate-sigma` 15/15、`validate-cube` 80/80、`validate-crystal` 22/22、`validate-engine-ui` 23/23。
- 无头 Chrome（1600×1000）：自由实验台切换硝基苯后质心取景、α-H 高亮呼吸、课堂/课程中心/AXON 主题无新增异常。
- **未验证**：真实触摸拖拽下的旋转手感、高 DPI；Cube/晶体取景仍按各自数据源单独验证。

## [v2.12.0] — 2026-12-07 · UI：AXON 全局设计系统（课程中心 / 课堂 / 自由实验台 / Crystal Lab）

### 设计系统

- 全项目切换到同一套 **AXON** 视觉语言：纯黑背景、系统等宽字体、全大写英文标签、1px 细线、方形控件、`#aa88ff` 强调色；不再区分“课程中心的纸面”和“晶体实验室的深青玻璃”。
- 覆盖范围：课程中心、课堂讲义侧栏、自由实验台顶栏/底部仪器台、分子芯片、图例、创造模式、α-H 面板、Quantum Data、信息卡、弹层、Toast、密度标签、启动/错误页，以及 **Crystal Lab 全部面板、按钮、表格、输入框和结果工作台**。
- Crystal Lab 移除独立的青色/玻璃皮肤；3D 视口背景改为纯黑，标题/步骤/按钮统一为等宽细线风格；元素球仍保留 CPK 数据配色。
- 课程中心重构为 AXON 版式：左侧 320px 可滚动课程卡片列（默认显示 8 张，CSS 生成公式缩略图），10 个筛选标签，右上角下一课圆形计数；右侧 380px 说明列（`[info] / [aims] / [exploring] / [connect]`）覆盖在电子云上；桌面粒子云居中偏右。
- 课程卡片支持标签过滤、恢复进度、打开指定课；`[connect]` 提供 START / FREE LAB / CRYSTAL LAB / RESET PROGRESS；手机隐藏卡片与标签，说明列落在底部，并增加 `JUMP TO LESSON` 选择器。
- 课堂侧栏、顶栏和底部仪器台统一为同一套黑色等宽令牌；移动端课堂抽屉取消圆角与拖拽把手，改为方形终端面板。
- 默认电子密度色图改为 **AXON（单色 → 薰衣草）**，保留 Plasma / Inferno / Viridis / Cool-Warm / Cyan Glow 科学色图；课堂第 1 课增加课内色图快捷按钮，手机也能完成色图步骤。
- 未新增前端依赖、字体、图片或外部媒体；未嵌入 AXON 示例视频、AXON 品牌文案或站点内容，电子云课堂的化学教学内容与功能保持不变。

### 验证

- `node tools/build.mjs`：SYNTAX_OK；`node tools/validate-classroom.mjs` 7/7；`validate-acid` 26/26；`validate-sigma` 15/15；`validate-cube` 80/80；`validate-crystal` 22/22；`validate-engine-ui` 23/23。
- 无头 Chrome（1600×1000、1024×768、390×844）：课程中心卡片/标签过滤、START、自由实验台、Crystal Lab 跳转、课堂步骤、移动端抽屉、AXON 色图、Crystal Lab NaCl 显示与黑底视口均检查通过；无新增未捕获异常。
- **未验证 / 未实现**：AXON brief 中的 4 段视频、视频卡、流体模拟与 AXON 原文案没有嵌入（本项目保留化学内容）；真实触摸/高 DPI、本地引擎在线流程、真实 Cube 导入仍需实机验证。

## [v2.11.0] — 2026-12-07 · 新增：电子云课堂（课程中心 / 8 节引导课 / 整体 UI 重构）与 α-H 酸性可视化

### 电子云课堂（教学外壳）

- 新增默认**课程中心**：4 个单元、8 节课、24 个步骤、24 个检查点；左侧为纸面讲义与课程目录，右侧实时电子云作为“标本窗”。开始课程后自动切换分子、Total / Inductive / Resonance、创造模式、α-H 面板、晶体实验室与 Quantum Data，让每个结论都有对应观察。
- 新增**引导式课堂侧栏**：本课目标、观察提示、试一试提示、检查点即时反馈、步骤进度、完成页与下一课入口。最后一个检查点答对后才记录完成；完成记录与答案保存在本机。
- 新增**学习进度**：localStorage 键 `ec_classroom_v2`，保存 completed / answers / visited / lastLesson / lastStep / projector；课程中心显示“已完成 n / 8”，并提供重置进度。
- 新增**投影模式**：课堂侧栏加宽至 430px、字号放大、底部仪器台让位；偏好在本机记住。
- 整体 UI 重构：全宽仪器顶栏（中文显示模式 / 画质 / 色图 / 课程入口）、底部仪器台（图例 + 分子样本 + 三个工具）、课程中心纸面视觉、统一焦点与滚动条；不改动 three.js 计算、分子、Cube 与晶体渲染管线。
- 响应式课堂：≤900px 时顶栏压缩为 56px，课堂侧栏变为 54dvh 的可滚动底部抽屉，3D 相机自动放大并上移，使分子位于顶栏与抽屉之间；桌面和手机均无横向溢出。
- 新增深链接 `?lesson=cloud|induction|resonance|aromatic|substituents|acid|crystal|quantum` 与 `?free=1`；原有 `?acid=` 保留。默认打开课程中心。
- 新增课程数据 `parts/02b_classroom_lessons.js`（纯数据，无 DOM / three.js）与课堂外壳 `parts/06d_classroom_ui.js`（运行时注入 DOM / CSS）；无新增前端依赖、字体或图片。
- 新增 `tools/validate-classroom.mjs` 与 `docs/CLASSROOM.md`（课程地图、数据格式、科学边界与维护清单）。
- 特殊课堂：晶体课通过侧栏「打开晶体实验室」按钮载入 NaCl 岩盐模板（先阅读步骤，再全屏观察）；α-H 课打开紧凑酸性面板（隐藏该示例下空白的 2D 碳架画布）；Quantum 课打开导入面板。导入/计算状态仍是真实状态，不伪造引擎在线或 Cube 结果。

### α-H 酸性半定量可视化（创造模式 · 三档可切换）

- 创造模式内嵌「α-H 酸性」分析：识别与 C=O / C≡N / NO₂ / 芳环相邻的 sp³ C–H，按文献水相 pKa 锚点做半定量估算（丙酮 19.3、乙醛 16.7、乙酸乙酯 24、乙腈 25、硝基甲烷 10.2、乙酰丙酮 9.0、甲苯 41…），输出酸性等级与参考区间。
- 三档可切换视觉：① 高亮（H 球 instanceColor 着色 + additive 光晕 + 呼吸脉冲，悬停显示 pKa / 基型 / 等级 / 溶剂）；② 共轭稳定化箭头（α-C → 羰基 O / 腈 N / 硝基 O）；③ 去质子化示意（真实 H 暂时隐藏、幽灵 H⁺ 外移淡出、α-C δ⁻ 光晕；不改分子拓扑、不改粒子密度场）。
- 创造模式面板新增 α-H 区：位点列表（按酸性排序、点击选中）、酸性色阶、模型/溶剂说明、「包含苄位 C–H」开关、一键示例（丙酮 / 乙酰丙酮 / 丙二腈 / 硝基甲烷 / 乙醛）；可悬停 3D 中高亮 H 查看 pKa。导入模式（Quantum Data）自动关闭 α-H 分析并说明原因。
- 新增演示深链接：`?acid=1` 打开创造模式并启用 α-H 面板；`?acid=acetone` 同时载入示例（也支持 acetylacetone / malononitrile / nitromethane / acetaldehyde）。
- 新增羰基官能团 COCH₃（酮）/ COOMe（酯）/ CONH₂（酰胺）：PubChem 3D SDF 提取碎片（attach 1.454 Å、C=O 1.238–1.244 Å），GROUP_KEYS 11→14；可在创造/替换模式直接搭出酮/酯/酰胺 α-H。不新增预设分子。
- 新增 `tools/merge-acid-fragments.mjs`（可幂等重跑，网络/几何失败自动回退理想几何）与 `tools/validate-acid.mjs`（vm 直接执行 parts/03e_acid.js，26 组断言）。

### 模型与科学边界

- 课堂层只重排已有能力，不改变半定量模型、Crystal Lab 与 Quantum Data 的数据来源；课程中的粒子云仍是 σ 参数驱动的教学模型，ρ 是相对读数，不是电子计数。
- 晶体课按钮载入 NaCl 仅是模板演示；MACE 弛豫输出结构量，不生成电子密度。真实密度仍需外部 DFT 导出 Cube / CHGCAR 后经 Quantum Data 导入。
- α-H：水相参考标度（~25 °C），锚点与校正逐条来自 [docs/ALPHA_H_ACIDITY.md](docs/ALPHA_H_ACIDITY.md) 表 A/B；水相与 DMSO pKa 不可换算，UI 明示；水相缺失数据不硬改数值，只加宽区间并标「估算」。明确非量子 pKa 计算，不把粒子电子密度映射为 pKa；不处理温度/位阻/溶剂效应、芳环取代基 Hammett 影响、烯/炔共轭。

### 文件

- 新增：`parts/02b_classroom_lessons.js`、`parts/06d_classroom_ui.js`、`docs/CLASSROOM.md`、`tools/validate-classroom.mjs`、`parts/03e_acid.js`、`tools/validate-acid.mjs`、`tools/merge-acid-fragments.mjs`、`docs/ALPHA_H_ACIDITY.md`
- 修改：`parts/01_head.html`、`parts/02_data.js`、`parts/03_core.js`、`parts/05_render.js`、`parts/06_ui.js`、`parts/06b_cube_ui.js`、`parts/07_main.js`、`tools/build.mjs`、`tools/gen-molecules.mjs`、`tools/validate-engine-ui.mjs`、`index.html`、README / CHANGELOG / MEMORY / AGENTS
- 构建顺序加入 02b 与 06d；single-file 产物仍由 tools/build.mjs 生成。

### 验证

- `node tools/build.mjs`：SYNTAX_OK；`node tools/validate-classroom.mjs`：课程数据全量通过（版本、8 课 / 24 步 / 24 检查点、setup 字段与分子 key、特殊课堂覆盖、README/CHANGELOG 一致性）。
- `node tools/validate-acid.mjs` 26/26；`validate-sigma` 15/15；`validate-cube` 80/80；`validate-crystal` 22/22；`validate-engine-ui` 23/23（以实际运行结果为准）。
- 无头 Chrome（1600×1000，真实 three.js CDN）：课程中心 8 行完整、开始第 1 课、检查点答对/答错与下一步、完成页、课程中心进度、投影模式、自由探索；?lesson=acid 紧凑 α-H 面板；?lesson=crystal 点击侧栏按钮载入 NaCl；?lesson=quantum 打开导入面板；?free=1；课程相机偏移下的碳原子悬停 ρ 读数仍可命中。
- 无头 Chrome（390×844）：课程中心无横向溢出；课堂为上方 3D + 下方 54dvh 抽屉；自由探索完整显示苯环；控制台无未捕获异常。
- **未验证**：真实触摸设备上的拖拽/滚动与高 DPI 观感；本地引擎在线时的晶体课完整流程；真实 Cube 导入时的课堂禁用提示；Windows 真机浏览器。相关说明保持诚实，不以无头截图替代实机验证。

## [v2.10.0] — 2026-09-14 · 新增：Windows 兼容（.bat 入口 + 跨平台共享启动器）

- 新增 `tools/start_crystal_lab.py`（只用标准库的跨平台启动器：建 venv、装固定依赖、起停 8080 预览与 8765 引擎、等 `/v1/health` 就绪、按需开浏览器，含 status / stop）与 `tools/start-crystal-lab.bat`（Windows 双击入口：纯 ASCII 批处理，因为 cmd 按 OEM 代码页读取 .bat；先用 `py -3.12/3.11/3.10` 找解释器，都没有时用 `winget install -e --id Python.Python.3.12`，再调用共享启动器）。macOS/Linux 仍用 `tools/启动晶体实验室.command`。
- 运行时目录：Windows 为 `%LOCALAPPDATA%\electron-cloud-crystal`，macOS/Linux 仍为 `~/.cache/electron-cloud-crystal`，两者都可用 `ELECTRON_CLOUD_CRYSTAL_HOME` 覆盖；日志与 PID 仍写在仓库外。
- 面板「一键部署引擎…」向导改为双平台：同时提供 macOS/Linux 脚本与 Windows `.bat` 的下载链接，并按当前系统给出对应命令与说明（Windows 提示 Python 3.10–3.12 与 winget 兜底），file:// 页面下两个链接都隐藏。
- 新增 `.gitattributes`：`.bat` / `.cmd` 固定 CRLF，`.command` / `.sh` 固定 LF，避免 Windows 检出把 bash 脚本变成 CRLF 而无法运行。
- `crystal-engine/README.md` 补 Windows 手动步骤（PowerShell + `py -3.12`、venv 在 `%LOCALAPPDATA%`、可执行文件为 `Scripts\python.exe`），并说明一键脚本与手动步骤等价。
- 验证：本机 macOS 实测共享启动器的 `status`、幂等启动（引擎与预览已在运行时不重复启动）、隔离运行时下的 `stop`（只结束自己记录的进程，未误杀真实引擎、8080 预览与无关进程）；validate-engine-ui 扩到 23/23（新增 Windows 命令与文案分支、双下载链接、.bat 的 ASCII+CRLF、.command 的 LF、启动器 Windows 能力断言）。**未验证**：没有 Windows 机器，`.bat`、winget 兜底、PowerShell 手动步骤、以及 Windows 下首次 `pip install`（PyTorch / e3nn 等轮子可用性）与 MACE 权重下载均未在真机执行；`crystal-engine/server.py` 已确认不含 POSIX 专用调用（signal/fcntl/pwd/os.fork 等）。

## [v2.9.0] — 2026-09-14 · 新增：引擎一键部署向导（面板按钮 / 启动脚本）、批量替换弛豫 UX 重构与方形视口布局
- 新增本地引擎部署向导：Crystal Lab「结构弛豫」栏加入「一键部署引擎…」按钮，展开后给出三步说明、可下载的启动脚本和可一键复制的启动命令；引擎已连接时按钮变为「引擎已连接 · 部署与排查」。
- 引擎连接失败提示改为可执行的诊断，区分三种情况：① 端口无响应（未启动，明示浏览器不能自行启动本机进程）；② 端口有响应但请求被拒（用 `no-cors` 探测确认服务在运行，提示引擎只接受 http://127.0.0.1:8080 / http://localhost:8080，并给出 --allow-origin 与 file:// 打开时的具体做法）；③ 地址不合法。顶部引擎徽章增加「来源被拒」态，部署向导在来源被拒时自动展开。
- 健康检查改为自适应重试：就绪时 12 s、未就绪时 6 s；引擎启动后页面自动恢复，无需手动点「重新连接」。
- 新增 `tools/启动晶体实验室.command`（macOS 可双击，Linux 用 bash 执行）：在仓库外准备 Python 环境、安装固定版本依赖、启动 8080 静态预览与 8765 引擎、等待模型就绪后打开浏览器；支持 `status` / `stop` / `--no-open` / `--no-hold`，只结束自己记录的进程，日志与 PID 放在 `$HOME/.cache/electron-cloud-crystal/run`，不写入仓库。
- 新增 `tools/validate-engine-ui.mjs`：无需浏览器与网络，交叉核对全部 92 个字面量 DOM id 是否存在于组装产物，并用桩件执行真实连接诊断源码，断言「引擎未运行 / 来源被拒 / 端口不是 8080 / file:// 打开 / 就绪」五种状态的文案与按钮状态（12/12）。
- 验证：build 语法检查、validate-crystal 22/22、validate-sigma 15/15、validate-cube 80/80、validate-engine-ui 12/12 通过；启动脚本的 status、重复启动（幂等）、stop 三条路径在隔离的假运行时目录下实测通过（真实引擎、8080 预览与无关进程均未被误杀）。**未验证**：本机沙箱无外网（页面依赖 jsdelivr 的 three.js），向导 UI 未做浏览器点击验证；脚本的首次安装路径（创建 venv、下载 PyTorch、拉取 MACE-MPA-0 权重）同样需要联网，未实测。
- 左侧操作区改为「步骤卡」：01 结构参数 → 02 位点与掺杂 → 03 结构弛豫 → 04 DFT 导出，编号圆点 + 完成/进行中/就绪状态徽章随状态实时更新（生成后 ①✓、弛豫运行中脉冲、完成 ✓），面板内按逻辑分组（晶型与模板 / 晶格与超胞 / 单原子编辑 / 随机掺杂 / 批量替换弛豫 / 计算设置）。
- 右侧结果栏空态改为「弛豫工作流」向导卡（四步状态列表 + 计算按钮 + 诚实性提示），填满此前的大片空白；产生结果后自动让位给比较面板。

- 批量弛豫从 04 栏的「整位替换元素列表」改为嵌入「02 位点与掺杂」的批量面板，支持两种方向：A) 多个原子 → 同一种替换元素（列表多选，或按住 Cmd/Ctrl 点击模型原子逐个加入）；B) 一个原子 → 多种替换元素（下拉或点模型指定目标原子 + 逗号分隔元素列表）。每轮都从当前结构重建、独立弛豫，每个结果完成后与单个弛豫一样即时显示在右侧比较面板，全部完成累计为列表并支持 CSV 导出，任一步后可停止；目标原子已是替换元素时自动跳过并标注；引擎忙碌时自动等待重试（最长约 60 s）。
- 04 栏精简为「DFT 导出与验证」（POSCAR/INCAR/KPOINTS 与 CHGCAR 回导指引不变）。
- 布局优化：晶体视口由扁长矩形改为正方形（按可用高度自适应），原横向空间让给右侧 430px 结果/比较栏（结构比较、参考态、状态），左侧面板加宽至 320px；≤900px 恢复堆叠。批量结果表统一为容器内横向滚动列表（不再顶出面板）。
- 移除「B 位高度 / 内部坐标 u」手动调节：纤锌矿/金红石/MoS₂ 等非立方晶型的内部坐标固定为模板或原型默认值（模板行内的 u 仍作为几何默认生效，不再暴露输入框）。
- 实测：1×1×1 NiAl 上批量替换 A/B 两原子 → Co：CSV 记录 E 终 −12.053 / −12.532 eV、ΔE −0.239 eV/atom、2/2 收敛（链路验证，非精度基准）。

## [v2.8.0] — 2026-09-05 · 新增：DFT 验证闭环（VASP 导出 / CHGCAR 回导）、参考态比较、组分扫描

- Crystal Lab 新增 VASP 输入导出（POSCAR / INCAR / KPOINTS，POTCAR 按物种顺序自行拼接的提示），把当前可掺杂/空位/超胞结构作为外部 DFT 验证的起点；外部跑完后把 VASP CHGCAR/CHG 经 Quantum Data 入口导入，查看 DFT 计算的真实电子密度（本工具不做密度计算）。
- Quantum Data 现支持 VASP CHGCAR/CHG 电荷密度：POSCAR 头 + 网格体素（x 最快），与 Cube 共用居中/采样/色图/截断管线；自旋极化文件只读取总密度块；无元素符号行时骨架按灰球并诚实标注。字段识别置信「电子密度（高）」（注释含英文 total charge density）。
- 参考态比较：弛豫结果可一键「存为参考」，后续同超胞弛豫在结果面板给出 ΔE（eV 与 eV/atom），晶胞弛豫时附 ΔV；文案明示 MACE 近似、非形成能；原子数不同时仅按原子归一并提示。
- 组分扫描：对 A/B/C 任一子晶格整位替换为逗号分隔的元素列表，引擎串行逐个弛豫，实时进度表（化学式/E 终/ΔE/体积/步数/最大力/状态）与 CSV 导出；任一步后可停止。
- 0 步收敛驻点提示：弛豫返回 0 步且内部应力显著（>2 GPa）时，结果面板黄色警示并建议先施加微扰再重试，避免把对称驻点当平衡。
- 组分扫描结果表改为容器内横向滚动（min-width + overflow-x），不再顶穿 300px 侧栏右边界；参考态描述行在窄屏自动折行。
- 进入/退出晶体模式加入平滑过渡（进入 300ms 淡入 + 底部上移缩放，退出 160ms 淡出后再隐藏），尊重 prefers-reduced-motion。
- 依赖加载器改进：three.js 附加组件（OrbitControls 等）改为逐文件跨 CDN 回退，任一缺失明确报错并提示网络，不再静默缺失导致启动崩溃。
- validate-cube 新增 CHGCAR 解析用例（73 → 80），validate-crystal 新增 toPOSCAR/formula 导出回归（21 → 22）；sigma 15/15、构建语法检查通过。

## [v2.7.0] — 2026-09-05 · 新增：晶体模板扩至 232 个单质/二元/三元晶型，重构 Crystal Lab 界面

- Crystal Lab 模板由 57 个扩至 232 个、由 10 类二元晶型扩至 23 类，新增：
  - 单质：FCC/BCC/HCP 常见金属（Cu、Ag、Au、Al、Ni、Pt、Fe、Cr、W、Mo、Mg、Zn、Ti、Zr…）、金刚石 A4（C/Si/Ge/Sn）、石墨 A9；
  - 二元新晶型：黄铁矿 C2（FeS₂…）、赤铜矿 C3（Cu₂O/Ag₂O）、CdI₂ 2H 层状（CdI₂/PbI₂/1T-TiS₂ 族）、刚玉 D5₁（Al₂O₃/Fe₂O₃/Cr₂O₃…），并扩展现有岩盐/B2/闪锌矿/纤锌矿/萤石/反萤石/金红石/NiAs/2H-MoS₂ 家族；
  - 三元：钙钛矿 E2₁（SrTiO₃、BaTiO₃、CaTiO₃、PbTiO₃、KNbO₃…）、尖晶石 H1₁（MgAl₂O₄、ZnAl₂O₄、铁氧体族…）、方解石（Ca/Mg/Fe/Zn 碳酸盐）、锆石（Zr/Hf/Th/U 硅酸盐）。
- 数据模型由固定 A/B 二元扩展为 1–3 元素位（roles）：单质仅 A 位、二元 A/B、三元 A/B/C；CrystalCore 增加按原型生成的 roles 构建与三元素 build 入口，C 位可选中替换/随机掺杂。原有 kind 与模板行保持兼容。
- 新原型几何取自已核实的惯例胞坐标（AFLOW CIF + pymatgen 展开，配位数验证：金刚石 4、石墨层内 3、黄铁矿 Fe 6、赤铜矿 Cu 2、CdI₂ Cd 6、刚玉 Al 6、钙钛矿 Ti 6/Sr 12、尖晶石 Mg 4/Al 6、方解石 Ca 6、锆石 Zr 8/Si 4）；位点配比、周期权重与导出原子数全部校验。
- 显式载入单晶胞，同步元素、a、c/a 和内部坐标；保留自由编辑、扩胞、位点掺杂、生成重置和原有弛豫接口。计算或导入期间禁止载入模板。
- 参数标为近似起始值，晶型附 AFLOW/COD 来源；完整覆盖范围与科学约定见 docs/CRYSTAL_TEMPLATES.md。编辑历史记录生成参数及模板标识。
- validate-crystal 21/21：覆盖全部模板配比、边界折算、序列化、各晶型近邻配位、内部参数和扩胞；原有 FCC/BCC/HCP 检查保留。
- Crystal Lab 界面整体重构（全应用统一设计语言）：顶部引擎状态栏（连接绿点/加载脉冲/离线灰）+ 左侧「01 结构参数 / 02 位点与掺杂 / 03 结构弛豫」三栏 + 中央视图舞台（化学式头标、图例、适配）+ 底部选中原子/结果/状态工作台；字体栈与标题/标签/提示文字规格、:root 色板令牌统一到现有面板体系，按钮复用 .dshell-btn/.dshell-btnGhost，图标沿用 Lucide 线条风格，桌面与窄屏响应式；无新增素材或依赖。
- 修复：引擎状态圆点此前仅 CSS 定义三态而 JS 未接线，现按 连接/加载/离线 正确点亮。
- 修复：弛豫结果作为新起点（adopt）后，边界原子显示不再因坐标微偏理想面而缺失闭盒镜像（boundaryImages 增加 0.25 Å 显示容差，内部原子不受影响，计算/导出与权重折算不变）。
- 浏览器验证桌面及 390px 窄屏、模板切换、单质/二元/三元折算、扩胞与 A/B/C 位掺杂、生成复原；2H-MoS₂ 本地 MACE 固定晶胞弛豫 2 步收敛（链路验证，不作体系精度基准）。原有 sigma 15/15、Cube 73/73、构建语法检查通过。

## [v2.6.0] — 2026-09-05 · 新增：全屏晶体实验室与本地结构弛豫

### 新增
- 底部与创造模式、Quantum Data 并列的晶体入口；独立全屏工作区和渲染器，退出恢复原场景。
- B2 / BCC / FCC / HCP 建模、可编辑元素与晶格参数、超胞、位点替换、随机掺杂和空位（最多 512 个独立原子）。晶格常数旁新增“生成”，按当前参数恢复未掺杂、未弛豫的初始猜测结构。
- 周期边界镜像完整显示并正确折算：最小 FCC 显示 14 个球、折算 4 个原子；角/棱/面分别按 1/8、1/4、1/2。镜像共享独立位点 ID，不增加计算原子数。
- ASE / MACE-MPA-0 本地计算服务：CPU float64，0 K 固定晶胞或零外压可变晶胞优化，进度、停止、连接恢复与模型元素兼容检查。
- 结果比较：能量、力、应力、位移 RMS、体积与近邻变化；初始轮廓、位移箭头、插值和显示倍率。能量为同成分弛豫能，显示插值不代表动力学。
- CIF / POSCAR / XYZ 结构导入，项目 JSON 导入/导出及 extended XYZ 导出；保留模型参数哈希、设置、编辑记录和计算帧。非正交周期几何使用最短镜像，CIF 无序占据明确拒绝。

### 实测与验证
- validate-sigma 15/15、validate-cube 73/73、validate-crystal 17/17、SYNTAX_OK；引擎 18/18（开启 RUN_REAL_MACE，包含真实模型）。
- 54 原子 Co 掺杂 B2 NiAl：固定晶胞 UI 示例 4 步收敛，最大原子力约 0.0022 eV/Å；可变晶胞示例 6 步收敛，最大原子力约 0.02518 eV/Å、体积变化约 +0.21695%。这些是计算链路验证，不是体系精度基准。
- 浏览器已验证入口切换、原有创造/Cube 状态恢复、真实结果项目导入、FCC 边界镜像选择与掺杂折算、“生成”恢复初始结构，以及桌面与 390px 小屏布局。

### 限制
- 科研结论需针对具体体系验证；本模块不输出电子密度。引擎与模型需单独安装，浏览器构建仍保持单文件产物。
- 本机 macOS 保存面板曾禁用“保存”；浏览器导出落盘尚未完成验证，界面仅报告已请求保存。项目 JSON 导入与数据序列化验证通过。

### 文件
- 新增：parts/03c_crystal.js、parts/05c_crystal_render.js、parts/06c_crystal_ui.js、crystal-engine/、tools/validate-crystal.mjs、AGENTS.md、MEMORY.md。
- 更新：parts/07_main.js、tools/build.mjs、index.html、README.md、CHANGELOG.md、docs/RESEARCH.md、docs/REFERENCES.md。

## [v2.5.16] — 2026-09-02 · 新增：等值面拟合精度 4x / 8x 档位

### 新增
- 拟合精度从 2 档扩为 4 档：标准 1x / 精细 2x / 超精细 4x / 极致 8x（每维细分 N 倍，仅活跃区域细分，大网格也可用）。
- 控制从 range 滑条改为下拉（1x 标准 / 2x 精细 / 4x 超精细 / 8x 极致），数值标签随档位更新（1x(standard)/2x(fine)/4x(ultra)/8x(extreme)）。
- setIsoRes 支持 {1,2,4,8}（旧值自动归入最近档位）；1x 仍走原始快路径。

### 实测
- 咖啡因 HOMO（111x98x64）：4x 约 239ms/228548 三角形，8x 约 1.2s/913996 三角形；c9h3cl3o3（119x122x37）8x 约 508ms/412442。8x 三角形近百万、半透明双面渲染，弱 GPU 可能掉帧，建议按需选择。
- validate 73/73 保持通过。

### 验证
- validate-cube 73/73；validate-sigma 15/15；SYNTAX_OK

### 文件
- parts/01_head.html、parts/05_render.js、parts/06b_cube_ui.js、index.html、CHANGELOG.md、README.md

## [v2.5.15] — 2026-09-02 · 新增：等值面拟合精度滑块（多边形细分）

### 新增
- 等值面细分精度：cubeMarchingCubes(vol, iso, sign, res) 支持 res 细分，res=2 时每个原始体素单元每维再分一倍，三线性插值采样，三角形约 4 倍、曲面更平滑。
- UI 滑块（仅等值面/both 模式显示）：新增“拟合精度”（标准 1x / 精细 2x），放在边界值/可见度滑块上方；粒子云模式隐藏。拖动即重建等值面（setIsoRes）。
- res=1 走原始快路径（零回归）。

### 实测
- 咖啡因 HOMO：res 1x 14260 三角形 -> res 2x 57132（4 倍），bbox 不变。
- validate 新增 3 项（res2 三角形增加、bbox 不变、res1 与默认一致），共 73/73。
- headless：等值面模式显示拟合精度滑块，拖动到 2x(fine) 即时生效；粒子云模式隐藏。

### 验证
- validate-cube 73/73；validate-sigma 15/15；SYNTAX_OK

### 文件
- parts/03b_cube.js、parts/05_render.js、parts/06b_cube_ui.js、parts/01_head.html、tools/validate-cube.mjs、index.html、CHANGELOG.md、README.md

---

## [v2.5.14] — 2026-09-02 · 等值面模式滑块复用：边界值大小 + 边界可见度

### 新增
- **滑块随轨道显示模式切换**（parts/01_head.html + parts/06b_cube_ui.js）：
  - 粒子云模式：滑块保持「粒子总数」（10000–600000）+「粒子可见度」（0.1–1.4）；
  - 等值面模式（isosurface / both）：同一对滑块动态改为「**边界值大小**」（5%–50% × 各相位 max|ψ|，拖动即重建等值面）+「**边界可见度**」（0.1–1.0 表面不透明度，拖动即时生效不重建）；
  - 切回粒子云自动恢复原标签/范围/值。
- **渲染支持**（parts/05_render.js）：ISO_FRACTION → 可变 isoFraction；新增 setIsoFraction(v, vol)（重建）与 setIsoOpacity(v)（仅更新材质不透明度）。

### 实测
- headless：边界值 8% → 等值面暖橙 2818 + 冷蓝 11634 px；35% → 984 + 4152 px（面积随边界值单调变化，拖动即时重建）。
- 滑块标签/范围/值切换正确（cloud↔isosurface 往返恢复）。

### 验证
- node tools/validate-cube.mjs：70/70；node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK

### 文件
- 修改：parts/01_head.html、parts/06b_cube_ui.js、parts/05_render.js、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.5.13] — 2026-09-02 · 改进：轨道等值面每相位独立阈值 + 降低碎片化

### 改进
- **每相位独立等值面阈值**（parts/05_render.js）：正/负相位分别按各自 max|ψ| × 20% 设阈值——正/负瓣幅值常不对称（实测 c9h3cl3o3 负瓣 max 0.116 > 正瓣 0.096），用全局 max 会让较弱相位阈值偏高 → 表面过度碎片化。
- **默认阈值 30% → 20%**：稀疏轨道（c9h3cl3o3 高值区仅 0.1% 体素）在 30% 阈值下等值面碎裂成孤立小块，20% 使表面更连贯（c9 正瓣三角形 1812 → 5218、负瓣 2438 → 4810）。
- **不透明度 0.55 → 0.7**：等值面更清晰可辨。

### 实测
- 咖啡因 HOMO 等值面：正瓣 7352 + 负瓣 7144 = 14496 三角形；c9h3cl3o3：10028 三角形（均贴合分子，不外插）。
- headless 截图：c9 暖橙像素 1104 → 2412（正瓣更完整可见）。

### 验证
- node tools/validate-cube.mjs：70/70；node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK

### 文件
- 修改：parts/05_render.js、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.5.12] — 2026-09-02 · 修复：轨道等值面负相位外插（巨大蓝色多边形）

### 修复
- **根因**（parts/03b_cube.js cubeMarchingCubes）：负相位（sign<0）等值面插值时误用 `+iso` 而非 `-iso`——`t = (iso - v0)/(v1 - v0)` 对负值域（v0,v1<0）算出 t>1 或 t<0，顶点被线性外插到网格外 → 负瓣等值面铺满大半盒子（实测咖啡因 HOMO 负瓣 bbox 34×54×35Å，远超分子）→ 渲染成巨大蓝色多边形块。
- **修复**：插值 target 与 cubeIndex 判定一致（sign>0 → iso，sign<0 → -iso），顶点严格内插在 0..1 区间。

### 实测
- 咖啡因 HOMO 负瓣 bbox：34×54×35Å（外插，错误）→ 6.4×5.0×2.1Å（贴合分子，与正瓣 6.3×5.0×2.0Å 一致）。

### 验证
- node tools/validate-cube.mjs：70/70（新增「负瓣等值面贴合分子不外插」回归测试）；node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK

### 文件
- 修改：parts/03b_cube.js、tools/validate-cube.mjs、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.5.11] — 2026-09-02 · 新增：前线轨道等值面模式（Marching Cubes 双相位网格）

### 新增
- **轨道等值面**（parts/03b_cube.js + parts/05_render.js）：前线轨道（HOMO/LUMO 等带符号 Cube）新增等值面渲染——纯 JS Marching Cubes（标准 256 条目边/三角表）从体素生成 ±iso 两个网格：**正相位暖橙半透明表面 + 负相位冷蓝半透明表面**（等值面阈值 = 30% × max|ψ|）。
- **显示模式切换**（parts/06b_cube_ui.js + parts/01_head.html）：轨道模式下新增「轨道显示」下拉（粒子云 / 等值面 / 等值面+粒子云），粒子云隐藏/显示联动；退出导入自动清理等值面。
- Marching Cubes 为纯 JS 无 THREE 依赖，Node 可测（validate-cube.mjs 新增 4 项：正/负瓣三角形、顶点有限、法线同长）。

### 验证
- node tools/validate-cube.mjs：69/69（新增等值面 4 项）；node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK
- headless 实测：咖啡因 HOMO 等值面渲染成功（正瓣暖橙 432 像素 / 负瓣冷蓝 57792 像素）；三种模式（cloud/both/isosurface）切换正常，粒子云显隐联动正确

### 文件
- 修改：parts/03b_cube.js（Marching Cubes）、parts/05_render.js（等值面渲染）、parts/06b_cube_ui.js（显示模式）、parts/01_head.html（下拉）、tools/validate-cube.mjs（测试）、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.5.10] — 2026-08-31 · 新增：粒子可见度滑块（Quantum Data 面板，粒子总数下方）

### 新增
- Quantum Data 面板在「粒子总数」滑条下方新增「粒子可见度」滑条（0.1–1.4），控制粒子云亮度/可见度（uCloudAlpha → 顶点着色器 vBright）。
- 对半定量模式与导入的电子密度（Cube）均生效；与调试面板的 Cloud alpha 共享 SETTINGS.cloudAlpha，两处联动（每帧 tick 同步 uniform）。
- 拖动即时生效；大分子（环糊精等）粒子密集时调低可见度可避免过曝，调高可看清稀薄区域。

### 验证
- node tools/validate-cube.mjs：65/65；node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK
- headless 实测：滑条可见、初始 0.6 同步 uniform、拖动至 1.0 后数值与 uniform 均更新

### 文件
- 修改：parts/01_head.html（滑条行 + 样式）、parts/06b_cube_ui.js（绑定逻辑）、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.5.9] — 2026-08-31 · 修复：伪原子文件（CPMD）数据序检测失效导致电子云弥散

### 修复
- **根因**：CPMD 伪原子文件（如 913 原子蛋白-配体 bohr.cube）原子坐标为 Å、网格轴/原点为 bohr——数据序检测用原子坐标算网格索引时混用单位，检测到错误的布局（yxz）且重排阈值 1.5 倍过严拒绝重排 → buildCubeVolume 按错误布局采样 → 电子云弥散铺满整个盒子（粒子 r95=46Å 盒边）。
- **单位自适应**（parts/03b_cube.js）：数据序检测前用最近邻距离中位数判定原子坐标单位（<1.5 → Å，坐标 ÷ bohr→Å 系数统一到网格单位）再计算原子网格索引；检测循环改用换算后的坐标。
- **重排阈值放宽**：1.5 倍 → max(1.15 倍, +0.01)，保证真实非 x-fastest 文件（实测 zyx 仅为 xyz 的 ~1.4 倍）被正确重排。

### 实测
- 913 原子 CPMD 蛋白-配体：数据序从错误的 yxz 修正为 zyx；粒子云从弥散全盒（r95≈46Å 盒子边缘）→ 集中在分子区域（r50=14.9 / r80=20.2 / r95=22.9Å，分子实际 ~34.8Å 跨度）。
- 回归：benzene/water/ethanol/co/ammonia 等 cclib 文件数据序检测与渲染无变化（zyx/zxy 布局照常）；伪原子检测、元素推断、势场路由均不受影响。

### 验证
- node tools/validate-cube.mjs：65/65（含 zyx 检测/重排/xyz 不误改）；node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK

### 文件
- 修改：parts/03b_cube.js、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.5.8] — 2026-08-31 · 原子适配：扩展元素视觉表 + CPMD 伪原子检测与元素几何推断

### 新增
- **元素视觉表扩展**（parts/03_core.js）：ELEMENTS 从 6 种（H/C/N/O/F/Cl）扩至 30 种——新增 B/Si/P/S/Br/I、碱金属（Li/Na/K）、碱土（Mg/Ca）、过渡金属（Fe/Zn/Cu/Mn/Co/Ni/Mo），CPK 惯例配色 + 共价半径球。导入含 S/P/Br/I/金属的 Cube 时骨架不再一律灰球。
- **CPMD 伪原子检测**（parts/03b_cube.js）：原子序数恰为 1..N 连续标签且电荷列呈部分电荷特征 → 标记 pseudoZ（CPMD 等将原子序数写成类型索引，非真实元素）。
- **元素几何推断**（inferCubeElements）：对伪原子文件按键长/配位数启发式推断 C/H/N/O/S——H（短键单邻 <1.3Å）、C（4 配位/sp²）、N（2-3 配位）、O（1-2 配位短键）、S（1.8Å 级）；坐标单位自适应（最近邻中位数 <1.5Å 判 Å，否则 bohr）；配位数普遍 >8（部分电荷网格点）时放弃推断全部中性 X。
- **伪原子坐标按 Å 读**：CPMD 伪原子文件原子坐标实测为 Å（键长 1.0-1.5Å、键角 109°），不再误乘 bohr→Å 系数——913 原子蛋白-配体骨架从 18.5Å 修正为 34.8Å（真实尺寸）。

### 验证
- node tools/validate-cube.mjs：65/65（新增伪原子检测/元素推断/Å 单位读取/真实元素不误判 4 项）；node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK
- CH4 伪装伪原子：推断 C,H,H,H,H ✓；真实元素序数不触发伪原子 ✓；headless 实测 913 原子导入正常（骨架按 Å、元素有区分）

### 文件
- 修改：parts/03_core.js、parts/03b_cube.js、tools/validate-cube.mjs、CHANGELOG.md、README.md

---

## [v2.5.7] — 2026-08-31 · 修复：势场 Cube（Hartree/ESP 等非电子密度）被误按密度导入导致弥散

### 修复
- **根因**：CP2K 等导出的 Hartree 势场（长程库仑势，处处非零、常带符号）被当作电子密度处理——注释行 "HARTREE POTENTIAL" 未被字段类型识别（fallback 到 mixed_small_negative），按密度模式时 cutoff（0.1%×峰值）截不掉势场背景 → 保留 90% 体素 → 粒子云铺满全盒弥散，且分子在网格角落时骨架与云错位。
- **字段类型识别**（parts/03b_cube.js）：FIELD_HINT_KEYS 新增 `hartree: ["hartree"]`——注释含 "HARTREE" 即高置信标注为 hartree（非电子密度）。
- **路由**（parts/06b_cube_ui.js）：势场类（orbital/hartree/esp/laplacian/elf/signed_field）一律按带符号（双色相位）模式路由，不再落入密度模式；ready 状态文案区分「Hartree 势场 / 静电势 ESP / 分子轨道」（非电子密度），元数据标签新增「Hartree 势（非电子密度）」。
- **样例分类修正**：cp2k_benzene_Hartree.cube 从 electron_density/ 移入 orbital/（势场样本），README 说明其来自 CP2K 周期体系（tipscan）、分子位于网格一角。

### 实测
- cp2k_benzene_Hartree.cube：修复前 kept 90.1%（弥散）→ 修复后 kept 2.8%（粒子集中在势场高幅值区，双色相位）；字段类型 high 置信「Hartree 势（非电子密度）」。
- 回归：苯/水/913 原子蛋白等密度文件仍走 density 模式；Mn2GeO4 自旋密度/咖啡因 HOMO/ESP 仍走双色相位。

### 验证
- node tools/validate-cube.mjs：61/61（新增 hartree 识别 2 项）；node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK

### 文件
- 修改：parts/03b_cube.js、parts/06b_cube_ui.js、tools/validate-cube.mjs、docs/REFERENCES.md（Resource 38）、sample-cubes/README.md、CHANGELOG.md、README.md

---

## [v2.5.6] — 2026-08-31 · 扩展：更多开源 Cube 样例（含 913 原子大分子）/ 修复验证脚本测试数据

### 新增样例（sample-cubes/，未纳入 git，来源记录见 docs/REFERENCES.md Resources 37–39）
- **大分子**：`electron_density/protein_ligand_913atoms_CPMD_3Dmol.cube`——CPMD 蛋白-配体密度，913 原子 / 129×97×97 网格 / 121 万体素（3Dmol.js bohr.cube，BSD-3）；正网格数、yxz 数据序自动检测正确，可完整导入（67% 体素保留、160k 粒子实测正常）。
- **超大分子（unsupported）**：`unsupported/protein_4667atoms_CPMD.cube`——4667 原子蛋白质密度（3Dmol.js 4dln.cube，BSD-3），负网格数 + 130MB 超 64MB 上限。
- **ESP 场类型**：`orbital/psi4_water_ESP.cube`（Psi4 水 ESP，43% 负值）、`orbital/water_ESP_80grid.cube`（80³ 网格水 ESP，52.5% 负值）——负值 >20% 自动进入双色相位模式，面板诚实标注「静电势 ESP（非电子密度）」。
- **Psi4 密度**：`electron_density/psi4_water_Dt.cube`；**CP2K 势场**：`electron_density/cp2k_benzene_Hartree.cube`（Hartree 势，8.3% 负值噪声按密度模式导入）。
- **unsupported 变体**：`vspin_4datasets.cube`（体素数恰为 4 数据集）、`twoc_cd_mo48_multidataset.cube`（负原子数 + 48 数据集，双分量）。

### 修复
- **validate-cube.mjs 测试数据 bug**：末尾「小分子」用例声明 12 原子但实际写入 14 行原子（2 C + 12 H），导致 DATA_COUNT 崩溃 → 声明修正为 14（仍 <16 阈值，验证「小分子不启用每原子基准」的意图不变），测试恢复 59/59。

### 验证
- node tools/validate-cube.mjs：59/59；node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK
- headless Chrome 实测 913 原子导入：state=applied、160k 粒子、67% 体素保留、相机自动取景正常

### 文件
- 新增：docs/REFERENCES.md（Resources 37–39）、sample-cubes/README.md（本地样例目录）
- 修改：tools/validate-cube.mjs、CHANGELOG.md、README.md

---

## [v2.5.5] — 2026-08-31 · 修复：电子密度模式无颜色变化（颜色按密度分位展开）

### 修复
- **根因**：v2.5.1 的平均居中对数映射把大多数粒子的颜色属性压在 0.4–0.6 窄带（实测苯 96% 粒子在此区间，标准差仅 0.05）→ 电子密度模式云呈单色、看不到密度梯度。
- **修复**（parts/03b_cube.js）：颜色改为**加权密度分位展开（直方图均衡）**——buildCubeVolume 按粒子权重累计密度的对数分位 CDF（rhoCDF），sampleCloudCube 用 dAttr = rhoCDF(log1p(ρ))（0..1 单调）映射；任何密度分布下颜色都铺满整条色图（低密度冷/暗 → 高密度暖/亮）。轨道模式同按 |ψ| 分位（相位双色不变）。
- 图例文案同步更新（改为「颜色按密度分位展开」）。

### 实测
| 文件 | 修复前 σ | 修复后 σ | 修复后分布（10 段） |
|---|---|---|---|
| 苯 | 0.052 | 0.289 | 均匀（每段 ~4000/40000） |
| 乙醇/水/CO/NH3 | 0.04–0.07 | 0.29 | 均匀 |
| 萘/环糊精 | 0.04–0.11 | 0.31 | 均匀 |

### 验证
- node tools/validate-cube.mjs：59/59（颜色比例 O>C>H 保持单调）；node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK

### 文件
- 修改：parts/03b_cube.js、parts/06b_cube_ui.js、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.5.4] — 2026-08-31 · 修复：面板打开后图例消失 / 长文件名溢出
- **图例不再随面板隐藏**：移除 v2.5.3 的「面板打开时隐藏图例」逻辑；改为将 Quantum Data / 创造面板的高度上限收紧为 calc(100dvh - 300px)（面板底部停在左下角图例区上方）→ 图例始终可见且不与面板重叠。
- **长文件名省略号**：面板元数据「文件」行、状态文本、图例文件名均改为单行省略号（text-overflow:ellipsis），悬停显示完整文件名（title）；避免超长文件名撑爆/溢出布局。

### 验证
- node tools/validate-cube.mjs：59/59；node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK

### 文件
- 修改：parts/01_head.html、parts/06b_cube_ui.js、parts/06_ui.js、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.5.3] — 2026-08-31 · UI 统一与防重叠：Quantum Data 面板高度、图例遮挡、文字层级
- **Quantum Data 面板高度/重叠**：面板从垂直居中改为顶对齐（top:76px），max-height 为底部工具区留 ≥82px —— 打开面板不再与下方分子栏/按钮/图例重叠；移动端 top:112px 避开折叠顶栏。
- **图例遮挡**：左侧面板（Quantum Data / 创造模式）打开时自动隐藏左下角图例，关闭后恢复（避免面板盖住图例）。
- **整体一致性**：创造面板、信息卡同步顶对齐 + 高度上限（infoCard 不再与调试面板重叠）；辅助提示文字统一规格（9px/faint/字距.5/行高1.7，覆盖 .qd-hint/.cr-hint/.densityhint）；Quantum 面板宽度 376px 与创造面板 378px 视觉一致。
- **设计规格文档化**：parts/01_head.html 内置统一设计规格注释；docs/REFERENCES.md 新增 Resource 31（规范归纳自既有开源素材：dshell 皮肤 / Lucide / matplotlib·ChimeraX 色规范）。

### 验证
- node tools/validate-cube.mjs：59/59；node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK

### 文件
- 修改：parts/01_head.html、parts/06b_cube_ui.js、parts/06_ui.js、docs/REFERENCES.md、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.5.2] — 2026-08-31 · 修复：导入后电子云停留在旧状态（HOMO 全黄 / 密度仍为旧苯云）
- **根因**：applyCubeVolume 的导入过渡走 transitionCloudFromData 的**异步分帧粒子匹配**（requestAnimationFrame 分帧执行）；在部分浏览器环境下匹配回调不完成（uTransStart 保持 -999、props/sign 不写入）→ 云停留在旧苯云状态：HOMO 用旧 props（w=0）→ 全部走正相位 LUT（全黄），密度仍是旧苯云。
- **修复**（parts/05_render.js applyCubeSampleDirect）：导入模式改为**同步直接写入采样云 + 线性过渡**——旧位置快照 → 新位置/属性/相位立即写入，uTransStart/uTransDur 同步设置，随机延迟柔和波浪过渡；完全不依赖异步分帧匹配，导入后立即呈现正确云与相位双色。

### 验证（headless 实测）
- Apply 后 1.2s：uTrans=0.31/2.6（过渡运行）、aProps.w 含 ±1、orbSign=1、云位置更新（max r 5.0Å）
- 渲染像素：暖(正相位) 2637 / 冷(负相位) 3102 → 红蓝双瓣可见 ✓
- node tools/validate-cube.mjs：59/59；node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK

### 文件
- 修改：parts/05_render.js、parts/06b_cube_ui.js、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.5.1] — 2026-08-31 · 颜色归一化：以分子平均电子密度 = 1（修复大分子通体发紫）
- **根因**：原颜色映射以「截断→0.12、峰值→1」为基准；大分子（环糊精 ρmean ≈ 12.6% ρmax）的绝大多数粒子落在色图暗紫端 → 通体发紫。
- **修复**（parts/03b_cube.js）：buildCubeVolume 计算 kept 体素的平均电子密度 ρmean；sampleCloudCube 改为**平均居中映射** dAttr = 0.5 + 0.5·(log1p(ρ) − log1p(ρmean))/half（half 取峰值/均值 与 均值/截断 的较大者，对数半程对称）——分子平均密度 = 1 = 色图正中央，高密度更暖、低密度更冷。
- 轨道模式同样以「平均 |ψ| = 1」为基准（相位双色不变）；图例标注「颜色以分子平均电子密度归一（平均 = 1）」，面板元数据新增平均 ρ 显示。

### 实测（α-环糊精）
- 修复前 dAttr 分布：35% 粒子在 0.1–0.2（暗紫）；修复后：主体 0.4–0.7，平均 dAttr = 0.52 ≈ 0.5

### 验证
- node tools/validate-cube.mjs：59/59（颜色比例 O>C>H 保持）；node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK

### 文件
- 修改：parts/03b_cube.js、parts/06b_cube_ui.js、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.5.0] — 2026-08-31 · 粒子总数滑块（Quantum Data 面板）
- **粒子总数滑块**（Quantum Data 面板）：控制当前电子云的总粒子数，拖动即时重采样生效（10k–600k，可超出 ULTRA 预设）；
  - 大分子（环糊精等）粒子不足时可手动调高；
  - 与画质档位联动：与某档位一致时高亮对应按钮，自定义数量时清除高亮；画质按钮切换仍快捷可用；
  - 附简要说明（粒子越多越密/大分子细节越完整/加重 GPU 负担）。

### 验证
- node tools/validate-cube.mjs：59/59；node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK
- DOM 桩验证：初始同步 / 拖到预设档高亮 / 自定义数量清除高亮 / 画质切换回写滑块

### 文件
- 修改：parts/01_head.html、parts/06b_cube_ui.js、parts/05_render.js、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.4.0] — 2026-08-31 · 大分子原子覆盖基准（导入 Cube 采样优化）
- **大分子每原子粒子覆盖**（parts/03b_cube.js sampleCloudCube 两阶段采样）：
  - 密度加权部分（70%）：严格按体素密度比例（颜色 = 局部相对密度）；
  - 原子覆盖部分（30%）：均匀选原子 + 高斯散布（σ≈0.7Å），保证每个原子都有基准粒子（环糊精等几十上百原子时 H 原子不再被重原子挤没）；
  - 颜色/亮度统一按该点局部相对密度（同一色标，O>C>H 的比例关系清晰可见）；
  - 仅原子数 ≥ 16 时启用（小分子密度云本身已覆盖所有原子，无回归）。

### 验证
- node tools/validate-cube.mjs：59/59（新增：24 原子场每原子 ≥348 粒子/0.9Å、颜色 O(0.46)>C(0.40)>H(0.14)、小分子 12 原子不启用基准）
- node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK

### 文件
- 修改：parts/03b_cube.js、tools/validate-cube.mjs、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.3.1] — 2026-08-31 · 修复：切换画质档位后电子云消失/相位渲染丢失
- **根因**：setParticleCount 切换粒子数时 createCloud 重建整套 uniform，把轨道模式的 uOrbitalSign（置 0）、正/负相位 LUT（重置为默认色图）与 uScale（回退硬编码 1300）全部重置 —— 轨道模式下画质切换后相位双色丢失、粒子缩放错乱（观感即「云消失/变样」）。
- **修复**（parts/05_render.js）：
  - setParticleCount 重建云后，若处于导入模式则重放 setOrbitalRender（轨道模式恢复 uOrbitalSign=1 与固定相位 LUT；密度模式保持用户色图）；
  - 按当前窗口恢复 uScale/uPixelRatio（与 onResize 一致，不再回退 1300）；
  - writeCloudSample 补写 aOldPos/aOldProps（新几何一致性，防御性）。

### 验证
- node tools/validate-cube.mjs：56/56；node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK

### 文件
- 修改：parts/05_render.js、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.3.0] — 2026-08-31 · 体素数据顺序自动检测（修复真实文件弥散）

### 修复（根因：数据布局）
- **发现真实文件的根因**：用户提供的 ASPIRIN_HOMO47.cub（Multiwfn）与萘电子密度 MDCM 文件均为 **z-fastest（zyx）体素顺序**，而非标准 Gaussian 的 x-fastest。按 x-fastest 读取会把分子密度峰打散成弥漫壳层 → 电子云弥散。
- **数据顺序自动检测**（parts/03b_cube.js）：用原子 3×3×3 邻域试 6 种体素布局，取「邻域 |值| 均值」最大者为正确布局（真实密度/轨道在原子核处取峰；π 轨道原子处有节面，邻域内仍有信号），非 x-fastest 时自动重排为标准顺序。
- **实测效果**：萘密度云 r max 11.7→4.4Å（>5Å 粒子 58%→0%），阿司匹林 HOMO 轨道 r max 9.7→5.1Å（hug 分子，π 轨道物理正确，相位 48/52）。

### 修复（视觉/取景，配合弥散观感）
- **导入后相机自动取景**（parts/05_render.js fitCameraToExtent）：按采样云实测范围拉远相机（半定量世界默认视野仅 ±4Å，导入结构常 10-20Å 会溢出屏幕 = 弥散观感）；退出导入复位。
- **密度模式分子包络空间上限**：丢弃距分子中心超过（R_mol+3.5Å）的体素（超大松盒的低幅值尾晕质量可占总量 10%+，纯质量阈值挡不住）；轨道模式保留完整瓣。
- **导入过渡改直线路径**（transitionCloudFromData direct）：不走大分子骨架，避免过渡期粒子沿长路径飞散。

### 验证
- node tools/validate-cube.mjs：56/56（新增 3 项布局检测测试：zyx 检测/重排质心/xyz 不误改）
- node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK

### 文件
- 修改：parts/03b_cube.js、parts/05_render.js、parts/06b_cube_ui.js、tools/validate-cube.mjs、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.2.0] — 2026-08-31 · 前线轨道可视化（双色相位粒子云）
- **轨道模式**：导入带符号字段（HOMO/LUMO 等分子轨道）不再拒绝，自动路由到轨道模式——粒子按 |ψ| 分布、颜色按相位 sign(ψ) 分正/负双色（正=暖色紫红→橙→黄，负=冷色深蓝→蓝→青，VMD/Jmol 惯例），节点面 ψ=0 处无粒子 → 天然呈现节面空隙
- **数据层**（parts/03b_cube.js）：parseCubeText 支持 allowSigned（保留原始带符号值）；buildCubeVolume 支持 mode:orbital（|ψ| 幅值截断 max(95% 质量, 1e-4×峰值) + |ψ| 对数加权采样）；sampleCloudCube 输出 sign 数组
- **着色器**（parts/04_glsl.js）：vSign varying（存于 aProps.w，随过渡平滑交叉渐变——相位扫过 0 时颜色翻转）+ 双 LUT uniform（uDensityTex/uDensityTexNeg）+ uOrbitalSign 分支；密度/半定量模式不受影响（sign 恒 0、单 LUT）
- **渲染**（parts/05_render.js）：setOrbitalRender(on) 切换固定正/负相位 LUT；props.w 写入 sign（过渡 + 粒子数变更均携带）
- **UI**（parts/06b_cube_ui.js）：字段统计路由（>20% 负值或注释行轨道 → 轨道模式）；面板「轨道标注」选择器（HOMO/LUMO/其他，仅图例文字——不假装自动推断）；轨道图例含正/负相位双色条与节点说明；轨道模式色图选择器停用

### 诚实边界
- 不自动推断 HOMO vs LUMO：Multiwfn 文件无标签，由用户手动标注（仅影响图例文字）；Gaussian 注释行若含轨道序号会显示
- 轨道/ESP 等带符号字段统一按「双色相位」渲染（|ψ| 分布 + sign 配色）；|ψ|² 型（非负轨道密度）自动按密度模式渲染

### 验证
- node tools/validate-cube.mjs：53/53（新增 7 项轨道测试：默认拒绝→allowSigned 保留、|ψ| 截断、相位双色采样、密度模式 sign 恒 0）
- node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK
- 真实文件 ASPIRIN_HOMO47.cub（Multiwfn HOMO 轨道）：解析 129ms，|ψ|max≈0.315，相位 52%/48% 平衡，粒子全有限

### 文件
- 修改：parts/03b_cube.js、parts/04_glsl.js、parts/05_render.js、parts/06b_cube_ui.js、parts/01_head.html、parts/03_core.js、tools/validate-cube.mjs、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.1.0] — 2026-08-31 · 字段类型自动检测（诚实启发式）
  - 注释行明确（Gaussian 写 Density / Orbital N / ESP / ELF / Laplacian）→ 高置信标注
  - 数据统计：负值体素 >20% → 带符号标量场（分子轨道或 ESP，高置信，不假装区分二者）；非负 + 高峰值 → 可能为电子密度（中置信）；非负 + 0–1 有界 → 非负标量场（低置信，可能 ELF）；少量负值 → 密度差/噪声（低置信）
- **面板元数据显示「字段类型」行**：如「带符号标量场（分子轨道或 ESP，非电子密度）（置信：高）」
- 带符号字段拒绝（SIGNED_FIELD）的错误消息按检测结果给出具体提示（如「注释行标注为分子轨道」）

### 设计说明（诚实边界）
- 不假装识别 HOMO vs LUMO、轨道 vs ESP：真实带符号文件振幅不可靠（实测 ASPIRIN_HOMO47.cub |值|max ≈ 5.3e5），只用「带符号字段」高置信大类
- DFT 字样（Density Functional Theory）不会误判为 density 提示

### 验证
- node tools/validate-cube.mjs：47/47（新增 6 项字段类型估计测试，含真实文件统计特征回归）
- node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK

### 文件
- 修改：parts/03b_cube.js、parts/06b_cube_ui.js、tools/validate-cube.mjs、index.html（组装产物）、CHANGELOG.md、README.md

---

## [v2.0.1] — 2026-08-31 · 修复：导入带符号字段（HOMO/LUMO 轨道、ESP）导致云弥散
### 修复
- **带符号字段拒绝**（parts/03b_cube.js）：电子密度处处非负；若负值体素占比 > 20%，判定为 HOMO/LUMO 轨道、静电势 ESP 等带符号标量场并拒绝（SIGNED_FIELD），提示在 Multiwfn 中导出 electron density 后再导入。
  - 背景：真实案例 ASPIRIN_HOMO47.cub（Multiwfn 导出的阿司匹林 HOMO 轨道，42.1% 体素为负）——旧实现把负值截断为 0 后，正值布满全盒 → 云弥散；现已改为友好错误且不改变当前场景。
- 数值噪声级负值（<20%，如 -1e-9）正常放行。

### 验证
- node tools/validate-cube.mjs：41/41（新增带符号字段拒绝、数值噪声负值放行两项测试）
- node tools/validate-sigma.mjs：15/15；node tools/build.mjs：SYNTAX_OK

### 文件
- 修改：parts/03b_cube.js、tools/validate-cube.mjs、index.html（组装产物）

---

## [v2.0.0] — 2026-08-31 · Quantum Data：真实电子密度 Cube 导入

### 新增功能
- **Quantum Data 导入入口**：底部工具区新增独立圆形入口（紫色原子图标，Lucide Atom，ISC），与创造模式并列；打开与现有深色玻璃面板一致的导入面板（拖放 / 选择文件，仅接受 `.cube` / `.cub`，本地浏览器解析，不上传、不落盘）
- **Gaussian Cube 解析器**（`parts/03b_cube.js`，纯 JS 无 THREE/DOM 依赖，Node 可直接校验）：
  - 读取两行注释、原子数/原点、三个网格轴、原子列表、体素标量值；任意空白/科学计数法/任意换行/CRLF
  - 原子单位（bohr）→ Å（×0.529177210903，CODATA 2018），统一按网格中心居中
  - 完整三轴仿射变换（不假设正方体、不以原点为中心），三线性插值采样
  - 集中配置限制：文件 ≤ 64 MB、体素 ≤ 4,000,000（面板明示）
  - 明确拒绝：负原子数/DSET_ID、多数据集/多轨道合并（提示在 Multiwfn 单独导出）、非法头部、NaN/Infinity、整体非正密度、体素数不匹配、超限；兼容 Multiwfn「数据集计数 1」前缀
- **真实密度驱动粒子云**：`CubeVolume`（原子/原点/三轴/尺寸/体素/采样/统计）→ 对数密度加权采样（核心与价层均可见）→ 复用现有粒子过渡、颜色 LUT、Bloom、画质切换
- **低密度截断双保险**：`cutoff = max(95% 总质量阈值, 0.1% × 峰值)` —— 松包围盒/非零背景不再弥散（回归测试覆盖）
- **导入模式 UI**：状态机 idle → reading → validating → ready → applying → applied / error；元数据显示文件名/原子数/网格/Voxel/空间范围/单位；图例标注 `Imported electron density` + 文件名 + 数据源
- **数据源隔离**：导入模式下 Total/Inductive/Resonance、官能团替换、Explain 禁用并说明原因；点分子芯片/创造模式/图例链接均可一键退出回半定量模式（恢复原分子与模式）
- **安全回退**：元素表未覆盖的原子中性显示（`elementInfo`），视觉单键按共价半径推断（不声称是 QM 键级），未知元素不崩溃

### 修复
- 导入面板错误状态框不显示错误文本（错误消息只出现在状态行）→ 已写入错误框
- 电子云弥散：纯 95% 质量截断在背景质量 ≥ 5% 时跌破背景、保留整盒噪声 → 增加 0.1%×峰值下限；颜色缩放从 `log1p(ρ)/log1p(ρmax)` 改为以截断阈值为 0 的对数重映射（包络可见），采样权重改为对数密度加权

### 验证
- `node tools/validate-cube.mjs`：39/39（最小有效 Cube / 非零原点 / 科学计数法 / 非法体素数 / 多数据集拒绝 / 单位与数组尺寸 / 端到端苯密度场 / 松盒不弥散回归）
- `node tools/validate-sigma.mjs`：15/15（半定量 σ 模型回归，不受影响）
- `node tools/build.mjs`：SYNTAX_OK（10 分片组装）

### 文件
- 新增：`parts/03b_cube.js`（Cube 解析/采样）、`parts/06b_cube_ui.js`（导入面板）、`tools/validate-cube.mjs`（Node 校验）
- 修改：`parts/01_head.html`、`parts/03_core.js`、`parts/05_render.js`、`parts/06_ui.js`、`parts/07_main.js`、`tools/build.mjs`、`index.html`（组装产物）、`docs/REFERENCES.md`（Resource 26–30）、`README.md`

---

## [v1.0.0] — 2026-08-30 · Electron Cloud 半定量电子效应可视化（基线）

- GPU 粒子电子云（THREE.Points + ShaderMaterial + UnrealBloomPass，4000–300000 粒子平滑流动，分帧异步计算）
- 化学引擎：Hammett σ / Taft σ_I·σ_R / Yukawa–Tsuno σ⁺·σ⁻ 推-拉增强，密度因子 = exp(−K·Σσ)
- 电子密度着色：36³ 体素网格 + 对数压缩，Plasma/Inferno/Viridis/Cool-Warm/Cyan Glow 色图
- σ 骨架电子流（跨原子沿键路径流动）、官能团取代（11 基团）、创造模式（六方碳架 + Hückel 芳香化 + canonical SMILES 识别 + 力松弛嵌入）、碳架本征密度基线（Hinze–Jaffé + Pauling）
- 移动端适配（响应式布局/触摸/默认低档）、崩溃自愈（LITE 档）、Safari 极简档（#ifdef SIMPLE）、three.js 多 CDN 回退
- 验证：`tools/validate-sigma.mjs` 15/15

> 基线功能详细说明见 `README.md` 与 `docs/RESEARCH.md`；全部复用资源与许可证见 `docs/REFERENCES.md`。
