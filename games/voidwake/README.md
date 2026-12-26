# Voidwake

Space exploration · Ship management — 53 technologies · Ten research branches.

Voidwake — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.voidwake.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/voidwake/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/voidwake
```

---

# Voidwake

A full-screen, autonomous deep-space ship management game. You command the I.S.V. Peregrine; its crew flies, fights and repairs under your orders. Authored source is in `dist/` and requires no build tool.


## The expedition

- Allocate reactor cells among seven powered systems. Reactor damage reduces the grid; engineering repairs the priority system, then the most damaged room. Hull repair competes with system repair and consumes alloy. Life-support starvation depletes oxygen and eventually hull.
- Assign six crew members to stations, expanding to eight with habitat research. Each assigned crew member increases station efficiency; reactor crew add power cells. The animated cutaway shows their positions, engine plumes, shields, damaged rooms and installed expansion bays.
- Plot autonomous routes through twenty-two destinations per sector. Investigate anomalies, salvage wrecks, recover asteroid resources, trade at havens and collect signal fragments. Limited fuel creates route choices; cooldown-limited emergency collectors prevent stranding.
- Manage six alien types with distinct burst, evasion, regeneration, shield drain, shield piercing or heavy shielding behaviors. Set posture and target priorities; order flight, overcharge, researched missiles or researched negotiation. Standing orders can exclude hostile destinations and trigger escape below 28% hull.
- Research 53 upgrades across five known and five discovery-gated branches. Every upgrade changes simulation rules. New drone bays, habitat wings and the spinal lance also change the ship silhouette. Research and repairs progress with simulated time and available crew/power.
- Follow seven milestones through an eight-sector narrative. Recover three signal fragments and complete the Dawn beacon (including Singularity calculus) before the final crossing. Continue the same ship into progressively harder exploration, up to a final sector-99 completion. Explorer mode reduces incoming damage and keeps a separate merit board.

## Controls and accessibility

Travel reveals clickable worlds in the main scene. Tap a floating salvage object to send a drone. Crew, drones, power cells and researched blueprints can be dragged or selected and then assigned to a room. Damaged rooms dispatch engineers directly. Chart opens the optional complete sector map. Build presents illustrated projects and ready blueprints; Full tree retains the complete research catalogue. Balanced, Explore, Battle and Repair presets redistribute existing power cells without bypassing reactor limits. Interior reveals the interactive cutaway; Details opens individual power controls on demand. Mouse/touch selects systems and destinations. `1`–`5` open Ship, Explore, Upgrades, Crew and Log; Space pauses; M mutes; F requests native fullscreen. Shortcuts are suppressed in dialogs, form controls and shared account menus. All essential canvas interactions have equivalent labeled HTML controls. The star chart supports keyboard activation.

The shell fills `100dvh`, with bounded internal scrolling. Desktop, portrait and landscape layouts have integrated controls. Native dialogs trap focus and restore it on close. Major anomaly decisions, dialogs and explicit pauses stop simulation. First contact has a live countdown, then the ship follows standing orders. Losing focus pauses safely; returning requires Resume.

Original procedural music uses a four-chord ambient progression, bass drones and glass arpeggios, with an added combat rhythm. Finite synthesized voices provide distinct navigation, scans, lasers, missiles, impacts, discovery and victory cues. Gesture startup, a limiter, muted background/account views, separate music/effects volumes and saved mute are built in. Settings live under `voidwake:settings:v1`; resetting gameplay retains them. DM Sans is bundled under its OFL license; the ship interior, scene objects, enemies and score synthesis are original code. The nebula and exterior ship sprite were generated with the built-in image tool; exact prompts and saved asset paths are recorded in `artwork.json`.

## Saves and shared services

`progress.js` exactly mirrors `functions/src/contracts/voidwake.js`. The bounded version-4 envelope stores the entire current ship, map, travel, job, anomaly decision, research, combat timers, RNG, logs and records. It resumes the exact checkpoint without replaying rewards. Forty log entries, at most twenty-two current-sector nodes, twelve treasures and three equipped relics bound growth; device preferences are separate. No offline elapsed-time simulation runs while the game is closed.

One shared saves SDK provides native accounts, explicit guest import, UID-specific archives, immutable retries, conflict choices, revision-checked reset and deletion. It owns all signed-in persistence. `voidwake:guest:v1` is only the optional-SDK fallback/import key. New default construction does not upload. Score checkpoints sample real merit during active play, at discoveries, arrivals, research, victories and sector transitions, and before replacing a run. Account bests survive progress resets. Boards are Expedition merit, Explorer merit and furthest sector.

Analytics uses the optional shared loader, default collection policy and saved opt-outs. It records real expedition start/end, foreground play time, approved settings/account/leaderboard opens, and bounded successful research/discovery/sector/victory/contact transitions. No identities, save payloads, log text, resource balances, coordinates or seeds enter telemetry. Restoring an archive is not another game start. SDK failure leaves guest gameplay available.

## Verification

```sh
npm --prefix games/voidwake test
npm --prefix games/voidwake run check
npm --prefix games/voidwake run test:browser
npm --prefix games/voidwake run test:cloud
npm --prefix games/voidwake run test:frontier-browser
```


Simulation tests cover seeded navigation, resources, all research dependencies and effects, damage/repair, life-support loss, every faction, immediate missile settlement, escape, diplomacy, no-fuel recovery, exact continuation, campaign/endless gates, corrupt-save rejection and randomized valid state transitions. Browser tests exercise actual controls, surveys, research, crew, combat, archive restoration, optional-service failure, touch layouts, dialogs, focus/account pauses, live audio output, offline-rendered music/effects levels and preference retention. Cloud tests use only disposable demo identities to check automatic score publication, full archives, resets, account switches and deletion.

## Initial delivery verification (historical)

Desktop (1440×960), portrait phones (390×844 and 360×740), and landscape phones (844×390) were exercised with real pointer/touch controls and inspected screenshots. The small-screen map pans inside its viewport; enlarged SVG hit areas support touch. Native fullscreen entry/exit, dialog focus, account-menu suspension, mute retention, archive restoration and blocked optional services were checked. The soundtrack was measured both live and through offline rendering: music RMS approximately 0.018, effects RMS 0.011, peaks below 0.17, and muted output exactly zero.

All 14 game simulation tests and 220 root tests passed. The shared account suite passed 41 emulator tests and 30 browser tests. The game-specific demo cloud test verified actual archive and score documents, retained records after reset, stale revision rejection, separate accounts, and complete deletion cleanup. No production test accounts or scores were created.




## Visual command deck revision

The main scene now fills the play area with a textured Peregrine, nebula, parallax stars, shield shell, engine exhaust, destination objects and visible alien encounters. Beam exchanges, recovery drones, damage smoke and brief arrival/discovery effects make events visible. Exterior and Interior views share the same saved ship; researched bays, habitat and lance remain visible. A generated image failing to load falls back to the original canvas vessel and starfield.

Permanent system and order sidebars were replaced by a compact contextual action strip and four power presets. Encounter decisions start with Fight / Escape; stance and target controls live under Tactics. Dock opens the supply trade panel. Upgrades presents concise next-project cards; all 37 technologies and three hidden branches remain available. The title and handbook are shorter. No save schema, identity, score policy or immutable SDK changed. Existing voyages resume their original allocations; new voyages start with balanced power.

Analytics assessment: the existing run lifecycle, foreground play-time, successful discovery/research/combat transitions and approved settings/account events cover this revision. Power allocation, view switches, rendering frames and sprite effects do not send new events or game state. The shared loader, opt-outs and account-independent automatic score flow remain in place.


Revision verification: 18 simulation/bridge tests and the full shared unit suite pass. Browser playthroughs passed at 1440×960, 390×844, 360×740 and 844×390, including phone combat/tactics/escape, presets, manual system control, surveys, upgrades, crew, audio, account pauses, mute persistence and archive reload. Assets and immutable SDK checks passed. The scoped upload check verified 26 owned files while preserving 1,644 unrelated files and all Hosting settings.


## Illustrated exploration and live incidents

All 37 technologies, eight ship systems, seven destination classes, nine anomaly scenes and six enemy factions have individual painted artwork. Five WebP atlases are used by the cards, dialogs, system controls, sector chart and canvas scene. `art.js` documents the tile mapping; `artwork-expansion.json` records every built-in image-generation prompt and saved asset path. Animated reticles, plasma fronts and warning sounds accompany the new decisions. HUD markup is cached so periodic updates keep input controls stable.

The deterministic director offers eight field events (solar fronts, debris, reactor runaway, distress calls, alien transmissions, gravity seams, patrol ambushes and boarding drones) plus a heavy-attack warning specific to each enemy faction. Field response windows are 10–14 simulation seconds; combat warnings are 6 seconds. Explorer grants 60% more time. The first event arrives after 12 active seconds outside a haven; subsequent events generally wait 20–34 seconds after resolution, with no immediate repeat. Havens remain safe, and a critically damaged ship receives opportunities instead of further random hazards. Avoidance orders with powered sensors suppress random patrol interception.

Each card shows the costs, rewards and missed-deadline consequence. Power, installed technology and supplies determine which responses are possible. Travel and recovery teams hold position during a decision; repairs, research and combat continue. New events return the game to Ship and 1× speed. Pause, dialogs, account overlays, lost focus and hidden pages freeze deadlines. There is no offline catch-up. Surviving an interception resumes the original travel/job; it never marks an unrelated location explored.

Save rollout: protocol/schemaVersion stays 1, while the state envelope advances to version 2. The backend accepts both envelopes. The browser migrates v1 deterministically, adding director state and the existing encounter's node origin without resetting progress, RNG or records. Version 2 persists deadlines and intercept origins; `canReplace` rejects a stale v1 client overwriting v2. Deploy the compatible Functions contract before the scoped game release. Existing immutable SDKs remain untouched.

Analytics assessment: actual first contact uses the existing bounded `encounter` action, and signal discoveries use `discovery`. Incident text, choices, resources and countdown ticks generate no new telemetry. Automatic score checkpoints include completed responses, and remain independent of analytics consent.

Additional checks: `npm --prefix games/voidwake run test:events-browser` exercises real countdown responses, power-dependent options, account/pause silence, and exact interrupted-journey reload at desktop and both phone orientations. The simulation suite covers all nine incident types, missed deadlines, old-save migration, rejected downgrade, escape/negotiation/victory context, unique atlas mappings and seeded long-running event sequences. Cloud tests persist a partially elapsed crisis and reject an old client's downgrade.

Expansion verification: 29 game tests and 220 root unit tests pass. Both browser suites pass at 1440×960, 390×844, 360×740 and 844×390; live and offline audio checks remain clean, including zero muted output. The cloud emulator verifies an active emergency, interrupted travel, retained scores, UID isolation, rejected v1 downgrade and deletion. Shared account checks pass all 41 emulator tests and 30 browser tests (the first run had a deletion-UI timeout; the full rerun passed). The scoped candidate check preserves 1,644 unrelated files and all Hosting settings.


## Frontier expansion and evolving ship

Current content totals: 22 destinations per newly generated sector, 13 destination classes, 16 sector themes, 18 authored anomalies, 53 research projects across ten branches, 12 collectible treasures and 15 incident types. Existing 14-node maps keep their exact routes until the next gate. Ruins and observatories reveal Gravity engineering and Machine ecology. Vaults contain treasures, comets supply fuel, gardens heal the ship, and shipyards offer safe trading. Successful risky anomaly expeditions and defeated elite enemies can also yield treasures.

Treasure discoveries automatically fill up to three relic slots. Upgrades → Treasures lets players swap their loadout. All twelve relics have explicit effects; no fourth slot can be equipped, repeated discoveries cannot duplicate a relic, and swapping shield relics never grants free shield charge. Duplicate treasures become useful supplies and data once the collection is complete. Every destination allows one deep scan for a hidden treasure or supply cache; the searched flag survives reloads.

The bridge adds Boost (Q), Barrier (E), Repair team (R), and Deep scan (G), with visible resource costs and cooldowns. Quick crisis responses build a streak; every third quick response grants data and fuel. Missed or slow responses break the streak. Six additional incidents include micrometeor storms, a wandering merchant, coolant blooms, a machine stowaway, future research transmissions, and endangered treasure caches. The director starts after eight active seconds away from safety and ordinarily waits 12–22 seconds between field events. Havens and shipyards remain safe; Explorer retains longer deadlines and lower damage. Deadlines always use pausable simulation time.

The exterior evolves into Pathfinder at four installed projects, Vanguard at twelve, Leviathan at twenty-six, and Dawn Ark at forty. The four illustrated forms keep the original ivory/teal identity while expanding engines, armor, hangars and weapons. Equipment accents, floating drones, living conduits, gravitational rings, fitted relic lights, shield pulses and engine boosts reflect installed technology and current orders. Hull damage creates persistent scars. Damaged compartments smoke; failed compartments darken and show an offline indicator. Tapping an exterior system opens its repair controls without forcing a view change; the equivalent labeled Systems controls remain available.

Powered systems at 12% health or below stop working; a failed reactor runs on six backup cells. Repair teams restore 25 system health or hull for eight alloy and do not depend on the workshop. With fewer than eight alloy, a failed system can be restarted at 13% health for free, avoiding permanent stranding. Ordinary hull healing cannot resurrect a destroyed ship. Phoenix protocol explicitly grants one reconstruction per sector. Visible repair drones target the section actually being repaired.

Artwork uses the built-in image-generation tool. Four new WebP atlases and their exact prompts are recorded in `artwork-frontier.json`. Source atlases remain local project assets. Existing immutable shared SDK releases are unchanged.

The version-3 save envelope preserves equipment, treasures, scans, ability cooldowns, quick-response records and Phoenix usage. It accepts and deterministically migrates historical v1/v2 archives, including their exact RNG, pending research, travel, combat origin and incident deadlines. The server rejects an older envelope replacing a newer one. Protocol/schemaVersion remains 1. Deploy the compatible backend contract before the scoped game release.

Analytics assessment: first treasure discoveries reuse the registered `voidwake_progress: discovery` event, without item IDs or free text. Existing research, first-contact, victory, sector, lifecycle and active-play transitions cover the remaining progression. Ability button presses, equipment choices, render effects, streak counters, timers and save contents add no telemetry. Treasure and response rewards checkpoint automatic scores independently of analytics preferences.

The frontier simulation suite covers content mappings, old-map migration, all new upgrade mechanics, all relic slots, resource/cooldown rules, emergency restarts, one-time scans/rewards, actual system shutdown, Phoenix limits, fast-response rewards, and malformed-save rejection. The frontier browser suite exercises five ship forms, damage and exterior repairs, all 53 research cards, treasure swapping, scanning, active abilities, three new encounter responses, the 22-node map and archive restoration at 1440×960, 390×844, 360×740 and 844×390. The cloud test additionally persists equipped relics, searched destinations and an active boost alongside an interrupted journey, research and crisis, then rejects a valid old-client v2 downgrade.

Frontier verification: all 42 game tests and 220 shared unit tests pass. Baseline, incident and frontier browser suites pass across all four viewports; music/effects remain audible with exact-zero muted output. The demo cloud test passes expanded archive restoration, valid v2 downgrade rejection, automatic scores, resets, UID isolation and deletion. Shared account validation passes 41 emulator tests and 30 browser tests. The scoped upload check validates 36 game files and preserves all 1,644 unrelated live files and Hosting settings.

## Living cosmos

Every existing and new sector now has black holes, pulsars, erupting stars, ion nebulae, supernova remnants and stellar nurseries. Protected station orbits show civilian traffic. Sixteen new celestial/traffic illustrations are in `assets/cosmos.webp`; the exact built-in imagegen prompt is retained in `artwork-cosmos.json`. Canvas layers add accretion flows, sweeping polar beams, corona loops, expanding shock fronts, starbirth, orbiting moons, comets, freighters and multi-depth star motion.

Travel integrates visual velocity for acceleration, boost and deceleration, strengthens engine trails, pulls the camera back and brings the destination closer. The cruise readout uses the simulation's actual propulsion multiplier and estimated arrival time. Battles show weapon charging, faction-colored fire, raider volleys, swarm projectiles, leech tendrils, missile trails, shield impacts and expanding wreckage. Engine tones and a danger heartbeat join the original soundtrack. Reduced motion removes travel streaks, camera motion and shake; pause, decisions and account overlays hold the scene clock and audio.

`cosmos.js` derives environments and burst cycles from the saved seed, sector, node and simulation time. No save schema or immutable SDK changes are required, including for migrated 14-node maps. Route cards disclose counters and the extra 24–40 data earned once per survey. Burst warnings precede shield drain; depleted shields expose the hull. Raising shield output or installing Harmonics reduces pressure by 70%; boosted sensors or Analysis reduce pulsar/nebula exposure by a further 65%; Barrier blocks it. Explorer mode reduces pressure. Ambient exposure begins in the final 45% of a route and pauses during encounters, anomaly choices and timed response cards. Safe ports have no exposure. Black-hole gravity slows travel to 85%, or 65% during surges; Fold drive and Graviton sails overcome the drag. The incident director favors hazards and opportunities appropriate to the region while keeping its low-hull recovery deck and avoidance orders.

Analytics assessment: these weather phases and visual effects add no event stream. Existing bounded discovery/encounter/research lifecycle events and foreground play time remain sufficient; automatic score checkpoints and shared saved opt-outs remain unchanged. No simulation state, node coordinates or incident text is transmitted.

`npm run test:cosmos-browser` checks six environments, visible preflight warnings, boost acceleration, frozen simulation/scene clocks, combat effects, reduced motion, account silence and rendered adaptive audio at 1440×960, 390×844, 360×740 and 844×390. The simulation suite additionally covers deterministic weather and archived phases, legacy-map compatibility, protective systems, non-stacking threats, gravity/propulsion, single survey payouts and extended resumed expeditions.

Cosmos verification: 52 game simulation tests and 220 shared unit tests pass. Baseline, incident, frontier and cosmos browser suites pass across the four desktop/phone viewports; live audio remains audible, muted renders are exactly silent, and reduced-motion and account pause behavior pass. Visual review caught and corrected a hazard label collision and a small-phone alert overlapping the engine hotspot. The scoped upload check validates 39 game files while preserving 1,644 unrelated files and all Hosting settings.


## Direct ship command

The main scene is now the primary control surface. Travel shows nearby destinations in space; cargo, incoming ordnance, enemy guns/shields/engines, damaged compartments and installation hardpoints are interactive targets. Five tools expose crew, drones, power, travel and construction without leaving the scene. Duplicate station tabs have been removed. Chart, Roster and Full tree remain optional detailed views. Tap-select/tap-target and keyboard buttons provide alternatives to dragging.

Visible fires, breaches, boarding parties and invasive growth replace ordinary reactor/boarding/bloom response cards. Engineers walk to emergencies, work on them, then return to their original stations; occupied responders stop contributing station bonuses. Fires can spread. Bulkheads contain fire and venting, evacuate responders and disable the room (a sealed reactor uses six backup cells). Critical damaged systems have direct repair markers. Other timed incidents use a compact warning and short orders beside the visible threat; only new alien research discoveries retain a story dialog.

Four physical drones share repair, salvage, interception and construction. Exploration sites expose a survey core, supply wreck and rare cache. Recovery takes time, cargo only pays on return, partial work survives recall, and recovered objects remain empty on revisiting. Multiple deployed salvage drones increase patrol signal. A patrol can arrive while recovery continues, putting those drones at risk; recall secures returning cargo. Lost drones can be rebuilt for ten alloy. The main survey is retryable after a loss. Autonomous escape recalls drones before jumping. Enemy attacks approach as interceptable missiles, beams or boarding pods; pods that reach the hull create boarding emergencies.

All 53 research projects now produce a blueprint. Place it on the matching physical hardpoint and pay its alloy construction cost; a shared drone builds it using workshop power. Upgrade effects and hull evolution apply only when construction finishes. Existing installed research migrates as installed machinery. Crew, power and drone assignments therefore compete across simultaneous jobs.

`operations.js` contains deterministic emergency/crew/drone/build behavior. `ship.js` shares output and capacity calculations with the core. `command-scene.js` paints and positions accessible world targets, animated responders and cargo. New state stays inside a bounded `deck` record in envelope v4; protocol/schemaVersion remains 1. v1/v2/v3 archives retain their routes, RNG, pending legacy jobs, research, incidents and records. Older clients cannot replace a v4 save. Deploy the compatible Functions contract before publishing the scoped client.

Analytics assessment: actual upgrade installation, discovery, first contact, victory and sector transitions continue using the existing registered events. Dragging, individual work orders, timers, cargo state and locations add no telemetry. Automatic score checkpoints cover real rewards and remain independent of analytics consent. Native accounts, UID isolation, reset-retained bests, opt-outs and immutable SDK releases are unchanged.

`npm run test:operations-browser` checks direct orders with real mouse dragging, touch and keyboard input, including containment, crew return, power transfers, blueprint construction, simultaneous salvage/recall, enemy targeting and interception. Run it alongside the baseline, incident, frontier and cosmos browser suites. Simulation tests cover the four-drone budget, lost cargo, patrol pressure, one-time rewards, station tradeoffs, deterministic work resumption and bounded v4 validation. Cloud tests persist active hazards, crew orders, construction, salvage and incoming ordnance through the guarded demo Functions API and reject a stale v3 replacement.

Direct-command verification: 71 game tests and 221 shared unit tests pass. All five game browser suites pass at 1440×960, 390×844, 360×740 and 844×390, including real mouse dragging, touch placement and keyboard responses. Shared accounts pass 41 emulator tests and 30 browser tests. The real demo cloud test passes v4 work-in-progress restoration, stale v3 rejection, scores with analytics declined, reset tombstones, account switching and deletion cleanup. Live/offline audio checks retain audible music/effects, bounded peaks and exactly silent muted output. The scoped upload check verifies 42 game files and preserves all 1,644 unrelated live files and Hosting settings.

## Guided first voyage and living operations

New expeditions and Explorer voyages default to **Guided start**. Uncheck it on the launch screen to begin with every tool, or use **Skip guide** during the voyage. The opening teaches eight actions on the actual ship: choose a destination, recover a wreck with a drone, contain a small fire, transfer a power cell, research Composite hull, install its blueprint, scan for hidden supplies, and choose whether to fight or escape a raider. Each lesson reveals the relevant controls, shows one short instruction and highlights the physical target. The full research tree, detailed stations, additional abilities and faster simulation unlock at graduation. New expeditions from the results screen return to the launch options.

The first voyage suppresses random incidents, weather damage and salvage patrols. Its fire cannot damage the hull or spread, first-contact decisions have no deadline, and incoming fire is slower and gentler. The combat lesson still uses real autonomous batteries, targeting, interception and escape. Completion restores the normal director after a 30-second breathing space. Skipping preserves the current ship and operation. The guide introduces mechanisms without separate practice-only controls or automatic completion of player orders.

Archive version 5 stores the optional, bounded tutorial stage alongside the complete voyage. Versions 1–4 migrate with the guide disabled, preserving existing routes, research, RNG, crew and active operations. Older clients cannot overwrite a v5 archive. The browser and Functions contracts remain identical. The shared immutable saves and analytics SDK pins remain unchanged; tutorial stages stay private in the save, while actual research, discovery, encounter and victory transitions reuse the existing bounded telemetry. Prompt displays and restores emit no extra analytics or run starts. Automatic scores and account best retention remain independent of analytics consent.

`flight-operations.webp` supplies sixteen transparent painted sprites: four utility drone roles, two probes, missiles, boarding pods, six alien ship types, boarding automatons and infestation. Canvas adds curved drone paths, engine exhaust, welding sparks, salvage beams, scanning rings, cargo return, enemy shield fields and charging weapons, damage smoke, fire tongues and embers, breach jets, and moving boarders. Reduced animation and focus/pause behavior remain respected. Sprite provenance and the exact built-in image-generation prompt are in `artwork-operations.json`.

Verification includes the complete guided walkthrough at 1440×960, 390×844, 360×740 and 844×390, keyboard and touch target reachability, opt-out and mid-voyage skip, migration and downgrade rejection, patient reading without surprise attacks, fight/escape graduation, and deterministic resume. Existing desktop/phone gameplay, optional-service failure and rendered audio checks cover normal campaigns. Demo cloud checks additionally save and resume a guided first flight, persist skipping, and preserve the account isolation, automatic scores, reset and deletion checks.
## Inhabited decks and battle salvage

The interior uses eight painted overhead room textures rather than equipment thumbnails: reactor, drive, shield coils, weapon loaders, laboratory, sensor bridge, habitat and workshop. A connected service spine, doorway hatches, metal floor plates, power indicators and crew in pressure suits make the cutaway an inhabited deck. Responders follow corridor routes using the saved order's actual travel progress. Reactor and shield coils, turbines, weapon charging, sensor sweeps, laboratory holograms and fabrication sparks respond to power and activity. Failed rooms darken; damage leaves scorch marks; sealing closes the hatch. Installed equipment fits along compartment walls, while drone and habitat research extend the hull. The interior camera gives the deck more space on desktop and portrait phones. Pause and reduced motion retain their existing behavior. `artwork-interior.json` records the built-in image-generation prompt for `assets/interior-deck.webp`.

Every victory grants **100 crew XP** as well as supplies and expedition merit. XP is derived from the existing saved victory count, so existing campaigns immediately retain earned experience and no save migration is needed. At 100 / 300 / 700 / 1,500 / 2,500 XP the crew becomes Blooded / Seasoned / Veteran / Elite / Legend. Each rank automatically adds 4% battery damage, 5% repair speed and 3% research speed, capped at +20% / +25% / +15%. This campaign progression is separate from the existing automatic merit leaderboards; reset-retained account bests are unchanged.

Raider salvage contains laser/missile/flak blueprints, swarms carry tracking/repair/nanite designs, leeches reveal living technology, wraiths reveal phase geometry, sentinels reveal precursor technology, and titans reveal gravity engineering. A victory recovers the first still-missing faction blueprint, skipping installed projects, owned blueprints, active research and construction. It unlocks the associated hidden discipline when necessary. Recovery bypasses research time/data, but installation still requires the correct hardpoint, alloy and an available construction drone. Once that faction's designs are known, its blueprint reward becomes 60 extra data. Stronger factions yield larger supply caches; sentinels and titans also retain their guaranteed relic reward. Resource caps are respected and the receipt reports the actual amount received. Fleeing and negotiation do not award victory XP or combat salvage.

First-contact orders preview the victory reward. A short, dismissible salvage display shows supplies, XP, promotions, recovered art and hidden research, with a direct action to fit the blueprint. Rewards are already granted by the simulation; displaying, dismissing or restoring the interface never grants them again. The journal retains the reward record. Tutorial completion mentions its first combat reward while retaining the gentle combat lesson and optional skip.

Analytics assessment: the existing bounded victory event covers combat progression and the existing discovery event covers newly unlocked disciplines. XP, faction loot, names, render frames and save contents add no telemetry. Automatic score checkpointing, consent independence, native accounts and immutable SDK pins are unchanged. All progression uses the existing version-5 archive; no Functions contract update is required.

`test:interior-browser` checks powered, damaged, offline and sealed decks, encounter rewards, actual blueprint construction and archive restoration at 1440×960, 390×844, 360×740 and 844×390 using keyboard and touch. Simulation checks cover all six factions, meaningful rank bonuses, capped payouts, duplicate prevention, pending-project preservation, escape and deterministic archive restoration. The cloud suite also persists a recovered phase blueprint, unlocked discipline and earned XP through the guarded demo Functions API.


## Three captains, three opening ships

The new-expedition screen offers three illustrated captains. Tap a portrait to compare its fitted module, supplies and signature power; the chosen captain persists while changing difficulty or opening settings. Continuing an archived voyage always resumes that voyage's captain, irrespective of the next-expedition selection. All three are available immediately in both difficulty modes.

| Captain / ship | Starting advantage | Signature power (C or touch) |
| --- | --- | --- |
| Mara Voss / Ironwake | +35 maximum hull; missile launchers installed; 8 missiles | Broadside: 42 damage through normal shields, then +60% battery damage for 8 seconds; 60-second recharge. Requires an engaged enemy and working weapons. |
| Lyra Vale / Starling | Ion drive installed (+25% travel); +20 fuel; jumps cost 1 less (minimum 3) | Phasewake: 3× travel and escape speed and 75% less incoming damage for 8 seconds; 55-second recharge. Requires travel or combat and working engines. |
| Orin Kade / Foundry | Repair drones installed; +40 alloy; construction gets a further ×1.25 speed multiplier | Nanoforge: +30 hull, +20 integrity in every room, +30 health to surviving drones; repairs ×2 for 8 seconds; 75-second recharge. Requires damage or an internal hazard. Destroyed drones still require rebuilding. |

Starting modules are physically installed and have their normal research effects, without granting score, XP or research-completion telemetry. Captain powers consume no supplies, cannot stack or reset through reload, and run on simulation time. Pause, hidden/unfocused windows and account overlays stop their timers. Guided start remains on by default: loadout bonuses apply immediately, signature powers unlock after finishing or skipping the guide. Hull markings, ship names, active power effects and distinct synthesized sounds reinforce the choice. Portrait provenance and the exact built-in image-generation prompt are in `artwork-captains.json`.

Archive **v6** stores only an optional bounded captain ID and its cooldown/active timers. Older v1–v5 campaigns migrate to a neutral legacy captain, retaining their exact ship and resources; choosing a new captain requires a new expedition. Old writers cannot replace a v6 archive. Maximum hull rises to 470 only for Voss. The browser and Functions validators remain identical; deploy the compatible Functions contract before the game. Existing immutable SDK releases, automatic merit/sectors boards and retained account bests are unchanged. Captain choice and cooldowns remain private save data; existing bounded lifecycle, successful progression and foreground-time analytics continue with saved opt-outs respected.

`npm test` exercises all loadouts, actual combat/travel/escape/repair/build effects, full tutorials, timer persistence, migration and forged save rejection. `test:captains-browser` covers each captain on desktop, both phone portrait sizes and landscape, keyboard/touch activation, viewport bounds, pause and resume. The cloud check resumes a real Phasewake activation through the demo guarded save service and retains the existing account isolation, scores and reset checks. HUD combat actions and powers preserve their DOM buttons while percentages and recharge text update.

## Touchpad-friendly interception

During combat, a fixed **Intercept** button and **X** shortcut send available drones at the current volley, prioritizing the shortest time to impact. One press can cover several threats. Each threat gets at most one interceptor; green checkmarks show assigned targets. Drones still take time to reach a missile and sustain normal wear, so timing and the shared four-drone budget matter. Repair, salvage and construction drones keep their orders. The button shows incoming threats, impact time and drone availability, and keeps its position as countdowns change. Phone controls move above the combat panel to stay reachable. The tutorial teaches the same command through its fixed guide button and X.

`test:interception-browser` covers slow pointer input, touch, keyboard use with another button focused, responsive hit testing, busy drones, modal/account input isolation and archive resume. Simulation tests cover priority, duplicate prevention, wear, rewards, tutorial gating and deterministic restoration. This uses the existing v6 drone/projectile archive; no backend or SDK changes are needed. Analytics assessment: existing encounter/victory and foreground play-time events already describe this activity; no new input or per-projectile telemetry is useful. Interception merit continues through the existing automatic score checkpoints.
