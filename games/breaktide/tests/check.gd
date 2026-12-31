extends SceneTree

const R = preload("res://scripts/roster.gd")
const Duel = preload("res://scripts/duel.gd")
const Controls = preload("res://scripts/input.gd")
const Stages = preload("res://scripts/stages.gd")
const Game = preload("res://scripts/game.gd")
var failures = 0
var checks = 0
var test_profile = "user://check-%d-%d.json"%[OS.get_process_id(),Time.get_ticks_usec()]

func check(condition,reason):
	checks += 1
	if not condition:
		failures += 1
		print("FAILED ",reason)

func near(a=0,b=1,gap=160):
	var duel = Duel.new(a,b)
	duel.fighters[0].x = -gap/2
	duel.fighters[1].x = gap/2
	return duel

func command(button="",direction=0,low=false):
	var cmd = Duel.STILL.duplicate()
	cmd.button = button
	cmd.x = direction
	cmd.down = low
	if button in ["lp","lk"]:
		cmd.strength = 0
	if button in ["hp","hk"]:
		cmd.strength = 2
	return cmd

func play(duel,frames,move="",defense=Duel.STILL,low=false):
	for i in frames:
		duel.step([command(move if i==0 else "",0,low),defense])

func attacks():
	for id in R.COUNT:
		for move in Duel.NORMAL.keys()+Duel.SPECIAL:
			var duel = near(id,(id+1)%R.COUNT)
			var f = duel.fighters[0]
			f.meter = 100
			play(duel,108,move)
			check(duel.fighters[1].hp<1000,"%d / %s hits at close range"%[id,move])
			check(f.pose=="ready","%d / %s recovers"%[id,move])
			if move=="super":
				check(f.meter<100,"surge cost")
	var guard = near()
	play(guard,19,"hp",command("",1))
	check(guard.fighters[1].hp==1000,"standing guard")
	var low = near()
	play(low,20,"lk",command("",1),true)
	check(low.fighters[1].hp<1000,"standing guard loses to low kick")
	var crouch = near()
	play(crouch,20,"lk",command("",1,true),true)
	check(crouch.fighters[1].hp==1000,"low guard")
	var grab = near(0,1,137)
	play(grab,18,"throw",command("",1,true))
	check(grab.fighters[1].fall,"throw beats guard")
	var combo = near()
	play(combo,5,"lp")
	play(combo,14,"mp")
	check(combo.fighters[0].total==2,"buffered light to medium during freeze")
	play(combo,17,"rise")
	check(combo.fighters[0].total>=3,"cancel to rising attack")
	var clash = Duel.new(0,0)
	clash.step([command("cast"),command("cast")])
	play(clash,56)
	check(clash.shots.is_empty() and clash.fighters[0].hp==1000 and clash.fighters[1].hp==1000,"shots collide")
	var jump = near()
	var up = command("",1)
	up.jump = true
	jump.step([up,Duel.STILL])
	play(jump,47)
	check(jump.fighters[0].x>jump.fighters[1].x and jump.fighters[0].dir==-1 and jump.fighters[0].y==0,"jump over changes facing")
	var draw = near()
	draw.left = 1
	play(draw,1)
	check(draw.winner==2,"tied round")
	var practice = near()
	practice.practice = true
	practice.fighters[1].hp = 40
	play(practice,152,"hp")
	check(practice.winner==-1 and practice.fighters[1].hp==1000 and practice.fighters[0].meter==100,"practice reset")
	var traded = near(0,0)
	traded.step([command("hp"),command("hp")])
	play(traded,13)
	check(traded.fighters[0].hp==900 and traded.fighters[1].hp==900,"simultaneous hits trade")

func balance():
	for id in R.COUNT:
		var name = R.DATA[id].name
		# Repeating a light in a corner used to stun until KO. Switch to
		# guard after the opening hit. No pushback can save this defender.
		var wall = near(id,R.FLINT)
		wall.fighters[0].x = 703
		wall.fighters[1].x = 840
		var rival = wall.fighters[1]
		var hp = 0
		for tick in 150:
			wall.step([command("lp" if tick%5==0 else "",1),command("",1 if hp else 0)])
			if not hp and rival.hp<1000:
				hp = rival.hp
		check(hp>0 and rival.hp==hp,name+" corner jab can be blocked")
		# A deliberate cancel still beats a defender holding back after
		# the first hit, even for slower or multi-hit launchers.
		var chain = near(id,R.FLINT,137)
		var follow = {1:"mp",2:"rise"}
		for tick in 70:
			var next = "lp" if tick==0 else follow.get(chain.fighters[0].total,"")
			var block = command("",1 if chain.fighters[1].hp<1000 else 0)
			chain.step([command(next),block])
		check(chain.fighters[0].total==2+R.DATA[id].rise_hits,name+" jab into medium and rise")
		var aerial = near(id,R.FLINT)
		aerial.fighters[0].x = 703
		aerial.fighters[1].x = 840
		aerial.fighters[1].y = -85
		aerial.fighters[1].vy = -4
		var down = false
		for tick in 105:
			aerial.step([command("lp" if tick%4==0 else ""),Duel.STILL])
			if aerial.fighters[1].pose=="down":
				down = true
				break
		check(down,name+" air juggle falls to the floor")
		for strength in 3:
			var rising = near(id,R.FLINT)
			var cmd = command("rise")
			cmd.strength = strength
			rising.step([cmd,Duel.STILL])
			play(rising,40)
			check(rising.fighters[0].total==R.DATA[id].rise_hits,name+" rising hits at strength "+str(strength))
		var super_move = near(id,R.FLINT)
		super_move.fighters[0].meter = 100
		play(super_move,120,"super")
		var loss = 1000-super_move.fighters[1].hp
		check(loss>=200 and loss<=300,name+" close Surge damage "+str(loss))
		check(super_move.fighters[0].meter==0,name+" cannot refund Surge")
		for move in ["cast","rush","rise"]:
			var d = near(id,R.FLINT)
			play(d,105,move)
			check(d.fighters[0].meter<=18,name+" controlled gauge gain for "+move)
	var armor = near(R.ROOK,R.FLINT)
	armor.step([command("rush"),command("lp")])
	play(armor,5)
	check(armor.fighters[0].pose=="rush" and not armor.fighters[0].armor and armor.fighters[0].hp<1000,"Breakwater absorbs one hit during windup")
	var cast = near(R.ROOK,R.FLINT)
	cast.step([command("cast"),command("lp")])
	play(cast,6)
	check(cast.fighters[0].pose=="hurt","Iron Bell can be interrupted")

	# Dash on the approach, with the same timing against a fireball,
	# a Surge and a close-range strike.
	for side in 2:
		for move in ["cast","super","hp"]:
			var duel = near(R.FLINT,R.FLINT,210 if move=="hp" else 600)
			duel.fighters[1-side].meter = 100
			var step_in = command()
			step_in.dash = duel.fighters[side].dir
			for tick in 60:
				var attack = command(move if tick==0 else "")
				var defense = step_in if duel.ticks==(7 if move=="hp" else 24) else Duel.STILL
				duel.step([attack,defense] if side else [defense,attack])
			var clean = duel.fighters[side].hp==1000
			check(clean==(move=="cast"),"forward dash vs "+move+" on side "+str(side))

