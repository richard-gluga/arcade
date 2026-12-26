# Jetbound level design guide

**Make speed something the player earns.** A new player should see a way through. On the second run they should know exactly where a better jump, an earlier roll or a little braking would save time.

Use this guide for original courses in the Sunward Isles. Start with the brief, build one playable stretch, then extend the act. The measurements describe Kite Cove and Sun Strait on the current physics. Use them to judge scale and difficulty. Give each new place its own terrain, rhythm and landmarks.

[Open the illustrated guide and fill in a brief](../../build/dist/jetbound-level-guide.html) · [Rebuild the guide](README.md#level-design-tools)

## Authoring for version 3.1

The [3.1 campaign](DELUXE.md) has three acts per main world. Keep the two original courses as the opening and finale. Design a longer second act with a new escalation, a guardian and a reachable star gate. The hidden worlds have five acts. The original briefs and paired tests below remain useful for the first and last routes.

1. Keep save IDs stable. The launch sequence for the coast is 1, 21, 2. IDs 21–30 are second acts. IDs 31–35 and 36–40 belong to the hidden worlds. Use the [registry](scripts/journey.gd) functions `at`, `level`, `ordinal` and `combat` for navigation and encounters. Update totals, map pins, menu ranges, story transitions and storage validation together when expanding it.
2. Write second-act sequences in [passages.gd](scripts/deluxe/passages.gd) under CHAPTERS. D, L and E select the three variants of the local device. Give each a distinct approach and landing. [routes.gd](scripts/deluxe/routes.gd) defines the common sections and the older SCORE sequences used by revision 1 suspensions and the hidden worlds. Keep old geometry reproducible and select the layout through the registry’s revision function. Include an approach, a readable upper opportunity and a recoverable lower line. Start each pursuit at a flag and put the last hazard before the relief stretch. Leave acceleration room on both sides of every flag. Keep the pursuit front behind the player when running cleanly. Use the same wave position for collision, [scenery](scripts/deluxe/scenery.gd) and the HUD lead calculation. Show the time to contact at rest, even when the wall has fallen out of view.
3. Test rail takeoff, wall kicks, drop dashes, diagonal Air Dash, Gale's glide and Dot's extra jump against the normal route. Release either Down or Trick to cancel a drop dash. A Gale dive consumes a single Jump press. Keep a way through for Pip with empty hands. Avoid automatic launches in areas where the boss asks the player to crouch.
4. Give every main act three winged fragments on distinct playable lines. Inspect the generated footholds in `decorate`. Check the exact position with the [pickup tests](tests/beacons.gd). Keep star gates clear of low ceilings and active chases. Show rings and their prompts only in Story. The Up prompt takes priority over a checkpoint from 1,240 units before the ring through 440 units after it. Check it throughout the entry window on a fast route.
5. For new mechanics, put retained per-run state in the [skills](scripts/deluxe/skills.gd) or local state and file progress in the [journal](scripts/deluxe/journal.gd). Version or migrate old fields. Keep Practice and Arcade isolated from Story. Exercise unlocking, suspending and restarting through the [console](scripts/deluxe/console.gd).
6. Run the [3.1 checks](DELUXE.md#developer-checks) as well as the original tests. Review the HUD before extending a new art direction. Check full and light scenery, 4∶3 and 16∶9 layouts, live clock and fixed-step captures separately. Publish which tests ran and which hardware was present.

**Guardian design.** Give each second-act guardian an attack tied to the route. Use the same danger bounds and windup for the attack, arrows and meter. Test two wins from the final flag. Dodge and hit an exposed target on one run. On the other, dodge and press Trick in the final 240 ms to counter. Leave the world finale free to use its own movement puzzle. The [3.1 notes](POLISH.md) list all ten examples. Add regression cases in [polish.gd](tests/polish.gd) for the device approaches, gates and both strategies.

## Start with a brief

Copy this into the new act's design notes. Use a row for each section where the player makes a decision. Sketch the route in side view, including where a missed jump lands.

```text
- Act name and place in Pip's chase —
- First ten seconds — what moves, what draws the eye, first action
- Landmark, light, palette and a local detail that reacts to Pip —
- Skill the terrain teaches — first safe try / variation / final test
- Fastest line — which input earns speed, where it pays off
- Recovery — where a miss lands and how to regain speed
- Power-ups — where each box pays off and how to pass without it
- Finish — final challenge, safe run-out, transition to the next act

| X range | Cue | Coast | Middle | High | Merge or fall | Retry flag |
| --- | --- | --- | --- | --- | --- | --- |
|     |     |       |        |      |               |            |

- Proof — route times, retries, hits, missed inputs and fixes
- Views — build, renderer, resolution, actual quality, scenes checked
- Device — release build measurements or pending
```

**Example idea · Windbreak Orchard.** Wind bends fruit trees toward a terraced mill. The first gate teaches a roll on a flat approach. Later the upper mill race carries a boost across two flooded terraces. A missed jump drops Pip onto an irrigation deck, where a short hop reaches the next flag. The final crossing repeats the choice with a cracked deck. The bending trees show the wind direction without adding a new force to the physics.

## Plan the run

1. **Teach one move in safety.** Let the player see the cue, try the input and recover. A sluice stops an upright runner without costing a heart. The lamps and the roll hint explain the next attempt.
2. **Give speed a use.** Follow a precise input with room to accelerate, a sea arch, an elevated shortcut or a clean chain of pickups. Leave stretches where the player can enjoy going fast.
3. **Branch for a reason.** Let the coast reward short hops, vent timing and braking. Give the middle route wider catches and measured jumps. Pay for the high climb with a useful box, boost and a faster exit. Let a near miss drop one level where terrain permits.
4. **Vary the timing.** Change a landing height, alternate short and long gaps, or place a roll after a visible landing. A single repeating jump rhythm should eventually fail. Show the player enough track to make the correction at the speed they just earned.
5. **Combine and release.** Introduce breakaway planks singly before asking for two jumps in succession. Put a flag on safe ground before a demanding crossing. Finish with a recognizable landmark and space to read the result.

Kite Cove introduces each idea. Sun Strait adds paired loops, more vent timing, a double breakaway and Gale Ray. These are reference runs with ordinary inputs at 120 simulation steps per second. Sun Strait includes the encounter.

| Act | Finish X | Splits | Loops | Water gaps | Boxes | Coast | Middle | High |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Kite Cove | 52,000 | 2 | 3 | 6 | 9 | 59.65 s | 59.77 s | 54.84 s |
| Sun Strait | 63,520 | 3 | 4 | 8 | 12 | 83.57 s | 83.49 s | 76.60 s |

## Keep the world recognizable

Read the [visual brief](README.md#visual-brief), [art sources and import notes](ART.md), [arcade art direction](../../dev_notes/ART_DIRECTION.md) and [handheld guide](../../dev_notes/ANBERNIC_RG477V.md). Before extending a theme, play one representative section with the normal camera and HUD. Include the local landmark, a route choice, the busiest effect and the recovery after a miss.

| Layer | Keep consistent | Vary with the place |
| --- | --- | --- |
| Sky and distance | Painted 2D panorama, broad shapes, atmospheric color, slow parallax. Keep the center quiet. | Time of day, cloud shapes, silhouette and a distant version of a nearby landmark. Study the noon windmills and sunset balloons. |
| Islands and track | Crisp vector edges, bright turf, faceted rock, light from upper left and cool shadows. Draw from the same surface that supports the wheels. | Planting, falls, architecture and materials. Root plants in the soil. Make grass bend, pennants stream and water respond as Pip passes. |
| Player and path | Read the tangerine helmet and scarf first, amber sunstones second, next lip or hazard third. Pip is about 110 units tall at speed, 150 at rest. A stone is about 40. | Shape the gaps in the scenery around that route. Keep high contrast and sharp outlines for things the player can touch. |
| Light and motion | Cyan skate wake, gold wheel trace, four-point glints, short flashes on contact. Keep sparks behind the face and away from the next edge. | Reflections, spray, pollen or insects tied to local motion. Leave the jump readable with decorative effects off. |
| Instruments | Ink `#161736`, cream `#FFFBE7`, gold `#FFCC2D`, navy `#112245`, mint `#41FFE1`. Swept panels, sun diamonds, Noto Sans Display Black Italic and Bold. | Check the new name beside the act number, the pause card and the largest pickup hint. Preserve the central 1280 × 960 layout with about 30 units of inset. |

**Build the loop into the island.** [The first arch](../../build/dist/jetbound-preview/guide/arch-1-1.png) shows the turf continuing around the wheel path. In [coast.gd](scripts/coast.gd), wrap the bank texture at the running radius, thicken it at the foot and hide the join behind the foreground bank. Keep the opening clear for Pip and the ring of stones. Vary the shoulders with a waterfall, planted shelf or beacon that echoes the horizon. Check the entry, inverted pose and exit in motion.

**Make each warning readable by shape.** [A stopped runner](../../build/dist/jetbound-preview/guide/stop.png) sees the striped bar, arrow and ROLL sign. [Rolling under it](../../build/dist/jetbound-preview/guide/rolling.png) changes the lamps from amber to cyan. Solid decks have cool trim. [Unstable decks](../../build/dist/jetbound-preview/guide/buckling.png) have red trim, cracks and downward chevrons, then shake and shed chips. Vents bubble and flash an exclamation mark before erupting.

Reuse [ink.gd](scripts/ink.gd) for drawing primitives, [view.gd](scripts/view.gd) for layers and Pip, [harbor.gd](scripts/harbor.gd) for readable structures and [motion.gd](scripts/motion.gd) for effects. Record new sources, rights and import choices in [ART.md](ART.md). If a new place needs a story beat, use the opening's wordless sequence of action and reaction. Keep it skippable and the race clock still.

## Jump distances and timing

Design in world units. X grows right, Y grows down. Pip's position is wheel contact. [Race.step](scripts/race.gd) takes horizontal input, a fresh Jump press, Jump held, Down and optional Up. Preserve the same [physical controls](README.md#play) across acts. Both D-pad and left stick work. South or east jumps, Down or west rolls, and Up glides with Sky Sail.

**Flat-ground measurements.** Start on level ground, hold right, use no powers and land at the original height. Each Jump press counts as the first held tick. For charged jumps, release Down and press Jump on the following physics tick. Distances start at takeoff. The spring row starts at launch.

| Action | Initial speed | Rise | Horizontal travel | Air time |
| --- | ---: | ---: | ---: | ---: |
| Run, hold Jump 1 tick | 900 | 61 | 398 | 0.44 s |
| Run, hold Jump 20 ticks | 900 | 202 | 705 | 0.78 s |
| Run, full jump | 900 | 251 | 825 | 0.92 s |
| Three taps, full jump | 1,280 | 251 | 1,038 | 0.92 s |
| Six taps, full jump | 1,730 | 251 | 1,450 | 0.92 s |
| Spring, hold right | 760 | 551 | 1,213 | 1.36 s |

A 600-unit gap with takeoff 140 units before the lip leaves about 85 units of landing room on a full running jump. The 20-tick hop falls short. A six-tap launch can overshoot a short pier entirely. Account for slopes, air steering and height changes by replaying the actual approach. Leave margin for different takeoff points.

- **Jump.** Holding gives height. Releasing early cuts the ascent. The jump buffer is 0.12 s and walk-off grace is 0.09 s. Pip curls into a coral ball at takeoff and keeps spinning through the apex, loop jumps and jump rebounds. Springs, walk-offs and knockback use the extended pose.
- **Spin dash.** At rest or below 90 units/s, hold Down and tap Jump up to six times. Release Down to launch at 980, 1,130, 1,280, 1,430, 1,580 or 1,730 units/s on the flat. Holding Jump gives one press. Show six mint segments, gold at full charge, then the burst. Preserve braking and the option to carry the roll.
- **Pads and loops.** Ground pads send Pip right at 1,550, express pads at 1,770. A ground crossing at 720 or more enters a loop. Jumping detaches Pip, as does slowing below 340. Keep the base flat with an approach and clear exit. Existing radii span 215–285. Test entering slowly, at speed and jumping out.

## Build a three-way split

The first fork in [course.gd](scripts/course.gd) uses a flat stretch at Y 870. The yellow arrow points along the coast. The turquoise arrow invites a climb. A player can change their mind at the second step.

| Approach | Action | Result |
| --- | --- | --- |
| [Coast](../../build/dist/jetbound-preview/guide/low.png) | Stay low, hop the spikes and time the crossing. | A 20-tick hop rises about 202 units, just below the first middle deck at 215. A full jump can land on it. |
| [Middle](../../build/dist/jetbound-preview/guide/middle.png) | Climb both steps and run off the second. | A wide landing catches Pip. Jump across the break in the boardwalk. |
| [High](../../build/dist/jetbound-preview/guide/top.png) | Jump again from the second step. | The next climb is 186 units. Pick up Tide Ride, hit the boost and jump late for the next deck or the sluice roof. |

This fragment reconstructs the first fork relative to its start. Use it **inside a new course builder** after setting `hills` and any initial `ledges`. The existing `cove()` already contains these objects. Keep the surrounding ground level through the gate for this example.

```gdscript
var start := 11360.0
var ground := floor_y(start)
stairs(start, ground)
pier(start + 1560, ground - 215, 1060)
pier(start + 2960, ground - 243, 1380)
express(start + 1670, ground - 575, 1240, Power.TIDE)
pier(start + 3480, ground - 584, 940)

spikes.append(start + 1840)
gaps.append(Vector2(start + 2720, start + 3264))
vents.append(start + 3980)
gates.append(start + 4850)
```

Change the approach, payoff and exit for a new location. Test falling from the upper deck before and after the pad. A change in X also changes the vent phase. Recheck both early and late arrivals.

### Course data that affects play

| Author in the builder | What the engine does | What to check |
| --- | --- | --- |
| `hills` as increasing `Vector2(x, y)`, plus `title` and `finish` | `floor_y()` smooths between points. Spawn is currently fixed at (358, 680). | Start on a flat surface at the spawn height. Extend the track beyond the finish. Put gates, gaps and loops on suitable flats. |
| `loops` as `Vector2(base_x, radius)`, `pads` and `springs` as X positions | Pads and springs trigger on solid ground. Springs launch at (±760, −1640). | Check speed after a restart from rest. Keep drones away from compulsory landing points. |
| `stairs(x, ground_y)` | Adds a split sign 504 units before the climb and two decks rising 196 and 389 units above the ground. | Reserve sight lines before the sign. Add the middle and high landings yourself. |
| `ledges` as `Vector3(left, contact_y, width)` or `pier(x, y, width, fragile)` | Bare ledges look like islands. A pier returns its ledge index. Both catch descending players. A fragile pier breaks 0.78 s after contact and returns 3 s **from contact**. | Keep lower lanes visible. Land, stop, fall, return. Set initial ledges before appending any piers. |
| `express(x, y, width, skill)` | Places a stable deck, a box 400 units before its end and a boost 125 units before its end. | Leave room to land before the box, then verify the pad actually fires. |
| `gaps` as `Vector2(left, right)` | Water occupies the left edge up to the right edge, exclusive. The bank draws in 16-unit strips. Below 850 units the guide is one arc. At 850 or more it follows intermediate ledges in array order. | Align water edges to multiples of 16. For long gaps, enter piers left to right. Inspect every arc if lanes overlap. |
| `gates`, `spikes`, `vents` as X positions | A gate adds a 252-wide roof 445 above ground. Upright contact stops Pip. Spikes hurt even while rolling. Vents reach 296 high on a 2.8 s cycle. | Allow a grounded roll underneath or an earned roof landing. From a stop, Down plus forward recovers. Leave braking room before an active vent. |
| `bots` as `Vector3(home_x, patrol_radius, flight_height)` | Zero height is a crawler. Flyers bob ±53. Rolling, boosting and airborne attacks can break drones. A normal airborne hit can bounce Pip. | Check the patrol extremes, bounce trajectory and the same jump after the drone is gone. |
| `row(x, count)` and `checks` | Ground rows space stones 86 apart. Loops, decks, spikes and gaps already get guides. Flags activate by X even overhead and restore three hearts. Every 25 stones heals one missing heart. | Keep a single clear arc per landing. Check the route with stones collected. Put flags on dry ground with room to accelerate. |

**Retry from every flag.** A hit costs one heart and grants 1.6 s of protection. Falling or losing all three hearts returns Pip to the flag from rest with three hearts. The clock continues. Collected stones and defeated drones stay gone. Powers clear, crates restock and broken planks reset. A flag beyond the only useful box or bounce can strand the player. Always prove a route through from the flag without either.

## Place power-ups

The reference acts established the first six powers. Version 3 extends the set to ten. Place the reward where the next use is easy to anticipate. Compare the [sunset express approach](../../build/dist/jetbound-preview/guide/express.png) with the first fork. The deck and pad read the same even though the reward, light and approach differ.

| Skill and emblem | Effect | A useful placement |
| --- | --- | --- |
| Sun Guard · gold shield · 6 s | Ignores damage from enemies, spikes and vents. Falling into water still costs a retry. | A jump after an arch buys a safer passage through a crowded stretch. |
| Air Dash · blue arrows · 10 s | Tap Jump again in midair for a spinning burst at 2,040 units/s for 0.20 s in the facing direction. One use per flight, refreshed on landing. | Show a distant bonus deck with a lower catch. Check overshooting into the next gate. |
| Magnet · pink horseshoe · 8 s | Attracts stones within 365 units. | Offer a choice between a fast path and a full pickup arc. Keep the route legible when the stones fly away. |
| Storm Arc · violet bolt · 5 s | Automatically chains through up to three drones per strike. First reach 323, then 515 per link. Gale Ray is immune. | Arrange a staggered patrol. Keep the next platform reachable when all three drones disappear. |
| Tide Ride · blue wave · 6 s | Water supports Pip at track height while active. | Reward a climb with a low shortcut across the next inlet. Test expiry over water and the unpowered piers. |
| Sky Sail · green wing · 9 s | Hold Up while descending to cap fall speed at 158. Release to drop. | Reveal a distant shelf after a spring. Leave an ordinary landing underneath. |
| Updraft · twin arrows · 10 s | One extra jump before landing. | A high shortcut with an exit below it. |
| Phase · linked rings · 8 s | Ignore gate collisions. | A sluice where maintaining full speed opens another line. |
| Bubble · pearl · 15 s | Absorb one hit. | Teach a new hazard after a checkpoint. |
| Comet · fireball · 8 s | Rolling breaks nearby drones. | A patrol before a climbing section. |

Use `box(Power.DASH, x)` on ground or pass a ledge index as the third argument. The case floats about 80 units above its base. Give every box a unique X, even on different decks. The save uses X to identify opened crates. Distinct skills stack, repeats refresh the timer, and pause freezes the simulation.

Keep [powers.gd](scripts/powers.gd), the original six cells of [skills.svg](art/skills.svg) and four extra emblems in [ink.gd](scripts/ink.gd), pickup effects, pause hints and timers in the same order. Use the same symbol in every view. Existing saved timers use those numeric IDs.

## Maintain the original act pairs

1. **Append to the [registry](scripts/journey.gd).** Each row holds two act titles, a location name, a shared file stem and a boss name. Keep existing IDs stable. The first two IDs use the original [coast course](scripts/course.gd). The others load a pair of acts from [scripts/levels](scripts/levels). Check the selector, long titles, record slots, next destination and the special final result in [hud.gd](scripts/hud.gd).
2. **Build both paths through the location.** Extend [stage.gd](scripts/stage.gd) for absolute terrain points or [trail.gd](scripts/trail.gd) for connected sections. Use `second` to pick the layout. Record each fork’s start and return. Keep the lower path survivable from a standstill after a missed jump. Account for horizontal travel in moving deck bounds in [race.gd](scripts/race.gd) and [view.gd](scripts/view.gd).
3. **Make the same motion visible and playable.** Put deck geometry in `surface`, enemy motion in `enemy_position`, and mechanism updates in `tick` and `hazards`. Use simulation time. The matching script in [scripts/sets](scripts/sets) extends [region.gd](scripts/region.gd) and draws these same positions. Load the matching PNG from [art/worlds](art/worlds) and record the palette, materials and art sources in [ART.md](ART.md).
4. **Finish the pair.** The even act starts its encounter 1,330 units before the banner. Set the arena floor, final flag, objective hint, attack warnings, `encounter` and boss drawing together. Test the win from rest without a crate. Supply the opening and handoff in the set’s `scene` function. Check [story.gd](scripts/story.gd) and [game.gd](scripts/game.gd) when changing the ending.
5. **Keep saved data compatible.** Use `r.local` for serializable device and boss state. A run references pickup, drone, loop and ledge indices, crate X positions and checkpoint coordinates. Bump the affected act’s revision in the registry if those cease to match. Check compatible records, suspended play, cleared results and the sound preference. Never use a player profile for tests.
6. **Extend the tests.** Add decisions to [tour.gd](tests/tour.gd) and mechanism checks to [balance.gd](tests/balance.gd). Keep the original Level 1 replays. Update [journey.gd](tests/journey.gd) when moving the finale. Review the captures and record the choices and measured times in [EXPANSION.md](EXPANSION.md).

## Verify the act

Run from the arcade root with Godot 4.8. Substitute the level number for 2 in the focused checks. Remove `LEVEL=2` from the balance run to test every expansion act. The gallery captures actual replay frames. Use the live run separately to see animation and the timing of cues.

```bash
LEVEL=2 STRICT=1 ./games/jetbound/run.sh --headless --script tests/balance.gd
LEVEL=2 CAPTURE_DIR=/tmp/level-4by3 ./games/jetbound/run.sh --resolution 1280x960 --script tests/gallery.gd
LEVEL=2 CAPTURE_DIR=/tmp/level-wide ./games/jetbound/run.sh --resolution 1920x1080 --script tests/gallery.gd
./games/jetbound/run.sh --headless --script tests/journey.gd
./games/jetbound/run.sh --headless --script tests/playthrough.gd
./games/jetbound/run.sh --resolution 1280x960 --script tests/campaign_live.gd
```

Use Level 1 as the baseline for timing, control response and visual comparison.

```bash
./games/jetbound/run.sh --headless --script tests/play.gd
./games/jetbound/run.sh --resolution 1280x960 --script tests/routes.gd
CAPTURE_DIR=/tmp/routes-4by3 ./games/jetbound/run.sh --resolution 1280x960 --script tests/routes.gd
CAPTURE_DIR=/tmp/routes-wide ./games/jetbound/run.sh --resolution 1920x1080 --script tests/routes.gd
```

### Gameplay checks

- [ ] Replay the coast, middle and high routes with ordinary inputs. All three finish without retries. Confirm each fork with landing positions. The current automatic height check samples only the first split.
- [ ] Keep a clean high run possible without a hit or gate jam. The reference test requires it to beat both alternatives by **more than two seconds**. Check every boost deck and verify an actual launch at speed. The current test checks deck contact.
- [ ] The current high replay reaches every loop and box and all six original skills. If a design puts mutually exclusive rewards on separate paths, demonstrate the same coverage across the replays.
- [ ] Repeat forward plus Jump every 24 and 36 ticks (0.20 and 0.30 s). Repeat with automatic rolls at gates. Watch where each fails. A good failure shows the player where to brake, roll or change the jump.
- [ ] Also try one- and six-tap launches, early and late jumps, a missed upper landing, a stopped gate, a crumbling pier, a late vent and power expiry. Let a skilled player preserve momentum. Move the cue or the landing if the only solution is knowing a hidden hazard in advance.
- [ ] Retry from each flag and test a suspended run during a loop, a charge, an active power and a collapsing pier. Check pause, resume, Android Back, act switching, completion and best times. Use an isolated test profile.

### Visual and device checks

- [ ] Inspect the approach, peak action and recovery at fixed full detail. Review the HUD, route split, inverted loop, jump spin, six-charge release, busiest pickup overlap, warning, fall and finish. Use the [additional replay commands](README.md#implementation-and-checks) for arches, abilities and the opening.
- [ ] Review 1280 × 960 first at approximately 4.7 inches, then 1920 × 1080. Widescreen adds scenery to the sides. Make every decision readable within 4∶3. Check the normal-speed sequence separately from stills.
- [ ] Keep the 120 Hz simulation independent of the 60 FPS rendering goal (16.67 ms). Use Godot Mobile on Vulkan, native 2D, no 2D MSAA or HDR. Cull offscreen detail. Reuse the halo texture, bounded trails and short bursts. If profiling calls for cuts, reduce gulls, foam and incidental particles first. Preserve contact edges, signs, player silhouette, hit feedback and depth.
- [ ] Record the actual renderer, quality and views inspected. Separate desktop previews from release measurements on the RG477V. Follow the [performance procedure](../../dev_notes/RG477V_PERFORMANCE.md) for cold start, sustained play, frame pacing, heat, sleep and resume. Mark hardware checks pending when unavailable.

Record new art choices, measured times, misses and remaining issues in the [game README](README.md) or a linked act brief. Update the shared measurements here if the movement rules change.
