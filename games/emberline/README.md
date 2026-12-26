# Emberline

Action · Railway defense — 8 carriage types · 12 waves · 4 bosses.

Drive an armored train through four industrial districts under siege. Freeze drones, chain lightning and launch guided missiles while your engineer fights fires on the roof.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Artwork generation prompts documented in [ARTWORK.md](ARTWORK.md).
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.emberline.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/emberline/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/emberline
```

---

# Emberline

Drive from Sector 09 through Cryo Port and The Spire to Ashfall. Finish twelve waves to open Express in the Workshop. A run ends if the engine or every trailing car goes dark.

**Learn to play** opens a nine-step practice ride before your first crossing. Take as long as you like on each prompt. Tap the highlighted targets or use the buttons and keyboard. Fire a Lockshot, choose a speed, try the engineer’s kit and car power, spend practice scrap and follow a route signal. **Depart** skips practice. Select **Field guide → Try walkthrough** on the title screen or while paused to replay. Press Esc to return to the title or your paused train.

Practice uses a separate train in memory. Leaving discards it. The first departure saves the real train and makes Depart or Resume the main title action. Practice never stages progress, contributes to account bests, fires crossing or purchase events, or counts toward active play time.

| Control | Action |
| --- | --- |
| W / S or throttle buttons | Shift speed to dodge lightning. Fast adds 20% to foe points. Slow makes the engineer work 40% faster. |
| A / D or left / right | Walk the engineer along the roof. |
| Hold Space after walking | Douse flames, repair the hull, then boost the car. |
| Tap a carriage or its portrait | Walk there and work automatically. A selected healthy car operates faster. On the engine this shortens the recharge time. |
| Tap a foe or press Q | Fire a Lockshot. During the four-second reload you can still direct automatic fire. |
| Hold and sweep across enemies, or hold Q | Lock up to three targets in slow motion and release to fire. Q acquires targets automatically. |
| Tap a supply or press 1 / 2 | Take one of the two offers for this wave. |
| F or Flux Burst | Push back the swarm, deal damage and block attacks for 1.5 seconds. |
| Esc or P | Pause for settings, the guide, or save and exit. |

Station scrap pays for repairs, new cars and five ranks per car. Rank three splits into two specializations. The first three guardians each offer three different relics. Every cleared wave pays permanent cinders, with extra for a guardian. New locomotives open after waves three and six.

The saves client stores a single coherent train, route, draft and workshop. Reloading in combat restarts that wave from its departure manifest. A pause keeps the exact fight in memory. The arcade menu handles guest import, conflicts, account changes and reset. Signed-in account bests for score, waves, chain and fires survive a progress reset. Device audio preferences use only emberline:mix:v1. The standalone guest fallback uses emberline:offline-guest:v1 when the optional account module cannot load.

## Checks



Artwork and procedural music are original to Emberline. Barlow and DM Sans are distributed with their SIL Open Font Licenses under assets/.

## Junctions and engineer kits

Select an engineer in Workshop → Engineer training before departing. **E** spends 30 flux on the equipped kit. The Mechanic rebuilds the current car and seals leaks. The Firefighter douses the whole train. The Inventor deploys a repair drone with a turret. The Conductor brakes and overclocks the train. Each kit has three cinder upgrades. **R** spends 40 flux on the occupied carriage’s power. Pause to read both effects. The coloured buttons perform the same actions on touch screens.

A timer on a portrait marks a pressure leak. Send the engineer before it ruptures. Work clears fire, thaws a jam, seals leaks, then repairs. The hull percentage remains visible while the warning is active. A leak stops flux generation, while dodging and completing jobs earn flux.

Choose one of two tracks before waves 2, 4, 7 and 10. The choice lasts to the next junction. Hold the highlighted throttle for at least the last 0.8 seconds of the signal. Ice slows gear changes. A missed signal can damage the engine. Tap the glowing part on a guardian to break its secondary attack. Change speed to evade a marked dive, ice lock, chain strike or ram.

In Train or Pairs, drag a car to a slot or tap its starting and ending slots. The engine stays fixed. The coupler labels indicate active pairs. A disabled neighbour breaks the effect. Salvage refunds 60% of the original price plus 60% of paid ranks, rounded down. Crossing reports track route rewards, passengers, repairs, damage, destroyed modules, achievements and combinations.

Save format 2 accepts the original manifest through the same schema-1 slot. Migration preserves the original workshop, crossing, relics and bests. Existing runs default to Mechanic and upper tracks. New routes, discoveries, training and the wave report travel in the same snapshot. The game supplies the current pure validator to the existing Saves client. Deploy the matching Functions validator before the game.


## Making the shot count

The ring above the engineer shows the reload. Aim for up to 1.6 seconds. Tagging three enemies in one shot adds 30% damage. Dodging lightning charges the next shot against enemies with another 60% of base damage and two extra lightning jumps.

Move the engineer before firing to change the round. The engine pushes enemies back and Vulcan adds 35% damage. Cryo freezes, Arc chains and Missiles burn clusters. Aegis gains shield, Med bay repairs hull and Foundry recovers scrap on hits. Railgun deals double damage to brutes and guardians. A disabled or jammed car falls back to the engine round.

After three kills, watch for two supply offers when urgent warnings have cleared. In the opening wave, choose a Wingman for extra fire or bank 15 scrap toward your first purchase. Later offers include freeze pulses, 48 shield, a two-second reload and healing on kills. Supplies expire at the station. Only settled rewards carry over.

Rival trains pull alongside on waves 5, 8 and 11. Sweep across the three missile racks before the volley for 5 scrap per rack and 10 extra for a triple. Use Flux Burst just before impact to guard against surviving racks. Shooting the racks preserves a lightning charge.

## Choosing a loadout

| Car | Role in a fight |
| --- | --- |
| Vulcan | Rotary cannon fires a 6-damage round every 0.43 seconds at full speed. Mark a diver to focus fire. |
| Cryo tank | Chills a cluster for two seconds. Couple an Arc tower beside it for triple arc damage on chilled targets. |
| Arc tower | Lightning jumps to the nearest unstruck drone at each hop. Mark a drone to choose where the chain starts. |
| Aegis | Charges a shield that can prevent fire. Pair it with a Med bay to convert extra healing into shield. |
| Med bay | Repairs the lowest hull percentage first. Its Refit power repairs every car. |
| Missiles | A rocket tracks for 0.45 seconds and reacquires a nearby drone if another gun destroys its target. Choose a wider blast or burning damage at rank three. |
| Foundry | Produces scrap. Next to Missiles it buys double damage for one scrap per launch. |
| Railgun | Prioritizes the most hull remaining unless you mark a target. A 36-damage slug transfers unused damage to one more target. Its base reload takes 1.54 seconds. Place it beside the engine for a second slug against a surviving target. |

Weapon intervals above apply to rank one at full wave speed. The first five Standard waves slow automatic firing and enemy movement together. Aiming briefly slows the entire fight.

## Artwork and renderer

The high-resolution Canvas 2D renderer composites the [original illustrations](ARTWORK.md) with animated machinery, atmospheric lighting and combat effects. The camera in `dist/scene.js` maps drawing and touch selection together. Its backing canvas follows device pixel density up to 2.5× and 3.9 million pixels. `dist/art.js` caches scaled textures and masks the moving hardware. `dist/valley.js` draws the scenery, `dist/sprites.js` animates the train and actors, and `dist/effects.js` draws headlamps, smoke, impacts, fire, ice and energy effects. The rotary cannon and railgun share their target selection with the simulation. Weapon recoil, shell ejection, flight trails and explosions follow the shot events. The score and weapon sounds are synthesized in `dist/audio.js`. Time and wheel travel come from the simulation. Reduced motion stops decorative travel and impact shake.

Run `npm run test:rendering` in the game folder for all four guardian scenes, scene texture loading, high-density canvas sizing and six-car selection after portrait and landscape resizing. The test runs locally using Playwright with no account. Use `npm run test:browser` for real controls, menus, audio and saved wave transitions with the demo arcade. The artwork update retains the existing score, save and analytics contracts and generates no additional analytics events.

## Crossing balance

The first three Standard targets arrive one at a time, starting 3.25 seconds after departure. At 11.1 seconds, a single lightning mark gives you 4.8 seconds to switch to the highlighted throttle. If the strike lights a fire, tap the rear car. You have nearly four seconds before the next target arrives. Try Flux Burst on the final group.

Wave two introduces a ten-second leak, then a route signal, then lightning. Shrike takes over from lightning in wave three. The packs tighten in waves four and five. Enemy movement, automatic fire, scenery and music build toward full speed by wave six. Outside Lockshot aiming, steering, crew movement, repairs and ability timers run in real time. Express keeps its fast opening. The practice ride waits for your input at every step.

The station previews the next threat before you buy and shows automatic weapon intervals at the next wave’s pace. From wave four onward, watch the rings on bombers and siphons. A full ring means the enemy is ready to fire. Tap to focus your automatic weapons for 20% extra damage to that target. A fully shielded hit prevents ignition. Siphons drain 20 shield and add 1.5 seconds to Burst recharge, unless a guard blocks them. Dodge by moving clear to earn the 6 scrap, flux and Burst refund.

A stop restores 18 hull on every car, bringing each to at least 40% hull, or 60% after a guardian. Full repairs cost 18, 24, 30 or 36 scrap according to the next district. A first-wave clear pays 60 scrap plus drops. Subsequent clears pay 30 plus drops. Ordinary foes award 3 scrap each through wave three and 2 thereafter. A working Foundry adds 22–54 per stop. Active play, route choice and shunting create additional opportunities to earn scrap.

Wave formations and health in `dist/waves.js` depend on the timetable, route and difficulty. Adding cars never increases enemy health. After the opening waves, a clean sweep on a healthy train can bring the next pack forward and extend a chain. The score formula, saves, records and analytics events stay on the existing contracts. Wave clears, purchases, routes and active foreground time measure progression. Combat inputs and supply choices emit no new analytics events.

Run `npm run balance` here to simulate twelve seeds per build and input strategy. Use `N=24 STYLE=learner,regular BUILD=mixed,duet,frost DETAIL=1 npm run balance` for per-wave reports. Add `EXPRESS=1 TECH=1` to compare early Workshop investment on Express. Add `MANUAL=1` to include Lockshots and supply choices. Set `COAST_AFTER=6` to keep buying upgrades but stop operating the train after wave six. These scripts use the real combat and purchase rules with scripted reaction times and alternating specializations. Their results are comparisons between builds and versions. They do not estimate player win rates.
