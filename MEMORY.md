# Project memory

## Architecture and release baseline

- Electron Cloud assembles `parts/` into a standalone `index.html`. The
  existing organic model remains semiquantitative; Quantum Data consumes
  externally calculated scalar Cube fields.
- v2.6.0 adds Crystal Lab as a parallel fullscreen workspace. User explicitly
  rejected a floating modal: retain full-screen presentation and exit/restore.
- Use existing three.js and element colors; avoid new frontend dependencies
  or unrelated changes to molecular, creator and Cube rendering.
- Release convention: version-prefixed commit on `main`, lightweight version
  tag, README/CHANGELOG updates. Remote: `CubicZnS/electron-cloud`.
- v2.11.0 adds the Electron Cloud Classroom shell and releases the α-H acidity
  feature: default course hub, 8 lessons / 24 steps / 24 checkpoints, projector
  mode and a responsive mobile lesson sheet. It adds no frontend dependency.
- v2.12.0 replaces the paper/copper shell with one global AXON skin (pure black,
  monospace, 1px lines; v2.12.3 accent is Cyan Glow #7fe7ff) across hub,
  lesson, free lab and Crystal Lab.

## Global AXON UI (v2.12.0)

- The AXON brief is used as a **visual system**, not literal content. Do not embed
  its AXON brand copy, four videos or external URLs; preserve the chemistry
  lessons, Chinese teaching copy and data sources. The particle cloud, hover ρ,
  mode switching and Crystal Lab remain the product.
- `parts/06d_classroom_ui.js` injects two CSS layers in order: the structural
  classroom CSS and the AXON override theme. Keep the theme at the end of the
  injected style so it wins over the earlier paper and Crystal Lab skins.
- Crystal Lab must never get a separate cyan/glass skin again. Its UI tokens are
  overridden in 06d; the 3D scene background is black (`05c_crystal_render.js`).
  Element/atom colours remain CPK data colours, not theme colours.
- Hub layout: left 320px scrolling cards with 10 filter tags; right 320–380px
  about column; 44px counter + projector top-right; the particle cloud sits
  behind both columns. `hubFilter` persists within a session; mobile hides
  cards/tags and uses `JUMP TO LESSON`.
- Camera framing: hub is shifted to ~56% (`-0.06w`); desktop lesson uses
  railWidth/2 (+189 with a tool panel); mobile lesson uses a 54dvh sheet with
  zoom 0.58 and a vertical view offset; mobile hub uses zoom 0.48 and raises the
  cloud above the about column.
- v2.12.3 switches the UI accent from purple #aa88ff to Cyan Glow #7fe7ff and
  the default electron-density colormap from `axon` to `ice` (Cyan Glow). The
  `axon` mono/lavender map remains selectable. Classroom step 3 has in-rail
  colormap chips for mobile.
- No new frontend dependency, font, image or video. The AXON fluid simulation and
  video cards are **not** implemented; document that gap honestly.

## v2.12.3 Cyan Glow

- Primary accent is Cyan Glow `#7fe7ff` (black text on filled controls); logo,
  tags, lesson rail, Crystal Lab, creator and Quantum Data all use it.
- Default density colormap is `ice` (Cyan Glow); `axon` mono/lavender remains
  selectable. AXON layout and all data logic are unchanged.

## v2.12.2 UI changes

- Removed the dark radial backdrop behind the hub `.ch-about`; the about text now
  sits over the particle field. The hub cloud is centred at 50% and fitted by the
  available column gap (desktop 1600 keeps the cloud clear of the right text).
- Added an explicit **EXIT CLASSROOM** button: `#chExit` in the hub top-right and
  `#tcExit` in the lesson topbar. `exitToFree()` handles both hub and lesson routes,
  saves `lastStep`, closes tool panels and restores the free lab.
- Mobile: hub exit is icon-only (40px), topbar exit stays visible in lesson mode;
  stage annotation labels hide at ≤1180px.

## v2.12.1 bugfixes

- Molecule rotation now orbits the **atomic-mass center of mass**, not world origin:
  `moleculeCenterOfMass()` lives in 03_core; `applyMol()` moves camera and
  `controls.target` by the COM delta; `resetStageView()` uses COM. Cube and
  Crystal Lab keep their own centered framing.
- α-H breathing halos are centered on the H atom (no C–H outward offset) and use
  depthTest:false so the pulse is not clipped by the H sphere. Diagnostics:
  `__APP.getMoleculeCenter()`, `getFocus()`, `getAcidHalos()`.

## Classroom decisions (v2.11.0)

- `parts/02b_classroom_lessons.js` is pure lesson data; `parts/06d_classroom_ui.js`
  injects the hub/rail/CSS at runtime and is initialized after the existing UI in
  `07_main.js`. Do not move computation, Cube or Crystal state into the classroom.
- The default route is the hub. `?free=1` (or `?classroom=0`) skips it,
  `?lesson=<id>` starts a lesson, and the existing `?acid=<key>` still bypasses the
  hub for α-H demos. Progress uses localStorage key `ec_classroom_v2` and can be
  reset from the hub.
- Lesson setup keys are deliberately narrow: molecule / mode / creator /
  creatorLoad / quantum / acidExample / info / crystal. Crystal lessons click the
  existing #crystalBtn and select a template; they do not add an engine API.
- Camera framing is a presentation view offset, not a model change: hub shifts
  the specimen right (-0.28w); desktop lessons centre it in the stage right of the
  rail (railWidth/2, plus 189 px when a tool panel is open); mobile lessons use
  the bottom-sheet layout with camera.zoom 0.58 and a vertical view offset.
- The mobile rail is a 54dvh bottom sheet under a 56px top bar; free mobile uses
  camera.zoom 0.7. Tool panels are full-width and above the rail on mobile.
- The α-H lesson adds `acid-focus` to the creator panel only while an acid example
  is active, hiding the empty 2D carbon canvas; the non-quantum label remains.
  Completion requires the final checkpoint to be correct.
- `tools/validate-classroom.mjs` checks version/README/CHANGELOG consistency, all
  lesson metadata, step/quiz counts, setup keys and actual molecule/fragment keys.
  Update `CLASSROOM_VERSION` and docs together when releasing.

## Crystal Lab decisions

- Periodic structures use row-vector cells and Cartesian Å coordinates, with
  stable IDs for independent atoms. B2 separates A and B sublattices. HCP uses
  a two-atom primitive parallelepiped; FCC uses the four-atom conventional cell.
- Boundary mirrors are presentation copies: FCC 1x1x1 has 14 displayed spheres,
  weighted as 8 corners/8 + 6 faces/2 = 4 independent atoms. Edges count 1/4;
  nonperiodic axes are not shared. Clicking/replacing any mirror changes its
  single source site. Calculation, composition and export never count copies.
- Display-only mirror membership uses a 0.25 Å slop (below the smallest sphere
  radius ~0.32 Å) so a relaxed/adopted structure whose atoms sit slightly off an
  ideal face keeps its closed-cell mirrors; genuinely interior atoms are never
  mirrored. Weights still sum to the independent atom count.
- The “生成” button beside lattice parameters rebuilds using current settings,
  removing doping/vacancies/results. It does not estimate an equilibrium
  lattice constant. The default 2.88 Å is a starting guess, not a universal value.
- Explicit model: MACE-MPA-0 (`medium-mpa-0`), CPU float64. Supported elements
  come from the loaded model; coverage does not guarantee system accuracy.
- Local ASE service defaults to 127.0.0.1:8765, preview to 127.0.0.1:8080.
  Runtime convention: `$HOME/.cache/electron-cloud-crystal`; weights stay in
  MACE's external cache. No Python environment or model is bundled in Git.
- Internal displacement comparison maps initial fractional coordinates into
  the final cell and removes common translation. Display copies stay paired
  to the initial structure through interpolation/amplification. These are
  comparison views, not physical trajectories.
- Same-composition energy differences are relaxation energies; no electronic
  density, defect formation energy or site preference is inferred from them.
- Full JSON projects retain structures, result, settings, history, frames and
  loaded parameter SHA-256. XYZ retains independent positions/lattice only.
- Deployment UX: a browser page cannot install Python or spawn a local process, so
  the panel button opens a wizard (copyable command, downloadable launcher, live
  diagnosis) rather than pretending to deploy. `tools/启动晶体实验室.command` is the
  real one-click path: runtime outside the repo, pinned deps, 8080 preview, 8765
  engine, wait for `ready`, open the browser; `status`/`stop` included, and `stop`
  kills only PIDs it recorded. A `no-cors` probe separates “engine not running”
  from “origin rejected” (403, invisible to a normal CORS fetch) and from a
  `file://` page; health polling is 12 s when ready, 6 s otherwise.
- Windows parity: `tools/start-crystal-lab.bat` is ASCII-only on purpose (cmd reads
  `.bat` in the OEM code page) and only locates Python 3.10–3.12 (winget fallback for
  `Python.Python.3.12`); all real logic lives once in `tools/start_crystal_lab.py`,
  which the macOS/Linux `.command` is a second entry point to. Runtime defaults differ
  by platform (`%LOCALAPPDATA%\electron-cloud-crystal` vs `~/.cache/electron-cloud-crystal`).
  `server.py` uses no POSIX-only APIs, but nothing Windows has run on real hardware —
  keep that gap explicit in README/CHANGELOG instead of implying it is verified.
- The public repo has GitHub Pages enabled and serving the repo root, so customers
  may open the hosted copy. That origin (like `file://` and any non-8080 port) is
  rejected by the engine — verified: `Origin: https://cubiczns.github.io` returns
  403. Hosted use is build/edit/export only; document that instead of widening the
  origin whitelist in `crystal-engine/server.py`.

## Validation and pitfalls

- Release checks: sigma 15, Cube 80, crystal 22, engine-UI 23, acid 26,
  classroom 7; engine integration includes opt-in real-model inference when the
  runtime and cache are available. Focused browser checks cover FCC mirror selection,
  composition, reset, full-screen switching and narrow layouts.
- Real B2 NiAl/Co fixed- and variable-cell runs converged; these are integration
  checks, not material-specific accuracy benchmarks.
- Reject partial-occupancy CIF rather than silently choosing a species.
- Retain DELETE body consumption so persistent HTTP connections parse the
  next request correctly. Keep explicit disconnected/lost-job handling.
- macOS native Save As repeatedly disabled Save during initial validation.
  Download initiation and full real-result JSON import passed; browser export
  to disk remains unverified. Do not claim “saved” merely after link activation.
- Before v2.6.0, `sample-cubes/` was unrelated untracked local data. Preserve it
  without adding the large dataset to the release.

## Sources

- Crystal templates: 232 named seeds in 23 families — elemental (FCC/BCC/HCP,
  diamond A4, graphite A9), binary AB/AB2/A2B (incl. pyrite C2, cuprite C3,
  CdI2 2H C6, corundum D51) and ternary (perovskite E21, spinel H11, calcite,
  zircon). Keep the catalog in `parts/03d_crystal_templates.js`; prototype
  geometry and role tables live in CrystalCore (03c). Roles run 1–3 element
  sites (A, A/B, A/B/C). Parameters are rounded starting guesses, not
  individually sourced experimental constants. See
  `docs/CRYSTAL_TEMPLATES.md` for AFLOW/COD geometry references, origin
  conventions and research limitations.
- Template load explicitly rebuilds a 1x1x1 cell; merely selecting a template
  does not mutate the structure. Preserve editable A/B/C sites (roles 1–3),
  c/a, internal u/z, generation reset and the calculation/import lock. No new
  engine API fields.

- Models: https://github.com/ACEsuit/mace-foundations
- ASE: https://gitlab.com/ase/ase
- Detailed attribution and licenses: `docs/REFERENCES.md`, resources 42–44.

## A-tier extensions (v2.8 preview)

- VASP output loop: Crystal Lab exports POSCAR/INCAR/KPOINTS for external DFT;
  resulting CHGCAR/CHG can be imported through Quantum Data (shared cube volume
  pipeline). Crystal Lab never computes electron density itself.
- Reference-state comparison (store a relaxed result, later same-supercell runs
  show ΔE eV/eV-atom, ΔV when both relaxed the cell) is MACE-approximate, never
  formation energy; differing atom counts force per-atom normalization with a note.
- Sublattice sweep relaxes a site fully replaced by each listed element serially,
  tabulates results and exports CSV; can stop after the current step.
- A 0-step converged result with |stress| > 2 GPa is flagged as a likely
  high-symmetry stationary point, not equilibrium.
- three.js addons loader now falls back per file across CDNs and reports any
  missing addon explicitly instead of failing silently.
- Remote moved to https://github.com/CubicZnS/electron-cloud.git

- Batch relaxation lives inside pane 02 (位点与掺杂): enter batch mode, multi-select
  atoms, two directions: A) many atoms -> one element (list multi-select, or Cmd/Ctrl click
  model atoms to add); B) one atom -> many elements (pick target atom + comma-separated
  list). Each round relaxes an independent experiment from the same seed structure; each finished run updates the
  main comparison panel like a single relax; results accumulate in a scrollable list
  with CSV export. Engine busy errors retry up to ~60 s. Whole-sublattice element-list
  scanning was removed in favour of this per-atom flow.
