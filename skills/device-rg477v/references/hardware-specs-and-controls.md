# Anbernic RG477V Hardware Reference & Godot Input Mapping

## Hardware Summary

| Subsystem | Specification | Engineering Implication |
| :--- | :--- | :--- |
| **OS & SoC** | Android 14, MediaTek Dimensity 8300 (`4 nm`) | Export `arm64-v8a` via `./build/build_apk.sh`. |
| **CPU** | `1×` Cortex-A715 @ 3.35 GHz, `3×` A715 @ 3.20 GHz, `4×` A510 @ 2.20 GHz | Keep main thread responsive; move live audio synthesis or heavy gen to workers. |
| **GPU** | Arm Mali-G615 MC6 | Use Godot `mobile` Vulkan renderer + `ETC2/ASTC` VRAM compression. Measure alpha overdraw, shadows, and MSAA. |
| **Memory** | `8 GB` or `12 GB` shared LPDDR5X | Budget peak scene-transition RAM for the 8 GB model. |
| **Display** | `4.7"` LTPS `1280 × 960` (`4:3`) up to `120 Hz` + USB-C DP `1080p` (`16:9`) | Anchor HUD to central `1280 × 960`; test `1920 × 1080` expansion. |
| **Controls** | D-Pad, ABXY, dual Hall sticks (`L3`/`R3`), `L1`/`R1`, **digital** `L2`/`R2`, `Start`/`Select` | Respect upper vs. lower posture zones; digital trigger thresholds (`0.32`). |
| **Battery & Cooling** | `5,500 mAh`, active fan + heat pipe | Cap idle menus at 60 FPS; re-measure busy 3D scenes after 10–15 min warm-up. |

## Vertical Posture Layout

```text
        [ L2 (Digital) ]               [ R2 (Digital) ]
        [ L1 (Digital) ]               [ R1 (Digital) ]
   +-------------------------------------------------------+
   |            4.7"  1280 × 960  120Hz  (4:3)             |
   +-------------------------------------------------------+
   |     [ D-PAD ]                           ( X / Y )     |  <-- Upper Posture Zone
   |        +                              (Y/X)   (A/B)   |      (2D / Arcade / Menus)
   |                                         ( B / A )     |
   |                                                       |
   |       ( O )          [SELECT] [START]     ( O )       |  <-- Lower Posture Zone
   |   Left Hall Stick                     Right Hall Stick|      (3D / Twin-Stick)
   +-------------------------------------------------------+
```

## Minimal GDScript Digital Trigger & Deadzone Helper

```gdscript
static func bind_digital_trigger(action: String, axis: JoyAxis, deadzone: float = 0.32) -> void:
	if not InputMap.has_action(action):
		InputMap.add_action(action, deadzone)
	else:
		InputMap.action_set_deadzone(action, deadzone)
	var ev := InputEventJoypadMotion.new()
	ev.axis = axis
	ev.axis_value = 1.0
	InputMap.action_add_event(action, ev)
```
