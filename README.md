# Open Slop Arcade

**Open Slop Arcade** is a collection of free, open-source games made and remixed with AI. Play in a browser, explore the Kids collection or download an APK for an Android handheld. No ads, paid extras or compulsory accounts.

[Our story](STORY.md) · [Browse the game source](games/) · [Contribute a game](CONTRIBUTING.md)

> **[Play the arcade](https://open-slop-arcade.web.app/)** · [Kids](https://open-slop-arcade.web.app/kids/) · [Android handhelds](https://open-slop-arcade.web.app/#handhelds)

---

## Playing the games

- **Instant browser play** has 42 games. Open a cabinet as a guest and play with the controls listed for that game.
- **[Android handhelds](https://open-slop-arcade.web.app/#handhelds)** has six games. Watch trailers, filter by features, download an arm64 APK or scan its QR code on your handheld.
- **[Kids Early Learning](https://open-slop-arcade.web.app/kids/)** has five games for young children. Bookmark this page to go straight to the collection. Usage analytics is disabled here.
- **Optional accounts** support cloud saves, leaderboards and community suggestions. You can play without signing in.

---

## The Open Slop Pledge

1. **Free forever.** Every manifest enforces `"price_usd": 0`, `"ads": false`, `"iap": false`, and `"dlc": false` via [`schemas/game-manifest.schema.json`](schemas/game-manifest.schema.json).
2. **Inspectable source.** Pull requests contain readable source code and assets. We exclude precompiled binaries, keystores and obfuscated bundles. Release packages and web sandboxes are built directly from source.
3. **Browser game privacy.** Games load over the internet and run in a sandbox that blocks direct network calls. The [SDK](sdk/README.md) supports saves, scores and limited gameplay events. The main arcade uses optional Google Analytics to understand game popularity and play time. It uses a browser identifier. You can change the setting in [Privacy](https://open-slop-arcade.web.app/#privacy). Usage analytics is disabled in Kids.
4. **AI disclosure.** Each game’s `manifest.json` lists the tools and tasks its creator reports under `ai_disclosure`.

---

## Game Catalog (`53` Games — Newest First)

Games on [open-slop-arcade.web.app](https://open-slop-arcade.web.app) and in compiled catalogs are ordered chronologically by initial creation date (`created_at`), with the newest releases at the top and the earliest originals at the bottom.

### 1. Handheld & Native Cabinet Builds (`6` Godot 4.8+ Games)

These Android APKs target arm64 handhelds such as the **Anbernic RG477V**. Performance and button mappings can vary on untested hardware.

| Game | Genres | Targets | Preview & APK | Overview |
| :--- | :--- | :--- | :--- | :--- |
| [Zest Racers](games/zest_racers/README.md) | Racing · Arcade · Sports | RG477V · Android | [Trailer & APK ↗](https://open-slop-arcade.web.app/g/zest_racers/) | Cartoon 3D fruit-island kart racing festival with garage customization, solo World Tour, battle mode, and 2-player local split-screen. |
| [Cold Trace](games/cold_trace/README.md) | Stealth · Strategy · Adventure | RG477V · Android | [Trailer & APK ↗](https://open-slop-arcade.web.app/g/cold_trace/) | 36 isometric winter stealth missions across five harbor districts with sightline cones, lures, relays, and checkpoints. |
| [Solstice GP](games/solstice_gp/README.md) | Racing · Arcade · Sports | RG477V · Android | [Trailer & APK ↗](https://open-slop-arcade.web.app/g/solstice_gp/) | 80s-retro 3D drift arcade racer with an 8-car 3D Auto Dealership, Stage 1–4 visual/mechanical tuning shop, 12 circuits, and a 20-event Career Hall. |
| [Jetbound](games/jetbound/README.md) | Platformer · Action · Adventure | RG477V · Android | [Trailer & APK ↗](https://open-slop-arcade.web.app/g/jetbound/) | High-momentum rocket-skate platformer across 12 painted island worlds, 30 Story acts, star flights, and multi-tier routes. |
| [STARBREAKER: Vanguard](games/starbreaker/README.md) | Shooter · Arcade · Action | RG477V · Android | [Trailer & APK ↗](https://open-slop-arcade.web.app/g/starbreaker/) | Cinematic 2.5D vertical arcade shooter with 3 fighters, 4 weapon systems, field refit modules, and adaptive 3D scaling across 10 planetary sectors. |
| [LUMINA: Prism Flow](games/lumina/README.md) | Puzzle · Rhythm · Arcade | RG477V · Android | [Trailer & APK ↗](https://open-slop-arcade.web.app/g/lumina/) | Synesthetic falling-prism puzzle game with a real-time 18-voice procedural synthesizer and concert laser stages across 10 electronic realms. |

### 2. Instant-Play Browser Games (`42` HTML5 / Canvas / WebGL2 Games)

Zero-install browser cabinets playable immediately in full-screen at **[open-slop-arcade.web.app](https://open-slop-arcade.web.app)**.

| Game | Genres | Play Online | Highlights |
| :--- | :--- | :--- | :--- |
| [The Channel Cipher](games/channel_cipher/README.md) | Adventure · Puzzle | [▶ Play](https://open-slop-arcade.web.app/g/channel_cipher/) | Travel mystery across Paris, Eurostar, London & Oxford — 27 stops, 108 spots, 8 cipher puzzles. |
| [Starbore](games/starbore/README.md) | Adventure · Action · Strategy | [▶ Play](https://open-slop-arcade.web.app/g/starbore/) | 3D planetary deep-core space mining across 34 worlds with 22 secrets & ancient relics. |
| [SkySlice](games/skyslice/README.md) | Arcade · Puzzle · Action | [▶ Play](https://open-slop-arcade.web.app/g/skyslice/) | Precision geometric slicing arcade puzzle with 6 modes, daily challenges & infinite play. |
| [Crownfall](games/crownfall/README.md) | Strategy · Arcade | [▶ Play](https://open-slop-arcade.web.app/g/crownfall/) | 3D kingdom siege & castle tower defense across 7 lands with 4 heroes, council decrees & endless waves. |
| [Lunaris](games/lunaris/README.md) | Strategy · Simulation · Adventure | [▶ Play](https://open-slop-arcade.web.app/g/lunaris/) | Lunar colony builder & rover expedition simulator with 41 structures across 5 worlds. |
| [Haven](games/haven/README.md) | Simulation | [▶ Play](https://open-slop-arcade.web.app/g/haven/) | Freeform 3D architectural home & garden designer with 9 scenic locations and 2,368 pieces. |
| [Flip Street](games/flip_street/README.md) | Simulation · Strategy | [▶ Play](https://open-slop-arcade.web.app/g/flip_street/) | Property renovation, interior styling & auction strategy across 5 neighborhoods and 6 landmarks. |
| [The Last Encore](games/last_encore/README.md) | Adventure · Puzzle | [▶ Play](https://open-slop-arcade.web.app/g/last_encore/) | Six-chapter theatrical murder-mystery investigation across 13 painted scenes and 55 clues. |
| [RetroDesk 3.1 Simulator](games/retro_desk_31/README.md) | Simulation · Strategy · Puzzle | [▶ Play](https://open-slop-arcade.web.app/g/retro_desk_31/) | Nostalgic 16-bit desktop simulator packed with Program Manager, accessories, and 30 built-in mini-games. |
| [Driftforge](games/driftforge/README.md) | Adventure · Action · Strategy | [▶ Play](https://open-slop-arcade.web.app/g/driftforge/) | Precision asteroid mining & fleet engineering across 72 missions, 12 bosses, and 3 ships. |
| [Emberline](games/emberline/README.md) | Action · Strategy · Adventure | [▶ Play](https://open-slop-arcade.web.app/g/emberline/) | Armored railway fortress defense with 8 carriage types, crew training, 12 waves, and 4 bosses. |
| [Main Character](games/main_character/README.md) | Simulation · Adventure | [▶ Play](https://open-slop-arcade.web.app/g/main_character/) | Cel-shaded life-sim satire from age 0 to 90 balancing scholarships, careers, fashion & clout. |
| [Chrono Rift](games/chrono_rift/README.md) | Action · Strategy · Arcade | [▶ Play](https://open-slop-arcade.web.app/g/chrono_rift/) | 3D quantum action roguelite with 4 Exo-Frames, 32 augments & evolutions, and daily rifts. |
| [Classic Solitaire](games/solitaire/README.md) | Puzzle · Strategy | [▶ Play](https://open-slop-arcade.web.app/g/solitaire/) | Crisp Klondike card table with Draw 1 & Draw 3, Vegas scoring, 12 custom decks & victory cascade. |
| [Primordia](games/primordia/README.md) | Strategy · Adventure · Action | [▶ Play](https://open-slop-arcade.web.app/g/primordia/) | Five-era 3D evolutionary survival & creature creator from microscopic tidepools to apex ecosystems. |
| [Keystone](games/keystone/README.md) | Simulation · Puzzle | [▶ Play](https://open-slop-arcade.web.app/g/keystone/) | 3D structural bridge & architecture physics builder across 18 commissions and 9 materials. |
| [Ironworks](games/ironworks/README.md) | Strategy · Simulation | [▶ Play](https://open-slop-arcade.web.app/g/ironworks/) | 3D factory automation, conveyor logistics, quad-drones, spider-mechs, and 24 research techs. |
| [Cyber Sanctum](games/cyber_sanctum/README.md) | Action · Adventure · RPG | [▶ Play](https://open-slop-arcade.web.app/g/cyber_sanctum/) | Cyberpunk-arcane dungeon action RPG with 5 classes, Sanctum Town hub, and infinite loot tiers. |
| [Sunset Slipstream](games/sunset_slipstream/README.md) | Racing · Action · Arcade | [▶ Play](https://open-slop-arcade.web.app/g/sunset_slipstream/) | Coastal outrun arcade racer featuring 18 tracks, 16 unlockable cars, license tests & 8 championships. |
| [Little Chef, Big City](games/little_chef/README.md) | Strategy · Adventure · Simulation | [▶ Play](https://open-slop-arcade.web.app/g/little_chef/) | Culinary career & restaurant town strategy across 32 city districts and living venues. |
| [Honeybell Hollow](games/honeybell_hollow/README.md) | Adventure · Simulation | [▶ Play](https://open-slop-arcade.web.app/g/honeybell_hollow/) | Cozy meadow exploration & hive adventure with Worker, Scout, and Fighter bee classes. |
| [Orbital Bastion](games/orbital_bastion/README.md) | Strategy · Action · Arcade | [▶ Play](https://open-slop-arcade.web.app/g/orbital_bastion/) | Modular starship hull builder & orbital tower defense across 8 campaign sectors and Endless mode. |
| [Hexsteel: Rift Command](games/hexsteel/README.md) | Strategy | [▶ Play](https://open-slop-arcade.web.app/g/hexsteel/) | Turn-based hex tactics pitting arcane magic against industrial mechs with fog-of-war skirmishes. |
| [Bellwether High](games/bellwether_high/README.md) | Adventure · Simulation | [▶ Play](https://open-slop-arcade.web.app/g/bellwether_high/) | Four-season campus life adventure of classes, café shifts, rooftop gardens & mystery quests. |
| [Lot Legend Delux - AI Edition](games/lot_legend_v2/README.md) | Strategy · Adventure · Simulation | [▶ Play](https://open-slop-arcade.web.app/g/lot_legend_v2/) | Used-car dealership comedy sim with dynamic customer memory and guarded choice-driven negotiations. |
| [Lot Legend Classic](games/lot_legend/README.md) | Strategy · Adventure · Simulation | [▶ Play](https://open-slop-arcade.web.app/g/lot_legend/) | Classic dealership career simulator — appraise trade-ins, detail cars, and work the sales lot. |
| [Voidwake](games/voidwake/README.md) | Strategy · Simulation | [▶ Play](https://open-slop-arcade.web.app/g/voidwake/) | Deep-space expedition command & ship systems sim with 53 technologies across 10 research branches. |
| [Last Mile](games/last_mile/README.md) | Adventure · Simulation | [▶ Play](https://open-slop-arcade.web.app/g/last_mile/) | Illustrated city parcel-delivery driving career with vehicle upgrades and controller/touch support. |
| [Clockwork Courier](games/clockwork_courier/README.md) | Puzzle · Strategy | [▶ Play](https://open-slop-arcade.web.app/g/clockwork_courier/) | Track-switching railway logistics puzzle with growing networks, calm play, and daily routes. |
| [Wildwood](games/wildwood/README.md) | Adventure · Simulation | [▶ Play](https://open-slop-arcade.web.app/g/wildwood/) | Open-world wilderness crafting & building sandbox with Creative and Survival modes across 5 world slots. |
| [Starfall: Void Raiders](games/starfall/README.md) | Shooter · Arcade | [▶ Play](https://open-slop-arcade.web.app/g/starfall/) | Inertia-driven space combat roguelite with ship engineering, 12-wave expeditions & Endless mode. |
| [Pulsewing](games/pulsewing/README.md) | Arcade · Action | [▶ Play](https://open-slop-arcade.web.app/g/pulsewing/) | One-button reactor flight shooter across 4 hazard sectors with procedural synth soundtracks. |
| [Circuit Serpent](games/circuit_serpent/README.md) | Arcade · Action | [▶ Play](https://open-slop-arcade.web.app/g/circuit_serpent/) | High-speed neon arena survival blending snake, lightcycles, phase combat & daily mixtapes. |
| [Emerald Rush](games/emerald_rush/README.md) | Platformer · Action | [▶ Play](https://open-slop-arcade.web.app/g/emerald_rush/) | Momentum loop-de-loop coastal platformer across 6 stages with bonus rings and secret discoveries. |
| [Moss & Marble](games/moss_marble/README.md) | Strategy · Puzzle | [▶ Play](https://open-slop-arcade.web.app/g/moss_marble/) | Enchanted woodland 3D chess across 4 themed realms with solo AI tiers and local 2-player play. |
| [Neon Requiem](games/neon_requiem/README.md) | Adventure · Strategy · RPG | [▶ Play](https://open-slop-arcade.web.app/g/neon_requiem/) | Six-chapter cyberpunk-fantasy turn-based RPG with tactical timelines and multiple endings. |
| [Fuse Garden](games/fuse_garden/README.md) | Action · Adventure · Arcade | [▶ Play](https://open-slop-arcade.web.app/g/fuse_garden/) | Isometric bomb-maze adventure across 7 worlds and 21 stages with solo, local co-op & 2P versus. |
| [Aether Bastion](games/aether_bastion/README.md) | Strategy · Arcade | [▶ Play](https://open-slop-arcade.web.app/g/aether_bastion/) | Magic-meets-machinery tower defense across 9 elemental worlds and 24 research discoveries. |
| [Baize · Pool Club](games/pool/README.md) | Sports | [▶ Play](https://open-slop-arcade.web.app/g/pool/) | 3D billiards & cue physics club featuring practice tables and 3 championship tournaments. |
| [Neon Strike](games/neon_strike/README.md) | Action · Shooter · Arcade | [▶ Play](https://open-slop-arcade.web.app/g/neon_strike/) | Vertical arcade space shooter roguelite with 6 distinct fighters and upgradeable weapon tiers. |
| [Neon Stack](games/neon_stack/README.md) | Puzzle · Rhythm · Arcade | [▶ Play](https://open-slop-arcade.web.app/g/neon_stack/) | Rhythm-infused falling-block puzzle across 3 trance worlds plus Marathon, Sprint & Ultra modes. |
| [Riff Rally](games/riff_rally/README.md) | Racing · Action · Arcade | [▶ Play](https://open-slop-arcade.web.app/g/riff_rally/) | 3D planetary combat racer with 5 voiced drivers, 9 vehicles, dynamic storms & 15 circuits. |

### 3. Kids Early Learning Collection (`5` Games — [open-slop-arcade.web.app/kids/](https://open-slop-arcade.web.app/kids/))

Gentle, spoken-audio toddler & family games hosted on a dedicated page without ads or usage analytics.

| Game | Focus | Play Online | Overview |
| :--- | :--- | :--- | :--- |
| [Wombat’s Wobble Workshop](games/wobble_workshop/README.md) | Build & Solve | [▶ Play](https://open-slop-arcade.web.app/g/wobble_workshop/) | Test wacky wheels, fix playful wooden toys, and grow a friendly workshop village. |
| [Word Pond](games/word_pond/README.md) | Picture & Word Play | [▶ Play](https://open-slop-arcade.web.app/g/word_pond/) | Spoken phonics & friendly sight-word matching that blooms a lily-pad pond garden. |
| [Number Nest](games/number_nest/README.md) | Count, Add & Subtract | [▶ Play](https://open-slop-arcade.web.app/g/number_nest/) | Visual chick-counting stories where flocks fly in and out to introduce numbers and stars. |
| [Little Sound Garden](games/little_sound_garden/README.md) | Listen & Learn | [▶ Play](https://open-slop-arcade.web.app/g/little_sound_garden/) | Tap and listen to letter sounds to match lively illustrated garden friends. |
| [Little Maze Meadow](games/maze_meadow/README.md) | Look & Explore | [▶ Play](https://open-slop-arcade.web.app/g/maze_meadow/) | Guide animal friends along gentle sunny paths to reach the meadow picnic. |

---

## Repository Architecture

- **[games/](games/)** — Source-only game projects (`53` total), each containing a validated `manifest.json`, `README.md`, `store/*.webp` artwork (plus `store/trailer.mp4` for native handheld games), and an automated `tests/check.sh` verification suite.
- **[sdk/](sdk/README.md)** — Zero-dependency public browser game library ([`sdk/arcade-sdk.js`](sdk/arcade-sdk.js) & [`sdk/arcade-sdk.d.ts`](sdk/arcade-sdk.d.ts)) providing offline-first `localStorage` saves plus safe, host-mediated Cloud Saves, Top-100 Leaderboards, and bounded closed-enum gameplay events.
- **[schemas/](schemas/README.md)** — JSON Schemas (Draft 2020-12) for [game manifests](schemas/game-manifest.schema.json) (including bounded `cloud` contracts), [device profiles](schemas/device-profile.schema.json) (`rg477v`, `android-arm64`, `web-desktop`, `web-mobile`, `linux-desktop`), and the [compiled catalog](schemas/catalog.schema.json).
- **[skills/](skills/README.md)** — Modular AI coding-agent workflow skills (`SKILL.md`, auto-registered via [.agents/skills.json](.agents/skills.json) and routed by [AGENTS.md](AGENTS.md)) covering art direction, Godot 4.8+ & instant-play Web development, Anbernic RG477V & multi-device optimization, headless testing/profiling, manifest creation, and PR submission.
- **[build/](build/README.md)** — Contributor manifest & hygiene validator ([validate_repo.py](build/validate_repo.py)), local RG477V/Android APK builder ([build_apk.sh](build/build_apk.sh)), watchdog gameplay trailer recorder ([record_trailer.sh](build/record_trailer.sh)), and catalog compiler ([build_catalog.py](build/build_catalog.py)).
- **[dev_notes/](dev_notes/)** — Visual design briefs and handheld hardware engineering notes ([ART_DIRECTION.md](dev_notes/ART_DIRECTION.md), [ANBERNIC_RG477V.md](dev_notes/ANBERNIC_RG477V.md), [RG477V_PERFORMANCE.md](dev_notes/RG477V_PERFORMANCE.md)).

---

## Local Development & Contributor Quick Start

To simply browse and play the games, visit **[open-slop-arcade.web.app](https://open-slop-arcade.web.app)**. If you are auditing source code, testing on hardware, or building a new game to contribute:

```bash
# 1. Validate all JSON schemas, device profiles, 53 game manifests & font licenses
python3 ./build/validate_repo.py

# 2. Preview any instant-play browser game locally (run from repo root so ../../sdk/arcade-sdk.js resolves)
python3 -m http.server 8080
# Then open http://127.0.0.1:8080/games/skyslice/ (or any web game folder)

# 3. Playtest a native Godot 4.8+ handheld/cabinet game on desktop Linux
./games/zest_racers/run.sh
./games/solstice_gp/run.sh --Handheld

# 4. Run a game's deterministic headless test suite
./games/skyslice/tests/check.sh
./games/lumina/tests/check.sh

# 5. Compile an arm64-v8a Android APK for the Anbernic RG477V / Android handhelds
./build/build_apk.sh zest_racers

# 6. Build the validated catalog JSON (build/dist/catalog.json, ordered newest-first)
python3 ./build/build_catalog.py
```

## Contributing & License

We welcome new AI-generated games, device compatibility reports, and community feature remixes! Read [CONTRIBUTING.md](CONTRIBUTING.md) and point your AI coding agent at [skills/README.md](skills/README.md) (starting with [skills/submit-game/SKILL.md](skills/submit-game/SKILL.md)) before opening a Pull Request.

Repository code uses the [MIT license](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) for the bundled fonts.
