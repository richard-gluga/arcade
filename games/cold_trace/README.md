# Cold Trace

**36 playable missions in five districts.** Play as Kit Vale, a courier officially lost at sea. Follow Nia's radio messages from the freight docks to a prison on the ice. Each district has six or seven quick assignments and one larger operation with two checkpoints. A new profile opens the first Story briefing. **Select** on the RG477V or **Tab** on a keyboard opens every mission for free play.

[Campaign guide](CAMPAIGN.md) · [Screenshot gallery](../../build/dist/cold-trace-campaign/index.html) · [2.1.0 RG477V test APK](../../build/dist/cold_trace-2.1.0-rg477v-debug.apk)

The [stealth systems plan](SYSTEMS.md) and [searchable concept catalogue](../../build/dist/cold-trace-systems.html) include ideas beyond the current campaign. The campaign guide lists the equipment, bonuses and rules in version 2.0.

![Blue Freight crossing with the handheld HUD](../../build/dist/cold-trace-campaign/1280-ultra-express.png)

## Play

From the arcade root, run `./games/cold_trace/run.sh` with Godot 4.8. The game resumes the last mission. To preview a specific mission with an isolated profile, run `./games/cold_trace/run.sh --full -- --no-save --mission=24`. The interactive Linux launcher uses OpenGL for quick playtests. Run `./games/cold_trace/run.sh --full` for the RG477V's Vulkan Mobile settings. Add `-- --no-save` to start fresh without reading or changing your local run or preferences.

With quality set to Auto, the quick preview uses Debug. `PLAYTEST_VULKAN=1 ./games/cold_trace/run.sh` selects Vulkan and falls back to Software Playtest on llvmpipe. This reduced profile appears as Performance when selected manually. A graphics choice saved in the pause menu takes priority over Auto. The launcher's preview setting stays out of saves.

### Controls

The RG477V build starts with **B** at the bottom, **A** on the right, **Y** on the left and **X** at the top. If both pairs appear reversed, select **Button labels** in the opening briefing or pause menu and press left or right. The onscreen letters change immediately. The game remembers the choice and keeps the same action bindings. Desktop controllers start with Xbox lettering. Using a bound keyboard key switches to keyboard hints until you use the pad again.

| Action | RG477V | Xbox lettering | Keyboard |
| --- | --- | --- | --- |
| Move or navigate menus | D-pad or left stick | D-pad or left stick | WASD or arrows |
| Sneak silently | Hold A or L1 | Hold B or L1 | Hold Shift or Z |
| Aim, steer, then release to throw | Hold Y or R1 | Hold X or R1 | Hold X or C |
| Use, cancel aim, confirm, continue or retry | B | A | E, Space or Enter |
| Swap issued gadget | X | Y | Q |
| Use special gear, recall scout or fire a charge | R2 or R3 | R2 or R3 | F |
| Plan highlighted mission | Y | X | X |
| Continue Story from mission select | X | Y | Q |
| Subdue a guard from behind, then copy ID | Sneak and tap B twice | Sneak and tap A twice | Hold Shift and tap E twice |
| Open mission select | Select | Select | Tab |
| Pause or resume | Start or Android Back | Start or Android Back | Esc or P |
| Back out of briefing or mission select | A | B | Esc |
| Restart from results | A | B | Shift or Z |

