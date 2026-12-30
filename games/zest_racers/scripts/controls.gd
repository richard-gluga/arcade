extends RefCounted
## Bind physical positions once. Lettering changes only the printed prompts.
const FACES = {
	"RG477V": {JOY_BUTTON_A:"B",JOY_BUTTON_B:"A",JOY_BUTTON_X:"Y",JOY_BUTTON_Y:"X"},
	"Xbox": {JOY_BUTTON_A:"A",JOY_BUTTON_B:"B",JOY_BUTTON_X:"X",JOY_BUTTON_Y:"Y"}
}
const BUTTONS = {
	JOY_BUTTON_START:["Start","Menu"], JOY_BUTTON_BACK:["Select","View"],
	JOY_BUTTON_LEFT_SHOULDER:["L1","LB"], JOY_BUTTON_RIGHT_SHOULDER:["R1","RB"],
	JOY_BUTTON_RIGHT_STICK:["R3","RS"], JOY_BUTTON_DPAD_UP:["D-pad up","D-pad up"],
	JOY_BUTTON_DPAD_DOWN:["D-pad down","D-pad down"]
}
# Android's digital key codes reach Godot as raw buttons 15 and 16.
const TRIGGERS = {JOY_AXIS_TRIGGER_LEFT:15,JOY_AXIS_TRIGGER_RIGHT:16}
const TRIGGER_THRESHOLD := 0.32
const STEER_THRESHOLD := 0.15
const MENU_THRESHOLD := 0.24
const ACTIONS = {
	"left":{"keys":[KEY_A,KEY_LEFT],"buttons":[JOY_BUTTON_DPAD_LEFT],"axis":JOY_AXIS_LEFT_X,"sign":-1},
	"right":{"keys":[KEY_D,KEY_RIGHT],"buttons":[JOY_BUTTON_DPAD_RIGHT],"axis":JOY_AXIS_LEFT_X},
	"up":{"keys":[KEY_W,KEY_UP],"buttons":[JOY_BUTTON_DPAD_UP],"axis":JOY_AXIS_LEFT_Y,"sign":-1},
	"down":{"keys":[KEY_S,KEY_DOWN],"buttons":[JOY_BUTTON_DPAD_DOWN],"axis":JOY_AXIS_LEFT_Y},
	"go":{"keys":[KEY_W,KEY_UP,KEY_Z],"buttons":[JOY_BUTTON_A,JOY_BUTTON_DPAD_UP],"axis":JOY_AXIS_TRIGGER_RIGHT},
	"stop":{"keys":[KEY_S,KEY_DOWN],"buttons":[JOY_BUTTON_B,JOY_BUTTON_DPAD_DOWN],"axis":JOY_AXIS_TRIGGER_LEFT},
	"slide":{"keys":[KEY_SPACE,KEY_SHIFT],"buttons":[JOY_BUTTON_RIGHT_SHOULDER]},
	"item":{"keys":[KEY_X,KEY_C],"buttons":[JOY_BUTTON_LEFT_SHOULDER,JOY_BUTTON_X],"p2":KEY_SLASH},
	"skill":{"keys":[KEY_E],"buttons":[JOY_BUTTON_Y],"p2":KEY_PERIOD},
	"taunt":{"keys":[KEY_Q],"buttons":[JOY_BUTTON_RIGHT_STICK],"p2":KEY_COMMA},
	"page":{"keys":[KEY_TAB],"buttons":[JOY_BUTTON_RIGHT_SHOULDER]},
	"players":{"keys":[KEY_F],"buttons":[JOY_BUTTON_LEFT_SHOULDER]},
	"tour":{"keys":[KEY_T],"buttons":[JOY_BUTTON_Y]},
	"reverse_track":{"keys":[KEY_G],"buttons":[JOY_BUTTON_X]},
	"ok":{"keys":[KEY_ENTER,KEY_KP_ENTER,KEY_Z],"buttons":[JOY_BUTTON_A]},
	"cancel":{"keys":[KEY_ESCAPE],"buttons":[JOY_BUTTON_B,JOY_BUTTON_BACK]},
	"start":{"keys":[KEY_P],"buttons":[JOY_BUTTON_START]},
	"suspend":{"keys":[KEY_ESCAPE],"buttons":[JOY_BUTTON_BACK]},
	"labels":{"keys":[],"buttons":[JOY_BUTTON_DPAD_LEFT,JOY_BUTTON_DPAD_RIGHT]},
	"help":{"keys":[KEY_H],"buttons":[JOY_BUTTON_BACK]}
}
const KEY_NAMES = {KEY_ESCAPE:"Esc",KEY_LEFT:"Left",KEY_RIGHT:"Right",KEY_UP:"Up",KEY_DOWN:"Down",
	KEY_PERIOD:".",KEY_COMMA:",",KEY_SLASH:"/",KEY_SPACE:"Space",KEY_SHIFT:"Shift",KEY_ENTER:"Enter",KEY_TAB:"Tab"}

