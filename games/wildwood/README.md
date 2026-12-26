# Wildwood

Open world · Building · Crafting — Creative & Survival · 5 cloud saves.

Wildwood — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.wildwood.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/wildwood/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/wildwood
```

---

# Wildwood

A first-person voxel sandbox with Creative and Survival worlds. Explore seeded forests, meadows, shores, hills and caves; gather blocks and ore, craft tools and decorative materials, build, fly and keep supplies in chests. Original procedural artwork and locally bundled Three.js require no external asset service.

## Play

WASD/arrows move; mouse looks; Space jumps/swims or rises in flight. Shift sprints; Ctrl descends; X toggles Creative flight. C / left click mines; Q / right click builds. G opens building tools, V rotates, Z / Y undo and redo, M opens the map, and F interacts with a chest, workbench, sigil, treasure or animal; J opens projects, village guidance, discoveries and the old exploration journal; R uses the attuned Sunstone; E opens inventory/crafting; B eats soup, stew or berries; and 1–9/wheel selects a hotbar slot. Escape pauses. Touch devices have movement, look, mining, building and inventory controls.

Creative has unlimited building materials. Survival starts with timber, planks and berries; make sticks and a wooden pickaxe, then place a workbench for stone/copper tools, chests, glass and decorative blocks. Inventory tools are permanent (no hidden durability). Mined items enter inventory immediately. Water has animated surface ripples but no fluid simulation. Wildlife is saved; decorative birds, fireflies, foliage motion and light flicker derive from the saved world clock. There are no unsaved item drops or furnace timers. Falling, hunger and drowning can deplete health; return to camp with inventory retained.

## The Living Wilds

Three kinds of hidden ruins lie across the landscape: overgrown sanctuaries, moonwatch observatories and sunken archives. The starting Wayfinder compass points toward the nearest unopened site. Approaching a ruin adds its inscription to the journal. Aim at its Sun, Tide and Leaf sigils and press F in the written order; then open the treasure in the centre. A wrong order resets only that puzzle. Each treasure can be claimed once and contains coins, feathers, crystals, berries and lanterns.

Each ruin type grants a different permanent artefact discovery. Attune one at a time in the journal: the Moon lens lights dark caves; the Verdant heart reduces hunger and improves regeneration; the Sunstone speeds walking and returns you to your saved camp with a 30-second recharge. Craft a Windweaver glider from feathers, planks and sticks, then hold Jump while falling with it in your bag. Trail stew, campfires, runestone, gilded stone and wildflowers add useful expedition supplies and building options. Three journal journeys grant one-time rewards for building, exploration and collecting all artefacts.

Foxes and deer graze, wander and flee sprinting players. Offer three berries to befriend one companion, then ask it to follow or stay with F or the journal. Releasing it returns it to ordinary wildlife. Clear skies, valley mist and passing rain transition over eight seconds, on a saved simulation clock. Sunlight, stars, clouds, waving foliage, water highlights, warm lantern/campfire lighting and fireflies follow that clock. Slow devices automatically reduce shadow and rendering cost while keeping gameplay intact.

The expansion saves weather type, previous type, transition, remaining duration and cycle; every discovered ruin and its sigil/opened state; artefact ownership and attunement; journey claims; return cooldown and campfire healing timer; and all active animals' exact positions, headings, movement phase, decision timers and companion/follow state. Up to 16 active creatures fit the schema; ordinary distant wildlife leaves the active population, while the single companion is retained. Up to 256 ruin records fit alongside the full build/chest capacity. No simulation advances while paused, hidden or offline in a closed game. Rendering caches and purely cosmetic effects are derived, not separate progress.

## Build a home, bring the valley to life

Stairs and slabs use their actual shape for movement, picking and placement. Doors occupy two cells, open with F and consume one item. Fences, beds, chairs, tables, shelves, potted plants, workstations and five plaster colours join the Creative palette and Survival recipes. G selects single blocks, a line, a wall or a floor; Q/Build picks the two corners for area tools. Green previews show available space, red previews show blocked placements. V rotates stairs, doors and chairs. Survival area tools require a crafted builder’s mallet. Transactions preflight every cell, inventory change, chest and garden before making any changes.

Z/Y and the Builder panel undo/redo placement, mining and door actions, including their resource changes. Recent history is saved per world (24 actions, 512 cells, 64 crop records); area actions contain up to 256 cells. Undo refuses to overwrite later edits, occupied player space, filled chests or harvested crops. Earned records and project rewards are never rewound. Opening a menu cancels an unfinished two-corner preview.

J presents twelve optional projects across three independent paths: home-building, village life and exploration. Pin one for an on-screen reminder. Requirements inspect real furnished rooms, placed materials, residents, harvests, trades and restored discoveries. One-time rewards include a builder’s mallet, building supplies, furniture and six decorative blueprints. There are no daily deadlines or offline penalties.

Place a Village noticeboard and use F to establish a centre. Each home needs a separate enclosed room within 40 blocks, a supported floor, complete roof, working two-block door, bed, light and chair or table. F at the bed registers it. Up to twelve neighbours arrive after 30 seconds of active play per ready home. Carpenter benches, looms, market stalls and explorer desks choose professions. Residents are visible, walk inside their homes and trade through F. Refurnishing changes a profession; damaged houses pause eligibility and trades until repaired. An explorer first needs rescuing at a mine.

Up to 32 kitchen gardens grow berries and herbs over three active minutes, faster in rain or beside water. F harvests ripe beds, also returning a seed pouch. Herbs and berries cook into garden soup, and merchants buy herbs. Crop growth, harvest counts, every resident’s position, target, heading, activity phase, task and timer, village arrival/scan timers, homes, professions, blueprint unlocks, project claims and pinned projects are saved without rounding.

Four new frontier discoveries have distinct tasks: light the Lantern Mine’s three marked plinths and rescue its explorer; align a hidden garden’s sluices; join a crystal cave’s prism beams; repair four gaps and align a broken observatory’s lens. Their caches grant azure crystal, sunlit tile, violet stone, decorative blueprints and silver/violet companion appearances. J explains each clue. The first expedition can be charted free in New discoveries; resident explorers chart further places in exchange for coins. Up to 128 frontier records retain seen/charted status, dial settings, opened caches and rescues.

M opens a draggable, zoomable terrain map with the player, camp, village, builds and charted discoveries. Save up to 32 named markers and choose any marker/discovery as a compass destination. All labels, icons, identifiers, coordinates, routes and appearance choices belong to their world. Discovery mechanisms and residents are rendered from saved simulation state; clouds and other ambient decoration remain purely cosmetic.

## Five complete saves


`wildwood/world-1` through `world-5` are independent registered slots. `wildwood/progress` stores selected-slot metadata and monotonic personal records only. Switching pauses and stages the outgoing world before loading the next. Each world has its own revisions/outbox, and a conflict never replaces other slots. New worlds never overwrite occupied slots. My worlds offers Delete for each occupied slot. Its confirmation names the world and slot and requires typing DELETE before the final button is enabled; Keep world, Escape and Close cancel. Deleting the active world retires its running copy, while deleting another slot preserves the current world. Checkpoints finish before deletion, and a pending cloud tombstone blocks slot reuse until acknowledged. Account changes, changed saves and conflicts require another review. The shared account menu also resets only the selected slot after confirmation; account bests survive. Account deletion removes every slot, previous snapshot and score.

A world saves generator version and seed; every added, changed and removed block; every chest and all contents; player position, velocity, camera angles, health, hunger, breath, grounded/flight state, fall origin and respawn camp; inventory/tools, hotbar/selection, world time, played time and building/gathering/crafting records. Positions and simulation values round-trip without rounding. Cached chunk meshes/terrain derive from the immutable generator and saved edits. Published generators 1 and 2 remain unchanged, checked against historical byte hashes. Version 1 and 2 snapshots migrate to version 3 by extending inventories and adding empty new progress sections without changing original values or the generator. Legacy worlds gain visible discovery apparatus above their retained terrain. New generator 3 worlds include fully editable mine, garden, cave and observatory structures as well as the old ruins.

Autosave runs every 60 seconds while a world is loaded, including while paused. Manual Save world and Ctrl/Cmd+S, menu transitions, hidden tabs and switching provide additional checkpoints. Local persistence finishes before a slot switch. Network delivery stays asynchronous: only a matching server acknowledgement displays **Cloud saved**. A browser crash can lose changes since the last completed checkpoint; closing a tab cannot guarantee a network upload. Queued offline account saves retry when that account returns.

Each world spans coordinates −30,000…30,000 and 96 block layers, streamed in chunks around the player. Untouched terrain regenerates from its seed. Up to 48,000 persistent block differences and 128 chests fit the registered 512 KiB snapshot bound alongside all new section limits. The maximum-capacity fixture fills every section simultaneously, including complete 96-item chests and undo/redo history, and passes the real callable save/export path. The client refuses a new edit before reaching this limit and never drops old changes; restoring a block to its generated value frees capacity. Other games retain their 64 KiB save limit. Exports contain all registered slots; the in-game export creates one complete JSON world backup. Unknown versions are protected, not sanitized into a fresh world.

## Shared services


## Verification

From the monorepo root, run `npm ci` and `npm --prefix functions ci`. From this folder:

- `npm run build`, `npm test`, `npm run check` — bundle Three.js, copy the pure server contract, verify generation, state round trips, crafting, collision, chest integrity and maximum capacity.
- `npm run test:expansion` — real building tools/undo, projects, home registration/residents/trades, gardens, every new puzzle, map markers, appearances and exact reloads.
- `npm run test:exploration` — real journal, sigil sequence, treasure, artefact, weather and companion interactions, plus exact expanded-state reloads.
- `npm run test:browser` — real desktop/mobile input, pause recovery, trackpad controls, exact reload, five-slot switching and confirmed deletion against that preview.

Run root `npm test` and `npm run test:accounts` after shared backend changes. Production publishing uses this folder’s `deploy.sh` and the scoped platform publisher; backend support must roll out first. Never deploy local preview output.
