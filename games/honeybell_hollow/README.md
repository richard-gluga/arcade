# Honeybell Hollow

Cozy · Exploration · Bee life — Three bee classes · Quests · Day & night.

Honeybell Hollow — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.honeybell_hollow.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/honeybell_hollow/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/honeybell_hollow
```

---

# Honeybell Hollow

A cozy, original 3D bee adventure in a pastel meadow. Choose a worker, scout or fighter, complete jobs and requests for the hive, and grow a colony of happy neighbours.

- **Worker:** gather nectar from flowers, carry it home and finish the delivery job.
- **Scout:** survey distinct flower patches and report discoveries to the hive.
- **Fighter:** patrol the meadow and shoo wasps and hornets away with two close-range wing bursts. The hive restores hearts; a defeat brings the bee home without losing job progress.
- Completed jobs award honey and hive spirit, advance role mastery, and unlock harder jobs on subsequent shifts. Basket, wing and heart upgrades help every role.

Open **Skills (K)** to grow your bee from level 1 to 10. Gathering earns 3 XP, delivering earns 2 per drop, surveying earns 25, helping a friend earns 15, clearing a web earns 10, and shooing a pest earns 15. A quest hand-in adds 35 XP, a completed shift adds 75, discovering a distant flower adds 50, and returning its map adds 60. XP follows successful actions and settled rewards; failed interactions, resting, casting and restoring a save grant none. Level thresholds are 0, 60, 150, 280, 450, 650, 900, 1200, 1550 and 1950 total XP. Each new level grants one point, with nine points to distribute across six talents of up to three ranks:

- **Pollen pockets:** carry two more nectar per rank.
- **Nectar knack:** gather one additional nectar per flower per rank.
- **Dancing wings:** fly 6% faster per rank.
- **Weather wisdom:** reduce weather slowing, weather/distance energy drain and wind drift by 20% per rank.
- **Brave wingbeats:** add 0.4 m wing-burst range and reduce its cooldown by 10% per rank.
- **Honey heart:** gain one additional heart per rank.

Talents stack with honey-bought upgrades and help every class. Redistribute points for free at the hive with an empty basket; doing so does not refill an ability cooldown. Rank 2 in Nectar knack unlocks the worker’s **Nectar song**, which refills harvested flowers within 6 m. Rank 2 in Dancing wings unlocks the scout’s **Tailwind**, giving 35% extra speed and halved wing fatigue for five seconds. Rank 2 in Brave wingbeats unlocks the fighter’s **Honey shield**, absorbing one hit within five seconds. Only the current class’s ability is equipped. Press **R** or tap its button to cast for 25 energy, with a 24-second cooldown. Each has its own particles and musical cue; Tailwind has visible air rings and Honey shield has a glowing bubble.

**Level 4 unlocks class changes.** Finish your current shift and choose another calling in the Skills journal’s Classes tab at the hive, or select a new class before the next shift. XP, talents, honey, colony growth and discoveries carry over; completed results keep their original role. Level gains show an XP toast, new skill points, a waggle dance and a celebratory buzz. Menus, celebrations and background time pause ability timers and the world together.

Each shift also offers three requests from the cook, pathfinder, guard or nursery keeper. Fifteen authored requests rotate across shifts and roles: daisy breakfasts, rainbow nectar jars, clover cakes, scouting trails and maps, sunflower patrols, helping tired bees, and clearing flight paths. Open **Hive requests** or press **Q** to check progress and follow a request. Return to the hive to hand in completed requests; rewards settle once, including ready requests handed in with the main job.

Open **World atlas**, tap the minimap, or press **J / M** to plan an adventure. The **480 × 480 metre world** has **20 flower expeditions**, **30 interactive landmarks**, **10 exploration trails**, **10 rest camps** and **81 leaf shelters**. The new frontier adds 178% more explorable area. All three bee classes can explore.

The original Lavender Rise, Silverbrook Glade and Moonpetal Wilds remain intact. New destinations include Honeycrisp Orchard, Lilyglass Lagoon, Strawberry Downs, Ribbon Meadow, Fernwood Hollow, Glowcap Grotto, Dewdrop Ruins, Stargazer Ridge and Amberwind Heights. Day flowers open 05:00–19:00, night flowers 19:00–05:00; the atlas lists each window. Discovering a flower earns 75 spirit and 50 XP. Bring its map home for 100 spirit, 60 XP, honey and colony growth. Each reward settles once.

Find treasures in a giant teacup, a picnic and a hollow log; help friends at a petal windmill, a paper boat, a lost kite and a watering can; meet the snail postmaster, listen to a giant shell, inspect an old garden gate and watch dandelion seeds; explore an acorn observatory. Every first landmark visit earns 25 XP, 40 spirit, one colony growth and its listed honey reward. Return to rest camps any time to restore hearts and energy; repeat visits never award more progress. Six trails each combine three landmarks with one or two returned flowers. Share the completed trail at the hive for 60 XP, 100 spirit, honey and growth, once per trail.

The atlas has selectable markers, keyboard navigation, flower/landmark/trail tabs, saved field notes and route buttons. The minimap shows nearby places, threats and shelters, with an edge marker for distant goals. Connected pebble paths cross the countryside. Selected routes, discoveries and visits survive rescues, role changes and saves. The Fly home button is always available.

Distance from the hive marks four risk bands: home meadow (<28 m), outer trails (28–48 m), far country (48–65 m) and deep wilds (65+ m). Fifteen wasps and ten birds patrol the expanded world. Pursuit gets faster and warnings shorter farther out. Wing fatigue increases, especially after dark; energy below 10 slows flight. Leaf cover restores energy, while camps and the hive restore hearts too.

A full day lasts **four minutes of active play**, beginning at 08:00. Lavender opens from 05:00–19:00 and moonflowers from 19:00–05:00; glassbells stay open all day. Night brings blue lighting, fireflies, glowing mushrooms, warm hive and bee lights, slower nectar regeneration and a softer, lower waltz. Birds stop beginning new hunts at night; existing warned attacks still resolve, and wasps stay active.

The six-minute weather pattern alternates sunshine, breeze, rain, mist and wind-driven rain in 45-second stages. Sunshine refills nectar faster; rain slows flight and drains wing energy; wind drifts flying bees sideways (dash resists it); mist shortens visibility. Conditions are more demanding on distant trails. Global weather never causes unavoidable heart damage; marked local rain clouds still have their own dodgeable drops. The weather strip shows the next change six seconds ahead; the field guide includes a forecast. World time, weather and bloom state pause during menus, celebrations, completed shifts and background time, and continue exactly from saves without offline catch-up.

Sticky webs slow flight and drain energy, gusts push bees off course, and clouds warn before heavy rain costs hearts. Hornets still patrol the meadow, alongside wasps and birds. Every role can clear webs, help tired bees and shoo nearby hornets; fighters have a faster, wider wing burst. Dash through wind or out of rain, and rest safely at the hive. Recovery retains quest progress.

The meadow’s larger neighbours have distinct, avoidable attacks:

- **Wasps** patrol flower patches, chase nearby bees, mark a red trail, then lunge at the marked position. Dodge sideways, dash away, or hide. Two wing bursts shoo a wasp and count toward guard jobs, with one spirit reward per shoo.
- **Birds** spot exposed bees, circle with a warning (shorter in the wilds), then dive at the marked spot. Forty-nine green leaf shelters give real cover: fly into a leaf ring and press **H** or tap **Hide**. Moving, tapping Leave, or pressing H again leaves cover. The nearest-shelter button helps during pursuit.

The hive protects against all attacks, including ones already aimed at it. Wasps buzz and birds chirp. Every attack locks its target before striking; its warning, strike and recovery phases pause with the game and survive saves. All recovery retains quest progress, nectar and colony growth.

Colony growth unlocks a nursery at 4, a garden at 10, a honey loft at 18, lanterns at 28 and another cottage at 42, increasing the colony from 5 to 32 bees. New buildings and neighbours appear in the meadow. Helping friends and handing in quests or jobs triggers a brief waggle dance, floating hearts and an original three-part happy buzz. Hive dances happen in front of the entrance so the building cannot hide them. Celebrations pause gameplay, respect reduced motion, and wait through menus/background interruptions; reloading never replays rewards or celebrations.

Use WASD or arrow keys to fly, E/Space to interact, Shift to dash, and Escape/P to pause. Click the meadow to fly to a point, or click the destination label to follow the current objective. Phones have a flight thumbstick, dash control and contextual action button.

The orthographic meadow, bees, hive, flowers, pond and scenery are procedural Three.js models. The waltz, happy bee buzzes and collection, delivery, discovery, combat and completion cues are original procedural audio. DM Sans is bundled under its included OFL license; Three.js retains its MIT license. No remote art, font or audio service is required.

The game fills the viewport without document scrolling; long menus scroll internally. Native dialogs pause input and audio. Master mute and separate music/effects volumes persist under `honeybell:audio:v1`. Audio starts after a gesture, stops when paused, hidden, unfocused or in the account menu, and releases completed voices. Static scenery is batched by material and its shadow map is cached; wings, ripples and bees animate independently.

## Saves and shared services

One shared save client stores the complete version-7 state: role, position, health, energy, nectar, flower regeneration, discoveries, hornet state, job progress, earned honey, mastery, upgrades, colony growth, quest settlement, patch harvests, helped friends, cleared webs, shelter state, adversary positions/targets/phases, world time, selected expedition, discovered flowers, returned flower maps, XP, learned talents, persistent class choice, ability cooldown/duration/shield state, visited landmarks, selected landmark and settled exploration trails. Version-1 through version-6 saves migrate on a copy without changing old scores, balances or the active shift; previous jobs contribute colony growth. Old colonies receive a one-time XP credit equal to their existing hive spirit and retain class access between shifts. The server accepts all seven versions and rejects replacement with an older state version. The explicit server schema is `functions/src/contracts/honeybell-hollow.js`. Account changes clear the old simulation; queued snapshots retain their captured identity epoch. Time does not advance while away. A legacy guest-only fallback uses exactly `honeybell:guest:v1` if the shared SDK cannot load.


Analytics **0.61.0** adds bounded `bee_training` actions for successful learning, casting, class changes and respecs, with authored skill/ability/class IDs only. XP totals, levels, talent builds and ability timers remain private save state. It registers worker/scout/fighter modes and bounded successful gather/deliver/survey/protect/complete/quest/help/clear/grow actions. The bounded `bee_expedition` event records successful set-out, discovery and return transitions with one of twelve authored flower IDs. The bounded `bee_explore` event records first landmark visits and settled trails using authored IDs only. Repeat visits, rest, map browsing, weather/time ticks and restored discoveries emit no events. The bounded `bee_encounter` event records successful hide/dodge/shoo actions with a static adversary category; warnings, animation frames and restored encounters emit no new encounter actions. Request hand-ins and colony milestones emit one bounded event per successful action, with no quest IDs or narrative text. Resumes create no new starts; menus and background time are excluded. Shared collection is enabled by default, saved opt-outs are respected, and local/demo events stay local. Scores work independently of analytics. No positions, names, identities, narrative text or save payloads enter analytics.

The immutable SDK artifacts were created from clean, isolated source commits on `codex/honeybell-sdk` to preserve concurrent workspace work. Their manifests record exact provenance. Existing SDK releases remain unchanged.

The garden graphics update adds no player actions or progression state. Its foliage, butterflies, fireflies, water, lighting and bee expressions remain entirely in the renderer; existing lifecycle, gameplay and foreground-time analytics cover play unchanged. Decorative animation emits no events. Saves, score checkpoints, account behavior and pinned SDK versions are unchanged.

## Development and checks


```sh
npm --prefix games/honeybell-hollow run build
npm --prefix games/honeybell-hollow test
npm --prefix games/honeybell-hollow run check
HONEYBELL_TEST_URL=http://localhost:4174 npm --prefix games/honeybell-hollow run test:browser
HONEYBELL_TEST_URL=http://localhost:4174 npm --prefix games/honeybell-hollow run test:quests
HONEYBELL_TEST_URL=http://localhost:4174 npm --prefix games/honeybell-hollow run test:adversaries
HONEYBELL_TEST_URL=http://localhost:4174 npm --prefix games/honeybell-hollow run test:expeditions
HONEYBELL_TEST_URL=http://localhost:4174 npm --prefix games/honeybell-hollow run test:training
HONEYBELL_TEST_URL=http://localhost:4174 npm --prefix games/honeybell-hollow run test:graphics
HONEYBELL_TEST_URL=http://localhost:4174 npm --prefix games/honeybell-hollow run test:identity
HONEYBELL_TEST_URL=http://localhost:4174 npm --prefix games/honeybell-hollow run test:audio
HONEYBELL_TEST_URL=http://localhost:4174 npm --prefix games/honeybell-hollow run test:cloud
```


Validation covers deterministic job completion, single settlement, upgrade costs, movement bounds, hornet recovery, malformed saves, record bounds and privacy allowlists. Browser checks exercise real keyboard/touch actions, all roles, save/reload, menus, sound preferences and desktop/portrait/landscape layouts. Rendered audio checks measure music and effects separately, clipping, mute/background silence and completed voice cleanup. Demo cloud checks exercise automatic periodic/end scoring with analytics declined, offline reload/retry, account switching and reset-retained bests.

Registered at `/honeybell-hollow/` with one arcade card and a thin `deploy.sh` wrapper. Source creation and local validation do not publish the game. A release needs the new Functions contracts and SDK artifacts before, or together with, game Hosting; use the monorepo publishers.

## Initial game verification · 26 October 2026

- Six game-rule tests and all 274 platform unit tests passed. Module syntax, server/client contract parity, vendored checksums and the 32-file production build passed.
- Real browser checks passed at 1440×900, 390×844, 844×390 and 320×568, including all three roles, keyboard flight, click navigation, touch joystick, menus, save/reload, audio preferences and unavailable optional services. The final visual pass also checked role previews, return-to-title framing and landscape touch dash.
- Rendered music and representative effects were non-silent, below clipping, and released every finished voice. Mute and inactive mixes rendered exact silence. Audio settings survived reload.
- Demo cloud checks passed with analytics denied: periodic/terminal scores, offline retry/reload, account switching, delayed queued snapshots across an identity switch, and reset-retained bests. Disposable test accounts were removed.
- Scoped dry-run and upload checks passed, preserving 2,284 other Hosting files and all settings. The live release was unchanged.
- The broader account regression run passed 67 backend tests and 43 of 44 browser tests. The existing Orbital Bastion browser fixture returned `unsupported` where it expected `choice`; its game code and fixture were left unchanged. This run used a temporary port 4191 in the isolated checkout because another process owned port 4174. The temporary port substitutions were restored afterward.

## Colony expansion verification

All 275 platform unit tests passed. Twelve game tests cover all 15 requests, single settlement, role parity, hazard counterplay, rescue recovery, bounds and legacy migration. Browser checks exercise actual help/clear/hand-in actions, request navigation, colony buildings, visible dances and buzzes, muted/paused playback, save/reload without duplicate rewards, desktop and 390/320-pixel portrait and 844-pixel landscape journals. Audio renders verify music, effects and the celebration buzz independently for audibility, clipping and voice cleanup, with zero output while muted or inactive. Demo cloud checks cover version-2 quest and colony fields, offline restore/retry, identity isolation, automatic scores with analytics denied and reset-retained bests. These changes have not been published.

## Adversary expansion verification

All 20 game-rule tests and 278 platform unit tests passed. Encounter coverage checks fixed targets, warning time, bird concealment, movement leaving shelter, wasp settlement, stomp/swat differences, refuge safety, progress-preserving rescue, version-2 migration and malformed encounter snapshots. Real browser checks cover keyboard and contextual controls, attack avoidance, reload during hiding, audio/pause, bounded telemetry, and desktop/portrait/landscape layouts. The broader gameplay suite and audio renders passed; new warning/impact cues are audible, unclipped and silent when muted or inactive. Demo cloud tests migrate a version-2 cloud save into version 3, retain adversary state through offline reload, isolate identities and preserve score/reset behaviour. No live deployment was made.

## Expedition and world-cycle verification

All 27 game-rule tests and 279 platform unit tests passed. Rules cover every role's expedition discovery and one-time return reward, bloom windows, distance-based fatigue and pursuit, weather transitions, shelter recovery, defensive actions at sleeping flowers, version-3 migration and malformed snapshots. A 25-minute simulation across regions, weather and predator phases stayed valid.

The existing gameplay, quest and adversary browser suites passed. Expedition browser checks travel beyond the old boundary with real controls, map and return flowers, grow the colony, restore exact paused world state, exercise rain/mist/storm visuals and shelter recovery, and check the field guide and controls at desktop, 390/320-pixel portrait and 844-pixel landscape sizes. Night labels and the phone expedition journal were adjusted after visual inspection. Day music, night music, environmental cues, adversaries and celebrations render audible, unclipped audio and release their voices; muted/inactive renders remain silent. Demo cloud checks migrate version 3, save and restore a far-country version-4 expedition, and retain offline retry, identity isolation, automatic scores and reset-retained bests. Build, syntax, contract parity and immutable SDK checksums passed. No live release was made.

## Experience and training verification


The existing gameplay, quest, adversary and expedition browser suites passed. Training browser checks exercise earned levels, talent allocation, all three active abilities, one-hit shield protection, paused timers, reload without duplicate rewards, class changes between shifts and desktop/390/320-pixel portrait/844-pixel landscape layouts. A simultaneous colony milestone and level-up keeps both announcements. Visual inspection also refined the selected-class portrait and shield visibility around large scenery.

Rendered ability sounds and level-up buzzes are audible, unclipped and release their voices; muted/inactive mixes remain silent. Demo cloud checks migrate a version-4 save once, restore XP/talents/class and exact active ability timers, retain offline retry and identity isolation, and preserve automatic scores with analytics denied and best scores after reset. Disposable test accounts were removed. Build, module syntax, contract parity and immutable artifact checksums passed. No live deployment was made.

## Live publication · 27 October 2026


The game release is `6e3d790a1871c26e` and the subsequent arcade release is `eaa5ccd01b2a6ffa`. The final audit verified all 21 pre-existing cards unchanged, exactly one new Honeybell card, 1,612 unrelated files unchanged, all 696 previously published immutable SDK files unchanged, and identical Hosting settings. No whole-site Hosting CLI release was used.

All 280 platform tests and 36 game tests passed, as did the game and arcade upload checks. Live desktop and phone checks exercised actual flight, nectar collection and XP, Skills/classes, expeditions, audio and exact guest save/reload. Card image loading, search and desktop/phone layouts passed. The 15 affected deployed Functions are active; all 61 source modules in each deployed archive were verified against the intended release. This production smoke used guest play; authenticated save round-trips were covered by the prior demo emulator tests.


Production verification limitation: Google App Check rejected the automated browser’s reCAPTCHA attestation (`403 App attestation failed`), so public leaderboard/ideas reads returned `401` and live leaderboard availability was not verified. Enforcement was preserved. Guest gameplay and local saves passed; authenticated save behavior remains covered by demo tests plus deployed source verification.

## Larger world verification · 27 October 2026


Exploration rule coverage exercises every role, every flower and landmark, repeated visits, rest camps, trail prerequisites, rewards, map bounds, defensive bursts near landmarks, strict malformed-save rejection and exact v5 migration. Browser coverage exercises atlas keyboard routes, first visits and repeated visits, camp healing, trail hand-ins, distant day/night flowers, audio buzzes, bounded local events, exact reload and desktop/390/320/844 layouts. Demo cloud checks include saved far-world position, landmark visits and settled trails alongside offline retry, UID isolation and reset-retained account bests.


All 42 game-rule tests and 281 shared-platform tests passed. Desktop/phone gameplay, exploration, original expeditions, weather, day/night, audio and demo cloud suites passed. Final public-site checks verified exact authored asset bytes, real movement/gathering/XP, Skills, 12 expeditions, 30 selectable atlas markers, 18 landmark entries, six trails, audible music, paused silence and exact guest save/reload on desktop and phone. The prior production App Check headless-verification limitation remains documented above; authenticated v6 saves were exercised against demo emulators, while production backend source was independently verified.

## Garden graphics verification · 27 October 2026

The rendering update adds painted meadow textures, swaying grass and clover, shaped flower petals, smooth shimmering water, warmer lighting, leaf texture, butterflies and night fireflies. Bees gain fuzzy surfaces, bright blinking eyes and wing veins; the hive gains an awning, windows, flowers and honey jars. The narrowest phone quest panel leaves more of the bee visible. No progression rules, save schemas or shared service versions changed.

All 42 game-rule tests, module/asset/contract/checksum checks and the desktop/phone gameplay suite passed. The graphics browser suite passed all three class previews, far-country flower scenes, night/rain/storm conditions, shield and tailwind rendering, paused water, reduced motion and 390×844, 320×568 and 844×390 layouts, with no page or shader errors. Repeated class previews retained exactly 310 geometries and 14 textures; sampled play scenes used 94–382 draw calls and 140,270–330,400 triangles. These are headless software-renderer resource checks, not physical-device frame-rate measurements. Screenshots were visually inspected; artifacts remain in ignored local QA storage.


After transient network timeouts, the public-site verification passed exact asset-byte checks and real desktop/phone flight, gathering, XP, Skills, atlas, music, paused silence and exact guest save/reload. The new renderer reported no shader or page errors. No backend or platform release was made for this graphics update; the prior authenticated-production verification limitation remains unchanged. Owned preview/emulator processes were stopped after verification.

## Arcade card refresh · 27 October 2026

Honeybell Hollow now appears first in the arcade library with its existing three-bee illustration, updated copy for the 12 wildflower destinations and 18 landmarks, and a direct `/#honeybell-hollow` anchor. The canonical card is in `apps/arcade/index.html`; it remains the only Honeybell card. Existing registered play/share analytics and account/score controls are reused without new events or SDK changes.