func newcomers():
	check(R.DATA.size()==R.COUNT and Game.HEADS.size()==R.COUNT,"complete roster and portrait list")
	for id in range(R.MAKO,R.COUNT):
		for move in Duel.SPECIAL:
			var mirror = near(R.FLINT,id)
			mirror.fighters[1].meter = 100
			mirror.step([Duel.STILL,command(move)])
			play(mirror,107)
			check(mirror.fighters[0].hp<1000 and mirror.fighters[1].pose=="ready","P2 %d / %s"%[id,move])
	var cutter = Duel.new(R.MAKO,R.FLINT)
	play(cutter,37,"cast")
	var first = cutter.fighters[1].hp
	check(first<1000 and cutter.shots.size()==1 and cutter.shots[0].hit,"Cutter passes through once")
	play(cutter,36)
	check(cutter.fighters[1].hp<first and cutter.shots.is_empty(),"Cutter hits on return")
	var retreat = near(R.MAKO,R.FLINT)
	play(retreat,6,"rush")
	check(retreat.fighters[0].x<-115,"Backdraft winds back")
	var mine = Duel.new(R.BRASS,R.FLINT)
	play(mine,22,"cast")
	var at = mine.shots[0].pos
	play(mine,8)
	check(mine.shots[0].pos.x==at.x and mine.shots[0].pos.y>at.y,"Depth Charge sinks in place")
	play(mine,6)
	check(mine.shots[0].pos.x>at.x,"Depth Charge launches")
	var clamp = near(R.BRASS,R.FLINT)
	var block = command("",1)
	block.anchor = true
	play(clamp,24,"rush",block)
	check(clamp.fighters[1].fall and clamp.fighters[1].hp<900,"Hull Clamp beats standing guard")
	var fan = Duel.new(R.PEONY,R.FLINT)
	play(fan,18,"cast")
	check(fan.shots.size()==3 and fan.shots[0].pos.y<fan.shots[1].pos.y and fan.shots[1].pos.y<fan.shots[2].pos.y,"Petal Fan covers three heights")
	for id in [R.PEONY,R.TAIGA]:
		var leap = near(id,R.FLINT)
		play(leap,15,"rush",command("",1,true))
		check(leap.fighters[0].y<0 and leap.fighters[1].hp<970,"leaping rush over a low guard "+str(id))
	var spark = Duel.new(R.VOLT,R.FLINT)
	play(spark,13,"cast")
	var speed = spark.shots[0].speed
	play(spark,4)
	check(spark.shots[0].speed>speed,"Amp Spark accelerates")
	var dodge = near(R.VOLT,R.FLINT,535)
	dodge.step([Duel.STILL,command("cast")])
	play(dodge,20)
	play(dodge,22,"rush")
	check(dodge.fighters[0].hp==1000 and dodge.fighters[1].hp<1000,"Short Circuit passes a shot")
	var counter = near(R.SUMI,R.FLINT)
	counter.step([command("rush"),command("lp")])
	play(counter,31)
	check(counter.fighters[0].hp==1000 and counter.fighters[1].hp<870,"Still Water punishes jab")
	var thrown = near(R.SUMI,R.FLINT,138)
	thrown.step([command("rush"),command("throw")])
	play(thrown,12)
	check(thrown.fighters[0].hp<1000,"Still Water loses to throws")
	var seal = Duel.new(R.SUMI,R.FLINT)
	seal.step([command("cast"),command("cast")])
	play(seal,28)
	check(seal.shots.size()==1 and seal.shots[0].absorbs==0 and seal.shots[0].size>50,"Ink Seal expands and consumes an ordinary shot")
	play(seal,40)
	check(seal.fighters[1].hp<1000 and seal.fighters[0].hp==1000,"Ink Seal keeps moving after absorption")
	var ice = Duel.new(R.TAIGA,R.FLINT)
	play(ice,28,"cast")
	check(ice.shots[0].dy<0 and ice.shots[0].pos.y<-50,"Ice Fang rebounds")
	var grapple = near(R.TAIGA,R.FLINT,205)
	play(grapple,15,"throw")
	check(grapple.fighters[1].hp<840,"Taiga has extended throw reach and damage")

	var undertow = Duel.new(R.REGENT,R.FLINT)
	undertow.fighters[0].x = -740
	undertow.fighters[1].x = 740
	play(undertow,20,"cast")
	while undertow.shots[0].age<18:
		play(undertow,1)
	check(is_equal_approx(undertow.shots[0].pos.y,-86.0),"Undertow dips toward the floor")
	play(undertow,18)
	check(is_equal_approx(undertow.shots[0].pos.y,-214.0),"Undertow returns to chest height")
	var king = near(R.REGENT,R.MAKO)
	king.fighters[0].meter = 100
	play(king,70,"super")
	check(king.fighters[0].total==4,"King Tide lands four strikes")

func key(k,pressed=true):
	var event = InputEventKey.new()
	event.keycode = k
	event.pressed = pressed
	return event

func button(index,on=true,device=6):
	var event = InputEventJoypadButton.new()
	event.button_index = index
	event.device = device
	event.pressed = on
	return event

func stick(value):
	var event = InputEventJoypadMotion.new()
	event.axis = JOY_AXIS_LEFT_X
	event.device = 6
	event.axis_value = value
	return event