static func split_key(action: String, player: int) -> int:
	var spec = ACTIONS[action]
	if player==1 and spec.has("p2"):
		return spec.p2
	return spec.keys[mini(player,spec.keys.size()-1)]

static func key_name(code: int) -> String:
	return KEY_NAMES.get(code,OS.get_keycode_string(code))

static func keyboard_options(action: String) -> String:
	var keys := PackedStringArray()
	for key in ACTIONS[action].keys:
		keys.append(key_name(key))
	return " / ".join(keys)

static func prompt(action: String, pad: bool, layout: String, handheld: bool, player := 0, alt := false) -> String:
	var spec = ACTIONS[action]
	if not pad:
		return key_name(split_key(action,player))
	if action in ["left","right","up","down"]:
		return "D-pad"
	var xbox := int(layout=="Xbox" and not handheld)
	var axis: int = spec.get("axis",-1)
	if axis in TRIGGERS and not alt:
		return ["L2","LT"][xbox] if axis==JOY_AXIS_TRIGGER_LEFT else ["R2","RT"][xbox]
	var button: int = spec.buttons[int(alt and axis not in TRIGGERS)]
	if button in FACES[layout]:
		return FACES[layout][button]
	return BUTTONS[button][xbox]

static func steer(axis: float) -> float:
	# Give small corrections more stick travel and reach full lock even
	# when the physical stick falls just short of the end of its range.
	var amount := clampf(inverse_lerp(STEER_THRESHOLD,0.97,absf(axis)),0,1)
	return signf(axis)*amount*lerpf(0.72,1.0,amount)

static func release_driving():
	for action in ["left","right","go","stop","slide","item","skill","taunt"]:
		Input.action_release(action)

static func configure(android: bool):
	for action in ACTIONS:
		var spec = ACTIONS[action]
		var axis: int = spec.get("axis",-1)
		if InputMap.has_action(action):
			InputMap.erase_action(action)
		InputMap.add_action(action,TRIGGER_THRESHOLD if axis in TRIGGERS else MENU_THRESHOLD)
		for code in spec.keys:
			var key := InputEventKey.new()
			key.physical_keycode = code
			InputMap.action_add_event(action,key)
		var buttons: Array = spec.buttons
		if android and axis in TRIGGERS:
			buttons = buttons+[TRIGGERS[axis]]
		for code in buttons:
			var button := InputEventJoypadButton.new()
			button.device = -1
			button.button_index = code
			InputMap.action_add_event(action,button)
		if axis>=0:
			var motion := InputEventJoypadMotion.new()
			motion.device = -1
			motion.axis = axis
			motion.axis_value = spec.get("sign",1)
			InputMap.action_add_event(action,motion)

static func uses_pad(event: InputEvent, previous: bool) -> bool:
	if event is InputEventJoypadMotion:
		if event.axis in [JOY_AXIS_LEFT_X,JOY_AXIS_LEFT_Y] and absf(event.axis_value)>=MENU_THRESHOLD:
			return true
		return previous or event.is_action_pressed("go") or event.is_action_pressed("stop")
	if (event is InputEventKey or event is InputEventJoypadButton) and event.is_pressed() and not event.is_echo():
		for action in ACTIONS:
			if event.is_action_pressed(action):
				return event is InputEventJoypadButton
	return previous
