# Zest Racers

A cartoon kart racer for one or two local players, built in Godot 4.8. Pick your driver, kart and colors in the garage. On RG477V, press **Select** for controls, **X** for World Tour, **Start** to race or **L1** to set up split-screen.

[Meet the 3.0.5 racers](../../build/dist/zest-racers-preview/roster/lineup.jpg) · [Chase camera](../../build/dist/zest-racers-preview/roster/rear.jpg) · [Watch the lineup race](store/trailer.mp4) · [Android test APK](../../build/dist/zest_racers-3.0.5-rg477v.apk)

[Watch the 3.0.4 drive](../../build/dist/zest-racers-preview/graphics/drive.mp4) · [Lighthouse bend](../../build/dist/zest-racers-preview/graphics/1280-full-0.jpg) · [Charged drift in traffic](../../build/dist/zest-racers-preview/graphics/1280-full-busy.jpg) · [Android test APK](../../build/dist/zest_racers-3.0.4-rg477v.apk)

[3.0.3 RG477V controls](../../build/dist/zest-racers-preview/controls/help.jpg) · [Pickup and firing prompts](../../build/dist/zest-racers-preview/controls/pick.jpg) · [Split-screen rear shot](../../build/dist/zest-racers-preview/controls/twoshots.jpg) · [Android test APK](../../build/dist/zest_racers-3.0.3-rg477v.apk)

[3.0.1 balance tests and results](../../build/dist/zest-racers-preview/balance/README.md) · [Watch the 3.0.0 World Tour finale](../../build/dist/zest-racers-preview/tour/finale.mp4) · [Tour board](../../build/dist/zest-racers-preview/tour/1280-full-intro.jpg) · [3.0 playtest report](../../build/dist/zest-racers-preview/tour/README.md) · [Android APK](../../build/dist/zest_racers-rg477v-release.apk)

Earlier previews

[Watch all ten shortcuts](../../build/dist/zest-racers-preview/tracks/tour.mp4) · [Track gallery](../../build/dist/zest-racers-preview/tracks/shortcuts.jpg) · [Festival trailer](../../build/dist/zest-racers-preview/festival/festival.mp4) · [Garage](../../build/dist/zest-racers-preview/festival/1280-full-garage.png) · [Split-screen](../../build/dist/zest-racers-preview/festival/1280-full-duoplay.png) · [Battle](../../build/dist/zest-racers-preview/festival/1280-full-battle0.png) · [Android APK](../../build/dist/zest_racers-rg477v-release.apk)

## Play

From the arcade root, run `./games/zest_racers/run.sh` on Linux. This opens OpenGL Compatibility in Debug quality with vsync disabled and a 60 FPS cap. For the Android visual settings on desktop use `./games/zest_racers/run.sh --full`. Set `PLAYTEST_VULKAN=1` for a light Vulkan preview. Explicit `-- --quality=full` or `-- --quality=ultra` enables full detail on the selected renderer. Interactive overrides stay out of your profile. Pause to change quality, toggle music or set effects to Off, Soft or Full.

Open **Controls** with **Select** in the garage or **H** on a keyboard. During a race, pause and choose **Controls**. If the face letters differ from your controller, press left or right on the D-pad with **Race!** highlighted or inside **Controls**. This saves the lettering and keeps every action in the same position. The handheld starts with RG477V labels, including on older saves. The Xbox column shows desktop controller labels. Choosing Xbox lettering on the handheld changes just the four face buttons.

| Action | Keyboard | RG477V | Xbox |
| --- | --- | --- | --- |
| Choose row / change option | Arrows or WASD | D-pad or left stick | D-pad or left stick |
| Confirm / back | Enter or Z / Esc | B / A | A / B |
| Controls in the garage | H | Select | View |
| Cycle setup and style pages | Tab | R1 | RB |
| Toggle local split-screen | F | L1 | LB |
| World Tour from the garage | T | X | Y |
| Change direction on the setup page | G | Y | X |
| Launch from any garage row | P | Start | Menu |
| Steer | A and D or left and right | D-pad or left stick | D-pad or left stick |
| Accelerate | W, up or Z | R2, B or D-pad up | RT, A or D-pad up |
| Brake | S or down | L2, A or D-pad down | LT, B or D-pad down |
| Hold to drift or tap to flip in the air | Space or Shift | R1 | RB |
| Tap to use an item | X or C | L1 or Y | LB or X |
| Shoot backward on a circuit | Hold S and tap X | Hold L2 and tap L1 | Hold LT and tap LB |
| Driver skill | E | X | Y |
| Taunt | Q | R3 | RS |
| Pause or resume | Esc or P | Start or Select | Menu or View |

