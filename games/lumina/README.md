# LUMINA: Prism Flow

A music-driven puzzle game for the Anbernic RG477V and Linux, built with Godot 4.8 Mobile. Each realm has its own landscape and musical arrangement. Clearing lines brings in new musical layers. At half charge, use **L2** or **E** to slow gravity and multiply clear points by 2.5 during Overdrive.

## Building a streak

Clear at least one row with each piece to keep a streak going. Watch the five segments under **Next** for the current streak and the bonus on your next clear. A double, triple or quad advances the streak by one piece. Holding a piece is safe. Locking one without clearing a row resets the streak, even on a zero-line T-spin.

| Multiplier | How to earn it | How long it lasts |
| --- | --- | --- |
| Score | At 5,000, 20,000, 50,000 and 100,000 points, the four diamonds light up for 1.25×, 1.5×, 1.75× and 2×. | Rest of the run |
| Streak | The first through fifth consecutive clears pay 1×, 1.5×, 2×, 2.5× and 3×. Longer streaks keep 3×. | Until a piece fails to clear |
| Back-to-back | A quad or T-spin line clear following another earns 1.5× on its base points. Setup pieces that clear nothing are fine. | Until an ordinary single, double or triple |
| Overdrive | Activate at 50% charge or more for 2.5×. | Until the timer runs out |

The game applies back-to-back first, adds 50 points per streak link and 2,000 for an empty board, then multiplies by level, score, streak and Overdrive. It rounds once. For example, three consecutive singles at level one pay 100, 225 and 400 points before other bonuses. A score threshold reached by a clear applies to later clears. Drop points and stage awards stay flat. A T-spin without lines keeps its existing level and Overdrive scoring.

Four rows is the most a standard piece can clear. Save a straight piece for a quad at the end of a streak, or leave a four-row well open for a back-to-back bonus. Results show the longest streak and total quads. Older checkpoints retain their current streak and score tier. They have no earlier quad count or streak history.

## Art direction

The board sits in the middle of a trance concert. The music and lights build together over eight bars, opening into wide laser fans and settling back into a quieter orbit. Keep the largest movements out to the sides so players can read the next move through a long run.

- **Composition.** Keep the 10 × 20 well centered with 40-pixel cells at 1280 × 960. Reveal the entry rows above the top line during spawn. Leave the main landmark visible between Hold and Score. Place secondary details beyond Next. A wider screen reveals more of each scene horizontally and keeps the HUD centered.
- **Pieces.** Give each shape a polished glass face, a light-catching bevel and a darker foot. Join adjacent faces of the same color while retaining fine cell seams. Reflections move with the music. The falling piece leans into turns, glows white at the edge and warms to gold as it locks. Hollow cells and chevrons mark the landing position.
- **Depth.** A dark [glass well](shaders/board_glass.gdshader) has moving edge lights, nested reflections and a slowly turning eightfold pattern under the grid. Locks send a ripple from the contact point. Clearing rows spins the glass fragments out, starting at the center. Keep points, rank and unlock messages to the left.
- **Music.** Each realm sets its own orbital geometry, tilt, ribbon spacing and palette. The light patterns blend as the scenery dissolves. Bass drives the moving beams, higher notes lift the ribbons and Overdrive widens the sweeps. A quiet kick and arpeggio establish the pulse early in a run. The clock keeps running when muted.
- **Streaks.** Mint segments turn gold at 3×. As score and streak rise, the moving beams sweep wider, lights chase around the rings and the stars stretch into trails. The same buildup opens the synth filter, adds offbeat hats, drum fills and lead responses, and contributes up to 16 BPM above the realm tempo. Overdrive adds another 6 BPM. These changes leave gravity and lock delay alone.
- **Quads and perfect clears.** A two-second gold medal between Hold and Score keeps the payout above the stage bonus, rank and unlock messages. A winning quad puts the medal above the victory panel. The star field becomes two staggered pairs of fireworks behind the HUD. The well and spawn area stay clear. Reduced Motion keeps a stationary medal and streak meter with the same score information.
- **Clear sounds.** Each successive clear starts higher in the realm’s chord. The fifth clear, a perfect clear or a stage win adds a two-note finish to the phrase. Earning several of these at once plays the finish once. A quad already has its own bass hit and run of notes in time with the track.
- **Reduced Motion.** Enable this in Pause to turn off the concert lights, camera movement, gyro tilt, spinning pieces, afterimages and particle bursts. The glass retains its depth with static reflections. The landing guide, score messages and clear indicators remain visible.
- **Sources.** [Artwork and prompts](art/ARTWORK.md) documents the ten original 1536 × 1024 ImageGen paintings, SVG assets and font licenses. Keep a quiet center and distinct landmarks at both aspect ratios when replacing scenery.

