extends RefCounted
## Split controls bypass the combined single-player actions. With one controller
## the keyboard is P1. Two controllers follow connection order.
const KEYS = [[KEY_A,KEY_D,KEY_W,KEY_S,KEY_SPACE,KEY_X,KEY_E,KEY_Q],
	[KEY_LEFT,KEY_RIGHT,KEY_UP,KEY_DOWN,KEY_SHIFT,KEY_SLASH,KEY_PERIOD,KEY_COMMA]]
const BUTTONS = [[JOY_BUTTON_X,JOY_BUTTON_LEFT_SHOULDER],[JOY_BUTTON_Y],[JOY_BUTTON_RIGHT_STICK]]
var edges := [[false,false,false],[false,false,false]]

func device(i: int) -> int:
	var ids := Input.get_connected_joypads()
	if ids.size()==1 and i==1:
		return ids[0]
	return ids[i] if ids.size()>1 else -1

func press(event):
	if not event.is_pressed() or event.is_echo():
		return
	for i in 2:
		for n in 3:
			if event is InputEventKey and event.physical_keycode==KEYS[i][n+5]:
				edges[i][n] = true
			if event is InputEventJoypadButton and event.device==device(i) and event.button_index in BUTTONS[n]:
				edges[i][n] = true

func read(i: int) -> Array:
	var keys = KEYS[i]
	var steer := float(Input.is_physical_key_pressed(keys[1]))-float(Input.is_physical_key_pressed(keys[0]))
	var gas := Input.is_physical_key_pressed(keys[2])
	var brake := Input.is_physical_key_pressed(keys[3])
	var slide := Input.is_physical_key_pressed(keys[4])
	var joy := device(i)
	if joy>=0:
		if steer==0:
			var axis := Input.get_joy_axis(joy,JOY_AXIS_LEFT_X)
			steer = signf(axis)*maxf(0,absf(axis)-0.15)/0.85
			if Input.is_joy_button_pressed(joy,JOY_BUTTON_DPAD_LEFT):
				steer = -1
			if Input.is_joy_button_pressed(joy,JOY_BUTTON_DPAD_RIGHT):
				steer = 1
		gas = gas or Input.get_joy_axis(joy,JOY_AXIS_TRIGGER_RIGHT)>0.32 or Input.is_joy_button_pressed(joy,JOY_BUTTON_A) or Input.is_joy_button_pressed(joy,JOY_BUTTON_DPAD_UP)
		brake = brake or Input.get_joy_axis(joy,JOY_AXIS_TRIGGER_LEFT)>0.32 or Input.is_joy_button_pressed(joy,JOY_BUTTON_B) or Input.is_joy_button_pressed(joy,JOY_BUTTON_DPAD_DOWN)
		slide = slide or Input.is_joy_button_pressed(joy,JOY_BUTTON_RIGHT_SHOULDER)
	var result = [steer,gas,brake,slide]+edges[i]
	edges[i].fill(false)
	return result
