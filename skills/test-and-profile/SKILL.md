---
name: test-and-profile
description: >-
  Guides deterministic headless regression tests (tests/check.sh), sRGB-safe
  multi-tier visual screenshot captures, frame-budget measurement (median, p99,
  worst ms, consecutive misses), adaptive quality tuning, and honest separation
  of desktop previews from physical handheld profiling. Activate when testing,
  capturing screenshots, debugging hitches, or benchmarking a game.
---

# Testing, Visual Verification & Performance Profiling

Every game in `games/<id>/` must ship an automated headless check (`manifest.testing.check_command`) and distinguish desktop preview diagnostics from physical hardware measurements.

## 1. What Each Test Layer Proves

| Layer | Purpose | Limitation |
| :--- | :--- | :--- |
| **Linux headless (`--headless`)** | Deterministic simulation, AI/route logic, save/restore round-trips, zero script/shader errors | Skips real GPU rasterization and display pacing. |
| **Desktop OpenGL (`virgl` debug)** | Smooth 60 FPS interactive keyboard/controller playtesting via `./games/<id>/run.sh` | Uses simplified Compatibility shaders/quality. |
| **Desktop Vulkan (`--full` / `llvmpipe`)** | True shipping Mobile shader compilation, draw-call counts, multi-tier & `4:3`/`16:9` visual composition | CPU software Vulkan timings (`3–45 FPS`) do **not** predict Mali-G615 hardware speed. |
| **Physical Device Release APK** | True sustained FPS, cold-start shader compilation hitches, display pacing, thermals, audio latency, haptics | Must be measured on physical hardware via `adb` / Perfetto / in-game `FrameBudget`. |

**Never** claim physical device FPS based on desktop `virgl` or `llvmpipe` numbers.

## 2. Writing Deterministic Headless Tests

The shell examples below are local commands. Community PRs should include game-native test cases and reproduction steps. Keep custom shell wrappers local and leave existing host scripts unchanged.

1. Isolate player saves in a temporary directory so tests never pollute local profiles:
   ```bash
   export XDG_DATA_HOME="$(mktemp -d /tmp/<id>-check.XXXXXXXX)"
   trap 'rm -rf -- "$XDG_DATA_HOME"' EXIT
   ```
2. Run `./run.sh --headless --import` first and fail immediately if stderr/stdout contains `SCRIPT ERROR` or `^ERROR:`.
3. Seed RNGs deterministically, run headless gameplay scenarios (`--headless --audio-driver Dummy --script res://tests/check.gd` for Godot, or `node --check` + `node --test` for `web-static`), assert invariants (physics, UI bounds, save `validate`/`merge` round-trips and monotonic personal-best records, pause/resume), and print a clear pass marker.

### Controller prompts

For gamepad titles, test the path from input event to action and displayed prompt. Use an expected table independent of the game's resolver. See the [RG477V reference](../device-rg477v/references/hardware-specs-and-controls.md#button-prompts) and [Cold Trace tests](../../games/cold_trace/tests/check.gd).

1. Start from a clean handheld profile before any key press and from an older save. Check all four face buttons in both layouts, keyboard fallback, the return to gamepad, saved preferences and ignored drift or system events.
2. Feed press, hold and release events through the real bindings, including a nonzero pad slot. Check gameplay and menu outcomes for the advertised buttons, D-pad, stick, Start, Select and shoulders. Where triggers are used, cover axis thresholds, Android digital events and both reports in one pull. A single pull must fire a one-shot action once.
3. Inspect the opening screen, playable HUD, context hints, pause/help and results with the handheld layout explicitly selected at both aspect ratios. Check the longest labels and alternate layout. Record actual device, controller mode and views checked. Mark physical verification pending until someone presses the indicated buttons on the hardware.

## 3. Capturing Accurate Multi-Tier Visual Reviews

- **Capture screenshots separately from timed benchmark runs** so GPU readback and PNG/WebP encoding never skew frame-time percentiles.
- **Convert linear HDR viewports to sRGB:** Reading an HDR 2D/3D viewport (`Image.FORMAT_RF` / `FORMAT_RGBAH`) returns linear floats that look artificially dark if saved straight to PNG. Always convert linear HDR readbacks via `img.convert(Image.FORMAT_RGBA8)` + `img.linear_to_srgb()` (see [capture_helper.gd](./resources/capture_helper.gd)).
- **Compare matched moments:** Capture the exact same seeded frame across `Full`/`Ultra`, `Auto`, and `Minimum` quality at both `1280 × 960` (`4:3`) and `1920 × 1080` (`16:9`, e.g. under `xvfb-run -a` if headless X11 is needed), then visually inspect the saved images.

## 4. Measuring Frame Budgets & Isolating Bottlenecks

- Sample `Time.get_ticks_usec()` at a fixed point in `_process` (resetting across OS pause/suspend). Report **mean FPS, median ms, p99 ms, worst ms, total frames over budget, and longest consecutive miss streak**.
- For adaptive quality (`FrameBudget`), evaluate ~450 ms windows: step down one tier quickly when mean or >=25% of frames exceed threshold, and require ~6 seconds of clean headroom before stepping back up. Keep HUD, projectiles, and critical cues at native resolution across all tiers.
- **Symptom quick-triage:**
  - *Stutter only on first explosion/transition:* Vulkan pipeline compilation or font/resource upload -> pre-warm materials on title/loading frame and keep MSAA sample count fixed.
  - *Slowdown scales with screen coverage:* Fillrate/overdraw -> test `scaling_3d_scale`, full-screen passes, glow, and alpha particle overlap independently.
  - *Slowdown scales with object count:* Draw calls or script ticks -> use `MultiMesh` sector chunks, atlas batching, and sleep off-screen entities.
  - *Periodic spikes unrelated to camera:* Audio buffer underruns, unbatched saves, or GC churn.

## 5. Recording Results

Record every test run in `games/<id>/README.md` stating the **build/commit, renderer & render device (e.g. `virgl`, `llvmpipe`, or physical `Mali-G615`), resolution, active quality tier, views checked, and timing metrics**, marking physical device verification `"pending"` whenever untested on hardware.