## Modes and checkpoints

| Mode | Goal |
| --- | --- |
| Tournament | Clear 10 to 28 lines per stage to unlock ten realms. Earn S at 26 lines per minute, A at 16, or B below that. Winning unlocks the champion badge and an optional endless lap. |
| Marathon | Play for score as gravity speeds up and unlocked realms rotate every ten lines. |
| Overdrive Blitz | Score as much as possible in three minutes. Charge Overdrive 50% faster. |
| Zen | Play with relaxed gravity. On top-out, a Harmony Wave removes the bottom eight rows. |

Each mode has a separate `user://lumina_autosave_mode_<0..3>.json` slot. The title defaults to **Resume Run** when a save exists. Use Left or Right to select a different starting stage. Starting a new run replaces that mode’s slot. The profile at `user://lumina_profile.cfg` stores records, medals, realm unlocks and options.

The game saves every three locks or twelve seconds, on clears, when pausing or leaving a run, and on OS pause, loss of focus or close. Events from the same lock share one board checkpoint after compaction, rewards and the next spawn. Existing profile and session formats are retained.

## The ten realms

| Stage | Realm | Landmark and motion | Music | Base BPM |
| --- | --- | --- | --- | --- |
| 1 | Abyssal Drift | Moon jellyfish, shafts of light and rising plankton | Aquatic trance | 110–122 |
| 2 | Sakura Zen | Torii gate, moonlit water and falling petals | Koto chillstep | 94–106 |
| 3 | Lotus Hypnosis | Luminous lotus, mandala and orbiting dust | Psytrance | 122–134 |
| 4 | Emerald Canopy | Giant mushrooms, waterfalls and fireflies | Kalimba breakbeat | 116–128 |
| 5 | Synthwave Astral | Striped sunset and outward star trails | Synthwave | 114–126 |
| 6 | Arctic Aurora | Ice spires, aurora and drifting snow | Future garage | 104–116 |
| 7 | Cybernetic Matrix | Floating cube and green data rain | Acid techno | 128–140 |
| 8 | Volcanic Obsidian | Lava falls and windblown cinders | Industrial percussion | 120–132 |
| 9 | Astral Singularity | Black hole and inward spiral of stars | Berlin school | 112–124 |
| 10 | Solaris Transcendence | Golden orrery, cloud palace and rising motes | Uplifting trance | 130–142 |

## Rendering and frame pacing

Aim for 60 FPS in play with a 30 FPS floor. On hardware, the game follows display VSync in play and caps menus at 60 FPS. The Android build uses the Mobile renderer and ASTC-compressed scenery. The board and UI remain at output resolution across all tiers.

- A single opaque [landscape shader](shaders/realm.gdshader) samples one image in normal play and blends in a second during a transition. It skips the area safely behind the opaque board, including a margin for camera shake. Bilinear filtering suits the near-native crop. The ten single-level ASTC textures occupy about 15 MiB before driver overhead.
- [PrismStage](scripts/prism_stage.gd) instances a shared beveled mesh for the stack, falling piece, Hold, Next and up to 40 spinning fragments. The [material](shaders/prism.gdshader) projects the height of each vertex onto the canvas and lights the facets. This 2.5D approach keeps the logical grid fixed and avoids a second viewport.
- [ConcertLights](scripts/concert_lights.gd) builds a mesh per detail level at startup. One additive draw animates the selected mesh. The [vertex shader](shaders/concert.gdshader) calculates the orbits, laser fans, ribbons, expanding rings and stars. Detail changes swap meshes without rebuilding them.
- The [music worker](scripts/flow_music_engine.gd) synthesizes 512-frame stereo blocks at 44.1 kHz. Up to 18 voices share one reusable block for stereo effects and delay sends. The queue target is seven blocks or one driver callback plus one block, whichever is longer. The visual clock accounts for queued samples and reported device latency. Godot Movie Maker uses synchronous synthesis for fixed-step capture.
- On CPU Vulkan renderers, decode the paintings once at startup to avoid repeatedly decoding compressed texels in software. This costs roughly 60 MiB of extra desktop texture storage. Linux software rendering uses a 60 FPS limiter with VSync disabled. Hardware rendering keeps the compressed textures.
- On the first title frame, the game caches the HUD glyphs and draws the glass and pieces once at 5% scale behind the opaque landscape. This moves the first use of both materials into startup. Later title frames skip the board.
- [FrameBudget](scripts/frame_budget.gd) evaluates 450 ms windows. A mean over 19 ms or at least a quarter of frames over that threshold lowers detail. Six seconds of headroom allow one step back up. Only cosmetic effects change. Pause shows recent average FPS, 99th percentile and worst frame time over up to 600 gameplay intervals, plus the run-wide late-frame count, longest streak and worst frame. Pause time is excluded.

