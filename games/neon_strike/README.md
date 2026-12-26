# Neon Strike

Neon Strike — zero-install open-source browser game on Open Slop Arcade.

Neon Strike — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Artwork generation prompts documented in [ARTWORK.md](ARTWORK.md).
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.neon_strike.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/neon_strike/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/neon_strike
```

---

> Monorepo: develop this game here; use [the current deployment guide](DEPLOYMENT.md). The shared repository owns source, dependencies and publication.

# NEON STRIKE

An original roguelite vertical arcade shooter: six ships, permanent engineering, randomized field refits, eight escalating incursions across two distinct stages, and two bosses including a siege engine with independently destructible components. Includes detailed original ship sprites, animated exhaust, textured explosions and smoke, spinning wreckage, glowing weapons, graze bonuses, score chains, nova bombs, and an original procedural synth soundtrack.

## Score chasing and flight reports

Takedowns refill a visible **4.5-second chain meter**. Every eight linked kills raises the score multiplier, up to **×5**. A fresh near miss earns **25 × the current multiplier** and restores **0.7 seconds** to an existing chain, capped at 4.5 seconds. Grazes never create kills or multiplier tiers, and each bullet pays only once. Hull impacts break a chain; shield impacts preserve it. The meter follows the combat clock, so bullet time slows it and pause/refits freeze it. Close calls have a small visual pulse and a restrained sound cue.

The flight report separates takedowns, chain bonuses, close calls, precision breaks, supplies, nova bullet clears, mission/reserve bonuses and the untouched-clear bonus. **S** requires a clear with no hull or shield impacts and awards **5,000 points**. **A** requires a clear with at most two hull hits plus a chain of 16 or 25 grazes; other clears earn **B**, and defeats display **D**. Repairs do not erase impacts. Medals recognize untouched clears, chains of 24, 25 grazes, two precision relay kills and clears without using a nova. Only the untouched medal adds points. Credit payouts, supplies, upgrade prices and bullet-time stamina are unchanged; score cannot be spent.

Personal route records use `neonstrike-records-v1`, scoring rules version 1, and separate each fighter, difficulty and incursion. Upgrades and drones are allowed. Only flights ending in victory or defeat with positive scores are recorded; abandoning a flight does not record it. Ties prefer the higher rank, fewer impacts, fewer novas, longer chain, more grazes, then shorter time, keeping all metadata from the same flight. Older all-time best scores remain intact and are not imported into the new route records. The hangar and report show the selected route's best. Guests retain these records on the device; verified accounts sync them with the campaign. The arcade leaderboard shows each opted-in account’s all-time best, which survives progress resets. Scores are player-reported, not server-verified competitive results.

## Frostline Foundry

Clear **incursion 1** to unlock **Frostline Foundry** at incursion 2. Odd incursions revisit Kestrel Coast; even incursions attack the frozen industrial canyon. Existing unlocked incursions, banked credits, ship upgrades and drones remain available. The flight deck shows the selected destination and objective, and the victory screen leads into the next route.

Frostline has its own original scrolling artwork, drifting snow, furnace lights, coolant reflections, industrial steam, authored formations and soundtrack. At 0:30, the **Cryolock Array** clears the approach for a precision encounter. Three relays launch descending laser shutters at 0:32, 0:36.4 and 0:40.8. Every shutter gives a two-second warning and a marked open lane. Fly through its gap, destroy its relay during an open window, or spend a nova to disperse the wall. Closed relays resist every damage source. Open rings and inward markers identify the vulnerability even in bullet-time grayscale. A direct weapon kill during bullet time earns a 400-point precision bonus; it grants no extra weapon cores or stamina. The encounter retires at 0:47, before the next field refit.

At 0:88, the **Borealis Siege Engine** arrives. Its two cyan shield reactors and two heavy weapon pods have separate hitboxes and health bars. Destroying a pod permanently removes that pod's volleys. Destroy both reactors to drop the core shield; remaining pods can be dismantled or bypassed while attacking the exposed amber core. Below 40% core health, Borealis enters its final attack phase. Its vertical siege laser locks its warning line in place for two seconds (2.4 on Rookie), giving time to move away or activate bullet time. The boss health bar includes surviving components, and the component readout marks destroyed attachments.

Shutters, vulnerability windows, boss movement, laser warnings, and component weapons all use the slowed simulation clock. Pause and refits freeze them. Bullet-time stamina still follows real time. Weather hazards are suppressed during the array, the shielded boss phase and siege-laser warnings/attacks; the normal forecast resumes afterward. Novas cancel shutters and siege lasers with four seconds of grace. Warnings remain readable above environment effects, below hostile bullets, and outside the touch controls. Direct-file play includes both new original textures in the offline bundle.

## Weapons and manual fire

All six fighters require an explicit fire input: hold **Z / J**, the **left mouse button**, or the on-screen **FIRE** control. A quick press fires one volley when ready; releasing stops new volleys. Tapping cannot bypass the weapon cooldown. On mobile, hold FIRE with one finger and steer with another. Pause, refits, lost focus, defeat and restart release the trigger; press again to resume shooting. Companion drones remain autonomous.

Titan is a close-range gunship until its weapons evolve. Missile damage at levels 1–5 is **10 / 10 / 11 / 12 / 14**, with a **0.42-second** base volley interval. Rockets have a real travel budget of **350 / 420 / 500 / 610 / 740 pixels** and an acquisition radius of **240 / 280 / 340 / 420 / 500 pixels**. Turning consumes the travel budget; rockets fizzle when it runs out, and even a long simulation step cannot carry them beyond it. Low-level pilots need to move closer. Collecting P cores and purchasing starting-level engineering earns longer reach. Bullet time slows flight and fuel consumption together; pause/refits freeze both. These limits apply to Titan’s main rockets; companion drones keep their own specs. Player projectiles, chaining and missile splash cannot damage ships before they enter below the top HUD or outside the horizontal playfield. Engineering and refit bonuses still apply.

## Expanded fleet

All six fighters are available immediately. **P cores** evolve weapons through five flight levels; Workshop engineering buys permanent bonuses with earned salvage.

| Fighter | Level 1 | Level 5 | Permanent signature (3 ranks) |
| --- | --- | --- | --- |
| **Helios** | Thin, high-damage golden needle; one forward target | Wider corona beam; three-target piercing and slight guidance | Focusing crystal: +10% damage and one extra pierced target per rank |
| **Tempest** | Electrical bolt chains to one additional enemy at 55% power | Five additional enemies; each hop retains 88% power | Superconductor: +2.5 percentage points retained power and +12 jump range per rank |
| **Mantis** | One spinning scythe arcs outward and returns to your current position | Four larger blades with wider reach and stronger return hits | Gyroforge: +2 blade radius and +5 percentage points return damage per rank |

Helios gains guidance at level 3, capped at a shallow angle: positioning still matters. Shields stop its beam. Tempest jumps from each struck enemy to the nearest eligible next target, never revisiting one in a chain. Mantis blades can hit each enemy once outbound and once on the return; move to steer their return path. Distinct airframes, previews, weapon trails and sound effects work in Canvas, WebGL and offline file play. Existing reactor, firing-rate, starter-rack, refit and drone systems also support the new fighters.

Workshop profile **version 2** has six ship slots and companion loadouts. Existing version-1 profiles migrate their credits, engineering, drones, unlocks and records unchanged, appending three empty slots. The storage key and scoring rules remain stable. Save SDK **0.9.0** validates both formats; old clients reject newer profiles instead of truncating them. Reset confirmation and retained account bests remain shared platform behavior.

Analytics **0.6.0** adds bounded `fighter_selected`, `fighter_launched` and `weapon_upgraded` events. Selection previews, restoration and paused frames do not count as upgrades or launches. Shared consent and foreground play-time tracking still apply.

## Flight deck and engineering bay

The flight deck shows the selected aircraft and a live preview of its current starting weapons. Each fighter has an animated bay portrait. The workshop places the selected fighter on a maintenance stand beside illustrated modules; hover, focus, or tap a module to inspect its effect without purchasing it. Drone equipment remains in the same bay. Field refits show the current fighter, hull and weapon level, with animated illustrations for all three choices over the paused battlefield.

Menu illustrations reuse the game’s original aircraft and effect textures, with procedural runway grids, shields, blast zones, weapon trails and module diagrams. They do not advance combat, change saves, or spend credits. Reduced-motion mode keeps the illustrations still. The bay adapts to phone and landscape screens, with keyboard-accessible selection, inspection and installation.

## Salvage, engineer, repeat

Enemy takedowns earn credits immediately. Credits stay after defeat, restarting, or returning to the deck; clearing a carrier also earns a completion bonus. New pilots begin with zero credits and earn their first purchase in combat. Existing saves keep all banked credits and purchased ranks. Open the **Workshop** before a flight or from the results screen to purchase upgrades. Credits are shared across your six ships, while engineering belongs to the fighter you select.

Each ship has twelve permanent upgrade tracks: weapon damage, firing speed, starting weapon level, a signature weapon system, hull, regenerating shields, shield recharge, checkpoint repairs, thrusters, pickup attraction, salvage income, and nova capacity. Entry upgrades cost 140–700 credits; later ranks cost up to 2,200. A strong first-incursion Arcade clear earns roughly 500–650 credits before salvage bonuses, so higher ranks take multiple successful flights. Purchases stop at the displayed maximum. Kestrel gains piercing wing repeaters; Phantom gains chaining lance impacts; Titan gains expanding missile blast radii.

The **Workshop → Drones** tab offers four autonomous companions. **Wasp** fires aimed bursts, **Prism** launches piercing lances, **Comet** fires homing micro-rockets, and **Halo** intercepts a limited number of incoming bullets. Unlocks cost 480–750 credits; the next two tiers cost 1,000–2,200 each. Drone ownership and tiers are shared across your fleet, with one independently selected companion per fighter. Equip an owned drone or choose Fly Solo before launching. Each tier improves its weapon or support ability: more burst rounds, deeper piercing, paired seekers with final-tier splash, or faster interception of more bullets. The cards show all three tiers before you buy.

Companions have their own damage and cooldowns, independent of ship weapon bonuses and refits. Halo clears only the nearest 2 / 3 / 4 incoming bullets within 110 / 125 / 140 pixels, then recharges for 8 / 7 / 6 seconds; it cannot stop collisions or erase whole waves. Drone charge appears beneath the drone, and the pause menu lists the equipped companion. All companion combat and recharge follows bullet time and freezes during pause and field refits. The existing temporary Drone escort refit and its Redline synergy remain available alongside your permanent companion. Existing saves keep their credits, engineering, and incursion unlocks.

At 24, 50, and 78 seconds, combat pauses for a **field refit**. Choose one of three randomly offered upgrades using the cards or keys 1–3. These upgrades are free and last for the current flight. The eighteen refits include orbiting drones, chain lightning, slowing fields, critical hits, burning rounds, shield retaliation, periodic bullet clearing, graze-powered shields, and a glass reactor that trades hull for damage. Five named combinations enhance their effects: Storm cage, Wing command, Prism shell, Salvage reactor, and Starfire. The cards explain each interaction before you choose.

Clearing an incursion unlocks the next, up to eight. With depth offset `d = incursion − 1`, hull scales by `1 + 0.30d + 0.012d²`, firing cadence by `1 + 0.065d`, bullet speed by `1 + 0.05d`, and takedown credits by `1 + 0.12d`. Enemy fire gradually intensifies after the opening 18 seconds, reaching 30% faster cadence and 12% faster bullets by the carrier. Arcade and Ace add three reinforcement waves. Rookie pays 80% of normal credits; Ace pays 120%. Wave formations and some enemy compositions vary each run. You can replay unlocked incursions at any of the three difficulties. Temporary refits and pickups reset between flights; purchased engineering and unlocked incursions remain.

Progress is stored locally under `neonstrike-workshop-v1`, separately from the existing best score and audio setting. Guest progress is specific to this browser and origin; verified accounts can sync the coherent campaign through the shared cloud-save service. If storage is unavailable, purchases and earnings still work for the current session and the workshop displays that limitation. There are no real-money transactions, timed offers, or login streaks.

Three cargo ships each carry one useful supply. Ordinary enemies award cores only at the 28th and 65th combat takedowns, a repair at 40, and a nova at 75. Cargo prioritizes missing weapon levels; pending cores count toward the level cap. Repairs and novas appear only when useful. This bounds a normal mission to at most seven drops, with a spare core opportunity if you miss one. Repairs restore one hull, stock fighters launch with two novas, shields recharge in 12 seconds (8.25 fully upgraded), and Scrap surgeon repairs every 28 kills. The three field refit choices remain the main way to shape a run.

## Weather hazards

Weather now affects combat. The opening twelve seconds remain clear, followed by snow squalls, electrical storms, a cyclone corridor, and a meteor shower. Fronts continue rotating during longer battles; warning locations and timing vary with the flight seed. The footer forecast and desktop weather radar explain the current conditions.

- **Snow:** drifting flakes and gusts push the fighter sideways, with a 12% steering penalty at peak snowfall. Gusts fade in and out and do not directly damage hull.
- **Lightning:** a fixed target circle, bolt symbol, shrinking countdown ring, and warning tone precede a single strike. Leave the circle before impact.
- **Mini cyclones:** a warning swirl grows into a moving vortex. Nearby ships are pulled gently inward; only the bright central core damages your fighter.
- **Meteors:** fiery incoming rocks descend toward marked impact circles. Their explosions and lightning can damage enemies and clear nearby bullets too; each impact resolves once.

Warnings last at least 1.75 seconds, longer on Rookie. Standard play allows at most two simultaneous hazards, Rookie one, and Ace three. Boss battles allow one, with four seconds of clear air at the carrier's entrance. Deeper incursions shorten the gaps between hazards without shortening warnings further. Your shields and normal damage immunity protect against weather hits. Hazard visuals remain beneath enemy bullets, and reduced-motion mode removes decorative drifting/rotation and softens lightning while retaining the warnings you need to dodge.

Bullet time slows weather movement, warning countdowns and impacts. Pausing and field refits freeze them. **Nova bombs disperse all current hazards and prevent new ones for at least four seconds**; choosing a field refit gives at least three seconds before another warning. Snow continues around these brief hazard clearings. Weather resets each flight and stops on victory or defeat. Existing credits, upgrades, drones and save data are unchanged.

## Graphics

The renderer packs the original spacecraft and three new authored metallic airframes, four cinematic effect textures, projectiles, and UI effects into a single 2048×2048 texture atlas. WebGL batches sprites, adds subtle water refraction, bloom, and a nova shockwave. An optimized Canvas renderer is selected when graphics acceleration is unavailable or provided through a software WebGL driver. Both paths use the same detailed sprites and effect animations.

The harbor is alive beneath combat: artwork-mapped water ripples and shoreline foam, working boats with animated wakes, traffic on the roads, rotating rooftop fans, dock lights, sweeping searchlights, and drifting industrial steam. Coastal light gradually shifts into neon industrial haze and a rainy carrier approach with soft distant lightning. Explosions reflect on the water. Foreground cloud wisps add altitude while hostile bullets remain above every environmental layer.

Environmental motion follows simulation time, so pausing freezes it and bullet time slows it alongside the battle. Reduced-motion mode removes independent environmental movement, rain, lightning, and water distortion while retaining essential scrolling. Small scenery textures share the existing 2048×2048 atlas; there are no new texture downloads or per-frame image uploads. Lower rendering quality reduces water and rain detail without removing the living harbor.

Ships bank into turns and cast separate ground shadows. Thrusters pulse, missile trails curve, supply cores float, and multi-stage explosions throw off sparks and rotating hull fragments before leaving smoke. Clouds move at a different speed from the ground. Enemy bullets render above the effects for clear dodging. Resolution adapts to sustained frame pressure; particle and effect lifetimes are bounded. The game pauses and can recover if its WebGL context is lost.

Local fonts and textures remain self-contained. Direct `file://` play loads a separate embedded texture bundle to avoid browser canvas security restrictions; web-hosted play downloads the individual compressed WebP assets instead.

