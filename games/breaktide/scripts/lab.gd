extends RefCounted
## Read combat ticks, not draw frames. Recording deliberately includes hit stop.
const D = preload("duel.gd")
const DRILLS = ["Free play","Fighter combo","Whiff punish","Wake-up reversal","Guard after hit"]
var row = 0
var history = false
var boxes = false
var frames = false
var log = []
var last_input = ""
var tape = []
var mode = ""
var step = 0
var drill = 0
var passed = false
var ready = [-1,-1]
var touch = -1
var lead = ""
var recovery = -1
var stats = ""

func reset():
	step = 0
	touch = -1
	recovery = -1
	stats = ""
	log.clear()
	last_input = ""
	lead = ""
	passed = false
	mode = ""

func rows():
	return ["Resume","Input history    "+("On" if history else "Off"),"Hitboxes    "+("On" if boxes else "Off"),
		"Frame data    "+("On" if frames else "Off"),"Drill    "+DRILLS[drill],
		"Record dummy   /   5s" if mode!="record" else "Stop recording",
		"Loop playback   /   %df"%tape.size() if mode!="play" else "Stop playback","Reset positions"]

func position_fighters(g):
	g.start()
	g.battle.fighters[0].x = -79
	g.battle.fighters[1].x = 79

func menu(g,dx,dy,ok):
	row = posmod(row+dy,rows().size())
	if not ok and not dx: return
	match row:
		1: history = not history
		2: boxes = not boxes
		3: frames = not frames
		4:
			if dx:
				drill = posmod(drill+dx,DRILLS.size())
				return
			position_fighters(g)
		5,6:
			if row==6 and not tape: return
			var previous = mode
			drill = 0
			position_fighters(g)
			if row==5 and previous!="record":
				tape.clear()
				mode = "record"
			elif row==6 and previous!="play":
				mode = "play"
		7: position_fighters(g)
		0:
			g.back()
			g.back()
	if row in [4,5,6,7]:
		g.sound.music.volume_db = -8.5
		g.input.clear()

func relative(cmd,dir):
	var out = cmd.duplicate()
	for key in ["x","dash","tap"]: out[key] = cmd.get(key,0)*dir
	return out

func commands(g,a,b):
	var d = g.battle
	var hero = d.fighters[0]
	var rival = d.fighters[1]
	if history:
		var height = int(a.jump)-int(a.down)
		var text = str(5+a.x*hero.dir+3*height)+" "+a.button.to_upper()
		if (text!=last_input or a.button) and text!="5 ":
			log.push_front(text)
			if log.size()>6: log.pop_back()
		last_input = text
	if mode=="record":
		tape.append(relative(a,rival.dir))
		if tape.size()>=300: mode = ""
		return [D.STILL,a]
	if mode=="play" and tape:
		b = relative(tape[step%tape.size()],rival.dir)
		step += 1
	elif drill:
		b = D.STILL.duplicate()
		if drill==4 and (rival.stun or rival.reset):
			b.x = -rival.dir
			b.anchor = true
		if drill in [2,3] and not passed:
			if rival.pose=="ready" and absf(hero.x-rival.x)>186:
				b.x = rival.dir
			elif rival.pose=="ready" and step%90==35:
				b.button = "hk" if drill==2 else "rise"
				b.strength = 2
			if not d.freeze: step += 1
			if hero.pose=="down": recovery = d.ticks+hero.stun
	return [a,b]

func observe(d):
	var hero = d.fighters[0]
	var rival = d.fighters[1]
	if drill==1 and hero.links: passed = true
	if drill==2 and d.punish==0: passed = true
	if drill==3 and recovery>=0 and hero.age==0 and hero.pose=="rise" and absi(d.ticks-recovery)<=2:
		passed = true
	if hero.action:
		var a = hero.action
		stats = "     START %d    ACTIVE %d    RECOVER %d"%[a.start,a.active,a.end-a.start-a.active]
	if touch!=d.contact_tick:
		touch = d.contact_tick
		ready = [-1,-1]
		lead = "..."
	if touch<0 or d.final_scene or d.freeze: return
	for i in 2:
		var f = d.fighters[i]
		if ready[i]<0 and f.y==0 and not f.stun and (f.pose=="ready" or (not f.action.is_empty() and not f.age)):
			ready[i] = d.ticks
	if not ready.has(-1):
		lead = "%+df"%(ready[1]-ready[0])

func box(g,r,c):
	g.draw_rect(r,Color(c,0.13))
	g.draw_rect(r,c,false,3)

func draw(g):
	var d = g.battle
	if boxes and not d.final_scene:
		var view = Vector2(-d.camera,g.FLOOR_Y)
		for f in d.fighters:
			var h = d.body_height(f)
			box(g,Rect2(view+Vector2(f.x-64,f.y-h),Vector2(128,h)),g.GOLD if f.invul else g.ICE)
			if f.box.has_area():
				box(g,Rect2(view+f.box.position,f.box.size),g.HOT)
		for z in d.fields:
			if not z.spent_all:
				box(g,Rect2(view+Vector2(z.x-z.width,-z.height),Vector2(z.width*2,z.height)),g.HOT if z.age>=0 else g.GOLD)
		for s in d.shots:
			if not s.delay: g.draw_arc(view+s.pos,d.shot_radius(s),0,TAU,24,g.HOT,3)
	if history:
		for i in log.size():
			g.label(log[i],-596,309+32*i,25,g.ICE,-1,7,g.BODY)
	if frames:
		var data = "P1    "+(lead if lead else "READY")+stats
		g.label(data,0,265,25,g.ICE,0,8,g.BODY)
	var msg = ""
	if mode: msg = ("RECORD P2    %d / 300"%tape.size()) if mode=="record" else "LOOP P2"
	elif drill:
		var route = D.Schools.BOOK[d.fighters[0].id]
		var end = "Cast" if route[1]=="cast" and g.input.classic else g.input.label(route[1])
		msg = ["",route[2]+"    "+g.input.label(route[0])+" > "+end,"Strike during their recovery","Use Rise as you get up","Keep the dummy in hitstun"][drill]
		if passed: msg = "CLEAR     "+msg
	if msg: g.label(msg,0,835,29,g.GOLD,0,9,g.BODY)

func overlay(g):
	g.panel(90,722,890)
	g.label("TRAINING LAB",0,180,62,g.GOLD)
	var items = rows()
	for i in items.size():
		var y = 254+i*61
		if i==row: g.quad(g.ICE,-355,y-40,698,54,19)
		g.label(items[i].to_upper(),0,y,33,g.INK if i==row else Color.WHITE)
	var tip = ["Return to pause","Numpad directions relative to facing. 5 is neutral.","Blue body    /    Red active    /    Gold invulnerable or pending",
		"Positive means P1 recovers first. Measured in combat frames.","Left / Right to choose. Confirm to start at close range.",
		"Control P2 with P1 inputs. Pause to stop early.","Replays your recording facing the opponent.","Restart this drill at close range."]
	g.label(tip[row],0,763,24,g.GOLD,0,0,g.BODY)
	g.hint("Up / Down   Select      Left / Right   Adjust      "+g.input.label("accept")+"   Apply      "+g.input.label("pause")+"   Back")
