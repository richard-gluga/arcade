# Two Flashes Home · build notes

[45-second gameplay preview](../../build/dist/jetbound-preview/Two-Flashes-Home.mp4) · [Full-size gallery](../../build/dist/jetbound-preview/campaign/index.html) · [Replay log](../../build/dist/jetbound-campaign-checks.txt) · [Level briefs](CAMPAIGN.md) · [Building a course](LEVEL_DESIGN.md)

Each entry records a pair of acts in play order. Times are seconds for lower, middle and express input replays, including the encounter in even acts. Replays use the real 120 Hz simulation. The lower and middle pilots may take damage or stop at a gate. Express must complete cleanly with no gate stops and beat both by over two seconds. All three must finish without a retry. The game also faces repeated jumps every 24 and 36 ticks. Tests cover upright running, automatic rolling at gates and automatic rolling after a six-tap launch. We restart from each flag with empty powers to check the next stretch.

The visual checks use full detail in Godot 4.8 Forward Mobile on desktop Vulkan llvmpipe. Captures at 1280 × 960 and 1920 × 1080 use the game scene and live HUD during the same input runs. These are automated playthroughs and visual reviews. Human playtesting and sustained frame pacing on an RG477V remain open.

Each set has an original panorama in [art/worlds](art/worlds) made with built-in ImageGen. The prompt and the PNG share a filename stem. The foreground track, mechanisms, actors and chapter animation are rendered separately.

## 02 · Windbreak Orchard

[Fruit Run and Mill Race](campaign/02-windbreak-orchard.md) · [Orchard panorama](campaign/paint/orchard.md)

Citrus crowns grow over the mill wheel. Cream spokes and orange buckets turn inside the running surface. The second act warms to amber. A striped linkage raises the first ramp. The press reuses that stripe and opens its brass catch when fed. Separated the first flag and roll sign, eased the landing beyond a vent and gave the player recovery time after each hit on Marmalade.

| Act | Lower | Middle | Express |
| --- | ---: | ---: | ---: |
| 03 | 62.83 | 65.38 | 56.74 |
| 04 | 75.92 | 76.18 | 68.90 |

## 03 · Lantern Reef

[Level brief](campaign/03-lantern-reef.md) · [Panorama](campaign/paint/reef.md)

Coral fans brace the glass loop and a shoal circles inside it. Brass frames and mint chevrons pick the bubble grates out of the water. Bell Deep shifts to cobalt. The pressure gauge tracks platform height. A Needlefish could bounce a rider off the last double crossing, so its patrol moved above the landing arc. Bathys cycles through three intake heights.

| Act | Lower | Middle | Express |
| --- | ---: | ---: | ---: |
| 05 | 66.77 | 66.96 | 62.15 |
| 06 | 86.65 | 87.58 | 81.27 |

## 04 · Cinder Line

[Level brief](campaign/04-cinder-line.md) · [Panorama](campaign/paint/cinder.md)

Jade cars pass fixed sleepers above a glowing iron trestle. A piston drives the foundry loop. A white cloud and a mint coupling mark the Iron Ram opening. Removed a gate from inside the car transfer. Checked relative travel, takeoff and save continuity at four speeds including reverse. Capped the horizontal speed contributed by a moving car at 130 forward and 100 backward.

A six-tap launch plus a jump every 36 ticks and automatic rolling could clear Ash Spur with one retry. A flier gave the early jump an extra rebound. Moved it above the run-in and widened the molten channel from 512 to 608 units after grid alignment. Both repeated-jump patterns now miss this crossing after a six-tap launch. Rechecked the landing, the preceding flag and the three route times. See the [takeoff](../../build/dist/jetbound-preview/campaign/1280x960/07-x17400.png) and [widescreen landing](../../build/dist/jetbound-preview/campaign/1920x1080/07-x18280.png).

| Act | Lower | Middle | Express |
| --- | ---: | ---: | ---: |
| 07 | 68.92 | 69.61 | 64.09 |
| 08 | 85.87 | 88.62 | 81.80 |

## 05 · Paper Moon

[Level brief](campaign/05-paper-moon.md) · [Panorama](campaign/paint/paper.md)

