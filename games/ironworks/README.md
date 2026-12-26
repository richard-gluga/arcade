# Ironworks

Strategy · 3D factory automation — Quad-drones · Spider-mechs · 24 techs.

Build sprawling 3D factories across five frontier scenarios. Route dual-lane conveyor buses, dispatch autonomous Quad-Drones, broadcast Overclock Beacons, pilot Spider-Walker Mechs, fortify with Flamethrowers and Siege Artillery, and launch an orbital rocket.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.ironworks.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/ironworks/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/ironworks
```

---

# Ironworks

Planetary industrial automation and logistics engine built for the More AI Slop arcade.

## Core Systems
- **3D WebGL2 PBR Engine**: Real-time Three.js physically based 3D factory renderer (`src/` → `dist/renderer3d.js`, with automatic `dist/render-flat.js` fallback) featuring metallic IBL reflections, directional sunlight shadows, ACES Filmic tone mapping + HDR bloom + FXAA post-processing, sculpted multi-part 3D machinery, dynamic night point/spot lighting, and studio-baked 3D HUD icons.
- **Procedural Alien Frontier**: Seeded 160×160 world featuring Ferrite (Iron), Cuprite (Copper), Anthracite (Coal), Limestone (Stone), Crude Oil seeps, Water lakes, pollution-absorbing forests, boulders, and reactive Spore Hives.
- **Dual-Lane Conveyor Logistics**: Three tiers of conveyor belts (Basic, Express, Turbo) with true left/right lanes, curved corners, Underground Belts, and 50/50 lane-preserving Splitters.
- **Articulated Robotic Inserters**: Burner (self-fueling), Electric, Long-Handed (2-tile reach), Fast, and Filter inserters physically swinging items onto the far belt lane and feeding machinery.
- **Power & Fluid Engineering**: Offshore Pumps, Pipes, Underground Pipes, Storage Tanks, Boilers, Steam Engines, Timber/Steel Power Poles, Substations, Solar Panels, and Accumulators with real brownout satisfaction scaling.
- **Full Production & Petrochemical Chain**: Burner/Electric Mining Drills, Stone/Steel/Electric Furnaces, Fabricators Mk1–Mk3, Oil Derricks, Refineries, and Chemical Plants feeding five tiers of Science Vials into Research Labs across a 24-technology Research Tree.
- **Pollution, Defense & Orbital Launch**: Cellular pollution diffusion triggering alien Skitterer and Bile Spitter raids, countered by Stone Walls, Automated Gates, Gun Turrets, Laser Turrets, and personal firearms — culminating in assembling and launching the Orbital Beacon from the Orbital Launch Silo.

## Local Development & Verification
- `npm run build` — bundle `src/renderer3d.js` into `dist/renderer3d.js`
- `npm run dev` — local guest preview server on `http://127.0.0.1:4195/ironworks/`
- `npm run check` — 3D bundle parity, JS syntax, save-contract byte parity, SDK vendor manifest, and registration checks
- `npm test` — deterministic simulation, logistics, power, fluid, research, combat, save-contract, and audio mix tests
- `npm run test:browser` — Playwright desktop + mobile viewport, interactive gameplay, HUD/modal, and audio tests
