class_name InputSetup
extends RefCounted

## Configures unified input actions for both the Anbernic RG477V handheld
## (D-Pad, Hall-effect analog sticks, face buttons, L1/R1 + digital microswitch L2/R2, Start/Select)
## and desktop Linux keyboards for local testing.

static func configure() -> void:
	_register_action("move_left", [
		_key(KEY_LEFT),
		_key(KEY_A),
		_joy_btn(JOY_BUTTON_DPAD_LEFT),
		_joy_axis(JOY_AXIS_LEFT_X, -1.0),
	], 0.22)
	_register_action("move_right", [
		_key(KEY_RIGHT),
		_key(KEY_D),
		_joy_btn(JOY_BUTTON_DPAD_RIGHT),
		_joy_axis(JOY_AXIS_LEFT_X, 1.0),
	], 0.22)
	_register_action("soft_drop", [
		_key(KEY_DOWN),
		_key(KEY_S),
		_joy_btn(JOY_BUTTON_DPAD_DOWN),
		_joy_axis(JOY_AXIS_LEFT_Y, 1.0),
	], 0.25)
	# Note: Hard drop intentionally avoids analog stick up to prevent accidental drops during fast lateral movement.
	_register_action("hard_drop", [
		_key(KEY_SPACE),
		_key(KEY_W),
		_joy_btn(JOY_BUTTON_DPAD_UP),
		_joy_axis(JOY_AXIS_TRIGGER_RIGHT, 1.0),
	], 0.32)
	_register_action("rotate_cw", [
		_key(KEY_UP),
		_key(KEY_X),
		_key(KEY_K),
		_joy_btn(JOY_BUTTON_B), # East face button (Nintendo A / Xbox B)
	])
	_register_action("rotate_ccw", [
		_key(KEY_Z),
		_key(KEY_CTRL),
		_key(KEY_J),
		_joy_btn(JOY_BUTTON_A), # South face button (Nintendo B / Xbox A)
	])
	_register_action("rotate_180", [
		_key(KEY_V),
		_key(KEY_L),
		_joy_btn(JOY_BUTTON_X), # West face button
	])
	_register_action("hold_piece", [
		_key(KEY_C),
		_key(KEY_SHIFT),
		_joy_btn(JOY_BUTTON_LEFT_SHOULDER),
		_joy_btn(JOY_BUTTON_RIGHT_SHOULDER),
		_joy_btn(JOY_BUTTON_Y), # North face button
	])
	_register_action("flow_burst", [
		_key(KEY_E),
		_key(KEY_F),
		_joy_axis(JOY_AXIS_TRIGGER_LEFT, 1.0),
	], 0.32)
	_register_action("cycle_world", [
		_key(KEY_TAB),
		_key(KEY_B),
		_joy_btn(JOY_BUTTON_BACK), # Select / Back on RG477V
	])
	_register_action("pause_game", [
		_key(KEY_ESCAPE),
		_key(KEY_P),
		_joy_btn(JOY_BUTTON_START),
	])
	_register_action("confirm_ui", [
		_key(KEY_ENTER),
		_key(KEY_KP_ENTER),
		_key(KEY_SPACE),
		_joy_btn(JOY_BUTTON_A),
		_joy_btn(JOY_BUTTON_B),
		_joy_btn(JOY_BUTTON_START),
	])


static func _register_action(action_name: String, events: Array[InputEvent], deadzone: float = 0.2) -> void:
	if InputMap.has_action(action_name):
		InputMap.erase_action(action_name)
	InputMap.add_action(action_name, deadzone)
	for ev in events:
		InputMap.action_add_event(action_name, ev)


static func _key(keycode: Key) -> InputEventKey:
	var ev := InputEventKey.new()
	ev.physical_keycode = keycode
	ev.keycode = keycode
	return ev


static func _joy_btn(button: JoyButton) -> InputEventJoypadButton:
	var ev := InputEventJoypadButton.new()
	ev.button_index = button
	return ev


static func _joy_axis(axis: JoyAxis, value: float) -> InputEventJoypadMotion:
	var ev := InputEventJoypadMotion.new()
	ev.axis = axis
	ev.axis_value = value
	return ev