Warm festival lanterns give way to violet roof tiles. Folded paper covers the gate roofs and loop. A fan only supports Pip after the top edge turns white. Raised the middle row and tested short hops off the first fan. Kept the diving birds above long pier transfers. The Silk Dragon moves its jaw under the next string.

| Act | Lower | Middle | Express |
| --- | ---: | ---: | ---: |
| 09 | 69.64 | 71.71 | 65.34 |
| 10 | 87.78 | 87.86 | 80.91 |

## 06 · Rainbell Wood

[Level brief](campaign/06-rainbell-wood.md) · [Panorama](campaign/paint/wood.md)

Rain and the mossy root give way to a blue hollow. Blue caps shed beads on release. After Pip repairs the fin, his shorter scarf and Gale’s red wrap persist. Allowed a 0.12 s jump buffer before contact and 0.092 s of compression. Checked held input, buffered input and two timed presses. Lengthened the runout, made room to brake before the paired caps and lowered Hushwing’s high target to clear the HUD.

| Act | Lower | Middle | Express |
| --- | ---: | ---: | ---: |
| 11 | 66.31 | 67.44 | 63.31 |
| 12 | 85.40 | 86.69 | 82.52 |

## 07 · Hourglass Sea

[Level brief](campaign/07-hourglass-sea.md) · [Panorama](campaign/paint/sand.md)

Sails cross layered orange dunes as the hourglass sinks toward the sunset. Turquoise teeth and triple arrows distinguish the glazed surface. Tested 719, 720, 721 and 1,730 units per second with braking. Moved the spikes back from a tunnel exit and kept a sail patrol clear of the oasis landing. Keelbreaker locks its fin at the anchor. Jump while the red arc fills.

| Act | Lower | Middle | Express |
| --- | ---: | ---: | ---: |
| 13 | 72.45 | 71.93 | 66.43 |
| 14 | 89.44 | 88.58 | 82.40 |

## 08 · Prism Reach

[Level brief](campaign/08-prism-reach.md) · [Panorama](campaign/paint/prism.md)

Aurora light reflects off a glacier loop cut into a frozen waterfall. Compared the active edge and inactive dashes in grayscale before building the second view. A lower prism in Star Lens makes it possible to leave the high beam alone. Added runout after the switch. Only the brass ibex leaves snow prints.

| Act | Lower | Middle | Express |
| --- | ---: | ---: | ---: |
| 15 | 74.39 | 74.01 | 66.87 |
| 16 | 88.73 | 88.58 | 82.45 |

## 09 · Tempest Fleet

[Level brief](campaign/09-tempest-fleet.md) · [Panorama](campaign/paint/storm.md)

Warm windows sit beneath a graphite airship rib. The first harmless rail demonstrates the rising ceramic rings and local sparks. White bars mark the insulated deck. Adjusted the live contact to spare skaters below, moved the upper conductor and checked both a standing escape with the drones disabled and a restore immediately before discharge. Thunderhead requires a landing on the moving wooden deck.

| Act | Lower | Middle | Express |
| --- | ---: | ---: | ---: |
| 17 | 71.54 | 71.39 | 67.49 |
| 18 | 88.26 | 88.46 | 84.11 |

## 10 · The Dawn Engine

[Level brief](campaign/10-the-dawn-engine.md) · [Panorama](campaign/paint/dawn.md)

The tower starts in shade. The brass and enamel armillary lights up above the bay as the upper route comes into view. Roll to raise the next stair. Running off the last shelf keeps the gate approach clear. After the second ring the upper ledge remains available. Verified an unpowered delivery, a six-tap delivery, a missed jump and recovery, a save between rings, a clear saved before the twelve-second ending and the same result after skipping it.

| Act | Lower | Middle | Express |
| --- | ---: | ---: | ---: |
| 19 | 72.26 | 70.37 | 67.32 |
| 20 | 87.01 | 86.48 | 82.37 |

## Scale and route coverage

The finish coordinate measures horizontal course length in the same units as the original design guide. It excludes the distance added by climbing or circling a loop. Enemies count placed patrols and exclude bosses. Some new routes run longer to make room for the third split and moving surfaces. Mill Race’s express route is quicker than Sun Strait’s despite its longer track.

