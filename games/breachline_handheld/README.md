# Breachline Handheld

A native Godot 4.8 edition of Open Slop Arcade’s Breachline for the RG477V. The content baseline is the web game’s 1.4 campaign. This offline edition has its own local pilot record.

## Art direction

Start in the tracks of the ivory Vanguard, sight the gate cannon beyond the bend and watch the blast kick dirt across the road. Use the wedge glacis, ochre identification bands, exposed bogies and counter-rotating turret as the player's signature. The gold order marker is a diamond, enemy bearings are red arcs and relay status is cyan. Keep the middle 900 × 640 free of panels on the 1280 × 960 screen. Frame a 140–180 pixel tank, a 40 pixel trooper and the gun’s full reach. A wider display adds terrain on the flanks. Reserve tall condensed Barlow for headings and use full-width numerals for the instruments.

Breachline’s original lofts, chassis assemblies, outposts, surface atlas and authored road networks are the basis for native 3D meshes. Give them warm directional light from screen left, cool occlusion, painted edges, moving weapons, tire marks, dust and a short-lived flash on impact. Cut away foreground cover obscuring the vehicle. Check the gate and its fuel chain before carrying that balance into the frozen port and the dry uplands. Use the higher detail suspension for the turntable. Target 60 Hz. Scale the 3D scene before compromising warning shapes, targeting, type or control latency.

## First sortie

Run `./games/breachline_handheld/run.sh` from the repository root with Godot 4.8. Add `--full` to preview Vulkan Mobile. For Android, use the Anbernic RG477V arm64 export preset. Select Training for eight guided exercises. At Breaker Pass, break or hijack the cannon, secure the pad and stay close during the uplink. Knock out a turbine to expose the command center.

Press left or right at the title to switch between RG477V and Xbox labels. The button positions stay fixed. The Android build requires a controller.

| Action | RG477V | Keyboard |
| --- | --- | --- |
| Move, navigate | Left stick or D-pad | WASD or arrows |
| Aim | Right stick | U, I, O and M |
| Primary, secondary fire | R2, L2 | J, K |
| Automatic primary fire | L3 | R |
| Boost or jump | L1 | Space |
| First and second systems | R1, R3 | Q, E |
| Hack nearby device | Hold Y | Hold F |
| Change hull on a secured pad | X | C |
| Signal convoy | Select | G |
| Pause | Start | P |
| Select, back | B, A | Enter, Escape |

Release the right stick to let the gun track visible targets. Change aim assistance, aim-to-fire, steering, dead zone, vibration, instrument size and audio in Settings. Use L1 and R1 for tabs, Y on the map for the opening hull and X on cleared missions for contracts.

The 15 main assignments lead through Iron, Obsidian and Aegis. Clear Breaker Pass for the first Black Site. Finish both local assignments and drive over a violet cipher to open each classified recovery mission. Salvage the Ram, Nightjar and Seraph, develop seven research projects and master 17 weapons. Iron Tide cycles all three regions until you extract or lose your vehicle.

A suspended sortie keeps its original equipment. Choose **Suspend and return** in the pause menu. The game also checkpoints periodically, on loss of focus and during Android sleep. A second generation of the local save protects against interrupted writes. There is no network requirement, account or shared browser save.

## Rendering and performance

The Godot renderer combines mesh parts by pivot, instances rocks and foliage by region and keeps the terrain map for the active battlefield. Full uses native resolution with 2× MSAA. Auto steps down to 83% and 67% for the 3D layer under load, reduces foliage and suppresses impact lights and MSAA at the lowest tier. The HUD remains at display resolution. Performance starts at 67%. The simulation advances in fixed 1/60 second steps. Use the pause screen to inspect the current scale.

Desktop Vulkan Mobile previews covered 1280 × 960 Full, Ultra and Performance and 1920 × 1080 Auto. Checked the title, operation map, garage, research, Breaker Pass combat, desert and snow Black Sites, pause and results. The store screenshots and 30 fps trailer are from desktop Full. Software Vulkan timings for the opening engagement are diagnostics for this development machine.

| 1280 × 960, 180 frames on llvmpipe | Mean FPS | Median ms | p99 ms | Worst ms | Over 16.67 ms | Longest streak |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Full | 12.65 | 78.82 | 98.29 | 100.34 | 180 | 180 |
| Performance | 24.92 | 39.52 | 53.95 | 59.80 | 180 | 180 |

The handheld target is 60 Hz. Physical RG477V tests are pending, including sustained performance, trigger mapping, vibration, sleep and audio latency.

## Checks

Run from this directory. Use a fresh Linux data directory for captures.

```sh
godot --headless --import
godot --headless --script tests/check.gd
godot --headless --script tests/session.gd
godot --headless --script tests/sweep.gd
godot --headless --script tests/pilot.gd
godot --script tests/performance.gd -- --quality=performance
CAPTURE_DIR="$(mktemp -d)" XDG_DATA_HOME="$(mktemp -d)" godot --script tests/review.gd -- --quality=full
```

The checks exercise controller events, weapons, pilot progression, save recovery, all mission outcomes and the menu lifecycle. The sweep runs each opening. The scripted pilot uses movement and combat inputs to finish training, Breaker Pass and all nine Black Sites.

## Artwork, audio and tools

Open Slop Arcade created the original campaign, geometry, illustrations, score and radio calls for [Breachline](../breachline/README.md#artwork-and-audio). The original briefs cover the sunset tank illustration, terrain atlas, industrial score and Kestrel voice. This edition uses those supplied materials and converts the vehicle assemblies, lofts and mission data for Godot. Codex assisted with the port, materials, procedural sound effects, controller interface and tests. Barlow and Barlow Condensed are included under the [SIL Open Font License](art/Barlow-OFL-LICENSE.txt).
