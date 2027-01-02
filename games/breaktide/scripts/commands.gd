extends RefCounted
## Reference and silent demonstrations. Only the preview duel and its pose
## history advance while the menu is open. Save and match data stay in Game.
const Duel = preload("duel.gd")
const Artist = preload("fighter.gd")
const R = preload("roster.gd")
const NORMALS = ["lp","mp","hp","lk","mk","hk"]
const ORDER = ["cast","rise","rush","super","lp","mp","hp","lk","mk","hk","throw","ultimate"]
const ULTIMATE = 11
const TYPES = ["Light punch","Medium punch","Heavy punch","Light kick","Medium kick","Heavy kick","Throw","Ultimate"]
const MOTIONS = [[2,3,6],[6,2,3],[2,1,4],[2,3,6,2,3,6]]
const AIM = {1:Vector2(-1,1),2:Vector2.DOWN,3:Vector2(1,1),4:Vector2.LEFT,6:Vector2.RIGHT}
const ROW = Color("24203f")
const EFFECTS = {"low":"Block low","trip":"Low knockdown","over":"Overhead",
	"pull":"Pulls in","pull_low":"Low pull","lift":"Launch","float":"Jump cancel",
	"feed":"Drains mark","dash":"Dash cancel","jump":"Jump cancel","push":"Pushback",
	"fade":"Evade","rebound":"Rebound","mix":"Low then high","kindle":"Ignite","grab":"Grab"}
# The first special already has a tip in the roster. Follow-ups describe the
# anti-air, rush and Surge, in the same order as the command interpreter.
const NOTES = {
	R.FLINT:["Uppercut a jumper, or cancel a close punch into the launch.","Drive forward with two kicks.","Send a line of fireballs across the stage."],
	R.RILL:["Kick upward twice to catch a leap.","Slide under a standing guard and strike the ankles.","Sweep the floor with a wide, low wave."],
	R.ROOK:["Plant your feet and hammer a jumper out of the air.","Absorb one ordinary strike while charging in.","Smash the ground for a long, low knockdown."],
	R.NYX:["Cut upward twice from close range.","Slip past a strike during the approach.","Blink across a nearby rival for a three-hit ambush."],
	R.KITE:["Lift a rival with a rising kick.","Spin overhead to break a crouching guard.","Cartwheel forward with five overhead hits."],
	R.VEX:["Catch a jump with a rising claw.","Close the gap with two claw strikes.","Rake six times. The last hit drains a Blood Mark."],
	R.MAKO:["Launch forward and up with two hits.","Step back before kicking forward.","Send three cutters out and catch rivals on the return."],
	R.BRASS:["Lift a rival without leaving the ground.","Grab through guard at the end of the approach.","Catch a grounded rival with a long chain grab."],
	R.PEONY:["Rise with two kicks.","Leap over low attacks and strike overhead.","Cover three heights with two waves of fans."],
	R.VOLT:["Start a fast three-hit uppercut at close range.","Pass through shots while you rush in.","Drive forward with a seven-punch flurry."],
	R.SUMI:["Stay grounded and strike above your head.","Time the windup to counter an incoming melee strike.","Launch one expanding ink seal that absorbs a shot."],
	R.TAIGA:["Climb with a leaping anti-air strike.","Pounce overhead to beat low guard.","Grab a grounded rival and throw them behind you."],
	R.REGENT:["Guard the air with a planted two-hit launcher.","Drive forward with two strikes.","Thrust four times and launch on the final hit."],
	R.ZEPH:["Chase a jumper high with two hits.","Leap over low attacks and dive overhead.","Swoop down with four overhead strikes."],
	R.CORAL:["Follow a launched rival with a rising hook.","Advance behind three fast punches.","Drum six times and pop the rival upward."],
	R.CRAG:["Plant your feet and drive a horn upward.","Brace against one ordinary hit just before charging.","Raise a row of low pillars that launches on the last hit."],
	R.LUMA:["Stay grounded and catch a leap above you.","Pass through ordinary shots during the approach.","Call a wide overhead column onto the marked spot."],
	R.BRIAR:["Climb after a jumper with two strikes.","Sweep beneath standing guard.","Grow a wide patch of thorns that binds on the last hit."],
	R.HEX:["Strike three times as you rise.","Pause mid-rush, then burst forward again.","Repeat the recorded guard height in a five-hit echo."]
}
var fighter = 0
var keypad = false
var standing = false
var index = 0
var preview
var artist
var time = 0.0
var frame = 0
var g: Node2D