## Play

Open `dist/index.html` directly in a modern browser, or run:

```sh
npm start
```

Visit **http://localhost:4197**. To play on a phone on the same Wi-Fi, use your computer's LAN IP with port 4197. A firewall may need to allow that port. All game assets and fonts are local; gameplay requires no network connection after loading. Sound starts after Launch because browsers require a gesture before audio playback.



## Deploy

Install dependencies at the monorepo root, commit reviewed changes, then run `./deploy.sh` or `npm run deploy` to publish only `/scroller/`. The shared publisher preserves every other folder and Hosting setting. See [DEPLOYMENT.md](DEPLOYMENT.md). `../../deploy-all.sh` is the explicit all-source/backend/site workflow.

## Cloud progress

Verified arcade accounts sync workshop/campaign progress and settled scores through the shared SDK. Active combat stays local. Restart / New Game keeps personal records; the account menu's confirmed reset clears campaign and resettable records while retaining the account's highest score. Guests save on the device. Save choices never combine spendable balances.

## Controls

| Action | Desktop | Touch |
| --- | --- | --- |
| Fly | WASD, arrows, or mouse | Drag anywhere on the battlefield |
| Fire | Hold Z / J or left mouse | Hold FIRE |
| Nova bomb | Space or X | NOVA button |
| Bullet time | Hold Shift, or click BULLET TIME | Tap BULLET TIME to toggle, then drag |
| Pause / resume | Escape or P | Pause / Resume buttons |
| Sound | M or Sound button | Sound button on flight deck or pause menu |