func commands():
	var pad = Controls.new()
	pad.pad = true
	var expected = ["B","A","Y","X","L1","R1","Start","Select"]
	var actions = ["lk","mk","lp","mp","hp","hk","pause","guide"]
	var buttons = [0,1,2,3,9,10,6,4]
	for layout in 2:
		pad.xbox = layout==1
		if layout:
			expected = ["A","B","X","Y","LB","RB","Menu","View"]
		for i in actions.size():
			var action = actions[i]
			check(pad.label(action)==expected[i],action+" label")
			var press = button(buttons[i])
			check(InputMap.event_is_action(press,"bt_"+action),"bound "+action)
			pad.event(press)
			check(pad.taps[0].has(action),"tap "+action)
			pad.next()
			pad.event(press)
			check(pad.taps[0].is_empty(),"no repeats")
			pad.event(button(buttons[i],false))
			check(not pad.held[0].has(action),"released")
	pad.event(key(KEY_U))
	pad.event(key(KEY_U,false))
	check(not pad.pad and pad.label("lp")=="U" and pad.read(0,1,0).button=="lp","latched keyboard tap")
	pad.event(stick(0.16))
	pad.event(button(5))
	check(not pad.pad,"system and drift ignored")
	pad.event(stick(-0.56))
	check(pad.pad and pad.direction(0).x==-1 and pad.label("lp")=="X","stick plus Xbox labels restored")
	pad.event(stick(0.0))
	pad.event(button(11))
	check(pad.direction(0).y==-1,"d-pad up")
	pad.clear()
	for face in [-1,1]:
		var f = KEY_A if face==-1 else KEY_D
		var b = KEY_D if face==-1 else KEY_A
		for move in ["cast","rush","rise","super"]:
			pad.clear()
			var dir = b if move=="rush" else f
			if move=="rise":
				pad.event(key(f))
				pad.next()
				pad.event(key(f,false))
			for step in (2 if move=="super" else 1):
				pad.event(key(KEY_S))
				pad.next()
				pad.event(key(dir))
				if move!="rise":
					pad.event(key(KEY_S,false))
				if move=="super" and step==0:
					pad.event(key(dir,false))
				pad.next()
			pad.event(key(KEY_K if move=="rush" else KEY_I))
			check(pad.read(0,face,100).button==move,"motion "+move+" facing "+str(face))
	pad.clear()
	pad.event(key(KEY_D))
	pad.next()
	pad.event(key(KEY_D,false))
	pad.event(key(KEY_D))
	check(pad.read(0,1,0).dash==1,"double tap dash")
	pad.clear()
	pad.local = true
	pad.slots = [6,8]
	pad.event(button(0,true,8))
	pad.event(button(2,true,6))
	check(pad.read(0,1,0).button=="lp" and pad.read(1,-1,0).button=="lk","two nonzero pad slots")
	pad.clear()
	pad.event(key(KEY_KP_6))
	pad.event(key(KEY_D))
	check(pad.direction(0).x==1 and pad.read(1,-1,100).button=="hp","split keyboard")

func fast_inputs():
	var pad = Controls.new()
	for device in ["keyboard","pad"]:
		for chord in ["throw","super"]:
			pad.clear()
			var keys = [KEY_U,KEY_J] if chord=="throw" else [KEY_O,KEY_L]
			var pads = [2,0] if chord=="throw" else [9,10]
			for down in [true,false]:
				for j in 2:
					pad.event(key(keys[j],down) if device=="keyboard" else button(pads[j],down))
			check(pad.read(0,1,100).button==chord,device+" complete "+chord+" between ticks")
			pad.next()
			check(pad.read(0,1,100).button=="",device+" chord consumed once")
		for side in [-1,1]:
			pad.clear()
			var k = KEY_D if side==1 else KEY_A
			var b = 14 if side==1 else 13
			for repeat in 2:
				for down in [true,false]:
					pad.event(key(k,down) if device=="keyboard" else button(b,down))
				check(pad.read(0,side,0,true).dash==0,device+" hold dash in freeze")
				pad.next()
			check(pad.read(0,side,0).dash==side,device+" dash on unfreeze")
			pad.next()
			check(pad.read(0,side,0).dash==0,device+" dash consumed once")
	pad.clear()
	for value in [0.0,0.36,0.20,0.28]:
		pad.event(stick(value))
		pad.next()
	check(pad.direction(0).x==1 and pad.histories[0].size()==2,"small stick variation keeps direction")
	pad.event(stick(0.14))
	check(pad.direction(0).x==0,"stick returns to neutral")

func visible_limbs(p):
	var b = p.body
	return (b.shoulder.distance_to(b.elbow)>27.9 and b.elbow.distance_to(p.near_hand)>27.9
		and b.far_shoulder.distance_to(b.far_elbow)>27.9 and b.far_elbow.distance_to(p.far_hand)>27.9
		and b.thigh.distance_to(b.knee)>39.9 and b.knee.distance_to(p.front)>39.9
		and b.rear_thigh.distance_to(b.rear_knee)>39.9 and b.rear_knee.distance_to(p.rear)>39.9)

func animation():
	var art = Game.Artist.new()
	var normal = ["lp","mp","hp","lk","mk","hk"]
	for id in R.COUNT:
		for stance in ["stand","crouch","air"]:
			var moves = normal+["throw"]+Duel.SPECIAL if stance=="stand" else normal
			for move in moves:
				var d = near(id,(id+1)%R.COUNT,183 if move!="throw" else 151)
				var f = d.fighters[0]
				f.meter = 100
				var input = command(move,0,stance=="crouch")
				if stance=="air":
					var jump = command()
					jump.jump = true
					d.step([jump,Duel.STILL])
					play(d,5)
				elif stance=="crouch":
					for i in 6:
						d.step([command("",0,true),Duel.STILL])
				var contact = false
				var valid = true
				var frozen = true
				var visible = true
				var prior = art.sample(f,0,0,d.ticks)
				for tick in 125:
					d.step([input if tick==0 else Duel.STILL,Duel.STILL])
					var p = art.sample(f,0,d.ticks/60.0,d.ticks)
					if p.tick==prior.tick and p!=prior:
						frozen = false
					prior = p
					if p.move==move and p.elapsed==0:
						contact = p.t>0.99
					var b = p.body
					visible = visible and visible_limbs(p)
					for point in [p.front,p.rear,p.near_hand,p.far_hand,p.hip,p.tip,b.neck,b.head,
						b.waist,b.ribs,b.shoulder,b.far_shoulder,b.elbow,b.far_elbow,b.knee,b.rear_knee]:
						if not point.is_finite() or point.length()>570:
							valid = false
					if f.pose=="ready" and f.y==0:
						break
				var tag = R.DATA[id].name+" "+stance+" "+move
				check(contact,tag+" fully extended on first active frame")
				check(visible,tag+" folded arm and leg contours stay visible")
				check(valid and frozen and art.tracks[0].size()<=5,tag+" finite pose and stable hit stop")
				check(f.pose=="ready" and f.y==0 and prior.move=="",tag+" recovers to stance")