All 281 shared tests and the scoped upload check passed. Desktop and phone preview/live browser checks verified card order, artwork, search, layout and navigation into the game. Published source: `ab735ca9326f9e69b84054aef7f7865aeb4c50bd`; Hosting version: `5f79eff6bc25c2bc`. The full audit confirmed that only `/index.html` changed: all 2,539 other files, all 792 immutable SDK files, the other 21 cards and all Hosting settings were preserved. The current Orbital Bastion release was retained, the Honeybell graphics build was unchanged, and the shared lease was released.

## Player and friend/foe readability · 28 October 2026

The player wears a blue ribbon in every class and has a blue-and-cream tracking ring plus a screen-sized `YOU` badge. Friendly bees have hearts; tired friends have `♥ HELP` badges. Wasps and hornets use a separate copper-and-plum model with narrow bodies, angular wings and pointed tails, topped by warning diamonds. The local radar uses a blue player dot and enemy diamonds, and the help guide explains the same symbols. The fixed marker pool follows rendered positions through celebrations and hiding, hides defeated/rescued creatures, and clears on the title screen. Night lighting does not dim the symbols, so shape and text remain useful without colour.

Analytics assessment: these are visual cues and help text, with no new player action or progression transition. Existing game lifecycle, encounter and foreground play-time tracking remain in place; no per-frame marker telemetry is added. Rules, save schemas, scoring, audio and shared SDK pins are unchanged.

