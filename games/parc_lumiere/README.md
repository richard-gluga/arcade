# Parc Lumière

An original Paris theme park by Open Slop Arcade.

## Visual brief

The first ten seconds should feel like opening a lavishly illustrated souvenir map, choosing a ride and setting off across the plaza. See the château first, the six distinct attractions second and the little visitor and their gauges third. The map is the playfield. The castle plaza and the first mine train drop are the reference frames for landmark scale and for close track passing speed.

Use sunlit, candy-coloured miniature architecture with cool blue shadows, gold star details, garden greens, and dark indigo lettering on warm enamel signs. Light comes from the upper left. Pair a decorative park wordmark with round, bold wayfinding type. Avoid boxing the landscape into a grid. Animate wind, water, footfalls and bursts of sparkle. A moving visitor casts a contact shadow. A ride should feel different at the front of the train, with projecting rails, bank, pitch and passing scenery.

At 1280 × 960, float instruments along the top and group secondary actions in the bottom corners. Keep the middle clear for a roughly 55 px visitor, a several-hundred-pixel landmark and readable entrances. At 1920 × 1080 reveal more scenery on the sides. Narrow screens can follow the visitor across the map. Keep controls inside display safe areas.

Use a bespoke park painting, ride scenery, original small vector signs, an articulated visitor and gameplay geometry rendered in real time. Bake surface texture and tiny architectural ornament into the scenery. Target 60 fps in the browser with a single quality setting. Preserve silhouettes, gauges and control cues. Trim decorative particles first if needed. Review the plaza, the busiest train descent and the finale with the HUD. Physical handheld verification pending.

## A visit

Click any attraction or its name. On narrow screens swipe or use the side arrows to pan. Tap the château, Choose a ride or Ride Pass to see all six stops. Your visitor takes the garden paths to the entrance. Each attraction's boarding card explains the controls and shows the stamina cost and base dizziness. All six rides are open at the start.

| Input | Park and menus | On a ride |
| --- | --- | --- |
| Keyboard | Arrows or WASD to highlight, Enter or Space to choose, M for pass | Left/right or A/D to lean or steer, Space or Enter to spin, jump or take a photo |
| Standard gamepad | D-pad or left stick to highlight, lower face button to choose, upper button for pass | D-pad or left stick, lower face button or right shoulder for an action |
| Mouse and touch | Click or tap a sign or control | Hold the arrows to move, hold to spin, tap to photograph or jump |

Escape, P, Start or the pause button opens the help menu. You can leave a ride early there. The sound button mutes music and effects. On losing visibility the game suspends sound and pauses a ride. The public SDK's local storage adapter records each completed visit, best stars and sound preference. With storage disabled, progress lasts for the session.

Each 26-second ride has ten chances. Hold the indicated lean on Canyon Express, fly through rings on Star Voyage, steer towards chests on Pirate Cove, keep the Tea Twirl speed dial in its green zone, catch ghosts in the Moonlit Manor camera frame and jump for stars on the Carousel. Finish for a stamp, get five hits for two stars and eight for three. Replay rides in any order. Six stamps unlock the fireworks in the Ride Pass. An eighteen-star pass is a perfect visit.

Stamina affects response speed and jumping. Courage increases with rides and good play and improves timing or aiming tolerance. Dizziness tightens tolerance and adds drift. Use Take a Break for a picnic, lemonade or a quiet moment. The café is always free. Rest when short of stamina or at 80 dizziness. The game keeps the full pass through breaks.

## Run and check

Run `python3 -m http.server 8000` at the repository root and open `http://localhost:8000/games/parc_lumiere/`. Run `node --test games/parc_lumiere/tests/*.test.mjs` for route, input simulation, recovery, rewards and save validation checks. See [artwork and audio](ARTWORK.md) for generation prompts, code-drawn animation and font licenses.

## Desktop review of 1.0.0

Linux Chromium 153, Canvas 2D, fixed quality, 60 fps target. Reviewed the park, boarding, six ride views, controls, pause, pass, results and fireworks in 1280 × 960 and 1920 × 1080 desktop captures, plus 390 × 800 portrait and 720 × 326 short landscape phone previews. Reviewed the mine train crest with the normal HUD, steering prompt and score burst after revising the camera, and checked that the pass and rest buttons clear the attraction labels. Portrait follows the visitor horizontally. Keyboard, emulated touch and simulated standard gamepad tested. Physical controller, mobile and RG477V testing pending.

Headless Chromium on a software-rendered desktop reported SwiftShader for its graphics adapter. A separate requestAnimationFrame sample at 1280 × 960 started 450 ms into the first Canyon Express ride with left held. The initial scene averaged 22.1 fps. Culling distant and off-screen detail and tightening the bounds of passing scenery raised this to 36.5 fps across 210 intervals in 5.75 s. Median 33.3 ms, p99 and worst 50.1 ms. 122 intervals exceeded 16.77 ms (16.67 ms plus timestamp rounding tolerance), 15 consecutive at most. This preview missed the 60 fps goal. No physical display pacing, thermal or handheld performance measurements were taken.
