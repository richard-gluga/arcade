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

## Button prompts

Map each action to a physical control first. Resolve its displayed label for the active layout everywhere, including help sentences. Keep the action bound when switching lettering. The two columns in the diagram above follow this order.

| Physical position | Godot normalized input | RG477V cap (Nintendo) | Xbox controller |
| --- | --- | --- | --- |
| Bottom | `JOY_BUTTON_A` | B | A |
| Right | `JOY_BUTTON_B` | A | B |
| Left | `JOY_BUTTON_X` | Y | X |
| Top | `JOY_BUTTON_Y` | X | Y |
| Start | `JOY_BUTTON_START` | Start | Menu |
| Select | `JOY_BUTTON_BACK` | Select | View |
| Shoulders | `JOY_BUTTON_LEFT_SHOULDER`, `JOY_BUTTON_RIGHT_SHOULDER` | L1, R1 | LB, RB |
| Triggers | `JOY_AXIS_TRIGGER_LEFT`, `JOY_AXIS_TRIGGER_RIGHT` | L2, R2 | LT, RT |
| Stick clicks | `JOY_BUTTON_LEFT_STICK`, `JOY_BUTTON_RIGHT_STICK` | L3, R3 | LS, RS |

The handheld's face-button setting affects the first four rows. Keep the other handheld labels when switching face lettering.

For example, a bottom-button interaction should show **B Use** on RG477V and **A Use** with Xbox lettering. [Godot's JoyButton table](https://docs.godotengine.org/en/stable/classes/class_@globalscope.html#enum-globalscope-joybutton) describes the normalized positions. [Anbernic's controller modes](https://anbernic.com/a/shop/content/articles/news/anbernic-rg477m-rg477v-firmware-update) can change the events the OS sends. Test the printed caps against the actions on each mode available. Record the mode and reconcile any swapped pairs before claiming physical verification.

### Godot 4.8 Android input

For single-player bindings set `device = -1` on joypad buttons and axes so a controller in a nonzero slot works. Bind both the positive trigger axis and the Android digital fallback where used. [Godot 4.8's Android input handler](https://github.com/godotengine/godot/blob/4.8-stable/platform/android/java/lib/src/main/java/org/godotengine/godot/input/GodotInputHandler.java#L453-L482) maps `KEYCODE_BUTTON_L2` and `KEYCODE_BUTTON_R2` to raw buttons 15 and 16. Scope those indices to Android since other platforms assign them to different buttons. For one-shot actions, combine both reports into one press until release. Clear held state on disconnect or suspend.

See Cold Trace's [action definitions](../../../games/cold_trace/scripts/controls.gd) and [trigger handling](../../../games/cold_trace/scripts/game.gd) for a game-local example. The helper below binds the axes and digital buttons. Call it once per trigger during setup.

```gdscript
static func bind_digital_trigger(action: String, axis: JoyAxis, deadzone: float = 0.32) -> void:
	if not InputMap.has_action(action):
		InputMap.add_action(action, deadzone)
	else:
		InputMap.action_set_deadzone(action, deadzone)
	var ev := InputEventJoypadMotion.new()
	ev.device = -1
	ev.axis = axis
	ev.axis_value = 1.0
	InputMap.action_add_event(action, ev)
	if OS.has_feature("android"):
		var button := InputEventJoypadButton.new()
		button.device = -1
		button.button_index = 15 if axis == JOY_AXIS_TRIGGER_LEFT else 16
		InputMap.action_add_event(action, button)
```