All 42 game-rule tests, 281 shared tests and the final scoped upload check passed. Gameplay, adversary, graphics and identity browser suites passed, including desktop/390/320/844 layouts, keyboard/touch controls, all classes, night/rain, grayscale, reduced motion, defeated enemy cleanup, rescue/reload, celebration tracking, hiding and title cleanup. A close-combat fixture verifies that another creature's badge cannot cover `YOU`. Temporary phone messages sit clear of the player in portrait and landscape layouts. Screenshots were visually inspected, including the overlap fix. Repeated class previews retained 311 geometries and 14 textures; sampled scenes used 102–397 draw calls and 141,200–331,696 triangles with no page or shader errors. These are software-renderer checks, not physical-device frame-rate measurements.


Public-site checks verified authored asset bytes, the new markers and help legend, real desktop/phone flight, gathering, XP, Skills, atlas, music, paused silence and exact guest save/reload. The final CSS bytes and temporary-message clearance were then verified on the public site at 390×844, 320×568 and 844×390. The existing production App Check headless-verification limitation above remains unchanged; this renderer update does not alter authenticated services. Owned preview/emulator processes were stopped and test artifacts remain in ignored local storage.

## Toddler removal · 28 October 2026

Removed the giant toddler model, limbs, shadow, warning footprints/handprints, impact effects, pursuit and attack logic, danger UI, sound cues and help instructions. The meadow keeps its wasps, hornets, birds, weather and shelters. Honey shield still blocks one attack, and bird rescues retain quest progress.

