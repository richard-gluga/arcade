# Parc Lumière

An original Paris theme park by Open Slop Arcade.

## Visual brief

The first ten seconds should feel like opening a lavishly illustrated souvenir map, choosing a ride and setting off across the plaza. See the château first, the six distinct attractions second and the little visitor and their gauges third. The map is the playfield. The castle plaza and the first mine train drop are the reference frames for landmark scale and for close track passing speed.

Use sunlit, candy-coloured miniature architecture with cool blue shadows, gold star details, garden greens, and dark indigo lettering on warm enamel signs. Light comes from the upper left. Pair a decorative park wordmark with round, bold wayfinding type. Avoid boxing the landscape into a grid. Animate wind, water, footfalls and bursts of sparkle. A moving visitor casts a contact shadow. A ride should feel different at the front of the train, with projecting rails, bank, pitch and passing scenery.

At 1280 × 960, float instruments along the top and group secondary actions in the bottom corners. Keep the middle clear for a roughly 55 px visitor, a several-hundred-pixel landmark and readable entrances. At 1920 × 1080 reveal more scenery on the sides. Narrow screens can follow the visitor across the map. Keep controls inside display safe areas.

Use a bespoke park painting, ride scenery, original small vector signs, an articulated visitor and gameplay geometry rendered in real time. Bake surface texture and tiny architectural ornament into the scenery. Target 60 fps in the browser with a single quality setting. Preserve silhouettes, gauges and control cues. Trim decorative particles first if needed. Review the plaza, the busiest train descent and the finale with the HUD. Physical handheld verification pending.

### Direction for the second visit

Keep the familiar illustrated overview. A closer walking camera follows the visitor between landmarks, with room for guests on the paths, the gleam of lost keepsakes and brief speech cues. Match the miniature style and gold enamel trim in the shop and souvenir case. Let the afternoon turn honey gold and then deep indigo, with lamps picking out the paths. Each attraction builds in three acts. Reserve the center for the next action, distinguish a successful streak from a miss and make the last act visibly change the scene. The first review frame is the plaza with the visitor, walking controls, day clock and condition gauges.

## A visit

Select a sign or a building for an express walk to a ride. Tap a path or choose **Explore on foot** to zoom in. Follow the paths, cross the bridge and look for guests with gold exclamation marks. Talk to Lucie, Marcel and Zoé, look for their missing treasures, then return for tickets and courage. Tap the clock to open the park journal, review today's challenge or visit Rémi’s souvenir shop. The shop sells four charms for tickets earned in play. Carry one at a time.

| Input | Park and menus | On a ride |
| --- | --- | --- |
| Keyboard | Arrows or WASD to walk and navigate, Space or Enter to interact, E for map, M for pass, J for journal, C for café | Left/right or A/D to lean or steer, Space, Enter or up for an action |
| Standard gamepad | D-pad or left stick to walk and navigate, lower face button to interact, left face button for map, upper for pass, left shoulder for journal, Select for café | D-pad or left stick, lower face button or right shoulder for an action |
| Mouse and touch | Tap a sign, guest or path. Swipe the overview or use the side arrows on narrow screens | Hold the arrows to move. Tap or hold the action button or playfield |

Escape, P, Start or the pause button opens the help menu or backs out of a dialog. Leave a ride early there. Losing focus pauses a ride. Sound unlocks on interaction. The public SDK’s local storage adapter records your pass, clock, conditions, quests, equipment, records and sound preference. Original passes keep all stars. If storage is disabled, progress lasts for the session.

### Park hours and rewards

Walking and conversations are free. A ride takes 90 minutes of park time, with the last boarding at 19:30. The café serves lemonade in an hour or a picnic in two hours. A quiet half hour helps with nerves. Tomorrow brings a new featured ride, different weather, full stamina and no dizziness. Today's challenges reset. Your collection, tickets and pass stay with you.

Stamina affects controls and jumping. Courage widens timing and aim windows. Dizziness adds drift. Take a break when short of stamina or at 80 dizziness. Earn 8, 11 or 13 hits out of 14 for one, two or three stars. A star earns one ticket and an eight-hit streak earns one more. Earn four extra tickets once a day by scoring at least two stars on the featured ride. A same-day sweep of all six stamps earns six extra tickets.

### Attractions

Each ride has three stages. The pace, pattern and landing times vary across visits.

- Lean into Canyon Express turns and hold Duck under striped beams.
- Guide Star Voyage through drifting rings as the meteor belt gives way to hyperdrive.
- Fire the Pirate Cove cannon once per chest when the sight turns green.
- Keep Tea Twirl in the green band to fill the meter before each round ends.
- Take one picture per ghost at Moonlit Manor. Skip the bats.
- On the Carousel, tap for a low star or hold to leap for a high one as the prompt turns green.

Six stamps across any number of visits unlock the château fireworks in the Ride Pass. Time ten launches to match the rings. Seven or more earn three tickets. Each successful launch adds a burst to the closing volley.

## Run and check

Run `python3 -m http.server 8000` at the repository root and open `http://localhost:8000/games/parc_lumiere/`. Run `node --test games/parc_lumiere/tests/*.test.mjs` for navigation, input simulation, recovery, rewards and save validation. See [artwork and audio](ARTWORK.md) for generation prompts, code-drawn animation and font licenses.

## Desktop review of 2.0.0

Chromium on Linux, fixed Canvas 2D quality. Reviewed the overview and close plaza with the HUD, boarding, ride and action controls at 1280 × 960, 1920 × 1080, 390 × 800 portrait and 720 × 326 short landscape. Checked the overview controls for overlap at 320 × 652, 844 × 356 and 1000 × 850 too. Tested keyboard, emulated touch and simulated standard gamepad. Played all six rides, a picnic, a full fireworks round, a shop visit and a reload in one automated browser run. Physical mobile, gamepad and RG477V testing pending.

A separate desktop requestAnimationFrame sample at 1280 × 960 started 450 ms into Canyon Express with left held. Chromium reported SwiftShader. Across 210 intervals in 4.933 s the average was 42.6 fps. Median 16.7 ms, p99 50 ms, worst 50.1 ms. 86 intervals exceeded 16.77 ms, 7 consecutive at most. This software preview missed the 60 fps target. No physical display pacing, thermal or handheld measurements were taken.
