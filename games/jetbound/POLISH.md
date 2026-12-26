# Jetbound 3.1 · Gameplay review and verification

25 December 2026 · Godot 4.8 · Android version 3.1.0, code 4

[Optimized test APK](../../build/dist/jetbound-rg477v-release.apk) · [Source ZIP](../../build/dist/jetbound-source.zip) · [Test results](../../build/dist/jetbound31-checks.txt) · [Original 3.0 review](../../build/dist/jetbound-review/README.md) · [Reproduction commands](DELUXE.md#developer-checks)

**Returning players** can continue a suspended 3.0 act on its original terrain. Start the act again to play its revised route. The update keeps clears, unlocks and prior times on file. It starts a separate set of best times, ghosts and Boss Rush totals because the timing and courses changed. Where the atlas shows a time, it labels a previous best as “3.0 best” until you set a new one.

## The twelve findings

| Review item | What changed | How it was checked |
| --- | --- | --- |
| 1 · Accidental menu selection | Release the D-pad or stick before navigating a new page. Replacing a file, switching away from an unfinished act and restarting a run default to the safe option. The other option takes a fresh 0.8-second hold of Jump. | Synthetic D-pad and analog events, held directions on Pause and Results, short presses, app interruption, cancellation, deliberate replacement and Boss Rush reset. [Hold screen](../../build/dist/jetbound-preview/polish/replace.png) |
| 2 · Lost progress | The [Story atlas](../../build/dist/jetbound-preview/polish/atlas.png) shows Resume and the saved time. Selecting it restores the run paused. | Compared the full snapshot in memory and on disk after going through the map. The original test retained its 34.17 seconds and checkpoint at 29,520. |
| 3 · Time Attack drift | In play, the race clock, hazards, moving surfaces and ghost recording start together on the first horizontal, Down or Jump input. | Replayed the same 6,581 inputs after 17 waits from zero to four seconds. Every run reached the same finish in 54.84 seconds with zero hits or retries. The regression suite also compares whole finish snapshots. |
| 4 · Gale’s dive | The dive consumes its own Jump press once. A separate late press can still queue a jump. | Early and late dives landed without bouncing. A fresh button press during the descent triggered the intended jump. |
| 5 · Star gates | Only Story has live rings. The [Up prompt](../../build/dist/jetbound-preview/polish/entry.png) takes priority over the nearby flag and disappears once used. | On route 2 all ten prompts appeared at least 1.19 seconds before first contact and remained visible throughout contact. Checked entry in Story and suppression in five other modes. |
| 6 · Scoring | A [failed contract](../../build/dist/jetbound-preview/polish/retry.png) repeats the goal, selects Retry and awards no record or grade. Only distinct trick landings at least 320 units apart build the chain. The goal uses the highest chain reached. Assist preserves clears but disables medals and records for the run. | Cleared and saved all 40 contracts using Pip. Tested failure, repeated tricks at spawn and switching Assist off before the finish. |
| 7 · Remapping | Leaving Controls, system Back and loss of focus cancel pending input capture. | Sent the Android Back notification on desktop, then a key press. Bindings stayed unchanged. |
| 8 · Repeated routes | Rebuilt all ten second acts around three variations of a local device. Replaced repeated stretches with a choice of approach, elevation and landing. | Reached all 30 device variants through played approaches and tested every checkpoint in the second acts and hidden worlds. |
| 9 · Boss variety | World finales use their own mechanics throughout. The second acts and two hidden guardians combine directed attacks with an optional Trick counter. Only the two hidden fights retain a short shield break at two health. | Each of the 12 counterable guardians fell with and without counters. On route 2 the shared dodge sequences occupied zero seconds of the ten Story finales, down from 171.5 seconds. |
| 10 · Pursuit distance | The chase wall follows the collision front and can disappear offscreen. LEAD estimates the time until contact if you stop. | Reviewed Breakwater with [room to spare](../../build/dist/jetbound-preview/polish/lead.png) and [the wave closing in](../../build/dist/jetbound-preview/polish/chase.png). Both show the same stretch after different inputs. |
| 11 · Drop dash | Keep Down and Trick held until landing to launch. Releasing either cancels the charge. | Tested both releases, short and full charges, and a held landing. |
| 12 · Automatic demo | The 17-second Kite Cove run plays recorded jump and roll inputs using ordinary physics. | Zero hits and zero retries, down from five hits. The courier passed 16,000 units. |

## Routes and guardians

The first encounter with a device introduces its input. Later variants add a landing decision or an obstacle underneath. In the arena, dodge the attack and tap **Trick** once in the final 240 ms when the bar turns gold. A normal hit during the opening after a dodge also works.

| Second act | Fast route | Guardian |
| --- | --- | --- |
| Breakwater | Roll across the blue strip and [ride the crest](../../build/dist/jetbound-preview/polish/21-device.png). | Riptide sends breakers, then pulls you toward a whirlpool. |
| Mill Heart | Ride one hinged lift or stay curled for the next. | [Peeler](../../build/dist/jetbound-preview/polish/22-guardian.png) alternates an overhead press and a fin aimed at your position. |
| Deep City | Jump from the rising bubble grates. | Siphon pulls toward the center, then sends a low wave. |
| Runaway | Transfer between freight cars moving in opposite directions. | Clinker leaves a gap in the steam jets and lowers a press. |
| Lantern Sky | Brush the tassel to unfold the next fan. | Kite Fox sends a high sweep and a targeted bolt. |
| Hollow Rain | Jump on the caps to reach the canopy. | Morel mixes thorn jumps with a pull toward the center. |
| Buried Sun | Carry speed across glass or take the trough below. | Scarab targets the last position before sending ground spikes. |
| Whiteout | Hit the prism to change which bridge takes your weight. | Rime marks a safe mirror, then pulls you away from safety. |
| Crosswind | Board the hanging wooden spars for shelter from lightning. | Gust alternates aimed lightning with a high sweep. |
| Zenith | Roll the brass switch to raise a staircase of gears. | Dial combines low cogs, a mirror and a steam corridor. |

### Gallery

The columns show an approach, the device in motion and the guardian’s counter window. These are desktop captures with scripted inputs. The test starts near the devices and uses the last checkpoint to reach the fights.

![Breakwater, Mill Heart, Deep City and Runaway](../../build/dist/jetbound-preview/polish/full0.png)
![Lantern Sky, Hollow Rain, Buried Sun and Whiteout](../../build/dist/jetbound-preview/polish/full1.png)
![Crosswind, Zenith, atlas, chase, star gate, confirmation and results](../../build/dist/jetbound-preview/polish/full2.png)

[1280 × 960 light](../../build/dist/jetbound-preview/polish/light0.png) · [1920 × 1080 full](../../build/dist/jetbound-preview/polish/wide0.png) · [1920 × 1080 light](../../build/dist/jetbound-preview/polish/wide-light0.png)

## Balance and compatibility

| Pip route | Mean opening | Mean second act | Mean finale | All 30 Story acts | All 10 bonus acts |
| --- | ---: | ---: | ---: | ---: | ---: |
| Route 0 | 68.4 s | 238.5 s | 85.5 s | 65 min 25 s | 25 min 25 s |
| Route 2 | 63.5 s | 234.1 s | 80.3 s | 62 min 59 s | 24 min 53 s |

The faster Story replay took 72 min 48 s in 3.0. Removing repeated sections and interruptions reduced that by about ten minutes. The middle acts still account for about 62% of the faster route. These are uninterrupted simulation times. They exclude menus, optional flights, story scenes and time spent learning the game. A continuous run opened and skipped all 18 transitions and reached the credits.

- Two standard Pip routes, two Hard Pip routes and one route each for Gale and Dot completed all 40 acts, for 240 clears. All 283 checkpoint starts in acts 21–40 reached the next flag or finish from rest. All 90 fragments and ten gates were reachable. Some pickups were tested with isolated approaches.
- The two route surveys checked 2,108 serialized snapshots. A separate compatibility run used the archived 3.0 source to generate a mid-act snapshot for each of the 40 acts. Every snapshot restored exactly and the automated player finished all 40 in 3.1. Test profiles were isolated from player data.
- [Regression tests](tests/polish.gd) passed 148 checks. [Contracts](tests/contracts.gd) passed 40, [console tests](tests/check_console.gd) passed 1,033 and [movement tests](tests/moves.gd) passed 61. The console tests include all ten star flights and the twelve-fight Boss Rush.

## Display and build limits

On desktop, Godot 4.8 used the Mobile renderer with Vulkan on Mesa llvmpipe. Reviewed all ten second acts at 1280 × 960 with full scenery and the HUD visible. The 1280 × 960 light pass and both 1920 × 1080 passes sampled Breakwater, Runaway, Whiteout and Crosswind. Light captures used the large HUD and reduced flashes. The review also covered the atlas, save confirmation, chase, star gate and failed challenge.

The normal-clock desktop test sampled Kite Cove, Mill Heart, Sky Fair, Sky Dock, Sea Glass and Light House at 1280 × 960 with both scenery settings. Software rendering was slow. Median update intervals ranged from 123 to 409 ms at full detail and 54 to 313 ms on light. These short samples exercised frame reporting and audio playback state with a dummy output driver. They cannot establish handheld frame rates or sound quality.

The debug and optimized arm64 APKs passed signature, ZIP and 16 KB alignment checks. Both use the same local testing certificate as 3.0. Android’s resource inspector still warns about Godot’s separate themed icon path. The embedded adaptive icon contains its foreground, background and monochrome entries. The exported scripts were exercised on desktop from the optimized APK with the test harness supplied separately.

**Hardware checks remain open.** No RG477V was connected. Follow the [handheld procedure](../../dev_notes/RG477V_PERFORMANCE.md) for installation over 3.0, physical controls, sleep and wake, audio, latency, sustained frame pacing and temperatures at 60 Hz and 120 Hz, then repeat docked. Human playtesting should check route recall, counter timing and whether the longer second acts earn their length.
