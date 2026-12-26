# Clockwork Courier

Railway puzzle · Growing networks — Daily routes · Full railway saves.

Clockwork Courier — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.clockwork_courier.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/clockwork_courier/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/clockwork_courier
```

---

# Clockwork Courier

A miniature railway logistics puzzle. Draw tracks between towns, route parcels with automatic delivery engines, and manage an expanding network. Authored source lives in `dist/`; deploy through `./deploy.sh` from this monorepo.

## Playing and growing

Timetable grows from three to 64 stations across a 4,800 × 3,300 countryside and runs for up to 99 weeks. Daily Route uses the UTC date as its seed and ends after eight weeks; its leaderboard retains the best of all daily routes. Slow Sunday disables overflow failure and shortens weather repairs. The network supports 240 railways and 64 engines. The original 24 settlement locations remain unchanged; later settlements open additional regions.

Every 65 simulation seconds the supply train pauses play for a bridge, engine or bypass choice, eight rails and 40 coins. Contracts reward four rails and 30 coins. A predictable market rush from seconds 34–52 sends extra parcels toward a marked town. Demand scales with network size; after twelve stations, parcel destinations favor nearby towns while retaining cross-region demand. Eight deliveries arriving within their parcel-specific targets reward two rails and 20 coins; late arrivals break the streak. Engines prioritize urgent parcels, group nearby destinations and optimize the order of up to six distinct delivery stops using weighted journey costs. Engines dwell at stations. Ordinary links allow one train; bypasses allow simultaneous traffic and 65% more speed. A full post office has a recoverable 30-second warning.

The opening clock waits until the three initial stations are connected. Drag between stations, or click two stations to draw a smooth direct route. Click empty ground between selected stations to add bends. Planning pauses the clock. Surface intersections form real switching junctions. Trains can turn onto crossing tracks. Overpasses and tunnels separate levels and connect only at their station endpoints. A shared non-mutating quote powers route previews and actual prices, including missing materials. Remove unoccupied links or undo the last unused build to reclaim materials, not coins.

Build & expand (B) pauses the clock and opens a map preview before spending. Choose the receiving town for a structure or expansion, the departure station for an engine, two opposite-bank stations for a bridge, or an existing railway for an express upgrade. The preview shows the project and its complete cost after owned materials. Confirm builds atomically and highlights the result; Cancel leaves coins, supplies and RNG untouched. Rail packs explicitly replenish drawing supplies. Found & connect previews a surveyed town with an affordable connection in one transaction. Weekly towns can also be connected from their town panel.

New parcels earn 6–12 coins according to their required origin-to-destination distance, plus 2 for arrival within a distance- and terrain-aware delivery target and 1 per destination level above one. Rails cost 5 each, bridges 65 and bypasses 55. Local engines start at 95, Couriers at 125 and Freight at 155, increasing by 25 per extra engine after the initial two. Terrain adds surveyed construction costs even when rails are owned. Town expansions cost 70, 110, 180 and 260, growing villages through five levels into regional cities with larger skylines. Each level adds six parcel spaces. A 60-coin warehouse adds eight spaces (44 at level five); a 90-coin depot gives departing trains 15% more speed and reduces dwell; a 110-coin trading hall adds three coins per arrival. Structures have distinct map illustrations and labels.

## Fleet and Dispatch Journal

Choose an engine type in Build & expand, then preview and confirm its departure station on the map. The weekly supply engine reward also offers all three types for free, starting at the busiest station. Each type has its own silhouette; Courier and Freight purchases have distinct departure sounds.

| Type | Capacity | Speed | Station dwell | Best use |
| --- | --- | --- | --- | --- |
| Local | 3 parcels | 72 units/s | 0.7s | Affordable everyday village connections |
| Courier | 2 parcels | 108 units/s | 0.4s | Quick long-distance and express deliveries |
| Freight | 6 parcels | 54 units/s | 1s | Busy queues and high-volume routes |

Depots reduce dwell to 0.25s (0.2s for Couriers), and express tracks help loaded Freight engines avoid blocking other trains. All types are available immediately; collection rewards never gate gameplay power.

Open Dispatch Journal from the title screen, bottom dock or Game menu. Ten permanent badges reward deliveries, larger towns, mixed fleets, express routes, completed dispatches and efficiency medals. Five cosmetic liveries include Heritage plus earned Coastal Blue, Golden Railway, Midnight Mail and Festival Green. Paint changes the entire fleet while retaining each engine's shape and abilities.

Daily Routes rotate four deterministic rules with their UTC seed: Express Post discounts Couriers by 25 coins and rewards prompt deliveries with 3 extra coins (90-delivery target); Freight Fair discounts Freight by 40 and pays 1 extra coin per arrival (100); Bridge Festival starts with three bridges and eight extra rails (80); Market Parade generates parcels 25% more often and pays 2 extra coins (110). A resumed daily retains its original rule and date, including after midnight. Older daily saves keep Classic dispatch rules and an 80-delivery target.

Each UTC Monday starts a rotating weekly objective: 60 Local, 80 Courier, 100 Freight or 150 unrestricted deliveries. Actual matching arrivals across all modes and new railways count; merely restoring a save never adds weekly deliveries. Daily and weekly completion earn dated stamps and the first of each unlocks a livery. Four distinct daily stamps earn a badge with no consecutive-day requirement. The journal retains 128 recent daily dates, 52 weekly dates and permanent badge/unlock flags. Missing days removes nothing. New railways preserve the collection; progress reset clears it. Starting a new railway still asks before replacing the one saved railway.

## Network engineering, signals and efficiency

Network (N) opens an integrated dispatch desk and pauses the clock. It shows on-time delivery rate, capacity utilization, empty running, queued engines and signal waiting time. The traffic overlay marks clear, occupied and queued/closed tracks; the selected railway displays its distance, terrain and estimated Local travel time. Compare Local, Courier and Freight journey times in the desk, then preview Express, Overpass or Tunnel construction. Estimates exclude live queues and dwell time, so they are not a promise of a globally optimal network. Closing the desk can retain the overlay while play resumes.

Surface polyline intersections become virtual junctions without splitting the player's authored railway into separate purchase objects. Collinear shared sections also share their track block. Engines can change tracks at junctions; their saved itinerary contains bounded, integer-precision segment endpoints. The dispatcher reserves ordinary blocks (or one direction of an express block) atomically until the next station. That prevents circular blocking at switches. Crossing signals then grant one movement at a time, with oldest waiting engines first and clearance time for parcel wagons. Trains wait before a red signal; express tracks still obey crossing signals. Reservations, signal clearance, queues and exact moving progress survive reload. New construction splits moving itineraries without moving their engines; removal and level changes wait until affected deliveries release their reservations.

Surveyed hills and wetlands are visible on the map. Their construction supplements are 0.04 and 0.025 coins per metre respectively, rounded up together. Hills slow Freight more than Local/Courier engines; wetlands cause a smaller slowdown and can flood. The starting connections remain on gentle terrain. An overpass costs 80 + 8 per rail piece and avoids crossing traffic, terrain slowdowns and floods. A tunnel costs 110 + 12 per rail piece and also avoids storms. Grade-separated routes have distinct elevated decks or dashed underground routes and portals. A conversion that would disconnect stations is refused with an explanation so an alternative connection can be built first.

New parcel terms are fixed when generated from required geography, never actual loops or the player's detours. The target is at least 25 seconds and grows with required distance and terrain. Station waiting counts; parcel clocks stop during active weather recovery. Legacy parcels retain their original 25-second target and base fare until delivered. The eight-delivery streak now follows these parcel-specific targets.

A separate efficiency contract rotates each simulation week: 12 on-time deliveries; 12 deliveries with at most three engines; or 12 deliveries connecting at least five towns (all available when fewer exist) while spending no more than 90 construction coins that week. Completing one grants 35 coins, three rails and a saved efficiency medal exactly once. Breaking a budget/fleet limit only forfeits that contract; a new objective arrives next week. The first medal earns the permanent Master Dispatcher journal badge.

Expert economy is optional when starting Timetable or Slow Sunday; Daily Routes keep consistent standard rules. Fuel costs 0.4 / 0.5 / 0.6 coins per 100 metres travelled by Local / Courier / Freight engines, including empty journeys. Each 65 seconds of play charges one coin per engine plus one coin per 1,200 metres of track, rounded up; engineered track counts 20% more toward upkeep. Running fees are capped at available coins, so a cashless railway can recover through deliveries. Fees, fractional fuel, timers, construction spending and efficiency results save with the railway. An open railway continues deliveries and expenses in hidden or unfocused tabs. Menus, manual pause, planning and a closed page stop the clock.

## Optional Rival Company

Before starting a new **Timetable** railway, check **Rival Company**. It is off by default, unavailable in Daily Route and Slow Sunday, and never enabled by a save migration. Existing railway construction, dispatch, weather, pausing, background play, journal and automatic score checkpoints keep their usual rules. Rivalry is a Timetable modifier, like Expert economy, and records Timetable delivery scores.

Bramble Haulage joins after 260 simulation seconds, six towns and 20 deliveries. Its cream-and-orange lorries, roadside depots and stone road bridges form a separate network. A dotted survey announces each proposed road for 65 seconds of play. Later surveys begin at least 65 seconds after the previous construction. The company expands from its existing depots to nearby existing towns, up to 24 roads and 25 served towns. It cannot erase railways, found towns, charge for existing track, or progress after closing the game. Railways built through a proposed road can cause that survey to be withdrawn and reconsidered.

A new surface rail crossing over an existing road costs 12 coins, included in the same route preview and atomic purchase as rails, terrain and bridges. Existing rails receive company-funded crossings when a road opens. Long parallel occupation of a road is refused with an explanation. Level crossings reserve clearance for whole vehicles; waiting trains and trucks receive priority by queue time. Overpasses and tunnels remove road gates and their waits. Road crossings do not create rail switches. Rail routing includes a small expected crossing-delay weight while actual queues remain dynamic. Trucks travel at 50 units/second before terrain effects, carry three parcels and actually collect, route and deliver their accepted orders.

Only new orders between towns linked by haulage roads can move to trucks. Accepted rail parcels never change carrier. Each contested town's trucking preference gradually approaches a bounded 5–50% share based on prompt rail deliveries, station backlogs, connectivity and town growth. Incoming truck orders are capped by its waiting capacity; a full trucking queue leaves subsequent business available to rail. The share cap preserves a baseline opportunity for rail, and lost business also removes the corresponding workload. No new fines, bankruptcy or failure conditions are introduced. Weather recovery freezes customer losses, preference shifts and road construction; existing trucks continue their accepted deliveries.

**Network** has separate **Railway engineering** and **Rival company** views when enabled. The competition desk includes a survey focus control, customer preference bars, station shortcuts and a service pledge: eight prompt deliveries to or from the highlighted town earn 45 coins, three rails and a loyalty boost. Pledges have no expiry or penalty and pay only once; later road openings can offer another after the previous one is complete. Map station bars show rail preference; small depot flags, crossbucks, traffic lights and distinct road markings keep the two networks readable. Original music is retained, with soft haulage-notice and road-opening sound effects using the saved effects volume and usual foreground audio rules.

Profile **7** adds the complete optional rival: independent RNG, road survey/countdown, roads, customer preferences and queues, trucks and accepted cargo, crossing ownership/clearance, statistics and pledge state. Profiles 1–6 migrate to `rival: null` without changing their railway. Older profiles cannot overwrite profile 7. The server mirrors the client validator and uses a 960 KiB bounded profile limit; maximum legal rail and trucking state is exercised through real demo Firestore storage. Existing SDK pins stay unchanged. Rival preferences and automatic simulation changes add no analytics events: successful starts, rail purchases and engineering projects retain the existing bounded events, and scores remain independent of analytics consent.

## Weather and recovery

Storms and river floods become possible after 215 simulation seconds with at least five towns and two tracks. Forecasts highlight threatened routes in amber for 15 seconds. Storms damage ordinary railways; floods swell the river and close exposed bridges or wetland routes. Overpasses resist flooding; tunnels resist both hazards. Nearby targets are limited to one before twelve towns, two before 32 and three thereafter. A separate saved weather RNG keeps forecasts deterministic without changing parcel randomness.

Storms last 25 seconds and floods 35. Closed routes are excluded from automatic routing; engines use available detours. Trains on an affected route shelter at the nearest endpoint with their cargo intact. Free crews reopen flood routes after 65 seconds and storm routes after 75 (35 in Slow Sunday). The Repairs button previews a chosen damaged railway and an immediate repair costing 8 + 3 × rail cost, capped at 30 coins. No cash is needed to recover: crews work while simulation runs. Demand slows and overflow pressure eases during recovery. Weather, forecasts and repairs pause in menus, while planning, and after closing the page. Subsequent events wait roughly three to four minutes after the weather clears and never overlap outstanding repairs. The camera only moves to an incident when the player chooses its focus or repair control.

## Fullscreen interface and controls

The game fills the viewport without document scrolling. The HUD contains week, deliveries, coins, pause, speed, native fullscreen and Game menu. The bottom dock groups supplies, tools, stations and the workshop. Menus remain inside the viewport, restore launcher focus and pause play without changing the player's pause preference. Workshop navigation stays visible while its catalogue scrolls internally. Portrait, landscape, small phones and browser resizing retain the game shell.

Drag empty ground to pan in any tool, including after zooming. Middle/right/Alt-drag pans anywhere. The hand tool also makes the wheel scroll the map; Shift + wheel pans horizontally, and arrow keys pan while the map is focused (Shift moves farther). The regular wheel gradually zooms around the pointer; +/− use eased nine-percent steps. Touch supports empty-ground dragging and two-finger pinch/pan without accidentally building tracks. Fit frames all stations; building and repair previews frame their selected project. Reduced-motion preferences disable camera animation. Tools 1/2/3 select rails/express/removal, Space or P pauses, F changes speed and Escape cancels. Keyboard station/route lists and on-map selection use the same transactions.

The original Canvas scenery includes cottages, city towers, woodland, fields, moving water, a windmill, bridges, locomotives and delivery feedback. Terrain uses bounded cached tiles rather than a world-sized bitmap; small-scale maps use readable station markers (A–Z, AA–BL). Routing caches shortest paths by topology, closures and occupancy. A shared fixed-step clock drives animation frames and a background timer, consuming elapsed time only once and handling throttled timers in bounded batches. Focus loss clears held gestures without cancelling track planning or changing manual pause. Weekly choices still stop the railway. Closing/navigating away stops the clock, including browser back/forward-cache restoration; saved railways never advance on the title screen. Background simulation is excluded from foreground analytics and remains silent. Camera and presentation state are transient. The bundled DM Sans font retains its OFL license. Mini Motorways inspired the growing-network loop; no assets or implementation were copied.

## Music and effects

The original 32-bar score, “Postcards from Bramble Valley,” uses a 78 BPM music box, plucked accompaniment, warm bass and quiet clockwork ticks. Its theme, answer, interlude and return vary across a roughly 98-second cycle; larger towns add a quiet chord layer. Web Audio synthesizes it locally without downloads. Music softens during planning, menus and pause. Short, rate-limited effects distinguish building, delivery, progression, warnings, storms, flooding and repairs; delivery bursts coalesce and unused nodes disconnect.

Audio starts after interaction. Game menu contains saved master mute and independent music/effects volumes, synchronized across tabs. Legacy explicit mute is preserved. Account overlays and hidden/unfocused tabs suspend audio; returning never catches up missed notes. Unavailable audio never blocks play. Progress reset preserves device preferences.

## Saves, scores and analytics

The complete simulation saves every four seconds and on construction, weather transitions, supply choices, weekly boundaries, results, pause and navigation. Snapshots contain RNGs, positions/cargo, queues, resources, coins, town levels/buildings, mode, forecasts, closed routes, remaining crew time, train types, the saved daily rule and the Dispatch Journal. Continue resumes exactly, including pending weekly choices, with no elapsed time after closing the page. Starting a new railway confirms replacement. Pending construction previews never become saved purchases. Independent personal bests and earned journal collections merge; same-week objective progress uses the larger checkpoint, while railways and equipped paint use a coherent snapshot choice. Unknown versions are preserved; opening a game never uploads a default run.

Profile v7 supports the larger network, weather, mixed fleets, journal, terrain structures, routing reservations, signals and efficiency/Expert economy within a registered 960 KiB limit, tested against 64 fully upgraded towns, 240 full-precision curved tracks and 64 fully loaded Freight engines and maximum journal history, 128-step itineraries for all engines and 256 signal records. The server contract in `functions/src/contracts/clockwork-courier.js` exactly matches `dist/progress.js`. Profiles v1–v6 remain readable. V1 retains its one-time economy grant of 120 + min(400, delivered × 4) coins, level-one towns and no structures. V2/v3 migrations preserve all prior run fields and records, adding inactive weather with at least 45 seconds before a first forecast. V1–v4 engines become Locals, the daily rule becomes Classic, and the new journal starts empty. Existing delivery records can earn milestone badges. Original geometry, resources, parcel RNG and cargo stay exact. V1–v5 railways gain surface track structures, neutral efficiency counters, no Expert fees, and itineraries matching existing moving engines. New surface intersections become switches during play. Older clients cannot replace a v7 profile.

Shared saves SDK 0.39.0 owns UID namespaces, session-only storage, conflicts, reset tombstones and durable deletion. `createGameScores` automatically checkpoints mode-specific delivery bests and completed weeks periodically and before replacing runs. Account bests survive progress reset; account deletion removes them. Guest fallback uses `clockwork-courier:guest:v1`; preferences use `clockwork-courier:preferences:v1`. Shared-origin storage is never cleared.


## Verification and release
