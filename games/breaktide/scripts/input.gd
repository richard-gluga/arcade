extends RefCounted
## Edges are latched between physics ticks, even for press/release pairs.
const KEYS = {
	"left":[KEY_A,KEY_LEFT], "right":[KEY_D,KEY_RIGHT], "up":[KEY_W,KEY_UP], "down":[KEY_S,KEY_DOWN],
	"lp":[KEY_U,KEY_KP_4], "mp":[KEY_I,KEY_KP_5], "hp":[KEY_O,KEY_KP_6],
	"lk":[KEY_J,KEY_KP_1], "mk":[KEY_K,KEY_KP_2], "hk":[KEY_L,KEY_KP_3],
	"pause":[KEY_ESCAPE,KEY_KP_ADD], "guide":[KEY_TAB,KEY_KP_SUBTRACT],
	"accept":[KEY_ENTER,KEY_KP_ENTER], "super":[KEY_SPACE,KEY_KP_0],
	"ultimate":[KEY_F,KEY_KP_PERIOD],
	"cast":[KEY_Q,KEY_KP_7],"rise":[KEY_E,KEY_KP_8],"rush":[KEY_R,KEY_KP_9]
}
const PADS = {
	"left":JOY_BUTTON_DPAD_LEFT,"right":JOY_BUTTON_DPAD_RIGHT,"up":JOY_BUTTON_DPAD_UP,"down":JOY_BUTTON_DPAD_DOWN,
	"lp":JOY_BUTTON_X,"mp":JOY_BUTTON_Y,"hp":JOY_BUTTON_LEFT_SHOULDER,
	"lk":JOY_BUTTON_A,"mk":JOY_BUTTON_B,"hk":JOY_BUTTON_RIGHT_SHOULDER,
	"rush":JOY_BUTTON_RIGHT_STICK,"pause":JOY_BUTTON_START,"guide":JOY_BUTTON_BACK
}
const CAPS = {
	JOY_BUTTON_A:["B","A"],JOY_BUTTON_B:["A","B"],JOY_BUTTON_X:["Y","X"],JOY_BUTTON_Y:["X","Y"],
	JOY_BUTTON_LEFT_SHOULDER:["L1","LB"],JOY_BUTTON_RIGHT_SHOULDER:["R1","RB"],
	JOY_BUTTON_START:["Start","Menu"],JOY_BUTTON_BACK:["Select","View"]
}
const ATTACKS = ["lp","mp","hp","lk","mk","hk","cast","rise","rush","super","ultimate"]
const AXES = {JOY_AXIS_LEFT_X:["left","right"],JOY_AXIS_LEFT_Y:["up","down"],
	JOY_AXIS_TRIGGER_LEFT:["cast"],JOY_AXIS_TRIGGER_RIGHT:["rise"]}
var classic = false
var pad = OS.has_feature("android")
var xbox = false
var slots = []
var held = [{},{}]
var taps = [{},{}]
var histories = [[],[]]
var pending_dash = [0,0]
var tick = 0
var local = false
var keyboard_two = false

func _init():
	slots.assign(Input.get_connected_joypads())
	for action in KEYS:
		var name = "bt_"+action
		if InputMap.has_action(name):
			continue
		InputMap.add_action(name,0.22)
		for key in KEYS[action]:
			var ev = InputEventKey.new()
			ev.keycode = key
			InputMap.action_add_event(name,ev)
		if PADS.has(action):
			var button = InputEventJoypadButton.new()
			button.button_index = PADS[action]
			button.device = -1
			InputMap.action_add_event(name,button)
		if action in ["left","right","up","down"]:
			var axis = InputEventJoypadMotion.new()
			axis.device = -1
			axis.axis = JOY_AXIS_LEFT_X if action in ["left","right"] else JOY_AXIS_LEFT_Y
			axis.axis_value = -1 if action in ["left","up"] else 1
			InputMap.action_add_event(name,axis)

func label(a:String,keypad=false) -> String:
	if classic and a in ["ultimate","super"]:
		return label("mp" if a=="ultimate" else "hp",keypad)+" + "+label("mk" if a=="ultimate" else "hk",keypad)
	if pad:
		if a in ["cast","rise","rush"]:
			return {"cast":"LT" if xbox else "L2","rise":"RT" if xbox else "R2","rush":"RS" if xbox else "R3"}[a]
		if a == "accept":
			a = "lk"
		if a == "ultimate":
			return label("mp")+" + "+label("mk")
		if a == "super":
			return label("hp")+" + "+label("hk")
		if PADS.has(a):
			return CAPS[PADS[a]][int(xbox)] if CAPS.has(PADS[a]) else "D-pad"
	if keypad:
		var key = KEYS[a][1]
		if key==KEY_KP_PERIOD: return "."
		if key==KEY_KP_ADD: return "+"
		if key==KEY_KP_SUBTRACT: return "-"
		return OS.get_keycode_string(key).trim_prefix("Kp ").trim_prefix("KP ")
	return OS.get_keycode_string(KEYS[a][0])