The existing version-6 save shape and pinned SDKs remain unchanged. The old `threats.toddler` payload is retained solely for compatibility with existing local/cloud saves and strict shared validation; gameplay never advances or acts on it. Restoring a save during any old toddler phase cannot trigger damage, warnings, sound or rewards. No backend migration is required.

Analytics assessment: removed toddler encounters emit no further events. Existing wasp/bird encounter events, lifecycle tracking, foreground play time and automatic score checkpoints are unchanged. Historical telemetry allowlists and immutable SDKs are preserved.

All 42 game-rule tests, 281 shared tests, module/contract/SDK checks and the scoped upload check passed. Regression coverage restores every legacy toddler phase with both attack types in daylight and at night, retains honey/XP/colony progress, and verifies no damage, warnings or encounter rewards. Shield coverage now uses a wasp lunge, and bird rescue coverage checks retained quests. Desktop/phone gameplay and adversary browser suites passed controls, real wasp shooing, bird concealment, pause/audio, telemetry, exact save/reload and 390/320/844 layouts. Screenshots of the cleared meadow and shelter were visually inspected. Rendered remaining music/effects/cues were audible, unclipped and silent when muted or inactive, with completed voices released.

Published source: `98f339e699ed958716451bba55ff3f5267adbfdf`; game Hosting version: `f4cf2863b79b72ea`. The complete release audit preserved all 22 arcade cards, all 2,425 other Hosting files, all 792 immutable SDK files and the full Hosting configuration. The shared lease was released. No backend or arcade release was made.