func _init(canvas):
	g = canvas

func open(id,second):
	stop()
	fighter = id
	keypad = second
	standing = false
	index = 0

func stop():
	preview = null
	artist = null

func navigate(dx,dy,confirm):
	fighter = posmod(fighter+dy,R.COUNT)
	if preview:
		if confirm:
			stop()
		else:
			index = posmod(index+dx,ORDER.size())
			standing = index>=4 and index<ULTIMATE
			replay()
	elif confirm:
		index = 4 if standing else 0
		replay()
	elif dx:
		standing = not standing

func watch_ultimate():
	standing = false
	index = ULTIMATE
	replay()

func replay():
	preview = Duel.new(fighter,R.FLINT if fighter!=R.FLINT else R.ROOK)
	if artist==null:
		artist = Artist.new()
		artist.kits = g.artist.kits
	var move = ORDER[index]
	var form = Duel.Arts.BOOK[fighter].get(move,[])
	var gap = 168
	if move=="ultimate":
		var spec = Duel.Ultimate.BOOK[fighter]
		gap = spec[4]+spec[6]*0.6+28
	elif move=="hp":
		var kit = Duel.Styles.BOOK[fighter]
		gap = kit.stats[4]+min(kit.travel,45)+30
		if fighter==R.SUMI:
			gap = 632
	elif move in NORMALS:
		gap = form[5]+min(form[7],52)+29
	elif move=="cast":
		gap = 476 if form.is_empty() else min(form[5]+form[7]+33,392)
		if form and form[8]=="pool":
			gap = 302 if fighter!=R.LUMA else 508
		if fighter==R.NYX:
			gap = 367
	elif move=="super":
		gap = 472 if form.is_empty() else 239
	elif move=="rush":
		gap = 272 if fighter!=R.SUMI else 186
	preview.fighters[0].x = -gap*0.5
	preview.fighters[1].x = gap*0.5
	preview.fighters[0].meter = 100
	frame = 0
	time = 0

func press_frame():
	if fighter==R.SUMI and ORDER[index]=="hp":
		return 37
	return 30 if index==3 else 18

func advance():
	if frame>=145:
		replay()
	var a = Duel.STILL.duplicate()
	var b = Duel.STILL.duplicate()
	var move = ORDER[index]
	var reflect = fighter==R.SUMI and move=="hp"
	if frame==press_frame():
		a.button = move
		if move in NORMALS:
			a.strength = NORMALS.find(move)%3
	if reflect and frame==17:
		b.button = "cast"
	if fighter==R.SUMI and move=="rush" and frame==17:
		b.button = "mp"
	if not preview.freeze:
		time += 1.0/60
	preview.step([a,b])
	frame += 1

func key(action):
	return g.input.label(action,keypad)

func attack_name(slot):
	if slot==ULTIMATE:
		return Duel.Ultimate.BOOK[fighter][0]
	if slot<4:
		return R.DATA[fighter].moves[slot]
	if slot==6:
		return Duel.Styles.BOOK[fighter].name
	if slot==10:
		return "Throw"
	return R.DATA[fighter].buttons[slot-4 if slot<6 else slot-5]

func note(slot):
	match slot:
		ULTIMATE:
			var guard = Duel.Ultimate.BOOK[fighter][7]
			var opening = "Overhead" if guard=="high" else guard.capitalize()
			var spec = Duel.Ultimate.FINISH[fighter]
			if fighter==R.SUMI: opening = "Low + counter"
			return opening+" / 500 HP (50%) / full bar, once a round. "+spec[1]+" to "+spec[2].to_lower()+"."
		0: return R.DATA[fighter].tip
		1,2,3: return NOTES[fighter][slot-1]
		6: return Duel.Styles.BOOK[fighter].use
		10: return "Throw at close range. Press the same pair to break a normal throw."
	return effect(ORDER[slot])