In the [briefing](../../build/dist/_captures/cold_trace/controls/1280-ultra-briefing.png), use up and down to choose a row and left and right to change it. Pick one special, Standard or Expert patrols and whether to use radar. B or Enter deploys. The five starting tools are Dart, Decoder, Scout, Uniform and Charge. Each finale unlocks another. Get the [gear details and finale guide](CAMPAIGN.md#special-gear).

In mission select, left and right switch districts. Up and down choose a mission. Start a new attempt with B or Enter. Changing mission replaces the suspended attempt. To return without changing mission, use A or Esc.

The stick has a 0.15 movement deadzone. Press Start to review objectives and adjust graphics, music, effects, mute or button labels. Select Resume to continue.

- The amber diamond marks the current task. Get close until the interaction prompt appears. On Pier 09, use the relay, case and boat in order. Later missions include alternatives, timers and targets that move. See the [field notes](CAMPAIGN.md#field-notes) for the exact rules.
- Check your bonus and current rank with Start. A second diamond outlines an optional target. Zero alerts earns S, one earns A, two earn B, and three or more earn C. A guard searching a noise costs no rank.
- Red sectors show sight. Cargo blocks it. A guard with **!** tracks you. The alert counts at 32% exposure. Move behind cover before the arc fills. A guard or drone has proximity and contact rings at 0.88 m and 0.73 m. Crossing the inner ring causes capture. A camera must see you in its sector.
- A normal step draws attention within 3.5 metres. Sneaking muffles steps and slows detection. It still leaves you visible.
- A decoy flies up to 7 metres. Aiming slows mission time to one fifth. The landing attracts guards within 9 metres. Guards navigate around cover to investigate, then retrace their steps. Look for **?** above them. Recharge takes six mission seconds. After a confirmed sighting, break contact and wait out the nine-second search. Other guards investigate the last reported location and nearby approaches. A response unit can join the search in the finales.
- For instant cover, equip Smoke and tap Y or R1 without steering. Wait for the cloud before starting an upload. Pulse shuts down nearby machines. Each hit on a marked camera in Blind Spots is permanent.
- Collect a white intel file to keep its text in the briefing. On 29 maps it reveals a service shortcut for that run. Copy a pass from a subdued guard, use a Uniform, or open the lock with a Decoder or Charge for another way through.
- In a finale, retry returns to the last safe checkpoint. A full restart starts the same patrol pattern. The fastest successful mission time is stored locally. The clock measures simulation time, including the slower aiming interval.

Save format 4 reads formats 1–3, including the original Pier 09 saves. Story progress is independent of free play. Expert and radar-off completions, recovered files and unlocked gear persist alongside the existing records. A best time from an older version stays on the board. Play again to earn a rank and bonus. The game saves every eight active seconds after movement, after intermediate objectives, and on pause, focus loss or exit. Settings, records and the active run share an atomic `user://pier09.save` snapshot. A suspended run opens paused. Losing the active pad during play also pauses the game. Pause and sleep cancel targeting. A thrown gadget stays in flight. A storage warning appears if saving fails.

## Art direction

The HUD uses high-contrast circular badges for printed face letters and outlined keycaps for Start and keyboard keys. The [control definitions](scripts/controls.gd) supply the labels for the briefing, action bar, nearby interactions, equipment tips, pause help and results. Hide the action bar behind menus so the same button never offers two conflicting instructions.

A quiet observation point should become a tight timing puzzle. Find the white courier and segmented cyan ring first, follow the moving danger sectors second, then pick out the yellow relay. The wind tugs the scarf even at rest. The courier leans down when sneaking. Amber dock lamps and a cool directional key separate the warehouse from the ice. Vermilion cargo breaks up the steel blues. Keep large snow patches soft so the floor stays quieter than the sight sectors.

Compare the [original opening](../../build/dist/cold-trace-preview/before-lighting.png) with the [lighting pass](../../build/dist/cold-trace-preview/1280-ultra-handheld.png) at the same zoom. Warm shafts under the warehouse lamps and cool reflections along the quay pick out the two edges of the route. Four rows of four deck sections let each patch of ice receive nearby lights within the mobile renderer's per-object limit. Feathered contact shadows anchor the cargo even when directional shadows are off. Frost leaves roof ribs, corner fittings and latches exposed.

Guard lamps aim down the middle of the red sight sectors. Only the red outlines indicate the full detection area. The relay's lit screen, blue pool on the ice and spinning fans switch off together when power is cut. Small details on the courier's pack, the archive case and the boat's engine, ropes and deck reward a closer look without adding HUD markers.

The original kit uses faceted, animated meshes on one XZ gameplay plane. An orthographic camera looks down 39° at 45° yaw with a 15.1 m vertical frame. The 26 × 22 m pier scrolls under the camera. At 1280 × 960 a standing character is about 110 pixels tall, a crouch about 90, the case about 80 across and a radar contact 8 across. The view stays at one zoom. TV output extends the scene on both sides, with the main instruments inside the central 4:3 area.

```text
  26 px    1280 × 960 opening                            26 px
  ┌─────────────────────────────────────────────────────────┐
  │ mission + task               twin fans          radar   │
  │   sodium lamps          open lane      sentry           │
  │              orange cargo       patrol →     cover      │
  │   09 stencil       crates        crossed sight lines    │
  │         quay        courier           freight lane      │
  │              ice             foreground cargo           │
  │ visibility + meter                    controls + brief  │
  └─────────────────────────────────────────────────────────┘
```

### Campaign art direction

All districts keep the orthographic view, cold white courier, segmented ring and threat colours. The new maps use a two-metre authoring grid with continuous movement. Active stations light a circle of amber studs. A carried case appears in the courier’s hands. Cleared markers show a cyan check. Gold uniforms identify scan targets, antennae distinguish fixed lookouts, and machines have a bright lens that goes dark when disabled.

The game uses the same clipped panels and instrument colours in the [mission list](../../build/dist/cold-trace-campaign/1280-ultra-medals.png) and [debrief](../../build/dist/cold-trace-campaign/1280-ultra-victory.png). A filled diamond means a banked bonus. A double ring around a drone stop shows that recording is possible if you have a clear view. Disabled devices show a cross or a countdown. The [smoke timer](../../build/dist/cold-trace-campaign/1280-ultra-upload.png) sits off the courier’s hood, and the Use prompt moves clear of adjacent [inspection markers](../../build/dist/cold-trace-campaign/1920-ultra-witness.png). The grow lamps and their HUD clock share the same phase. All cues remain in the reduced profile.

| District | Missions | Landmark and atmosphere |
| --- | --- | --- |
| [North Quay](../../build/dist/cold-trace-campaign/1280-ultra-07.png) | 01–07 + 32 | Warehouse windows over frozen water, freight racks and blue dock lights |
| [Ember Works](../../build/dist/cold-trace-campaign/1280-ultra-10.png) | 08–13 + 33 | Orange vents, blast furnaces, dark steel, pipe bundles and rising embers |
| [Glasshouse](../../build/dist/cold-trace-campaign/1280-ultra-15.png) | 14–19 + 34 | Sunlit planting beds, green grow lamps, water gardens and seed cylinders |
| [Kestrel Heights](../../build/dist/cold-trace-campaign/1280-ultra-24.png) | 20–25 + 35 | Violet skyline, fluorescent strips, cooling fans and rooftop dishes |
| [Aurora Array](../../build/dist/cold-trace-campaign/1280-ultra-26.png) | 26–31 + 36 | Laboratory cladding, frozen decks, signal equipment and turquoise cryogenic cells |

### Operation art direction

The [briefing portraits](../../build/dist/cold-trace-campaign/1280-ultra-kit.png) pair Nia’s circular headset with the courier’s angular hood and visor. The portrait panels, objective bars and equipment strip share clipped corners. Warm yellow marks orders, pale blue marks a service grate, white paper identifies a recovered file and paired rings show proximity and contact. The white courier and red sectors remain the first things to find during a crossing.

Operation decks vary from 1,500 to 2,160 square metres. The orthographic zoom and character sizes stay fixed. The radar fits the full rotated deck. Plate edges, reflections and perimeter lights follow the actual bounds. [Field models](scripts/field.gd) add grates, a worker and cargo trolley, animated belts, a two-car express, warning lights, irrigation, the moving scanner, boats, trams and aircraft. On extraction the courier boards, the camera follows and the transport moves away. A sleeping patrol lies down with a wake timer. The scout view shows the drone and its position relative to Kit on the radar.

The first Blue Freight review exposed a clipped map and cyan streaks where the old edge reflections extended across the new deck. The [revised quay](../../build/dist/cold-trace-campaign/1280-ultra-quay.png) and [express crossing](../../build/dist/cold-trace-campaign/1280-ultra-express.png) are the 4:3 references. Keep marked crossing lanes and full-resolution feedback at every graphics level.

### Pier 09 reference frames

Open the [lighting comparison](../../build/dist/cold-trace-preview/compare.html) in a browser. Choose the opening, alert, archive or extraction scene and drag across the image to compare both versions at 1280 × 960 on Ultra.

| Frame | What to compare |
| --- | --- |
| [Opening](../../build/dist/cold-trace-preview/1280-ultra-opening.png) | Is the hood still the first subject against both ice and cargo? |
| [Sneaking](../../build/dist/cold-trace-preview/1280-ultra-sneak.png) | The stippled cutaway reveals the crouched silhouette without changing collision or sight. |
| [Alert](../../build/dist/cold-trace-preview/1280-ultra-alert.png) | Overlapping fields, the ! marker and the detection arc share a small space. |
| [Wide archive](../../build/dist/cold-trace-preview/1920-ultra-archive.png) | Check the approach prompt and the newly visible roof and water edges. |
| [Extraction](../../build/dist/cold-trace-preview/1280-ultra-boat.png) | Look for the low hull, cyan markings and the extraction prompt. |

All models, icon paths, environment shaders and UI drawing code are original project assets. `scripts/geometry.gd` batches vertex-coloured solids by moving part or static group. `scripts/pier.gd` builds the dock from the same rectangles used by `scripts/mission.gd`. The sentries and courier share an articulated rig in `scripts/operative.gd`. Frost uses a baked seamless noise image. The radar reuses the clipped sight outlines. Falling snow and the HUD draw in screen space. Edit the layout constants and check the gameplay route after moving cover.

Rajdhani Bold and the DejaVu Sans fallback come from the arcade's local font set. Their licenses ship in [art/fonts](art/fonts/).

### District audio

On North Quay, an 80 BPM bass pulse leaves space for passing boots, brushed ticks and high string harmonics. The other districts keep their own scores. Ember Works has foundry percussion and muted strings, Glasshouse has glass bells and water, Kestrel Heights has synth bass and electric piano, and Aurora Array has cello and bowed metal.

Across all five districts, [the mixer](scripts/sound.gd) follows the same patrol and alarm state as the HUD.

- Nearby guards have heavier alternating steps. Listen for their direction in stereo. The music drops and a heartbeat quickens as a patrol closes in. A short shutter snap points toward the first observer.
- At 32% exposure, a scanner sounds and a 144 BPM pursuit rhythm takes over. After you break sight, the drums give way to a ticking 100 BPM search cue. The radio clicks twice when the nine-second search ends. Quiet boarding objectives also use the ticking cue.
- Capture closes with a steel bolt. Both results screens stop the pursuit and search loops. Music and effects have separate controls. Radio messages retain their captions.

Sound generated original instrumentals and effects for Cold Trace. The 2.1 mix combines the existing district recordings, scanner and radio tones with new music, patrol boots, heartbeat, mechanical sounds and radio static. Music loops have beat-aligned crossfades and the low end is centred to leave room for directional effects. The game uses stereo 48 kHz Vorbis loops and mono 48 kHz WAV effects. There is no voiced dialogue.

## Build and verify

Run from the arcade root.

```bash
./games/cold_trace/tests/check.sh
# Also run the longer timing regression
DELAY_SWEEP=1 ./games/cold_trace/tests/check.sh
./build/build_apk.sh cold_trace --output build/dist/cold_trace-2.1.0-rg477v-debug.apk
# With Android signing configured
./build/build_apk.sh cold_trace --release
```

The [workspace builder](../../build/README.md) targets landscape, immersive ARM64 with package ID `com.richard.arcade.coldtrace`. Version 2.1.0 uses Android version code 6, up from 5 for 2.0.1. The previous [version 2.0 APK](../../build/dist/cold_trace-rg477v-release.apk) has Android version code 4. The 2.0 builds used the same local development certificate as 1.2 for sideload updates. Install over the previous version to keep local progress. Public distribution requires a production signing key. Keep that key separate from this project. See the release [SHA-256 file](../../build/dist/cold_trace-rg477v-release.apk.sha256).

Both 2.0 APKs passed signature, alignment and checksum verification. Android's aapt2 warns that an unused themed icon XML resource is missing. The application points to the packaged adaptive icon with foreground, background and monochrome layers. Launcher appearance still needs a device check.

### Audio review · 2.1.0 · 30 December 2026

The [Pier 09 replay](tests/audio_review.gd) uses movement and Use inputs to trigger suspicion, evade a patrol, cut power during the radio search, hear the search end and get caught on a second sighting. Run it on a desktop with a display and an audio output.

```bash
./games/cold_trace/run.sh --rendering-method gl_compatibility --script tests/audio_review.gd -- --no-save --quality=ultra
```

Godot 4.8 desktop captures used OpenGL Compatibility on Mesa llvmpipe. The initial Pier 09 check used Software Playtest at 640 × 480. The final Ultra check used a 960 × 720 window and a 48 kHz stereo recording. The gameplay mix peaked at −9.4 dBFS on that route with default settings. The [trailer](store/trailer.mp4) shows the escape and a Blue Freight decoy throw using Ultra. Desktop checks also covered mute, music and effects levels, suspend and resume, and restarting after an alert. Speaker balance and latency on RG477V hardware remain unverified.

### Controller review · 2.0.1 · 30 December 2026

The Godot 4.8 headless tests replayed all 36 missions. [Controller checks](tests/check.gd) covered the first briefing, a 2.0 save, both face layouts, keyboard switching, a nonzero controller slot and R2 activation. The Android test simulated button 16, the right trigger axis with a 0.32 threshold and both reports in one pull. The ARM64 debug APK passed signature, alignment and checksum checks and matched the local 2.0 signing certificate.

Linux previews used the original Pier 09 camera and the quality settings in the table below. At 1280 × 960 and 1920 × 1080, Ultra and Software Playtest ran on Vulkan Mobile with llvmpipe. Debug used OpenGL Compatibility on virgl. The gameplay HUD, aim cancellation and pause help were readable on all three. Ultra checks included both briefing layouts, mission select, the cipher prompt and results. At 1280 × 960, the review also covered the keyboard HUD and directory, Smoke hints, capture and the new store stills. Auto selected Software Playtest for the Blue Freight movement and throw check. The 2.0.1 trailer used the same motion script on missions 01 and 32 at 960 × 720 with OpenGL and Ultra selected.

These are desktop checks. Physical RG477V input and performance remain pending. On the handheld, check both system controller modes against the table above, including both face-button pairs, Start, Select and a single R2 press to launch or recall the scout.

### Desktop review · 25 December 2026

Target **60 FPS** on RG477V, a 16.67 ms frame budget. Fixed 60 Hz simulation. Desktop captures used Godot 4.8 stable on Linux. Ultra and Software Playtest used Vulkan 1.4 Forward Mobile on Mesa llvmpipe (LLVM 22.1.2). Debug used OpenGL 4.3 Compatibility on virgl (AMD Radeon 780M Graphics). The Linux depth prepass is disabled to prevent stripes across cargo in the OpenGL preview.

| Desktop output | Ultra | Software Playtest | Debug |
| --- | --- | --- | --- |
| 1280 × 960 | 1280 × 960 3D, 4× MSAA, directional shadows | 640 × 480 3D, MSAA off, directional shadows off | 1280 × 960 3D, 2× MSAA, directional shadows off |
| 1920 × 1080 | 1920 × 1080 3D, 4× MSAA, directional shadows | 960 × 540 3D, MSAA off, directional shadows off | 1920 × 1080 3D, 2× MSAA, directional shadows off |

The original Pier 09 art review checked all three profiles at both sizes in the opening with keyboard and controller prompts, crouch behind cover, overlapping alert, aiming, powered grid, archive, boat, pause and successful debrief views. Debug and Software Playtest reduce snow from 180 flakes to 56. At half resolution, fine ribbing and lamp edges soften. The HUD stays at output resolution. Guard fields, contact shadows, cutaways, map and collision persist. Auto selected Software Playtest in the real-time 4:3 Vulkan sequence with movement, a throw, sound and patrol reactions. Android Auto selects Ultra at startup and has no runtime downgrade.

```bash
export CAPTURE_DIR="$PWD/build/dist/cold-trace-preview"
for resolution in 1280x960 1920x1080; do
  for quality in ultra sw_playtest; do
    ./games/cold_trace/run.sh --resolution "$resolution" --audio-driver Dummy \
      --script tests/review.gd -- --no-save --quality="$quality"
  done
  ./games/cold_trace/run.sh --resolution "$resolution" --audio-driver Dummy \
    --rendering-method gl_compatibility --disable-vsync \
    --script tests/review.gd -- --no-save --quality=debug
done
./games/cold_trace/run.sh --audio-driver Dummy --script tests/motion.gd -- --no-save --quality=auto
```

### Campaign checks · 2.0

The headless suite completed all 36 missions with all 36 optional objectives. The five finale replays took about 86, 99, 93, 94 and 131 simulation seconds. The 453 timing variants all cleared the ten selected missions with 300 ms of extra wait at one action per replay. Those counts change when a route changes. They describe specific input sequences. They do not estimate human difficulty. Separate checks covered the former camera blind spot, controller button actions, all ten specials, service access, radio response, story ordering, gear unlocks, progress migration and checkpoint recovery after a shutdown. A 90-second idle sweep of 02–36 on both Standard and Expert found no exposure at insertion after fixing a turnaround in Ground Fault and Wiretap.

The Linux review included all 36 opening views with the controller HUD on Ultra at 1280 × 960. Matched scenes at 1280 × 960 and 1920 × 1080 used Ultra, Debug and Software Playtest. They included the two portraits, mission selector and loadout, district hazards, scout view, detection behind a camera, capture panel, six extraction sites, aircraft departure and district results. Fine grating and lamp edges soften on Software Playtest. The HUD and target symbols keep their size. Auto on desktop Vulkan selected Software Playtest during a 7.2-second Blue Freight run with movement, a throw and a mixer signal on the dummy driver. The capture includes PNG readbacks and provides no handheld performance measurement.

From the arcade root, capture the entire list with controller prompts.

```bash
CAPTURE_DIR="$PWD/build/dist/cold-trace-campaign" LEVELS="$(seq -s, 1 36)" EXTRAS=1 RELEASE_VIEWS=1 \
  ./games/cold_trace/run.sh --resolution 1280x960 --audio-driver Dummy \
  --script tests/gallery.gd -- --no-save --quality=ultra
CAPTURE_DIR="$PWD/build/dist/cold-trace-campaign" \
  ./games/cold_trace/run.sh --resolution 1280x960 --audio-driver Dummy \
  --script tests/finales.gd -- --no-save --quality=ultra
```

The headless suite uses an isolated profile. It replays every mission through completion. It also checks mission switching, continuing after a clear, suspended smoke, old saves, pulse recovery, timed resets and progress records. See [campaign verification](CAMPAIGN.md#layout-and-replay-data) for the replay method. It covers the locked gate, patrol clearance, sight clipping, detection, recovery, noise, lure cooldown, a complete crossing with one throw, menu and button events, sleep and focus notifications, resumed mission state and best time. The crossing is a deterministic simulation fixture in [tests/route.gd](tests/route.gd). Review images stage individual encounters and replay that route for the result screen. The motion test samples the engine mixer and includes PNG readback. Keep its window focused.

**Hardware verification pending.** No RG477V was connected. Check physical button mappings, audio latency, panel readability, USB-C expansion, sleep and wake, cold shader startup, thermal behaviour and sustained frame pacing with the [device test protocol](../../dev_notes/RG477V_PERFORMANCE.md). Keep capture readbacks out of timed runs.