The public-site check passed 21 authored asset-byte comparisons, confirmed the toddler renderer and help references absent, and exercised real desktop/phone flight, gathering, XP, Skills, atlas, music, paused silence and exact guest save/reload. Existing saves keep their version and progress. Owned preview/emulator processes were stopped; captures, audio and release reports remain in ignored local QA storage.


## One more little adventure

Open **Adventures (B)** from the flight dock. Its four journal tabs connect five new gameplay systems:

- **Gathering rhythm:** harvest different flowers within seven seconds to build a chain (up to 12). Every third flower adds three combo honey; tapping E in the gold timing window adds nectar and two honey. Holding E keeps ordinary gathering available, but perfect timing needs a fresh press. A clean predator dodge refreshes an active chain, adds two combo honey and earns five XP. Deliver to bank the bonus. The meter, rising chime and nectar burst make the timing visible and audible.
- **Short outings:** Brookside Picnic, Orchard Post and Wildwood Wander have 3½, 4 and 4½ minute active-play budgets. Collect three seed satchels, choose an optional golden-seed detour, and return home to bank honey, seeds, XP and colony growth. Returning early earns partial rewards. Timeout, retreat or rescue loses only unbanked outing satchels; earned progress remains safe.
- **Functional hive buildings:** spend honey and seeds on a nursery (two nectar every 20 seconds, usable by every class), kitchen (up to three flight snacks), and petal tunnels to discovered rest camps. Snacks restore a heart and energy, plus 20% flight speed for 45 seconds. Construction, baking and choosing a companion happen at the hive.
- **Bee friendships:** Bumble, Mallow and Peaches each have three sequential, authored chapters. Real gathering, delivery, outings, helping, web clearing and pest shooing advance their favours. Claim each chapter at home for honey, a seed, XP, growth and a celebratory dance. Chapter one unlocks that friend as a companion; chapter three improves their nectar, flight or protective perk.
- **Meadow surprises:** four-dewdrop rainbow trails follow rain; sunset firefly races use six hoops and a 40-second timer; Pip the beetle visits with a tiny seed cart. Rewards settle once per occurrence and events return naturally. There are no daily attendance rewards or offline timers.

