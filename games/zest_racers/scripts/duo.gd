extends RefCounted
## Split controls share the action definitions but read each device separately.
const Controls = preload("res://scripts/controls.gd")
const TAPS = ["item","skill","taunt"]
var edges := [[false,false,false],[false,false,false]]
var rear := [false,false]
var handheld: bool
var android: bool

func _init(portable := false, digital := false):
	handheld = portable
	android = digital

func device(i: int) -> int:
	return assigned(i,Input.get_connected_joypads())

func assigned(i: int, ids: Array) -> int:
	if ids.size()==1:
		return ids[0] if i==(0 if handheld else 1) else -1
	return ids[i] if ids.size()>1 else -1

func press(event):
	for i in 2:
		var joy := device(i)
		if event is InputEventJoypadButton and event.device!=joy:
			continue
		for n in TAPS.size():
			var action: String = TAPS[n]
			if event is InputEventKey:
				if event.physical_keycode!=Controls.split_key(action,i):
					continue
			elif not event.is_action_pressed(action):
				continue
			edges[i][n] = true
			if action=="item":
				rear[i] = held("stop",i,joy)

func held(action: String, i: int, joy: int) -> bool:
	if not Input.is_action_pressed(action):
		return false
	if Input.is_physical_key_pressed(Controls.split_key(action,i)):
		return true
	if joy<0:
		return false
	var spec = Controls.ACTIONS[action]
	for button in spec.buttons:
		if Input.is_joy_button_pressed(joy,button):
			return true
	var axis: int = spec.get("axis",-1)
	if axis not in Controls.TRIGGERS:
		return false
	return Input.get_joy_axis(joy,axis)>=InputMap.action_get_deadzone(action) or (android and Input.is_joy_button_pressed(joy,Controls.TRIGGERS[axis]))

func read(i: int) -> Array:
	var joy := device(i)
	var steer := float(held("right",i,joy))-float(held("left",i,joy))
	if joy>=0 and steer==0:
		var axis := Input.get_joy_axis(joy,JOY_AXIS_LEFT_X)
		steer = Controls.steer(axis)
	var result = [steer,held("go",i,joy),rear[i] or held("stop",i,joy),held("slide",i,joy)]+edges[i]
	edges[i].fill(false)
	rear[i] = false
	return result