func footwork():
	var art = Game.Artist.new()
	for id in R.COUNT:
		var name = R.DATA[id].name
		for heading in [-1,1]:
			# Start at rest, traverse a full cycle, then release the stick.
			var d = near(id,(id+1)%R.COUNT,500)
			var f = d.fighters[0]
			var prev = art.sample(f,0,0,0)
			var drift = 0.0
			var support = [0,0]
			var lift = [0.0,0.0]
			var sway = 0.0
			var visible = true
			var speed = R.DATA[id].speed*(0.78 if heading<0 else 1.0)
			for i in ceili(320/speed):
				d.step([command("",heading),Duel.STILL])
				var p = art.sample(f,0,d.ticks/60.0,d.ticks)
				visible = visible and visible_limbs(p)
				var active = int(p.phase>=1)
				if prev.gait_on and active==int(prev.phase>=1):
					var boot = p.rear if active==0 else p.front
					var before = prev.rear if active==0 else prev.front
					drift = maxf(drift,(boot+p.origin).distance_to(before+prev.origin))
					support[active] += 1
				lift[active] = maxf(lift[active],-29-(p.front if active==0 else p.rear).y)
				sway = maxf(sway,absf(p.body.pelvis-p.body.chest))
				prev = p
			var tag = name+" walk "+str(heading)
			check(drift<0.01 and support.min()>2,tag+" plants alternate boots (drift %.2f)"%drift)
			check(visible and lift.min()>20 and sway>0.07,tag+" lifts both feet and counter-rotates")
		var jump = near(id,R.ROOK,470)
		var up = command()
		up.jump = true
		var low = -1000.0
		var prev = art.sample(jump.fighters[0],0,0,0)
		var stable = false
		var air = false
		var clear_limbs = true
		for i in 65:
			jump.step([up if not i else Duel.STILL,Duel.STILL])
			var p = art.sample(jump.fighters[0],0,jump.ticks/60.0,jump.ticks)
			clear_limbs = clear_limbs and visible_limbs(p)
			if p.landing:
				low = maxf(low,p.hip.y)
			if not p.grounded:
				air = air or (p.front.y < -115 and p.rear.y < -95)
			if p.grounded and prev.landing and not p.landing:
				stable = p.hip.y<low-9 and p.rear.y<=-28
			prev = p
		check(clear_limbs and air and stable,name+" tucks in flight and absorbs the landing")
		for attack in ["hp","hk"]:
			var d = near(id,R.ROOK,528)
			var f = d.fighters[0]
			var loaded = false
			var straight = false
			var returns = false
			var load_pose = null
			var rotates = false
			for frame in 45:
				d.step([command(attack if frame==0 else ""),Duel.STILL])
				var p = art.sample(f,0,d.ticks/60.0,d.ticks)
				if p.move!=attack:
					continue
				var b = p.body
				var start = b.thigh if p.high_leg else b.shoulder
				var hinge = b.knee if p.high_leg else b.elbow
				var end = p.front if p.high_leg else p.near_hand
				var fold = hinge.distance_to(Geometry2D.get_closest_point_to_segment(hinge,start,end))
				if p.elapsed<0 and fold>29 and p.pull>0.7:
					loaded = true
					if load_pose==null or p.pull>load_pose.pull:
						load_pose = p
				if p.elapsed==0 and load_pose!=null:
					rotates = absf(p.near_wrist-load_pose.near_wrist)>0.2
					if p.high_leg:
						rotates = rotates and p.hip_open>10 and load_pose.body.knee.y<load_pose.body.thigh.y
					else:
						rotates = rotates and p.shoulder_roll-load_pose.shoulder_roll>18
				if p.elapsed==0:
					straight = fold<10 and absf(b.chest-b.pelvis)>0.1
				if p.elapsed>f.action.active and fold>30 and p.extension<0.24:
					returns = true
			check(rotates,name+" "+attack+" rotates wrist and transfers weight through shoulder or hip")
			check(loaded and straight and returns,name+" "+attack+" load, extend, refold "+str([loaded,straight,returns]))

func follow_through():
	var g = new_session(test_profile)
	g.battle = near(R.MAKO,R.ROOK,220)
	var d = g.battle
	for i in 20:
		d.step([command("hp" if i==0 else ""),Duel.STILL])
		g.record_motion()
		if d.freeze>0:
			break
	var strike = g.artist.tracks[0].back()
	var contact = strike.near_hand
	var peak = 0.0
	var steady = true
	while d.freeze>0:
		d.step([Duel.STILL,Duel.STILL])
		g.record_motion()
		var p = g.artist.tracks[0].back()
		steady = steady and p==strike and p.near_hand==contact
		peak = maxf(peak,p.impact_sway)
	check(steady and peak>0.9 and strike.impact_sway==0,"cloth follows through and settles without moving the striking hand")
	g.free()

