# Primordia

Strategy · Adventure · 3D evolution — 5 eras · 6-mode 3D creator · 48-star galaxy.

Sculpt and evolve your own 3D species across five eras—microscopic Cell, continental Creature, musical Tribal village, Spice-powered Civilization, and a 48-star Space cluster. Terraform barren worlds to T3 paradise and breach the Galactic Core.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.primordia.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/primordia/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/primordia
```

---

# Primordia

**Primordia** is a full 3D five-stage evolutionary game (*Cell → Creature → Tribal → Civilization → Space*) built with Three.js WebGL2, smooth-union Marching Cubes organic creature skinning, procedural multi-leg inverse kinematics, spherical icosphere worlds, and a generative Eno-inspired Web Audio soundtrack.

## Architecture & Stages

1. **Cell Stage (`dist/stageCell.js`)**: Swim through a 2.5D parallax tidepool, consume plant droplets or meat chunks according to your mouth adaptations, crack crystal meteor shards for genetic parts, molt across 4 size tiers, and evolve legs onto land.
2. **Creature Stage (`dist/stageCreature.js`)**: Explore a seamless 3D spherical continent from your coastal nest, scavenge fossilized bone piles, ally rival species via call-and-response Socializing or drive them extinct in Combat, recruit up to 3 packmates, survive roaming 10× Epic leviathans, and advance through 4 brain tiers to spark fire.
3. **Tribal Stage (`dist/stageTribal.js`)**: Outfit your evolved species, forage fruit, fish, domesticate wild beasts, craft tool & instrument huts, and unite 5 rival tribes through raids or musical harmony concerts to complete your Totem Pole.
4. **Civilization Stage (`dist/stageCiv.js`)**: Construct custom City Halls and Land/Sea/Air vehicles, claim Spice Geysers, balance city housing/factories/entertainment, and unify 8 planetary cities via Military siege, Economic buyouts, or Cultural broadcasts to launch into orbit.
5. **Space Stage (`dist/stageSpace.js`)**: Pilot your custom UFO across a 48-star cluster, trade 6 spice rarities, terraform barren worlds (`T0 → T3`) by balancing atmosphere/temperature and abducting 3-tier food webs, diplomatize or battle 5 alien empires, breach the Core Hegemony blockade, and claim the **Staff of Life** at the Galactic Core.

## Verification Commands

- `npm run build` — Bundles `src/entry3d.js` and 3D subsystems into `dist/renderer3d.js`.
- `npm test` — Runs unit tests (`tests/core.test.mjs`) covering genetics, consequence archetypes, all 5 stage simulations, spherical planet math, and cloud-save merge invariants.
- `npm run check` — Verifies bundle sync, syntax, byte-identical save contracts (`dist/progress.js` vs `../../functions/src/contracts/primordia.js`), and vendored `0.84.0` SDK manifests.
- `npm run test:browser` — Exercises desktop (`1280×800`), narrow portrait phone (`320×568` & `390×844`), and landscape phone (`844×390`) layouts, 3D editors, all 5 stages, and Web Audio rendering diagnostics.