The journal is a paused, keyboard-accessible dialog with phone layouts. **F** or the snack button eats a packed snack. Outing and event destinations use the existing navigation button and minimap. Buying buildings adds their nursery, kettle kitchen or floral tunnel to the rendered hive. Companions have heart labels; player and hostile identity markers remain intact. No toddler model or active hazard returns.

`life.js` supplies pure mechanics called by `core.js`; `life-ui.js` supplies journal/HUD presentation, and `life-scene.js` owns fixed render pools. The bounded shared `honeybell-life.js` contract is copied into authored `dist/` by the build. v7 migrates v1–v6 on a copy with empty new progression and no replayed rewards. Cloud saves include every timer, event phase, unbanked combo, outing, friendship and building; automatic merit/jobs scores use the existing retained boards. The game pins immutable saves **0.64.0** and analytics **0.61.0**. New analytics contains only bounded successful actions and bee classes.

Run `npm run test:life` against the local demo preview for the complete five-feature browser loop; `npm run test:cloud` verifies the expanded snapshot through the actual guarded demo service, including offline retry, account isolation and retained scores.


### Colony-life verification and publication

All **51 game rule tests** and **282 shared platform tests** passed. Desktop/phone base gameplay, the complete five-feature interface loop, all nine friendship chapters, identity markers, world exploration, audio rendering and expanded demo cloud persistence passed. The feature loop also verifies successful bounded analytics events, no restoration replay, exact reload, timer pause and portrait/landscape journal layouts. The demo cloud suite verifies the full v7 snapshot, automatic scores with analytics declined, offline retry, UID isolation and reset-retained bests.

Published game source: `bdee7c48f9cfe6e4abbbd33e24e4e0cf07fb75db`; game Hosting version: `7e039cc72f58c64e`; prerequisite platform version: `e584ec989e815b5a`. Eight affected save/account/score Functions were updated first and their 62 deployed source modules independently matched the reviewed checkout. Other backend source remained intact.


Public-site verification passed exact authored asset checks, actual desktop/phone movement and gathering, every Adventure journal tab, starting/navigating an outing, Skills and atlas interactions, audible music, paused silence, full-viewport layouts and exact guest save/reload with an active outing. Authenticated v7 sync was verified against demo emulators; the previously documented production headless App Check limitation remains unchanged. Owned QA preview/emulator processes were stopped after verification.


## Console presentation and controls

The cream-and-sage title, quest card, flight dock, pause overview and journals now share stronger contrast, more readable type, consistent focus rings and a sticky menu header. Phones use a horizontal objective card to keep the player visible; wing energy remains visible on phones. Nested menu Back returns to the previous screen without advancing the simulation. Choosing a route dismisses the menus and resumes flight. Pause shows current save status alongside shift, level and colony size.

Standard-mapped controllers use the left stick for proportional flight with a radial dead zone, either trigger to dash, A to interact/confirm, X for abilities, Y for Adventures, LB for the atlas, RB for Skills and Start to pause/resume. B goes back, stick clicks hide/use a snack, and View routes home. D-pad or stick navigates visible menu controls; left/right adjusts ranges and choices. A reconnect or menu exit requires neutral controls before movement/actions resume. Disconnect, blur, account dialogs and identity changes clear input safely. Keyboard and touch remain available and switch prompts automatically. Optional rumble fails harmlessly on unsupported devices.

Flight has smoothed directional camera lead, gentle dash framing and stronger turning lean, plus a dash chime and restrained damage feedback. Camera teleports snap cleanly. Celebrations can be continued after 0.65 seconds using the button, Enter/Space/E or controller A; rewards are already settled and never replay.

Sound, controls and comfort settings include device/full/reduced motion, optional impact shake and opt-in controller vibration, stored only under `honeybell:comfort:v1`. Reduced motion disables the extra camera movement, bee bob/lean and menu animation. Settings do not enter cloud progress, score samples or analytics. Existing bounded settings/gameplay events and active foreground time cover this presentation pass; there is no new controller, preference or frame telemetry. v7 saves, shared SDKs and backend contracts remain unchanged.

Run `npm run test:console` against the local demo preview for controller navigation, neutral gates, disconnection/focus pause, nested menus, settings persistence, safe celebration skip and phone layouts. Controller events are simulated through the browser Gamepad API; physical hardware and vibration require a device check.


### Console polish verification and publication


All 55 game/input tests, 282 shared tests, module/contract/SDK checks and the scoped upload check passed. Browser verification covered keyboard/touch actions, all roles, menu and audio lifecycle, controller analog input/dead zones/button edges, slider adjustments, atlas selection, neutral gates, disconnection/blur pause, nested Back, comfort persistence, reduced camera motion, celebration continuation without duplicate rewards, exact guest reload, and 390/320/844 layouts. Screenshots were visually reviewed, including small-phone quest and warning clearance around YOU. Rendering regressions passed scene budgets, role previews, weather/night, abilities and reduced motion. Identity regressions and the complete five-system colony loop passed. Offline audio rendering verified audible music/effects/dash/impact cues, no clipping, independent volumes, silence when muted/inactive and released voices.

The live desktop/phone check matched 28 assets byte for byte, exercised actual flight and gathering, controller pause/confirm, nested settings and saved reduced-motion preference, all Adventure tabs, outing navigation, Skills, the atlas, audible audio/paused silence and exact guest save/reload. Standard gamepad input was simulated through the browser API; physical controller hardware and vibration were not verified. Existing authenticated production App Check test limitations are unchanged; this pass does not claim a new authenticated cloud test. Owned QA servers were stopped and all screenshots, logs and release reports remain in ignored local storage.

## Visual journal and simpler menus

