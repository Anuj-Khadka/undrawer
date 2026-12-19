# Undrawer — build documentation

A plain-language log of what we build, step by step: what we did, how we checked
it, and anything surprising or worth remembering. Newest entries at the bottom.

> This is the "how we got here" notebook. The design and the hard rules live in
> [CLAUDE.md](CLAUDE.md); this file is the running story and the lessons.

---

## Legend

- ✅ done and checked
- 🔲 planned / in progress
- 💡 something we learned
- ⚠️ a gotcha / surprise
- 📝 a decision worth remembering

---

## Decisions locked in

A quick reference so we don't re-argue settled choices.

| Area | Decision | Why |
|---|---|---|
| Frontend | Plain HTML / CSS / JS, no framework | Learning goal; rule 1 (no CDN/build); light on old phones; fits runtime theming |
| App feel | One page load, then DOM swaps + a WebSocket | Seamless, no reloads; React would add a toolchain for the same result |
| Grid | 8 columns × 4 rows per page | Landscape ~2:1 → near-square cells (circular gauges stay round); more content via scroll-snap *pages*, not more rows. Weighed 8×6, rejected (wide cells, smaller tiles). |
| Tile sizes | Whole cells: 1×1, 2×1, 1×2, 2×2, 4×2 … up to 8×4 | Integer cells only; 1×1 is the floor |
| Widget sizing | Each widget renders in tiers (compact → standard → expanded) via CSS container queries | One widget, many sizes, no JS size-branching |
| Widget contract | A module exports `meta` + `mount(tile, ctx)` → `{ update, destroy }` | Every widget looks the same; the placer treats them uniformly |
| Separation | theme (look) · layout (which widgets + sizes) · widget (code) kept apart | Swap a theme or layout without touching widget code |
| Theming | Colors come from CSS variables set from the theme JSON | Runtime theme swap, no rebuild |
| Scrolling | One axis per layout (vertical OR horizontal), hard snap | iPhone Control-Center feel; no disorienting 2D paging |
| Navbar | Removed — one scrolling dashboard instead of four menu screens | Simpler; reclaims screen width for the grid |
| Security | Server binds to `127.0.0.1` only | Rule 2 — nothing on the LAN can reach it |
| Phone link | USB via `adb reverse`; the phone sees it as `localhost` | Secure, and Chrome treats localhost as safe (installable, fullscreen) |
| Environment | Python deps in `venv/`; native tools (adb) via Homebrew | Containment + reproducible via manifests, not committed binaries |

---

## Build log

### Step 1 — Project skeleton ✅

- Scaffolded the folder tree (`server/`, `web/`, `themes/`, `layouts/`, `design/`) with empty stub files, plus `README.md`.
- 📝 Empty folders need a `.gitkeep`, or git won't track them.
- 💡 "In the folder" ≠ "in git": `venv/` lives in the project but is gitignored. Reproducibility comes from manifests (`requirements.txt`, a documented prerequisite list), not from committing binaries.

### Step 2 — Clock in the computer's browser ✅

**The server — `server/app.py`**
- A tiny static-file server using only Python's standard library, serving the `web/` folder.
- Bound to `127.0.0.1`, port `8000`.
- Run with `python3 server/app.py`. This is our single launcher and will grow over time (adb, then the WebSocket).
- ⚠️ `python3 -m http.server` binds to `0.0.0.0` (every interface) by default — anyone on the Wi-Fi could reach it. Writing our own server lets us bind to `127.0.0.1` and keep rule 2.
- 💡 `SimpleHTTPRequestHandler` takes a `directory=` argument; pass it with `functools.partial` because `HTTPServer` constructs the handler itself. Compute the `web/` path from `__file__` so it works no matter which folder you run from.

**Rule-2 check ✅**
- `http://127.0.0.1:8000` on the Mac → page loads.
- `http://<mac-LAN-IP>:8000` from the phone over Wi-Fi → **refused**. The refusal is the pass: the LAN cannot reach the server.

**The clock widget ✅**
- `web/js/widgets/clock.js` — our first contract widget: `meta` (`sizes`, `minSize`, `subscribes: []`) + `mount(tile, ctx)` that paints the time, ticks with `setInterval`, and `clearInterval`s in `destroy`.
- `web/js/main.js` — minimal boot: imports the clock and mounts it into `#app` with a stub `ctx`. This file becomes the real placer at step 4.
- `web/index.html` — `#app` container + `<script type="module">`.
- Verified: ticking time at `http://127.0.0.1:8000`.
- 💡 Writing it to the widget contract from day one means the clock needs zero changes when the grid and the socket arrive.

### Step 3 — Clock on the Pixel over USB ✅

- 💡 The phone does **not** use the Mac's IP. `adb reverse tcp:8000 tcp:8000` tunnels the phone's own `localhost:8000` down the USB cable to the Mac's `127.0.0.1:8000`, so on the phone you open `http://localhost:8000`.
- This is why rule 2 (localhost only) and phone access don't conflict: over USB, the phone *is* localhost.
- Installed `adb` via Homebrew (`brew install android-platform-tools`) → adb 1.0.41 at `/opt/homebrew/bin/adb`.
- Enabled USB debugging, authorized the Mac, ran `adb reverse tcp:8000 tcp:8000`, opened `localhost:8000` in the Pixel's Chrome → **ticking clock on the phone.** ✅
- ⚠️ Big time-sink: the connection kept flaking — `adb devices` found the phone, then dropped it, and the phone reported it "could not switch" USB roles. Cause: **lint packed into the Pixel's USB-C port** (it had been sitting in a drawer). Cleaning the port fixed it.
- 💡 Lessons from the flake:
  - The iPhone USB-C cable carries data fine (USB 2.0) — the cable type was never the problem.
  - "Detected, then drops" = a physical/contact problem, not software. On an old phone, **clean the USB-C port first.**
  - Turn on **Stay awake** (Developer options) so the phone doesn't sleep and reset the USB mode.
  - The reverse tunnel is per-connection: re-run `adb reverse tcp:8000 tcp:8000` after each replug or adb restart.

### Step 4 — The grid, widget sizes, and snapping pages 🔲 (in progress)

- Grid locked at **8×4** (reasoning in the decisions table).
- 📝 Moved `themes/` and `layouts/` under `web/` → `web/themes/`, `web/layouts/`.
- 💡 The server serves only the `web/` folder, so that's all the browser can fetch. The theme and layout JSON are read **only by the browser** (the server never touches them), so they belong with the other client assets under `web/`. Serving files from outside the web root would risk exposing `server/` over HTTP — not worth it.
- Theme wiring: `web/themes/silver-dark.json` holds colors/font/radius as tokens → `main.js` fetches it and sets each as a CSS variable on `:root` → `web/css/app.css` (next) styles against those variables.
- Still to do: self-host Inter; then the 8×4 grid, placement rule, tile sizes, and scroll-snap pages (`main.js` becomes the real placer).
