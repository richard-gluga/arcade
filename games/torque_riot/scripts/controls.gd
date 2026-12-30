extends RefCounted

const FACES := {"RG477V":["B","A","Y","X"], "Xbox":["A","B","X","Y"]}
const CAPS := {JOY_BUTTON_RIGHT_STICK:"R3",JOY_BUTTON_LEFT_SHOULDER:"L1", JOY_BUTTON_RIGHT_SHOULDER:"R1",
	JOY_BUTTON_START:"Start", JOY_BUTTON_BACK:"Select"}
const DIRS := ["left","right","up","down"]
const ACTIONS := {
	"left": [[KEY_A,KEY_LEFT],[JOY_BUTTON_DPAD_LEFT]],
	"right": [[KEY_D,KEY_RIGHT],[JOY_BUTTON_DPAD_RIGHT]],
	"up": [[KEY_W,KEY_UP],[JOY_BUTTON_DPAD_UP]],
	"down": [[KEY_S,KEY_DOWN],[JOY_BUTTON_DPAD_DOWN]],
	"gas": [[KEY_W,KEY_UP,KEY_Z],[JOY_BUTTON_A],JOY_AXIS_TRIGGER_RIGHT],
	"brake": [[KEY_S,KEY_DOWN],[JOY_BUTTON_B],JOY_AXIS_TRIGGER_LEFT],
	"rocket": [[KEY_SPACE,KEY_X],[JOY_BUTTON_X,JOY_BUTTON_RIGHT_SHOULDER]],
	"mine": [[KEY_C],[JOY_BUTTON_Y]],
	"shield": [[KEY_E],[JOY_BUTTON_RIGHT_STICK]],
	"boost": [[KEY_SHIFT],[JOY_BUTTON_LEFT_SHOULDER]],
	"pause": [[KEY_ESCAPE,KEY_P],[JOY_BUTTON_START]],
	"help": [[KEY_TAB],[JOY_BUTTON_BACK]],
	"back": [[KEY_ESCAPE],[JOY_BUTTON_B]],
	"accept": [[KEY_ENTER,KEY_KP_ENTER,KEY_Z],[JOY_BUTTON_A]]
}
const KEYS := {KEY_ESCAPE:"Esc",KEY_SPACE:"Space",KEY_SHIFT:"Shift",KEY_ENTER:"Enter",KEY_TAB:"Tab"}
var pad := OS.has_feature("android") or not Input.get_connected_joypads().is_empty()
var layout := "RG477V"

func configure(android: bool):
	for action in ACTIONS:
		var spec: Array = ACTIONS[action]
		if InputMap.has_action(action): InputMap.erase_action(action)
		InputMap.add_action(action,.32 if spec.size()>2 else .16)
		for key in spec[0]:
			var ev := InputEventKey.new()
			ev.physical_keycode = key
			ev.device = -1
			InputMap.action_add_event(action,ev)
		for code in spec[1]:
			button(action,code)
		if spec.size()>2:
			axis(action,spec[2],1)
			if android: button(action,16 if spec[2]==JOY_AXIS_TRIGGER_RIGHT else 15)
	for i in 4:
		axis(DIRS[i],JOY_AXIS_LEFT_X if i<2 else JOY_AXIS_LEFT_Y,-1 if i%2==0 else 1)

func axis(action: String, index: int, direction: float):
	var ev := InputEventJoypadMotion.new()
	ev.device = -1
	ev.axis = index
	ev.axis_value = direction
	InputMap.action_add_event(action,ev)

func button(action: String, index: int):
	var ev := InputEventJoypadButton.new()
	ev.device = -1
	ev.button_index = index
	InputMap.action_add_event(action,ev)

func track(event: InputEvent):
	if event is InputEventJoypadMotion:
		if event.axis in [JOY_AXIS_LEFT_X,JOY_AXIS_LEFT_Y] and absf(event.axis_value)>.22:
			pad = true
		elif event.is_action_pressed("gas") or event.is_action_pressed("brake"):
			pad = true
	elif (event is InputEventJoypadButton or event is InputEventKey) and event.is_pressed() and not event.is_echo():
		for action in ACTIONS:
			if event.is_action_pressed(action):
				pad = event is InputEventJoypadButton
				return

func prompt(action: String, alt := false) -> String:
	var spec: Array = ACTIONS[action]
	if not pad:
		var key: int = spec[0][0]
		return KEYS.get(key,OS.get_keycode_string(key))
	if action in DIRS: return "D-pad"
	if alt and spec.size()>2: return "R2" if spec[2]==JOY_AXIS_TRIGGER_RIGHT else "L2"
	var code: int = spec[1][-1 if alt else 0]
	return FACES[layout][code] if code<4 else CAPS[code]

func read() -> Dictionary:
	return {"gas":Input.is_action_pressed("gas"), "brake":Input.is_action_pressed("brake"),
		"steer":Input.get_axis("left","right"), "rocket":Input.is_action_just_pressed("rocket"),
		"shield":Input.is_action_just_pressed("shield"), "boost":Input.is_action_just_pressed("boost"), "mine":Input.is_action_just_pressed("mine")}

func clear():
	for action in ACTIONS: Input.action_release(action)