func flint_sprites():
	var g = new_session(test_profile)
	g.pick = [R.FLINT,R.ROOK]
	g.mode = 2
	g.start()
	var art = g.artist
	var sheets = art.flint
	var data = Game.Flint.Book.DATA
	check(sheets!=null and g.battle.practice and sheets.pages.size()==Game.Flint.Book.PAGES,"Practice defaults to sprites")
	g.record_motion()
	var paused_pose = art.tracks[0].back()
	var initial_quality = g.full
	g.pause_game()
	check(g.options().size()==10 and g.options()[2].begins_with("Dummy") and g.options()[3].begins_with("Effects"),"Flint uses the standard Practice options")
	for i in 3:
		tap(g,KEY_DOWN)
	tap(g,KEY_RIGHT)
	check(g.full!=initial_quality and art.tracks[0].back()==paused_pose and g.battle.ticks==0,"changing effects holds the displayed sprite")
	tap(g,KEY_LEFT)
	tap(g,KEY_ESCAPE)
	check(g.screen=="fight" and g.full==initial_quality and sheets==art.flint,"resume Practice with the same sprites")
	for direction in [1,-1]:
		for steps in [7,11,15,19,22,26]:
			g.battle = near(R.FLINT,R.ROOK,600)
			g.record_motion()
			var frames = []
			for tick in steps+5:
				g.battle.step([command("",direction if tick<steps else 0),Duel.STILL])
				g.record_motion()
				frames.append(art.tracks[0].back())
			var entry = "AdvanceIn" if direction==1 else "RetreatIn"
			var smooth = frames[steps].clip=="Plant" and frames.back().clip=="Guard"
			for k in 4:
				smooth = smooth and frames[k].clip==entry and frames[k].cel_index==k
				smooth = smooth and frames[steps+k].cel_index==frames[steps].cel_index+k
			check(smooth,"authored start and plant at stride "+str(direction*steps))
	for key in data:
		var ok = true
		for row in data[key]:
			var page = sheets.pages[row[0]]
			ok = ok and row.size()==17 and row[1]>=3 and row[2]>=3 and row[3]>0 and row[4]>0
			ok = ok and row[1]+row[3]+3<=page.get_width() and row[2]+row[4]+3<=page.get_height()
		check(ok,"valid sprite regions and landmark records for "+key)
	for move in Duel.NORMAL.keys()+Duel.SPECIAL:
		for stance in ["standing","low","jump"]:
			if stance!="standing" and move in Duel.SPECIAL+["throw"]:
				continue
			for strength in ([0,1,2] if move in Duel.SPECIAL else [1]):
				var d = near(R.FLINT,R.ROOK,248 if move!="throw" else 152)
				g.battle = d
				var f = d.fighters[0]
				f.meter = 100
				var cmd = command(move,0,stance=="low")
				if move in Duel.SPECIAL:
					cmd.strength = strength
				if stance=="jump":
					var up = command()
					up.jump = true
					d.step([up,Duel.STILL])
					play(d,4)
				var at_contact = false
				var landed = false
				var pinned = true
				var impact_frames = {}
				for t in 110:
					d.step([cmd if t==0 else Duel.STILL,Duel.STILL])
					g.record_motion()
					var p = art.tracks[0].back()
					if p.move==move and p.elapsed==0:
						at_contact = Game.Flint.CONTACT.get(p.clip,-1)==p.cel_index
						if p.clip in ["HighKick","Heavy"] and f.connected:
							impact_frames[p.cel[0]*4096+p.cel[1]+p.cel[2]*100000] = true
							var a = 9 if p.high_leg else 15
							pinned = pinned and p.cel.slice(a,a+2)==data[p.clip][p.cel_index].slice(a,a+2)
					if p.clip=="Land": landed = true
				var tag = stance+" "+move+" "+str(strength)
				check(at_contact and f.pose=="ready",tag+" meets the live contact tick and recovers")
				if move in ["hp","hk"] and stance=="standing":
					check(pinned and impact_frames.size()>4,tag+" cloth moves during hit stop while contact stays fixed")
				if stance=="jump":
					check(landed,tag+" returns through the landing")
	g.mode = 0
	g.start()
	g.record_motion()
	check(art.flint==null and art.tracks[0].back().cel.is_empty(),"CPU Duel restores normal renderer")
	g.mode = 2
	g.pick = [R.ROOK,R.FLINT]
	g.start()
	g.record_motion()
	check(art.flint==null and art.tracks[1].back().cel.is_empty(),"P2 Flint keeps the existing artwork")
	g.free()

func stage_tour():
	var g = Game.new()
	g.profile_path = test_profile
	root.add_child(g)
	g.set_physics_process(false)
	g.demo = true
	g.tour = true
	g.demo_length = 120
	g.showcase_tick = 0
	g.stage.prepare_tour()
	g.begin_demo()
	check(g.TOUR.size()==Stages.MAPS.size()-1,"tour includes every new stage")
	for i in g.TOUR.size()+1:
		for frame in g.demo_length:
			g._physics_process(1.0/60)
		check(g.stage.index==1+i%g.TOUR.size() and g.battle.ticks>0,"tour match "+str(i))
	g.free()

func series():
	var rounds = 0
	var scores = []
	scores.resize(R.COUNT)
	scores.fill(0)
	for a in R.COUNT:
		for b in R.COUNT:
			var duel = Duel.new(a,b)
			duel.difficulty = (a+b)%3
			for i in 6300:
				duel.step([duel.cpu(0),duel.cpu(1)])
				if duel.winner!=-1:
					break
			check(duel.winner!=-1,"CPU match resolves")
			for f in duel.fighters:
				check(f.hp>=0 and f.meter<=100 and absf(f.x)<=841 and f.y<=0,"health, meter and bounds "+str([f.hp,f.meter,f.x,f.y]))
			if duel.winner<2:
				scores[duel.fighters[duel.winner].id]+=1
			rounds += 1
	print(rounds," seeded CPU matchups, wins in roster order ",scores)

func tap(g,k):
	g._input(key(k))
	g._input(key(k,false))
	g._physics_process(1.0/60)