**Journal (B / controller Y)** brings Outings, Map, Hive, Friends, Skills and Events into one navigation bar. Switching sections stays in the same menu, remembers your last section for this session, and keeps Back one step from play (or the pause screen you opened it from). The close/back control and section navigation stay visible while scrolling. Account restoration clears the remembered page and choices.

Choose between illustrated outing cards, room tiles or bee portraits to see one relevant detail and action. Rewards use compact chips and progress uses pips and bars. Stories, exact rules and talent resetting remain available under optional details. The Hive groups rooms, upgrades and requests; Skills groups talents, abilities and classes. The atlas leads with the interactive map and a selected destination, with compact flower/place collections and expandable trail routes below it. All 12 flowers, 18 places and six trails remain accessible.

Pause now offers Resume, Journal, Map and Settings, with quieter help, class selection and rankings links. The guide teaches each role in three short illustrated steps. Settings group sound and comfort. The flight dock and objective card have fewer persistent buttons; the objective follows the selected outing, event, place, flower or request. Successful outing/event choices immediately resume with a flight destination. Requests surface on the HUD when a reward is ready. A small Journal badge keeps request and friendship rewards visible on compact phone layouts.

This is a presentation/navigation change. Existing gameplay rules, v7 saves, immutable SDKs, scores and identity handling remain intact. Analytics assessment: existing bounded successful gameplay actions, settings use and foreground play time cover the flow; browsing, card selections and preference changes add no telemetry. Menus freeze simulation timers and silence gameplay audio.

`npm run test:journal` exercises concise first screens, single selected details, immediate outing navigation, remembered sections, bounded Back depth, optional stories, exact paused snapshots/audio and desktop, phone and landscape layouts. Other affected browser suites follow the consolidated journal paths. Physical controller/vibration verification remains outside browser automation.


### Journal verification and publication


All 55 game/input tests, 282 shared tests, module/contract/SDK checks and the final scoped upload check passed. Eight browser suites covered base gameplay, the visual journal, controller flows, colony life, training, exploration, requests and expeditions. Checks include single selected cards, concise first screens, remembered sections, bounded Back depth, keyboard focus after selecting a destination, immediate outing routing, friendship notices after completed events, reward badges, optional details, paused timers/audio, real purchases/rewards/class changes, exact reload and 390/320/844 layouts. Desktop and phone screenshots were visually reviewed.

Public-site verification matched 30 assets byte for byte and exercised actual desktop/phone movement, gathering, the journal sections, outing navigation, Skills/classes, all 30 atlas markers and collection counts, controller pause/confirm, saved comfort preferences, music lifecycle and exact guest save/reload with an active outing. Controller input was simulated through the browser API; physical controllers and vibration were not tested. The existing authenticated production App Check test limitation remains unchanged; this UI pass does not claim a new authenticated cloud test. Owned preview processes were stopped. Captures, logs and release reports remain in ignored local storage.


## Home inside the hive

Fly home and choose **Enter hive** (or H / controller left-stick click). When no hand-ins are waiting, the normal E / A interaction also opens the doorway. The hive is a separate, explorable 3D honeycomb interior with a Dreamleaf resting nook, nursery, Queen’s garden, nectar kitchen, story alcove and a sunlit meadow door. Keyboard, click-to-fly, touch joystick and standard controller flight work throughout. The local map / J / LB opens six room destinations; the Meadow door button guides the bee to the exit, where E / A returns outside.

Curl up in the leaf bed to recover wing energy gradually and heal one heart every 1.25 seconds. Moving or choosing Stretch your wings wakes the bee. Outside weather, predators, gathering chains and outing/event timers pause throughout the visit; normal menus/account overlays also pause healing and interior movement. Bees cannot cast meadow abilities or accidentally spend hidden snacks indoors. Existing ability cooldowns settle while exploring. Resting and chatting never award repeatable XP, honey or score.

Five residents offer short, rotating conversations: Queen Clover, nurse Nella, Bumble, Mallow and Peaches. Their lines reflect colony size, nursery/kitchen upgrades and returned flower discoveries. Conversations link to relevant colony requests, rooms or friendship chapters. Queen Clover can accept pending nectar, discoveries, outings and job reports using the existing settlement rules. Existing construction and friendship celebrations also play inside.

The nursery grows from one to three to six cradles; built kitchen and tunnel furnishings appear, the central garden blooms at twelve bees, and visible neighbours increase with the existing 5–32-bee colony milestones. Interior scenery is built lazily, static geometry is batched, floor tiles are instanced, and residents use a fixed pool. The player retains a cyan ribbon, ring and readable YOU label. Reduced motion removes wing/bob/dance movement. A warm, slower music arrangement and distinct doorway/rest/chat/recovery cues reuse saved sound settings and the existing background/menu silence lifecycle.

Save compatibility stays at v7, with unchanged shared SDKs and backend schemas. Interior position, conversations and resting animation are session state. Saves retain recovered health/energy, carried nectar, upgrades and all normal progression; reload/account restoration returns the bee to the safe exterior doorway. Restoring or switching identity clears the previous visit. Analytics assessment: the existing actual foreground-play predicate and bounded successful settlement/building/friendship events cover these actions. Unscored visits, repeated chatter, healing ticks and room browsing add no event or narrative telemetry. Automatic score checkpoints remain independent of analytics.

`npm run test:hive` exercises the playable entry–rest–chat–exit loop, indoor hand-ins, growing colony, controller/touch navigation, paused healing/audio, responsive layouts, save reload and identity restoration. Pure rule tests cover entry guards, gradual capped healing, safe snapshots, outdoor timer stasis, bounded room travel, contextual dialogue and absence of farmable rewards.


### Hive verification and publication