In split-screen P1 has the upper view and uses **WASD**, **Space**, **X**, **E** and **Q**. P2 uses the **arrow keys**, **Shift**, **/** for items, **.** for skills and **,** for taunts. A single pad drives P1 on the handheld and P2 on desktop. With two controllers the first drives P1 and the second drives P2. Either player can pause. Use the garage's P2 style page to pick a second driver and kart. Time trial and Daily dash are solo events.

### Getting faster

Choose **Breezy** to learn the corners and practice item shots. On **Sport**, drift through long bends and save a shield for the last lap. On **Wild**, a timed start and a good shortcut line can decide a podium. Tour events set their own difficulty. Early events at a new level give you extra room to learn the faster pace.

- Start holding gas when **1** appears. After the start line, tuck in 2.5 to 15 m behind a rival to draft while both karts are going at least 62 km/h. Skim past hazards or other karts and cross orange boost pads to keep a chain going. Add another boost within 3.35 seconds to build up to ×9. Hitting a wall or taking a hit breaks the chain.
- Use a small stick movement for a gentle correction. Let go to centre the wheels quickly, or steer straight through centre to change direction. The D-pad gives full steering input.
- Hold drift while turning. The two tire trails match the colors on the charge gauge. Countersteer to keep your line. Release at blue, orange or violet sparks for progressively longer boosts. A blue release starts a 2.65-second cooldown on the next blue boost. Keep charging to orange or violet to bypass it. Scraping either rail costs speed, breaks the chain and cancels drift charge. Blue ramps launch your kart. Tap drift again while airborne, leave at least 0.57 seconds to rotate and land straight on the road.
- Watch the incoming warning before a fast projectile catches up. One dodge can save both a chain and a place. Brake and fire together to send Sting Bee, Ice Trio, Chicken Cannon, Pocket Tornado or Fruit Frenzy backward. This works on circuits, including the Tour's attack challenges.

### World Tour

Choose a driver and kart in the garage, then open the [event board](../../build/dist/zest-racers-preview/tour/1280-full-choices.jpg). Left and right change chapter. Up and down choose an event. Press Enter or the bottom face button to launch. Your other garage settings stay intact. The board uses your solo driver even if a two-player cup or Daily dash is selected.

Each chapter has ten events. A bronze medal or better in six different events opens the next chapter. In the last chapter, earn six medals to open the Zest Grand Prix. Place in the top three at Neon Harbor in reverse on Wild difficulty to complete the Tour. Look for the Sky Train gate on the left and chase the moving star for nitro. Replays retain the best medal. The board shows bronze, silver and gold targets before you start. The left side of the HUD tracks the goal while you drive.

| Chapter | Highlight | Paint reward |
| --- | --- | --- |
| First Splash | Learn to chain boosts and take the Pearl Tube star | Tangerine |
| Fairground Fever | Use double-speed skill recharge and survive a duck slalom | Kiwi |
| Into the Wild | Drive Lava Loops in reverse against the clock | Snowcap |
| After Hours | Race with shared portals and chase the Ice Cavern star | Plum |
| Storm Chasers | Turn the pack around with rear shots and tackle a Wild arena | Midnight |
| Grand Finale | Challenge a rival on the reverse harbor circuit | Dragonfruit |

Clearing all 60 events adds Champagne. Earning all 60 gold medals unlocks Crown gold. These rewards are shared by both players. The first five chapter rewards unlock on the sixth distinct medal in the chapter. Dragonfruit unlocks on the final podium.

**Reading a challenge** — Drift boosts count successful releases. Total boosts also include starts, tricks, drafting, shortcuts, near misses and pads. Best chain is the highest multiplier reached in a single chain. A shortcut star counts once per lap. In **Dodge the Ducks**, **Stardust** and **No Loose Ends**, every rail scrape adds three seconds to the finish time. The left panel shows the penalty and your running adjusted time against the best medal still in reach. The regular clock shows the raw time. A quick main-road run can beat a risky shortcut. Finish the three laps to bank a circuit challenge. In Battle the target counts hits, and in Elimination it counts your final place. Tour time trials and garage trials share the same record and ghost for a given direction.

### Events

| Event | Goal |
| --- | --- |
| Single race | Three laps against a field of six. Select any of ten circuits and Breezy, Sport or Wild rivals. |
| Island Cup | Race Clementine Cay, Melon Mesa and Berry Bay. Drive through the waterfall on the right for a long boost. Watch for waves, dolphins, rolling melons, a collapsing left bridge lane, dust devils, jelly roads, spinning rides and moving platforms. |
| Sky Cup | Run the puffer tunnels of Reef Express, time the vents on Lava Loops, dodge giant ducks in Toy Town and glide through the low-gravity hoops on Star Circuit. |
| Wild Cup | Climb the snowy switchbacks of Aurora Run, weave through sunflowers in Honey Hollow and dodge traffic on the Neon Harbor waterfront. |
| Time trial | Set a three-lap best without opponents or pickups. The cyan ghost replays your fastest recorded trial on that course. A positive distance means you're ahead. |
| Elimination | Last place drops out after 16 seconds and every 12 seconds after that. Survive five cuts to win. |
| Battle | Drive freely around Citrus Bowl or Candy Court. Hit rivals for points. Reach nine hits or lead at 75 seconds. A tie for first triggers sudden death until one racer leads. Kart speed, launch and steering matter here. Hold drift to turn tighter. Arena fruit returns after four seconds. CPU drivers take longer to shoot on Breezy. After a hit, you have 2.65 seconds of protection. |
| Daily dash | The UTC date sets the course, driver, kart and random sequence. Finish in the top three on Sport for three extra stars once per day. |

All three cups score 10, 7, 5, 3, 2 and 1 points by finish order. The latest race breaks ties. Hunters follow the nearest target ahead, Guards dodge incoming items and Stunt drivers aim for pads and ramps. A pink ring marks the next round’s rival, the last CPU to hit P1 or the leading CPU. Rivals aim for the shortcut and pursue nearby racers.

On circuits, the kart, driver, event and difficulty set each CPU’s cruising speed. It stays within the kart’s limits regardless of your lead, the lap or the rival marker. Everyone can draft, use pickups, take the short road and chain boosts. The HUD compares distance across all laps, including equivalent progress on a shortcut. Finish order uses the time each kart crosses the line.

### Circuit guide

Choose **Single race** and highlight **Track** for the [garage map](../../build/dist/zest-racers-preview/tracks/1280-full-map.jpg), length, entry side and reward. Choose **Wild Cup** to play the three newest courses in order. All ten circuits also support time trial, elimination and the daily draw.

Press **G** or **Y** on RG477V on the main setup page to reverse all ten circuits in single races, time trials and Elimination. An **R** marks reverse layouts. Each shortcut starts at its old exit on the opposite side. The table shows the forward direction. Cups and daily events use the forward layout.

Follow the mint arrows and drive through the named gate on the ground. The narrow road cuts across a bend and gives an entry boost. Aim for the moving gold star to earn that track's bonus once per lap. Miss the gate and you stay on the wider road with its pickups and hazards. Rivals can take either path. The map, projectiles and ghost replays follow your choice.

| Circuit | Main road | Shortcut | Entry | Distance saved | Star reward |
| --- | --- | --- | --- | --- | --- |
| [Clementine Cay](../../build/dist/zest-racers-preview/tracks/1280-full-0-road.jpg) | Catch the waterfall on the right for a long boost | [Surf Pier](../../build/dist/zest-racers-preview/tracks/1280-full-0-branch.jpg) | [Left](../../build/dist/zest-racers-preview/tracks/1280-full-0-gate.jpg) | 30.5 m | Jump over the pier exit |
| [Melon Mesa](../../build/dist/zest-racers-preview/tracks/1280-full-1-road.jpg) | Cross the raised left bridge for turbo or stay right | [Mine Run](../../build/dist/zest-racers-preview/tracks/1280-full-1-branch.jpg) | [Right](../../build/dist/zest-racers-preview/tracks/1280-full-1-gate.jpg) | 28.8 m | Grow your kart |
| [Berry Bay](../../build/dist/zest-racers-preview/tracks/1280-full-2-road.jpg) | Land a jelly flip for a longer boost | [Ribbon Rail](../../build/dist/zest-racers-preview/tracks/1280-full-2-branch.jpg) | [Right](../../build/dist/zest-racers-preview/tracks/1280-full-2-gate.jpg) | 32.1 m | Bounce on jelly wheels |
| [Reef Express](../../build/dist/zest-racers-preview/tracks/1280-full-3-road.jpg) | Slip under a high puffer for a shield | [Pearl Tube](../../build/dist/zest-racers-preview/tracks/1280-full-3-branch.jpg) | [Left](../../build/dist/zest-racers-preview/tracks/1280-full-3-gate.jpg) | 32.9 m | Block one hit |
| [Lava Loops](../../build/dist/zest-racers-preview/tracks/1280-full-4-road.jpg) | Cross a cooling vent for a fire trail | [Forge Pass](../../build/dist/zest-racers-preview/tracks/1280-full-4-branch.jpg) | [Right](../../build/dist/zest-racers-preview/tracks/1280-full-4-gate.jpg) | 26.5 m | Leave fire behind you |
| [Toy Town](../../build/dist/zest-racers-preview/tracks/1280-full-5-road.jpg) | Pass close to a spinning toy to refill your skill | [Wind-up Way](../../build/dist/zest-racers-preview/tracks/1280-full-5-branch.jpg) | [Left](../../build/dist/zest-racers-preview/tracks/1280-full-5-gate.jpg) | 26.7 m | Recharge your driver skill |
| [Star Circuit](../../build/dist/zest-racers-preview/tracks/1280-full-6-road.jpg) | Low-gravity launch hoops over a planet field | [Comet Tail](../../build/dist/zest-racers-preview/tracks/1280-full-6-branch.jpg) | [Right](../../build/dist/zest-racers-preview/tracks/1280-full-6-gate.jpg) | 32.7 m | Vanish from rival targeting |
| [Aurora Run](../../build/dist/zest-racers-preview/tracks/1280-full-7-road.jpg) | Charge a drift across ice for turbo | [Ice Cavern](../../build/dist/zest-racers-preview/tracks/1280-full-7-branch.jpg) | [Right](../../build/dist/zest-racers-preview/tracks/1280-full-7-gate.jpg) | 31.2 m | Leave an ice trail |
| [Honey Hollow](../../build/dist/zest-racers-preview/tracks/1280-full-8-road.jpg) | Skim past a bee to attract fruit | [Hive Hop](../../build/dist/zest-racers-preview/tracks/1280-full-8-branch.jpg) | [Left](../../build/dist/zest-racers-preview/tracks/1280-full-8-gate.jpg) | 37.0 m | Pull fruit from a distance |
| [Neon Harbor](../../build/dist/zest-racers-preview/tracks/1280-full-9-road.jpg) | Catch a moving pad to phase through taxis | [Sky Train](../../build/dist/zest-racers-preview/tracks/1280-full-9-branch.jpg) | [Right](../../build/dist/zest-racers-preview/tracks/1280-full-9-gate.jpg) | 38.8 m | Get a long nitro boost |

Distances compare each shortcut centerline with the corresponding stretch of the main road. Your time gain depends on the line you drive, the boost and traffic.

### Drivers and unlocks

Leave a selection on screen for a couple of seconds and the garage turntable spins to show the back. Mix any unlocked driver and kart. In a new six-kart race, each rival picks a different driver, body and paint, leaving both local players free to match. Resuming a saved race keeps its original grid.

| Driver | How to spot them in the pack |
| --- | --- |
| Pip | A fox with flying goggles, black ear tips and a wagging white-tipped tail |
| Bunji | A rabbit with a floppy ear and a carrot tucked into the headphone band |
| Dew | A spotted frog with a little flower bobbing on a lily pad |
| Bao | A panda with fluttering red headband ribbons and a stick of bamboo |
| Miso | A cat magician with a tilted top hat and a curling striped tail |
| Skipper | A penguin captain with an anchor on the cap and gold stripes on the flippers |
| Sunny | A sun with blue shades, rotating rays and a spiral on the back |
| Kip | A mouse with stars on the ears and a spinning propeller cap |

Skills recharge in 12 seconds. Taking a hit restores two seconds of charge. Use Pip's **Quick dodge** to sidestep, tap Bunji's **Double hop** twice to jump again, or let Dew's **Tongue pull** reel you toward a rival. Bao slams the ground on landing. Miso’s **Vanish** lets you pass through traffic and evade attacks. You look translucent on circuits and disappear from opponents’ views in Battle. Skipper leaves a trail of ice. Sunny slows the pack with **Sun blast** and Kip powers through traffic with **Rocket roll**.

A completed event earns a star, with another for a podium or a new trial record. In Elimination, drive at least 110 m under throttle. In Battle, drive 65 m under throttle or land a hit. Either local player can qualify the pair. The quicker human sets the shared course record. Each cup saves the highest trophy for each difficulty. Bronze, silver and gold earn one, two and three bonus stars. In split-screen, the better human result counts toward shared rewards.

| Stars | Unlock | Stars | Unlock |
| --- | --- | --- | --- |
| 2 | Gold tread | 12 | Neon tread |
| 4 | Sea foam exhaust | 14 | Rainbow exhaust |
| 6 | Sunny | 16 | Kip |
| 8 | Royal costume | 18 | Ice crown costume |
| 10 | Firefly | 20 | Moon Bug |

Paint, wheels, exhaust and costumes are cosmetic. Body choice changes handling. Look for the Comet’s striped wing, the Dune Bug’s spare tire, the Reef Jet’s shark fins, the Petal Pop’s daisy lights, the Firefly’s glowing tail and the Moon Bug’s twin engines.

| Kart | Strength | Top speed before boosts |
| --- | --- | --- |
| Comet | Balanced cornering and acceleration | 126 km/h |
| Dune Bug | Quick launch and grip on the shoulder | 122 km/h |
| Reef Jet | Fastest straight-line speed, wider turns | 134 km/h |
| Petal Pop | Tightest steering, quick exits | 123 km/h |
| Firefly | Quick steering at speed | 130 km/h |
| Moon Bug | Fast starts and steady shoulder grip | 125 km/h |

### Pickups

Drive through a floating orange with an empty slot. A chime and a mint **Picked up** flash confirm collection. The upper right shows the item, its effect and the button to tap. **Slot full** means you kept your current item. On circuits you need to be on the ground and on the main road unless Magnet Mayhem pulls in an orange while airborne.

Tap **L1** on RG477V to fire or use the item. Hold **L2** and tap **L1** for a backward shot when the slot shows that combination. The slot confirms **Fired**, **Fired back** or **Used**. Release and tap again for the next orange. A spin blocks use until you recover, except for Rocket Rewind. The separate mint skill meter recharges automatically.

Circuit oranges return after 1.55 seconds. In Battle you start armed, oranges return after four seconds and the brake button has no effect on aim. Racers have the same odds for each item in every position. Some Tour events limit the selection for everyone.

| Item | Effect |
| --- | --- |
| Soda Rush | Burst forward for 2.45 seconds. Chain boosts to go faster. |
| Pearl Guard | Block one attack in the next nine seconds. |
| Sting Bee | Send a flying bee after the closest kart ahead. |
| Jam Jar | Leave a sticky spin trap on your racing line. |
| Bass Boom | Knock nearby rivals into a spin and surge out of the pack. |
| Spring Pop | Vault over attacks and slam the road on landing. |
| Slip Siphon | Drain a rival's speed for a boost. A smaller boost works in open road. |
| Ice Trio | Fan three ricocheting ice shards across the road to reduce steering grip. |
| Big Bite | Grow for five seconds, shrug off attacks and ram opponents. |
| Hot Trail | Boost and scatter a chain of hot coals behind you. |
| Chicken Cannon | Launch five chickens in a spreading flock. |
| Pocket Tornado | Send a steering whirlwind into the pack. |
| Jelly Wheels | Bounce repeatedly over traps and traffic. |
| Magnet Mayhem | Pull an available pickup from up to 46 m away, even in the air. |
| Clone Parade | Send two decoys alongside you to divert homing attacks and absorb a hit. |
| Time Bubble | Slow nearby drivers for 2.75 seconds. |
| Rocket Rewind | Clear a crash and boost away while keeping your place on the road. |
| Disco Disaster | Make nearby drivers dance and swerve. |
| Portal Punch | Open a temporary boost gate. Every kart can use it once. |
| Fruit Frenzy | Roll a giant melon through multiple rivals. |

Settings, Tour medals, stars, trophies, ghosts, course records and a suspended race live in `user://zest-v1.bin`. The game flushes a temporary file and atomically renames it every eight seconds during play, on pause and on lifecycle events. Resume starts paused. Closing on a Cup result keeps your points and queues the next course and rival. Returning to the garage ends the run.

Time-trial ghosts sample position, heading and height at 20 Hz and interpolate between samples. The recording limit is 30 minutes per run. Existing best times remain available after upgrading. The first new trial supplies a ghost for older records that have no replay.

## Art direction

Read the grid by silhouette first. Give each driver a face and head shape, a bold detail visible from behind and a gesture that carries through a drift. Match the front of each car to its tail so you can recognize it in the garage, at the starting line and while overtaking. Test the new shapes with identical paint on a bright coast and at night. Keep the steering line open above the helmet and keep the exhaust clear. Use one moving accessory per driver and batch fixed trim into the body for the 60 FPS target. Preserve the silhouettes on both graphics settings.

Keep the citrus toy look. Use a sunlit edge and cool shaded side on the driver, a glossy shell, dark rubber and a soft oval under the kart. Frame the first bend with curved road markings, warmer kerbs and hazy headlands. Keep the road quieter along the racing line. Fine asphalt grain should disappear with distance. The lighthouse, a charged drift through traffic and the Neon Harbor skyline are the reference views for both graphics settings.

Give the palm leaves a folded spine and the clouds a cool underside. Repeat the citrus wedges on the pickups and the center of the arena. Use a bright edge on the shield and keep the middle clear. Fade passing karts and their effects independently in each camera. Align the chase view with the upcoming turn, then ease it through the entrance and exit of a shortcut. Let the shadow soften on takeoff and darken as the wheels reach the road.

On circuits, show Vanish as a translucent violet kart and keep its marker on the map. A pass should be visible all the way through, even while targeting and collisions are disabled. Keep the existing purple hoop, speed lines and exhaust cues for shared portal boosts.

World Tour uses illustrated race cards rendered directly from each circuit and arena. The two-column board pairs a chapter list with a postcard, event rules and three explicit medal thresholds. The finish celebration frames the actual driver with gold leaves and drifting confetti. Race objectives sit under the lap and chain displays. The mint turnoff banner and hazard warning occupy distinct lines in both views. Keep HUD text on the central 4:3 canvas at wider aspect ratios.

Support towers sit on the widest part of each shortcut. The two cameras mask only the relevant sections of deck at the intersections. A screen-door shader fades very close rivals in each camera. Wheels rotate by distance driven, including in Battle. Skids and landings use a small batch of tire puffs per player and a short compression of the body and driver.

The first ten seconds should feel like a spring-loaded toy bursting out onto a seaside road. Read the animal ears and rear tires first, the bend and traffic second, and the floating fruit and HUD third. Use the game's own grid, first lighthouse bend and drift exit frames as references for scale, turn sight line and speed feedback.

Rounded painted shells, oversized tire treads, scarves, bright citrus slices, rhythmic stripes and double chevrons repeat across the festival. Warm sun from high left, cool filled shadows, dark plum rubber against quiet blue asphalt. Use heavy sloped lettering, cream keylines and lemon accents. Avoid fine surface noise. Sculpt each driver, vehicle and landmark, batch scenery, and build the face details in real geometry for the garage view. Lean, steering, tire spin and hop poses sell the handling.

A navy item panel in the upper right keeps each kart’s pickup separate from the rechargeable mint driver skill. An orange slice marks an empty slot, a mint ring confirms collection and a lemon strip shows the action to take. The same shapes and colors carry over to split-screen and the controls guide. Item confirmations stay in the slot so a drift or lap banner can appear at the same time. Fade large melons and tornadoes near each camera. Hide spent gates, rear shots and passed oranges from that view while keeping them visible to drivers still approaching.

At 1280 × 960, protect the center from horizon to bumper. Place position and lap upper left, item upper right, course map and speed in opposite bottom corners. Keep 28 px of clearance. The player should span about a fifth of the width and distant traffic should still read as bright moving silhouettes at 25 px. Widescreen adds scenery beside the same instruments. Preserve silhouettes, contact shadows, pickups and drifting cues in every quality mode. Simplify MSAA, dynamic shadows and secondary effects first.

Clementine Cay uses palms, striped lighthouses and a turquoise sea. Melon Mesa switches to ochre slopes, cactus arms, giant watermelons and a warmer key light. Berry Bay uses pink trees, purple pavement and a Ferris wheel skyline. The start line, turn signs, fruit, shadows and gauge colors stay consistent across all three.

Reef Express uses luminous ribbed arches and coral fish. Lava Loops frames red-orange vents with dark asphalt. Toy Town gets blocky scenery and yellow ducks. Star Circuit uses cyan hoops over violet roads. The two arenas use a circular citrus rim and a squared candy court with offset cover. Raised markers and yellow arrows identify the collapsing lane. Crossing a gate hides it from the camera behind that player. Split-screen assigns each player a horizontal viewport with an independent chase camera, item, skill cooldown, attack warning and place. Battle adds a heading-relative radar in each half. The standard HUD keeps the center free for flips and the three-color drift gauge. The three timed rail challenges use a compact navy panel beneath the chain meter. A mint label shows penalty seconds. The adjusted clock shows tenths and the medal color changes as each target expires. Animated faces, dazed eyes, two decoys, translucent ghosts and a dancing results kart all use the in-game 3D models.

Each shortcut has a mint gate and matching map line. A navy disc with a gold star moves across the narrower road. The gate announces the side and the HUD switches to the bonus name inside. Timber planks, mine beams, festival ribbons, pearl ribs, glowing forge stacks, toy arches and five-pointed stars identify the first seven paths. The new circuits use snow-striped pines and ice arches under an aurora, giant sunflowers and a honeycomb tunnel, then violet towers and a suspended neon railway. Keep high-contrast decoration at the rails to leave the driving line clear.

All vehicles, animals, props, track meshes, icons and instruments are original geometry or vector drawings. `scripts/drivers.gd` and `scripts/bodywork.gd` build the models with `mesh_kit.gd`. The kart assembles them and animates each driver's accessory in `scripts/kart.gd`. The scenery lives in `island.gd`, `festival.gd` and `overpass.gd`. Track surfaces use 48 m sectors. Roadside plants use MultiMesh per sector and distant single-camera circuit rivals use simplified wheels beyond 28 m. The chase camera follows an arc-length spline. The simulation integrates steering, heading, lateral slip and forward speed at 120 Hz. The road frame keeps karts pointed down the circuit.

Noto Sans Display Bold and Black Italic come from the arcade font collection under the [SIL Open Font License](art/OFL.txt). All ten circuit themes were generated as original music with Sound. The sunny surf theme in `art/sunshine.ogg` also plays in the garage. Nine additional looping Vorbis tracks in `art/audio/` cover the canyon, fairground, reef, volcano, toy, space, snow, garden and night courses. Citrus Bowl uses the volcano score and Candy Court the harbor score. A slight pitch lift signals the final lap. Six Sound effects in the same directory provide impact, shield, hit, drift, boost and crowd cues. Godot also synthesizes dashboard cues and two independent engine loops. Each player's speed, kart, drift and airtime shape their engine voice.

## Verification

Run the simulation and isolated save tests from the arcade root. Set an absolute capture directory to add matched full and debug reviews.

```bash
./games/zest_racers/tests/check.sh
CAPTURE_DIR=/tmp/zest-panel ./games/zest_racers/tests/check.sh --resolution 1280x960
CAPTURE_DIR=/tmp/zest-wide ./games/zest_racers/tests/check.sh --resolution 1920x1080
./build/build_apk.sh zest_racers
```

### Driver and kart review · 30 December 2026

Godot 4.8 stable, version 3.0.5. The garage comparisons cover all eight drivers, six bodies, standard outfits and both crowns. The chase camera comparisons use the same Blueberry paint on every kart at Clementine Cay in 4:3 and Neon Harbor in 16:9.

| Desktop renderer | Garage and chase views |
| --- | --- |
| Debug, OpenGL Compatibility on virgl, MSAA off | [1280 × 960](../../build/dist/zest-racers-preview/roster/1280-debug-shots.jpg) · [1920 × 1080](../../build/dist/zest-racers-preview/roster/1920-debug-shots.jpg) |
| Full, Vulkan Mobile on llvmpipe, 4× MSAA and dynamic shadows | [1280 × 960](../../build/dist/zest-racers-preview/roster/1280-full-shots.jpg) · [1920 × 1080](../../build/dist/zest-racers-preview/roster/1920-full-shots.jpg) |

Reviewed the HUD at the grid, in the pack and during a [charged drift with a shield and an incoming attack](store/screen_1.webp) at both sizes and settings. Also checked [split-screen](store/screen_2.webp) and [Battle](store/screen_3.webp) at 1280 × 960 Full. The [20-second trailer](store/trailer.mp4) uses scripted play, staged pickups and game audio, recorded at 960 × 720 with Full effects on desktop OpenGL at a fixed 30 FPS.

A separate 6.4-second desktop drive at 1280 × 960 Debug recorded 392 update intervals, with a median of 16.65 ms and a 99th percentile of 24.00 ms. Physical RG477V measurements remain pending.

The full suite with `ENDURANCE=1` covered rival variety, matching local players, older grids and all 60 Tour events. The scripted driver won 57 medals on the first run and 60 after retries, including 46 gold. Kart stats and steering are unchanged. The new grid draws from all six bodies, so rivals can have different handling from earlier runs.

### Handling and graphics review · 30 December 2026

Godot 4.8 stable, version 3.0.4. At 120 physics ticks per second all six karts returned from full steering to center in 11 ticks (92 ms) and reached the opposite lock in 31 ticks (258 ms). The previous values were 21 and 41 ticks. These are steering response times inside the simulation. The kart can still carry sideways momentum. In a fixed-position Comet test, lateral travel after release fell from 2.83 m to 2.48 m. Top speed, maximum turn rate, ice grip and CPU pace stayed the same.

The regression suite covers analog response, steering reversal, ramp takeoff, airborne resume, landing and shortcut camera motion. At 45 m/s, sampling every 1/60 s, the largest camera turn in the forward and reverse route sweep was 2.86°. The Tour pilot earned 58 medals on its first pass and all 60 after retrying events 57 and 60.

| Desktop setting | HUD captures |
| --- | --- |
| Debug, OpenGL Compatibility on virgl, MSAA off | [1280 × 960](../../build/dist/zest-racers-preview/graphics/1280-debug.jpg) · [1920 × 1080](../../build/dist/zest-racers-preview/graphics/1920-debug.jpg) |
| Full, Vulkan Mobile on llvmpipe, 4× MSAA and dynamic shadows | [1280 × 960](../../build/dist/zest-racers-preview/graphics/1280-full.jpg) · [1920 × 1080](../../build/dist/zest-racers-preview/graphics/1920-full.jpg) |

Checked the garage, starting grid, pack, all ten circuits, both arenas, charged drift, shield, incoming shot, pickup, Surf Pier and split-screen. The [shortcut views](../../build/dist/zest-racers-preview/graphics/turns.jpg) show both directions of Surf Pier, Comet Tail and Hive Hop in Debug. The silent gameplay clip uses scripted inputs in Full on desktop OpenGL at a fixed 30 FPS. It includes a pickup, a ramp flip, a Bass Boom hit, a violet boost and a shortcut.

In the matched 1280 × 960 Full view with a shield and drifting traffic, Godot reported 195,881 primitives and 181 draw calls. The previous build used 318,149 primitives and 177 draw calls. The simpler palm leaves, tube end caps and wheel hubs reduced geometry. The road surface and skid marks add draws.

The first drift on OpenGL coincided with a repeatable 92–140 ms pause. The grid now prepares tire smoke, drift marks, sparks, boost and shield materials on the first draw. Two repeat traces showed no such pause at the first drift. Their longest intervals elsewhere were 60 and 51 ms. In the final 6.4-second Debug drive at 1280 × 960, the 390 desktop update intervals had a 16.65 ms median and a 26.42 ms 99th percentile. No RG477V was connected. Handheld pacing and controls still need a physical test.

### Controls and pickup review · 30 December 2026

Godot 4.8 stable, version 3.0.3. The isolated input tests exercise the real action bindings with synthetic button and axis events on controller slot 3. They check the default and saved lettering, older profiles, all four face positions, the D-pad, steering, digital and axis triggers, mixed release order, quick rear shots, held buttons, split-screen ownership, pause, disconnect and sleep. Pickup checks cover empty and full slots, cooldowns, spin recovery, arena refills and separate camera visibility. The endurance run earned all 60 Tour medals after two retries.

Desktop reviews at 1280 × 960 and 1920 × 1080 used Debug on OpenGL Compatibility (virgl) and Full on Vulkan Mobile (llvmpipe, 4× MSAA). Views included the garage, RG477V and Xbox lettering, keyboard guide, Tour board, race countdown, pickup and firing feedback, skill cooldown, split circuit and arena, pause, help and results. The 6.4-second Debug drive at 1280 × 960 recorded 381 desktop update intervals with a 16.66 ms median and 30.38 ms p99.

**Physical RG477V verification is pending.** No handheld was connected. Check the printed face buttons in each available controller mode, both triggers, a quick L2 + L1 shot, small text, audio and sleep/resume on the device.

### Circuit fairness review · 30 December 2026

Godot 4.8 stable, version 3.0.2. On Melon Mesa the previous Rocket Rewind could take a driver from first to fourth in one tick. On Toy Town two rivals passed through the same portal and each advanced 34 m in one tick. Rewind now clears crash effects in place. Gates and the waterfall accelerate karts through normal driving. The collapsing bridge still slows karts and leaves steering to the driver after the hit.

- **Headless races** used Pip in the Comet, seed 942, with the shortcut driver in `tests/pilot.gd`. Across ten forward Sport races the count of one-tick progress changes over 1 m fell from 98 to zero. Testing both directions at all three difficulties covered 60 races and 517,314 active steps at 120 Hz. The largest progress step was about 0.65 m, including the shortcut distance conversion. The HUD rank matched progress and finish times throughout.
- **Regression tests** check movement and standings every tick in ten races, plus CPU pace, both players’ leads, item odds, stationary drafting, portal crossings, suspended runs and split-screen Vanish. The endurance run earned medals in 60 events after two retries. Separate runs earned all 60 gold medals using ordinary inputs. Holding only the accelerator could chain two automatic boosts in Chain Reaction, so bronze now takes three. Holding only the accelerator earned no medals across 60 Tour events and no podiums in ten Breezy races.
- **Desktop review** covered the opening pack on Clementine Cay, a Vanish pass in solo and split-screen, and a portal with a shield, drift sparks and incoming warning. Checked the normal camera and HUD at 1280 × 960 and 1920 × 1080 in Debug on OpenGL Compatibility (virgl) and Full on Vulkan Mobile (llvmpipe). A separate 6.4-second opening drive in Debug at 1280 × 960 recorded 381 desktop update intervals, median 16.67 ms and p99 39.02 ms. Physical RG477V testing is pending.

```bash
ENDURANCE=1 ./games/zest_racers/tests/check.sh
JOBS=6 SAMPLES=1 ./games/zest_racers/tests/balance.sh /tmp/zest-fairness gold throttle pace
```

### Balance review · 26 December 2026

[Version 3.0.1 results and raw runs](../../build/dist/zest-racers-preview/balance/README.md) cover the ten tracks, two arenas, six karts, eight drivers and 60 Tour challenges. The tests compare scripted inputs at 120 Hz. Existing Tour medals and unlocked paints carry over. A resumed challenge uses the current targets.

```bash
JOBS=6 SAMPLES=2 ./games/zest_racers/tests/balance.sh /tmp/zest-balance
JOBS=6 SAMPLES=4 ./games/zest_racers/tests/balance.sh /tmp/zest-balance finals sky
JOBS=6 ./games/zest_racers/tests/balance.sh /tmp/zest-balance gold throttle
```

Reviewed the Tour board, reverse Toy Town grid, driving HUD, scrape penalty, pause and result, reverse Neon Harbor race and solo and split arena overtime at 1280 × 960 on desktop. Debug used OpenGL Compatibility on virgl without MSAA or dynamic shadows. Full used Vulkan Mobile on llvmpipe with 4× MSAA and sun shadows. No RG477V was connected.

### World Tour review · 26 December 2026

[3.0.0 verification and video](../../build/dist/zest-racers-preview/tour/README.md) document the twelve fixes, the pace comparisons and a full Tour simulation. Run `ENDURANCE=1 ./games/zest_racers/tests/check.sh` to include all 60 events. The standard suite checks the 20 route layouts, medal thresholds, rear shots, saved progression, split controls, shared records and pause settings. Visual fixtures require `--test` and an absolute `CAPTURE_DIR`. Use `tests/postcards.gd` at 1200 × 500 to reproduce the twelve preview images.

### Ten-circuit review · 26 December 2026

Godot 4.8 stable, version 2.1.0. The target remains 60 FPS on the handheld. These checks used a desktop with fixed quality, a 1280 × 960 or 1920 × 1080 output and the normal chase camera and HUD.

- Reviewed Aurora Run first in Debug and Full at 1280 × 960, including the snowball, gate, uphill split, star and rejoin. Adjusted the rail faces and mountain backdrop. Moved the Neon Harbor towers back after a building crossed the shoulder.
- Reviewed the main road, turnoff and alternate road of all ten circuits, garage map, cup list, starting grid and [split-screen](../../build/dist/zest-racers-preview/tracks/1920-full-split.jpg) at both sizes. Debug used OpenGL Compatibility on virgl without MSAA or dynamic shadows. Full used Vulkan Mobile on llvmpipe with 4× MSAA and sun shadows. These previews establish appearance and visibility.
- The [28-second drive](../../build/dist/zest-racers-preview/tracks/tour.mp4) uses the driving simulation and scripted steering through each shortcut. Godot Movie Maker ran at fixed 30 FPS with OpenGL Compatibility and Full effects. The video uses the game's original soundtrack.
- The normal-speed desktop input and save test passed in Debug at 1280 × 960 on virgl. In a 6.4-second opening drive, 389 engine update intervals had a median of 16.68 ms and a 99th percentile of 21.59 ms. Physical handheld performance remains unmeasured.
- The headless suite covers ten full races, gate choices, shorter path lengths and seam positions, each star reward, cross-route collision isolation, mid-branch saves, ghost playback, daily selection, cup order and persistence. The shortcut spline uses distance along its own road for speed and maps that distance to lap progress for placement. Older time-trial recordings remain readable.

### Festival expansion review · 26 December 2026

Godot 4.8 stable, version 2.0.0. Target 60 FPS, 16.67 ms per frame. The simulation runs at 120 Hz. Each desktop review used the regular camera with the HUD visible.

| Desktop configuration | Scenes and findings |
| --- | --- |
| OpenGL Compatibility on virgl, Debug | 1280 × 960 and 1920 × 1080. No dynamic shadows or MSAA. Reviewed garage, daily setup, custom gear, seven course hazards, attack warning, clones, invisibility, ghost, split race, both battle boards, pause, trial splits and cup results. |
| Vulkan Mobile on llvmpipe, Full | Same resolutions and scenes with 4× MSAA and sun shadows. This is a software Vulkan preview. |
| Matched checks | Reviewed a ramp, midair flip and drift exit at 1280 × 960 in both modes first. Lowered the garage turntable and reduced its scale to clear costume text. Added lane markers after checking the collapsing bridge. Rechecked the same views. |
| Desktop timing | A 6.4-second opening drive with keyboard input in Debug at 1280 × 960 on virgl sampled 391 update intervals. Median 16.69 ms, 99th percentile 17.43 ms. The test allows a render frame between changing scenes and tearing them down. |
| Automated checks | Seven full races, all 20 items, eight skills, hazards, trick chains, both battle boards, elimination, deterministic daily and reward rules, two keyboard layouts, simulated controller menu input, both cups, persisted ghosts, pause and reload. |

The [festival preview](../../build/dist/zest-racers-preview/festival/festival.mp4) uses scripted play in Godot Movie Maker at a fixed 30 FPS with Full effects on OpenGL. It includes a ramp flip, the reef tunnel, two-player racing, Candy Court and a low-gravity shortcut. The [time trial](../../build/dist/zest-racers-preview/festival/1280-full-ghost.png), [waterfall](../../build/dist/zest-racers-preview/festival/1280-full-course0.png) and [cup result](../../build/dist/zest-racers-preview/festival/1280-full-sky.png) are Full Vulkan previews.

### Original release review · 26 December 2026

Godot 4.8 stable, build 1.0.0. The sustained RG477V target is **60 FPS** with a 16.67 ms frame budget. The desktop reviews use the normal chase camera, HUD, seed 942 and a full-size 3D buffer. There is no adaptive scaling.

| View | Review |
| --- | --- |
| Vulkan Mobile on Mesa llvmpipe, Full | 1280 × 960 and 1920 × 1080, 4× 3D MSAA and dynamic sun shadows. Checked garage lineup, countdown, all three courses, drifting and boost, overlapping shield, pulse and ice, pause, Cup finish and solo splits. |
| OpenGL Compatibility on virgl, AMD Radeon 780M, Debug | Same output sizes, no MSAA or dynamic shadows. Checked garage, race HUD, effects and results. Sampled 15 widescreen chase positions per circuit. Replayed opening traffic, drifting and pause at normal desktop timing with keyboard events. Contact shadows and gameplay cues remain visible. |
| Controlled checks | Raised the camera to expose the first bend and corrected the barrier faces. Moved the garage background into the world environment to keep the kart visible on both renderers. Checked new landmark clearances. Compared requested MSAA off, 2× and 4× on the opening bend at 1280 × 960. Off and 2× looked nearly identical on this software adapter. Kept 4× for the cleaner vehicle edges. |
| Logic | Headless checks passed for all items, three complete races, braking, drift, time trial isolation, Cup scoring, keyboard and simulated gamepad navigation, pause and atomic resume. |

Reference frames include the [first pass](../../build/dist/zest-racers-preview/1280-full-track0-390.png), [drift](../../build/dist/zest-racers-preview/1280-full-track1-645.png), [overlapping effects](../../build/dist/zest-racers-preview/1280-full-burst.png) and [widescreen bend](../../build/dist/zest-racers-preview/1920-full-track2-645.png). The preview video uses Godot Movie Maker with OpenGL Compatibility and full effects at 1280 × 960, fixed 30 FPS, cutting between scripted drives.

### Android packaging and device status

Package `com.richard.arcade.zest_racers`, arm64-v8a, immersive landscape. The [3.0.5 test APK](../../build/dist/zest_racers-3.0.5-rg477v.apk) uses version code 9 and the local debug certificate. Signature, ABI, SHA-256 and 16 KB alignment checks passed. The packaged manifest lists no permissions. Android build tools still flag the unused themed icon path.

The [3.0.4 test APK](../../build/dist/zest_racers-3.0.4-rg477v.apk) uses version code 8 and the local debug certificate. Signature, ABI, checksum and 16 KB alignment checks passed. The manifest lists no permissions. Android build tools still flag the unused themed icon path.

The [3.0.3 test APK](../../build/dist/zest_racers-3.0.3-rg477v.apk) uses Android version code 7 and the local debug certificate. Signature, checksum, ABI and 16 KB alignment checks passed. The packaged manifest lists no permissions.

The [3.0.2 test APK](../../build/dist/zest_racers-3.0.2-rg477v.apk) passed the signature, architecture and version checks with Android version code 6 and the local debug certificate.

For version 3.0.1, the [optimized APK](../../build/dist/zest_racers-rg477v-release.apk) and [debug APK](../../build/dist/zest_racers-rg477v-debug.apk) use the workspace Android debug certificate for local testing. The optimized export used the existing debug keystore through Godot's release signing environment variables. Both passed signature, ABI, manifest, SHA-256 and 16 KB native library alignment checks. The build directory contains the checksum files.

Android build tools 36.0.0 report two packaging caveats. Legacy `aapt dump badging` cannot read the export template's optional Vulkan feature flags as integers. `aapt2` successfully reads both flags as false and reports version 3.0.1 on arm64. It warns about an unused themed icon path. The manifest uses the adaptive launcher icon with foreground, background and monochrome resources. All three were verified in the APK. On-device icon appearance remains unverified.

**Physical RG477V verification is pending.** No handheld was connected. Desktop software Vulkan and virtualized OpenGL captures establish layout and appearance only. Check sustained pacing, thermal behavior, physical controls, sleep, audio latency and actual 4.7-inch readability on the handheld using the [device procedure](../../dev_notes/RG477V_PERFORMANCE.md).
