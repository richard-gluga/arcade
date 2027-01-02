# Anbernic RG477V — Target hardware and game optimization guide

The RG477V is the primary target for games in `games/<slug>/`. Start new games and visual overhauls with the [art direction guide and brief template](ART_DIRECTION.md). Use this hardware guide for rendering, controls, audio and saves, and the [performance test guide](RG477V_PERFORMANCE.md) to reproduce slow frames and record results. Keep desktop Linux keyboard controls for development and automated testing.

## 1. Pick a frame budget before building the scene

The [RG477V display](https://anbernic.com/products/rg477v) supports **up to 120 Hz**. Choose a sustained gameplay target for each game and record it in that game's README. Leave time for input, simulation, audio, rendering and occasional bursts of work.

| Gameplay target | Frame interval | When to try it |
| --- | ---: | --- |
| 30 FPS | 33.33 ms | A possible floor for effects-heavy 3D games such as Starbreaker |
| 60 FPS | 16.67 ms | A starting point for responsive arcade games |
| 120 FPS | 8.33 ms | A high-refresh option for games that sustain it on the handheld |

A game can average 60 FPS and still miss a 30 FPS floor during a boss attack. Track long frames and consecutive misses. State the device, build, scene and run duration alongside any measured FPS claim.

## 2. Hardware and engineering implications

[Anbernic's specifications](https://anbernic.com/a/shop/products/rg477v) describe the hardware. Measure sustained performance with the actual build, display mode and cooling settings.

| Subsystem | Specification | Design implication |
| --- | --- | --- |
| System | Android 14, Dimensity 8300, 4 nm | Export `arm64-v8a` with the workspace build script. |
| CPU | 1× Cortex-A715 at 3.35 GHz, 3× A715 at 3.20 GHz, 4× A510 at 2.20 GHz | Keep the main thread responsive. Profile before moving work to workers. |
| GPU | Arm Mali-G615 MC6 | Start with Godot Mobile and Vulkan. Measure transparency, shadow and multisampling costs. |
| Memory and storage | 8 GB / 128 GB or 12 GB / 256 GB, microSD up to 2 TB | Measure peak memory during scene transitions on the smaller model when possible. Android and graphics share memory with the game. |
| Display | 4.7-inch laminated LTPS touchscreen, 1280 × 960, 4:3 | Check text, silhouettes and effects at actual handheld size. |
| Video output | USB-C DisplayPort up to 1080p | Check the viewport the OS exposes. A 1920 × 1080 surface has about 69% more pixels than the panel. |
| Controls | D-pad, ABXY, Hall sticks with L3/R3, L1/R1, digital L2/R2, Start and Select | See section 7 for reach, bindings and deadzones. |
| Sensors and feedback | Six-axis motion sensor, vibration motor | Provide toggles for motion and haptics. |
| Cooling | Fan and heat pipe | Repeat demanding scenes after warm-up and record the fan mode. |
| Wireless and audio | Wi-Fi 6E, Bluetooth 5.3, stereo speakers, 3.5 mm jack | Check audio and controller latency on the intended output route. |
| Battery and chassis | 5,500 mAh, 27 W charging, 153 × 105.7 × 23 mm, 334 g | Cap idle menus where appropriate and measure drain during sustained play. |

## 3. Engine and build

Use **Godot 4.8+** and the [workspace APK compiler](../build/README.md). Start with the **Mobile** renderer on Vulkan. Compare Compatibility for simple 2D projects when it supports every required effect. If a feature requires Forward+, prototype its busiest scene on the device before committing to it. Check [Godot's renderer comparison](https://docs.godotengine.org/en/stable/tutorials/rendering/renderers.html) for feature support.

Use a debug build to investigate problems and a release-optimized build to measure gameplay. Record the actual renderer and active refresh rate. A successful APK export verifies packaging only.

### Local PC playtesting (`run.sh` debug defaults) vs. RG477V deployment

On this Linux development VM, Vulkan lacks GPU passthrough and falls back to CPU software rasterization (`Mesa llvmpipe`), whereas OpenGL 4.3 (`--rendering-method gl_compatibility`) exposes hardware-accelerated **`virgl (AMD Radeon 780M Graphics)`** passthrough. On CPU `llvmpipe`, `4×` 3D MSAA, directional shadow maps, multi-pass HDR glow, `16×` anisotropic filtering, dual-lobe clearcoat/normal BRDFs, and per-frame sky cubemap convolution run **15–50× slower** than on the RG477V's **Arm Mali-G615 MC6** GPU.

Every game in `games/<slug>/` must follow this **dual-profile workflow** so local playtesting is smooth (~50–60 FPS) without ever watering down RG477V visuals:

1. **Keep RG477V hardware defaults uncompromised.** Keep `renderer/rendering_method="mobile"` in `project.godot` for the RG477V APK export (`./build/build_apk.sh <slug>`). Never strip shipping shaders, MSAA, shadows, lighting, or post-processing globally in Android builds.
2. **Default interactive `./games/<slug>/run.sh` to fast debug-playtest settings.** On interactive desktop launches (when none of `--full`, `--headless`, `--script`, `--write-movie`, `--import`, or `--export-*` is passed), `run.sh` automatically launches Godot with `--rendering-method gl_compatibility --disable-vsync -- --quality=debug` (and paces active gameplay at `Engine.max_fps = 60` when VSync is disabled). Keep a CPU `llvmpipe` fallback (`PLAYTEST_VULKAN=1` or software-adapter auto-detection) that disables `3D MSAA`, `hdr_2d`, shadows, glow, sky-IBL, and decodes compressed BC7 background textures once at startup.
3. **Provide `--full` and `--quality=` overrides.** Support `./games/<slug>/run.sh --full` (for shipping Vulkan Mobile settings) and `-- --quality=ultra` / `--quality=full` (plus an in-game Pause quality selector) so automated tests (`tests/check.sh`, `tests/review.gd`) and visual art reviews always verify true uncompromised RG477V quality.

## 4. Graphics that hold up on the handheld

Finish one representative playable scene with the normal camera and HUD. [Compare visual quality](RG477V_PERFORMANCE.md#compare-visual-quality) at the highest detail, in ordinary play and at the lowest supported detail before applying the style to more levels. The [Starbreaker brief](STARBREAKER_ART_DIRECTION.md) shows how to plan this for a shooter.

1. **Establish a visual hierarchy.** Give each environment a distinct palette, lighting direction and landmark. Keep the play area quieter than the edges. Use shape, contrast and motion to distinguish hazards from rewards. Check that explosions leave the player, enemy attacks and timing cues visible.
2. **Spend detail where players see it.** Check mesh winding, normals and silhouettes before adding polygons. Enable backface culling (`CULL_BACK`) on outward-wound closed solids instead of leaving `CULL_DISABLED` on opaque 3D meshes. Use close-up materials in menus, simpler distant LODs in motion (such as streamlined distant wheel or prop meshes beyond 25–30 m) and a hit flash that preserves the shape of the target. Texture, parallax and instanced geometry can give a scene depth without shading every layer procedurally.
3. **Batch and chunk repeated work for frustum culling.** Reuse meshes and materials, group compatible sprites by texture where draw order permits and use `MultiMesh` for repeated props. Split large continuous 3D circuits/levels and large `MultiMesh` prop sets into spatial sectors or quadrants so Godot's frustum culler can reject off-camera geometry (a single level-wide mesh or `MultiMesh` can never be frustum-culled). When thinning `MultiMesh.visible_instance_count` in lower tiers, interleave instances spatially so density drops evenly across the whole map. In 2D vector HUDs, cache static shapes (minimaps, gauge arcs) as `PackedVector2Array`s drawn via single `draw_polyline` calls rather than hundreds of per-frame `draw_line` / `draw_arc` calls. Pool lights and emitters and test the largest overlapping burst. See [Godot GPU optimization](https://docs.godotengine.org/en/stable/tutorials/performance/gpu_optimization.html).
4. **Limit full-screen passes and redundant sky/ocean shading.** Keep procedural `shader_type sky` shaders time-invariant (avoid `TIME` unless sky motion is essential) with `Sky.process_mode = Sky.PROCESS_MODE_AUTOMATIC` (`RADIANCE_SIZE_128`) so Godot bakes the sky and GGX radiance cubemap once at load instead of re-convolving every frame. Spawn opaque foreground terrain and track meshes before large analytical water or backdrop shaders so Early-Z depth rejection skips hidden pixels. Compare HDR, glow, shadows and screen copies individually on the device.
5. **Choose anti-aliasing separately for 2D and 3D.** Compare MSAA off, 2× and 4× at the same camera position and in motion. Keep the selected sample count fixed during action. Changing it can trigger [Vulkan pipeline compilation](https://docs.godotengine.org/en/stable/tutorials/performance/pipeline_compilations.html). Test the first use of each material, particle effect and HUD overlay on a cold launch.
6. **Import for Android.** Keep `textures/vram_compression/import_etc2_astc=true` under `[rendering]`. Select VRAM compression and mipmaps for appropriate scenery and 3D textures. Inspect thin lines, atlas edges, UI and pixel art for compression damage. Check the exported APK for the intended texture variants. See [Godot image imports](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_images.html).
7. **Protect gameplay as quality changes.** Reduce decorative effects and [3D resolution](https://docs.godotengine.org/en/stable/tutorials/3d/resolution_scaling.html) under sustained load. Preserve input, timing, hitboxes, gameplay objects, text and aiming cues. Pure 2D games need separate controls for costly background and particle effects. See the [worked example](RG477V_PERFORMANCE.md#adaptive-quality-in-starbreaker).

## 5. CPU, text and audio

- **Profile bursts as well as steady play.** Check spawning, scores, hit effects, saves and scene changes. Reuse buffers and pool short-lived objects where allocation or deletion appears in the trace.
- **Bundle the glyphs you draw.** Exercise numerals, punctuation, button prompts, symbols and supported languages. Use explicit fallback fonts and include their licenses. Animate banner scale with a transform so the font rasterizer can reuse a fixed glyph size.
- **Keep heavy work off the critical path.** Prepare meshes and immutable data during loading. For independent CPU work, consider `WorkerThreadPool` and return results to the main thread. Follow [Godot's thread safety guidance](https://docs.godotengine.org/en/stable/tutorials/performance/thread_safe_apis.html).
- **Measure audio under load.** If live synthesis competes with gameplay, use a dedicated producer with a bounded queue. Keep scene changes on the main thread and join the worker before releasing playback. Check for skips, latency and clean suspend/resume with music and dense effects enabled.

## 6. Handheld display and USB-C video output

### Integer Pixel Scaling Matrix (4:3 Native Panel)
The panel uses landscape coordinates (`window/handheld/orientation=0`). These viewport sizes divide evenly into 1280 × 960. For pixel art, check camera movement and pixel alignment in motion.

| Visual Style | Virtual Viewport | Integer Scale | Godot Stretch Settings |
| :--- | :---: | :---: | :--- |
| **Native HD 2D / 3D / Vector** | `1280 × 960` | `1×` | `mode="canvas_items"`, `aspect="expand"` |
| **Detailed Modern Pixel / Retro 3D** | `640 × 480` | `2×` | `mode="viewport"`, `scale_mode="integer"`, `Nearest` filter |
| **16-Bit / 32-Bit Pixel Art** | `320 × 240` | `4×` | `mode="viewport"`, `scale_mode="integer"`, `Nearest` filter |
| **Compact Handheld Pixel Art** | `256 × 192` | `5×` | `mode="viewport"`, `scale_mode="integer"`, `Nearest` filter |
| **Chunky Pocket Retro** | `160 × 120` | `8×` | `mode="viewport"`, `scale_mode="integer"`, `Nearest` filter |

### Designing for Both Handheld (`4:3`) and USB-C Docked TV (`16:9` 1080p)
- For HD games, use `window/stretch/aspect="expand"` to expose more scenery when the OS provides a wider viewport. Anchor essential HUD panels and gameplay to the central 4:3 region. Check touch coordinates, camera framing and background seams after resizing.
- For local multiplayer, test controller assignment with the built-in controls and external Bluetooth controllers.
- Scale movement and timers by elapsed time or use a fixed simulation tick. With vsync enabled, `Engine.max_fps = 0` removes the engine cap. Achievable FPS still depends on display mode and workload. Test 60 Hz and 120 Hz separately when available.

---

## 7. Physical Controls, Ergonomics, Gyro & Haptics Guidelines

```
        [ L2 (Digital) ]               [ R2 (Digital) ]
        [ L1 (Digital) ]               [ R1 (Digital) ]
   +-------------------------------------------------------+
   |                                                       |
   |            4.7"  1280 × 960  120Hz  Touch             |
   |                       (4 : 3)                         |
   |                                                       |
   +-------------------------------------------------------+
   |     [ D-PAD ]                           ( X / Y )     |  <-- Upper Posture Zone
   |        +                              (Y/X)   (A/B)   |      (2D / Arcade / Menus)
   |                                         ( B / A )     |
   |                                                       |
   |       ( O )          [SELECT] [START]     ( O )       |  <-- Lower Posture Zone
   |   Left Hall Stick     [FN / HOME]    Right Hall Stick |      (3D / Twin-Stick)
   |    (RGB + L3)                         (RGB + R3)      |
   +-------------------------------------------------------+
```

### Mandatory Control Design Rules for RG477V

1. **Respect the Two Thumb Posture Zones (Vertical Handheld Ergonomics)**
   * On a vertical handheld, moving thumbs rapidly between the upper D-Pad/ABXY and lower analog sticks mid-combat causes hand cramp, and "claw-gripping" D-Pad + Left Stick simultaneously is uncomfortable.
   * **For 2D / Arcade / Puzzle / Platformer games:** Mirror movement on **both** the D-Pad and Left Analog Stick simultaneously so players can choose whichever posture feels best.
   * **Never require simultaneous D-Pad + Left Stick** or **simultaneous ABXY + Right Stick** inputs. (When using twin-stick aiming with Left Stick + Right Stick, bind primary fire/dash/actions to **`R1` / `R2` / `L1` / `L2`** shoulder buttons!).

2. **`L2` and `R2` Are Digital Microswitches — NOT Analog Triggers**
   * Never design mechanics that *require* partial analog trigger pull (e.g., 30% gas/brake feathering on `R2`/`L2`). If analog speed modulation is needed, bind it to an analog stick axis or provide tap/feathering-friendly digital curves.
   * In Godot `InputMap`, bind `L2`/`R2` to `JOY_AXIS_TRIGGER_LEFT` / `JOY_AXIS_TRIGGER_RIGHT` with a crisp threshold (`deadzone = 0.30–0.35`) so digital actuation registers instantaneously.

3. **Tight Hall-Effect Analog Stick Deadzones (`0.14 – 0.22`)**
   * The RG477V uses magnetic **Hall-Effect sticks** with zero potentiometer drift. Use responsive inner deadzones (`0.15` for smooth 3D/twin-stick movement; `0.22–0.25` for discrete 4-way menu/grid actions) and **avoid binding destructive instant actions (like falling-block Hard Drop) to raw Left Stick Up** so fast lateral stick sweeps never misfire.

4. **Handle Anbernic's Xbox vs. Nintendo Face-Button Toggle**
   * Anbernic's Android Quick Settings lets users flip between **Nintendo layout** (`B` = South, `A` = East, `Y` = West, `X` = North) and **Xbox layout** (`A` = South, `B` = East, `X` = West, `Y` = North).
   * Always bind gameplay actions by **physical diamond position** (`JOY_BUTTON_A` = South, `JOY_BUTTON_B` = East, `JOY_BUTTON_X` = West, `JOY_BUTTON_Y` = North) and pair every action with intuitive **Linux Desktop Keyboard** bindings (`Arrows`/`WASD`, `Space`, `Z`/`X`/`C`, `Enter`, `Esc`) so every game can be playtested locally via `./games/<slug>/run.sh`.
   * Resolve every on-screen prompt from the action and active layout using the [button table and Android trigger notes](../skills/device-rg477v/references/hardware-specs-and-controls.md#button-prompts). Show RG477V lettering from the first screen and let the player change labels if the pairs are reversed. Run the [controller checks](../skills/test-and-profile/SKILL.md#controller-prompts) before reporting support.

5. **Touchscreen, 6-Axis Gyro & Tactile Haptics**
   * **Touchscreen = Optional Convenience Only:** Thumbs rest below the screen during handheld play; never force mid-action touch taps when hands are on physical controls, though touch is great for menus, deckbuilders, level editors, and puzzle selection.
   * **6-Axis Gyro (`Input.get_gyroscope()`):** Great for subtle holographic background/UI tilt parallax, precision gyro-aiming assist in 3D shooters, or tilt minigames (always include a zero-calibration offset or toggle in pause settings).
   * **Haptics:** Use brief, crisp rumble/vibration pulses (`15–45 ms`) on heavy impacts, wall-kicks, or collectibles—always with an option to disable in pause settings.

---

## 8. Mandatory Save-Game, Lifecycle & Packaging Checklist

Every game added under `games/<slug>/` **must** implement these baseline standards:

- [ ] **Atomic Save & Built-In Auto-Save (`user://`):** Write profile data, unlocks, settings, and mid-run suspended states to a `.tmp` file first, `flush()`, and atomically rename (`DirAccess.rename_absolute`) so sudden battery cutoff can never corrupt save files.
- [ ] **Android Handheld Sleep & Focus Hooks:** Override `_notification(what)` (with `get_tree().set_auto_accept_quit(false)`) to handle:
  - `NOTIFICATION_APPLICATION_PAUSED` → **Immediately auto-save AND auto-pause active gameplay** (pressing the RG477V power button to sleep the screen must never leave gameplay running unpaused).
  - `NOTIFICATION_APPLICATION_FOCUS_OUT` → Immediately auto-save.
  - `NOTIFICATION_WM_GO_BACK_REQUEST` → Toggle pause menu (and auto-save) rather than abruptly killing the app.
  - `NOTIFICATION_WM_CLOSE_REQUEST` → Flush save state cleanly before `get_tree().quit()`.
- [ ] **Desktop Launcher (`games/<slug>/run.sh`):** Include an executable `run.sh` that defaults interactive desktop sessions to fast debug-playtest settings (`--rendering-method gl_compatibility --disable-vsync -- --quality=debug`), supports `--full` for shipping Vulkan Mobile settings, and passes non-interactive test/capture/export invocations (`--headless`, `--script`, `--write-movie`, `--import`, `--export-*`) straight through untouched.
- [ ] **Android `arm64-v8a` APK Verification (`./build/build_apk.sh <slug>`):**
  - Compile and verify a signed `arm64-v8a` Immersive Fullscreen `.apk` into `build/dist/`:
    ```bash
    ./build/build_apk.sh <slug>
    ```
  - Deploy wirelessly over **Wi-Fi 6E** once paired via `adb`:
    ```bash
    ./build/build_apk.sh <slug> --deploy <RG477V_IP>:<PORT> --launch
    ```
