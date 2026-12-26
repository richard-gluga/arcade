# SkySlice

Cut the night sky into smaller chambers and reveal the luminous twilight alpine lake behind them. Your beam grows simultaneously in two directions—seal both ends against chamber walls before an orb touches the live beam. Empty chambers dissolve into light; when both sides still contain orbs, the beam hardens into a new dividing wall.

---

## Visual Direction & Layout Brief

| Decision | Choice |
| :--- | :--- |
| **Player experience** | Within the first 5 seconds, the player sees dark indigo chambers masking a glowing twilight painting, moving hazard orbs with distinct silhouettes/rings, and a live dashed shot-forecast preview before committing a cut. |
| **Visual principles** | High-contrast figure/ground reveal (deep midnight board vs. saturated coral-gold/turquoise alpine lake beneath) and shape-coded hazard readability (crowned Titans, directional Charger chevrons, violet-pulsing Phantoms, twin-ring Splitters). |
| **Identity** | Crisp neon laser geometry (`#86faff` / coral-pink beam tips) framed by glassmorphic HUD bars (`Orbitron` display numerals + `Space Grotesk` readouts); avoids cluttered full-board particle noise over active orb trajectories. |
| **Camera & HUD layout** | Logical `960 × 600` playfield dynamically centered and aspect-fitted inside both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) viewports (plus auto-rotated `600 × 960` portrait on mobile) with top score/lives bar, board progress meter, and bottom Axis / Slow-Time / Crystal toolbar always visible without document scrollbars. |
| **Asset & license provenance** | Full-bleed twilight backdrop `assets/dusk.webp` prompt recorded in [ARTWORK.md](ARTWORK.md). Bundled open fonts `assets/orbitron-900.woff2` (`assets/orbitron-LICENSE`) and `assets/space-grotesk-{500,700}.woff2` (`assets/space-grotesk-LICENSE`). |
| **Quality & verification** | 120 Hz fixed-step simulation (`tick = 1/120s`) with cached offscreen canvas layers for 60 FPS browser rendering; respects `prefers-reduced-motion`. Verified headless unit tests (`./games/skyslice/tests/check.sh`) and Chromium captures at `1280 × 960` (`4:3`) and `1280 × 720` (`16:9`) with HUD active. |

---

## Modes & Scoring

| Mode | Goal | Scoring |
| :--- | :--- | :--- |
| **Ascent** | Clear 12 levels across four worlds (70%–84% capture goals; crowned Titan chamber `<= 12%` every 3rd board). | `50` pts per `1%` captured; chain `>= 5%` cuts up to `2×`. |
| **Infinite** | Start with 2 orbs, capture 70% to advance, adding `+1` orb per stage indefinitely (waves split above 64 orbs). | `50` pts per `1%` captured, up to `2×` chain, and `+250` per remaining heart on clear. |
| **Blitz** | Score as much as possible in 60 seconds of active play (`-3s` per broken beam). | Each 60% clear awards `+500` and deals a fresh board; chains carry up to `3×`. |
| **Star Hunt** | Collect every star across 8 constellations (bright rings mark direct beam hits). | `+600` direct beam hit, `+300` area capture, `+200` per extra star in one cut, `+1,200` at par (`+600` per cut saved). |
| **Precision** | Reach 55%–75% capture goals across 6 boards within 8 total attempts per board. | `2 × (% captured)²` per cut plus `+400` per unused cut on clear. |
| **Daily** | Shared UTC daily seeded board (`SKY-YYYYMMDD` share/replay codes) rotating special modifiers. | Compete for personal daily bests and consecutive daily win streaks. |

---

## Controls (Mouse, Touch, Keyboard & Gamepad)

| Action | Mouse / Touch | Keyboard | Web Gamepad |
| :--- | :--- | :--- | :--- |
| **Aim & Cut** | Click or tap (`swipe` sets axis; hold & drag to fine-tune; release outside to cancel) | `WASD` / `Arrow` keys + `Enter` | Left Stick / D-Pad + `A` (`RT`) |
| **Rotate Axis** | Right-click or `Vertical` / `Horizontal` buttons | `Space` | `B` or `RB` |
| **Slow Time (4s)** | `Slow time` button | `F` | `LB` (`LT`) |
| **Activate Crystal** | `Crystal` slot | `E` | `Y` |
| **Game Modes / Trophies** | `Ascent` / `Trophies` buttons | `G` / `T` | Touch / Pointer |
| **Pause / Mute / Help** | Top-right buttons | `Esc` or `P` / `M` / `?` | `Start` (Pause) |

---

## Local Play & Automated Verification

SkySlice runs 100% offline inside a strict `connect-src 'none'` sandbox with zero external requests and zero telemetry, persisting saves locally under `arcade.skyslice.*`.

```bash
# Run syntax checks, offline hygiene checks, and all 4 deterministic Node simulation suites
./games/skyslice/tests/check.sh

# Launch locally in any browser at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/skyslice
```
