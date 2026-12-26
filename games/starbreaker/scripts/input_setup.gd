class_name InputSetup
extends RefCounted

## Unified InputMap configuration for Anbernic RG477V (4:3 120Hz vertical handheld)
## and desktop Linux keyboards.
##
## RG477V Ergonomic Compliance (per dev_notes/ANBERNIC_RG477V.md):
## - Movement mirrored on BOTH D-Pad and Left Hall-Effect Analog Stick (0.15 tight deadzone)
## - L2 / R2 digital microswitches registered on trigger axes with crisp 0.32 threshold
## - Physical face-button diamond bindings independent of Xbox/Nintendo label toggle
## - Menu discrete navigation actions use 0.28 deadzone so diagonal sweeps never misfire

static func configure() -> void:
	# Smooth 360-degree flight movement (0.15 inner deadzone for zero-drift Hall-effect stick)
	_register_action("move_left", [
		_key(KEY_LEFT),
		_key(KEY_A),
		_joy_btn(JOY_BUTTON_DPAD_LEFT),
		_joy_axis(JOY_AXIS_LEFT_X, -1.0),
	], 0.15)
	_register_action("move_right", [
		_key(KEY_RIGHT),
		_key(KEY_D),
		_joy_btn(JOY_BUTTON_DPAD_RIGHT),
		_joy_axis(JOY_AXIS_LEFT_X, 1.0),
	], 0.15)
	_register_action("move_up", [
		_key(KEY_UP),
		_key(KEY_W),
		_joy_btn(JOY_BUTTON_DPAD_UP),
		_joy_axis(JOY_AXIS_LEFT_Y, -1.0),
	], 0.15)
	_register_action("move_down", [
		_key(KEY_DOWN),
		_key(KEY_S),
		_joy_btn(JOY_BUTTON_DPAD_DOWN),
		_joy_axis(JOY_AXIS_LEFT_Y, 1.0),
	], 0.15)

	# Discrete UI navigation (crisper 0.32 deadzone for menus & Hangar workshop)
	_register_action("ui_nav_left", [
		_key(KEY_LEFT),
		_key(KEY_A),
		_joy_btn(JOY_BUTTON_DPAD_LEFT),
		_joy_axis(JOY_AXIS_LEFT_X, -1.0),
	], 0.34)
	_register_action("ui_nav_right", [
		_key(KEY_RIGHT),
		_key(KEY_D),
		_joy_btn(JOY_BUTTON_DPAD_RIGHT),
		_joy_axis(JOY_AXIS_LEFT_X, 1.0),
	], 0.34)
	_register_action("ui_nav_up", [
		_key(KEY_UP),
		_key(KEY_W),
		_joy_btn(JOY_BUTTON_DPAD_UP),
		_joy_axis(JOY_AXIS_LEFT_Y, -1.0),
	], 0.34)
	_register_action("ui_nav_down", [
		_key(KEY_DOWN),
		_key(KEY_S),
		_joy_btn(JOY_BUTTON_DPAD_DOWN),
		_joy_axis(JOY_AXIS_LEFT_Y, 1.0),
	], 0.34)

	# Primary Fire (South button, R2 digital trigger, Space/Z/J)
	_register_action("fire_weapon", [
		_key(KEY_SPACE),
		_key(KEY_Z),
		_key(KEY_J),
		_joy_btn(JOY_BUTTON_A),
		_joy_axis(JOY_AXIS_TRIGGER_RIGHT, 1.0),
	], 0.32)

	# Focus Strafe / Precision Hitbox Mode (West button, L1 bumper, Shift/K)
	_register_action("focus_mode", [
		_key(KEY_SHIFT),
		_key(KEY_K),
		_joy_btn(JOY_BUTTON_X),
		_joy_btn(JOY_BUTTON_LEFT_SHOULDER),
	], 0.25)

	# Phase-Dash (i-frame vector boost: East button, R1 bumper, C/L)
	_register_action("phase_dash", [
		_key(KEY_C),
		_key(KEY_L),
		_joy_btn(JOY_BUTTON_B),
		_joy_btn(JOY_BUTTON_RIGHT_SHOULDER),
	], 0.25)

	# Overdrive Superweapon / Nova Bomb (L2 digital trigger, X/E/F)
	_register_action("overdrive_burst", [
		_key(KEY_X),
		_key(KEY_E),
		_key(KEY_F),
		_joy_axis(JOY_AXIS_TRIGGER_LEFT, 1.0),
	], 0.32)

	# Select is reachable with either flight posture. R3 is a second shortcut.
	_register_action("chrono", [
		_key(KEY_R),
		_joy_btn(JOY_BUTTON_BACK),
		_joy_btn(JOY_BUTTON_RIGHT_STICK),
	], 0.25)

	# Quick Cycle Primary Weapon System (North button, Q/Tab)
	_register_action("cycle_weapon", [
		_key(KEY_Q),
		_key(KEY_TAB),
		_joy_btn(JOY_BUTTON_Y),
	], 0.25)

	# Open Hangar Workshop shortcut from Title (West/North or H/U)
	_register_action("open_hangar", [
		_key(KEY_H),
		_key(KEY_U),
		_joy_btn(JOY_BUTTON_Y),
		_joy_btn(JOY_BUTTON_X),
	], 0.25)

	# Pause / Options
	_register_action("pause_game", [
		_key(KEY_ESCAPE),
		_key(KEY_P),
		_joy_btn(JOY_BUTTON_START),
	], 0.25)

	# UI Confirm & Cancel
	_register_action("confirm_ui", [
		_key(KEY_ENTER),
		_key(KEY_KP_ENTER),
		_key(KEY_SPACE),
		_key(KEY_Z),
		_joy_btn(JOY_BUTTON_A),
		_joy_btn(JOY_BUTTON_START),
	], 0.25)

	_register_action("cancel_ui", [
		_key(KEY_ESCAPE),
		_key(KEY_BACKSPACE),
		_joy_btn(JOY_BUTTON_B),
	], 0.25)


static func get_move_vector() -> Vector2:
	return Input.get_vector("move_left", "move_right", "move_up", "move_down", 0.15)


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
