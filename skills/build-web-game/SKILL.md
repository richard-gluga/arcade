---
name: build-web-game
description: >-
  Builds zero-install instant-play browser games (pure HTML5/Canvas/WebGL2
  under engine.type "web-static", or Godot 4 WebGL2 exports) that run offline
  inside the storefront's strict Content-Security-Policy sandbox. Activate when
  creating a web-based game or adding browser play support to an existing game.
---

# Building Instant-Play Web Games

Web games on the storefront run inside a cross-origin `<iframe sandbox="allow-scripts allow-pointer-lock">` with a strict offline header:

```http
Content-Security-Policy: default-src 'self' blob: data:; connect-src 'none';
```

Every web game must boot instantaneously with **zero external CDN links, zero analytics/ad requests, and zero pre-minified opaque bundles** committed to git.

## 1. Two Supported Web Paths

### Option A: Pure HTML5 / Canvas / WebGL2 (`engine.type: "web-static"`)
- Place readable, unminified source files directly in `games/<id>/` with `index.html` as `engine.entry` (see [index.html.template](./resources/index.html.template)).
- Bundle any small libraries or fonts locally inside `games/<id>/` along with their open-source license files—never load scripts or Google Fonts over `https://`.
- Keep total asset weight lean (`< 15 MB` ideal for sub-2-second instant launch).

### Option B: Godot 4 Web Export (`engine.type: "godot"` with `"web"` in `platforms`)
- Ensure all shaders and rendering paths work under Godot's **Compatibility (`gl_compatibility` / WebGL 2)** renderer.
- Export in **single-threaded** WebGL 2 mode (default in Godot 4.3+) so the game plays immediately across desktop and mobile browsers without requiring `SharedArrayBuffer` cross-origin isolation headers.
- Do **not** commit exported `.wasm` or `.pck` binaries to git; CI compiles them cleanly from `games/<id>/project.godot`.

## 2. Input, Framing & Save Requirements

1. **Multi-Input Parity:**
   - Support **Keyboard** (`WASD` + `Arrow` keys, `Space`/`Enter`, `Esc`/`P` to pause) **and** standard **Web Gamepad API** (`navigator.getGamepads()`, standard mapping: `buttons[0..3]` diamond, `buttons[4..7]` shoulders/triggers, `buttons[12..15]` D-pad, `axes[0..1]` left stick).
   - If `"web-mobile"` is listed in `manifest.devices`, provide touch or responsive on-screen controls and avoid hover-only interactions.
2. **Responsive Aspect Framing:**
   - Letterbox or dynamically expand around a clean reference canvas (e.g. `1280 × 960` or `1280 × 720`), scaling cleanly via `devicePixelRatio` and handling `window.resize` + `visibilitychange` (auto-pausing audio and gameplay when the browser tab loses visibility!).
3. **Audio Unlock & Local Saves:**
   - Resume `AudioContext` on the first user keydown, gamepad button press, or pointer tap.
   - Namespace `localStorage` keys with `arcade.<id>.*` wrapped in `try/catch` so strict privacy browsers without storage access still run the game without throwing uncaught exceptions.

## 3. Verification Steps

1. Include an automated headless check in `games/<id>/tests/check.sh` (e.g. Node/Playwright syntax & boot check for `web-static`, or headless Godot check for `godot`).
2. Run `python3 ./build/validate_repo.py <id>` to verify zero external `<script src="https://...">`, `fetch()`, `WebSocket`, or banned binary blobs exist.
