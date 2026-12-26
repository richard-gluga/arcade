# Starbore

Adventure · Space mining — 3D · 34 worlds · 22 secrets & relics.

Pilot your 3D rocket across six orbital rings, chase Golden Comets, awaken Slipstream Wormhole Gates, dig Living Geodes & Volatile Cores, and upgrade 14 systems to unlock hidden secrets.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Artwork generation prompts documented in [ARTWORK.md](ARTWORK.md).
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.starbore.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/starbore/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/starbore
```

---

# Starbore


## Gameplay Loop & Progression

- **Getting Started Tutorial & Frontier Quests**: New expeditions open with a 7-step interactive **Getting Started Tutorial** that guides you through undocking, flying to your first asteroid, drilling glowing mineral veins, hauling ore back to the rocket hatch, docking at Outpost Solis, selling cargo, and installing your first upgrade (each step awards bonus credits; skippable or replayable anytime from Help). Completing the tutorial unlocks a **14-chapter Frontier Quest Chain**, **10 Prospector Ranks** (from *Rookie Driller* to *Mythic Starborer*), a pulsing cyan **Mission Target Beacon**, and contextual **Prospector Tips** inside the Codex.
- **Fly, Warp & Slipstream across 6 Orbital Rings**: Pilot your 3D rocket across **34 worlds** (including two mythic unlockable worlds: *The Phantom Geode* and *The Chrono Sanctuary*) using `WASD` / Arrow keys, the on-screen directional pad, clicking/tapping in space, or selecting targets on the 6-ring Star Map (`M`). Install the **Subspace Warp Drive** to jump instantaneously between discovered orbital stations (and at Lv 4+, directly to charted asteroids and meteorites), or awaken **3 Ancient Slipstream Wormhole Gates** in Rings 2, 4, and 6 for **zero-fuel** cross-sector shortcuts.
- **Unexpected Cosmic Events & Underground Surprises**:
  - **In Space**: Intercept streaking **Blazing Golden Comets** for instant rare ore + fuel surges, crack open blinking **Drifting Salvage Pods**, and cash in on **Solar Market Surges (+80% prices across all stations)**.
  - **Underground**: Chain ore blocks quickly to ignite **Vein Fever (up to ×5)** for escalating bonus crystals, crack **Volatile Plasma Cores** for huge chain-reaction rock blasts, break into shimmering **Living Crystal Geode** motherlodes, recover buried **Prospector Black-Boxes** with frontier coordinate clues, and trigger deep **Precursor Overdrive Shrines (2× drill speed for 35s)**.
  - **10 Secret Discoveries & Permanent Mastery Perks**: Every Relic (+4% drill speed & sale price) and Secret Discovery (+5% bonus ore & thruster speed) permanently powers up your expedition, plus milestone perks at 3, 6, and 10 Secrets (*Resonance Magnet*, *Hyper-Fever Core*, and *Starbore Crown Aura*).
- **Land & Dig for 13 Rare Minerals**: Approach any body and press `E` (or tap **Land**) to touch down. Walk with `A`/`D`, fly with your Exo-Jetpack (`W` / `Up` / `Space`), and drill through 8 rock strata (**Regolith → Basalt → Titanium → Obsidian → Voidstone → Starsteel → Quantum Crust → Diamondite**) to uncover Ironite, Cuprium, Star Quartz, Cobaltum, Solar Gold, Astral Platinum, Nebula Opal, Magma Ruby, Aether Crystal, Meteoric Neutronium, Solarite Ingot, Voidium Shard, and Astral Diamond.
- **Haul Ore Back to the Rocket**: Collected ore fills your Exo-Suit Pack. Boost up to your parked rocket's glowing Cargo Hatch to automatically load the Rocket Cargo Hold, then press `E` to **Board & Launch** back to space.
- **5 Orbital Markets & 14 Upgrade Tracks**: Dock (`E`) at **Outpost Solis** (Inner Belt), **Foundry Vesta** (+18% Metals), **Aether Exchange** (+22% Gems), **Bastion Kronos** (+28% Metals), or **Voidwatch Spire** (+35% Exotics). Sell ore, fulfill delivery contracts, refuel, and upgrade 14 systems (up to Lv 10):
  - **Ship**: **Cargo Hold & Pack**, **Fuel Tanks**, **Rocket Thrusters**, **Hazard Shielding**, **Onboard Ore Refinery** (+sale value multiplier), **Solar Fuel Scoop** (passive space fuel regeneration), and **Subspace Warp Drive**.
  - **Mining & Gear**: **Mining Drill**, **Deep Sonar Scanner (`Q`)**, **Seismic Breacher (`F`)** (blasts open Sealed Precursor Vaults guarding **12 Legendary Relics**; Lv 4+ reloads charges at the rocket hatch), **Exo-Jetpack & Lift**, **Magnetic Ore Beam**, **Bore-Beam Extender** (extra mining reach & Lv 3+ adjacent ore-vein cleaving), and **Exo-Lamp & Optics** (expanded underground visibility).

## Persistence, Scores, Audio & Analytics

- **High-Resolution 3D WebGL 2 Engine**: Powered by vendored Three.js 0.180.0 with ACES Filmic tone mapping, PBR rock/metal/vault normal & emissive textures, dynamic 3D headlamp/drill/rocket-hatch/thruster/relic lighting, instanced subterranean voxels & protruding crystal clusters, articulated 3D prospector animations, turn-banking 3D rocket flight, and selectable Auto/High/Ultra graphics quality (`starbore:gfx:v1`).
- **Cloud saves & offline guest (v3 with lossless v1 & v2 migration)**: Coherent v3 progress snapshots (including exact dug/scanned asteroid tiles, 13-mineral cargo, 14 upgrade tracks, discovered stations, tutorial & quest chapter state, contracts, 12 recovered relics, 10 secret discoveries, and 3 awakened wormhole gates) sync via the shared saves SDK (`starbore/progress`, `maxBytes: 24576`), automatically migrating historical v1/v2 saves upward while rejecting version downgrades. Offline guest fallback uses `starbore:offline-guest:v1`.
- **Automatic account bests**: Records `earned` (Career earnings, primary), `haul` (Best cargo haul), `mined` (Minerals mined), and `artifacts` (Secret relics found, 0–12) automatically via `createGameScores`, independently of optional analytics consent. Spending credits or resetting progress never lowers retained account bests.
- **Adaptive Web Audio**: Original 3-theme procedural soundtrack (Space Flight, Subterranean Digging, Orbital Market) and rate-limited gameplay sound effects (including Vein Fever chimes, Golden Comet arpeggios, Wormhole phase surges, Volatile Plasma alarms, Overdrive chords, and Secret fanfares) with saved master mute and independent Music/Effects volume sliders in `starbore:mix:v1`. Silences cleanly on blur/hide and when shared account/leaderboard/privacy overlays open.
- **Bounded analytics**: Registers `expedition` lifecycle mode and narrowly scoped `starbore_action` transitions (`land`, `launch`, `sell`, `upgrade`, `scan`, `breach`, `vault`, `artifact`, `contract`, `tow`, `warp`, `quest`, `secret`, `wormhole`, `comet`, `pod`, `overdrive`) with zero private payload.

## Verification

- `npm test` (inside `games/starbore`): Pure simulation, tutorial, quest, rank, warp, refinery, scoop, and deep-strata tests (`tests/core.test.mjs`).
- `npm run check` (inside `games/starbore`): JS syntax, WebP cover art, server/client contract parity, and pinned SDK manifest verification.
- `npm test` (repository root): Includes `tests/unit/starbore.test.mjs` verifying v2 schema bounds, strict v1 validation, lossless v1 → v2 migration, v2 → v1 downgrade rejection, merge laws, leaderboard definitions, and analytics parameter filtering.

See [ARTWORK.md](ARTWORK.md) for cover artwork attribution and prompt details.
