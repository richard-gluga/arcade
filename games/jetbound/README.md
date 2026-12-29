# Jetbound

Gale Ray steals the sunstone that lights an island beacon. Pip, a courier on rocket skates, races across the Sunward Isles to get it back. Two short flashes change the chase into a search for Gale’s missing child. Jetbound 3.1 has 30 Story acts across ten islands, ten star flights and two hidden worlds with five acts each.

[Download Jetbound for RG477V](https://opensloparcade.com/g/jetbound/) · [Performance checks](#rg477v-performance-checks) · [3.1 changes and verification](POLISH.md) · [Watch the 3.0 preview](../../build/dist/jetbound-preview/deluxe/Jetbound.mp4) · [Gameplay gallery](../../build/dist/jetbound-preview/deluxe/index.html) · [Modes, unlocks and tests](DELUXE.md) · [Source](../../build/dist/jetbound-source.zip)

![Jetbound home screen](../../build/dist/jetbound-preview/deluxe/home.png)

**Earlier editions**

[Watch all nine new levels](../../build/dist/jetbound-preview/Two-Flashes-Home.mp4) · [Gameplay gallery](../../build/dist/jetbound-preview/campaign/index.html) · [Level 1 routes](../../build/dist/jetbound-preview/Routes.mp4) · [Opening](../../build/dist/jetbound-preview/Opening.mp4) · [Title](../../build/dist/jetbound-preview/opening/1280x960/title.png) · [Art notes](ART.md)

**Building a new act?** Open the [illustrated guide and editable brief](../../build/dist/jetbound-level-guide.html) or read the [Markdown guide](LEVEL_DESIGN.md) for measured jump distances, a worked three-way split and the playtest checklist.

**Two Flashes Home** originally brought [Levels 2–10](CAMPAIGN.md) to the playable game. See the [level-by-level changes and route times](EXPANSION.md) or browse the original briefs in the [illustrated campaign book](../../build/dist/jetbound-campaign.html) and [print edition](../../build/dist/jetbound-campaign.pdf).

## Play

From the arcade root, run `./games/jetbound/run.sh` with Godot 4.8 for desktop OpenGL and Light scenery. Use `./games/jetbound/run.sh --full --quality=auto` to try the Android scenery policy with Vulkan Mobile. Replace `auto` with `full` or `light` to hold one level for the session.

**On the RG477V** open **Pause → Options → Scenery**. Android defaults to **Auto**. Try **Light** to reduce drawing from the start, or **Full** to keep every decoration. An existing Light preference is preserved. Enable **Frame stats**, resume play and pause again to see the active level and recent engine update times.

The opening runs for about ten seconds, then waits at the animated title. Press **Start** or **Jump**, or tap the screen, to skip to the title. Use the same controls at the title to open the main menu. Android Back skips the story and exits from the title.

A new run opens at Kite Cove. The clock, moving platforms and enemy patrols start together on the first direction along the course, Jump or Down. A saved run opens paused so you can get your bearings. Race to the finish banner, then press Jump to advance.

**Keep your progress.** In the Story atlas, select **Resume** beside your elapsed time to pick up where you stopped. Release the stick or D-pad before navigating a new menu. To restart, change acts during an unfinished run or replace a file, choose the second option and hold Jump for 0.8 seconds. Release early to cancel. A suspended 3.0 run keeps its original course until you start a new one.

**Start anywhere** through Play modes → Arcade. Use Left and Right for islands and Up and Down for acts. Select Practice to try any flag from the pause menu. Continue takes you back to the current Story run. In the main menu press Q or L1 to change files. See the [field guide](DELUXE.md) for extra couriers, equipment, the star gates and the ending.

| Action | RG477V | Linux |
| --- | --- | --- |
| Skip intro or play from title | Start, south or east face button, or tap | Enter, Space, Z or click |
| Move | D-pad or left stick | Left and right arrows or A and D |
| Jump or confirm | South or east face button | Space or Z |
| Roll | Down or west face button | Down, S or X |
| Spin dash | Hold Down and tap south or east 1–6 times. Release Down. | Hold Down and tap Space or Z 1–6 times. Release Down. |
| Air Dash with the blue arrows | Tap south or east again in midair | Tap Space or Z again in midair |
| Glide with the green wing | Hold Up on the D-pad or left stick | Hold Up or W |
| Pause or resume | Start or Android Back | Escape, P or Enter |
| Navigate pause menu | D-pad or left stick | Up and down arrows or W and S |
| Trick or wall kick | North face button or R1 | C or Shift |
| Drop dash | Hold Down + Trick through landing | Hold Down + C through landing |
| Enter a Story star gate | Hold Up inside the ring | Hold Up or W |
| Back or change file | Select or L1 | Q or Backspace |

**Spin dash** from a stop or a slow walk. Face the way you want to go, hold Down and tap Jump. Each new press adds one charge. The six segments above Pip turn gold at maximum power. Release Down at any charge to launch in a ball, then tap Jump again to leap. Holding Jump counts once. Down alone leaves you parked. At running speed, Down rolls and Jump still jumps.

To cancel a drop dash in the air, release Down or Trick before landing.

The flat-ground spin dash launch starts at 980 units per second with one tap. Each additional tap adds 150, up to 1,730 at six taps. The roll slows naturally with no input. Holding forward returns Pip to running after the initial boost. You can brake immediately or hold Down again to keep rolling.

### Power-up boxes

Run, roll or jump into a hovering crate to open it. Try the blue arrows in the dip just beyond Kite Cove's first drone. Save your first airborne dash for the exit of the loop. The dash recharges on landing while the power lasts.

| Crate | Duration | Effect |
| --- | --- | --- |
| Air Dash · blue arrows | 10 s | Tap Jump in midair to launch a spinning burst in the direction Pip faces. Once per flight. |
| Sun Guard · gold shield | 6 s | Smash through drones and ignore enemy hits. Water can still cost you a retry. Jump onto Gale Ray to deal damage. |
| Magnet · pink horseshoe | 8 s | Pull nearby sunstones into Pip's path. They count toward the usual heart refill. |
| Storm Arc · purple bolt | 5 s | Lightning automatically jumps from a nearby drone to up to two more. Gale Ray is immune. |
| Tide Ride · blue wave | 6 s | Water rises to track height so you can skate across a gap or land on it. Cross before the timer runs out. |
| Sky Sail · green wing | 9 s | Hold Up on the way down to spread wings and glide. Release Up to drop onto a platform. |
| Updraft · double chevron | 10 s | Tap Jump for a second jump. Air Dash takes priority. |
| Phase · rings | 8 s | Pass through a sluice while upright. |
| Bubble · pearl | 15 s | Absorb one damaging hit. |
| Comet · fireball | 8 s | Break nearby drones while rolling. |

The first six are the original set. Hold Up or Down when triggering Air Dash to aim diagonally. Different powers stack. Collecting another of the same kind refreshes its timer. The newest power gets a short hint below the hearts. A shrinking ring around each icon shows its remaining time.

Pausing freezes the timers. Loading a saved run restores the powers and opened crates. Retrying from a checkpoint clears active powers and restocks the crates. Collected sunstones stay collected.

### Routes

**Kite Cove** opens with a low sluice gate. Hold Down as you approach to carry your speed underneath. If you bump the gate, hold Down and move forward to roll through from a stop. The impact costs time and leaves your hearts intact. Carry speed into the first sea arch, then jump on the way out for the airborne shield.

**Choose a line** when you see the two arrows, twice in Kite Cove and three times in Sun Strait.

* **Coast** — Use short hops over spike beds. Watch the vents ahead. They bubble and show an exclamation mark before erupting. Brake or wait for the jets to fall.
* **Middle** — Hold Jump to climb the first two steps. Run off the second step onto the boardwalk. Some spans catch you if you miss the higher jumps.
* **High** — Jump again from the second step. Aim for the power box, cross the boost pad, then jump near the edge. Use the flat tops of the sluices to keep going.

**Over water**, follow each arc of sunstones to its own landing. The cracked red planks shake, then give way 0.78 seconds after contact. They return after three seconds. A full spin dash can carry you past a short landing. Ease off or brake before takeoff to control your range.

**Sun Strait** opens with a spring route and a pair of loops. The last wide inlet has two breakaway piers in a row. A spike bed and a low gate follow the far bank. At the end of the act, jump onto Gale Ray during four low sweeps, then cross the finish.

Flags restore three hearts. Every 25 stones returns one missing heart. An empty health bar or a missed crossing returns Pip to the most recent flag. The timer continues and collected stones stay collected. Retry from the pause menu to return to a flag, or restart the act for a fresh time.

On first startup, file 1 can import a compatible run from `user://jetbound-routes.save`. Earlier records are kept separately because the layouts and encounters changed. New files use the `jetbound3-` prefix. The game saves at checkpoints, on pause, on losing focus, at exit and every ten active seconds. Keep the APK signed with the same certificate to update in place.

## Visual brief

The [3.1 gallery and review](POLISH.md) show the second acts with the live HUD. Each world reuses its own materials for the new devices. The blue approach stripe on Breakwater becomes the crest you ride. In Runaway, wheels and couplings make it clear which deck moves. The top center of the HUD gives priority to an upcoming gate or route cue. During a pursuit the lead is shown in seconds and the visible wall follows its actual position. Use directional marks and a gold timing stripe to distinguish a safe dodge from the chance to counter. Keep all of these cues in light scenery.

### Opening

The winged sunstone flies onto a navy field, then lights the beacon across the water from Pip. A pink beam pulls the stone away and the island falls into shadow. Pip crouches, leaps after Gale Ray and curls into a spinning ball. The chase ends in a burst of sunlight over the cove. The crest's wings reappear on the pulsing play button. The only lettering is the hand-drawn Jetbound logo.

Keep the theft, Pip's reactions, the logo and the play button within the central 4∶3 frame. Let the balloons and palms fill the edges on wider screens. The diagonal wipe reveals the home screen. The atlas and act cards share the crest colors. The race clock waits for movement.

### On the track

The yellow sign points along the coast and the turquoise arrow leads to the first raised step. Make both readable against the sea. Thin decks keep the lower path visible. Use cool green trim for solid spans, and cracks, red trim and downward chevrons for unstable ones. Split the jump guides into separate arcs when the runner needs to land twice. Stripe each gate's lower edge, put the roll instruction on the structure and turn its lamps cyan when Pip curls up.

The first ten seconds of play should feel like diving into a warm updraft. Read Pip's tangerine flight helmet first, the trail of amber sunstones next, then the lip of the next slope. Track the low horizon against the painted cloud banks. A red scarf and streaming ears show heading and inertia without a speed readout. Keep the runway clean of decorative glows. Repeat swept fins and sun diamonds on instruments and machinery. Light from upper left, cool shadows, dark ink around interactive objects. Slanted heavy lettering for the race instruments.

Use our live opening frame to judge helmet contrast against open water, the crest of a full loop to check overhead clearance and a drone collision to check feedback. Preserve the runner, solid edges, silhouettes, instruments and multiple moving depths at all times. Cut extra gulls and decorative foam first if hardware profiling calls for it.

    1280 × 960     | health · stones · timer       act / progress |
                   |               open sky                       |
                   |      jump arc             next hazard        |
                   |      Pip >     stones   ___/                 |
                   | -----------___/        basalt                |

HUD stays inside the middle 1280 units with about 30 units of inset. Widescreen opens up both sides. A sunstone is about 40 units high, Pip about 110 at speed and 150 at rest including ears. Paint distant villages once, reuse near cliff and foliage textures, animate skates, ears, scarf, enemy legs and turbines in the gameplay plane.

A midday seascape with spinning sails gives way to backlit balloon silhouettes and a violet coast. Windward islets and gulls drift by at different rates. Independent leg and ear poses follow the tangent of a loop. The camera follows the landing surface through ordinary jumps and frames the entire circle during a loop.

The [sea arches in both acts](../../build/dist/jetbound-preview/before-after.png) echo the distant headlands. The same bright turf traces the ground, the inside of the arch and the tops of the floating islands. Keep the opening clear for Pip and the next sunstones. Water spills down the outer shoulders, vines hang from shelves and the occasional beacon flashes above the falls. Palms and flowers sway in the wind. Grass bends and butterflies lift as Pip passes.

Pip curls into the coral rolling ball at jump takeoff and spins until landing. Spin follows elapsed jump time so a straight-up jump keeps rotating at its peak. Jumps off loops and rebounds from enemies retain the ball silhouette. Spring launches, walking off a ledge and getting knocked back keep the extended pose.

### Light and motion

Use the crate's bright metal corner guards to separate it from both whitecaps and dark cliffs. Match each emblem to its HUD icon and lift nearby stones into small arcs over the lids. A broken crate sends its icon upward, leaving the route clear. Echo the blue arrows in the dash trail and the gold shield in the ring of stars around Pip. Keep the wave crest level with the grass. Let moving highlights, spray and bubbles show which water is safe.

A warm shimmer travels down each row of sunstones. Collecting one sends small gold sparks upward and briefly lights the matching icon on the HUD. Cool light follows Pip's skates. A tapered cyan trail curls around the cliffs and a narrow gold streak follows the wheels through an arch. During a charge, sparks spiral inward. On release, the trail broadens and the sparks scatter. The six-segment spin dash meter sits above the ball. Each tap lights a mint segment and quickens the spin. At full charge the meter turns gold and the prompt changes from TAP JUMP to RELEASE. Keep the bright effects behind Pip's helmet and away from the line of the next landing.

Daylight filters through the clouds at Kite Cove. At Sun Strait the orange reflection follows the painted sun across the sea. Save the strongest burst for the final hit on Gale Ray. On the results screen, let the confetti settle after 3.6 seconds and leave the time and next action clear. If device testing calls for fewer effects, thin the drifting petals, background glints and spray first. Preserve the jump spin, wheel contact, sunstone outlines and hit cues.

## Level design tools

Edit [LEVEL_DESIGN.md](LEVEL_DESIGN.md) to change the shared design guidance. The [browser edition](../../build/dist/jetbound-level-guide.html) embeds eight gameplay frames. Switch between Coast, Middle and High to compare the same fork. Type into the brief, tick the checks you ran, then use **Save brief and checks** to download a Markdown file before closing the page. Keep the resulting notes with the act. Edits stay in the page until downloaded.

From the arcade root, run `python3 games/jetbound/tests/level_guide.py` with the Python `Markdown` package installed. It uses the existing frames in `build/dist/jetbound-preview/guide/` when available. Add `--refresh` after changing the game or the replay cuts. Capturing missing or updated frames needs Godot 4.8 and a graphical desktop. The guide builder and its HTML template live in `tests/` and stay out of the APK.

## Implementation and checks

See [the current test commands](DELUXE.md#developer-checks) for all 40 acts. Godot Mobile on Vulkan uses native 2D with Full, Light or Auto scenery and no MSAA or 2D HDR. The goal is 60 FPS (16.67 ms). Movement takes a fixed 120 steps per second. The course uses smooth elevation curves, tangential gravity and a speed threshold for loop entry. The [act registry](scripts/journey.gd) selects the original pair in `scripts/course.gd` or the location in `scripts/levels`. Matching scripts in `scripts/sets` draw each new world. The movement code in `scripts/race.gd` is shared by the player and test replays.

The following commands cover the earlier versions and compatibility tests. Run from the arcade root. Set `LEVEL` to 2 through 10 to focus the balance checks on one pair. Omit it to test the entire expansion.

```bash
./games/jetbound/run.sh --headless --script tests/journey.gd
./games/jetbound/run.sh --headless --script tests/playthrough.gd
STRICT=1 ./games/jetbound/run.sh --headless --script tests/balance.gd
LEVEL=2 CAPTURE_DIR=/tmp/orchard ./games/jetbound/run.sh --resolution 1280x960 --script tests/gallery.gd
./games/jetbound/run.sh --resolution 1280x960 --script tests/campaign_live.gd
./games/jetbound/run.sh --write-movie /tmp/campaign.avi --fixed-fps 60 --resolution 1280x960 --script tests/campaign_movie.gd
./games/jetbound/run.sh --headless --script tests/play.gd
./games/jetbound/run.sh --resolution 1280x960 --script tests/routes.gd
CAPTURE_DIR=/tmp/routes-4by3 ./games/jetbound/run.sh --resolution 1280x960 --script tests/routes.gd
CAPTURE_DIR=/tmp/routes-wide ./games/jetbound/run.sh --resolution 1920x1080 --script tests/routes.gd
./games/jetbound/run.sh --write-movie /tmp/routes.avi --fixed-fps 60 --resolution 1280x960 --script tests/routes.gd
./games/jetbound/run.sh --resolution 1280x960 --script tests/live.gd
./games/jetbound/run.sh --resolution 1280x960 --script tests/skills.gd
CAPTURE_DIR=/tmp/powers-4by3 ./games/jetbound/run.sh --resolution 1280x960 --script tests/skills.gd
CAPTURE_DIR=/tmp/powers-wide ./games/jetbound/run.sh --resolution 1920x1080 --script tests/skills.gd
./games/jetbound/run.sh --write-movie /tmp/powers.avi --fixed-fps 60 --resolution 1280x960 --script tests/skills.gd
CAPTURE_DIR=/tmp/intro-4by3 ./games/jetbound/run.sh --resolution 1280x960 --script tests/opening.gd
CAPTURE_DIR=/tmp/intro-wide ./games/jetbound/run.sh --resolution 1920x1080 --script tests/opening.gd
./games/jetbound/run.sh --write-movie /tmp/intro.avi --fixed-fps 60 --resolution 1280x960 --script tests/opening.gd
CAPTURE_DIR=/tmp/jet-4by3 ./games/jetbound/run.sh --resolution 1280x960 --script tests/review.gd
CAPTURE_DIR=/tmp/jet-wide ./games/jetbound/run.sh --resolution 1920x1080 --script tests/review.gd
./games/jetbound/run.sh --write-movie /tmp/jetbound.avi --fixed-fps 60 --resolution 1280x960 --script tests/showcase.gd
./games/jetbound/run.sh --write-movie /tmp/dash.avi --fixed-fps 60 --resolution 1280x960 --script tests/dash.gd
./build/build_apk.sh jetbound
./build/build_apk.sh jetbound --release
```

The opening replay loads the shipping scene with an isolated profile, waits at the title, starts the game and shows the first steps in Kite Cove. With `CAPTURE_DIR` set it saves 15 matched frames. The separate gameplay showcase cuts to Act 2 at 12 seconds and skips to the boss approach at 20 seconds. It uses regular input, with the same movement and camera as play. The 45-second campaign preview uses silent H.264 video at a fixed 60 FPS. The headless and review scripts isolate test profiles. The release command needs Android signing configured.

## Desktop review on 24 December 2026

Godot 4.8 stable 6b1d9928d on Linux, Vulkan 1.4.354 Forward Mobile, Mesa llvmpipe (LLVM 22.1.2). The only quality setting is fixed full detail. The 1280 × 960 canvas expands horizontally for 1920 × 1080 and the 2D artwork renders at the output resolution. No adaptive quality or resolution changes.

### Two Flashes Home

See the [campaign build notes](EXPANSION.md) for both resolutions, route times, checkpoint and boss tests, and the limitations of the desktop runs. The historical captures below describe Level 1 and its original two-act menus.

### Level 1 · Redesigned courses

The distances below use horizontal world units. Times come from deterministic input replays at 120 simulation steps per second. They illustrate a few ways through each course. Human clear times and device performance will vary.

| Act | Previous length | New length | Water crossings | Coast | Middle | High |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Kite Cove | 25,600 | 52,000 | 6 | 59.65 s | 59.77 s | 54.84 s |
| Sun Strait | 30,720 | 63,520 | 8 | 83.57 s | 83.49 s | 76.60 s |

Before the redesign, holding forward and tapping Jump every 24 ticks cleared Kite Cove in 16.1 seconds. A 36-tick interval reached the old boss in 24.6 seconds. The new tests repeat both patterns and try again with automatic rolls near gates. The fixed jumps still miss landings. All six intentional routes cleared without retries. Both high runs took all their express pads, opened all 21 boxes between them and finished without taking damage or jamming a gate.

Reviewed 27 matched views with the HUD at each resolution. Also played the sequence at normal desktop timing at 1280 × 960 without recording. The 36-second desktop capture includes a missed crossing and a successful retry. For each cut, the pilot runs from the starting flag to the cut point using the same movement rules as play.

| Scene | Handheld layout | Expanded layout | Observations |
| --- | --- | --- | --- |
| First gate | [Stop](../../build/dist/jetbound-preview/routes/1280x960/stop.png) | [Roll](../../build/dist/jetbound-preview/routes/1920x1080/rolling.png) | The recovery hint appears below Pip on impact. The lamps change as the roll starts. |
| Three routes | [Coast](../../build/dist/jetbound-preview/routes/1280x960/low.png) · [Middle](../../build/dist/jetbound-preview/routes/1280x960/middle.png) | [Upper](../../build/dist/jetbound-preview/routes/1920x1080/upper.png) · [Boost](../../build/dist/jetbound-preview/routes/1920x1080/express.png) | Cleared duplicate stone arcs where the lower jump guide crossed a deck. |
| Broken crossing | [Shaking](../../build/dist/jetbound-preview/routes/1280x960/buckling.png) · [Fall](../../build/dist/jetbound-preview/routes/1280x960/fall.png) | [Exit](../../build/dist/jetbound-preview/routes/1920x1080/escape.png) | The next landing stays visible as the first drops. |
| Traps | [Vent](../../build/dist/jetbound-preview/routes/1280x960/vent.png) | [Spikes](../../build/dist/jetbound-preview/routes/1920x1080/spikes.png) | The raised jet and spike tips stand out against the sunset. |

### Earlier visual reviews

These captures show the earlier course layout. They document development of the [power-ups](../../build/dist/jetbound-preview/Powers.mp4), [spin dash](../../build/dist/jetbound-preview/SpinDash.mp4), [original run](../../build/dist/jetbound-preview/Jetbound.mp4) and [visual effects](../../build/dist/jetbound-preview/Effects.mp4).

| Scene | Handheld layout | Expanded layout | Observations |
| --- | --- | --- | --- |
| Power boxes | [Air Dash crate](../../build/dist/jetbound-preview/powers/1280x960/dash-box.png) · [Spin](../../build/dist/jetbound-preview/powers/1280x960/dash.png) | [Magnet](../../build/dist/jetbound-preview/powers/1920x1080/dusk-box.png) · [Glide](../../build/dist/jetbound-preview/powers/1920x1080/sunset.png) | Blue chevrons and green wings remain visible through the trail. The pause card repeats both controls. |
| Stacked powers | [Wave](../../build/dist/jetbound-preview/powers/1280x960/surf.png) · [Lightning](../../build/dist/jetbound-preview/powers/1280x960/chain.png) | [Four timers](../../build/dist/jetbound-preview/powers/1920x1080/stack.png) · [Sun Guard](../../build/dist/jetbound-preview/powers/1920x1080/boss.png) | Shortened the shield hint to fit its panel. Added translucent water and moving reflections to distinguish the crossing from solid ground. |
| Splash and story | [Crest](../../build/dist/jetbound-preview/opening/1280x960/splash.png) · [Theft](../../build/dist/jetbound-preview/opening/1280x960/theft.png) | [Blackout](../../build/dist/jetbound-preview/opening/1920x1080/blackout.png) · [Chase](../../build/dist/jetbound-preview/opening/1920x1080/flight.png) | The stone stays distinct against the beam. Checked the scarf, ears and transition into the spinning ball in motion. |
| Title and start | [Title](../../build/dist/jetbound-preview/opening/1280x960/title.png) · [Track](../../build/dist/jetbound-preview/opening/1280x960/track.png) | [Title](../../build/dist/jetbound-preview/opening/1920x1080/title.png) · [Running](../../build/dist/jetbound-preview/opening/1920x1080/sprint.png) | Pip's ears clear the top edge, the logo and play icon stay centered, and the HUD appears under the wipe. |
| First steps | [Opening](../../build/dist/jetbound-preview/1280x960/opening.png) | [Running](../../build/dist/jetbound-preview/1920x1080/run.png) | Cleared plants from the first robot and moved the islet away from Pip. |
| Spin dash | [Ready](../../build/dist/jetbound-preview/1280x960/ready.png) · [Three taps](../../build/dist/jetbound-preview/1280x960/windup.png) | [Full charge](../../build/dist/jetbound-preview/1920x1080/charge.png) · [Rolling start](../../build/dist/jetbound-preview/1920x1080/release.png) | The meter stays clear of Pip and disappears on launch. The idle instructions and pause help fit at both widths. |
| Sunstones and speed | [Pickups](../../build/dist/jetbound-preview/1280x960/collect.png) · [Charge](../../build/dist/jetbound-preview/1280x960/charge.png) | [Release](../../build/dist/jetbound-preview/1920x1080/release.png) · [Boost](../../build/dist/jetbound-preview/1920x1080/boost.png) | The original sparkle disappeared against sea foam. The gold halo separates the next stone from the water and the taper keeps the trail behind Pip. |
| Jump spin | [Apex](../../build/dist/jetbound-preview/1280x960/apex.png) | [Descent](../../build/dist/jetbound-preview/1920x1080/descent.png) | Checked takeoff, apex, descent, landing, running jumps and boss hits with the HUD visible at both sizes. |
| Sea arches | [Kite Cove](../../build/dist/jetbound-preview/1280x960/loop.png) | [Sun Strait](../../build/dist/jetbound-preview/1920x1080/arch-2-4.png) | Reviewed all seven at the top of the loop at both widths. The turf meets the ground at the bottom and the inverted helmet clears the HUD. |
| Route markers | [Approach](../../build/dist/jetbound-preview/1280x960/approach.png) · [Exit](../../build/dist/jetbound-preview/1280x960/exit.png) | [High route](../../build/dist/jetbound-preview/1920x1080/high.png) | The first windmill clears the arch. Red pennants mark the edges of the elevated landing. |
| Crossing | [Gap](../../build/dist/jetbound-preview/1280x960/gap.png) | [Gap](../../build/dist/jetbound-preview/1920x1080/gap.png) | Both lips remain visible through a normal leap after camera adjustment. |
| Sunset and boss | [Double loop](../../build/dist/jetbound-preview/1280x960/double.png) | [Impact](../../build/dist/jetbound-preview/1920x1080/impact.png) | Silhouettes and all three instruments stay separate through contact. |
| Hit recovery | [Rebound](../../build/dist/jetbound-preview/1280x960/rebound.png) | [Final hit](../../build/dist/jetbound-preview/1920x1080/finale.png) | The short rays frame both silhouettes. The central flare appears once Gale Ray is gone. |
| Menus | [Pause](../../build/dist/jetbound-preview/1280x960/pause.png) | [Results](../../build/dist/jetbound-preview/1920x1080/results2.png) | Focus highlight and best time fit at both widths. |

Reviewed 23 power-up views at each size, including all six crate designs, four simultaneous timers, the airborne spin, gliding, the raised tide, chained hits, pause and the boss. Ran the six sections at normal desktop timing at 1280 × 960 separately from the fixed 60 FPS movie. The 24-second preview cuts between sections of both acts. Automated tests cover all 20 placements, repeat pickups, expiration, saving a dash and moving stones, boss immunity to automatic attacks and loading older saves.

Reviewed all 15 opening frames at both sizes and the 1280 × 960 recording at a fixed 60 FPS. A separate normal-timing 1280 × 960 run confirmed the timer stayed at zero through the title and transition, then advanced on movement. Automated checks cover skipping, touch input, focus changes, the idle title, input isolation and restoring a paused Act 2 run.

The original effects review covered 38 gameplay and menu views per resolution, including the spring, approach to the finish, upper path, first jump, checkpoint and both result screens. Ran a separate normal-timing desktop replay through the first loop, boss contact and pause. The 60 FPS movie uses a fixed timestep. The silent side-by-side comparison matches the previous recording at 30 FPS. Videos and screenshot runs provide visual evidence only.

For the spin dash, checked the controls hint, pause help, empty meter, three taps, full charge and release with the HUD visible at both sizes. The seven-second clip shows the six taps, launch and follow-through at a fixed 60 FPS. Automated checks cover taps one through seven, a held button, slopes, leftward launches, power limits, jump buffering, a drone hit, respawn and saves from the previous charge system.

Edge-on confetti could collapse into a zero-width polygon. The HUD now skips those pieces below half a canvas unit. Checked the full 3.6-second animation at 60 and 120 time samples per second in smaller desktop windows. These are animation checks only.

The automated pilot cleared both acts without retries, took all seven loops, reached eight floating islands and defeated Gale Ray. The tests cover variable jumps, charged launches, damage, water falls, controller event mappings, focus loss, Back, pause, save and restoration during a loop. They also check that all nine burst types occur, that the trail and burst lifetimes stay bounded, and that respawn and restore clear old effects. These inputs are simulated.

## RG477V performance checks

**29 December 2026 · Jetbound 3.1.1**. Slow ordinary play was reported on the RG477V. Earlier checks covered packaging and desktop rendering. The 60 FPS target still needs a measured handheld run.

The original renderer rebuilt about 80 textured ground strips per frame at 1280 × 960. It also drew individual antialiased outlines for hanging leaves and tessellated small circles for spray and flowers. Version 3.1.1 reuses 512-unit ground meshes for the current course, batches small shapes and uses a shared disc texture. The grass line follows the same 16-unit samples and leaves the same gaps. Kite Cove and Sun Strait now check nearby sunstones each tick, including stones already moving under Magnet.

Android requests a 60 FPS ceiling and keeps the 120 Hz simulation. Auto starts each act at Full and evaluates roughly 450 ms of gameplay at a time. It switches to Light if the mean exceeds 18.5 ms or at least a quarter of the intervals exceed 20 ms. Each interval counts for up to 50 ms in this decision. The change lasts until the next act or a manual selection. Light thins foliage, removes decorative drift and water glints, and simplifies line smoothing and arcs. Both tiers keep native resolution, parallax, hazards, pickups, the runner and HUD.

### Desktop comparison

Compared 3.1.0 at `d68a0e6` with the 3.1.1 working tree on Linux, Godot 4.8 stable 6b1d9928d, Vulkan Mobile, Mesa llvmpipe LLVM 22.1.2. This is software rendering. The [replay](tests/render_budget.gd) advances two pilot ticks per draw, warms up for 14 frames and measures 120 intervals per sample at 1280 × 960 with VSync disabled and audio playback off. Each row gives median canvas draw calls, mean update FPS, frame intervals and the count and longest streak above 16.67 ms. Auto ended on Light in all three samples.

| Build | Scenery | Scene | Draw calls | FPS | Median / p99 / worst (ms) | Misses / streak |
| --- | --- | --- | ---: | ---: | --- | --- |
| 3.1.0 | Full | Kite Cove run | 799 | 24.2 | 40.24 / 73.71 / 96.70 | 120 / 120 |
| 3.1.1 | Full | Kite Cove run | 232 | 48.5 | 19.68 / 33.61 / 35.24 | 96 / 17 |
| 3.1.1 | Auto | Kite Cove run | 153 | 56.5 | 17.23 / 29.26 / 29.82 | 66 / 10 |
| 3.1.0 | Light | Kite Cove run | 505 | 28.6 | 34.39 / 66.45 / 68.92 | 120 / 120 |
| 3.1.1 | Light | Kite Cove run | 152 | 59.6 | 16.53 / 26.69 / 27.37 | 58 / 7 |
| 3.1.0 | Full | First loop | 948 | 22.6 | 43.90 / 60.98 / 73.27 | 120 / 120 |
| 3.1.1 | Full | First loop | 288 | 41.1 | 22.91 / 39.38 / 43.96 | 109 / 36 |
| 3.1.1 | Auto | First loop | 181 | 48.5 | 20.36 / 33.99 / 34.50 | 102 / 19 |
| 3.1.0 | Light | First loop | 643 | 26.2 | 37.19 / 62.78 / 82.82 | 120 / 120 |
| 3.1.1 | Light | First loop | 181 | 51.5 | 18.45 / 33.01 / 33.73 | 96 / 17 |
| 3.1.0 | Full | Silk Dragon | 1,264 | 18.1 | 53.66 / 83.72 / 83.91 | 120 / 120 |
| 3.1.1 | Full | Silk Dragon | 417 | 39.5 | 23.80 / 52.61 / 60.33 | 112 / 32 |
| 3.1.1 | Auto | Silk Dragon | 280 | 42.8 | 22.69 / 42.23 / 44.23 | 105 / 22 |
| 3.1.0 | Light | Silk Dragon | 892 | 21.7 | 45.78 / 72.06 / 74.00 | 120 / 120 |
| 3.1.1 | Light | Silk Dragon | 276 | 56.8 | 17.04 / 29.75 / 30.25 | 73 / 15 |

At 1280 × 960 and 1920 × 1080, reviewed separate HUD captures of the run, drone impact, inverted loop, water crossing with Magnet and Silk Dragon hit at Full, Light and Auto. At both sizes Auto showed Full on the opening frame and Light in the four later views. Both banks, the inverted runner, power timers and boss cue remained readable. Checked Pause and Options using exported resources on desktop.

The normal-clock [desktop replay](tests/desktop.gd) with dummy audio completed all 18 samples on an isolated X display. An earlier desktop session stopped collecting intervals during the Light pass. The repeat sampled Kite Cove, Mill Heart, Sky Fair, Sky Dock, Sea Glass and Light House at all three settings. Auto selected Light in all six with 37.6–57.6 updates per second. These short runs include scene and audio transitions. Desktop timings vary with host load and cannot predict Mali performance.

```bash
./games/jetbound/run.sh --resolution 1280x960 --disable-vsync --audio-driver Dummy --script tests/render_budget.gd
./games/jetbound/run.sh --resolution 1280x960 --disable-vsync --audio-driver Dummy --script tests/desktop.gd
for size in 1280x960 1920x1080; do
  CAPTURE_DIR="/tmp/jetbound-$size" ./games/jetbound/run.sh --resolution "$size" --disable-vsync --audio-driver Dummy --script tests/render_budget.gd
done
```

## Android build

Version 3.1.1 (code 5), arm64-v8a, landscape, immersive fullscreen. The [RG477V download](https://opensloparcade.com/g/jetbound/) uses the same package and development certificate as 3.1.0 for in-place updates. Verified the release engine, signature, offline permissions and 16 KB ZIP alignment. The exported scripts passed 1,269 console checks on desktop with the test harness supplied separately.

**RG477V measurements are pending.** No handheld was connected. For a repeatable comparison, enable Frame stats, run through the first Kite Cove loop, then pause. Record the active scenery and update timings for Full, Light and Auto. Installation, the physical 4.7-inch screen, built-in controls, audio latency, sleep and wake, external display, sustained FPS and thermals need device checks. Follow the [performance guide](../../dev_notes/RG477V_PERFORMANCE.md) with a cold start, varied routes and repeated boss sweeps after 10–15 minutes. Check 60 Hz and 120 Hz separately, record power and fan settings, then measure docked mode independently.

