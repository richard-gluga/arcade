# Hexsteel: Rift Command

Turn-based tactics · Magic vs machine — One battlefield · Two factions · Keyboard & touch.

Hexsteel: Rift Command — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Artwork generation prompts documented in [ARTWORK.md](ARTWORK.md).
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.hexsteel.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/hexsteel/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/hexsteel
```

---

# Hexsteel: Rift Command

An original turn-based tactics game inspired by handheld army-command games. The Verdant Covenant and Chrome Dominion contest the 30 × 20 Sundering Front, with three river crossings, forward factories and a naval estuary. Both factions are playable against the same-rule AI, with Standard/Cadet opponents. A five-operation branching campaign carries a veteran army between battles; seeded Warfront and UTC daily operations add replayable 24 × 16 battlefields. Fog of war is enabled by default and can be disabled when starting a battle. Existing saves retain their original battlefield and economy.


## Play

Select a friendly unit to see its complete reachable area, including terrain costs, remaining fuel and commander bonuses. Choose a green tile to preview the gold route and fuel cost. Press Confirm move, tap the destination again or press Enter to follow that route square by square. Choose another destination to revise the route; Cancel route or Escape discards it. After arrival, attack, capture, harvest, deliver cargo, build, supply, unload or wait. Selecting another friendly unit after arrival keeps the move and finishes the previous unit's orders with Wait, just like Next unit or Tab. Movement can be undone until an action is committed. Enemy moves animate through the same route system; hidden enemies remain concealed. An unseen blocker stops movement at the last free square and only traveled terrain consumes fuel.

Select a visible enemy to preview exact strike/counter damage, then press Strike. Watch the weapon charge, shot, impact and any surviving counterattack; tap the scene or press Enter/Space to skip. Escape pauses the exchange. Empty owned production facilities open the recruitment menu. End turn passes control to the enemy. Capture their command spire with infantry or destroy their entire army to win. The map marks both headquarters; Mission objective explains the win conditions and locates either base. Click the fog-aware minimap to navigate or My HQ to return home.

Mouse and touch use the same tile controls. Drag to pan, pinch / wheel / + / − to zoom, and Fit for the entire battlefield. On phones the opening view zooms toward your army. Arrow keys move the cursor; Enter/Space selects; Tab cycles ready units; E opens end-turn confirmation; Escape cancels or opens the menu; ? opens the field guide. The guide contains both complete faction rosters and the detailed rules.

## Crystal logistics and construction

The Sundering Front includes ten finite crystal seams (seeded operations have eight), one refinery per faction, and a collector in each starting army. Root caravans and Relay crawlers retain their supply/transport abilities and also gather resources and build structures. The **Harvest & build** map button explains the economy and locates your collector.

1. Move a collector onto a crystal seam and choose **Harvest crystals**. At full health it gathers up to 3,000 per order and carries at most 6,000. Damaged collectors gather `ceil(HP / 10) × 300`. Deposits do not regenerate.
2. Move onto or beside a friendly HQ or refinery and choose **Deliver crystals**. One crystal converts to one spendable aether. Cargo is separate from the bank until delivered, survives reload and embarkation, and is lost with a destroyed collector or carrier. An enemy occupying a drop-off blocks deliveries there.
3. Choose **Build structures**, select a plan, then choose an adjacent blue tile. Review the ghost building and confirm to pay. Previewing, changing plans and canceling cost nothing; a canceled placement still allows movement undo. Construction uses the collector’s action and progresses at the start of its owner’s turns. The builder may leave after laying the foundation.

| Structure | Cost | Own turns | Placement and purpose |
| --- | ---: | ---: | --- |
| Crystal refinery | 4,000 | 1 | Empty meadow/causeway; cargo drop-off, ground repair and resupply; no passive income |
| Foundry | 8,000 | 2 | Empty meadow/causeway; all ten ground classes including collectors; +1,000 income |
| Sky gate | 10,000 | 2 | Empty meadow/causeway; all four aircraft classes; +1,000 income |
| Harbor | 8,000 | 2 | Empty shallows beside deep water; all four naval classes; +1,000 income |

Harvesting, delivering and construction each consume one unit action; movement may precede the action. A completed facility can recruit immediately if its tile is empty, and recruits activate next turn. Construction cannot cover deposits, existing properties, foundations or units. Starting a new foundation requires fewer than eight additional owned structures/foundations; captured additions count toward that limit. The battlefield permits sixteen additional structures/foundations in total, excluding the two starting refineries.

Occupying an enemy foundation overruns it without a refund. Completed structures use the normal infantry capture rules, cover and repair mechanics. The AI mines, delivers, reserves funds for a forward foundry and replaces lost collectors through the same public orders and costs. Property income remains available alongside crystal deliveries, and each mission’s objective remains visible in the HUD.

## Included mechanics

- 18 classes with 36 faction-specific names and detailed original illustrated unit sprites: infantry, anti-armor infantry, recon, battle tank, heavy tank, artillery, rockets, anti-air, air-defense missiles, supply transport, gunship, air transport, interceptor, bomber, cruiser, naval artillery, submarine and landing transport.
- Terrain movement costs and defense, direct and indirect combat, explicit armor matchups, ammunition, fuel, counterattacks based on surviving HP, two-turn property capture, income, paid repairs, resupply, recruitment and a 50-unit army cap.
- Ground/air/sea transports, embark/disembark, passenger losses, same-class unit joining, submarine dive/surface, fog/forest concealment, hidden blockers and commander charge/powers.
- AI captures, recruits, attacks, retreats damaged/out-of-ammo units toward repairs, resupplies, unloads passengers and activates powers. It uses the player's rules and resources. Cadet excludes premium AI reinforcements; it does not change damage or income.
- Cinematic deployment art, textured grass/stone/water, layered buildings and cast shadows, breathing/hovering idle units, movement trails and facing, enlarged combat with illustrated arenas, attack/counter effects, damage previews, persistent turn state, victory/defeat results and a built-in reference guide. Reduced-motion preferences suppress idle motion and shorten travel. The five-operation campaign and seeded Warfront extend the original skirmish. Multiplayer and a map editor are not included.
- Original procedural background music and distinct effects with persisted master mute and independent music/effect volumes. Audio starts on interaction and stops in menus, shared account overlays, background tabs and unfocused windows. The explicit settings preview plays a short sample.

## Campaign, faction tactics and Warfront

The command screen now offers **Campaign & veteran army** and **Warfront operations** alongside the original skirmish. These modes and a fresh skirmish enable the expansion; existing saved battles keep their original rules.

- **Distinct factions:** Covenant infantry, mages and collectors freeze water; mages/wards cast chain lightning; mages rift adjacent allies. Dominion combat units overclock their next shot, then lose health and spend a turn cooling. Dominion collectors deploy shield pylons and anti-air turrets. Select **Tactics & abilities**, choose highlighted targets, inspect the cost/damage preview, then confirm. Canceling spends nothing. AI spells, overclocking and defensive deployments use the same resource, action and visibility rules.
- **Five campaign operations:** capture Ember Crossing; choose the Glass Road escort or Lanterns rescue branch; hold Last Light through seven enemy turns; then destroy the Tempest’s three-part titan or storm dragon. Either middle branch unlocks the defense mission, and the other branch remains replayable. Boss wards reduce core damage by 75% until destroyed. Mission-specific objectives replace the ordinary conquest condition.
- **Persistent veterans:** maintain sixteen roster places and deploy up to eight troops. Survivors retain HP, XP and training; destroyed crews return injured. Reserve aether pays for repairs and recruitment. Thirty XP unlocks Bulwark, Siege breaker or Pathfinder specialization; ranks at 50/100/150 XP each add 3% attack. Mission rewards and defeat recovery funds keep the roster usable. Battlefield recruits can join available roster places after an operation.
- **Reactive terrain and salvage:** heavy weapons burn forests or collapse empty bridges. Fire deals ten damage at turn start and becomes rubble. Collectors rebuild bridges, place cover and recover one-time wreckage. Frozen crossings last two rounds and cannot melt under ground troops. All changes affect movement, cover, combat, rendering and saved state.
- **Replayable Warfront:** a seed reproduces a 24 × 16 map, crystal seams and enemy composition. Select Hunter, Warden or Artificer opponents and clear skies, rift storms, scarce supplies or veteran opposition. Storm cells are forecast before they strike. The UTC daily operation fixes faction, fog, difficulty and modifiers. Fourteen recent personal results retain every setting for Replay; medals reward speed, survival and economy (crew protection on escort/rescue missions).

Campaign/Warfront records, army state, terrain, cooldowns and exact replay settings use bounded version-4 snapshots. Client and server contracts remain byte-identical. Versions 1–3 remain readable; an explicit new expansion battle or career upgrades the state, and downgrades are rejected. Maximum supported snapshots remain below the existing 64 KiB service limit. Outcome settlement is idempotent, including arrival at an extraction beacon and disembarkation.

Analytics assessment: the existing bounded `standard`/`fog` modes continue to describe visibility for actual battle starts/ends and active foreground play. Campaign menus, barracks, ability previews and replays add no new telemetry fields or events. Seeds, mission IDs, veteran traits, resource state and histories are never sent to analytics. Default collection and saved opt-outs stay with the shared client; local/demo collection remains disabled. Existing automatic signed-in merit and victories apply to all modes, independent of analytics consent. Campaign medals/reserves and daily/custom challenge records stay private in progress; they do not create a public daily leaderboard.

Publish the matching version-4 Functions contract before this client. The expansion uses the existing immutable SDK pins.

## Shared services


Automatic player-reported scores use `createGameScores`: maximum earned battle merit (0–999,999) and retained victories (0–99,999). Harvesting, delivery, construction and treasury balances grant no merit. Each defeated unit grants its price / 100 merit; each capture grants 200; victory grants 5,000 plus 100 for each day under 40. Scores checkpoint on settled turns and outcomes before another run replaces them, plus shared periodic active sampling. The server retains account bests on progress reset. Guest imports remain explicit, and account identity changes discard the previous visible battlefield before loading the next namespace.

Analytics uses the shared optional loader, registered `standard` / `fog` modes, actual fresh start/end transitions and foreground player-turn time. Restores do not emit starts; menus, AI turns, movement/combat presentations, hidden/unfocused windows and identity transitions do not accrue active player time. The route, map, industry and combat-presentation updates use these existing bounded events; animation frames, weapon choices, sound cues and skipping add no events. Resource balances, cargo, construction coordinates, tile clicks, army, save, identity and free text stay out of telemetry. Shared default-on collection honors existing opt-outs and never sends production telemetry locally.


## Checks

- `npm test`: deterministic terrain/pathfinding, gathering/delivery/cargo loss, construction placement/costs/completion/overruns, new production facilities, bounded industry saves, economy, capture/HQ victory, direct/indirect combat, air/sea matchups, fuel/repair, embark/unload/passenger losses, joining, powers, fog, bounded snapshots and complete AI battles with and without fog.
- `npm run check`: JS syntax, referenced assets, matching server/client save contract and immutable SDK checksums.
- `npm run test:browser`: real pointer/keyboard/touch orders, route preview without mutation, interpolated travel and paused movement, move undo, harvest/delivery, blueprint cancellation and confirmation, construction completion and recruitment, capture, recruitment, AI turn, save/resume, fog/minimap/objectives, idle motion and reduced-motion handling, all six artwork assets and 36 unit sprites, full roster, desktop and phone/landscape layouts, internally scrolling overlays, rendered Web Audio output, persisted independent volumes and silence in menus.
- Root `npm test` covers explicit save/scoring/analytics registration. Shared account/emulator checks validate the common identity and score protocol.


### Verified 25 October 2026

The 15 game rules tests, 263 platform unit tests and 66 demo emulator tests passed. Browser play was inspected at 1440×900, 390×844, 320×640 and 844×390, including actual touch/keyboard orders, production, attack/counter presentation and phone victory results. Rendered music was non-silent and below clipping; independent volume values and mute survived reload, and menu/account overlays stopped scheduling and cleared voices.

The real game adapter was tested against demo Auth/Functions/Firestore: explicit cloud choice, exact battle restoration, automatic merit publication with analytics declined, live capture checkpoints, account-menu silence and UID switching. The shared browser suite's 31 cases passed across the initial run and targeted reruns. The first run exposed an outdated leaderboard fixture (now includes Hexsteel) and cold emulator timeouts; Hexsteel's integration fixture now serves a real local document and allows bounded startup time.


### Visual overhaul — 25 October 2026

The game now uses detailed illustrated units for both complete rosters, matching environment props and ground materials, cinematic title and battle backgrounds, larger portraits and recruitment art, and an ivory/gold command interface. The map retains the same square grid and pointer/touch coordinates. Terrain is cached between ownership changes; reduced-motion preferences suppress idle movement, title particles and combat shake. Failed art downloads leave readable unit tokens and a playable battlefield. See [ART_DIRECTION.md](ART_DIRECTION.md) for asset locations, atlas order and all generation prompts.

The visual overhaul passed all 15 engine tests, script/SDK checks, the 263 platform unit tests and the complete game browser suite. All six local images decoded and all 36 transparent unit cells were checked. Desktop, portrait phone, narrow phone and landscape layouts were reviewed, including both rosters and real attack/counter scenes. A separate touch check confirmed legible phone combat, automatic landscape zoom, reduced-motion handling and playable fallback with every WebP request blocked. In a local headless Chromium sample, cached 1000×700 map draws averaged about 3 ms; this measures renderer submission, not a device-independent frame-rate guarantee. No live deployment was performed.

### Route planning and the Sundering Front — 25 October 2026

The 23 game tests and 263 platform unit tests passed. The complete game browser suite verified non-mutating route previews, touch confirmation, movement interpolation around corners, Escape/menu pause, focus recovery, undo, fog collisions, minimap navigation, mission objectives, idle animation and reduced motion. Desktop and phone views were inspected; the existing recruitment, combat, victory, audio and exact local-resume checks also passed.

All 66 demo backend cases passed across the initial run and a targeted Hexsteel recheck after updating the old unsupported-version fixture. The isolated Hexsteel browser integration passed with its own demo SDK build: explicit legacy cloud choice, version-2 frontier save/restore, unchanged saved positions during preview, automatic merit, account-menu silence and account switching during animated travel. The broader shared browser run encountered a five-second account-deletion timeout and a concurrent arcade rebuild; it was stopped and is not reported as a full-suite pass.

The expanded-map update requires its matching server contract before the updated game assets are published. Local checks alone do not publish a release.

### Crystal logistics and construction — 25 October 2026

All 38 game rules tests, 264 platform unit tests and script/asset/immutable-SDK checks passed. The full game browser suite passed, including harvesting a full cargo load, delivery into the treasury, free blueprint cancellation with movement undo, touch placement, owner-turn construction completion, recruitment from a newly built foundry, and exact local reloads of cargo and foundations. Desktop, 390×844 phone, 320×640 narrow phone and 844×390 landscape views were inspected. Existing movement, combat, objectives, fog, audio output/preferences, artwork and roster checks remain passing.

The targeted demo Auth/Functions/Firestore contract test passed with finite deposits, carried crystals and a queued foundation in the saved battle, immutable retry handling, rejection of both version-1 and version-2 downgrades, score retention through reset and account deletion. The isolated real-adapter browser test also passed: legacy cloud choice, upgrade to version 3, harvesting and exact cloud restoration, automatic merit with analytics declined, account-menu silence and identity changes during movement. It serves its own demo saves and analytics bundles without altering published SDK releases.

Start a new battle to enable harvesting and construction. Existing battles keep their original economy, and the version-3 backend contract must be deployed before publishing the updated client.

### Battle animation update

All 30 armed faction variants now have named weapon profiles: rune surges, hex/rail beams, lightning, dragonfire, pulse bursts, shells, arcing stars/bombs, missile salvos and underwater trails. Charges, launch sounds, projectiles, impacts and counterattacks share one short presentation timeline. Recoil, a brief impact hold, restrained camera motion, sparks, expanding shock rings, floating damage and draining health bars make each exchange readable. Destroyed Covenant units dissolve into motes; Dominion units break up into sparks and debris.

A final elimination plays before victory or defeat. Rules, scores and the saved outcome settle immediately and exactly once; pausing, skipping, returning to the title or reloading cannot repeat damage or rewards. Menus, account overlays, hidden tabs and lost focus freeze the timeline and silence its voices. Enter, Space and touch skip the scene; reduced motion uses a shorter sequence with stationary weapon traces, fades and no camera shake, lunges or particle bursts. Existing audio mute and separate music/effects levels still apply.

The rendering uses the existing local art atlases and arena. `combat.js` is a pure timeline, `combat-art.js` draws it, and `audio.js` synthesizes cues at actual timeline boundaries. No save contract, shared SDK, backend registration or analytics event changes are required. Combat remains excluded from active player time. This source update is not a live release.


### Campaign and Warfront expansion validation

All 60 game rules tests, all 264 platform tests and the script/asset/immutable-SDK checks passed. Coverage includes spell costs/cooldowns, overclock recovery, shield stacking, turret range, freezing and melting, fire, bridge demolition/rebuilding, salvage, transport rifts, all five objectives for either faction, bounded save sizes, legacy compatibility and three complete seeded AI matches with validation after every order.

The full browser regression passed for tactical movement, combat timelines, audio output/preferences, harvesting, construction, artwork, touch and local restoration. Eleven expansion browser flows passed, including two-step rift targeting, fixed daily settings and the new field guide. They exercise campaign creation, deployment selection, veteran repairs/training/recruitment, spell previews, shield placement, overclock combat, terrain changes, boss completion, animated escort extraction, exactly-once rewards and complete challenge replay settings. Desktop, 390 × 844, 320 × 640 and 844 × 390 views were reviewed.

The isolated demo Auth/Functions/Firestore callable test and real-adapter browser test passed. They verify exact version-4 campaign/terrain/trait saves, immutable retries, rejected downgrades and malformed data, reset-retained bests, account deletion, explicit legacy cloud choice, automatic scoring with analytics declined, account-menu silence, identity switching during movement, army creation before deployment and exact campaign cloud restoration. The tests own their demo bundles and cleaned up their test users. No production data, shared SDK releases or live Hosting were changed.

### Final player-experience polish

Ability cards explain the exact blocking condition (funds, ammunition, cooldown, heat, unit cap or targets). A confirmed target opens an order receipt with the cost and each affected enemy’s damage. Enter confirms a reviewed ability; `A` moves keyboard focus from the map into its action buttons, normal Tab navigates controls, and Shift+Tab exits the map. Focus is restored across dialogs and roster changes.

Mission briefings locate individual rescue crews, extraction sites and defensive objectives. Compact battlefield reminders show crew health/deadlines, rescue progress, defense duration, boss wards and forecast storms. Medal checklists distinguish goals still on track from medals actually earned. The title screen identifies the saved mission, day, faction and turn before resuming.

Campaign cards distinguish locked, available, active and completed missions. Barracks show deployment readiness, health bars, wounds and available specializations. **Repair all crews** presents the complete cost and applies atomically; it never changes deployment selection. Recruitment and training retain scroll/focus and the original deployment briefing. Sticky menu actions remain reachable on narrow phones. Ordinary units can no longer merge into turrets or boss components, and automatic paid repairs count toward the spending medal.

**Battle pace** offers Standard and Swift (2× movement, combat and AI presentation) in Sound & settings. It is a device preference separate from progress and audio, tolerates blocked storage and survives progress resets. Both settings settle identical tactical results. Arcane ice, teleportation, chain lightning, shield activation and mechanical overclock now have distinct restrained sound cues and map effects. Map effect time pauses with menus, hidden tabs and lost focus; reduced motion uses stationary/fading effects. Hidden/unfocused frames skip rendering, and title/menu background rendering is capped at 30 fps. Overlapping sound-preview timers cannot interrupt a later battle.

Analytics assessment: these refinements keep the existing settings-open event and actual battle lifecycle tracking. Pace changes, selection, previews, repairs, animation frames and roster navigation add no telemetry; no new schema or SDK release is needed. Existing consent, local collection restrictions, automatic signed-in scoring, UID isolation and native account controls are preserved. Published Hosting remains unchanged.

Validation for this polish pass: all **65 Hexsteel rules tests** and script/asset/immutable-SDK checks passed. All full browser assertions completed successfully for campaign, Warfront, combat, legacy tactical play, harvesting, construction, responsive layouts, artwork, audio and local saves. The full browser process received SIGTERM after writing its passing summary; the final focused controls and combat runs subsequently exited successfully. The harness now explicitly closes only its owned HTTP connections during teardown. Six focused polish flows verify keyboard confirmation, detailed damage receipts, paused effects, phone menus, army refits, navigation context, mission destinations, device preference persistence, identical Swift movement outcomes and five audible ability cues below clipping. Desktop, narrow portrait and landscape screenshots were inspected. The isolated demo callable and real-adapter browser checks passed again, including exact expanded cloud restoration, automatic scores, account silence and identity isolation; test users were removed.
