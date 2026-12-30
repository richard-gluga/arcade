---
name: build-godot-game
description: >-
  Scaffolds, configures, and optimizes Godot 4.8+ arcade games with controller
  bindings and prompts, dual-profile desktop playtesting (run.sh), GPU culling and
  batching, atomic saves, Android sleep/back lifecycle hooks, and clean APK
  packaging. Activate when creating or modifying a Godot game in this repo.
---

# Building Godot 4.8+ Arcade Games

Every Godot game lives in `games/<id>/` as clean, human-inspectable source code (`.gd`, `.gdshader`, `.tscn`, `.tres`, SVG/PNG/OGG/TTF assets) with zero ad/telemetry SDKs and zero precompiled binaries.

## 1. Required Project Configuration (`project.godot`)

Configure `games/<id>/project.godot` for crisp `4:3` handheld output (`1280 × 960`) that expands cleanly to `16:9` (`1920 × 1080`) without stretching HUD proportions:

```ini
[application]
config/name="Your Game Title"
run/main_scene="res://scenes/main.tscn"
config/features=PackedStringArray("4.8", "Mobile")
config/icon="res://icon.svg"

[display]
window/size/viewport_width=1280
window/size/viewport_height=960
window/size/resizable=true
window/stretch/mode="canvas_items"
window/stretch/aspect="expand"
window/handheld/orientation=0
window/vsync/vsync_mode=1

[rendering]
renderer/rendering_method="mobile"
renderer/rendering_method.mobile="mobile"
textures/vram_compression/import_etc2_astc=true
```

*(For pixel-art games, use an integer divisor of `1280 × 960`—`640×480`, `320×240`, `256×192`, or `160×120`—with `mode="viewport"`, `scale_mode="integer"`, and `Nearest` texture filtering.)*

Add `games/<id>/.gitignore` containing `.godot/` so imported VRAM caches are never committed.

## 2. Dual-Profile Launcher (`games/<id>/run.sh`)

Linux development hosts without Vulkan GPU passthrough fall back to CPU `Mesa llvmpipe` (15–50× slower on MSAA/shadows/HDR than mobile hardware), while OpenGL Compatibility (`gl_compatibility`) uses hardware-accelerated `virgl`.

1. Copy [run.sh.template](./resources/run.sh.template) to `games/<id>/run.sh` and `chmod +x` it.
2. **Keep `project.godot` shipping defaults uncompromised** (`renderer/rendering_method="mobile"` for Android APKs).
3. In game startup code, parse `--quality=debug|full|ultra|auto`:
   - In `--quality=debug` (the interactive `./games/<id>/run.sh` default), pace `Engine.max_fps = 60` when VSync is disabled and never persist temporary CLI quality overrides into the player's save file.
   - Detect software Vulkan (`RenderingServer.get_rendering_device()` `DEVICE_TYPE_CPU`) to disable `3D MSAA`, directional shadows, and expensive glow, and decode compressed background textures once at load.
   - Support `./games/<id>/run.sh --full` for true shipping Vulkan Mobile visuals.

## 3. Universal GPU & CPU Optimization Rules

Apply these wins upfront—they speed up both mobile GPUs (Mali-G615) and desktop playtesting:

- **Static sky baking:** Keep `shader_type sky` shaders free of `TIME` with `Sky.process_mode = Sky.PROCESS_MODE_AUTOMATIC` (`RADIANCE_SIZE_128`) so radiance cubemaps bake once at startup (`0 ms/frame`).
- **Sector chunking & backface culling:** Split large 3D circuits/levels and `MultiMesh` prop sets into spatial quadrants/sectors so Godot's frustum culler rejects off-camera geometry. Enable `CULL_BACK` on closed outward-wound solids.
- **Early-Z ordering:** Spawn opaque terrain/foreground before analytical water or full-screen background shaders; skip shading pixels hidden behind opaque 2D playfields.
- **2D vector HUD batching:** Cache static minimaps, arcs, and panel outlines as `PackedVector2Array` polylines drawn in single `draw_polyline` calls instead of hundreds of per-frame `draw_arc`/`draw_line` calls.
- **Fixed MSAA sample count:** Never toggle MSAA sample counts mid-action (triggers Vulkan pipeline recompilation hitches); warm up core gameplay materials on the first loading/title frame.
- **Bundled fonts + licenses:** Bundle `.ttf`/`.otf` fonts explicitly alongside their `OFL.txt` or `LICENSE.txt` files in the same directory; animate popup text scale via transforms so glyph atlases aren't re-rasterized every frame.

## 4. Mandatory Atomic Saves, Schema Hygiene & Lifecycle Hooks

1. **Atomic, schema-versioned writes (`user://`):** Write clean JSON saves (`{ "version": 1, "records": { "highScore": 0 }, ... }`) to `user://save.json.tmp`, call `flush()`, and atomically rename via `DirAccess.rename_absolute` so sudden power loss never corrupts player progress. Keep all-time `records` monotonic (`max(old, new)`) and never call `JavaScriptBridge`, Android JNI, or network telemetry APIs from GDScript.
2. **Sleep, Focus & Back handling:** Call `get_tree().set_auto_accept_quit(false)` and handle `_notification(what)`:
   - `NOTIFICATION_APPLICATION_PAUSED`: Immediately auto-save **and** pause active gameplay.
   - `NOTIFICATION_APPLICATION_FOCUS_OUT`: Immediately auto-save.
   - `NOTIFICATION_WM_GO_BACK_REQUEST`: Toggle the pause menu (and auto-save) instead of abruptly quitting.
   - `NOTIFICATION_WM_CLOSE_REQUEST`: Flush saves cleanly before `get_tree().quit()`.

## 5. Controller bindings and on-screen prompts

Give each action a named binding with keyboard and controller inputs. Use that definition for both `InputMap` and a single prompt resolver. Pass the action to the HUD, menus, tutorial text, contextual hints, pause help and results. Copying letters from `JOY_BUTTON_*` or keeping a second list of prompt indices can reverse both face-button pairs on a handheld.

For RG477V builds and desktop captures, follow the [handheld mapping](../device-rg477v/references/hardware-specs-and-controls.md#button-prompts), including the startup layout, Start/Select, controller slots and Android triggers. Add [input and prompt tests](../test-and-profile/SKILL.md#controller-prompts) whenever adding or changing a control.

## 6. Verification Steps

1. Run headless checks: `./games/<id>/tests/check.sh` (must exit `0` with zero `SCRIPT ERROR` or `ERROR:` lines).
2. Compile and verify the signed `arm64-v8a` APK: `./build/build_apk.sh <id>` (commit `games/<id>/export_presets.cfg` with a globally unique `package/unique_name="com.opensloparcade.<id>"`, `architectures/arm64-v8a=true`, `exclude_filter="tests/*,store/*,manifest.json,*.md"`, and zero network permissions so game APKs stay 100% offline while remaining trackable via Obtainium).
3. When updating an existing game, bump `manifest.json` -> `version` (keeping Godot `config/version` and Android `export_presets.cfg` `version/name` aligned, incrementing `version/code`, and preserving the established `package/unique_name` so Android & Obtainium upgrades keep player saves) and prepend a succinct release entry to `manifest.json` -> `changelog`.
4. Validate manifest, Android preset, changelog, and source safety: `python3 ./build/validate_repo.py <id>`.