- Crystal viewport is now square (width min(100%, 100vh-128px), aspect-ratio 1/1) with
  the results/status bench on the right (up to 430px); side panes 320px; ≤900px stacks.

## α-H 酸性可视化（v2.11 preview）

- 功能在创造模式内嵌（`#creator` 内的 α-H 酸性区），三档可切换：① α-H 高亮 + 悬停 pKa；② 共轭稳定化箭头；③ 去质子化示意（隐藏真实 H + 幽灵 H⁺ + δ⁻；不改分子拓扑、不改粒子场）。导入模式（Cube）自动关闭并说明。
- 模型在 `parts/03e_acid.js`（纯 JS，无 DOM/three.js）：识别与 C=O / C≡N / NO₂ / 芳环相邻的 sp³ C–H；水相 pKa 锚点 + 可解释修正；非量子计算，水/DMSO 不换算；水相缺失数据只加宽区间不编数。文献表见 `docs/ALPHA_H_ACIDITY.md`，实现说明见 `docs/RESEARCH.md` §13。
- 新增羰基碎片 COCH₃/COOMe/CONH₂（PubChem 3D 提取，σ 常数来自 Hansch–Leo–Taft 1991 / Carey–Sundberg；σ⁺ 缺失时保守回退 = σ_p）；GROUP_KEYS 11→14；未新增预设分子。
- 验证：`validate-acid.mjs` 26/26（直接 vm 执行 03e_acid.js）；无头 Chrome 检查示例/三档/悬停/14 芯片/预设苯环挂 COCH₃→苯乙酮 18.3/苄位开关/移动端；默认 HIGH（160k 粒子 + Bloom）冒烟通过。触摸手感与真实 Cube 导入禁用流程未做浏览器验证。
- 注意：`tools/validate-engine-ui.mjs` 源码块内 scheduleHealth 会创建真实 setInterval，已补显式 process.exit 避免 Node 挂起；这是既有测试工具修复，不改变产品行为。