All 59 game/input rule tests, 282 shared tests, module/contract/SDK checks and the final scoped upload check passed. Browser suites covered base gameplay, the hive, colony life and console controls. Hive checks exercised actual room navigation, gradual healing, five authored resident rule flows, rotating in-game conversations, colony population and built furnishings, keyboard/controller/touch controls, indoor hand-ins, pause/audio silence, exact saved health/cargo/growth, safe doorway restoration, identity reset and 390/320/844 layouts. A focused final browser check confirmed that an indoor job report settles once, plays an unobscured dance with an audible buzz, opens results and clears the visit on the next shift. Flight targets and movement share the same wax-rim bounds. Offline audio rendering verified the slower hive music and five new interaction cues are non-silent and unclipped, release their voices, and remain silent when muted/inactive.

Public-site verification matched 34 assets byte for byte and exercised real desktop and phone hive entry, room routing, rest, Queen Clover conversations, exit, ordinary movement/gathering, journal sections, outings, Skills, the complete atlas, controller pause/confirm, audio lifecycle, saved comfort settings and exact guest save/reload. Desktop and phone captures were visually reviewed. Controller input was simulated through the browser API; physical controllers/vibration were not tested. The existing authenticated production App Check limitation is unchanged; this compatible v7 feature does not claim a new authenticated cloud test. The owned QA preview was stopped. Screenshots, recordings, logs and full manifest/release audits remain in ignored local storage.


## Outer frontier

Four new regions extend the original meadow: Glasshouse Gardens, Firefly Fen, Bramble Coast and Lantern Highlands. Eight new flowers, twelve new landmarks and four story trails reward curiosity with honey, XP and colony growth. Glasshouse frames, button stepping stones, a bottle map, a berry-filled boot, a spiral fossil, windchimes and a lost colony bell give the routes distinctive sights. Ten camps now heal hearts and wings; built tunnels also reach newly discovered camps.

Frogs telegraph a fixed striped tongue lane for two seconds before striking; fly sideways or wait for the lane to fade. Purple brambles slow and hurt bees who enter them. Ribbon-marked gust crossings warn before pushing; dash and Weather wisdom reduce the drift. Eight extra wasp nests and eight bird territories guard the frontier. Ground cover and 32 additional leaf shelters provide refuge. The toddler remains absent.

The atlas opens on the current region, with six map views and the complete destination lists. Menus and hive visits pause all frontier clocks. Hazards use the saved simulation clock and shared damage/shield/rescue rules. The renderer owns no rewards or collision state.



### Frontier validation and release

All **63 game rule tests** and **282 shared platform tests** passed. Browser checks covered base gameplay, every new flower and landmark, real routing, the three new hazards, rest camps, the hive interior, original exploration, graphics budgets, journal layouts and audio. The frontier scenery used 152–217 draw calls and fewer than 190,000 triangles at the sampled destinations. Desktop, 390/320-pixel portrait and phone landscape layouts passed. Historical map/shelter slots were compared against the immutable v7 contract; one-time rewards, frog dodging/shields/rescue, gust resistance and strict version bounds passed.

The demo cloud suite persisted v8 frontier coordinates/discoveries together with training, abilities and colony life through the guarded endpoints. Offline retry, UID isolation, automatic scores with analytics declined, and reset-retained bests passed. Eight production save/score/account services were deployed from `ddec372cfac188081c194128fc8c62f34c94061f`; every service was active and its complete source archive matched the reviewed code afterward.


The final public-site test matched **36 authored assets** byte for byte, checked all six atlas views and 50 discovery markers, rested inside the hive, flew from home to the new glasshouse, discovered it, and retained the result across reload. Desktop and phone navigation, music, paused silence and guest saves passed; captures were visually reviewed. Authenticated v8 sync was tested against demo emulators; production authenticated App Check remains outside this headless smoke test. No production test accounts were created. Owned local preview/emulator processes were stopped; captures, recordings, logs and release audits remain in ignored local storage.

## Frontier colonies

Four new colony clearings in the outer gardens, fen, bramble coast and highlands turn exploration into a long-term investment. Return the local flower discovery before founding on site. Costs rise from 140 honey / 6 seeds to 220 honey / 10 seeds; at most two colonies may be settling at once.

New colonies start with 55 food and 100 shelter, need three deliveries of four nectar, and take 240–340 healthy active seconds to settle. Any class can gather two nectar from the nearby pioneer bed every 25 seconds. Rain, storms, nights and harder regions increase food consumption. A 25-second warning precedes each wasp raid; guarding costs 30 energy (15 for fighters), while a missed raid removes 20 food and 35 shelter. Nectar or a 20-honey emergency provision restores supplies and shelter. Rest costs 10 food while young. Empty supplies damage shelter; below 40 shelter, settlement pauses. At zero shelter, every bee evacuates safely and the investment is lost. Manual evacuation has an explicit review screen.

Established colonies are independent: free healing, protected doorways, two-way pollen routes from the main hive, and one surplus honey per 12 active seconds, capped at 40 until collected in person. First establishment gives 150 merit, 80 XP and 8 growth; a permanent site flag prevents repeat rewards after evacuation/rebuilding. Colonial honey production never creates merit or XP. Friendly bee populations, growing hive meshes, forage beds and visible warning-stage raiders accompany journal cards, supply meters, atlas flags and local radar markers.


Validation and publication (2026-10-28): all 72 game tests and 283 shared/backend tests passed, as did module/contract/immutable-artifact checks, the ordinary desktop/touch browser suite, colony gameplay, journal, hive, rendered audio and demo cloud-save suites. The colony loop verifies costs, every role's nectar collection, guarding, settlement, one-time XP/merit, surplus collection, pollen travel, reviewed evacuation, exact reload, responsive layouts and analytics opt-out. The guarded demo cloud test verifies v4 migration, v9 raid/supply restoration, automatic colony score growth with analytics declined, offline retry, account isolation and reset-retained bests. All owned preview/emulator processes were stopped afterward.
