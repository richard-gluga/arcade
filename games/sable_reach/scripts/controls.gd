extends RefCounted

# Godot 4.8's Android input handler reports KEYCODE_BUTTON_L2/R2 here
# when a pad sends digital buttons instead of the standard trigger axes.
const ANDROID_L2 := 15
const ANDROID_R2 := 16

static func button(action: String, keys: Array, pad: int, axis:=-1, sign_value:=1., deadzone:=.15):
	InputMap.add_action(action,deadzone)
	for code in keys:
		var k := InputEventKey.new()
		k.physical_keycode = code
		InputMap.action_add_event(action,k)
	if pad>=0:
		var b := InputEventJoypadButton.new()
		b.device = -1
		b.button_index = pad
		InputMap.action_add_event(action,b)
	if axis>=0:
		var stick := InputEventJoypadMotion.new()
		stick.device = -1
		stick.axis = axis
		stick.axis_value = sign_value
		InputMap.action_add_event(action,stick)

static func setup(android := OS.has_feature("android")):
	if InputMap.has_action("sr_fire"): return
	button("sr_fire",[KEY_SPACE],ANDROID_R2 if android else -1,JOY_AXIS_TRIGGER_RIGHT,1.,.32)
	button("sr_brake",[KEY_CTRL],ANDROID_L2 if android else -1,JOY_AXIS_TRIGGER_LEFT,1.,.32)
	button("sr_boost",[KEY_SHIFT],JOY_BUTTON_LEFT_SHOULDER)
	button("sr_missile",[KEY_F],JOY_BUTTON_RIGHT_SHOULDER)
	button("sr_use",[KEY_ENTER,KEY_KP_ENTER],JOY_BUTTON_A)
	button("sr_back",[KEY_BACKSPACE,KEY_C],JOY_BUTTON_B)
	button("sr_chart",[KEY_TAB,KEY_M],JOY_BUTTON_X)
	button("sr_focus",[KEY_T],JOY_BUTTON_Y)
	button("sr_pause",[KEY_ESCAPE,KEY_P],JOY_BUTTON_START)
	button("sr_drive",[KEY_G],JOY_BUTTON_LEFT_STICK)
	button("sr_power",[KEY_Q],JOY_BUTTON_RIGHT_STICK)
	button("sr_view",[KEY_V],JOY_BUTTON_BACK)
	button("sr_left",[KEY_A,KEY_LEFT],JOY_BUTTON_DPAD_LEFT,JOY_AXIS_LEFT_X,-1.)
	button("sr_right",[KEY_D,KEY_RIGHT],JOY_BUTTON_DPAD_RIGHT,JOY_AXIS_LEFT_X)
	button("sr_up",[KEY_W,KEY_UP],JOY_BUTTON_DPAD_UP,JOY_AXIS_LEFT_Y,-1.)
	button("sr_down",[KEY_S,KEY_DOWN],JOY_BUTTON_DPAD_DOWN,JOY_AXIS_LEFT_Y)
	button("sr_prev",[KEY_W,KEY_UP],JOY_BUTTON_DPAD_UP,JOY_AXIS_LEFT_Y,-1.,.24)
	button("sr_next",[KEY_S,KEY_DOWN],JOY_BUTTON_DPAD_DOWN,JOY_AXIS_LEFT_Y,1.,.24)
	button("sr_port",[KEY_J],-1,JOY_AXIS_RIGHT_X,-1.)
	button("sr_starboard",[KEY_L],-1,JOY_AXIS_RIGHT_X)
	button("sr_rise",[KEY_I],-1,JOY_AXIS_RIGHT_Y,-1.)
	button("sr_dive",[KEY_K],-1,JOY_AXIS_RIGHT_Y)

static func steer() -> Vector2:
	return Input.get_vector("sr_left","sr_right","sr_up","sr_down",.15)

static func slide() -> Vector2:
	return Input.get_vector("sr_port","sr_starboard","sr_rise","sr_dive",.15)
