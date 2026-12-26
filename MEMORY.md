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
  tag, README/CHANGELOG updates. Remote: `ZimoZhang1216/electron-cloud`.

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

- Quantum Data: Gaussian cubegen MO output uses negative NAtoms and an `NMO MO(1)…` record after the atom list. NMO=1 is one orbital (valid scalar field) and must not be rejected as multi-dataset; NMO>1 is rejected with a single-orbital export hint. Keep the Multiwfn dataset-count prefix logic separate.

- Release checks: sigma 15, Cube 91, crystal 22; engine 18 including opt-in
  real-model inference; engine-UI 23. Focused browser checks cover FCC mirror
  selection, composition, reset, full-screen switching and narrow layouts.
- Quantum Data 「夸张电子效应」 is display-only: `cubeUI.emphasis` 0 = real density
  (w = ln(ρ/ρcut) sampling); >1 = w^k sampling CDF from `buildCubeEmphasis`.
  Color quantiles stay the real `vol.rhoCDF`, and volume data/atoms/cutoff are
  never mutated. Each new import resets to real; isSigned orbital ignores it.
  Legend/meta must say 仅视觉 · 非定量. validate-cube 91/91 adds 7 assertions.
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
