# Classic Solitaire

Tabletop · Classic Klondike — Draw 1 & 3 · Vegas · 12 decks · Bouncing finale.

The timeless Windows desktop card table recreated down to the emerald felt, crisp 71:96 court cards, 12 nostalgic card backs, Draw 1, Draw 3, Vegas scoring, outline dragging, and the iconic bouncing card trail victory cascade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.solitaire.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/solitaire/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/solitaire
```

---

# Classic Solitaire

A faithful browser recreation of classic Windows Klondike Solitaire (`sol.exe`), built for the More AI Slop arcade.

## Features
- **Classic Windows Chrome & Emerald Felt**: Authentic beveled title bar, `Game` / `Help` dropdown menus, classic sunken status bar (`Score`, `Time`, `Moves`), and crisp high-DPI vector/pixel-styled playing cards (`71:96` aspect ratio).
- **12 Classic Card Backs**: Selectable in `Game → Deck…` — Blue Crosshatch, Red Crosshatch, Teal Fishes, Blue Fishes, Haunted Castle, Palm Beach, Retro Robot, Red Roses, Seashells, Magician's Hand, Midnight Vines, and Royal Emerald — complete with subtle classic stock-pile micro-animations.
- **Full Klondike Rules & Modes**:
  - **Draw 1** and **Draw 3** (authentic 3-card horizontal waste fan).
  - **Standard**, **Vegas**, **Vegas Cumulative**, and **None** scoring rules, plus optional **Timed Game** (`-2` pts / 10s and classic `floor(700000 / max(30, sec))` time bonus).
  - **Outline Dragging** option, multi-step **Undo**, **Hint**, **Replay Deal**, **Double-Click / Right-Click** auto-foundation, **Auto-Complete**, and full **Keyboard** + **Touch** support.
- **Iconic Victory Cascade**: Completing all four foundations launches every card from Kings down to Aces in physics-driven bouncing arcs that stamp persistent card trails across the green felt!
- **Original Audio**: Warm procedural Web Audio parlour lounge soundtrack and realistic cardstock riffle/deal/flip/snap/bounce effects with saved mute and independent music/SFX sliders (`solitaire:audio:v1`).
- **Cloud Saves & Leaderboards**: Syncs active deal, options, card back, and statistics; automatically records signed-in bests across four leaderboards (`Standard · best score`, `Career · games won`, `Longest win streak`, `Vegas · highest bankroll`).

## Verification & Checks
- `npm test` — Klondike rules, scoring, Vegas limits, undo, hint, auto-complete, and save contract unit tests.
- `npm run check` — Syntax check, CSP check, save contract parity, and SDK vendor manifest verification.
- `npm run test:browser` — Desktop (`1280×800`), narrow portrait phone (`375×667`), and landscape phone (`667×375`) no-scroll layout, card interactions, dialogs, keyboard focus, audio diagnostics (non-silent RMS & non-clipping peak), mute/volume persistence, and real victory cascade trail rendering.
- `npm run test:cloud` — Local demo emulator verification of cloud save restore, all four automatic leaderboards with analytics declined, UI progress reset retaining account bests, and UID isolation.
