extends RefCounted
# Cap names are positional. Labels can change independently of the action.
const BINDINGS = {
	"accept":[KEY_ENTER,JOY_BUTTON_A,"Enter"], "back":[KEY_ESCAPE,JOY_BUTTON_B,"Esc"],
	"hack":[KEY_F,JOY_BUTTON_X,"F"], "swap":[KEY_C,JOY_BUTTON_Y,"C"],
	"pause":[KEY_P,JOY_BUTTON_START,"P"], "signal":[KEY_G,JOY_BUTTON_BACK,"G"],
	"boost":[KEY_SPACE,JOY_BUTTON_LEFT_SHOULDER,"Space"], "first":[KEY_Q,JOY_BUTTON_RIGHT_SHOULDER,"Q"],
	"second":[KEY_E,JOY_BUTTON_RIGHT_STICK,"E"], "auto":[KEY_R,JOY_BUTTON_LEFT_STICK,"R"],
	"fire":[KEY_J,16,"J",JOY_AXIS_TRIGGER_RIGHT], "alt":[KEY_K,15,"K",JOY_AXIS_TRIGGER_LEFT],
	"up":[KEY_W,JOY_BUTTON_DPAD_UP,"W",JOY_AXIS_LEFT_Y,-1,KEY_UP],
	"down":[KEY_S,JOY_BUTTON_DPAD_DOWN,"S",JOY_AXIS_LEFT_Y,1,KEY_DOWN],
	"left":[KEY_A,JOY_BUTTON_DPAD_LEFT,"A",JOY_AXIS_LEFT_X,-1,KEY_LEFT],
	"right":[KEY_D,JOY_BUTTON_DPAD_RIGHT,"D",JOY_AXIS_LEFT_X,1,KEY_RIGHT],
	"sight_up":[KEY_I,-1,"I",JOY_AXIS_RIGHT_Y,-1],
	"sight_down":[KEY_M,-1,"M",JOY_AXIS_RIGHT_Y,1],
	"sight_left":[KEY_U,-1,"U",JOY_AXIS_RIGHT_X,-1],
	"sight_right":[KEY_O,-1,"O",JOY_AXIS_RIGHT_X,1]
}
const CAPS=["B","A","Y","X","Select","Home","Start","L3","R3","L1","R1","Up","Down","Left","Right","L2","R2"]
var keyboard=false
var layout=0
var android=false
var pressed={}
var held={}
var axes={}
var slot=-1
var delay=0.0
var repeat_dir=0
var deadzone=0.16

func install(mobile=OS.has_feature("android")):
	android=mobile
	for action in BINDINGS:
		var config=BINDINGS[action]
		var id="bl_"+action
		if InputMap.has_action(id): InputMap.erase_action(id)
		InputMap.add_action(id,0.32 if config.size()==4 else deadzone)
		for code in [config[0],config[5] if config.size()>5 else 0]:
			if code:
				var key=InputEventKey.new()
				key.keycode=code
				InputMap.action_add_event(id,key)
		if config[1]>=0 and (config[1]<15 or mobile):
			var btn=InputEventJoypadButton.new()
			btn.device=-1
			btn.button_index=config[1]
			InputMap.action_add_event(id,btn)
		if config.size()>3:
			var axis=InputEventJoypadMotion.new()
			axis.device=-1
			axis.axis=config[3]
			axis.axis_value=config[4] if config.size()>4 else 1
			InputMap.action_add_event(id,axis)

func label(action):
	if action=="drive":return "WASD" if keyboard else "Left stick"
	if action=="aim":return "U I O M" if keyboard else "Right stick"
	var c=BINDINGS[action]
	if keyboard:return c[2]
	if c[1]<0:return "Right stick"
	return ["A","B","X","Y"][c[1]] if layout==1 and c[1]<4 else CAPS[c[1]]

func clear():
	pressed.clear()
	held.clear()
	axes.clear()
	slot=-1
	repeat_dir=0
	delay=0

func feed(event):
	var key=event is InputEventKey
	var motion=event is InputEventJoypadMotion
	if key and event.echo:return
	if not key and not motion and not event is InputEventJoypadButton:return
	var a=""
	if motion:
		if event.axis<0 or event.axis>5:return
		if event.axis<4:
			if abs(event.axis_value)>deadzone:
				if event.device!=slot:axes.clear()
				slot=event.device
				keyboard=false
			if event.device==slot:axes[event.axis]=event.axis_value
			return
		a="fire" if event.axis==JOY_AXIS_TRIGGER_RIGHT else "alt"
	else:
		for id in BINDINGS:
			var c=BINDINGS[id]
			if key:
				if event.keycode==c[0] or (c.size()>5 and event.keycode==c[5]):a=id
			elif event.button_index==c[1] and (c[1]<15 or android):a=id
			if a!="":break
	if a=="":return
	var token="k%d"%event.keycode if key else ("a%d" if motion else "b%d")%event.device
	var down=event.axis_value>=0.32 if motion else event.pressed
	if not held.has(a):held[a]={}
	if down:
		if not held[a].has(token):
			keyboard=key
			if not key:slot=event.device
			if held[a].is_empty():pressed[a]=true
		held[a][token]=true
	else:held[a].erase(token)

func active(action):
	return held.has(action) and not held[action].is_empty()

func stick(start):
	var v=Vector2(axes.get(start,0),axes.get(start+1,0))
	var digital=Vector2(float(active("right"))-float(active("left")),float(active("down"))-float(active("up"))) if start==0 else Vector2(float(active("sight_right"))-float(active("sight_left")),float(active("sight_down"))-float(active("sight_up")))
	if digital!=Vector2.ZERO:return digital.normalized()
	if v.length()<=deadzone:return Vector2.ZERO
	return v.normalized()*clampf((v.length()-deadzone)/(1.0-deadzone),0,1)

func menu_direction(dt):
	var v=stick(0)
	var dir=0
	if v.length()>0.26:dir=int(sign(v.y)) if abs(v.y)>=abs(v.x) else int(sign(v.x))*2
	for a in ["up","down","left","right"]:
		if pressed.has(a):dir={"up":-1,"down":1,"left":-2,"right":2}[a]
	delay-=dt
	if dir==0:repeat_dir=0
	elif dir!=repeat_dir or delay<=0:
		delay=0.32 if repeat_dir!=dir else 0.105
		repeat_dir=dir
		return dir
	return 0

func sample():
	return {"move":stick(0),"aim":stick(2),"fire":active("fire") or pressed.has("fire"),"alt":active("alt") or pressed.has("alt"),"hack":active("hack"),"tap":pressed.duplicate()}
