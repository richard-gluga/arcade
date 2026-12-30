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
   - **Shared arcade toolbar.** The host reserves its own row above the game. Use the entire frame for play. Never subtract a second toolbar height, overlap the parent, or pad a particular HUD corner for the site. Read the game container’s actual width and height on every resize. Respect device safe areas in standalone mode.
   - Test the top corners, centre counters, pause, settings and back controls in a live round. Include a short landscape viewport and a portrait phone. For example, preview a 390 × 844 phone with a 390 × 800 play area and a 720 × 360 phone with 720 × 326 available. The row can wrap or change height. Let Tab and Shift+Tab leave the game, keep focus visible and preserve the game’s own Escape action.
3. **Audio Unlock & Local-First Saves:**
   - Resume `AudioContext` on the first user keydown, gamepad button press, or pointer tap.
   - Persist progress via the shared public SDK [`../../sdk/arcade-sdk.js`](../../sdk/arcade-sdk.js) (or `arcade.<id>.*` keys wrapped in `try/catch`) so strict privacy browsers without storage access still run the game without throwing uncaught exceptions.
   - Serve from the **repository root** during local playtesting (`python3 -m http.server 8000` -> `http://127.0.0.1:8000/games/<id>/`) so relative imports to `../../sdk/arcade-sdk.js` resolve identically locally and on the storefront sandbox.

## 3. Cloud Saves, Top-100 Leaderboards & Bounded Event Tracking (`sdk/arcade-sdk.js`)

Public web games run inside a zero-network, cookie-less sandbox (`connect-src 'none'`) and **must never** call `fetch()`, `WebSocket`, `window.parent`, or embed external analytics scripts. Instead, import [`../../sdk/arcade-sdk.js`](../../sdk/arcade-sdk.js) (see [sdk/README.md](../../sdk/README.md) and [main.js.template](./resources/main.js.template)):

1. **Cloud Saves (`createGameSaves`):**
   - Provide a deterministic `validate(state)` predicate (plain JSON object, bounded arrays/numbers, `version` integer) and a conflict-safe `merge(cloudState, localState)` function that retains the higher personal records via `Math.max`.
   - Call `await saves.open(initialState)` at startup and `await saves.stage(state)` on meaningful checkpoints (level clear, upgrade, game over, pause)—**never** call `saves.stage()` every animation frame.
   - Guests save automatically in `localStorage` (`arcade.<id>.<slot>`); signed-in verified players get automatic multi-device Cloud Save sync mediated by the storefront host without exposing tokens or user IDs to game code.
2. **Top-100 Leaderboards (`createGameScores`):**
   - Pass `{ saves, isPlaying, sample: () => ({ highScore: state.records.highScore }) }` where keys match `manifest.json` -> `cloud.leaderboards[].field` (non-negative safe integers bounded by `max_value`).
   - Personal bests are monotonic—resetting a save slot clears campaign progress while preserving earned leaderboard records.
3. **Closed-Enum Gameplay Events (`createGameAnalytics`):**
   - Call `analytics.loaded()` once initial boot finishes, `analytics.start(mode)` when a run starts, `analytics.end(outcome, score)` (`'won' | 'lost' | 'completed' | 'quit'`) when a run ends, and `analytics.track('game_action', { action, value })` for key milestones.
   - Only exact lowercase enum slugs declared in `manifest.json` -> `cloud.events` (`modes` and `actions`) and safe integers are accepted; free-form text, URLs, emails, and nested objects are dropped automatically.

## 4. Verification Steps

1. Run `node --check` on each module, check offline behavior and include `node --test` cases in the game. In community submissions, keep any custom shell runner local and leave existing host scripts unchanged.
2. When updating an existing game, bump `manifest.json` -> `version` and prepend a succinct release entry to `manifest.json` -> `changelog`.
3. Run `python3 ./build/validate_repo.py <id>` to verify manifest schema, version bump, `changelog`, `cloud` bounds, and asset hygiene pass with `0` errors.
