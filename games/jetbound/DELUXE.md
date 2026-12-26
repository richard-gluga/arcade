# Jetbound 3.1 · Two Flashes Home

[Play on Android](../../build/dist/jetbound-rg477v-release.apk) · [3.1 changes and validation](POLISH.md) · [See 3.0 in motion](../../build/dist/jetbound-preview/deluxe/Jetbound.mp4) · [Open the gallery](../../build/dist/jetbound-preview/deluxe/index.html) · [Current test log](../../build/dist/jetbound31-checks.txt)

![The island atlas](../../build/dist/jetbound-preview/polish/atlas.png)

## Pick a route

Select **Start journey** on the first file. Each world opens with a short introduction, builds to a longer second act with a pursuit and a guardian, then finishes with a specialist encounter. The map uses Left and Right for worlds and Up and Down for acts. Watch the little lights under an island after you take a bird home.

| World | Opening | Second act | Finale | What to watch |
| --- | --- | --- | --- | --- |
| Sunward Isles | Kite Cove | Breakwater | Sun Strait | Surf closes in behind the roll gates. Watch for Gale's dive. |
| Windbreak Orchard | Fruit Run | Mill Heart | Mill Race | A huge paddle wheel chases you. Use the striped lift. |
| Lantern Reef | Pearl Bay | Deep City | Bell Deep | The tide slows your fall. Roll away from the intake. |
| Cinder Line | Ash Spur | Runaway | Kiln Pass | Steam marks the train. Use the car to board Iron Ram. |
| Paper Moon | Fan Alley | Lantern Sky | Sky Fair | Cross the suspended lights. Cut the Silk Dragon's string. |
| Rainbell Wood | Dew Drop | Hollow Rain | Bell Root | Climb ahead of the roots. Tap Jump on the cap for a high note. |
| Hourglass Sea | Sail Flats | Buried Sun | Sand Dial | The road ripples. Watch the anchor and jump away. |
| Prism Reach | Blue Ice | Whiteout | Star Lens | Rolling builds speed on the escape. Read Parallax's charge. |
| Tempest Fleet | Mast Walk | Crosswind | Eye Wall | The wind carries you past short decks. Watch the mast. |
| The Dawn Engine | Halo Rise | Zenith | First Light | Descent slows in the halo. Use what the last nine islands taught you. |

**Find the wings.** There are three winged beacon fragments per main act. Search low, middle and high at different forks. They persist across Story replays. Break a drone early to free a little bird. Bring it to the next flag. The flag turns into a perch, the atlas lights up and the collection marks your delivery.

**Look for the ring near the end of Act 2 in Story.** Hold Up in the star gate. Follow the gold targets, then continue the run at the same position. Replay discovered flights from Play modes. Each course has its own required score. Steer directly on a spiral, hold Jump to climb in a glider, jump the crests in surf, follow the moving target in a rotating tunnel or turn Left and Right on the clock.

| Stars | Reward |
| --- | --- |
| 3 | **Comet Foundry** opens at Sky Dock. Moon Mine, Night Freight and Comet Fall lead to the Orrery at Star Forge. |
| 7 | **Moonwash Bay** opens at Sea Glass. Coral Key, Tide Vault and Ghost Fleet take you to Moon Jelly at Light House. |
| 10 | Finish First Light to see all the beacons answer. The credits in Extras also replay this ending on a completed file. |

![Moonwash Bay](../../build/dist/jetbound-preview/deluxe/reef.png)

## Learn a faster line

- **Spin dash** by holding Down at rest, pressing Jump up to six times and releasing Down. Ordinary jumps curl the courier into a ball.
- **Trick** uses the north button or right shoulder, C or Shift. Tap in a jump for a trick. Time another press within 128 ms of landing for a speed boost. For a drop dash hold Trick and Down in the air for more than 130 ms, then keep both held through landing. Release either to cancel. Full charge takes 340 ms.
- **Gold rails** carry you faster while you steer forward. Jump to leave. Tap Trick near a striped upright in midair to kick away. 
- **Chains** link tricks, well-timed landings, fragments and broken drones within 4.5 seconds. Move at least 320 units between scoring trick landings. Time the landing on a chain of three or more for extra speed.
- **Gale** joins after First Light. Hold Up to glide. While descending, press Down and Jump together to dive. An active Air Dash takes precedence. **Dot** joins after First Light and five stars. Jump again in the air. Dot has a smaller collision radius against drones. All couriers share the same basic ground speed.
- **Gear** is in Extras. Every five fragments unlock a jacket, every two successful contracts a pair of skates and every star a trail, up to three alternatives per category. Finishing First Light unlocks the night title. All gear is cosmetic.
- **Pursuits** show how long the chaser would take to catch you if you stopped. Look for the shrinking bar and the seconds under LEAD. The wall can fall completely out of view.
- **Guardians** in the second acts and hidden worlds telegraph an attack. Follow the arrows to dodge. Tap Trick once in the final gold part of the meter to counter. You can also let the attack pass, then strike the exposed target as directed. In the main finales, concentrate on each boss’s own mechanism throughout the fight.

## Choose how to play

