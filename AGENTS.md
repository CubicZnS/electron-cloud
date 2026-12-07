# Electron Cloud project instructions

## Architecture

- Edit source fragments in `parts/`; run `node tools/build.mjs` to regenerate
  `index.html`. The HTML is a distributable artifact, not a separate source.
- Keep the existing molecular/creator/Cube flows isolated from Crystal Lab.
  Crystal Lab owns its DOM, state, renderer and local API requests. The molecular
  render loop only checks `CrystalLab.isOpen()` to pause while the lab is open.
- Crystal structures use Cartesian angstrom positions, three row-vector cell
  vectors, explicit periodic axes and stable independent atom IDs. Display
  mirrors must never enter calculation or export atom lists.
- Preserve the full-screen Crystal Lab entry beside the two existing bottom
  entries. Match existing Chinese UI, dark colors and three.js assets.
- α-H acidity is a pure model in `parts/03e_acid.js` (no DOM/three.js),
  rendered/UI-wired from `05_render.js` / `06_ui.js`. Literature anchors and
  correction pairs live in `docs/ALPHA_H_ACIDITY.md`; keep the water-phase
  scale, missing-data handling and non-quantum labels explicit. New carbonyl
  fragments are data-only via `GROUP_KEYS`, not preset molecules. The feature
  is disabled automatically in imported Cube mode.
- Global visual system is **AXON layout + Cyan Glow**: pure black, system monospace, 1px `#2a2a2a` lines, square controls, `#7fe7ff` accent (v2.12.3; earlier purple is historical). The course hub, lesson rail, free lab, creator/Quantum panels and **Crystal Lab** all use the same tokens; never reintroduce a separate cyan/glass Crystal Lab skin. Element/atom colours and scientific colormaps remain data, not theme.
- The teaching shell is isolated in `parts/06d_classroom_ui.js` (runtime DOM/CSS)
  with lesson content as pure data in `parts/02b_classroom_lessons.js`. It may
  restyle/reparent existing chrome, but must not change molecular, Cube or
  Crystal calculation/render pipelines. Default route is the course hub;
  `?free=1`, `?lesson=<id>` and `?acid=<key>` bypass it. Keep course numbers,
  σ/pKa values and the semiquantitative boundary in sync with `docs/CLASSROOM.md`,
  README and CHANGELOG. The α-H lesson may focus the creator panel but must keep
  the non-quantum label visible.
- Prototype geometry (1–3 element roles: A, A/B, A/B/C) belongs in
  CrystalCore; named parameter seeds belong in `parts/03d_crystal_templates.js`,
  assembled immediately after the core. Keep their starting-guess status and
  geometry references explicit; verify site ratios and periodic coordination
  when adding a prototype.

## Commands

```bash
python3 -m http.server 8080 --bind 127.0.0.1
node tools/build.mjs
node tools/validate-sigma.mjs
node tools/validate-cube.mjs
node tools/validate-crystal.mjs
node tools/validate-engine-ui.mjs
node tools/validate-acid.mjs
node tools/validate-classroom.mjs
```

The build performs a JavaScript syntax check. There is no separate lint or
TypeScript pipeline: the frontend uses plain JavaScript without npm dependencies.
Run focused browser checks for rendered changes. Local engine setup and tests
are documented in `crystal-engine/README.md`; release checks should include
the real-model opt-in test when its runtime/cache is available.

## Scientific and security rules

- Distinguish the organic semiquantitative model, imported quantum fields and
  learned-potential structural relaxation in both docs and UI.
- Do not manufacture electron density from a mechanical potential, infer
  validated alloy accuracy from element coverage, or label relaxation energy
  as defect formation energy. Visual interpolation is not molecular dynamics.
- Validate user files and HTTP inputs. Keep the engine loopback-only; never
  add arbitrary filesystem paths, model downloads or shell execution to its API.
- Python environments, model weights, test exports and credentials stay outside
  the served project and Git. Never read or record secret values.
- Preserve unrelated `sample-cubes/` data; do not stage it with blanket Git adds.

## Documentation and releases

- Maintain README, CHANGELOG, research/reference docs and MEMORY for relevant
  changes. Explain additional runtime requirements and known verification gaps.
- Follow documented SemVer: compatible features increase the minor version;
  fixes increase the patch version. Existing releases use version-prefixed
  commits on `main` and lightweight `vX.Y.Z` tags.
- Commit/push only when the user explicitly authorizes them. Preview approval
  can be followed by the authorized release without another confirmation.
- Keep changes scoped; do not switch branches, rewrite history or overwrite
  unrelated work. Run `git diff --check` and inspect the exact staged files.
