# Crystal Lab local engine

This is a loopback-only local service for the Crystal Lab fullscreen workspace. It reads
structures from JSON text, uses ASE with the real MACE-MPA-0 model, and never
uploads a structure or accepts filesystem/model paths through its API.

## One-click start (macOS / Linux / Windows)

Two thin entry points share one Python launcher, `tools/start_crystal_lab.py`; the
Crystal Lab panel button “一键部署引擎…” links both and prints the command that matches
the reader's platform.

| Platform | Entry point | Notes |
|---|---|---|
| macOS / Linux | `tools/启动晶体实验室.command` | bash; double-click in Finder on macOS. Offers `brew install python@3.12` when no suitable Python exists. |
| Windows | `tools/start-crystal-lab.bat` | ASCII-only batch wrapper (cmd reads `.bat` in the OEM code page). Finds Python 3.10–3.12 via the `py` launcher, otherwise runs `winget install -e --id Python.Python.3.12`, then calls the shared launcher. |

```bash
bash "tools/启动晶体实验室.command"          # prepare runtime, start 8080 + 8765, open the browser
bash "tools/启动晶体实验室.command" status   # report engine and preview state
bash "tools/启动晶体实验室.command" stop     # stop the engine and preview this script started
rem Windows: start-crystal-lab.bat [start|status|stop] [--no-open] [--no-hold]
```

The runtime is created outside the repository — `$HOME/.cache/electron-cloud-crystal`
on macOS/Linux, `%LOCALAPPDATA%\electron-cloud-crystal` on Windows, both overridable
with `ELECTRON_CLOUD_CRYSTAL_HOME`. The launcher installs `requirements.txt`, starts
both loopback services, waits until `/v1/health` reports `ready` and opens the browser.
The first run downloads the MACE-MPA-0 weights and can take minutes;
`ELECTRON_CLOUD_CRYSTAL_READY_TIMEOUT` changes the wait. Logs and PID files live in
`<runtime>/run/` and nothing is written into the repository. `stop` terminates only the
processes this launcher recorded and never an unrelated process holding the port (it
re-checks the process identity first). The launcher needs Python 3.10–3.12; the pinned
`torch==2.5.1` / `mace-torch==0.3.16` currently publish no 3.13+ wheels.

## Install outside the served project

Use Python 3.12 and keep both packages and model cache out of this repository:

```bash
RUNTIME_DIR="$HOME/.cache/electron-cloud-crystal"
python3.12 -m venv "$RUNTIME_DIR"
"$RUNTIME_DIR/bin/python" -m pip install -r crystal-engine/requirements.txt
```

### Windows manual steps

PowerShell, from the repository root (the `py` launcher ships with the python.org
installers; with a Microsoft Store Python use `python`/`python3` instead):

```powershell
py -3.12 -m venv "$env:LOCALAPPDATA\electron-cloud-crystal"
& "$env:LOCALAPPDATA\electron-cloud-crystal\Scripts\python.exe" -m pip install -r crystal-engine\requirements.txt
# terminal A - static preview (the engine only accepts this origin)
& "$env:LOCALAPPDATA\electron-cloud-crystal\Scripts\python.exe" -m http.server 8080 --bind 127.0.0.1
# terminal B - engine
& "$env:LOCALAPPDATA\electron-cloud-crystal\Scripts\python.exe" crystal-engine\server.py
```

Then open `http://127.0.0.1:8080/index.html`. `tools/start-crystal-lab.bat` performs
exactly these steps automatically. Windows has not been exercised on real hardware by
the maintainers: `crystal-engine/server.py` uses no POSIX-only APIs and both pinned
packages publish Windows CPU wheels, but the first `pip install` (PyTorch, e3nn and
friends) and the MACE weight download are untested there. If a Windows step fails,
report the `status` output and `<runtime>\run\engine.log`.

MACE downloads its public model weights into its user cache on first use. The
model can take a short time to report `ready`; `GET /v1/health` reports
`loading` or a safe load error while that happens.