func menus():
	var g = Game.new()
	g.profile_path = test_profile
	root.add_child(g)
	g.set_physics_process(false)
	for i in g.playable_count():
		tap(g,KEY_D)
		var id = (R.MAKO+i+1)%g.playable_count()
		check(g.pick[0]==id and g.battle.fighters[0].id==id,"P1 wraps through "+R.DATA[id].name)
	tap(g,KEY_D)
	tap(g,KEY_ENTER)
	for i in g.playable_count():
		tap(g,KEY_A)
		var id = posmod(R.PEONY-i-1,g.playable_count())
		check(g.pick[1]==id and g.battle.fighters[1].id==id,"P2 wraps through "+R.DATA[id].name)
	tap(g,KEY_ENTER)
	check(g.screen=="stage" and g.stage.index==Stages.QUAY,"first match opens on Lantern Quay")
	check(Stages.lookup("unknown")==Stages.QUAY and Stages.lookup(null)==Stages.QUAY,"fallback for old profiles")
	check(g.stage.cards.get_size()==Vector2(Stages.TILE.x,Stages.TILE.y*Stages.MAPS.size()),"one thumbnail per painting")
	var seen = {}
	for i in Stages.MAPS.size():
		var entry = Stages.MAPS[i]
		check(g.stage.index==i and g.stage.image.resource_path==entry.path,"loads "+entry.title)
		check(g.stage.image.get_width()>=1500 and g.stage.image.get_height()>=820,"full backdrop "+entry.title)
		check(Stages.lookup(entry.title)==i and not seen.has(entry.path),"unique venue "+entry.title)
		seen[entry.path] = true
		tap(g,KEY_D)
	check(g.stage.index==Stages.QUAY,"stage wraps right")
	tap(g,KEY_A)
	check(g.stage.index==Stages.CARNIVAL,"stage wraps left")
	tap(g,KEY_O)
	check(g.stage.index!=Stages.CARNIVAL and not g.input.xbox,"random picks a different stage")
	tap(g,KEY_ESCAPE)
	check(g.screen=="select" and g.phase==1 and g.stage.index==Stages.QUAY,"cancel retains both fighters and original venue")
	tap(g,KEY_ENTER)
	g._input(button(14))
	g._input(button(14,false))
	g._physics_process(1.0/60)
	check(g.stage.index==Stages.NEON,"D-pad navigates arenas")
	tap(g,KEY_ENTER)
	check(g.chosen==Stages.NEON and g.stage.index==g.chosen,"stage committed")
	check(g.screen=="intro" and g.pick==[R.BRASS,R.PEONY],"selection advances")
	for i in 78:
		g._physics_process(1.0/60)
	tap(g,KEY_TAB)
	var before = g.battle.ticks
	g._physics_process(1.0/60)
	check(g.screen=="guide" and g.battle.ticks==before,"move list suspends match")
	tap(g,KEY_TAB)
	g._input(button(6))
	g._physics_process(1.0/60)
	check(g.screen=="pause","Start pauses")
	g._input(button(0))
	g._physics_process(1.0/60)
	check(g.screen=="fight","bottom button resumes")
	g.battle.fighters[0].wins = 1
	g.battle.fighters[1].hp = 10
	g.battle.left = 1
	for i in 116:
		g._physics_process(1.0/60)
	check(g.screen=="result" and g.records==1,"two wins and record")
	tap(g,KEY_S)
	tap(g,KEY_ENTER)
	tap(g,KEY_D)
	tap(g,KEY_ESCAPE)
	check(g.screen=="result" and g.stage.index==Stages.NEON,"stage cancel at results")
	tap(g,KEY_ENTER)
	tap(g,KEY_D)
	tap(g,KEY_ENTER)
	check(g.screen=="intro" and g.stage.index==Stages.FROST,"new arena with same rivals")
	g.battle.winner = 0
	g.screen = "result"
	g.cursor = 0
	tap(g,KEY_ENTER)
	check(g.stage.index==Stages.FROST,"rematch retains arena")
	g.start(false)
	check(g.stage.index==Stages.FROST and g.round_no==2,"round retains arena")
	check(g.screen=="intro" and g.battle.fighters[0].wins==0,"rematch resets score")
	g.input.xbox = true
	g._notification(Node.NOTIFICATION_APPLICATION_PAUSED)
	check(g.screen=="pause","sleep")
	g.records = 0
	g.input.xbox = false
	g.chosen = Stages.QUAY
	g.load_profile()
	check(g.chosen==Stages.FROST,"selected venue persisted")
	check(g.records==1 and g.input.xbox and not FileAccess.file_exists(test_profile+".tmp"),"atomic save and layout")
	for mode in [0,1,2]:
		g.mode = mode
		g.choose()
		tap(g,KEY_ENTER)
		tap(g,KEY_ENTER)
		check(g.screen=="stage" and g.stage.index==g.chosen,"stage selection in mode "+str(mode))
		tap(g,KEY_D)
		tap(g,KEY_ENTER)
		check(g.screen==("fight" if mode==2 else "intro") and g.input.local==(mode==1),"start in mode "+str(mode))
		g.screen = "fight"
		var duel = g.battle
		var previous = g.stage.index
		duel.fighters[0].wins = 1
		g.pause_game()
		var stopped = duel.ticks
		for i in 3:
			tap(g,KEY_W)
		tap(g,KEY_ENTER)
		check(g.screen=="stage","open from pause")
		tap(g,KEY_A)
		g._input(button(1))
		g._input(button(1,false))
		g._physics_process(1.0/60)
		check(g.screen=="pause" and g.stage.index==previous and duel.ticks==stopped,"pause preview cancellation")
		tap(g,KEY_ENTER)
		tap(g,KEY_D)
		g._input(button(0))
		g._input(button(0,false))
		g._physics_process(1.0/60)
		check(g.screen=="fight" and g.stage.index!=previous and g.battle==duel and duel.fighters[0].wins==1 and duel.ticks==stopped+1,"switch scenery and resume same duel")
	g.free()

func new_session(path):
	var g = Game.new()
	g.profile_path = path
	root.add_child(g)
	g.set_physics_process(false)
	return g

# Force only the clock and health. Let the normal simulation assign wins,
# play out the KO and take the player through each round transition.
func timed_round(g,winner):
	for i in 80:
		if g.screen!="intro":
			break
		g._physics_process(1.0/60)
	check(g.screen=="fight","tournament round started")
	if winner<2:
		g.battle.fighters[1-winner].hp = 10
	g.battle.left = 1
	g._physics_process(1.0/60)
	check(g.screen=="outro" and g.battle.winner==winner,"round result")
	for i in 115:
		if g.screen!="outro":
			break
		g._physics_process(1.0/60)