Use **Pause → Effect Detail** and press Left, Right or Confirm to switch between Auto and the four fixed levels. Auto shows the active level beside it. The game remembers your choice. A command-line quality override only applies to that launch. **Reduced Motion** works independently at every detail level.

| Detail | Beams per side | Orbits | Ribbons | Stars | Well motes | Landscape sprites | Burst particle cap |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Full | 7 | 6 | 7 | 440 | 94 | 144 | 360 |
| Balanced | 5 | 5 | 5 | 305 | 68 | 100 | 240 |
| Light | 4 | 4 | 4 | 200 | 46 | 56 | 152 |
| Minimum | 3 | 3 | 3 | 104 | 28 | 24 | 80 |

## Running and reviewing

Run the commands from the repository root. Interactive `./games/lumina/run.sh` defaults to fast local debug-playtest mode (`--rendering-method gl_compatibility --disable-vsync -- --quality=debug`, reaching ~100 FPS uncapped / 60 FPS paced on `virgl` vs ~42.5 FPS on Vulkan `llvmpipe`); pass `--full` for shipping Vulkan Mobile settings. The test runner uses temporary profile and save files. Use `QUALITY=full`, `balanced`, `light` or `minimum` for fixed-detail reviews and `QUALITY=auto` for real-time checks.

```bash
./games/lumina/run.sh
./games/lumina/run.sh --full
./games/lumina/tests/check.sh
QUALITY=full CAPTURE_DIR=/tmp/lumina-full ./games/lumina/tests/check.sh
QUALITY=minimum CAPTURE_DIR=/tmp/lumina-min ./games/lumina/tests/check.sh
QUALITY=auto CAPTURE_DIR=/tmp/lumina-auto ./games/lumina/tests/check.sh
QUALITY=minimum RESOLUTION=1920x1080 CAPTURE_DIR=/tmp/lumina-tv ./games/lumina/tests/check.sh
QUALITY=full TIMING=1 ./games/lumina/tests/check.sh
QUALITY=auto TIMING=1 ./games/lumina/tests/check.sh
SHOWCASE=streak QUALITY=auto TIMING=1 ./games/lumina/tests/check.sh
MOVIE=/tmp/lumina.avi ./games/lumina/tests/check.sh
SHOWCASE=streak MOVIE=/tmp/lumina-streak.avi ./games/lumina/tests/check.sh
./build/build_apk.sh lumina
./build/build_apk.sh lumina --release
```

The [21-second demo](tests/concert.gd) starts with a prepared stack, plays a sequence of inputs and accelerates realm changes to show six lighting arrangements. The video runs at a fixed 30 FPS with the game’s soundtrack. Run the separate timing checks to measure performance.

The [17-second streak demo](../../build/dist/lumina-preview/streak.mp4) starts with a prepared 14-row stack and plays seven consecutive clears, including two quads. The last one empties the board for 65,625 points. A final placement breaks the streak and leaves back-to-back available.

Release export requires signing credentials. The Android package ID remains `com.richard.arcade.lumina`. Use the same signing key for an in-place upgrade.

## Streak review, 26 December 2026