## Run

Start the static preview on port 8080, then in a separate terminal run:

```bash
$HOME/.cache/electron-cloud-crystal/bin/python crystal-engine/server.py
```

The engine binds only to `127.0.0.1:8765`. It accepts browser origins
`http://127.0.0.1:8080` and `http://localhost:8080`; use `--allow-origin` for
an explicit additional local preview origin. Requests with another `Host` or
`Origin`, mutations without `application/json`, and JSON bodies over 2 MiB are
rejected. A page served from a hosted origin (for example GitHub Pages) or opened
as `file://` is therefore rejected too, even when the engine runs on the same
machine; open the local preview at `http://127.0.0.1:8080` instead.

## API

- `GET /v1/health` returns model identity/status and supported elements.
- `POST /v1/relax` accepts `{structure,settings}` and returns `202 {id}`.
- `GET /v1/jobs/:id` returns job progress and the completed result.
- `DELETE /v1/jobs/:id` requests cancellation.
- `POST /v1/import` accepts `{format:'cif'|'vasp'|'extxyz',text}` and returns
  ASE-parsed structure JSON.

Coordinates and cell row vectors are Å; energy is eV; force is eV/Å; stress is
GPa. At most one real relaxation runs at a time; only eight terminal jobs are
retained. Cell relaxation uses ASE's `FrechetCellFilter` and converts the
requested GPa scalar pressure to ASE units.

`model.sha256` is a deterministic SHA-256 of the parameters and buffers on the
loaded calculator. It identifies the weights actually used; it is not a hash of
an arbitrary cache filename.

## Tests

```bash
$HOME/.cache/electron-cloud-crystal/bin/python -m unittest discover -s crystal-engine -p 'test_engine.py' -v
```

The test calculator is used only in the unit suite to exercise ASE's optimizer
and cancellation path. It is never reachable through the service CLI; normal
service execution fails explicitly if MACE cannot load.

Include the real cached model in the release check:

```bash
RUN_REAL_MACE=1 $HOME/.cache/electron-cloud-crystal/bin/python -m unittest discover -s crystal-engine -p 'test_engine.py' -v
```

The 18-test suite includes the opt-in real-model test; without this flag one
test is skipped. Initial package/model downloads need network access and may
take several minutes. Normal inference runs locally once the model is cached.

## Scientific scope and reproducibility

The service explicitly selects `medium-mpa-0` (MACE-MPA-0), CPU, float64 and
four PyTorch threads. Direct dependencies are pinned in `requirements.txt`;
transitive dependencies are not locked. The supported element list comes from
the loaded calculator and does not imply validated accuracy for every alloy.
Validate research results for the specific composition and phase against
appropriate DFT or experimental references.

The API structure is `{cell, pbc, atoms}` with row-vector cell coordinates;
each atom has `{id, element, position, site}`. Boundary images in the viewer
are display-only and never sent as extra atoms. Completed results contain
`initial`, `final`, `frames`, energies, forces, stress, convergence, settings,
units and model provenance. Frames are optimizer iterations, not a physical
trajectory. The frontend removes homogeneous cell deformation and a common
translation when reporting internal displacements.

Use the frontend's project JSON to retain the entire result. Extended XYZ
contains the current independent atom positions and lattice, without the full
optimization history. Closing/reloading the page does not provide automatic
project persistence; cancelling the native save panel does not save a file.

## Dependencies and citations

- MACE code and MACE-MPA-0 weights: MIT; [model source and citation](https://github.com/ACEsuit/mace-foundations).
- ASE 3.29.0: LGPL-2.1-or-later; [ASE source](https://gitlab.com/ase/ase).
- PyTorch: BSD-3-Clause; [license](https://github.com/pytorch/pytorch/blob/main/LICENSE).

These dependencies and model weights are installed separately and are not
vendored in this repository. See [all references](../docs/REFERENCES.md).
