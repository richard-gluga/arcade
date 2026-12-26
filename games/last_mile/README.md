# Last Mile

Last Mile — zero-install open-source browser game on Open Slop Arcade.

Last Mile — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.last_mile.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/last_mile/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/last_mile
```

---

# Last Mile

A top-down delivery career set in Morrow Bay: begin with $35 and an old bicycle, run newspapers and meals, then buy or lease cars, vans, trucks and a cargo plane. Earn tips for prompt, careful deliveries. Repair wear, refuel, improve speed/cargo/reliability, obtain a pilot licence, and build a company with up to six employed drivers. Ten milestones, an eight-delivery UTC daily bonus, rolling six-minute shifts and automatic career saves give each session a useful next step. No real purchases, gambling, login streak penalty or offline bills.

## Play


- WASD/arrows steer; E collects/delivers; Shift boosts; Space brakes and slides while steering. F takes off/lands an aircraft at a marked airstrip. M opens a map; 1–4 opens career panels; Escape/P pauses.
- Touch has a joystick, dedicated brake/slide, boost and interaction buttons. In a plane the interaction button switches to flight control when appropriate.
- Controller: left stick steers, A interacts, X flies, Y opens map, right bumper boosts, left trigger brakes, left bumper opens dispatch, Start/B pauses. In play, D-pad up/left/right/down opens Dispatch/Garage/Company/Journey. D-pad moves focus in panels and A selects.
- Every stop pays even when late; late fees cap at 30% of base pay. Cargo damage affects tips; dispatch never charges cancellation fees. The bicycle always remains available, repairs for free and needs no fuel. The depot recovery is free and cancels unfinished work. Low-fuel aircraft retain a reserve glide to reach an airstrip.

## First shift, rivals and music

Mara’s six-step live coaching follows actual pickups, movement, handoffs, the first rival, the first $45 speed upgrade and a food route. It resumes from career progress, adapts its controls to keyboard/touch/gamepad, and never holds gameplay behind a tutorial modal. The first payday offers the upgrade and food-route choices directly. Hide coaching with its × button; Help can turn contextual guidance back on for any career. This preference is device-local.

The first delivery gives players room to learn. From the second, a visible purple courier races the same road path to each destination. Juno gives new riders a six-second head start and a forgiving pace; experienced couriers face Rafi, and aircraft meet Skye. Opponents run at a fixed pace based on the vehicle class, so boosts and upgrades earn a real advantage. Finishing first with at least 70% cargo care pays an additional 35% of base pay (minimum $18, maximum $600). Rival outcomes are separate from the delivery deadline: losing the race does not itself remove the fee or on-time tips. Bonuses use the existing gross earnings, lease deductions and automatic account-score checkpoints.

The saved `job.elapsed` and traffic clock drive each rival’s position and deadline. Road rivals move continuously through junctions. Menus, pauses, background time and reloads cannot advance or restart a race; a completed handoff settles its reward once. The rival schedule uses the existing clocks without a separate race record. The race card shows both couriers, time remaining and cargo requirements, with a touch-accessible map button. Purple couriers are visual opponents; traffic remains the physical collision hazard.

Original music is on by default after a user interaction, respecting any saved mute. The Web Audio score layers electric-key chords, plucked bass, four rotating melodies and brushed percussion over a sixteen-bar form. A rival race adds rhythmic detail. Music fades on pause, menus, tab blur and hide. Music and effects have independent mute/volume controls saved on the device; the soundtrack uses no external audio requests. Reduced-motion players retain all cues without the bump shake or boost streaks.

## Driving feel and the career book

Directional controls apply acceleration to a velocity vector. Each of the six vehicle classes has its own acceleration, lateral grip, coasting drag and handbrake response: nimble bicycles, a playful hatchback, heavier vans and trucks, and sweeping aircraft. Release direction to coast; hold Space / left trigger / the touch BRAKE button to stop. Brake while steering a moving road vehicle to slide, then release to regain grip. Analog input sets a lower cruise speed. Speed upgrades improve acceleration as well as top speed. Boost uses the existing stamina pool and does not fight the brakes.

The saved position angle is the direction of travel, and saved speed is its magnitude. Those existing fields reconstruct the velocity exactly, including midway through a slide; no new backend schema or SDK is needed. Body yaw, tyre marks, dust and the slide cue are presentation only. Collisions, cargo damage, terrain, fuel, maintenance and delivery speed gates remain active. Motion effects respect reduced-motion preferences and have bounded particle/mark counts.

Original vehicle effects layer pitch-following engines, road noise and tyre scrub. Bikes have pedal/freewheel clicks, cars change engine pitch through their speed range, trucks have a lower rumble, and aircraft use a propeller-like tone. Four reusable driving sources fade and stop in menus, when paused, hidden/unfocused or muted; restarting creates one set. Master mute and separate music/effects controls persist in the existing device preference key. No external audio assets or requests are required.

Garage now has a canvas showroom, handling descriptions, vehicle statistics, illustrated upgrade parts, before/after benefits, affordability explanations and fitted-upgrade feedback. Dispatch shows illustrated route maps and clear per-stop/rival payouts. Company adds a depot illustration, fleet accounting and driver cards; Journey adds a progress feature and stamped chapters. Career navigation and the budget stay available while internally scrolling, with close/back fixed outside that scroll area. Purchases preserve scroll/focus. Desktop, narrow phone and landscape menus use the same working controls.

Analytics assessment: existing successful vehicle/upgrade actions and settings openings already cover these changes. Steering, drift frames, particles, sound synthesis and raw volume values do not generate new events. Automatic scoring and active-play timing retain their existing delivery/lifecycle checkpoints.

## Career and economy

Vehicle classes unlock at 0/3/12/28/55/90 personal deliveries. Newspapers open meals at three, cars open parcels at twelve and priority work at twenty, vans open freight at twenty-eight, and trucks increase freight pay. Flight school requires ninety deliveries and $6,000; air cargo visits three islands. Three upgrade tracks have three levels, with rising prices. Cargo upgrades increase stop count and payout, speed upgrades increase maximum speed, reliability reduces wear and collision damage.

A lease costs 20% upfront plus 18% of each stop’s gross revenue until the vehicle’s sticker price is repaid; then the vehicle becomes owned. No calendar payment or interest clock. Company opening requires $8,000 in career earnings and $3,500 cash. Expansions add two driver slots each. Drivers arrive with their own vehicles, complete a route every 75 active simulation seconds and take 55% of revenue as wages/operating expenses. Company income is separately recorded; it does not inflate personal delivery counts. Fleet production, job timers, maintenance and fuel stop in menus, map view, pauses, unfocused tabs and while away.

## Persistence and shared platform

The current profile-v3 contract (envelope schema 1) is `functions/src/contracts/last-mile.js`, mirrored to `dist/progress.js`. Snapshots include finances, vehicles/leases/upgrades, complete active route, cargo quality, position, daily reward, day/shift, drivers/payroll, licences and penalty points, pursuits and fines, unfinished loan-vehicle tests, milestones and independent retained bests. Every four seconds and every meaningful transition captures a coherent snapshot. No constructor/default upload. Unknown versions are preserved. Conflicts choose one complete career and merge only independent earnings/delivery/streak records.

The shared immutable saves SDK **0.40.0** provides native Auth, menu, UID isolation, durable retries, tombstones, account deletion and `createGameScores`. Three boards automatically record career earnings, personal deliveries and best on-time streak during active play and at delivery/route/shift boundaries. Reset clears the career; account bests survive. Guest-only optional-SDK fallback uses `last-mile:guest:v1`; sound and coaching preferences use `last-mile:preferences:v1`. No shared-origin storage clearing.


## Implementation and checks

Original cached Canvas scenery includes a connected street grid, detailed roofs, roof equipment, gardens, trees, sports court, fountain, working docks, boats, runway and islands. Vehicle models, pedestrians, traffic, route markers, camera, minimap, native SVG art and the synthesized original soundtrack require no third-party art service. The bundled DM Sans font retains its OFL licence. Reduced motion follows device preferences. UI is responsive and uses native modal focus management.

`npm test` covers economy, progression, recovery, leases, drivers, aircraft, all-pairs route reachability, driving, schema bounds and record merging. `npm run check` checks scripts/assets and immutable SDK hashes. `npm run test:browser` and `npm run test:cloud` use the local arcade on port 4199; all cloud QA uses demo emulators and cleans synthetic users. `npm run test:driving` verifies real keyboard slides/coasting, upgrade feedback, all four career menus at desktop and four phone sizes, touch brake access, pause/mute lifecycle and actual rendered vehicle audio. `tests/driving.test.mjs` covers acceleration, inertia, slide recovery, analog input, vehicle differences, boost/upgrades, collision bounds and exact simulation after a mid-slide restore. `npm run test:opening` covers the guided route, actual rival win/loss, clock restoration, first upgrade, music controls and real offline Web Audio rendering. `node tests/opening-layout.mjs` verifies coaching and race panels leave player/touch controls clear in four portrait/landscape sizes. Root backend/account tests verify shared protocol guards. This is a browser game with console-style controls; it has not undergone console hardware certification.


## Streets, licences and illustrated vehicles

The garage and academy use dedicated three-quarter vehicle illustrations: spoked bicycles with frame/chain/cargo details; shaded cars and vans with windows, wheels, mirrors and badges; branded box trucks; and a cargo aircraft. World vehicles use separate detailed top-down models. Both render crisply from native Canvas paths without external image requests.

Traffic and rival couriers move continuously through junctions, with no traffic lights or red-light penalties. Eighty crossing pedestrians and twenty-four pavement walkers follow staggered schedules across the expanded town. Their positions derive from the saved traffic clock, which stops with the game. Historical saves remain compatible; any pending red-light pursuit is dismissed without a fine. Existing paid fines and licence points are retained.


Police pursue pedestrian, car and building collisions, sustained speeding over 50 km/h, and driving motor vehicles on the pavement. A visible patrol follows the road network with a siren and coloured lightbar; reduced motion removes its flashing halo. Stop near it for two seconds to accept the fine, or stay more than 500 world units away for eight seconds to lose it. Pending fines stack with a short offence cooldown. Garage switching, depot recovery and dispatch cannot bypass a pursuit.

Six penalty points suspend only the offending class: pedestrian collision 6, car or building collision 3, sustained speeding or pavement driving 2. Bikes receive smaller cash fines and never licence points. Vehicles remain owned after suspension; the courier returns to the free bicycle at dispatch. Cash pays the fine immediately; unpaid balances take 25% of future income. This always leaves an earning path open. Test and pursuit state pauses in all menus, on blur and in hidden tabs.

Garage → Driving School offers car ($150, 12 deliveries), van ($450, 28), truck ($1,200, 55) and pilot ($6,000, 90) practical tests. Vans require a car licence, trucks a van licence, and pilots a car licence. Each attempt includes a separate loan vehicle, not a new owned asset. Follow the blue markers: start smoothly, hold full stops, clear a junction carefully, turn below the stated limit and park; pilots take off, clear two gates and land at Gull Island. Three minor speed faults, a collision, four-minute timeout or withdrawal ends the attempt without refund. Passing grants or reinstates that class with zero points. Aircraft flight controls work for the loaner on keyboard, touch and gamepad.

Profile v2 accepts and migrates exact historical v1 careers, grandfathering already-owned classes and their prerequisites. An old client cannot overwrite v2. Every active test stores its loaner, checkpoint, elapsed time and original vehicle position; pursuit position, stop/escape timers, fines and class points also travel coherently between devices. The server and game validators are identical. Existing SDK Auth, retries, UID isolation, reset tombstones and retained scores remain unchanged.

Analytics assessment: a successful practical pass reuses the bounded `delivery_company` / `license` event. Starting, failing or restoring a test does not report a licence earned. Removing signals and adding building pursuits introduces no new analytics events. Police positions, pedestrian contacts, driving inputs, fine amounts and per-frame events are deliberately untracked. Existing foreground timing and score checkpoints remain independent of analytics consent.

`tests/civic.test.mjs` covers unrestricted junctions, continuous deterministic traffic, building and car collisions, retired-ticket compatibility, pedestrian collisions, pursuit/capture/escape, debt repayment, class-specific suspension, paid reinstatement, all four practical tests at four city-clock starting points through actual driving, unfinished-test restoration, legacy migration and malformed saves. `npm run test:civic` exercises real keyboard test instructions, paid enrolment, pause/reload/withdrawal, a building-collision pursuit and suspension, plus desktop and four phone layouts. Cloud QA checks second-device restoration of both a pursuit/debt/route and a loaner test, and rejects a v1 downgrade at the real demo save service.


## Deliveries with character and clear rewards

All 24 destinations have a named visual identity, hand-drawn emblem, individual colours, doorstep decorations and customer flavour. The world, city map, dispatch stop previews and active destination marker use matching art. Cargo varies deterministically between deliveries (food, gifts, books, pottery, flowers, supplies and island essentials); its name and icon stay stable across pause, shift changes and reloads. The active marker pairs the destination emblem with the actual cargo, and clearly distinguishes pickup from delivery. Native SVG and cached Canvas paths stay crisp at different sizes.

The live delivery clock shows seconds remaining, the current early bonus or late fee, cargo condition and the current gross payout before lease/fine costs. Each handoff resets the existing saved clock for the next stop. On-time customer tips are 30% of base pay scaled by cargo care. The existing on-time streak now appears separately: 5% of that unrounded tip per previous consecutive on-time delivery, capped at ten. Early arrival earns up to 20% of base pay, also scaled by care: full bonus through 60% of the deadline, then tapering to zero at the deadline. Rival bonuses remain separate.

After the deadline, early bonuses, customer tips and streak bonuses are zero. The late fee grows by 2% of base pay per started ten-second interval (rounded up to whole dollars), capped at 30% rounded down. At least 70% of the base fee therefore remains before ordinary lease/fine repayments. Deadlines are disclosed in Dispatch; pickup, menus, pause and time away never run the delivery clock. No added timer fields or backend migration are required.

A brief non-blocking receipt shows the just-delivered cargo/address and exact fee, bonuses, tip, late fee, lease payment and fine-debt repayment. Its net matches the delivery's cash credit; milestone and daily awards remain separate. Players can open its full breakdown, and the final route receipt includes the last delivery. Transient receipt UI clears on reload, career replacement and account changes; payouts are saved only through the existing atomic handoff. Mobile receipts replace competing HUD cards and leave the courier and touch controls clear.

Analytics assessment: completed handoffs continue to emit the existing bounded `delivery_job` / `deliver` event with the job kind captured before the route advances. Rival outcomes reuse their existing event. Cargo names, destination identities, payout amounts, timer values, receipt views and penalty calculations add no telemetry. Existing active-play timing, shared opt-outs and automatic score checkpoints remain unchanged.

`tests/deliveries.test.mjs` verifies early/on-time/late boundaries, capped fees, care/streak scaling, deterministic identities, exact lease/debt/net accounting, reload and replay safety, and final-stop receipts. `npm run test:deliveries` checks real handoff controls, illustrated HUD/dispatch, early and late receipts, pause/reload, existing bounded analytics and four phone layouts using the isolated demo preview.


## A bigger, living Morrow Bay

The mainland extends south from 1,850 to 3,130 world units of usable height (about 69% more land). Ten connected street rows replace six, with four new districts: Canal Quarter, Seabreeze Boardwalk, South Gardens and Daybreak Heights. Fourteen new destinations bring the total to 38, including a cinema, canal market, music pier, aquarium, botanical gardens, stadium, solar co-operative, local dispatch depot and Pelican Cay airstrip. Original address IDs, coordinates and buildings are preserved.

Thirty-six cars/vans, 104 crossing/pavement pedestrians, five coastal boats, canal boats, a waterfront tram and gulls animate from the saved active city clock. Local happenings cycle through market morning, boardwalk lunch, a pier concert and a coastal shower. The pier crowd grows during the concert. Evening windows and street lamps glow; gentle rain changes the atmosphere without changing handling. Scenic boats/tram and the pier audience are ambient artwork. Road traffic and pavement pedestrians retain collision/police behavior. Reduced motion freezes ambient travel and removes rain/wing/flashing animation. No traffic lights, forced stops or away-time simulation were added.

Southern contracts open after twelve deliveries and use nearby pickup depots. Starting jobs stay in the original neighbourhood; veterans periodically receive southern routes and continue to receive local routes while working in the south. Per-stop deadlines account for the longest road leg, with room for turns and careful stops. The road guide enumerates grid junctions instead of rebuilding a graph every frame; the full map and minimap fit the enlarged bounds.

Profile 3 preserves exact v1/v2 validation and migrates them without changing a career. New coordinates, patrols, exam return positions and addresses use expanded bounds; old clients cannot replace a v3 save. Deploy the compatible Functions contract before the game. The existing immutable SDK, account isolation, reset behavior and retained scores stay in place.

Analytics assessment: these additions reuse existing bounded job acceptance/handoff/completion and active-time events. No district, address, route, position, town-clock, weather or crowd telemetry was added. Automatic earnings/delivery/streak scores still checkpoint at existing gameplay boundaries independently of analytics consent. `tests/town.test.mjs`, `npm run test:town`, all-pairs routing and the demo cloud suite cover expanded routes, historical saves, police/test return positions, island landings, deterministic town clocks, four phone layouts and cross-device southern-route restoration.


## The Courier Club expansion

Dispatch now links to **Stories & competitions**. Nell, Kit and Rosa each have four authored contracts, saved chapter progress and an exclusive functional part, paint and permanent contract. Nell’s storefront visibly grows. The six earned parts affect insulation, acceleration, fuel use, grip, boost energy or cargo protection; Garage fits one at a time. Company vehicles share the selected paint.

Loaded newspaper rounds support moving throws: hold Q and aim with the mouse, hold TOSS and drag on touch, or hold controller X and aim with the right stick. Release when the projected landing marker reaches the mailbox. Accuracy, range and consecutive perfect throws earn a bonus through the existing delivery receipt. Ordinary handoffs remain available. Clean drifts, precise parks, fast handoffs, shortcuts and smooth flower runs bank once-per-leg skill rewards; impacts break the chain. Saved flags and settled receipts prevent duplicate bonuses on reload.

Eight marked vehicle-specific routes include bicycle alleys, park trails, a speed-gated canal jump, smaller-vehicle service lanes and the western freight express. Collision geometry, navigation and map markings use the same definitions. Four accessible hiding places work with patrol line of sight: buildings break contact, the amber circle marks the last-known search area, and staying out of sight for eight seconds (four in cover) escapes. Seeing the rider again resets the search. Existing collisions, fines, suspension and practical licence tests remain; there are no traffic lights.

Cargo rules are disclosed before acceptance. Hot food cools across a whole route; sharp turns bruise flowers; heavy freight reduces speed/acceleration and extends braking. Optional medical runs have shorter deadlines and award a 75% base-pay bonus for on-time arrivals with 80% care. Their effects and the skill bank appear in the HUD and receipts.

Hired couriers physically travel routes determined by saved district, contract and speciality assignments. Suitable assignments improve revenue, wages still settle only with actual income, and route progress pauses while away. A physical depot gains bays as the company expands. The waterfront team contract pays its $1,500 bonus only after three player freight stops and two employee route completions. Assignments cannot change mid-team-contract; reassignment starts a fresh route.

The Bay Courier Cup, Perfect Arrival parking course and Golden Hour Sprint have bronze/silver/gold tiers, saved active clocks, trophies, personal bests, parts and liveries. Parking needs exact facing and two-second holds; races need two clean wins; sprints share one clock and add five seconds per collision. Medal cash is paid once per new tier; successful replays pay $60. Quit, failure, pause and restoration cannot duplicate awards.

Profile **4** migrates exact v1–v3 saves, initializes fleet assignments and cargo appropriately, and preserves old validation limits and downgrade protection. The mirrored Functions contract must precede publication. New state includes stories, skills, discoveries, equipment, medals, active events, team contracts and police searches. No away-time progress is introduced. Existing automatic delivery/earnings/streak account scores remain independent of analytics consent.

Analytics **0.40.0** adds only bounded successful `delivery_story`, `delivery_competition` and `delivery_career` transitions. No names, locations, inputs, balances, throw attempts, skill frames or save payloads are sent. Restore emits no new start. Shared default-on collection, opt-outs and active-foreground timing remain intact; demo previews collect locally only.