func tournament():
	var path = test_profile+".cup"
	var file = FileAccess.open(path,FileAccess.WRITE)
	file.store_string('{"version":1,"wins":4,"stage":"Petal Gate"}')
	file.close()
	var g = new_session(path)
	check(g.records==4 and not g.cup.active() and g.playable_count()==12,"existing save retains records and starts locked")
	for pad_button in [JOY_BUTTON_DPAD_UP,JOY_BUTTON_A]:
		g._input(button(pad_button))
		g._input(button(pad_button,false))
		g._physics_process(1.0/60)
	check(g.input.pad and g.mode==Game.TOURNAMENT and g.screen=="ladder" and g.draft!=null,"open tournament")
	tap(g,KEY_A)
	check(g.draft.level==0,"select Rookie")
	tap(g,KEY_ENTER)
	var route = g.cup.opponents.duplicate()
	check(route.size()==6 and route.back()==R.REGENT and R.MAKO not in route,"five rivals then Regent")
	for rival in route:
		check(route.count(rival)==1,"no duplicate rivals")
	timed_round(g,2)
	timed_round(g,0)
	check(g.cup.index==0 and g.round_no==3 and g.battle.fighters[0].wins==1,"draw and single round do not advance")
	timed_round(g,0)
	check(g.cup.index==1 and g.screen=="ladder" and g.records==5,"first checkpoint")
	tap(g,KEY_ENTER)
	tap(g,KEY_ESCAPE)
	check(g.options().size()==8 and "Change stage" not in g.options(),"fixed tournament venues")
	tap(g,KEY_W)
	tap(g,KEY_ENTER)
	check(g.screen=="select" and g.stage.index==Stages.BLOSSOM and g.cup.index==1,"save and exit restores normal stage")
	g.free()
	g = new_session(path)
	check(g.mode==Game.TOURNAMENT and g.pick[0]==R.MAKO and g.cup.index==1 and g.cup.opponents==route and not g.titles,"resume on relaunch")
	tap(g,KEY_D)
	tap(g,KEY_ENTER)
	check(g.draft.player==R.BRASS and g.cup.player==R.MAKO,"changing fighter previews a new draw")
	tap(g,KEY_ESCAPE)
	tap(g,KEY_A)
	tap(g,KEY_ENTER)
	tap(g,KEY_O)
	check(g.draft!=null and g.cup.index==1,"new run pending confirmation")
	tap(g,KEY_ESCAPE)
	check(g.draft==null and g.screen=="ladder" and g.cup.opponents==route,"back keeps checkpoint")
	for i in range(1,6):
		tap(g,KEY_ENTER)
		check(g.stage.index==Game.Cup.ARENAS[i] and g.pick==[R.MAKO,route[i]],"fight stage and rival "+str(i))
		check(g.battle.difficulty==int(i==5) and g.battle.fighters[1].meter==(50 if i==5 else 0),"boss benefits exclusive to final")
		if i==5:
			timed_round(g,1)
			timed_round(g,1)
			check(g.outcome=="loss" and g.cup.index==5 and g.playable_count()==12,"losing final allows retry without unlock")
			tap(g,KEY_ENTER)
			check(g.round_no==1 and g.pick[1]==R.REGENT and g.battle.fighters[1].meter==50,"fresh boss retry")
		timed_round(g,0)
		check(g.playable_count()==12,"no early unlock at match point")
		timed_round(g,0)
	check(g.screen=="victory" and g.saved and g.titles==1 and not g.cup.active() and g.records==10,"champion")
	var saved = JSON.parse_string(FileAccess.get_file_as_string(path))
	check(saved.titles==1 and saved.cup.is_empty(),"persist unlock before accepting ending")
	tap(g,KEY_ENTER)
	check(g.mode==0 and g.screen=="select" and g.pick[0]==R.REGENT,"champion shortcut")
	g.free()
	g = new_session(path)
	check(g.playable_count()==13 and g.titles==1 and not g.cup.active(),"unlock survives relaunch")
	for i in 6:
		tap(g,KEY_D)
	tap(g,KEY_ENTER)
	for i in 5:
		tap(g,KEY_D)
	tap(g,KEY_ENTER)
	tap(g,KEY_ENTER)
	check(g.pick==[R.REGENT,R.REGENT] and g.battle.fighters[1].meter==0,"both sides can play Regent without the boss bonus")
	g.choose()
	tap(g,KEY_W)
	tap(g,KEY_ENTER)
	tap(g,KEY_ENTER)
	var checkpoint = g.cup.checkpoint()
	g.cup.restore(checkpoint,true)
	check(g.cup.active() and g.cup.player==R.REGENT,"replay as Regent")
	g.cup.restore(checkpoint,false)
	check(not g.cup.active(),"locked saves cannot resume as Regent")
	checkpoint.opponents[0] = checkpoint.opponents[1]
	g.cup.restore(checkpoint,true)
	check(not g.cup.active(),"discard invalid bracket")
	g.profile_path = path+"/invalid"
	g.save_profile()
	check(not g.saved,"failed writes must not claim saved progress")
	g.free()
	DirAccess.remove_absolute(path)

# Play a complete run with legal CPU inputs, including the real clock,
# carry-over meter, intermissions and retries. Vary the opening on a loss.
class Pilot:
	extends "res://scripts/input.gd"
	var duel
	var wait_ticks = 0
	func read(i,_face,_meter,_frozen=false):
		if duel.ticks<wait_ticks:
			return duel.STILL.duplicate()
		return duel.cpu(i)

func play_tournament():
	var path = test_profile+".pilot"
	var g = new_session(path)
	g.input = Pilot.new()
	seed(2319)
	tap(g,KEY_W)
	tap(g,KEY_ENTER)
	var attempts = 0
	var ticks = 0
	while g.screen=="ladder" and attempts<48:
		if g.outcome=="loss":
			g.input.wait_ticks += 7
		else:
			g.input.wait_ticks = 0
		tap(g,KEY_ENTER)
		attempts += 1
		for frame in 40000:
			if g.screen in ["ladder","victory"]:
				break
			g.input.duel = g.battle
			g._physics_process(1.0/60)
			ticks += 1
		print("Bout ",g.bout+1," vs ",R.DATA[g.pick[1]].name," ",g.battle.fighters[0].wins,"-",g.battle.fighters[1].wins)
	print("Tournament playthrough took ",ticks," ticks across ",attempts," matches")
	check(g.screen=="victory" and g.titles==1 and g.records==6,"complete tournament via combat")
	g.free()
	DirAccess.remove_absolute(path)

# Challenge each side fighter with legal inputs. Volt opens by pursuing
# the trophy, then switches to the regular CPU. Nothing sets the result.
class TrialPilot:
	extends Pilot
	func read(i,face,meter,frozen=false):
		var a = duel.fighters[0]
		var b = duel.fighters[1]
		var cmd = duel.STILL.duplicate()
		if duel.ticks<wait_ticks:
			return cmd
		if duel.ticks<wait_ticks+165:
			var distance = absf(a.x-b.x)
			if (b.id==R.ZEPH and not a.landed_rise) or (b.id==R.CORAL and a.longest<3):
				cmd.x = face
				if distance<198:
					cmd.button = "rise"
				return cmd
			if b.id==R.CRAG and not a.landed_grab:
				cmd.x = face
				if distance<160:
					cmd.button = "throw"
				return cmd
			if b.id==R.LUMA and meter>=100:
				cmd.button = "super"
				return cmd
		return super.read(i,face,meter,frozen)