func clear():
	pending_dash = [0,0]
	held = [{},{}]
	taps = [{},{}]
	histories = [[],[]]

func event(e:InputEvent):
	if e.is_echo():
		return
	var key = e is InputEventKey
	var axis = e is InputEventJoypadMotion
	if not (key or axis or e is InputEventJoypadButton):
		return
	if axis and e.axis not in AXES:
		return
	var player = 0
	if not key and local:
		if not slots.has(e.device) and (not axis or absf(e.axis_value)>0.25):
			slots.append(e.device)
		player = 1 if keyboard_two or slots.find(e.device)>0 else 0
	for a in KEYS:
		if key:
			if not e.keycode in KEYS[a]:
				continue
			player = int(local and e.keycode==KEYS[a][1])
		elif axis:
			if a not in AXES[e.axis]:
				continue
		elif e.button_index != PADS.get(a,-1):
			continue
		var sources = held[player].get(a,{})
		var on = e.is_pressed()
		if axis:
			# Separate engage and release thresholds filter jitter during rolls.
			var threshold = 0.17 if sources.has("stick") else 0.24
			on = e.axis_value * (-1 if a in ["left","up"] else 1) > threshold
		var source = str(e.keycode) if key else ("stick" if axis else "pad")
		if on:
			if sources.is_empty():
				taps[player][a] = true
				pad = not key
			sources[source] = true
		else:
			sources.erase(source)
		if sources.is_empty():
			held[player].erase(a)
		else:
			held[player][a] = sources
		if a in ["left","right","up","down"]:
			var h = histories[player]
			var d = direction(player)
			if h.is_empty() or h.back().d!=d:
				h.append({"d":d,"time":tick})
				if h.size()>24:
					h.pop_front()

func direction(i:int) -> Vector2i:
	return Vector2i(int(held[i].has("right"))-int(held[i].has("left")),int(held[i].has("down"))-int(held[i].has("up")))

func next():
	tick += 1
	taps = [{},{}]

# Match recent motions in facing-relative numpad notation. Neutral transitions
# and the missing diagonal of a very fast keyboard roll are both legal.
func motion(i,face,sequence,limit=17):
	var index = sequence.size()-1
	for j in range(histories[i].size()-1,-1,-1):
		var sample = histories[i][j]
		if tick-sample.time>limit or (index==sequence.size()-1 and tick-sample.time>6):
			return false
		var v = sample.d
		var n = 5+face*v.x-v.y*3
		if n == sequence[index]:
			index -= 1
			if index<0:
				return true
		elif n!=5 and n%2==0 and sequence[index]%2==0:
			return false
	return false

func chord(i,first,second):
	# A complete press and release may occur between two physics frames.
	return (taps[i].has(first) and (taps[i].has(second) or held[i].has(second))) or (taps[i].has(second) and held[i].has(first))

func read(i,face,meter,frozen=false):
	var d = direction(i)
	var tapped = taps[i]
	var button = ""
	var strength = 1
	for a in ATTACKS:
		if tapped.has(a) and (not classic or a.length()==2):
			button = a
			if a.length()==2:
				strength = ATTACKS.find(a)%3
	var dash = 0
	var tap_dir = int(tapped.has("right"))-int(tapped.has("left"))
	if tap_dir and motion(i,1,[5+tap_dir,5,5+tap_dir],12):
		dash = tap_dir
	if chord(i,"lp","lk"):
		button = "throw"
	elif chord(i,"mp","mk") and meter>=100:
		button = "ultimate"
	elif chord(i,"hp","hk") and meter>=100:
		button = "super"
	elif button in ["lp","mp","hp"]:
		if meter>=100 and motion(i,face,[2,6,2,6],30):
			button = "super"
		elif motion(i,face,[6,2,3]) or motion(i,face,[2,5,2]):
			button = "rise"
		elif motion(i,face,[2,6]):
			button = "cast"
	elif button in ["lk","mk","hk"] and motion(i,face,[2,4]):
		button = "rush"
	if button in ["cast","rise","rush","super","ultimate"] or dash:
		histories[i].clear()
	# The duel already holds button and jump edges during hit stop. Keep
	# a double-tap on the same schedule without replaying it on later frames.
	if button!="" or tapped.has("up") or (d.x and d.x==-pending_dash[i]):
		pending_dash[i] = 0
	if frozen:
		if dash and button=="" and not tapped.has("up"):
			pending_dash[i] = dash
		dash = 0
	else:
		if not dash:
			dash = pending_dash[i]
		pending_dash[i] = 0
	return {"tap":tap_dir,"x":d.x,"down":d.y>0,"jump":tapped.has("up"),"dash":dash,"button":button,"strength":strength}