At 1280 × 960, the desktop Vulkan Mobile review covered Full, Balanced, Light and Minimum. I checked the board and HUD, three- and five-piece streaks, an Overdrive quad during a realm transition, pause, a winning quad, a [perfect quad](../../build/dist/lumina-preview/perfect-quad.png) and double, streak recovery and a ten-digit score with Reduced Motion. I checked the same views on desktop OpenGL Compatibility at Light and at 1920 × 1080 on Vulkan at Minimum. The well, landing guide and HUD stayed centered. Minimum keeps both pairs of fireworks with fewer trails. The automatic Vulkan capture showed Full on the board, Balanced at the clear and Light during the transition. Capturing screenshots affects automatic detail.

At Full, combining the quad and stage celebrations reduced draw calls in the first clear view from 161 to 149 and during the transition from 191 to 167. Both views used the same prepared stack, frame and particle seed. The first comparison build already included the streak HUD and fireworks.

### Real-time desktop measurements

Godot 4.8 on Linux, 1280 × 960, 60 FPS cap, Auto detail and dummy audio. These are wall-clock intervals between game updates. Each streak run includes seven consecutive clears, a level change, two quads, Overdrive and a perfect clear, with no screenshots or movie encoding. The shorter board test includes one Overdrive quad and a stage transition.

| Renderer and run | Final detail | Mean FPS | P99 | Worst | Over 33.33 ms | Longest sequence | Audio skips |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| OpenGL virgl, streak | Full | 60.0 | 17.9 ms | 18.7 ms | 0 / 461 | 0 | 0 |
| OpenGL virgl, board | Full | 60.0 | 17.0 ms | 18.6 ms | 0 / 412 | 0 | — |
| Vulkan llvmpipe, streak 1 | Minimum | 54.6 | 48.6 ms | 86.9 ms | 8 / 461 | 5 | 0 |
| Vulkan llvmpipe, streak 2 | Minimum | 59.5 | 23.7 ms | 25.7 ms | 0 / 461 | 0 | 0 |
| Vulkan llvmpipe, streak 3 | Minimum | 57.3 | 31.3 ms | 45.2 ms | 3 / 461 | 1 | 0 |
| Vulkan llvmpipe, board | Minimum | 48.3 | 50.3 ms | 87.5 ms | 41 / 412 | 4 | — |
| Vulkan llvmpipe, original board comparison | Light | 58.1 | 29.1 ms | 43.8 ms | 2 / 412 | 2 | — |
| Vulkan llvmpipe, updated board comparison | Light | 59.0 | 22.4 ms | 24.4 ms | 0 / 412 | 0 | — |

OpenGL used virgl on a Radeon 780M. To reproduce its streak run, add `PLAYTEST_DEBUG=1` to the automatic streak timing command. Vulkan used the CPU renderer Mesa llvmpipe. Its results varied substantially. In the last two runs, taken back to back, both 24-frame transitions used Balanced. The median transition interval was 20.14 ms in the original game and 19.88 ms in the update. The three Vulkan streak runs took at most 2.46 ms to handle a quad lock, including its save. The longest interval within either 36-frame quad window was 24.09 ms.

The dummy driver requested 4,096 frames at a time. The previous 4,095-frame ring reported 336 skipped audio buffers in the first automatic streak test. With the new queue, the streak tests reported zero. A separate 420-block comparison of the same overlapping notes across ten realms reduced synthesis time from 4.20 to 2.44 ms per block, with maximum stereo sample difference below 0.000001. Each block covers 11.61 ms of audio.

The [arm64 test APK](../../build/dist/lumina-rg477v-streak.apk) uses the release export and the local Android debug certificate. Its verified SHA-256 is `2d0e2762f8dffdb813f979ae325a2a9c1c98a85b87a4c9f8d806667160eb9ace`.

**Handheld performance, presentation timing, haptics and speaker playback remain unverified.** Follow the [device test procedure](../../dev_notes/RG477V_PERFORMANCE.md) for a cold run and sustained play.

## Desktop review, 24 December 2026

Godot 4.8 Mobile used Vulkan on Mesa llvmpipe, a CPU renderer. At 1280 × 960 the prepared board starts at six lines with a vertical I piece and 83% charge. A hard drop during Overdrive clears four lines, awards the first stage medal and starts the transition to Sakura Zen. The earlier Full build used the SVG pieces. Draw counts are from separate screenshot runs.