**Bullet time** replaces precision flight. Hold Shift or toggle the on-screen button to slow combat to 18% speed, turn the battlefield grayscale, and zoom the camera to 1.5× around your fighter. Steering runs at 60% of normal speed in real time, giving you much more time to dodge. The button contains a four-second energy meter; a complete recharge takes twelve seconds of regular play. Energy never recharges during bullet time or while paused. Exhaustion ends the effect and requires releasing Shift before another activation. The camera eases in and out; reduced-motion mode switches instantly. Mouse and touch coordinates account for the zoom. Music becomes slower and muffled, returning to normal on release.

Only the center of your fighter takes damage. Collect **P** to evolve weapons, **+** to repair hull, and **B** for more bombs. Consecutive kills build a score multiplier. Close bullet passes earn graze points. The game automatically pauses when the tab loses focus.

- **Kestrel:** fastest fighter; twin guns evolve into a seven-way fan.
- **Phantom:** precision fighter; piercing pulses evolve into three powerful lances.
- **Titan:** armored gunship; guided missiles evolve into a six-seeker storm.
- **Helios:** a focused golden beam that widens, pierces and gains slight guidance.
- **Tempest:** lightning bolts that chain farther with less power lost per hop.
- **Mantis:** spinning scythes that multiply, grow and return through enemy formations.

