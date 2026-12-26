class_name InputSetup
extends RefCounted

## Anbernic RG477V & Linux Desktop Racing Input Configuration
## - Mirrors Steering on BOTH D-Pad and Left Hall-Effect Stick (deadzone = 0.15)
## - Digital R2/South (Accelerate), L2/East (Brake/Reverse), L1/R1/West (Drift Tap), North/Select (Camera)
## - Zero reliance on analog trigger travel (RG477V L2/R2 are digital microswitches)

static var _configured: bool = false
static var using_joypad: bool = false


static func configure() -> void:
	if _configured:
		return
	_configured = true
	using_joypad = OS.has_feature("android") or OS.has_feature("mobile")

	_bind_action("steer_left", 0.15, [KEY_LEFT, KEY_A], [JOY_BUTTON_DPAD_LEFT], [
		[JOY_AXIS_LEFT_X, -1.0],
	])
	_bind_action("steer_right", 0.15, [KEY_RIGHT, KEY_D], [JOY_BUTTON_DPAD_RIGHT], [
		[JOY_AXIS_LEFT_X, 1.0],
	])
	_bind_action("accelerate", 0.30, [KEY_UP, KEY_W, KEY_SPACE, KEY_Z], [JOY_BUTTON_A], [
		[JOY_AXIS_TRIGGER_RIGHT, 1.0],
	])
	_bind_action("brake", 0.30, [KEY_DOWN, KEY_S, KEY_X], [JOY_BUTTON_B], [
		[JOY_AXIS_TRIGGER_LEFT, 1.0],
	])
	_bind_action("drift", 0.25, [KEY_SHIFT, KEY_C], [JOY_BUTTON_X, JOY_BUTTON_RIGHT_SHOULDER, JOY_BUTTON_LEFT_SHOULDER], [])
	_bind_action("camera_toggle", 0.25, [KEY_V, KEY_TAB], [JOY_BUTTON_Y, JOY_BUTTON_BACK], [])
	_bind_action("pause", 0.25, [KEY_ESCAPE, KEY_P], [JOY_BUTTON_START], [])

	# Menu navigation uses a crisp 0.46 stick threshold to prevent diagonal Hall-stick axis bleed
	_bind_action("menu_up", 0.46, [KEY_UP, KEY_W], [JOY_BUTTON_DPAD_UP], [[JOY_AXIS_LEFT_Y, -1.0]])
	_bind_action("menu_down", 0.46, [KEY_DOWN, KEY_S], [JOY_BUTTON_DPAD_DOWN], [[JOY_AXIS_LEFT_Y, 1.0]])
	_bind_action("menu_left", 0.46, [KEY_LEFT, KEY_A], [JOY_BUTTON_DPAD_LEFT], [[JOY_AXIS_LEFT_X, -1.0]])
	_bind_action("menu_right", 0.46, [KEY_RIGHT, KEY_D], [JOY_BUTTON_DPAD_RIGHT], [[JOY_AXIS_LEFT_X, 1.0]])
	_bind_action("menu_confirm", 0.25, [KEY_ENTER, KEY_KP_ENTER, KEY_SPACE, KEY_Z], [JOY_BUTTON_A], [])
	# Keyboard menu hotkeys match on-screen badges cleanly: [ESC/B] Exit, [X/C] Tuning Shop, [Y/V/TAB] Dealership!
	_bind_action("menu_cancel", 0.25, [KEY_ESCAPE, KEY_BACKSPACE, KEY_B], [JOY_BUTTON_B], [])
	_bind_action("menu_page_prev", 0.25, [KEY_Q, KEY_BRACELEFT], [JOY_BUTTON_LEFT_SHOULDER], [])
	_bind_action("menu_page_next", 0.25, [KEY_E, KEY_BRACERIGHT], [JOY_BUTTON_RIGHT_SHOULDER], [])
	_bind_action("menu_garage", 0.25, [KEY_X, KEY_C, KEY_SHIFT], [JOY_BUTTON_X], [])
	_bind_action("menu_dealership", 0.25, [KEY_Y, KEY_V, KEY_TAB], [JOY_BUTTON_Y], [])


static func track_input_device(event: InputEvent) -> void:
	if event is InputEventJoypadButton:
		if event.pressed:
			using_joypad = true
	elif event is InputEventJoypadMotion:
		if absf(event.axis_value) > 0.35:
			using_joypad = true
	elif event is InputEventKey:
		if event.pressed:
			using_joypad = false


static func is_diagonal_stick_bleed(event: InputEvent) -> bool:
	if not (event is InputEventJoypadMotion):
		return false
	var jm := event as InputEventJoypadMotion
	if jm.axis != JOY_AXIS_LEFT_X and jm.axis != JOY_AXIS_LEFT_Y:
		return false
	var lx := absf(Input.get_joy_axis(jm.device, JOY_AXIS_LEFT_X))
	var ly := absf(Input.get_joy_axis(jm.device, JOY_AXIS_LEFT_Y))
	if jm.axis == JOY_AXIS_LEFT_X and ly > lx * 0.85:
		return true
	if jm.axis == JOY_AXIS_LEFT_Y and lx > ly * 0.85:
		return true
	return false


static func glyph(role: String, nintendo_layout: bool = false) -> String:
	# Returns adaptive button badge for Keyboard vs RG477V (Nintendo B/A/Y/X or Xbox A/B/X/Y)
	if not using_joypad and not nintendo_layout:
		match role:
			"confirm": return "[ENTER]"
			"cancel": return "[ESC]"
			"garage": return "[X]"
			"dealer": return "[Y]"
			"page": return "[Q/E]"
			"nav": return "[ARROWS]"
			_: return "[ENTER]"
	if nintendo_layout:
		match role:
			"confirm": return "[B]"
			"cancel": return "[A]"
			"garage": return "[Y]"
			"dealer": return "[X]"
			"page": return "[L1/R1]"
			"nav": return "[D-PAD]"
			_: return "[B]"
	match role:
		"confirm": return "[A]"
		"cancel": return "[B]"
		"garage": return "[X]"
		"dealer": return "[Y]"
		"page": return "[L1/R1]"
		"nav": return "[D-PAD]"
		_: return "[A]"


static func _bind_action(
	action: String,
	deadzone: float,
	keys: Array,
	joy_buttons: Array,
	joy_axes: Array
) -> void:
	if InputMap.has_action(action):
		InputMap.erase_action(action)
	InputMap.add_action(action, deadzone)

	for k in keys:
		var ev := InputEventKey.new()
		ev.physical_keycode = k
		InputMap.action_add_event(action, ev)

	for jb in joy_buttons:
		var eb := InputEventJoypadButton.new()
		eb.button_index = jb
		InputMap.action_add_event(action, eb)

	for ax_pair in joy_axes:
		var pair: Array = ax_pair
		var em := InputEventJoypadMotion.new()
		em.axis = pair[0]
		em.axis_value = float(pair[1])
		InputMap.action_add_event(action, em)


static func read_steer(gyro_enabled: bool = false) -> float:
	var raw := Input.get_action_strength("steer_right") - Input.get_action_strength("steer_left")
	if gyro_enabled:
		var g := Input.get_gyroscope()
		var a := Input.get_accelerometer()
		if a.length_squared() > 1.0:
			raw += clampf(a.x * 0.11 - g.z * 0.08, -0.55, 0.55)
	return clampf(raw, -1.0, 1.0)