| Act | Finish X | Splits | Gaps | Loops | Enemies | Crates | Flags |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 01 Kite Cove | 52,000 | 2 | 6 | 3 | 23 | 9 | 11 |
| 02 Sun Strait | 63,520 | 3 | 8 | 4 | 31 | 12 | 15 |
| 03 Fruit Run | 56,500 | 3 | 8 | 3 | 27 | 10 | 10 |
| 04 Mill Race | 64,640 | 3 | 8 | 4 | 38 | 13 | 13 |
| 05 Pearl Bay | 61,274 | 3 | 7 | 3 | 26 | 9 | 7 |
| 06 Bell Deep | 70,109 | 3 | 6 | 4 | 28 | 11 | 9 |
| 07 Ash Spur | 63,028 | 3 | 7 | 3 | 26 | 9 | 6 |
| 08 Kiln Pass | 73,066 | 3 | 8 | 4 | 31 | 10 | 8 |
| 09 Fan Alley | 63,305 | 3 | 9 | 3 | 30 | 9 | 7 |
| 10 Sky Fair | 74,245 | 3 | 9 | 4 | 33 | 11 | 9 |
| 11 Dew Drop | 60,574 | 3 | 7 | 3 | 25 | 9 | 7 |
| 12 Bell Root | 74,882 | 3 | 8 | 4 | 29 | 10 | 9 |
| 13 Sail Flats | 64,169 | 3 | 8 | 3 | 31 | 9 | 7 |
| 14 Sand Dial | 73,666 | 3 | 7 | 4 | 35 | 10 | 9 |
| 15 Blue Ice | 64,672 | 3 | 8 | 3 | 30 | 9 | 7 |
| 16 Star Lens | 73,063 | 3 | 7 | 4 | 31 | 9 | 9 |
| 17 Mast Walk | 65,317 | 3 | 7 | 3 | 28 | 9 | 8 |
| 18 Eye Wall | 75,750 | 3 | 8 | 4 | 29 | 9 | 9 |
| 19 Halo Rise | 65,414 | 3 | 8 | 3 | 30 | 9 | 7 |
| 20 First Light | 77,580 | 3 | 9 | 4 | 33 | 10 | 10 |

## Verification scope

- **Controls and balance.** The six Level 1 results match the pre-expansion test output. In 54 more replays the fastest line cleared every loop and express pad. Its lead over the faster alternative ranged from 2.88 to 7.14 seconds. A human player may find quicker routes. A slower line can take damage, lose speed at a gate and finish successfully.
- **Recovery.** Each of the 151 new flags was tested for forward progress after a restart. Each new encounter also ran from the last flag without a power, with initial waits of 0, 0.47 and 1.31 seconds. All 27 runs cleared. Contact tests covered all 175 new crates and all six skills in each act. The three replay lines together reach every crate. The tests compare restored and uninterrupted motion on an active mechanism in each act and during all nine fights.
- **Saving.** A test profile made in the old game resumed inside a Sun Strait loop with its original records and audio preference. The new test also loads each act, checks the chapter selector, loses focus, skips the opening and verifies that the final result survives reloading. Test scripts use disposable profiles.
- **Export.** The optimized APK’s compiled scripts and assets ran in a desktop Godot process with the three controller test scripts added separately. [The continuous test](tests/playthrough.gd) follows the express routes, hands the finish to the game, checks the saved record before each exit animation, advances through results with Jump and verifies the return to Kite Cove. Android’s activity and physical inputs still need a device.
- **Visual review.** At fixed full detail we checked the opening, live input replays with the HUD, route decisions, inverted loops, enemy or boss cues, clear cards and handoffs at both desktop sizes. Checked the final two-digit selector and ending at both widths. The [art notes](ART.md#two-flashes-home) links to the nine game paintings and prompts.
- **Timing.** A separate 1280 × 960 run on Vulkan llvmpipe sampled 276 simulation ticks per act and played the full ending. The software renderer produced 17–49 draws per sample and 580 during the ending. It was slow. The silent video was recorded with a fixed 60 FPS time step. Neither run establishes handheld performance. Check frame pacing, controls, audio, sleep, heat and the expanded view on [the RG477V](../../dev_notes/RG477V_PERFORMANCE.md).