Choose **Rookie** for extra hull and gentler enemy fire, **Arcade** for the standard game, or **Ace** for faster bullets and a tougher boss. Personal best and sound preferences are saved on this device when browser storage is available.

## Verify

```sh
npm ci --prefix ../..
npm run check
npx playwright install chromium
npm test
npm run test:graphics
npm run test:environment
npm run test:weather
npm run test:weapons
npm run test:bay
npm run test:scoring
npm run test:foundry
npm run test:drones
npm run test:progression
npm run test:bullet-time
npm run test:balance
npm test --prefix ../.. # shared deployment tests
```

Scoring checks cover ledger reconciliation, graze idempotence, multiplier caps, unchanged credits, impact-based ranks, duplicate settlement, comparable route records and deterministic ties, storage failures, actual account-menu reset and stale-tab rejection, mobile report scrolling, both renderers and direct-file play. Foundry checks cover campaign unlocks and saved progress, real component hits, shield protection across damage sources, detached weapon behavior, boss phases, precision bonuses, swept shutter collisions, safe gaps, nova clearing, bullet-time/pause clocks, naturally powered clears with all three ships, both renderers, reduced motion, phone/landscape controls and direct-file play. Bay checks cover selection, distinct animated illustrations, reduced motion, read-only previews, purchases and reload persistence, paused refits, and mobile dialog containment. Weapon checks exercise keyboard/mouse/two-finger touch firing, release and menu cleanup, cooldown and bullet-time behavior, offscreen hit protection, seeker acquisition and actual travel limits, coarse simulation steps, distant-target protection, and all five Titan weapon tiers. Weather checks cover seeded pacing, warning lock-in and timing, hull/shield damage, dodging, enemy collateral, bounded cyclone pull, snow gusts, nova clearing, menu/bullet-time clocks, actual rendered pixels, reduced motion, both renderers and phone/landscape controls. Drone checks cover shared purchases, independent loadouts, save migration, actual damage at every tier, piercing limits, homing and splash, timed interception, bullet-time and menu clocks, mobile controls, and both renderers. Environment checks compare actual rendered pixels over water and land in both renderers, verify sector lighting, reduced motion, pause and bullet-time synchronization, and capture desktop/mobile scenes. Balance checks cover supply limits, earning and purchasing pace, gradual enemy pressure, saved progression, and complete campaigns using naturally collected cores. Bullet-time tests verify independent world/steering/energy clocks, low-frame-rate stamina timing, exhaustion and recharge, both renderers, mouse/touch mapping, and pause/refit/focus-loss cleanup. Progression tests verify purchases, tier caps, persistence, earned-credit banking, all field effects and signature weapons, incursion unlocks, and mobile shop/refit controls. Browser tests use a temporary local server and exercise the three weapons, pickups, bombs, pause/resume, defeat/retry, boss victory, local records, responsive layout, and touch controls. Graphics checks capture desktop/mobile combat, measure busy-boss frame timing, verify effect cleanup, exercise both rendering paths, simulate context loss/recovery, and open the game directly from disk. Results and screenshots are written to ignored `test-results/graphics/`. Run performance checks without other browser tests running concurrently. Set `CHROME_PATH` to use an existing Chrome installation instead of Playwright's browser. `?qa` enables explicit test instrumentation; it is absent from normal sessions. `?canvas2d` or `?webgl` can force a renderer for troubleshooting.

Original generated images and their production prompts are recorded in `ARTWORK.md`. Fonts: Barlow, Barlow Condensed, and IBM Plex Mono, distributed under the SIL Open Font License; see `assets/fonts/OFL-*.txt`.