| View | Earlier Full | Full | Balanced | Light | Minimum |
| --- | ---: | ---: | ---: | ---: | ---: |
| Title | 91 | 92 | 92 | 92 | 92 |
| Partly filled board | 100 | 82 | 82 | 82 | 82 |
| Four-line clear | 152 | 134 | 134 | 107 | 107 |
| Mid-transition | 221 | 164 | 140 | 107 | 104 |

With a fixed 1/60 second simulation step and VSync disabled, 24-frame Full samples measured a median wall-clock interval of 15.71 ms on the board and 21.29 ms during the clear and transition. The worst intervals in those windows were 18.05 and 23.58 ms. The earlier Full medians were 14.33 and 21.98 ms. Lower draw counts alone do not predict faster frames.

The real-time checks used automatic detail, a 60 FPS software-renderer cap and dummy audio. Each run measured 412 gameplay update intervals without screenshot readback or movie encoding. Before preparing materials and letters on the title screen, the first gameplay interval took 47.8 ms in a diagnostic run. After that change, all three runs below stayed within the 33.33 ms update budget and finished at Minimum.

| Run | Detail during board sample → clear sample | First interval | Mean FPS | P99 | Worst | Over 33.33 ms |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Full → Balanced | 23.32 ms | 57.7 | 26.8 ms | 32.0 ms | 0 |
| 2 | Light → Light | 21.13 ms | 59.2 | 23.4 ms | 30.9 ms | 0 |
| 3 | Balanced → Light | 19.14 ms | 59.1 | 24.9 ms | 28.4 ms | 0 |

In a separate automatic screenshot run, detail was Full after 150 gameplay frames. Capture itself stalls rendering, so the timing overlay in pause screenshots includes those stalls.

At 1280 × 960 the visual review covered all ten realms with the HUD at Full and Minimum, plus the board, four-line clear and transition at Balanced and Light. Full checks included the title, stage locks, resume, pause, victory, results, champion screen and a ten-digit score with Reduced Motion. At 1920 × 1080 Minimum the board stays centered during play and transitions. The headless suite covers all four modes, stage boundary saves, the muted beat clock, quality changes, piece counts, pause accounting and soft drop after slow gravity at 30, 60 and 120 FPS.

The release APK SHA-256 is `8ea8ec79bb2581d9433423d47624d9ba1b734d90e209671b1384560e40a364b3`. Both arm64 APKs use the local Android debug certificate for device testing.

**Handheld validation remains open.** Follow the [RG477V performance guide](../../dev_notes/RG477V_PERFORMANCE.md) on a release build. Check a cold first clear and repeat after 10–15 minutes of play. Record the display mode, frame-time percentiles, count and longest streak above 33.33 ms, quality tier, audio continuity, vibration, tilt and resume after sleep. Test docked output separately.

## Controls

| Action | Anbernic RG477V | Desktop Keyboard |
| :--- | :--- | :--- |
| Confirm a menu choice | East or South | Enter or Space |
| **Select Game Mode (Title)** | `D-Pad Up / Down` | `Up / Down Arrows` or `W / S` |
| **Move / Select Stage (Title)** | `D-Pad Left/Right` or `Left Hall-Effect Stick` | `Left / Right Arrows` or `A / D` |
| **Soft Drop** | `D-Pad Down` or `Left Stick Down` | `Down Arrow` or `S` |
| **Hard Drop** | `D-Pad Up` or `R2 Digital Microswitch` | `Space` or `W` |
| **Rotate Clockwise** | `East Face Button` (`A` Nintendo / `B` Xbox) | `Up Arrow`, `X`, or `K` |
| **Rotate Counter-Clockwise** | `South Face Button` (`B` Nintendo / `A` Xbox) | `Z`, `Ctrl`, or `J` |
| **Rotate 180°** | `West Face Button` (`Y` / `X`) | `V` or `L` |
| **Hold Piece** | `L1` / `R1` Shoulder or `North Face Button` | `C` or `Shift` |
| **Flow Overdrive (≥50% Charge)** | `L2 Digital Microswitch` | `E` or `F` |
| **Cycle Unlocked Realms** | `Select / Back` | `Tab` or `B` |
| **Pause / Options** | `Start` | `Esc` or `P` |