func effect(move):
	var r = Duel.Arts.BOOK[fighter][move]
	var text = EFFECTS.get(r[8],"Strike") if r.size()>8 else "Strike"
	if r.size()>9:
		text += "  ×"+str(r[9])
	return text

func draw():
	if preview:
		demonstration()
		return
	g.quad(Color(g.INK,0.64),-g.wide,0,g.wide*2,960)
	g.panel(24,853,1162)
	var data = R.DATA[fighter]
	g.aura(Vector2(-476,100),228,136,Color(data.power,0.69))
	g.portrait_at(fighter,-472,95,154,119)
	g.label(data.name,-373,98,59,g.GOLD,-1)
	g.label(data.style.to_upper(),-371,137,26,Color.WHITE,-1)
	g.label("COMMAND LIST",520,89,45,Color.WHITE,1)
	var device = ("XBOX" if g.input.xbox else "RG477V") if g.input.pad else ("P2 NUMPAD" if keypad else "KEYBOARD")
	var lock = "" if g.trials.unlocked(fighter,g.titles) else "LOCKED    /    "
	g.label("%s%s    /    %02d OF %02d"%[lock,device,fighter+1,R.COUNT],520,132,24,g.ICE,1)
	for i in 2:
		var selected = bool(i)==standing
		var x = 269*(i*2-1)
		g.quad(g.ICE if selected else ROW,x-270,166,528,51,14)
		g.label(["SPECIAL MOVES","STANDING ATTACKS"][i],x,203,30,g.INK if selected else Color.WHITE)
	if standing:
		techniques()
	else:
		specials()
	g.hint("Up / Down   Fighter      Left / Right   Page      %s   Watch moves      %s   Back"%[key("accept"),key("pause")],930)

# Draw directions instead of depending on the installed font's arrow glyphs.
func arrow(at,n,lit):
	var d = AIM[n].normalized()
	var v = d.orthogonal()
	g.draw_circle(at,19,g.GOLD if lit else g.INK)
	var color = g.INK if lit else g.ICE
	g.draw_line(at-d*11,at+d*9,color,4,true)
	g.draw_polyline(PackedVector2Array([at+v*9,at+d*10,at-v*9]),color,4,true)

func motion(slot,x,y):
	var steps = MOTIONS[slot]
	var step = floori(float(frame-1)*steps.size()/press_frame()) if preview else -1
	for i in steps.size():
		arrow(Vector2(x,y),steps[i],step==i)
		x += 42
	var lit = preview and frame>press_frame() and frame<=press_frame()+15
	g.label("+  "+("KICK" if slot==2 else "PUNCH"),x-8,y+10,25,g.GOLD if lit else Color.WHITE,-1)

func shortcut(slot):
	if g.input.classic and slot<3: return ""
	if slot==ULTIMATE and not g.input.pad and not g.input.classic:
		return key("ultimate")+"   or   "+key("mp")+" + "+key("mk")
	if slot==10:
		return key("lp")+" + "+key("lk")
	return key(ORDER[slot])

func specials():
	var buttons = []
	for action in NORMALS:
		buttons.append(key(action))
	g.label("PUNCH   %s   %s   %s       KICK   %s   %s   %s"%buttons,-523,263,26,g.GOLD,-1)
	g.label("Facing right. Mirror arrows when facing left.",523,263,23,Color.WHITE,1,0,g.BODY)
	for j in 4:
		var y = 281+j*89
		g.quad(ROW,-535,y,1070,84)
		g.quad(g.GOLD if j==3 else R.DATA[fighter].power,-535,y,6,84)
		g.label(attack_name(j).to_upper(),-507,y+35,32,g.GOLD if j==3 else Color.WHITE,-1)
		motion(j,-86,y+27)
		var quick = shortcut(j)
		if quick:
			g.quad(g.INK,346,y+9,169,43,8)
			g.label(quick,434,y+40,26,g.GOLD)
		g.label(note(j),-506,y+71,24,g.ICE,-1,0,g.BODY)
	var y = 637
	g.quad(Color("49213c"),-535,y,1070,98)
	g.quad(g.GOLD,-535,y,6,98)
	g.label(attack_name(ULTIMATE).to_upper(),-507,y+40,32,g.GOLD,-1)
	g.label("ULTIMATE",-103,y+39,26,g.ICE,-1)
	g.label(shortcut(ULTIMATE),178,y+39,29,Color.WHITE)
	g.quad(g.GOLD,346,y+9,169,43,8)
	g.label(key("mp")+"   WATCH",434,y+40,24,g.INK)
	g.label(note(ULTIMATE),-506,y+80,24,Color.WHITE,-1,0,g.BODY)
	var route = Duel.Schools.BOOK[fighter]
	var ender = "Cast" if route[1]=="cast" and g.input.classic else key(route[1])
	g.label(route[2].to_upper()+"    "+key(route[0])+"  >  "+ender+"     "+route[3],0,767,23,g.GOLD,0,0,g.BODY)
	g.label("Hold back for overheads, down-back for lows. Both block mids. Jump out of command grabs.",0,802,23,Color.WHITE,0,0,g.BODY)
	g.label(shortcut(10)+"   Throw / break     Tap forward to parry, down-forward for lows. Roll with a direction + kick.",0,837,23,g.ICE,0,0,g.BODY)

