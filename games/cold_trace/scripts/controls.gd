extends RefCounted

# Face buttons are Godot positions. Only the printed letters vary by layout.
const FACE_LABELS := {
	"RG477V": {JOY_BUTTON_A: "B", JOY_BUTTON_B: "A", JOY_BUTTON_X: "Y", JOY_BUTTON_Y: "X"},
	"Xbox": {JOY_BUTTON_A: "A", JOY_BUTTON_B: "B", JOY_BUTTON_X: "X", JOY_BUTTON_Y: "Y"},
}
const BUTTON_LABELS := {
	JOY_BUTTON_START: "Start", JOY_BUTTON_BACK: "Select", JOY_BUTTON_RIGHT_STICK: "R3",
	JOY_BUTTON_LEFT_SHOULDER: "L1", JOY_BUTTON_RIGHT_SHOULDER: "R1",
}
const DIRS := ["left", "right", "up", "down"]
const ACTIONS := {
	"left": {"keys": [KEY_A, KEY_LEFT], "buttons": [JOY_BUTTON_DPAD_LEFT]},
	"right": {"keys": [KEY_D, KEY_RIGHT], "buttons": [JOY_BUTTON_DPAD_RIGHT]},
	"up": {"keys": [KEY_W, KEY_UP], "buttons": [JOY_BUTTON_DPAD_UP]},
	"down": {"keys": [KEY_S, KEY_DOWN], "buttons": [JOY_BUTTON_DPAD_DOWN]},
	"use": {"keys": [KEY_E, KEY_SPACE, KEY_ENTER], "buttons": [JOY_BUTTON_A]},
	"quiet": {"keys": [KEY_SHIFT, KEY_Z], "buttons": [JOY_BUTTON_B, JOY_BUTTON_LEFT_SHOULDER]},
	"decoy": {"keys": [KEY_X, KEY_C], "buttons": [JOY_BUTTON_X, JOY_BUTTON_RIGHT_SHOULDER]},
	"swap": {"keys": [KEY_Q], "buttons": [JOY_BUTTON_Y]},
	"deploy": {"keys": [KEY_F], "buttons": [JOY_BUTTON_RIGHT_STICK]},
	"missions": {"keys": [KEY_TAB], "buttons": [JOY_BUTTON_BACK]},
	"pause": {"keys": [KEY_ESCAPE, KEY_P], "buttons": [JOY_BUTTON_START]},
}
# Godot 4.8 Android getGodotButton(KEYCODE_BUTTON_R2). This is a paddle on desktop.
const ANDROID_R2 := 16
const TRIGGER_THRESHOLD := 0.32

static func prompt(action: String, pad: bool, layout: String, alternate := false) -> String:
	var binding: Dictionary = ACTIONS[action]
	if not pad:
		var code: int = binding.keys[0]
		return "Esc" if code == KEY_ESCAPE else OS.get_keycode_string(code)
	if action in DIRS: return "D-pad"
	if action == "deploy" and not alternate: return "R2"
	var button: int = binding.buttons[-1 if alternate else 0]
	return FACE_LABELS[layout].get(button, BUTTON_LABELS.get(button))

static func configure(android: bool):
	for action in ACTIONS:
		var binding: Dictionary = ACTIONS[action]
		if InputMap.has_action(action): InputMap.erase_action(action)
		InputMap.add_action(action, TRIGGER_THRESHOLD if action == "deploy" else 0.15)
		for code in binding.keys:
			var key := InputEventKey.new()
			key.physical_keycode = code
			InputMap.action_add_event(action, key)
		for code in binding.buttons:
			bind_button(action, code)
	for i in DIRS.size():
		bind_axis(DIRS[i], JOY_AXIS_LEFT_X if i < 2 else JOY_AXIS_LEFT_Y, -1.0 if i % 2 == 0 else 1.0)
	bind_axis("deploy", JOY_AXIS_TRIGGER_RIGHT, 1.0)
	if android: bind_button("deploy", ANDROID_R2)

static func bind_button(action: String, code: int):
	var button := InputEventJoypadButton.new()
	button.device = -1
	button.button_index = code
	InputMap.action_add_event(action, button)

static func bind_axis(action: String, axis: JoyAxis, value: float):
	var motion := InputEventJoypadMotion.new()
	motion.device = -1
	motion.axis = axis
	motion.axis_value = value
	InputMap.action_add_event(action, motion)

static func uses_pad(event: InputEvent, previous: bool) -> bool:
	# Ignore system keys, releases, echoes and noise from unused axes.
	if event is InputEventJoypadMotion:
		if event.axis in [JOY_AXIS_LEFT_X, JOY_AXIS_LEFT_Y] and absf(event.axis_value) > 0.24:
			return true
		return previous or event.is_action_pressed("deploy")
	if (event is InputEventKey or event is InputEventJoypadButton) and event.pressed and not event.is_echo():
		for action in ACTIONS:
			if event.is_action_pressed(action): return event is InputEventJoypadButton
	return previous
