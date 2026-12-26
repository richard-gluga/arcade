# Profiling a game on the RG477V

Use this alongside the [hardware guide](ANBERNIC_RG477V.md) and the game's [art direction brief](ART_DIRECTION.md). Set a gameplay target, capture a repeatable scene, then compare one change at a time. Keep the results in the game's README or a dated test report.

## What each test tells you

| Test | Use it for | Limit |
| --- | --- | --- |
| Linux headless run | Simulation, script costs, allocations, save logic, deterministic regression tests | Skips real rendering and presentation. |
| Desktop Vulkan run | Artwork, shader errors, draw calls, layout, quality changes | Desktop GPU timings and software rendering timings do not predict Mali performance. |
| RG477V release build | Sustained play, first-use hitches, display pacing, heat and audio | Results apply to the tested build, settings and scenes. |

A screenshot verifies composition. Capture screenshots separately from timed runs so readback and PNG encoding stay out of the measurements.

## Compare visual quality

1. **Identify the renderer.** Record the graphics API, rendering method and actual device from the startup log. A Vulkan Mobile session can run on a software renderer such as [Mesa llvmpipe](https://docs.mesa3d.org/drivers/llvmpipe.html). Record the window size, internal rendering resolution and enabled effects at capture time. A sharp HUD can hide a reduction in 3D resolution.
2. **Capture the same moment.** Replay a short sequence with the normal camera and HUD. For games with adaptive quality, capture full detail, automatic quality at real-time speed and the lowest supported tier. Use a development override or test harness to pin detail for the controlled views. Match the simulation state, zoom, exposure and output size. Record the tier actually reached in automatic mode. For fixed-quality games, capture the shipping settings.
3. **Find where the problem starts.** If a subject looks flat at full detail, inspect its silhouette, source crop, imported texture, lighting and placement. If it loses definition only at lower detail, vary render scale and effects independently. Look for missing depth layers or disappearing edges. If the issue appears only on a TV, check aspect expansion, repeated artwork and HUD coverage.
4. **Retest in motion.** Check camera travel, transitions and the busiest attack. Restore automatic quality and normal timing before taking handheld measurements.

In one Linux Starbreaker preview, the startup log showed llvmpipe and 3D scale reached 60% by frame 18 as the first sortie began. In the earlier build, the lowest tier also hid distant structures and atmospheric streaks and disabled directional shadows and glow. The revised game keeps a smaller set of those structures and streaks. Full detail restored those features, while the dark center and repeated scout silhouettes remained. Treat this as a preview diagnosis. RG477V performance still needs a device run.

**Check the capture path.** Compare a PNG with the visible game window or a movie frame. In Starbreaker, reading a 2D HDR viewport produced linear half-float pixels. Saving those values directly to PNG made the scenery and instruments look much darker than they appeared in play. The [capture helper](../games/starbreaker/tests/capture.gd) converts linear HDR readback to sRGB and leaves 8-bit output alone. Use the [matched review commands](../games/starbreaker/README.md#checking-frame-times) for the opening wave, Sector 05 and Sector 10.

## Smooth local playtesting (`run.sh` debug mode vs. Vulkan `llvmpipe`)

On this Linux development VM, Vulkan lacks GPU passthrough and falls back to CPU rasterization (`Mesa llvmpipe`), whereas OpenGL 4.3 (`--rendering-method gl_compatibility`) runs on hardware-accelerated **`virgl (AMD Radeon 780M Graphics)`**. Running full Vulkan handheld settings (`1280 × 960`, `4×` 3D MSAA, `2048px` directional shadows, ACES + additive HDR bloom, `hdr_2d`, clearcoat PBR, and BC7 texture decoding) on `llvmpipe` drops 3D games to `3–9 FPS` even when `120 Hz` CPU simulation takes under `0.1 ms` per tick.

Follow these four rules in every game so local keyboard/controller playtesting stays smooth (~50–60 FPS) while shipping RG477V Vulkan Mobile quality stays 100% uncompromised:

1. **Default interactive `run.sh` to fast debug-playtest settings.** Every `games/<slug>/run.sh` defaults interactive sessions to `--rendering-method gl_compatibility --disable-vsync -- --quality=debug` (pacing gameplay at `60 FPS` without X11 VSync double-blocking, and avoiding persisting debug overrides into player save files). Pass `./games/<slug>/run.sh --full` (or `PLAYTEST_FULL=1`) to run shipping Vulkan Mobile settings, and let non-interactive flags (`--headless`, `--script`, `--write-movie`, `--import`, `--export-*`) pass straight through so test harnesses stay deterministic.
2. **Keep a software-Vulkan fallback & pin full quality in visual reviews.** If a developer runs Vulkan on `llvmpipe` (`PLAYTEST_VULKAN=1` or `--full`), decode BC7 scenery textures once on `DEVICE_TYPE_CPU` and support software-rasterizer detection (`SW_PLAYTEST`). Automated visual capture scripts (`tests/review.gd`, `tests/check.sh`) must explicitly pin shipping RG477V Vulkan Mobile quality (`--quality=ultra` / `--quality=full`) so art reviews verify true hardware shaders, MSAA, shadows, and bloom.
3. **Prefer universal culling and batching wins first.** Eliminate waste that hurts both desktop playtesting and Mali-G615:
   - Keep static `shader_type sky` shaders free of `TIME` with `Sky.PROCESS_MODE_AUTOMATIC` so radiance cubemaps bake once at startup (`0 ms/frame`).
   - Chunk large static track/level meshes and `MultiMesh` props into spatial sectors/quadrants for frustum culling, and use `CULL_BACK` on outward-wound closed solids.
   - Draw opaque terrain before expensive water/background shaders for Early-Z rejection, add distance LODs for small high-poly sub-parts (e.g., distant rival wheels), and batch static 2D HUD minimaps/arcs into cached `draw_polyline` arrays.
4. **Never conflate desktop `virgl` or `llvmpipe` FPS with Mali-G615 FPS.** Record desktop playtest numbers solely as development diagnostics and keep physical RG477V measurements in their own row of the results table.

## Repeatable device test

1. **Choose a scene you can replay.** Record a seed, input sequence or checkpoint, loadout and camera path. Include ordinary play, the busiest overlap of enemies and effects, the first appearance of a new effect, a level change and a return from pause. For a puzzle game, combine a large clear, a score animation and a background transition.
2. **Build and identify the run.** Use `./build/build_apk.sh <slug> --release` from the repository root with signing configured. Record the build ID or APK checksum, Godot version, renderer, RAM model, display mode, power profile, fan setting and charging state. Use a test profile for scripted scenarios.
3. **Check first use.** Start the app and play through the sequence once. Record loading time separately. Keep hitches that occur during interactive play in the gameplay results. Repeat immediately to distinguish first-use work from persistent costs. Restarting the app can leave the driver's pipeline cache intact.
4. **Check sustained play.** As a starting protocol, replay the busiest scene for 10–15 minutes, then measure the same sequence again. Extend the run if frame times are still drifting. Compare the first and last minutes and record changes in quality or [thermal state](https://developer.android.com/games/optimize/adpf/thermal). Test the handheld first and report docked mode separately.
5. **Check readability in motion.** At actual screen size, verify the player, hazards, aiming point, text and timing cues at the highest and lowest detail. Force quality changes during a dense encounter. Check for a stall, a jump in framing, repeated switching, missing glyphs or audible gaps. Recheck after sleep and resume.

## Measuring the frame budget

- Sample the monotonic clock at the same point in each update, such as `Time.get_ticks_usec()` at the start of `_process`. Reset the previous timestamp across suspension. Retain a fixed-size ring for quick inspection and count misses across the full test. Calculate percentiles off the gameplay path.
- Compute average FPS as the number of intervals divided by total elapsed seconds. Report median, 99th percentile (p99), worst interval, count over budget and longest consecutive run over budget. A p99 below budget can still hide visible misses.
- Treat update intervals as a diagnostic. They include waits and can differ from the times players actually see new frames. For a strict 30 FPS floor, check for presentation gaps longer than one thirtieth of a second, allowing for measurement precision. At a steady 120 Hz that is four refresh intervals. At 60 Hz it is two. Report any misses and the time window tested.
- Check [Android frame pacing](https://developer.android.com/games/sdk/frame-pacing) with a device trace when possible. Confirm the trace contains the game's rendering surface. [Perfetto FrameTimeline](https://perfetto.dev/docs/data-sources/frametimeline) documents limitations for SurfaceView. If presentation data is missing, label the result as update timing and leave display pacing unverified.

## Finding the bottleneck

Keep the scene, refresh rate and starting quality fixed for each comparison. Temporarily disable automatic quality changes while isolating one cause. Re-enable them for the final run.

| Symptom | First experiment |
| --- | --- |
| First explosion, weapon or level change stutters | Compare a repeat run. Watch Godot's [pipeline compilation monitors](https://docs.godotengine.org/en/stable/tutorials/performance/pipeline_compilations.html), asset loading and first use of fonts. Exercise the actual materials and 2D effects during loading if needed. |
| Frame time grows with covered screen area | Lower 3D scale alone. Then separately test transparent particles, full-screen passes and glow. In a 2D game, change the expensive effect's own resolution or coverage. |
| Frame time grows with object count | Compare draw calls, material switches and CPU simulation. Batch compatible sprites or use instancing. Check the cost of updating inactive objects. |
| Text, combo or reward bursts hitch | Check missing symbols, system font fallback, changing font sizes and repeated text measurement. |
| Periodic spikes independent of the camera | Correlate with audio refills, saves, spawning, worker synchronization or resource uploads. |
| Performance drops as the device warms | Compare the same scene at the same quality and power settings. Check thermal state and test a lower sustained workload. |

## Adaptive quality in Starbreaker

[Starbreaker's controller](../games/starbreaker/scripts/frame_budget.gd) is an example for a **30 FPS floor**. Tune thresholds for each game. A 60 FPS target needs earlier intervention.

- Evaluate at least four frames over roughly 450 ms. Drop one level if the mean exceeds 27 ms or at least a quarter of samples exceed 27 ms. Recover one level after six seconds of windows averaging under 19 ms with no samples over 27 ms.
- [The renderer](../games/starbreaker/scripts/world_renderer_3d.gd) sets `Viewport.scaling_3d_scale` to 100%, 85%, 72% or 60%. At 60%, the 1280 × 960 panel needs a 768 × 576 3D buffer, just 36% of the original pixel count. Later steps reduce shadow, light and scenery work. Projectiles, the HUD and the precision marker stay at display resolution.
- Starbreaker uses fixed 4× 3D MSAA and disables 2D MSAA. Changing the sample count caused a first-use hitch on the development machine's software Vulkan renderer. Benchmark the choice on the handheld before adopting it elsewhere.
- Press **Start** in flight to inspect up to 600 recent gameplay intervals. At 60 FPS this covers about ten seconds. A second line counts missed update budgets for the current sortie, including the longest streak and worst individual interval. Presentation intervals require a device trace.

The [flight check](../games/starbreaker/tests/flight_check.gd) demonstrates an isolated test profile, seeded encounters, quality changes and bounds checks. The commands below use a fixed simulation step. They provide regression captures, including a minimum-scale view at the final boss. To evaluate automatic quality, run the game separately in real time and record the active tier at the same checkpoint.

```bash
# Run from the repository root
./games/starbreaker/tests/check.sh
CAPTURE_DIR=/tmp/starbreaker-handheld FRAMES_PER_SECTOR=12 ./games/starbreaker/tests/check.sh --resolution 1280x960
CAPTURE_DIR=/tmp/starbreaker-wide FRAMES_PER_SECTOR=12 ./games/starbreaker/tests/check.sh --resolution 1920x1080
```

## Results template

| Field | Record |
| --- | --- |
| Build and target | Game, build ID, Godot, renderer, FPS goal, budget in ms |
| Test environment | Device or host, RAM, OS, resolution, refresh rate, fan and power settings |
| Workload | Scene, seed or checkpoint, first or repeat run, warm-up and measurement duration |
| Quality | Start and end levels, scale, MSAA, transitions and visible changes |
| Visual review | Links to matched frames or clips, active render device, internal resolution, readability and details lost at lower tiers |
| Timing source | Headless, engine update, GPU trace or presentation intervals |
| Measurements | Sample count, average FPS, median / p99 / worst ms, misses and longest streak |
| Observations | Readability, audio, memory, thermal state, change tested and remaining issues |
