# Emerald Rush

Emerald Rush — zero-install open-source browser game on Open Slop Arcade.

Emerald Rush — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.emerald_rush.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/emerald_rush/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/emerald_rush
```

---

# Emerald Rush

A fullscreen Sonic-inspired Canvas platformer with six complete levels: Palm Coast, Crystal Hollow, Sunset Citadel, Aurora Summit, Cinder Foundry and Orbit Gardens. Authored game source is in `dist/`.


Move with **A/D or ←/→**. **Space, W or ↑** jumps; hold for height. **S, ↓ or Shift** rolls. From rest, hold roll and tap jump to charge a spin dash, then release roll. **Escape/P** pauses, **F** toggles fullscreen, and **M** toggles sound. Touch controls and a standard gamepad (A jump, B roll, Start pause) are supported.

The spin dash has a still, grounded ready pose, increasing spin speed and dust as power builds, and a small arc that turns gold at full charge. Rotation carries continuously into the launch. Reduced motion keeps the power indicator while suppressing rotation and dust. `npm run test:spindash` checks the animation states, both facing directions, launch, pause, keyboard, touch and gamepad controls.

Choose any act on the title screen, or continue to the next stage from each result screen. Replay restarts the selected act. Beat its boss to open the finish gate. Rings protect against hits; scattered rings can be recovered. Jump or roll into robots. Springs lead to high routes, dash pads build speed, and a fast approach completes the loop. Each stage has checkpoints on safe ground between major challenges plus a checkpoint immediately before its boss, with unlimited retries. Final score includes time and remaining-ring bonuses. Rank S needs under 70 seconds and 30 rings; A under 110 seconds; B under 180 seconds.

Each act has its own journey, not the same branches with a different backdrop. Lengths below exclude the terminal boss arena.

| Stage | Layout and platforming | Length |
| --- | --- | --- |
| Palm Coast | Long, curved branching speedways, a momentum loop, speed-sensitive launch ramps and collapsing log bridges. Missed upper jumps can recover on the lower coast. | 22,400 |
| Crystal Hollow | Descend into deep chambers, ride rising prism lifts, and bounce up the Echo Stairwell. The final crown lift leads back out of the cavern. | 16,200 |
| Sunset Citadel | Cross separated sky islands, ride a sail ferry in rising wind, then chain precise rooftop landings. | 14,800 |
| Aurora Summit | Climb three terraces to a summit 760 pixels above the start, cross fragile ice steps, then descend the far side. Frozen footing rewards early braking. | 13,600 |
| Cinder Foundry | Cross assembly platforms, board a cargo tram, take the freight lift to a high gantry, and time presses and reversing conveyors. | 15,800 |
| Orbit Gardens | Float across wide voids inside gravity domes, intercept orbiting platforms and use a star slingshot to reach the high Apogee garden. | 17,100 |

The title card, world signs and **Controls → platforming** describe each stage's mechanics. Ring rows identify landings, vertical rings mark lift shafts, and machine tracks show travel limits. The HUD names the current section. Normal jumps can complete every route and reach every emerald; power-ups and Super Sonic provide optional advantages.

`stage-layouts.js` authors the five new journeys explicitly; `level.js` retains the coast and creates each independent level. `platforming.js` owns transient lift, ferry, orbit, crumble and pad state per run. Standing riders move with their deck, jumps detach, and swept landing tests include the deck's previous height. Fragile decks crack before falling and return after three seconds; death restores machinery to its starting phase. Pauses and checkpoint courses freeze all machine clocks. Wind and gravity fields stop before boss arenas. `platforming-art.js` renders riveted decks, lift rails, sails, ice cracks and launch cues from the same state. Reduced motion freezes decorative effects while retaining the visible movement needed to play. Enemy defeats preserve an existing upward jump impulse.

Layout analytics/scoring assessment: the existing six stage modes, run lifecycle, checkpoint events and active foreground time cover these mechanics. Riding, launching and collapsing platforms add no telemetry or points. Existing earned rings, enemy rewards and boss rewards use automatic score checkpoints independently of analytics settings. No SDK, server schema or save migration is needed. Discovery IDs and prior personal bests remain retained; historical times may have been earned on earlier layouts.

Physics runs at 120 Hz with render interpolation, buffered jumps, coyote time, variable jump height, slope acceleration and high-speed landing checks. The canvas uses device-pixel scaling and a bounded visible draw region. The visual overhaul adds a painted waterfall coastline, layered parallax, painted tropical vegetation and sandstone, an eight-pose character atlas, metallic rings and machines, luminous spin trails, dust and collection sparkles. The responsive HUD uses coastal blue and warm gold. Music and effects are original Web Audio synthesis. DM Sans and Barlow Condensed are bundled under their included OFL licenses.

`art.js` loads local WebP artwork, identifies each sprite's transparent bounds and ground anchors once, and caches procedural fallback materials and decorative sprites. `renderer.js` draws the level from the same terrain used by physics and caches visible terrain sections as immutable ImageBitmaps where supported; artwork never changes collision or controls. Discarded sections release their bitmap resources. The atlas includes standing, six running poses and a spin pose. Reduced motion suppresses cosmetic sway, dust and speed streaks; pausing or hiding the game freezes animation clocks. Failed artwork requests retain playable procedural fallbacks. See [ART.md](ART.md) for the generated assets, prompts and preparation.

Analytics assessment: `palm-coast`, `crystal-hollow`, `sunset-citadel`, `aurora-summit`, `cinder-foundry` and `orbit-gardens` are the six registered run modes. Each successful stage start/restart emits one start; completion/quit ends that stage before another starts. Pause, menus and title selection do not create runs. Active foreground time and saved opt-outs remain shared; route positions and artwork loads are not collected. Analytics is enabled by default in production and disabled in local demo builds.




## Boss encounters

Every stage ends in a new 900-pixel arena after its existing routes. The finish stays locked until the boss is defeated. The camera frames the whole arena, including on phones. Orange attack lanes and marked crystal columns warn before damage; the green exposed core is the safe attack opportunity. Jump or roll into it using the existing keyboard, touch or gamepad controls.

- **Palm Coast — Tidebreaker:** a four-hit copper crab machine charges between the arena edges. Jump over its claws, then strike its open reactor while it recovers.
- **Crystal Hollow — Prism Warden:** a five-hit stone-and-crystal guardian marks three columns around your position before dropping shards. Move into a gap, then rush its exposed core.
- **Sunset Citadel — Sunsteel Roc:** a six-hit gilded mechanical bird alternates low diving passes from either side. Jump over the dive and attack when it lands.
- **Aurora Summit — Frosthorn:** a five-hit ice ram targets a landing spot, leaps, then sends two low ice waves outward. Move away from the marked landing and jump the waves.
- **Cinder Foundry — Furnace Hydra:** a six-hit, three-headed furnace marks alternating floor vents. Stand between the jets, then strike its cooling core.
- **Orbit Gardens — Orbit Lotus:** a six-hit mechanical flower spins satellites along a visible elliptical path. Keep near an edge and rush the core when it descends.

Each boss shortens its warning on its last two health points.

A death restores full boss health, clears its hazards and returns you to the arena checkpoint. Three ring supplies restore protection on each attempt without increasing score or collected-ring records. A boss awards 2,500 points exactly once per run and immediately checkpoints the signed-in score. Stage completion, time records and `game_end` occur only after crossing the unlocked finish. Existing account bests and earlier fastest times remain retained. Boss state is transient and never added to cloud saves.

Analytics assessment: existing stage start/end events and active foreground play time cover these encounters. Boss warnings, hits and defeat use local UI/audio events only; no additional telemetry, identifiers or save fields are needed. The existing shared score tracker checkpoints the boss reward independently of analytics preference.

Boss visuals are original Canvas geometry in `boss-art.js`, with six silhouettes, attack telegraphs, damage feedback and wreckage. Boss silhouettes use no network artwork. `bosses.js` owns deterministic encounter phases; menus and focus loss stop the simulation and animation clocks.


## Stage enemies and obstacles

Each world keeps Patrol Crabs and adds two local enemy types and two local obstacle types. Encounters occupy the authored ground, islands and catwalks of each journey. Open **Controls → enemies & obstacles** for the selected stage's field guide. Amber eyes, marked landing shadows and charging lights warn of attacks; armored enemies show a shield, and green openings indicate vulnerability.

| Stage | New enemies | New obstacles |
| --- | --- | --- |
| Palm Coast | Shell Skipper hops; Coconut Wasp hovers and fires aimed coconuts. | Tidal Geysers burst after bubbling; Driftwood Barricades break under a spin. |
| Crystal Hollow | Prism Bat swoops; Shard Snail alternates a guarded shell and a green opening. | Falling Stalactites mark their landing; Resonance Spikes pulse out of the floor. |
| Sunset Citadel | Lance Sentry winds up a charge; Clockwork Owl sweeps a broad aerial arc. | Sunsteel Pendulums swing across the path; Skyway Updrafts carry airborne jumps upward. |
| Aurora Summit | Snowball Roller accelerates smoothly nearby; Frost Hare makes alternating short and high hops. | Black Ice reduces traction and braking; Avalanche Boulders roll out after a snow warning. |
| Cinder Foundry | Ember Salamander breathes fire; Boiler Beetle charges with armor, then exposes its core. | Foundry Presses drop on a timed warning; Reversing Conveyors push in the indicated direction. |
| Orbit Gardens | Satellite Drone follows an elliptical orbit; Bloom Spitter throws three arcing spores. | Photon Gates charge and fire; Gravity Wells soften gravity inside their marked field. |

Enemy hits award 250–450 points once; breaking logs awards 100 once. Closed snail/beetle armor resists a ground roll, but a descending stomp works. Defeated enemies and broken logs stay cleared after a checkpoint retry, while living attacks reset and projectiles are discarded. A full stage restart restores everything. No moving entity state is saved to cloud storage. Automatic score samples, checkpoint capture and terminal capture include the earned points using the existing six stage boards.

`encounters.js` owns the deterministic state machines, surface-aware placement, movement fields and swept collision checks. `encounter-art.js` draws the twelve silhouettes, obstacle shapes, projectiles and warning cues using Canvas. These assets work without image downloads. Physical movement remains readable with reduced motion enabled; cosmetic animation is reduced. Pauses and menus freeze encounter timers.

Analytics assessment: stage start/end and active foreground time already describe this feature. Enemy defeats, broken logs and updrafts use local audio/visual events only. No new analytics modes, events, identifiers, SDK versions or save fields are needed for these encounters.

Run `npm run test:encounters` for all twelve enemy and obstacle views, six field guides, pause behavior and mobile layouts, in addition to the game tests, checks, browser, stage, boss and graphics suites. The simulation tests verify distinct attacks, armor counters, warning phases, swept hits, surface isolation, bounded projectile lifetimes, retry behavior and once-only rewards. Full-route QA uses ordinary controls and brakes for closed snail shells. Cloud QA continues to verify six independent score boards with analytics disabled. This feature is local until explicitly published.

## Checkpoint special stages

Every reached checkpoint opens an optional **Emerald Circuit** portal. Stop on the ground nearby and press **E / Enter**, **gamepad X**, or tap **Enter circuit**. Read the instructions, then start a 25-second three-lane course. Steer with left/right, jump amber hurdles, roll under purple arches and dodge solid pink barriers. The ring layout changes with the level and checkpoint, and each world's portal/course uses its own accent color. The painted Emerald Sanctuary now features floating temples, waterfalls, a textured marble bridge with gold rails, illustrated jade-and-crystal hazards, a rear-view running/jumping/rolling character, pickup sparkles and ornate portals. The compact progress display, illustrated instructions and results fit desktop, portrait and landscape screens. Reduced motion and missing-image fallbacks are supported.

Finish with 40 rings for a 2,000-point clear bonus. Hits remove five bonus rings; main-level rings and lives are untouched. Even a missed target returns the rings you kept, plus 100 points per ring. Leaving early gives no reward. Starting consumes one attempt at that checkpoint for the current run; reading/cancelling instructions does not. Death cannot refresh used portals. Starting a new main run restores them.

The main level's time, enemies, obstacles, boss, projectiles and collectibles freeze while inside. Return places the player safely at the entry checkpoint with stopped movement and brief protection. Results settle once before the shared score checkpoint and save; returning is not another run start. Rewards count toward the originating level's existing score/ring records, without new boards or cloud-save fields. Identity changes discard the in-flight course with the rest of the run.


Visual update assessment: this presentation change reuses the existing lifecycle events, active play tracking and automatic score checkpoints. It adds no analytics events, score metrics, save fields or SDK releases. A transient collected marker only identifies earned rings for pickup effects.

Run `npm run test:special` plus the simulation, browser, graphics, stages, bosses and cloud suites. Simulation QA clears every registered checkpoint course with ordinary inputs and verifies hazard counters, missed/quit results, pause isolation and once-only rewards. Browser QA checks real keyboard/touch/gamepad entry and controls, safe returns, six themes, mobile layouts and bounded event deduplication, plus all twelve new sprite frames, paused/reduced-motion rendering, missing-image fallbacks and frame cost. Cloud QA verifies bonus score publication to the demo backend with analytics declined and account-switch isolation.


## Power-ups

Each stage has five glowing capsules, one of each type, spaced at least 1,000 world pixels apart. Find them on upper routes, optional ledges or after major platforming challenges. The opening shield/magnet pair and automatic pre-boss shield have been removed; the first capsule is at least 2,400 pixels into the stage. Touch a capsule to collect it; use **Controls → Power-ups** for the illustrated guide.

| Power | Effect | Duration |
| --- | --- | --- |
| Bubble Shield | Absorbs one hit without losing rings and grants a short grace period. | Until hit |
| Ring Magnet | Pulls nearby rings toward the player without pulling through terrain or another route's deck. | 10 seconds |
| Star Power | Blocks damage and defeats robots on contact, including armored enemies. Bosses retain their normal attack windows; falls still kill. | 6 seconds |
| Sky Feather | Adds one extra midair jump using the ordinary Jump button, recharged on landing. | 12 seconds |
| Ring Cache | Grants 10 rings and 1,000 points once. | Instant |

Different powers work together; collecting the same type refreshes its duration. Timers freeze in menus, on focus loss and throughout the checkpoint special stage. Falls clear all powers. Consumed capsules remain consumed after checkpoint retries; restarting a level restores them. Active powers and capsule state are transient and never enter cloud saves or cross account boundaries. Normal magnet-collected rings retain their ordinary 100-point reward; recovering scattered rings never scores again. Cache and magnet earnings use the existing automatic signed-in score and ring boards, independently of analytics preference.

Graphics use original vector emblems, glass capsules, metal pedestals, pickup particles, distinct sounds and matching HUD icons. A bubble, magnetic rings, golden stars and mint wings identify active effects around the hero. The compact phone HUD includes icons and remaining time without covering touch controls. Reduced motion stops cosmetic orbits and bobbing while preserving recognizable effects.


Power-up rarity assessment: the reduction from twelve to five capsules per stage uses the existing once-per-pickup `powerup_collected` event and ordinary earned cache/ring rewards. No new analytics events, score metrics, save fields or SDK versions are needed; existing personal records remain retained.

Validation: `npm test`, `npm run check`, `npm run test:powerups`, `npm run test:browser`, `npm run test:graphics`, `npm run test:bosses`, `npm run test:stages`, `npm run test:encounters`, `npm run test:special`, `npm run test:spindash`, and `npm run test:cloud`. Browser and backend tests use the root local runner with demo emulators.


## Hidden emeralds and Super Sonic

Seven distinct emeralds sit in overgrown niches on small optional ledges above optional platform routes: one each in Palm Coast, Crystal Hollow, Sunset Citadel, Aurora Summit and Cinder Foundry, and two in Orbit Gardens. Every ledge is reachable with an ordinary held jump. The **◇ 0 / 7** button on the title and run footer opens the collection, with optional location hints; stage buttons show that stage's found/total count. Each gem is collected once per profile, across deaths, replays and stages.

Finding all seven unlocks automatic **Super Sonic** transformation whenever a main-stage run holds at least 50 rings. The golden hero has a new eight-frame atlas, aura, transformation burst, sound and status badge. Manual jumps reach twice the ordinary height (sqrt(2) launch velocity), including a Sky Feather's extra jump. Ordinary damage from enemies, projectiles, spikes, obstacles and boss attacks cannot scatter rings or kill Super Sonic. Contact defeats normal robots and breaks driftwood; bosses retain their regular vulnerability windows. Rings do not drain or get consumed by transformation. Falls still trigger a checkpoint retry and clear the form; earning 50 rings activates it again. Starting a new stage resets held rings/form while preserving the unlock. Main-world form and effects freeze during the Emerald Circuit, which retains its separate rules.

Profile **5**, envelope schema **1**, stores `emeralds` as an integer from 0 to 127. Bit 0 is Verdant/Palm Coast, bit 1 Sapphire/Crystal Hollow, bit 2 Solar/Sunset Citadel, bit 3 Frost/Aurora Summit, bit 4 Ember/Cinder Foundry, bit 5 Violet/Orbit Gardens, bit 6 Celestial/Orbit Gardens. All earlier profiles migrate with no discoveries granted. Compatible record merges union the discovery bits; downgrades are rejected. A discovery stages progress immediately through the existing shared SDK, including guest IndexedDB persistence. Separate browser contexts verify actual cloud restoration. Account changes clear the moving run and load only the selected account's collection. Progress reset removes the collection/unlock via the existing tombstone flow, while retained account best scores remain. Ring counts, form, location and active powers never enter the save.

Analytics assessment: `emerald_collected` fires only on a first physical pickup and contains its fixed ID 1–7 plus its owning registered stage. `super_transform` fires on actual form onset with the registered stage only. Restoring a save never emits discovery events. Both use the existing shared opt-out and local-only test collection. Discoveries award no points; Super Sonic combat uses ordinary once-only enemy rewards and the existing automatic six-stage score/ring boards, independently of analytics.

Immutable releases were built on `codex/emerald-hunt-sdk`: analytics **0.20.0** source `79a0b19aae1fcd50e2b370d749abbc99272d19ab`, saves **0.23.0** source `d25236cbc702b74c987f8c6a6d7945d13d926d3e`. Preserve earlier releases. Publication requires the new backend contract and shared SDK files before the new game client; this feature does not publish them.

Run `npm run test:emeralds` for physical discovery, guest reload, atlas decoding, keyboard/touch/gamepad jumps, bounded telemetry and desktop/phone/landscape views. Node tests cover all seven ordinary-jump routes, twofold jump height, threshold sources, immunity, boss windows, pause/special behavior and death/replay/account resets. `npm run test:cloud` checks cross-device collection, transformation unlock, UID isolation, reset tombstones and retained scores with analytics declined. Root `npm test` and `npm run test:accounts` exercise contracts and shared account/save behavior.

## Illustrated bosses and later worlds

All six bosses now have detailed painted idle, attack, exposed-core and defeated poses. Their materials and silhouettes distinguish the copper siege crab, crystal guardian, clockwork phoenix, horned arctic beast, furnace dragon and celestial lotus. Reactor anchors preserve the existing damage windows. Painted fire, ice waves, falling prisms and ornate arena beacons complete the encounters.

Aurora Summit, Cinder Foundry and Orbit Gardens now use bespoke terrain textures, illustrated scenery and enemy/obstacle sprites. Snowy firs and fractured glaciers, steaming copper towers and worn steel, and flowering moon trees and gold-inlaid porcelain give the stages distinct foregrounds. Patrol crabs also gain detailed themed variants. Press parts follow the live collision positions; warning cues remain visible. Local WebP assets require no external image service, retain Canvas fallbacks, reuse bounded terrain caches, and stop decorative movement for pause/reduced motion.

Asset paths, provenance and the complete saved prompts are in [ART.md](ART.md) and [art-prompts.json](art-prompts.json). Run `npm run test:illustrated-art` for asset decoding, six bosses across five combat states, visible target alignment, scenery, enemies, obstacles, fallback rendering and phone layouts. Also run the existing graphics, stages, bosses, encounters, spin-dash, power-up and emerald browser checks for rendering regressions.

Analytics assessment: this presentation change adds no gameplay transitions or stored state. Existing stage lifecycle, active foreground play time and automatic score checkpoints remain appropriate; no additional analytics events, consent behavior, score metrics or backend schemas are required.
