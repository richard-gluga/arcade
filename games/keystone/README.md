# Keystone

Strategy · 3D architecture & physics — 18 commissions · 9 materials · Sandbox & contracts.

Design and stress-test cozy A-frame cottages, stone arch viaducts, guy-wired lighthouses, seismic skyscrapers, and hydraulic bascule drawbridges across 18 commissions. Unlock 9 materials from Pine Timber to Carbon-Titanium, or build freely in Sandbox Studio.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.keystone.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/keystone/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/keystone
```

---

# Keystone

**Keystone** is a 3D structural architecture and physics engineering game for the More AI Slop arcade.

## Features

- **18-Commission Architectural Campaign across 4 Scenic Worlds**: Frame cozy timber A-frame cottages, two-story alpine chalets, Roman stone arch viaducts, guy-wired coastal lighthouses, cantilevered cliff villas, boulder-deflecting mountain shelters, working hydraulic bascule drawbridges, cargo hoist derricks, seismic-damped skyscrapers, stunt canyon jumps, and the Golden Strait Mega-Span.
- **9 Progressive Unlockable Materials & Kinetic Contraptions**: Start with Pine Timber and Plank Decking, then unlock Cut Stone Masonry, Braided Steel Cable, Riveted Steel Girders, Reinforced Concrete, Hydraulic Actuators, Seismic Shock Dampers, and Carbon-Titanium Aerospace Struts—plus Split Hinges `[J]`, Motorized Cable Winches, Cast-Iron Counterweights, and Timed Explosive Separation Bolts `[D]`.
- **Smart Parametric CAD, Force-Flow X-Ray & Black-Box Forensics**: Shape ideal arches and parabolic suspension cables with auto-hangers (`Curve [C]`), triangulate spans in one drag (`Auto-Truss [T]`), box-select & stack building stories (`Select [S]`), preview dead-load force particles (`X-Ray [F]`), share `KS1.` Blueprint Stamps, duel your Ghost PB, and scrub a 10-second Bullet-Time Black-Box Collapse Replay (`[R]`).
- **Sub-Stepped Physics, Controlled Demolition & 4 Lighting Moods**: Real axial tension/compression, beam bowing & slack cable sag, wind aero-flutter, flash-flood buoyancy & current drag, snowload shedding, earthquakes, Controlled Demolition commissions, procedural PBR surface textures, Day/Sunset/Night/Dawn lighting `[K]`, Ride-Along Cam `[V]`, and live Sandbox physical structure tugging.
- **Original Procedural Audio & Platform Sync**: Multi-section Web Audio chamber/acoustic soundtrack, distinct per-material placement and fracture SFX, private cloud saves, and 4 automatic public leaderboards (`score`, `stars`, `cleared`, `challenges`).

## Verification

```bash
npm run build
npm test
npm run check
npm run test:browser
npm run test:cloud
```
