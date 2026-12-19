# Undrawer

*Undrawer your old phone.*

Turn an old Android phone into a live panel for your computer. A small Python
server runs on the computer; the phone opens it as a full-screen web app over
USB (`adb reverse`), so the phone sees it as `localhost`.

## Setup

Prerequisites — installed on the computer, not bundled with the project:

- **Python 3** (currently standard library only).
- **adb** (Android Platform Tools), to reach the phone over USB:

  ```bash
  brew install android-platform-tools
  ```

Python dependencies live in a local virtual environment (gitignored):

```bash
python3 -m venv venv
source venv/bin/activate
# later: pip install <package> && pip freeze > requirements.txt
```

## Run

```bash
source venv/bin/activate
python3 server/app.py
```

Serves `web/` on `http://127.0.0.1:8000` (localhost only) — open that on the
computer. To use the phone, connect it over USB and tunnel:

```bash
adb reverse tcp:8000 tcp:8000
```

then open `http://localhost:8000` in the phone's browser.

## Layout

```
server/            Python side (runs on the computer)
  app.py             entry point: serves web/, later the WebSocket
  actions.py         the approved action list (only these names are accepted)
  adapters/          OS-specific code, isolated
    base.py            interface every OS implements
    macos.py           Spotify via osascript, stats via psutil, mic detection
web/               the phone screen (plain HTML/CSS/JS, served statically)
  index.html
  css/
  js/
    main.js          boot: load theme + layout, place widgets, open socket
    widgets/
      index.js         registry: layout "type" string -> widget module
      clock.js         first widget
  themes/            how it looks   (one JSON per theme)
  layouts/           which widgets, order, size   (one JSON per layout)
  assets/fonts/      Inter + Poppins (stored locally, never from the web)
design/            screenshots and sketches
```

See [CLAUDE.md](CLAUDE.md) for the full design, rules, and build order.
