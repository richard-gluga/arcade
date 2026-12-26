# Little Chef, Big City

Chef career · Cooking & town strategy — 32 districts · Living venues · Zoom & rotate.

Little Chef, Big City — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.little_chef.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/little_chef/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/little_chef
```

---

# Little Chef, Big City

A warm, illustrated street-food career simulator set in Morrow Bay. Start with a hot-dog cart, pick your pitch, run a busy service, and grow into a food-truck brand.

## Playing

Choose one of six chefs before starting a career. Maya, Sofia and June are girls; Leo, Arlo and Kai are boys. Each has a personal motivation, a distinct playable model and a special ability activated with Q or its button during service:

| Chef | Special | Recharge |
| --- | --- | --- |
| Maya | Instantly finishes cooking food on all grills | 40s |
| Sofia | Restores up to 15 seconds of queue patience | 45s |
| June | Supplies 12 free ingredients | 60s |
| Leo | Adds $3 per successful order for 18 seconds | 55s |
| Arlo | Protects ready food from burning for 20 seconds | 50s |
| Kai | Stops the closing clock for 12 seconds; customers keep waiting | 55s |

The optional, default-on first-shift lesson introduces the selected chef’s dream, guides opening, ticket selection, cooking, collecting, mustard and a real first sale, then explains regulars, powers, location strategy and the $1,250 truck goal. During the lesson, the shift clock and customer patience pause and food cannot burn. Skip at any time; exact lesson progress and prepared food survive reloads. Powers are unavailable until the lesson is complete. Active effects and recharge timers pause with menus, focus loss and shared overlays, persist with the career and refresh each morning. Selection lasts for the career.

The 8,360 × 6,240 town contains 80 blocks and 32 vendor pitches connected by eleven avenues and nine cross streets. The original sixteen districts remain in place. Sixteen more destinations add Crescendo Concert Hall, Eastgate Terminus, Morrow Arena, Discovery Museum, Bluewater Aquarium, Civic Square, Starlight Observatory, Palm Beach, Riverside Sports Park, the Grand Morrow Hotel, Meadow Farm, Seaplane Harbour, Lotus Water Gardens, Mercy Hospital, Silver Screen Studios and Cedar Lake Campground. Sunset Stadium and Central Station have rebuilt stands, platforms, moving players and trains.

The searchable city guide filters by neighbourhood or today's events and estimates drive times. Morning travel runs at twice the normal pace with the shift clock paused; relocation after opening retains its original speed and costs waiting customers and cooked food. Each day has two event destinations: the original sixteen-day circuit and a second circuit for the new districts. The original weather/event schedule remains unchanged for existing careers. Eighteen major venues have published rush windows that change customer demand; these do not alter rival or catering rules. Covered venues attract sheltering customers during radio rain.

Choose a pitch from the city map to follow a road route, or explore with WASD/arrow keys and the phone directional controls. Events rotate across sixteen days. Crowds, patience, prices, competition and local fans affect location strategy. Planning and travel before opening are untimed; relocating after opening uses the remaining 165-second shift and abandons waiting customers and cooked food.

Tap an empty grill, wait for green, and tap it again to collect. Select any customer ticket, match its exact toppings and drink, then serve. Two cart grills become four truck grills. Food burns after eleven seconds of extra cooking. Quick service earns tips, growing streak bonuses and neighbourhood fans. People remember successful visits and return as more patient, better-tipping regulars. Kindness adds nine seconds of queue patience with a 26-second cooldown. Emergency ingredients take eight seconds to arrive.

The $1,250 truck unlocks two burger recipes, lemonade and faster travel. Four three-level upgrades improve cooking speed, patience, branding and stock capacity. Seven automatic career milestones fund the next step. The daily receipt shows service outcomes, tips, supply costs and cash. Slow Simmer provides longer patience. Careers continue after completing the journal.

Keyboard: P chef skills; Q chef special; G/H/J/K grill slots; 1/2/3 sauces; 4 lemonade; Space serve; R kindness; E open; M map; Escape pause. Focus the town and Tab to cycle tickets, or use normal keyboard focus to navigate buttons. Every essential action also has pointer/touch controls. Scroll or +/− to zoom, right-drag or [/] to rotate, and drag to pan. Touch supports two-finger pinch, twist and pan. C follows the chef; 0 resets the view. The View panel exposes all camera actions as touch buttons. Walking always follows the screen directions after rotation.

## Chef experience and training

Correct orders earn 12 XP, quick service adds 4, serving a regular adds 4, and every fifth order in a streak adds 8. Completing a shift with sales grants 20 + min(40, twice the customers served) XP; each newly claimed career milestone grants 30. Mistakes, empty shifts, repeated receipts and reloads award nothing. The level cap is 21 (4,600 XP); level L starts at 40(L−1) + 10(L−1)(L−2) XP. Each gained level grants one skill point, and levels 4, 8, 12, 16 and 20 grant one ability point.

Open the chef name/portrait in the HUD, press P, or use My story / the daily receipt to open the training journal. Each rank costs one point from its own pool. Four skills have five ranks: Grillcraft reduces cook time 5% per rank, multiplicatively with equipment; Hospitality adds two seconds to new customers, capped at 120; Seasoning adds $1 to quick-service tips; Composure adds two seconds before ready food burns. Training preserves raw-food progress and never burns ready food or rescues burnt food.

Two ability branches have three ranks. Focus reduces base recharge by 10% per rank. Special mastery is chef-specific: Maya protects cooked food for three seconds per rank after Flash Fire; Sofia restores five more seconds of patience; June supplies four more ingredients; Leo earns $1 more per boosted order; Arlo gains five seconds of protection; Kai gains two seconds of stopped shift time. Recharge and duration changes apply at the next activation. Existing active timers are never reset by training. The two ability branches share five earned points, so a max-level chef chooses a stronger special or faster recharge.

Profile 4 stores bounded XP, XP earned this shift and the six skill/ability ranks. Levels and remaining points are derived; the server rejects overspending, excessive ranks, unknown fields and profile downgrades. Upgrading profiles 1–3 credits 12 XP per previously served customer plus 30 per claimed milestone, capped at 4,600, with all ranks unspent and shift XP zero. This migration runs once and leaves chef choice, active food, money, equipment, queues and power timers unchanged. Coherent save choices never combine XP or ranks from different careers. New careers/reset start from level 1. Account bests remain separate.

Analytics `chef_progression` reports only an actual level gain or successful skill/ability purchase, with registered mode, fixed choice ID and level 2–21. Restores, migrations, previews and rejected purchases emit nothing. XP balances, player identity and builds are excluded. Existing automatic score metrics already cover the resulting sales, streaks and customers; no new leaderboard metric is needed. Immediate score/save checkpoints run on level gains, purchases and settled shifts.

`test:progression` exercises real cooking into a new level, both point pools, desktop/390px/320px/landscape layouts, active-menu pausing, actual upgraded power duration, exact reload, old profile credit, bounded analytics and idempotent daily receipts. Engine tests exercise every rank and all six mastery effects. The demo cloud test restores an older career, spends skill and ability points, verifies the server snapshot and checks UID isolation, downgrade rejection, reset and retained scores.

## Persistence and platform

`dist/` contains authored source. `engine.js` is deterministic and independent of browser APIs. `world.js` renders the orthographic town using the original sculpted assets in `models.js`; `art.js` retains a Canvas fallback and food markup. Gameplay remains on the same 2D coordinates. No remote visual assets are required. DM Sans and Barlow are bundled with their OFL licences; Three.js 0.180.0 is bundled with its MIT licence. Title and food artwork use locally shipped generated raster assets, while the town models, character animations, effects and music are original code.

The `little-chef/progress` transport remains schema version 1, with career profile 7 explicitly registered in Functions. Historical profiles 1–6 still validate with their exact original bounds. Profile 3 adds chef selection, lesson stage and bounded ability timers. Existing careers choose a chef once on Continue without changing money, queues, grills or progress; tutorial replay is not forced. Upgrading copies the complete career and appends eight zeroed fan/visit slots; it grants no money or items. The server rejects profile downgrades. This game passes its updated validator to immutable Saves SDK 0.68.0; that SDK’s original bundled Little Chef validator remains unchanged. The game and server share the exact `progress.js` contract. A snapshot includes location/route, clock, queue patience, grill heat, tray, stock, delivery timers, customer loyalty, cash, upgrades and records. Nothing advances while away. Conflicts select a coherent career and merge only independent best records. Unsupported saves are preserved. Shared identity changes discard visible previous-account state before applying another account's snapshot.

Saves SDK **0.68.0** provides the native account, friends/chat, cloud saves, reset confirmation and leaderboard components. Four automatic player-reported boards record lifetime food earnings, happy customers, best day and best service streak. Scores checkpoint during foreground play, after settled actions and before ending/replacing shifts. Progress resets retain account bests; deletion removes them. Guest play works without an account. These are casual player-reported records, not independently verified competitive results.

Analytics **0.69.0** supports modes `career` and `relaxed`. A real first opening emits one start, a closed shift emits one end, and restored service emits neither. `chef_training` admits only successful choose, complete, skip and power actions with a bounded chef index and mode. Previews and timer ticks send no events. `chef_action` admits only `open`, `serve`, `travel`, `upgrade` and `milestone` after a successful transition. Foreground play excludes menus, hidden/unfocused tabs, identity transitions and completed days. Currency, orders, recipe choices, customer identities, names, locations and saved state are not telemetry. Shared default collection, saved opt-outs and local suppression are preserved. Scores and Auth do not depend on analytics.

Guest recovery key: `little-chef:guest:v1`. Device audio preference key: `little-chef:audio:v1`. Camera zoom/angle preference key: `little-chef:camera:v1` (device only, retained across career resets). Shared SDKs own their own namespaced stores; no shared-origin storage is cleared.

## Sound and layout

The original 16-bar café arrangement combines swung electric keys, plucked chords, walking bass and brushed percussion. Three melodic arrangements and a faster lunch-rush tempo provide variation. Grill, order, readiness, sale, mistake, kindness and milestone effects are distinct. Web Audio starts on a gesture; music and effects have separate saved sliders and master mute. Menus duck music, while hidden/unfocused tabs and shared overlays suspend it. Resuming does not accumulate schedulers. Unavailable audio never prevents play.

The canvas, HUD, kitchen, title and dialogs fill the viewport without document scroll. Menus scroll internally. The phone kitchen retains the prepared food and sauce selection; the truck uses a two-by-two grill layout. Modal input is isolated and focus returns on close. Closing a receipt leaves a visible way to reopen it and start the next day.

## Checks and local play


- `npm test`: thirteen focused camera/animation/engine/contract tests covering travel, recipes, burns, patience, purchases, supplies, milestones, complete career progression, exact restore and record merges.
- `npm run check`: syntax, local assets, canonical save contract, and checksummed immutable SDK pins.
- `npm run test:touch`: real touch gestures cook, collect, season, serve and select a destination on a mobile browser with every optional platform service unavailable.
- `npm run test:cloud`: real demo sign-in, legacy career upgrade and rejected downgrade through native callables, save restoration, automatic public score with analytics declined, account switching, confirmed progress reset and retained account bests. Temporary demo accounts are removed afterward.


Verification on 2026-11-01: the eight game tests, 300 platform unit tests, desktop/390px/320px/landscape browser checks, real touch flow and demo-cloud suite passed. Live and offline Web Audio capture were non-silent and unclipped (offline RMS 0.0176, peak 0.108). The scoped upload check verified all staged game files and preservation of unrelated Hosting paths/settings. Production publication is recorded by the shared publisher separately.

The full arcade upload check also passed. Account regressions passed across 88 backend emulator tests and 47 browser cases; four catalogue-dependent leaderboard fixtures were extended for the new game and passed on targeted rerun. Native fullscreen entry/exit and keyboard activation of non-kitchen controls were verified in the touch/browser harness.

Production verification on 2026-11-01: the shared SDK client hashes matched their release manifests, the Functions deployment completed, and `/little-chef/` published with all other Hosting files/settings preserved. Live HTML/gameplay/style/art/audio source matched reviewed bytes. A production guest cooked and served an order with audio running and no page overflow; analytics was disabled and no synthetic account scores were submitted.

Reset regression checks also hold a real score-store acknowledgment open, switch native accounts during the wait, and verify that neither the newly selected account nor the old career is erased by the cancelled reset. A later confirmed reset retains account bests. Confirmed guest reset removes this game’s fallback recovery key so an old offline career cannot be seeded again on reload.

## Visual overhaul — 2026-11-01

The playable town is now a lit orthographic diorama: bevelled enamel carts and truck, tiled roofs, recessed storefronts, window frames, awnings, planters, furniture, individual flower petals, sculpted trees, detailed characters with walking limbs and expressions, moving traffic, fountain jets, harbour boats and animated water. Directional shadows, warm late-shift light, steam, drifting motes, rain, customer patience markers and sale particles add depth and feedback. The original town routes, recipes, progression and complete saves are retained.

The title scene uses cinematic key art and an embossed game logo. The HUD, pegged order tickets, portraits, cast-iron grill, chopping board, shaded condiment bottles and inventory menus share a teal, brass, cream and vermilion palette. Short landscape screens use a side workstation so the town remains visible. All essential controls stay within the viewport. Artwork is compressed WebP; the complete authored distribution is approximately 2.8 MB.

Static geometry is grouped into spatial batches, repeated shapes use instancing, hidden actors do not draw, and pixel density can reduce to 75% under sustained rendering pressure. The title artwork does not render an obscured 3D world underneath it. The native GL test environment renders the diorama; frame rate is device-dependent. Losing the graphics context pauses simulation and foreground analytics even if the player dismisses the pause menu. Restoring it retains the career. Devices without WebGL can cook using the Canvas fallback.

This presentation change adds no telemetry events or save fields. Existing analytics transitions, foreground gating, automatic score checkpoints and the native account components remain in use. No backend or shared SDK release is required.

Rebuild the reviewed vendor bundle with `npm run build:renderer`; rebuild the matching customer/cart/truck portraits with `npm run render:portraits`, visually review them, then update `graphics-manifest.json`. `npm run check` verifies all reviewed image and renderer hashes as well as stylesheet asset references. `npm run test:graphics` checks all sixteen districts, a crowded truck shift in landscape, WebGL context loss/recovery and cooking without WebGL. For a Linux machine with a working native GL driver, prefix browser commands with `CHEF_NATIVE_GL=1`; otherwise Chromium selects its available graphics backend.

## Expanded town and free camera — 2026-11-01

The world has 2.59 times the land area and 35 blocks (previously 12). Eight additional pitches have distinct price, demand, competition, taste and patience profiles, and eight new events expand the daily rotation. All pitches are reachable using actual road routes. New architecture includes a Ferris wheel with level cabins, carousel, glass conservatory, canal waterwheel, swinging lantern market, sailing pier, orchard windmill, live festival stage and lighthouse. Buildings have finished rear facades so every camera angle is supported.

`camera.js` owns bounded zoom, shortest-arc rotation, pan/follow, inverse projection and mouse/touch input. `landmarks.js` owns authored architecture and mechanisms; `life.js` owns deterministic sidewalk/traffic loops and additional actors. There are 175 background pedestrians, 35 cars, 14 cyclists, 16 dogs and 24 birds, culled outside the current view. Characters stop and turn corners; customers approach their order’s stable queue position, advance and walk away. Boats bob, trains leave and return, musicians perform, fountain droplets follow arcs, factory smoke drifts, and GPU vertex wind moves foliage with matching shadow deformation. Repeated texture images are shared and static geometry remains spatially batched. Below 0.56 world-to-screen scale, a separate town-level batch removes subpixel decoration, simplifies repeated geometry and consolidates the whole city. The tested wide view uses 76 draw calls and roughly 460,000 triangles instead of over 1,000 calls and 2.1 million triangles; close-up art is unchanged.


Analytics assessment: the new pitches reuse settled `chef_action` travel/open/service events and the existing active-foreground clock. Camera movement, decorative animation and device view preferences emit no telemetry. No new SDK release, analytics schema or leaderboard metric is required. The expanded server save validator must deploy before the game. The arcade keeps exactly one Little Chef card with the updated sixteen-neighbourhood description.

### Artwork provenance and prompts

The built-in imagegen tool generated the title scene and the two food sprites. The final workspace assets are `assets/art/title.webp`, `hotdog.webp` and `burger.webp`. The two food cells were mechanically cropped and compressed with `cwebp`, preserving transparency; the title was compressed without altering its composition. `assets/cover.svg` embeds that same title artwork for the arcade card. Customer portraits, `cart.webp` and `truck.webp` are renders of the actual source models, generated by `scripts/render-portraits.mjs`.

Title prompt:

> Use case: stylized-concept. Asset type: premium console-game title-screen artwork for the existing original game Little Chef, Big City. Create a beautifully art-directed stylized 3D animated-film-quality scene, landscape 16:9, 2560x1440 if possible. A charming young adult chef with warm brown skin, short dark curly hair, expressive face, white puffy chef hat, cream jacket and deep teal apron operates a beautifully crafted cherry-red and cream hot-dog pushcart with a red striped canvas awning. Steaming hot dogs, polished metal grill, brass details, condiment bottles, plants. The cart and chef occupy the RIGHT HALF, foreground; an inviting little coastal European/Australian neighborhood with colorful detailed pastel buildings, tiled roofs, glowing cafe shop windows, lush trees, flower boxes, hanging cafe lights, cobbled pavement and sea glimpses in the distance. Several welcoming adult townspeople waiting, crafted rounded character design with proper anatomy. Warm late-afternoon sunlight, long soft shadows, luminous sky, rich bounced light, believable hand-crafted materials, detailed stylized environmental art, beautiful cinematic composition, subtle depth of field. Leave the LEFT THIRD relatively quieter with softly lit town and foliage so game logo and menu can be composited there; still a continuous immersive scene. Rendered premium cozy adventure game key art, sophisticated lighting and clean impeccable shapes, vivid jewel-tone teal and warm vermilion with honey sun and deep blue shadows. No written text anywhere, no letters, no logos, no watermark, no UI, no border, no split panels. Not flat vector art, not website illustration.

Food sprite prompt:

> Use case: stylized-concept. Asset type: a production sprite atlas for a premium cozy cooking console game. A wide landscape PNG with actual transparent background. Exactly TWO isolated food items arranged in two equal square cells left and right, with generous transparent margins and NO overlap. LEFT CELL: one delicious golden split hot dog bun with a single glossy grilled sausage, no sauces or toppings, diagonal from lower left to upper right. RIGHT CELL: one delicious burger with golden brioche sesame bun, thick grilled beef patty and bottom bun, no sauces, lettuce, tomato or cheese. Both foods entire and centered individually. Camera elevated three-quarter view, matched angle and scale. Beautiful stylized 3D animated-film food art, realistic material texture simplified into impeccable rounded shapes, rich caramel browning, tiny specular highlights, soft warm key light from upper left, appetizing vibrant colors. Clean readable game inventory sprites with no ground, no plate, no wrapper, no accessories, no text or logos, no shadows outside the food silhouette. Both cells separated by a wide transparent empty gap. No extra food.


Onboarding verification: `test:onboarding` covers selection, every playable chef and power, the full guided sale at desktop/390px/320px/landscape sizes, real phone taps, exact resume, timer pausing and legacy-career selection. Engine tests cover all power effects, failed activation, expiry, protected learning and both historical profile upgrades. The six `chef-*.webp` portraits are source-model renders from `scripts/render-chefs.mjs`, included in the reviewed graphics manifest.

## Rival chef circuit

Press **B**, open **My story → Rival chef circuit**, or use the city map/daily notice. Four illustrated invitations explain the rules before entry. Travel to the rival's pitch before opening a fresh shift and accept the challenge; one attempt replaces that day's normal service, with no entry fee. Trophies, wins and personal judging bests persist. There is no offline simulation.

| Rival | Venue | Unlock | Duel | Signature |
| --- | --- | --- | --- | --- |
| Rosie | Old Town Market | Level 2 | 75s | Classic hot dogs +4 |
| Bruno | Central Station | Level 5, Rosie beaten | 90s | Quick serves +4; two train rushes |
| Celeste | Harbour Walk | Level 8, Bruno beaten, truck | 100s | Complete burger/lemonade +5; wrong orders −8 |
| Magnus | Festival Green | Level 12, Celeste beaten, truck | 120s | Alternating foods +5; accelerated final 30s |

Correct serves earn 10 judging points, quick serves +2 and every third consecutive correct serve +3. Wrong orders cost 3 (8 for Celeste), burnt batches 2, and customers leaving 4. Finish strictly ahead to win; ties draw. Opponents follow fixed visible target scores, without rubber-banding. Relaxed mode lowers rival scores by 25%. Skills/equipment/powers remain functional, including Kai pausing the clock and opponent while the kitchen continues. Normal sales earn the existing automatic account scores; cash prizes are separate dream-fund bonuses.

First victories award $180/300/450/700 and 80/120/160/220 XP plus four unique trophies. Rematches award $50/80/120/180 and 25/40/60/80 XP. Loss or explicit confirmed forfeit retains normal sales and XP. Settlement is idempotent across results/reload; the next morning clears only the current duel. Menus, hidden/unfocused windows and shared account overlays pause both kitchens.


The chef notebook (My story) includes perfect timing, station relays, finishing flourishes, three neighbourhood story arcs, with nine chapters in total, daily radio surprises, custom branding and signature recipes, three additional kitchen stations, three paid apprentices and three catering bookings leading to an owned restaurant. Business changes happen before opening a fresh shift. Recipe selection follows the selected ticket; Stations allows preparing another food ahead of time. F triggers a charged flourish; N opens town radio.


Verification: `npm test`, `npm run test:business`, `npm run test:catering`, `npm run test:event-handoff`, `npm run test:business:cloud`, plus the existing browser, cloud, progression, onboarding, touch, rivals, graphics and camera suites. The event handoff check switches from a rival duel to catering and back to the same rival across fresh days, then checks the scoreboard and exact reload. All fixture accounts and state belong only in demo emulators.

## The greater Morrow Bay expansion

`districts.js` defines appended pitch IDs, regions, the second event circuit and timed venue rushes. `venues.js` builds eighteen major new/rebuilt landmarks with batched architecture and moving activities. `venue-plan.js` supplies illustrated atlas/fallback plans; the Canvas fallback raster stays at half world resolution to bound its memory. Background life now includes 240 walkers, 56 cars, 24 bicycles, 24 dogs and 40 birds distributed across the expanded town. Two reusable event groups replace per-pitch crowds. The distant rendering batch and a 0.14× minimum zoom keep the larger town view available.



Verification includes `test:city` (desktop, 390px, 320px and landscape search/filtering, real travel/cooking, exact reload), `test:city:cloud` (far-district radio origin, active power, native account cloud/new-device restore and automatic scores with analytics declined), all 32 district scenes plus context recovery/fallback in `test:graphics`, camera/touch/audio checks, historical migration and timed rush unit tests, and existing career/business regressions.

## Championship careers

Five connected systems extend the service loop. A seven-day Grand Prix has six qualifying days, a 90-second finale at Festival Green, Bronze/Silver/Gold tiers and exclusive equipment. Ordinary plates earn one qualifying point, perfect plates add one, and a chosen daily-event pitch adds one; each day caps at 40. Winning advances the next circuit. Missing or losing a finale starts a fresh attempt at the same tier.

Ordinary closing receipts offer up to three optional 30-second encores. Serve 3/4/5 guests while losing fewer than two to add $60/$120/$240 to the bonus pot. Bank between rounds; losing or forfeiting affects only that pot. Normal sales and earned XP remain safe. Advancing the day banks a completed pot before the existing wholesale bill. Encores keep a separate timer, so historical service clocks and day counting retain their original meaning.

Carts fit one equipment module; trucks fit three. Nine modules include Street Express, Golden Table and Seaside Social pair bonuses plus the three champion rewards. Loadouts freeze at first opening. Six location challenges unlock permanent ingredients; nine clue-based pairings reveal regional specials with local favourite tips. Ingredients are never consumed, unsuccessful experiments cost nothing, and station/menu rules still apply. Signature, office and regular-story requests retain priority.

Each of the 32 pitches tracks local plates, quick/perfect service and distinct days. Claim three growth stages to reveal planters/benches, a market stall and a festival banner with an animated weekly party. Demand benefits and rewards are explicit in the journal. Equipment and championship trophies appear on the actual kitchen; decorative models are prepared before instancing and culled outside the view. The Canvas fallback also presents local growth and fitted gear.


Run `test:ambition` for four journal/kitchen layouts, actual equipment/discovery/growth actions, finale entry/forfeit, a real encore, pause/reload and single banking; `test:ambition:cloud` covers demo native accounts, the complete active overtime save, new-device restore, profile-7 migration and automatic scores with analytics declined. Pure tests exercise all tiers and encore rounds through real kitchen timing, historical migration, bounded malformed payloads, recipes, equipment effects and repeat reward protection.

The entry script, mutable module graph and styles load under one release query through the page import map. `test:update-cache` warms earlier scripts with one-hour HTTP caching, then opens the updated page and verifies fresh module URLs, a single app instance and exact profile-7 migration. This prevents cached old exports from mixing with the new save schema.

## City skyline

Thirty ordinary blocks now have 120 multi-storey buildings, including 24 office towers and a 23-storey Financial Quarter landmark. The business spine, station surroundings and mid-rise neighbourhoods have distinct massing; landmark venues and southern rural districts keep their footprints. Four-sided glazing, vertical fins, stepped crowns, apartment balconies, shop podiums, rooftop gardens, plant equipment and solar panels remain readable while orbiting. The atlas and Canvas fallback share the same authored urban plan.

A world-space, feathered screen-door cutaway opens foreground architecture around the chef and queue at close zoom. Wide views restore the complete skyline. Both near and far instance batches retain the facade shaders. Architecture emits no analytics events and does not change careers, pitch IDs, travel rules, save schemas or automatic score checkpoints. Current shared lifecycle analytics and account scores remain in place.

`test:skyline` exercises four rotations in downtown, Central Station, portrait and landscape, plus full-city LOD, shader compilation, cooking and unobstructed controls. Unit checks protect roads, vendor aprons, landmarks and density transitions. Run the 32 district graphics checks, context recovery/fallback, camera, browser/audio, touch and cached-update checks for this release.

## Keyboard play

The complete opening lesson and every active button, field and menu can be used without a pointer. F2 or / opens Quick actions: type a name, use arrows and Enter. It lists current controls (including purchases, contracts, forms and equipment slots) alongside fixed shortcuts. Search stays in memory. Native Tab/Shift+Tab remains available everywhere, Space activates a Tab-focused button, and the canvas never traps Tab. Menu arrows traverse buttons while inputs/selects retain normal editing. Ctrl+Enter confirms the primary action or submits the active form; Escape closes only the top overlay. Focus survives kitchen and same-panel rerenders, purchases and training.

During play, G/H/J/K operate all four grills (including flip/toss/layer cues), 1–3 toggle toppings, 4 toggles lemonade, 5–9 select all five unlocked foods, Space serves, X clears, T restocks, Q uses the chef power, R gives kindness and F applies a flourish. Z/V cycle tickets, Shift+V selects the least patient guest, and Shift+1–9 select queue positions. E opens, L packs up or opens the existing challenge-forfeit confirmation, and comma/period change pre-service prices.

M opens the city guide with pitch-number entry: type 1–32 and Enter to travel using the existing rules/confirmation. / switches to place search; Enter selects its first match. U opens upgrades, P training, B rivals, N radio, I career, Y Grand Prix, O sound and ? the handbook. Shift+N/I/F/T/B opens kitchen/regulars/brand/team/bookings; Shift+E/R/P opens equipment/recipes/projects. Shift+M toggles saved mute; Shift+A opens the shared account menu and Shift+C opens friends/chat. WASD/arrows move, Shift+arrows pans, +/- zooms, brackets rotate, C follows and 0 resets. Native browser modifier chords, text entry and shared account dialogs never trigger gameplay.

Quick actions pauses gameplay and foreground play-time collection, clears held movement and restores focus. Identity changes close it before another career is applied. Keyboard actions reuse existing validated click/form handlers, checkpoints, bounded analytics events and automatic scores. Keystrokes, command searches, focus movement and shortcut hints produce no new analytics; no SDK or save schema changes are required.

`test:keyboard` uses only real key events to complete a guided first sale, operate five foods/four grills, select urgent tickets, buy/train, edit and submit brand forms, fit equipment, discover recipes, visit every management panel, change audio, travel and restore a career. It checks nested pause/focus, native Space/Tab, held-key and browser-modifier guards, private search and 390px/320px/landscape layouts. Existing browser/audio, touch, camera, onboarding, native cloud and cached-update regressions cover shared flows.


## A city of your own venues (profile 9)

After the $1,250 truck, open Orchard House for $1,800 at level 5: three tables, takeaway and two helpers. Personally serve 12 café orders to unlock the $4,200 level-10 bistro (five tables / four helpers); 20 bistro orders unlock the $8,500 level-15 waterfront flagship (seven tables / six helpers). Each permanent dining room can add two tables. A $900 popup and $500 satellite cart keep the street-food business alive, with bounded morning relocation choices and event-sensitive demand. The original truck remains available.

Seat, cook, serve and clear tables alongside takeaway. Seasonal recipes unlock after six personal orders; bistro and flagship tasting menus unlock after 15 and add a real dessert course. Twelve hireable helpers earn training through actual work, with cook, host, runner and manager assignments. Each venue limits staffing. Wages are paid once per working day. Cooks prep beside the player and make bounded sales at unattended branches; hosts turn tables, runners supply ingredients and managers settle pressure. Uncovered kitchens keep their waiting guests. A team huddle restores patience and accelerates helpers; pressure can be rescued with three personal orders, house treats or paid remote cover.

Each venue awards a daily service star for six personal orders. Serving personally at two venues awards the daily $150 / 40 XP chef circuit. Crew sales contribute to normal sales, account bests and brand reputation but cannot award personal venue milestones, perfect plates or player streaks. Daily goals and circuit rewards settle once. Simulation advances only during active, focused play; menus, hidden pages and closed games earn no passive income.

Shift+U opens the venue journal. Shift+S seats, Shift+X clears, Shift+Q huddles and Shift+D offers house treats. Every journal action/field is reachable through native keyboard navigation and F2 Quick actions. Three distinct roofless courtyards show table occupancy and animated dining/working; popups and satellite carts appear at their chosen pitches.
