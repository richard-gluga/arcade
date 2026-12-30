---
name: device-rg477v
description: >-
  Complete hardware optimization, 4:3 + 16:9 display scaling, physical vertical
  handheld ergonomics, controller prompts and bindings, digital L2/R2 trigger handling, Hall-effect stick
  deadzones, and APK deployment guide for the Anbernic RG477V
  (schemas/devices/rg477v.json). Activate whenever targeting or reviewing a
  game for the RG477V.
---

# Target Device Profile: Anbernic RG477V (`rg477v`)

The **Anbernic RG477V** is a vertical `4:3` `120 Hz` Android 14 handheld powered by the MediaTek Dimensity 8300 (`4 nm`) and Arm Mali-G615 MC6 GPU (`8 GB` / `12 GB` shared RAM, `1280 × 960` 4.7-inch LTPS panel + `1080p` `16:9` USB-C DisplayPort video out).

See [hardware-specs-and-controls.md](./references/hardware-specs-and-controls.md) for full hardware tables, posture zone diagram, and Godot `InputMap` setup code.

## 1. Pick a Frame Budget First

| Target | Interval | When to Use |
| :--- | ---: | :--- |
| **30 FPS** | `33.33 ms` | Acceptable floor for heavy 3D/shader games with adaptive `scaling_3d_scale` (e.g. Starbreaker) |
| **60 FPS** | `16.67 ms` | Standard baseline for responsive 2D, 2.5D, and 3D arcade games |
| **120 FPS** | `8.33 ms` | High-refresh mode for lightweight arcade games verified on physical hardware |

Record your chosen target in `manifest.json` (`devices[].fps_target`) and `README.md`. Track worst-frame spikes and consecutive misses, not just mean FPS.

## 2. Display Scaling (`4:3` Handheld + `16:9` USB-C TV)

- **Native HD 2D / 2.5D / 3D:** Use `1280 × 960` with `window/stretch/mode="canvas_items"` and `window/stretch/aspect="expand"`. Keep gameplay decisions and HUD anchored inside the central `1280 × 960` (`4:3`) box so connecting a `1920 × 1080` (`16:9`, +69% pixels) external display reveals extra side scenery cleanly without stretching or clipping.
- **Pixel Art Integer Divisors of `1280 × 960`:** Use `640 × 480` (`2×`), `320 × 240` (`4×`), `256 × 192` (`5×`), or `160 × 120` (`8×`) with `mode="viewport"`, `scale_mode="integer"`, and `Nearest` filtering.
- Check text, silhouettes, and HUD gauges at actual **4.7-inch physical size**—tiny 12 px desktop labels vanish on a pocket screen.

## 3. Five Mandatory Physical Control Rules

1. **Respect Vertical Handheld Thumb Posture Zones:**
   - Upper zone holds **D-Pad + ABXY**; lower zone holds **Left + Right Hall-Effect Sticks**.
   - Mirror 2D/arcade/menu movement on **both D-Pad and Left Stick** simultaneously.
   - **Never** require simultaneous `D-Pad + Left Stick` or simultaneous `ABXY + Right Stick` ("claw grip"). For twin-stick games (`Left Stick + Right Stick`), bind fire/dash/actions to **`L1` / `R1` / `L2` / `R2`**.
2. **`L2` and `R2` Are Digital Microswitches (NOT Analog):**
   - Never require partial analog trigger feathering (e.g. 30% throttle on `R2`). Bind `JOY_AXIS_TRIGGER_LEFT` / `JOY_AXIS_TRIGGER_RIGHT` with a crisp `0.30–0.35` threshold.
3. **Hall-Effect Stick Deadzones (`0.14–0.25`):**
   - Zero drift allows responsive inner deadzones (`0.15` for smooth 3D steering/aiming; `0.22–0.25` for discrete 4-way menus/grids).
   - **Never** bind destructive instant actions (such as falling-block Hard Drop) to raw `Left Stick Up` where fast lateral sweeps can misfire.
4. **Match prompts to the handheld**
   - Use the [button table and Android input notes](references/hardware-specs-and-controls.md#button-prompts) when binding actions. In bottom, right, left, top order, Godot reports `A B X Y` and the RG477V caps read **B A Y X**. Treat Godot names as positions. Show readable letters, **Start**, **Select** and the shoulder labels the player can find on the device. Dots or compass words alone are ambiguous.
   - Start the RG477V build with handheld prompts before the first input. Support Xbox lettering for alternate layouts. When the OS mode is unknown, make the choice accessible by D-pad before confirmation and remember it. Keep desktop keyboard prompts available.
   - Verify the prompts against actual bindings using the [controller tests](../test-and-profile/SKILL.md#controller-prompts). A desktop screenshot alone cannot verify a handheld mapping.
5. **Optional Touch, Gyro & Haptics:**
   - Never force mid-action touch taps while thumbs are on physical controls.
   - Provide Pause menu toggles whenever using `Input.get_gyroscope()` or haptics (`15–45 ms` tactile pulses).

## 4. Packaging & Hardware Verification

- Build and cryptographically verify the `arm64-v8a` APK:
  ```bash
  ./build/build_apk.sh <id>
  ./build/build_apk.sh <id> --release
  ```
- **Obtainium & Zero-Permission Android Compatibility:** Commit `games/<id>/export_presets.cfg` with `architectures/arm64-v8a=true`, zero network permissions (`permissions/internet` off), a globally unique `package/unique_name` (`com.opensloparcade.<id>` for new games; preserve established package IDs on existing games), `version/name` matching `manifest.json` `version`, and an integer `version/code >= 1` incremented on every game update. This lets handheld players track automatic updates and changelogs in Obtainium without granting any game APK `INTERNET` access.
- Deploy over Wi-Fi 6E or USB-C `adb` once hardware is connected:
  ```bash
  ./build/build_apk.sh <id> --deploy <RG477V_IP>:<PORT> --launch
  ```
- Keep `manifest.json` `devices[].status` set to `"supported"` until physical RG477V frame-pacing and thermal playtests are measured, then promote to `"verified"`.