func trial_tests():
	var path = test_profile+".trials"
	var g = new_session(path)
	tap(g,KEY_W)
	tap(g,KEY_ENTER)
	var draw = g.draft.opponents.duplicate()
	for b in [JOY_BUTTON_Y,JOY_BUTTON_DPAD_RIGHT,JOY_BUTTON_A]:
		g._input(button(b))
		g._input(button(b,false))
		g._physics_process(1.0/60)
	check(g.screen=="trials" and g.trials.slot==1 and not g.trials.fighting,"pad trial menu blocks unopened rival")
	tap(g,KEY_A)
	tap(g,KEY_ENTER)
	check(g.pick[1]==R.ZEPH and g.trials.fighting and g.stage.index==Stages.FLEET,"first trial open on a new profile")
	timed_round(g,0)
	check(g.screen=="trials" and g.trials.result=="GOAL MISSED" and g.trials.won.is_empty(),"win alone is insufficient")
	tap(g,KEY_ENTER)
	g.battle.fighters[0].landed_rise = true
	timed_round(g,1)
	check(g.trials.won.is_empty() and g.trials.result=="DEFEAT","goal alone is insufficient")
	tap(g,KEY_ENTER)
	check(not g.trials.met(g.battle),"retry clears last objective")
	tap(g,KEY_ESCAPE)
	tap(g,KEY_W)
	tap(g,KEY_ENTER)
	check(g.screen=="trials" and not g.trials.fighting,"pause exits trial")
	tap(g,KEY_ESCAPE)
	check(g.screen=="ladder" and g.draft.opponents==draw and not g.cup.active() and g.stage.index==Stages.QUAY,"return to same draft")
	tap(g,KEY_ENTER)
	for n in 5:
		timed_round(g,0)
		timed_round(g,0)
		check(g.trials.best==n+1,"win opens exactly next trial")
		if n<4:
			tap(g,KEY_ENTER)
	var checkpoint = g.cup.checkpoint()
	g.free()
	var file = FileAccess.open(path,FileAccess.WRITE)
	file.store_string(JSON.stringify({"version":1,"cup":checkpoint}))
	file.close()
	g = new_session(path)
	check(g.trials.best==5 and g.trials.won.is_empty(),"pre-trial boss checkpoint opens all trials")
	# Preview another fighter and enter side battles without replacing the draw.
	g.input = TrialPilot.new()
	for i in 3:
		tap(g,KEY_D)
	tap(g,KEY_ENTER)
	tap(g,KEY_A)
	tap(g,KEY_I)
	check(g.trials.slot==5 and g.draft.player==R.VOLT,"newest available challenge selected")
	for i in range(5,-1,-1):
		var id = g.trials.rival()
		var attempts = 0
		while id not in g.trials.won and attempts<40:
			g.input.wait_ticks = attempts*4
			tap(g,KEY_ENTER)
			g.input.duel = g.battle
			check(g.battle.fighters[0].meter==(100 if id==R.LUMA else 0),"trial meter rule")
			for frame in 9000:
				if g.screen=="trials":
					break
				g._physics_process(1.0/60)
			attempts += 1
		print("Trial ",R.DATA[id].name," ",g.trials.result," after ",attempts," attempts")
		check(g.trials.result=="UNLOCKED" and g.trials.won.size()==6-i,"earn "+R.DATA[id].name)
		check(g.cup.checkpoint()==checkpoint and not g.titles and not g.records,"side win preserves main checkpoint")
		if i==5:
			check(g.next_fighter(R.TAIGA,1)==R.HEX and g.next_fighter(R.FLINT,-1)==R.HEX,"skip locked fighters in both directions")
		if i:
			tap(g,KEY_A)
	tap(g,KEY_O)
	check(g.mode==2 and g.battle.practice and g.pick[0]==R.ZEPH and g.cup.checkpoint()==checkpoint,"practice from a trophy leaves the main ladder intact")
	g.free()
	g = new_session(path)
	check(g.trials.won.size()==6 and g.playable_count()==18 and g.cup.checkpoint()==checkpoint,"trophies persist independently of Regent")
	tap(g,KEY_ENTER)
	tap(g,KEY_ENTER)
	check(g.pick==[R.MAKO,R.REGENT] and g.battle.fighters[1].meter==50,"resume original boss fight")
	timed_round(g,0)
	timed_round(g,0)
	check(g.screen=="victory" and g.playable_count()==R.COUNT,"all nineteen playable")
	tap(g,KEY_ENTER)
	for expected in range(R.ZEPH,R.COUNT):
		tap(g,KEY_D)
		check(g.pick[0]==expected,"unlocked player one")
	tap(g,KEY_ENTER)
	for expected in range(R.BRASS,R.COUNT):
		tap(g,KEY_D)
		check(g.pick[1]==expected,"unlocked player two")
	g.choose()
	tap(g,KEY_W)
	tap(g,KEY_ENTER)
	tap(g,KEY_ENTER)
	g.free()
	g = new_session(path)
	check(g.cup.active() and g.pick[0]==R.HEX and g.trials.best==5,"resume using a trial fighter after earning the title")
	g.trials.restore({"best":5,"trophies":["HEX","HEX","BAD","REGENT"]},0)
	check(g.trials.won==[R.HEX],"ignore unknown and duplicate trophies")
	g.cup.restore(g.cup.checkpoint(),true,[])
	check(not g.cup.active(),"cannot resume as unearned fighter")
	g.trials.restore({},1)
	check(g.trials.best==5 and g.trials.won.is_empty(),"legacy champion can attempt all trials")
	g.free()
	DirAccess.remove_absolute(path)

func _initialize():
	call_deferred("run")

func run():
	attacks()
	balance()
	newcomers()
	commands()
	fast_inputs()
	animation()
	footwork()
	follow_through()
	flint_sprites()
	menus()
	tournament()
	play_tournament()
	trial_tests()
	stage_tour()
	DirAccess.remove_absolute(test_profile)
	series()
	if failures:
		print(failures," failed of ",checks)
	else:
		print("Breaktide checks passed (",checks,")")
	quit(int(failures!=0))