| Mode | What carries over |
| --- | --- |
| Story | The current run, completed acts, grades, rescues, stars, fragments and unlocks belong to one of three local files. Choose Resume on the atlas for the suspended run. Starting another act requires a hold if it would replace progress. |
| Arcade | Pick any standard act without advancing the story. Bonus routes follow the file's unlocks. |
| Time Attack | Beat your best to leave a local ghost. The recording samples position and angle 20 times per second. Times and ghosts are separate for each courier. Records from 3.0 remain on file. Version 3.1 starts fresh records for revised timing, including Boss Rush. |
| Practice | Select Practice flag in Pause and choose a start with Left or Right. Practice earns no records. |
| Hard | More hazards, faster pursuit and shorter boss warnings. The collection records each Hard clear. |
| Challenge | Read the selected act's objective on the atlas. Only successful contracts set records. Chain contracts use your highest chain anywhere in the run. |
| Boss Rush | Twelve encounters in sequence, including the two bonus guardians. Your best combined time stays with the file. |
| Star gates | Replay any discovered flight, including ones you previously missed. |

**Options** has separate volume controls, vibration, shake, reduced flashes, high contrast, larger HUD text, Assist, light scenery, frame statistics and remapping. Assist protects against hits in Story, Arcade and Practice. Falls and pursuits still require a retry. Assist keeps clears and unlocks, and disables medals and time records for the whole run. Continuing a suspension also disables time records. The game keeps a backup of each file, verifies new data before replacing a save, and leaves the original routes profile alone. Backspace, Q, Select and L1 cancel a remap. System Back and leaving the app also cancel a pending binding. 

## Developer checks

Run from the arcade root. Tests use isolated profiles. For a clean migration test, set LEGACY to the absolute path of an old routes save. A regression run can focus on specific acts with IDS=1,21,2 and on one route with LANE=0 or LANE=2.

```bash
cd games/jetbound
./run.sh --headless --script tests/polish.gd
./run.sh --headless --script tests/contracts.gd
./run.sh --headless --script tests/check_console.gd
./run.sh --headless --script tests/moves.gd
./run.sh --headless --script tests/voyage.gd
./run.sh --headless --script tests/deluxe.gd
HERO=1 LANE=2 ./run.sh --headless --script tests/deluxe.gd
HERO=2 LANE=2 ./run.sh --headless --script tests/deluxe.gd
HARD=1 LANE=0 ./run.sh --headless --script tests/deluxe.gd
HARD=1 LANE=2 ./run.sh --headless --script tests/deluxe.gd
./run.sh --headless --script tests/flags.gd
./run.sh --headless --script tests/beacons.gd
OUT=/tmp/jetbound-polish ./run.sh --resolution 1280x960 --script tests/presentation.gd
LIGHT=1 QUICK=1 OUT=/tmp/jetbound-wide ./run.sh --resolution 1920x1080 --script tests/presentation.gd
OUT=/tmp/jetbound-menus ./run.sh --resolution 1280x960 --script tests/showroom.gd
IDS=1,10,21,31,36 OUT=/tmp/jetbound-scenes ./run.sh --resolution 1920x1080 --script tests/album.gd
./run.sh --resolution 1280x960 --script tests/desktop.gd
```

## Archived review of 3.0 on 25 December 2026

See [the 3.1 review](POLISH.md) for current routes, results and limitations.

**Automated balance.** Two Pip input routes, one route per alternate courier and one Hard route finished all 40 acts, for 200 clears. The faster Pip route takes about 72 minutes 48 seconds across the 30 Story acts and another 25 minutes 35 seconds across the ten bonus acts. These are simulated, uninterrupted race times. A continuous Story test opens all 18 transition scenes, skips them, checks mid-act and results saves, and reaches the credits. Human completion times and difficulty remain unmeasured.

**Failure cases.** Early replays caught a forced launch during a crouch cue, a difficult fragment on the Fruit Run exit and a courier-dependent missed landing. The new checkpoint test found six flags too close to a drone. After moving the patrols, all 350 starts on the 20 added acts reached the next flag or finish from rest. Two fixed jump rhythms failed on each new course. The fragment tests use complete routes and isolated fork approaches. All 90 fragments and ten entrances were reachable. All ten flights reached their score targets with automated steering.

**Visual checks.** Godot 4.8 Forward Mobile drew 2D at native window size using desktop Vulkan on Mesa llvmpipe. Reviewed HUD gameplay, chase and boss samples across the twelve worlds at 1280 × 960 with full scenery. The 1920 × 1080 checks include Kite Cove, Breakwater, Runaway, Sky Fair and both bonus worlds. Checked the menus, atlas, pause, large HUD, high contrast, ghost and light scenery at both sizes. The showroom uses staged unlocks and an example ghost. The 38.4-second preview uses a fixed 60 FPS capture and the Sound-generated title selection. It predates the final dragon texture and checkpoint adjustments.

**Performance.** A separate normal-clock desktop run sampled both scenery settings through the first loop, the mill chase, the dragon, both bonus loops and Moon Jelly. Software rendering was very slow. Full scenery median update intervals ranged from about 169 to 481 ms in those short samples. The game aims for 60 FPS with a fixed 120 Hz simulation. Light scenery removes background drift, weather and near-plane decoration while keeping interactive elements. Turn on Frame stats and pause to see up to 600 recent update intervals. They measure time between engine frames. The [handheld procedure](../../dev_notes/RG477V_PERFORMANCE.md) covers presentation pacing, heat, physical controls and audio. No RG477V was connected. The clips were checked for loading, duration and playback state. Listening and device latency checks remain open.