func techniques():
	var kit = Duel.Styles.BOOK[fighter]
	g.label("INPUT",-515,265,23,g.ICE,-1)
	g.label("ATTACK",-360,265,23,g.ICE,-1)
	g.label("EFFECT",-45,265,23,g.ICE,-1)
	g.label("START",325,265,23,g.ICE,1)
	g.label("DAMAGE",510,265,23,g.ICE,1)
	for j in 6:
		var y = 319+j*59
		var move = NORMALS[j]
		var stats = kit.stats if move=="hp" else Duel.Arts.BOOK[fighter][move].slice(1,7)
		g.quad(ROW if j%2==0 else Color("1b1735"),-535,y-38,1070,55)
		g.label(key(move),-501,y,28,g.GOLD)
		g.label(["Light","Medium","Heavy"][j%3],-465,y,21,Color.WHITE,-1,0,g.BODY)
		g.label(attack_name(j+4).to_upper(),-360,y,27,Color.WHITE,-1)
		g.label("Signature" if move=="hp" else effect(move),-45,y,24,g.ICE,-1,0,g.BODY)
		g.label(str(stats[0])+" f",325,y,26,Color.WHITE,1)
		g.label(str(roundi(stats[3]*R.DATA[fighter].might)),510,y,26,g.GOLD,1)
	g.label("Start counts frames at 60 FPS. Damage is before combo scaling.",0,674,23,Color.WHITE,0,0,g.BODY)
	g.label(key("hp")+"   /   "+kit.name.to_upper(),0,739,34,g.GOLD)
	g.label(kit.use,0,783,26,Color.WHITE,0,0,g.BODY)
	g.label(kit.risk,0,830,24,g.ICE,0,0,g.BODY)

func demonstration():
	g.quad(Color(g.INK,0.96),-g.wide,0,g.wide*2,145)
	g.quad(g.GOLD,-g.wide,143,g.wide*2,5)
	g.portrait_at(fighter,-516,72,142,122)
	g.label("%s    /    DEMO    %02d OF %02d"%[R.DATA[fighter].name,index+1,ORDER.size()],-418,54,26,g.ICE,-1)
	g.label(attack_name(index).to_upper(),-420,113,43,g.GOLD,-1)
	var quick = shortcut(index)
	if index<4:
		motion(index,117,51)
		var choices = [key("lk"),key("mk"),key("hk")] if index==2 else [key("lp"),key("mp"),key("hp")]
		var text = " / ".join(choices)
		if quick:
			text += "     OR     "+quick
		g.label(text,314,113,28,Color.WHITE)
	else:
		g.label(TYPES[index-4].to_upper(),324,56,26,g.ICE)
		var lit = frame>press_frame() and frame<=press_frame()+15
		g.label(quick,324,116,39 if index==ULTIMATE else 45,g.GOLD if lit else Color.WHITE)
	g.quad(Color(g.INK,0.95),-g.wide,823,g.wide*2,137)
	var tip = note(index)
	if tip=="Strike":
		tip = "Chain a light attack into a stronger one, then cancel into a special."
	g.label(tip,0,871,27,Color.WHITE,0,0,g.BODY)
	g.hint("Up / Down   Fighter         Left / Right   Move         %s   Command list"%key("pause"),933)
