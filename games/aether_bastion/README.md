# Aether Bastion

Tower defense · Magic & technology — 9 worlds · 24 discoveries.

Aether Bastion — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Artwork generation prompts documented in [ARTWORK.md](ARTWORK.md).
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.aether_bastion.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/aether_bastion/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/aether_bastion
```

---

# Aether Bastion

An illustrated isometric tower-defense game in the More AI Slop arcade. Play at `/bastion/`; canonical source is `games/bastion/dist/` in this monorepo.

## Play

Defend a floating citadel through sixteen waves on **Verdant Gate**, **Ember Crossing**, **Moonfrost Reach**, **Tempest Atoll**, **Sunscar Dunes**, **Mycelium Hollow**, **Coral Crown**, **Clockwork Meridian**, or **Astral Causeway**. Open **Build** (or press **B**), choose a defense, then click a numbered site. The palette closes when you choose a tower. Select a built tower to inspect range, upgrade it through three levels, or sell it for 70% of its investment. Towers and research can be changed between waves.

Start with 240 gold and two insight. Clearing a wave earns gold and one insight; bosses on waves 8 and 16 grant two additional insight. Research belongs to the current expedition, with limited points encouraging specialisation or a mixed defense. A new expedition starts fresh while keeping map bests.

| Tower | Role | Unlock |
| --- | --- | --- |
| Bolt Sentry | Fast physical bolts | Available immediately |
| Ember Spire | Magic damage with a small splash | Available immediately |
| Frost Prism | Chills enemies to half speed | Cryomancy |
| Siege Mortar | Long-range explosive area damage | Heavy ordnance |
| Storm Conductor | Chains lightning through four targets | Storm binding |
| Dawn Railgun | Pierces armor and enemies in a line | Flux acceleration |
| Venom Bloom | Cluster poison; corrosion research strips physical armor | Verdant alchemy |
| Void Lantern | Slows and exposes clusters to 20% more damage | Event horizon |
| Sunforge Battery | Short-range flame cone and lingering burn | Solar combustion |
| Aether Relay | Non-stacking damage/fire-rate aura for nearby towers | Resonant network |

Magic research grants damage, range, frost, lightning, **Meteor**, and an Archmage capstone. Technology grants attack speed, range, artillery, railguns, **Overdrive**, and an economy/fire-rate capstone. Meteor targets a 2.5-unit area with a 32-second cooldown. Overdrive doubles all tower fire rates for eight seconds, with a 36-second cooldown. Stillness of time unlocks **Stasis**, slowing all invaders to 20% speed for four seconds, with a 40-second cooldown. Cooldowns use simulation time, pause with the game, and reset at the next wave.

Ironclads resist physical damage; wisps resist magic. Brutes absorb damage, runners test coverage, and escaped bosses cost eight citadel health. Score combines defeated enemies, completed waves, remaining citadel health and speed-of-clear bonuses. Each battlefield has a separate casual leaderboard. Signed-in best scores are recorded automatically and remain after a progress reset.

## Controls and saves

- **Zoom:** mouse wheel over the battlefield, pinch on touch, or the visible + / − buttons. Zoom ranges from 100% to 260%. Drag while zoomed to pan; Reset restores the full view. With the battlefield focused, + / − zoom and Home resets. Dragging and pinching never build towers or cast abilities. Camera framing resets for a new expedition or restored save and does not change progress.
- The game fills the viewport without page scrolling. Build, Research, abilities, pause, speed and Send wave stay in the bottom command dock. Selecting a placed tower opens its compact upgrade/sell inspector. The palette and menus pause combat and audio.
- The top-right wave briefing holds the enemy roster, score and world forecast. Active events and collectible caches also appear on the battlefield. The top-left game menu contains expeditions, the field guide, sound/mix controls, save status and native fullscreen where supported.
- Click/tap cards and build sites. Range previews use the same values as combat. Portrait screens turn the island to fit its long axis down the screen; rotation preserves the expedition.
- **B:** open/close Build. **1–9, 0:** choose a tower. **R:** research. **Space:** send a wave or pause. **M:** aim Meteor. **O:** Overdrive. **T:** Stasis. **C:** collect an available relic cache. **Escape:** cancel placement or close a panel.
- Focus the battlefield and use **arrow keys** to cycle sites; **Enter** builds or selects.
- **1× / 2×** changes simulation speed. The game menu contains sound mute and **Audio mix**, which independently controls music and effects. Device mix preferences survive progress resets. The original stereo score shifts from 78 BPM preparation melodies to 96 BPM combat percussion and 108 BPM boss arrangements, with map keys and tower-mix instrumentation.
- Guest progress stays on this device. Verified arcade accounts can save research, towers, resources, map records and wave progress across devices.
- Checkpoints are coherent **preparation states**. Reloading during combat returns to the start of that wave; no moving enemies or in-flight attacks are serialized.
- Account reset uses the shared confirmation flow. It clears the expedition and resettable records, keeps the username's all-time map bests, and blocks writers until reload. Deleting the account removes private and public records. Other games and device settings are preserved.

## Development


```sh
python3 -m http.server 4191 --directory games/bastion/dist
npm --prefix games/bastion test
npm --prefix games/bastion run check
npm --prefix games/bastion run test:browser
npm --prefix games/bastion run test:visuals
npm --prefix games/bastion run test:combat
npm --prefix games/bastion run test:hud
npm --prefix games/bastion run test:arsenal
node games/bastion/tests/expansion-browser.mjs
node games/bastion/tests/worlds-browser.mjs
node games/bastion/tests/zoom-browser.mjs
node games/bastion/tests/horizons-browser.mjs
node tests/game-cloud/bastion.mjs
```

`BASTION_BASE_URL` can point browser checks at another localhost preview. All automated cloud tests require demo emulators. Tests cover deterministic combat, fifty-four complete map/research playthroughs without extra resources, economy, research prerequisites, enemy defenses, abilities, coherent checkpoints, real browser input, mobile layout, cloud identity isolation, offline reconnect, public projections and confirmed reset/deletion.

## Source and modularity

- `catalog.js`: battlefield layouts, balance, towers, research and wave composition.
- `core.js`: renderer-independent deterministic combat, purchases and checkpoints.
- `worlds.js`: shared deterministic forecasts, weather modifiers, event schedules and cache rewards; renderers/UI read the same rules as combat.
- `combat-effects.js` / `combat-batch.js`: distinct weapon flight/impact sequences, painted VFX, impact-timed defeat sprites and fixed GPU buffers.
- `renderer.js`: Three.js scene composition, illustrated foundations/creatures, moving-mesh and alpha-aware picking, placement ghosts, range indicators, projectiles and labels.
- `tower-rig.js`: painted, articulated weapon assemblies, continuous enemy-facing rotation, local recoil, transformed muzzle anchors and shared geometry.
- `research-tree.js` / `research.css`: illustrated dependency maps, inspection, explicit Discover purchases and responsive research details.
- `camera.js`: bounded anchored zoom, panning, tap/drag/pinch arbitration and input cancellation, independent of combat and save state.
- `art-catalog.js` / `sprite-art.js`: measured raster atlas regions, ten tower designs plus distinct level-three upgrades, six four-frame invader animations, illustrated scenery and shared UI portraits. Gait follows distance travelled; directional art, recoil and status auras freeze with pause.
- `terrain-art.js`: painted cliff material, seeded biome surfaces, irregular island walls and flowing waterfalls.
- `combat-art.js`: bounded GPU particle buffers for trails, sparks, impact debris and smoke.
- `visual.css`: illustrated cards, expedition atlas and enemy field guide.
- `hud.css`: viewport-sized battlefield, adaptive command dock, contextual build/inspection panels and compact menus.
- `app.js`: accessible DOM controls, lifecycle, pause/input adapters and optional shared analytics.
- `audio.js`: original adaptive eight-bar chamber/electronic score, stereo reverb/delay, bass, glass melodies, percussion and tower-specific cues; no streaming or external samples.
- `progress.js`: a small adapter around immutable shared saves SDK **0.12.0**. Auth, conflicts, queues, reset and account identity remain platform-owned.
- Shared analytics **0.11.0** records loading, expedition starts/ends, active foreground time, successful tower builds/upgrades, research choices, ability use completed waves, world-event onsets and cache collections. Payloads contain bounded enums/numbers; no names, credentials, saves or free text. Production analytics collection is disabled locally, and saved opt-outs are respected.

The strict version-1 save validator is `functions/src/contracts/aether-bastion.js`. It validates the research point budget and dependencies, unlocked tower types, unique build sites, level/currency/score bounds and finished-run consistency. Conflicts choose one entire expedition and merge only independent map bests. Firestore access stays behind the existing guarded Functions and deny-by-default client rules.

Generated masters, WebP runtime copies, atlas measurements, checksums and the complete generation prompt set are documented in [ARTWORK.md](ARTWORK.md). Artwork load failures pause play and show a retry message; no new analytics event is needed for this presentation-only edition. Existing bounded lifecycle events and foreground-time tracking remain in the shared analytics adapter. Three.js retains its MIT license under `dist/vendor/`; DM Sans retains its OFL under `assets/`. All runtime assets are bundled locally. WebGL is required for the battlefield; failed graphics initialization shows a visible explanation.

## Publication


## Resonance expansion

Ten distinct tower models and 24 research items retain the original 22-point expedition budget. A run cannot buy every research path. Try poison and corrosion with physical artillery; gravity, frost and Brittle winter with magic; or a relay network with Sunforge and railguns. Higher relay levels improve their aura, but only the strongest relay in range applies. Poison/burn refresh rather than stack. Modular construction raises sell recovery to 85%; selling preserves all other towers. Stasis combines with slows by taking the strongest slow, without multiplying them.

The save format remains structurally version 1: new enum values extend its validated allowlist. Old expeditions load unchanged; an old client encountering expanded research or towers rejects the whole snapshot as unsupported and preserves it. The Resonance release introduced immutable saves SDK 0.6.0 alongside 0.5.0. It retained the original three map boards, wave count and score formula. The Wilder Frontiers extends those records as described below.

Visuals use a textured, bevelled island, fractured cliffs, biome weather, richer portal/citadel details, unique tower silhouettes and upgrades, relay connection lines, status colors, gravity ripples, flame jets and Stasis pulses. Terrain and enemy geometry remain instanced. Reduced-motion settings remove bobbing and reduce particle counts.

## The Wilder Frontiers

Six worlds retain separate casual leaderboards and map bests. The original three keep their classic weather-free rules. The three new worlds have distinct routes, scenery and map keys in the adaptive soundtrack:

| World | Weather | Special event |
| --- | --- | --- |
| Tempest Atoll | Monsoon rain: physical attack range −15%, Storm Conductor damage +35% | Lightning convergence: a one-second marker precedes an area strike every five seconds |
| Sunscar Dunes | Shifting sands: attack range −20%; mortars and relay auras keep their reach | Relic cache: collect 50 + 3 × wave gold during a 12-second window |
| Mycelium Hollow | Sporefall: enemies regenerate 0.3% maximum HP/s; poison damage +50% | Blood moon: enemies move 15% faster and kills grant 50% more gold |

Weather affects waves 2–3 of each three-wave cycle, beginning five seconds into combat. Special events arrive every fourth wave. The forecast shows effects and timing before combat, provides live countdowns, and exposes an accessible cache button (also C). Timers follow simulation speed and freeze with menus, focus loss or pause. A cleared/lost wave ends every hazard. Missed caches do not block progression; claimed caches cannot be collected twice.

Weather, marked strikes and cache claims are transient. Reloading a wave restores its original preparation economy and deterministically replays that wave's events. Settled cache income saves with completed waves. Reloads do not log synthetic world events or start a new expedition.


## Close-up battlefield update

The camera keeps the world point beneath the cursor or pinch center stable while zooming, and limits panning to the island. Ray picking, tower ranges, health bars and Meteor targeting share the transformed camera. Keyboard site navigation brings the selected location into view. Cancelled gestures, focus loss, menus and account transitions release captured input.

All six worlds gain finer stone/metal surfaces, crystal cliff detail, more distinct enemy silhouettes, moving limbs, brighter eyes, detailed tower mechanisms and clearer spell impacts. Cached geometry and instanced enemy parts bound rendering cost; particles and impact rings expire. Camera gestures reuse the shared, consent-aware `feature_used` / `settings` event once per completed action, including a debounce for wheel input. No camera coordinates, per-frame movement, new telemetry schema or save format is added.

## The Far Horizons

Nine expeditions share the same 16-wave format, ten towers and 24-item research tree. The original six routes, difficulty and scoring remain unchanged. Three new layouts bring different tower coverage and enemy mixes. **Expeditions** and **Field guide** are available from the game menu on every screen size.

| World | Route and scenery | Weather | Special event |
| --- | --- | --- | --- |
| Coral Crown | A hooked reef causeway, coral fans, pearl pools and animated sea shelves; more runners | Rising tide slows enemies 18%, but reduces Sunforge direct damage and all lingering burns 25% | Pearl bloom grants magic towers 30% more direct damage |
| Clockwork Meridian | Brass zigzags around machinery, rotating cliff gears and a great skyline clock; more armored enemies | Magnetic squall reduces technology attack rate 20%, leaving magic and relay auras unchanged | Great gear alignment boosts technology attack rate 50%; together with the squall this gives 20% faster firing |
| Astral Causeway | A fractured diagonal star-road, orbiting lens and suspended monoliths; more spell wisps | Gravity ebb speeds enemies 12% and extends physical attack range 20%; relay auras stay unchanged | Astral conjunction doubles ability cooldown recharge without shortening Overdrive or Stasis effects |

Weather starts at five seconds on waves 2–3 of each three-wave cycle. New special events start at ten seconds on every fourth wave and last sixteen seconds. The forecast explains each tradeoff. Events use simulation time, pause with account panels/menus, end on wave settlement, and replay from preparation after a reload. No hazard, camera or scenery state is persisted. Coral's wave-like ambience, clockwork percussion and astral sustained harmonies have different map keys and preparation/combat tempos. Decorative motion honors reduced-motion preferences.

`world-art.js` owns the new scenery and animation helpers using cached renderer geometry. `worlds.js` remains the shared deterministic forecast/modifier source. All new build pads stay clear of their paths and work with zoom, panning and touch input.

Saves SDK **0.10.0** accepts exact original four-field records, Wilder Frontiers seven-field records, and the new ten-field records (nine maps plus best wave). Migration preserves the entire selected expedition and all existing bests; missing newer map bests begin at zero. Unknown or partial record sets fail validation. Older clients reject the expanded set as unsupported, preserving it. Account bests for all nine maps remain after reset, including when an older client later writes its supported save. Public boards keep separate, automatically recorded signed-in bests. Account deletion removes all nine entries.

Analytics **0.7.0** adds the three modes and six approved world/event pairs. Existing start/end, wave-complete and real foreground play-time hooks are reused. Reloading a save emits no synthetic start/event history. All historical SDK releases remain immutable. Backend validators/board definitions and the new central analytics bundle must be released before the game pins them.

## Fullscreen command interface

The battlefield expands between a compact resource header and a persistent command dock. Build and tower inspection appear only when needed; research separates Magic and Technology into tabs. Primary controls fit from 320 × 568 portrait through 568 × 320 landscape and large desktop screens, with safe-area spacing for mobile displays. Longer guides, expedition lists and research content scroll within their dialogs while the game page stays fixed.


Analytics assessment: palette browsing and dialogs suspend the existing active-foreground play predicate; fullscreen changes reuse the approved `feature_used` / `settings` event. Existing build, research, ability and wave hooks remain in place. No new events, identity data, save fields or SDK release are needed.

Research now presents a connected illustrated tree: select any discovery to inspect its benefit and prerequisites, then choose **Discover** to spend insight. Locked nodes remain inspectable. Tower weapons track nearby invaders through a full circle, and each shot originates at the moving weapon tip. See [ARTWORK.md](ARTWORK.md) for materials and illustration provenance.
