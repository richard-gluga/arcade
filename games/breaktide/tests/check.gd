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
	var damage = traded.fighters[0].action.damage
	play(traded,13)
	check(traded.fighters[0].hp==1000-damage and traded.fighters[1].hp==1000-damage,"simultaneous hits trade")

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
	check(cast.fighters[0].pose=="hurt","Bear Trap can be interrupted")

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
	var spark = near(R.VOLT,R.FLINT,384)
	play(spark,13,"cast")
	check(spark.shots.is_empty() and spark.fighters[1].hp<1000,"Volt strikes across a fixed arc at release")
	var far = near(R.VOLT,R.FLINT,598)
	play(far,65,"cast")
	check(far.shots.is_empty() and far.fighters[1].hp==1000,"Arc Fence cannot travel beyond its tip")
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

	var undertow = near(R.REGENT,R.FLINT,424)
	play(undertow,48,"cast")
	check(undertow.shots.is_empty() and undertow.fighters[1].hp<1000,"Undertow stabs with the fork")
	check(absf(undertow.fighters[1].x-undertow.fighters[0].x)<189,"Undertow reels a distant rival in")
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
		# Only the two conventional crosses and Flint’s high roundhouse
		# straighten a limb. The other contacts have their own silhouettes.
		for attack in (["hp","hk"] if id==R.FLINT else (["hp"] if id==R.MAKO else [])):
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

func signatures():
	var art = Game.Artist.new()
	var names = {}
	var silhouettes = {}
	for id in R.COUNT:
		var kit = Duel.Styles.BOOK[id]
		var tag = R.DATA[id].name+" "+kit.name
		names[kit.name] = true
		var d = near(id,R.FLINT,560)
		var f = d.fighters[0]
		var idle = art.sample(f,0,0,0)
		var coil
		var strike
		var last
		var stable = true
		for age in kit.stats[0]+kit.stats[1]+kit.stats[2]+1:
			d.step([command("hp" if not age else ""),Duel.STILL])
			last = art.sample(f,0,d.ticks/60.0,d.ticks)
			if age==roundi(kit.stats[0]*0.6): coil = last
			if age==kit.stats[0]:
				strike = last
				silhouettes[[last.hip,last.near_hand,last.front]] = true
			stable = stable and visible_limbs(last) and last.tip.is_finite()
			if last.grounded:
				stable = stable and last.front.y<=last.sole(last.boot_angle)+0.01 and last.rear.y<=last.sole(last.rear_angle)+0.01
		# A throw, a ram and a falling heel have different contact shapes.
		# Check the drawing, both transitions and the timing on a miss.
		var key = Game.Artist.Pose.StylePoses.POSES[id][1]
		var target = strike.near_hand.distance_to(key[3])<1 and strike.far_hand.distance_to(key[4])<1
		check(target and strike.front.distance_to(key[5])<1 and strike.elapsed==0,tag+" reaches its authored pose on contact")
		var transfer = coil.hip.distance_to(strike.hip)+coil.near_hand.distance_to(strike.near_hand)+coil.front.distance_to(strike.front)
		check(stable and transfer>70 and coil.t<0.9 and last.pose=="ready" and last.grounded,tag+" loads, strikes and recovers")
		check(not f.connected and d.fighters[1].hp==1000 and idle.pose==last.pose,tag+" can miss")
		for side in 2:
			var gap = 154
			var fight = near(id,R.FLINT,gap) if side==0 else near(R.FLINT,id,gap)
			var actor = fight.fighters[side]
			var first = -1
			for tick in 78:
				var attack = command("hp" if not tick else "")
				fight.step([attack,Duel.STILL] if side==0 else [Duel.STILL,attack])
				if actor.connected and first<0:
					first = actor.age
			check(first==kit.stats[0] and actor.total==kit.get("hits",1),tag+" all contacts facing "+str(side))
		var block = near(id,R.FLINT,161)
		var rival = block.fighters[1]
		for tick in 70:
			var part = Duel.Styles.beat(id,block.fighters[0].age-kit.stats[0]+1)
			var defense = command("",1,Duel.Styles.guard_type(id,part)=="low")
			defense.anchor = true
			block.step([command("hp" if not tick else ""),defense])
		check((rival.hp<1000)==kit.get("grab",false),tag+" correct guard response")
		if kit.get("over",false) or kit.get("low",false):
			var wrong = near(id,R.FLINT,164)
			var defend = command("",1,kit.get("over",false))
			defend.anchor = true
			play(wrong,70,"hp",defend)
			check(wrong.fighters[1].hp<1000,tag+" punishes the wrong guard")
		var rise = near(id,R.FLINT,460)
		play(rise,9,"rise")
		check((rise.fighters[0].y==0)==(id in Duel.Styles.PLANTED),tag+" grounded or jumping anti-air")
	check(names.size()==R.COUNT and silhouettes.size()==R.COUNT,"every signature has a unique name and full-body drawing")
	var hook = near(R.BRASS,R.FLINT,338)
	play(hook,48,"hp")
	check(absf(hook.fighters[1].x-hook.fighters[0].x)<168,"Salvage Hook reels in the rival")
	var toss = near(R.TAIGA,R.FLINT)
	play(toss,22,"hp")
	check(toss.fighters[0].x<toss.fighters[1].x and toss.fighters[1].y<0,"Polar Toss lifts before crossing")
	play(toss,20)
	check(toss.fighters[0].x>toss.fighters[1].x and toss.fighters[1].fall,"Polar Toss switches sides")
	var wall_toss = near(R.TAIGA,R.FLINT)
	wall_toss.fighters[0].x = -840
	wall_toss.fighters[1].x = -690
	play(wall_toss,78,"hp")
	check(wall_toss.fighters[1].x<=wall_toss.fighters[0].x-137 and not wall_toss.fighters[1].tossed,"Polar Toss clears a corner and restores separation")
	var lost = near(R.VEX,R.FLINT)
	lost.fighters[0].hp = 730
	play(lost,28,"hp")
	check(lost.fighters[0].hp==750,"Soul Rake restores health")
	var charge = near(R.FLINT,R.ROOK)
	play(charge,25,"hp")
	check(charge.fighters[0].meter==21,"Kiln Cross builds extra meter")
	var steal = near(R.REGENT,R.FLINT)
	steal.fighters[1].meter = 50
	play(steal,26,"hp")
	check(steal.fighters[1].meter==50 and steal.fighters[0].meter==21,"Edict steals meter after the normal awards")
	var bind = near(R.BRIAR,R.FLINT)
	play(bind,47,"hp")
	var victim = bind.fighters[1]
	var jump = command()
	jump.jump = true
	bind.step([Duel.STILL,jump])
	var prevented = victim.bound>0 and victim.y==0 and not victim.stun
	var dash = command()
	dash.dash = -1
	bind.step([Duel.STILL,dash])
	prevented = prevented and victim.pose=="ready"
	play(bind,50)
	bind.step([Duel.STILL,jump])
	check(prevented and not victim.bound and victim.y<0,"Bramble Bind stops a jump and dash, then expires")
	var mirror = near(R.SUMI,R.FLINT,632)
	for t in 84:
		mirror.step([command("hp" if t==21 else ""),command("cast" if t==1 else "")])
	check(mirror.fighters[0].hp==1000 and mirror.fighters[1].hp<1000,"Ink Mirror sends an ordinary projectile back")
	var horn = near(R.CRAG,R.FLINT)
	for t in 18:
		horn.step([command("hp" if t==0 else ""),command("lp" if t==5 else "")])
	check(horn.fighters[0].hp<1000 and horn.fighters[0].pose=="attack" and not horn.fighters[0].armor,"Horn Break absorbs one jab")

	var pattern = near(R.HEX,R.FLINT,182)
	pattern.difficulty = 2
	var attacker = pattern.fighters[0]
	pattern.begin(attacker,command("hp"))
	attacker.heavy_streak = 2
	attacker.age = 7
	var response = pattern.cpu(1)
	check(response.x==1 and response.down,"Ace guards the first blow of a repeated low attack")
	attacker.age = attacker.action.start+10
	response = pattern.cpu(1)
	check(response.x==1 and not response.down,"Ace stands for the repeated overhead")
	pattern.begin(attacker,command("mp"))
	check(not attacker.heavy_streak,"changing attacks resets the pattern")
	var crouch = near(R.TAIGA,R.ROOK)
	crouch.step([command("hp",0,true),Duel.STILL])
	check(not Duel.Styles.signature(crouch.fighters[0]),"Taiga keeps a regular crouching punch")
	var breeze = near(R.KITE,R.ROOK,571)
	play(breeze,17,"hp")
	var at = breeze.fighters[0].x
	play(breeze,17)
	check(breeze.fighters[0].x<at-75,"Windmill withdraws after the heel drop")
	var sky = near(R.ZEPH,R.FLINT,390)
	play(sky,18,"hp")
	check(sky.fighters[0].y < -40 and sky.fighters[0].x > -115,"Gull Strike closes space in the air")
	var light = near(R.LUMA,R.FLINT,412)
	play(light,55,"hp")
	check(light.fighters[1].hp==1000,"Moonfall cannot track beyond its reach")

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

func mako_poses():
	var g = new_session(test_profile)
	g.studies = true
	g.pick = [R.MAKO,R.MAKO]
	g.mode = 2
	g.start()
	g.record_motion()
	var art = g.artist
	check(not art.tracks[0].back().keyed and g.options()[3]=="Mako    Original","Mako preview is opt-in")
	g.pause_game()
	for i in 3:
		tap(g,KEY_DOWN)
	tap(g,KEY_RIGHT)
	g.record_motion()
	var p = art.tracks[0].back()
	check(p.keyed and not art.tracks[1].back().keyed and g.battle.ticks==0,"only P1 changes on the paused tick")
	var full = g.full
	tap(g,KEY_DOWN)
	tap(g,KEY_RIGHT)
	check(g.full!=full,"Mako pause menu still toggles effects")
	tap(g,KEY_LEFT)
	tap(g,KEY_UP)
	tap(g,KEY_LEFT)
	g.record_motion()
	check(not art.tracks[0].back().keyed,"restore the original pose on the same tick")
	g.mako_preview = true
	g.mode = 0
	g.start()
	g.record_motion()
	check(not art.tracks[0].back().keyed,"Mako preview stays out of CPU Duel")
	g.free()

	art = Game.Artist.new()
	art.mako_keys = true
	for direction in [-1,1]:
		var d = Duel.new(R.MAKO,R.ROOK)
		var f = d.fighters[0]
		var prev = art.sample(f,0,0,0)
		var worst = 0.0
		for tick in range(1,48):
			d.step([command("",direction),Duel.STILL])
			p = art.sample(f,0,tick/60.0,d.ticks)
			if floori(prev.phase)==floori(p.phase):
				var support = "rear" if p.phase<1 else "front"
				worst = maxf(worst,absf(p.origin.x+p[support].x-prev.origin.x-prev[support].x))
			prev = p
		check(worst<0.01,"Mako planted foot follows the stage "+str(direction))
	for move in ["lp","mp","hp","lk","mk","cast"]:
		for strength in ([0,1,2] if move=="cast" else [1]):
			var d = Duel.new(R.MAKO,R.ROOK)
			var f = d.fighters[0]
			var cmd = command(move)
			if move=="cast":
				cmd.strength = strength
			var prev = art.sample(f,0,0,0)
			d.step([cmd,Duel.STILL])
			var a = f.action
			var contact = true
			var planted = true
			var tag = "Mako "+move+" "+str(strength)
			for age in a.end:
				p = art.sample(f,0,d.ticks/60.0,d.ticks)
				if age==0:
					check(p.keyed and p.near_hand.distance_to(prev.near_hand)<15,tag+" enters from guard")
				var toe = p.rear+Vector2(51,28).rotated(p.rear_angle)
				planted = planted and toe.distance_to(Vector2(-41,-1))<0.01 and p.front.y<=p.sole(p.boot_angle)+0.01
				if move=="cast":
					if age==a.start:
						contact = p.projectile and p.tip==p.far_hand and p.tip==Vector2(200,-R.DATA[R.MAKO].shot.height) and not d.shots.is_empty()
				elif age>=a.start and age<a.start+a.active:
					var glove = p.far_hand if move=="lp" else p.near_hand
					var point = p.front+Vector2(36,4) if p.high_leg else glove+Vector2(14,0)
					contact = contact and point.distance_to(Vector2(a.reach,-a.height))<0.01
				# A blade can hit on the way out and again on return.
				# Neither impact advances the combat clock.
				for frame in d.freeze:
					d.step([Duel.STILL,Duel.STILL])
					contact = contact and art.sample(f,0,d.ticks/60.0,d.ticks)==p
				d.step([Duel.STILL,Duel.STILL])
			check(contact,tag+" connects on the combat clock")
			check(planted,tag+" pivots on a fixed toe and stays above the floor")
			var ready = art.sample(f,0,d.ticks/60.0,d.ticks)
			check(ready.pose=="ready" and ready.front.distance_to(p.front)<10,tag+" recovers into stance")

	var duel = near(R.MAKO,R.ROOK,170)
	var actor = duel.fighters[0]
	var frozen = false
	var cancel = false
	var held = true
	for tick in 42:
		var prev = art.sample(actor,0,duel.ticks/60.0,duel.ticks)
		var hit_stop = duel.freeze>0
		duel.step([command("lp" if tick==0 else ("mp" if tick==7 else "")),Duel.STILL])
		p = art.sample(actor,0,duel.ticks/60.0,duel.ticks)
		if hit_stop:
			frozen = true
			held = held and p==prev
		if p.move=="mp" and p.elapsed==0:
			cancel = p.keyed and p.near_hand==Vector2(actor.action.reach-14,-actor.action.height)
	check(frozen and held and cancel,"Mako attack freezes, then cancels into a keyed hook")
	for move in ["rise","rush","super","throw","jump","dash"]:
		var d = Duel.new(R.MAKO,R.ROOK)
		var f = d.fighters[0]
		f.meter = 100
		var prev = art.sample(f,0,0.36,0)
		var cmd = command()
		if move=="jump": cmd.jump = true
		elif move=="dash": cmd.dash = 1
		else: cmd.button = move
		d.step([cmd,Duel.STILL])
		p = art.sample(f,0,0.38,d.ticks)
		check(not p.keyed and p.near_hand.distance_to(prev.near_hand)<25,"Mako guard hands off to "+move)

func flint_sprites():
	var g = new_session(test_profile)
	g.flint_preview = true
	g.pick = [R.FLINT,R.ROOK]
	g.mode = 2
	g.start()
	var art = g.artist
	var sheets = art.flint
	var data = Game.Flint.Book.DATA
	check(sheets!=null and g.battle.practice and sheets.pages.size()==Game.Flint.Book.PAGES,"desktop preview loads sprites")
	g.record_motion()
	var paused_pose = art.tracks[0].back()
	var initial_quality = g.full
	g.pause_game()
	check(g.options().size()==12 and g.options()[2].begins_with("Dummy") and g.options()[3].begins_with("Effects"),"Flint uses the standard Practice options")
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
	tap(g,KEY_D)
	check(g.commands.standing and g.battle.ticks==before,"technique guide keeps the fight paused")
	tap(g,KEY_A)
	check(not g.commands.standing and g.battle.ticks==before,"return to the command list")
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
	check(g.options().size()==9 and "Change stage" not in g.options(),"fixed tournament venues")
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
		check(g.stage.index==g.cup.venues[i] and g.pick==[R.MAKO,route[i]],"fight stage and rival "+str(i))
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
		if b.id==R.BRIAR:
			# Limit chip damage. Dash in on a connected arc, then cancel a
			# jab into a body blow and finish with the rising special.
			var d = absf(a.x-b.x)
			cmd.x = face
			if a.y<0:
				if a.vy>0 and d<245:
					cmd.button = "hk"
			elif a.pose=="cast" and a.connected:
				cmd.dash = face
			elif a.pose=="attack" and a.connected:
				cmd.button = "mp" if a.action.move=="lp" else "rise"
			elif b.pose=="cast" and b.age>=10:
				cmd.jump = true
			elif d<200:
				cmd.button = "lp"
				cmd.strength = 0
			elif d<419:
				cmd.button = "cast"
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

func combat_audio():
	var path = test_profile+".audio"
	var g = new_session(path)
	var mixer = g.sound
	var banks = Game.Sound.Banks
	var clips = {}
	for bank in banks.ENDS:
		var source = load("res://audio/%s.wav"%bank)
		check(not source.stereo and source.format==AudioStreamWAV.FORMAT_16_BITS and
			source.data.size()==banks.ENDS[bank].back()*2,bank+" PCM import and frame offsets")
	for id in R.COUNT:
		var name = R.DATA[id].name
		for key in banks.MOVES:
			var stream = mixer.fighters[id][key]
			var pcm = stream.data
			var peak = 0
			for sample in range(0,pcm.size(),32):
				peak = maxi(peak,absi(pcm.decode_s16(sample)))
			check(peak>1000 and stream.get_length()>0.08 and stream.get_length()<2.0 and not clips.has(hash(pcm)),name+" audible and distinct "+key)
			clips[hash(pcm)] = true
		for move in ["signature","cast","rise","rush","super"]:
			var d = Duel.new(id,R.FLINT)
			d.fighters[0].meter = 100
			var starts = 0
			var releases = 0
			var follows = 0
			for tick in 62:
				d.step([command("hp" if move=="signature" else move) if tick==0 else Duel.STILL,Duel.STILL])
				for event in d.sounds:
					if event is String:
						continue
					check(event.id==id and event.side==0,name+" sound owner")
					if event.move=="impact":
						continue
					if event.move=="follow":
						follows += 1
					elif event.windup:
						starts += 1
						check(tick==0 and event.move==move,name+" voice on "+move+" startup")
					else:
						releases += 1
						var f = d.fighters[0]
						check(event.move==move and f.age==f.action.start,name+" first active frame "+move)
			check(starts==1 and releases==1,name+" single attack cue through hit stop "+move)
			if move=="signature":
				check(follows==Duel.Styles.BOOK[id].get("hits",1)-1,name+" signature follow-ups")
			if move=="cast" and id in [R.BRASS,R.MAKO]:
				check(follows==1,name+" delayed shot cue")
	var both = Duel.new(R.FLINT,R.BRASS)
	both.step([command("cast"),command("rush")])
	mixer.consume(both.sounds)
	check(mixer.speakers[0].bus==&"Left" and mixer.speakers[1].bus==&"Right","opposite stereo positions")
	check(both.sounds.is_empty() and mixer.speakers[0].stream==mixer.fighters[R.FLINT].shout and
		mixer.speakers[1].stream==mixer.fighters[R.BRASS].shout,"independent player callouts")
	both.cue(0,"rise",true)
	mixer.consume(both.sounds)
	check(mixer.speakers[0].stream==mixer.fighters[R.FLINT].shout,"cooldown holds during rapid inputs")
	both.cue(0,"super",true)
	mixer.consume(both.sounds)
	check(mixer.speakers[0].stream==mixer.fighters[R.FLINT].call,"Surge priority")
	both.cue(0,"super",true)
	mixer.consume(both.sounds)
	check(mixer.cooldown[0]==119,"Practice cannot restart an unfinished Surge call")
	for tick in 120:
		mixer.consume([])
	both.fighters[0].x = 560
	both.cue(0,"rise",true)
	mixer.consume(both.sounds)
	check(mixer.speakers[0].bus==&"Right" and mixer.speakers[0].stream==mixer.fighters[R.FLINT].grunt,"cross-up after cooldown")
	for block in [false,true]:
		var contact = near(R.FLINT,R.BRASS)
		contact.fighters[1].blocking = block
		contact.contact(0,Vector2.ZERO,85,false,false,false,false,true,true)
		var accents = contact.sounds.filter(func(s): return s is Dictionary and s.move=="impact")
		check(accents.size()==int(not block) and ("block" if block else "heavy") in contact.sounds,"hit accents respect guard")
	var no_meter = Duel.new()
	no_meter.step([command("super"),Duel.STILL])
	check(no_meter.sounds.is_empty(),"rejected Surge stays silent")
	g.mode = 2
	g.pick = [R.MAKO,R.ROOK]
	g.start()
	check(mixer.cooldown==[0,0] and mixer.voices_on,"round resets callouts")
	g.pause_game()
	g.cursor = g.options().find("Voices    On")
	tap(g,KEY_D)
	check(not mixer.voices_on and g.music_on,"independent voice toggle")
	tap(g,KEY_ESCAPE)
	var next = mixer.index
	both.cue(1,"super",true)
	both.cue(1,"super")
	mixer.consume(both.sounds)
	check(mixer.effects[next].stream==mixer.fighters[R.BRASS].super and mixer.cooldown[1]==0,"muting voices preserves attacks")
	g.free()
	g = new_session(path)
	check(not g.sound.voices_on and g.music_on,"voice preference persists")
	g.free()
	DirAccess.remove_absolute(path)

func _initialize():
	call_deferred("run")

func run():
	cabinet()
	arcade_combat()
	arcade_menus()
	held_guard()
	ultimates()
	combat_audio()
	attacks()
	disciplines()
	balance()
	newcomers()
	commands()
	fast_inputs()
	animation()
	footwork()
	signatures()
	follow_through()
	mako_poses()
	flint_sprites()
	menus()
	command_menu()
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

func disciplines():
	var sets = []
	var shots = [R.FLINT,R.MAKO,R.BRASS,R.PEONY,R.SUMI,R.TAIGA]
	for id in R.COUNT:
		var name = R.DATA[id].name
		var key = []
		var kit = Duel.Arts.BOOK[id]
		for button in ["lp","mp","lk","mk","hk"]:
			var row = kit[button]
			key.append(row[0])
			var duel = near(id,R.FLINT,604)
			var f = duel.fighters[0]
			play(duel,row[1]+1,button)
			var pose = Game.Artist.Pose.new(f,duel.ticks/60.0)
			check(f.action.tech==row[0] and f.age==f.action.start and pose.elapsed==0,name+" "+button+" live timing")
			check((id==R.FLINT or pose.tech==row[0]) and pose.body.head.is_finite(),name+" "+button+" contact pose")
			play(duel,90)
			check(f.pose=="ready" and f.y==0,name+" "+button+" can recover on a miss")
		check(key not in sets and R.DATA[id].buttons.size()==5,name+" distinct standing set and guide")
		sets.append(key)
		var launch = near(id,R.FLINT,610)
		launch.step([command("cast"),Duel.STILL])
		play(launch,launch.fighters[0].action.start)
		check((id in shots)==(not launch.shots.is_empty()),name+" only creates physical shots where intended")
		if id!=R.FLINT:
			var air = near(id,R.FLINT,360)
			air.fighters[0].y = -194
			play(air,1,"hk")
			check(air.fighters[0].action.tech==Duel.Arts.JUMP[id][0],name+" dedicated jumping heavy")
			play(air,70)
			check(air.fighters[0].pose=="ready",name+" lands cleanly")
			var low = near(id,R.FLINT)
			play(low,1,"mp",Duel.STILL,true)
			check(low.fighters[0].action.height==160 and low.fighters[0].action.tech==kit.mp[0],name+" lowered weapon or hand")
	var stand = command("",1)
	stand.anchor = true
	var crouch = stand.duplicate()
	crouch.down = true
	for defense in [stand,crouch]:
		var bear = near(R.ROOK,R.FLINT,203)
		play(bear,16,"cast",defense)
		check(bear.fighters[1].crushed and bear.fighters[0].landed_grab,"Bear Trap bypasses either guard")
		play(bear,30)
		check(not bear.fighters[1].crushed and bear.fighters[1].pose=="down","Bear Trap slams the rival down")
		var wave = near(R.RILL,R.FLINT,320)
		play(wave,43,"cast",defense)
		check((wave.fighters[1].hp<950)!=defense.down,"Rip Current needs low guard")
		var star = near(R.LUMA,R.FLINT,520)
		play(star,48,"cast",defense)
		check((star.fighters[1].hp<950)==defense.down,"Starfall needs standing guard")
		for button in ["lk","lp"]:
			var echo = near(R.HEX,R.FLINT,376)
			play(echo,28,button)
			play(echo,45,"cast",defense)
			var blocked = (button=="lk")==defense.down
			check((echo.fighters[1].hp>950)==blocked,"Ghost Input repeats the guard for "+button)
	var trap = near(R.BRIAR,R.FLINT,260)
	play(trap,33,"cast")
	check(trap.fighters[1].bound>0 and trap.fields[0].spent_all,"Thorn Seed immobilizes on clean contact")
	play(trap,27)
	check(trap.fighters[0].total==1 and trap.fields.is_empty(),"impact drawing cannot hit again")
	var spring = near(R.CORAL,R.FLINT,600)
	play(spring,29,"cast")
	var coral = spring.fighters[0]
	coral.y = -82
	coral.x = spring.fields[0].x
	coral.vy = 2
	play(spring,22)
	check(spring.fields.is_empty() and coral.y < -160,"Coral can spring off her own pool")
	var miss = near(R.LUMA,R.FLINT,512)
	play(miss,14,"cast")
	var locked = miss.fields[0].x
	var walk = command("",1)
	play(miss,21,"",walk)
	check(miss.fields[0].x==locked,"Starfall cannot home on the opponent")
	var mark = near(R.VEX,R.FLINT,310)
	var vex = mark.fighters[0]
	vex.hp = 700
	play(mark,54,"cast")
	check(mark.fighters[1].curse>0,"Blood Mark survives recovery")
	play(mark,35,"mk")
	check(vex.hp==734 and mark.fighters[1].curse==0,"Vex consumes a mark for a single heal")
	for side in [-1,1]:
		var blink = near(R.NYX,R.FLINT,338)
		for f in blink.fighters:
			f.x *= side
			f.dir *= side
		play(blink,21,"cast")
		check(blink.fighters[0].dir==-side and blink.fighters[1].hp<1000,"Back Stitch changes sides "+str(side))
	var wall = near(R.NYX,R.FLINT)
	wall.fighters[0].x = 547
	wall.fighters[1].x = 823
	play(wall,22,"cast")
	check(wall.fighters[0].dir==1 and wall.fighters[1].hp<1000,"Back Stitch cannot teleport beyond the corner")
	var pilot = near(R.MAKO,R.FLINT,328)
	play(pilot,28,"hk",stand)
	check(pilot.fighters[0].vy<0 and pilot.fighters[0].vx<0 and pilot.fighters[1].hp==1000,"dropkick rebounds off a block")
	var acrobat = near(R.KITE,R.FLINT,251)
	play(acrobat,25,"cast")
	play(acrobat,4,"mk")
	check(acrobat.fighters[0].action.get("air",false) and acrobat.fighters[0].action.move=="mk","Sky Vault chains into an air attack")
	var spark = near(R.VOLT,R.FLINT,375)
	play(spark,21,"cast")
	var dash = command()
	dash.dash = 1
	spark.step([dash,Duel.STILL])
	check(spark.fighters[0].pose=="dash","Volt converts Arc Fence into a dash")
	var fire = near(R.FLINT,R.ROOK,219)
	play(fire,35,"mp")
	check(fire.fighters[0].ember>0,"Stoke lights the glove")
	fire.fighters[1].x = 533
	play(fire,15,"cast")
	check(fire.fighters[0].ember==0 and fire.shots[0].absorbs==1,"White Heat spends charge once")
	var flight = near(R.ZEPH,R.FLINT,300)
	var up = command()
	up.jump = true
	flight.step([up,Duel.STILL])
	play(flight,7)
	play(flight,1,"cast")
	var zeph = flight.fighters[0]
	check(zeph.action.tech=="dive" and zeph.action.air and zeph.air_cast,"Downburst can begin during a jump")
	play(flight,21)
	check(flight.shots.is_empty() and zeph.vy>0 and flight.fighters[1].hp<1000,"air dive descends into a real strike")
	play(flight,48)
	check(not zeph.air_cast and zeph.pose=="ready","landing restores Downburst")

func command_menu():
	var path = test_profile+".commands"
	var g = new_session(path)
	var book = g.commands
	var original = g.pick.duplicate()
	for i in 3:
		tap(g,KEY_DOWN)
	check(g.mode==Game.COMMAND_LIST and not g.phase,"command list in the main mode menu")
	tap(g,KEY_ENTER)
	check(g.screen=="guide" and book.fighter==original[0] and book.shortcut(0)=="Q","open on selected fighter with keyboard labels")
	var seen = []
	for i in R.COUNT:
		seen.append(book.fighter)
		tap(g,KEY_DOWN)
	check(seen.size()==R.COUNT and R.REGENT in seen and R.HEX in seen and book.fighter==original[0],"browse the whole roster and wrap")
	tap(g,KEY_RIGHT)
	tap(g,KEY_ENTER)
	check(book.preview!=null and book.index==4,"watch from standing page")
	tap(g,KEY_LEFT)
	check(book.index==3 and book.shortcut(3)=="Space","step back to Surge")
	tap(g,KEY_ESCAPE)
	check(not book.preview and g.screen=="guide" and not book.standing,"return to page for last demo")
	tap(g,KEY_ESCAPE)
	check(g.screen=="select" and g.pick==original and g.playable_count()==12 and not g.phase,"browsing leaves selection and locks untouched")
	g.mode = 1
	tap(g,KEY_ENTER)
	tap(g,KEY_TAB)
	check(book.fighter==original[1] and book.shortcut(0)=="7" and book.shortcut(10)=="4 + 1","second pick shows P2 keypad")
	tap(g,KEY_TAB)
	check(g.phase==1 and g.screen=="select","return to second pick")
	g.start()
	for i in 76:
		g._physics_process(1.0/60)
	tap(g,KEY_KP_SUBTRACT)
	check(book.fighter==original[1] and book.keypad and book.shortcut(3)=="0","local second player can call up own commands")
	tap(g,KEY_KP_SUBTRACT)
	# Keyboard confirmed P1. Assign the simulated lone pad to P2 even on
	# test hosts with a different physical controller count.
	g.input.keyboard_two = true
	var input_buttons = [JOY_BUTTON_START,JOY_BUTTON_DPAD_DOWN,JOY_BUTTON_A]
	for b in input_buttons:
		g._input(button(b))
		g._input(button(b,false))
		g._physics_process(1.0/60)
	check(g.screen=="guide" and g.back_to=="pause" and g.cursor==1,"pause menu opens command list by controller")
	check(book.fighter==R.BRASS,"lone pad opens player two commands in a mixed match")
	check(book.shortcut(3)=="L1 + R1" and book.shortcut(10)=="Y + B" and book.shortcut(0)=="L2","RG477V command prompts")
	g.input.xbox = true
	check(book.shortcut(3)=="LB + RB" and book.shortcut(10)=="X + A","Xbox command prompts")
	var duel = g.battle
	var tick = duel.ticks
	var hp = duel.fighters[1].hp
	var meter = duel.fighters[0].meter
	var paused_time = g.clock
	for b in [JOY_BUTTON_A,JOY_BUTTON_DPAD_UP,JOY_BUTTON_DPAD_LEFT]:
		g._input(button(b))
		g._input(button(b,false))
		g._physics_process(1.0/60)
	check(book.preview!=null and book.index==book.ULTIMATE and book.fighter==R.MAKO,"controller can change demo and fighter")
	for frame in 170:
		g._physics_process(1.0/60)
	check(book.frame<40 and duel==g.battle and duel.ticks==tick and g.clock==paused_time and duel.fighters[1].hp==hp and duel.fighters[0].meter==meter,"looping demonstration keeps real fight frozen")
	g.back()
	g.back()
	check(g.screen=="pause" and g.cursor==1 and g.pick==original,"watching a move preserves the pause cursor")
	g.back()
	check(g.screen=="fight" and g.input.histories==[[],[]],"resume without leaking menu motions")
	tap(g,KEY_TAB)
	check(book.fighter==R.MAKO and book.shortcut(0)=="Q","P1 opens their own guide after the P2 preview")
	g.back()
	# Ensure the four special motion diagrams match the command interpreter.
	for face in [-1,1]:
		for slot in 4:
			var controls = Controls.new()
			for n in book.MOTIONS[slot]:
				var v = book.AIM[n]
				controls.histories[0].append({"d":Vector2i(signi(v.x)*face,signi(v.y)),"time":controls.tick})
				controls.next()
			controls.event(key(KEY_J if slot==2 else KEY_U))
			check(controls.read(0,face,100).button==book.ORDER[slot],"displayed input triggers "+book.ORDER[slot]+" facing "+str(face))
	for id in R.COUNT:
		book.open(id,false)
		for slot in book.ORDER.size():
			book.index = slot
			book.replay()
			var name = R.DATA[id].name+" "+book.attack_name(slot)
			if slot==book.ULTIMATE:
				check("500 HP (50%)" in str(book.note(slot)),name+" lists unscaled damage")
			check(book.note(slot)!="" and not book.attack_name(slot).is_empty(),name+" has instructions")
			for i in 144:
				book.advance()
			check(book.preview.fighters[1].hp<1000 and book.preview.fighters[0].hp==1000,name+" demonstrated against a live target")
	book.stop()
	g.free()
	DirAccess.remove_absolute(path)

func ultimates():
	var names = []
	var poses = []
	for id in R.COUNT:
		var spec = Duel.Ultimate.BOOK[id]
		var name = R.DATA[id].name+" "+spec[0]
		check(spec[0] not in names and spec[2] not in poses,name+" distinct name and finishing pose")
		names.append(spec[0])
		poses.append(spec[2])
		for side in 2:
			var duel = near(id,id,218)
			var f = duel.fighters[side]
			var o = duel.fighters[1-side]
			f.meter = 100
			var inputs = [Duel.STILL,Duel.STILL]
			inputs[side] = command("ultimate")
			duel.step(inputs)
			check(f.ultimate_used and not f.meter,name+" spends full bar immediately")
			play(duel,spec[3])
			check(duel.final_scene!=null and duel.final_scene.side==side,name+" confirms either side")
			if not duel.final_scene: continue
			var clock = duel.left
			play(duel,Duel.Ultimate.FINISH[id][0]-1)
			check(o.hp==1000-55*Duel.Ultimate.FINISH[id][3].size() and duel.left==clock and duel.final_scene!=null,name+" pays scheduled early beats")
			play(duel,1)
			check(Vector2(f.dir*o.vx,o.vy)==spec[9],name+" exit direction and lift")
			check(o.hp==500 and f.damage==500 and not f.landed_surge and o.fall,name+" exact damage independent of might")
			play(duel,Duel.Ultimate.END-Duel.Ultimate.IMPACT)
			check(not duel.final_scene and duel.left==clock and f.pose=="ready" and not f.meter and o.meter==25,name+" releases with frozen clock and no rebate")
			play(duel,80)
			f.meter = 100
			duel.step(inputs)
			check(f.pose=="ready" and f.meter==100 and o.hp==500,name+" one use per round")
		for low in [true,false]:
			var duel = near(id,R.FLINT)
			duel.fighters[0].meter = 100
			var defense = command("",1,low)
			defense.anchor = true
			play(duel,122,"ultimate",defense)
			var defended = spec[7]=="mid" or low==(spec[7]=="low")
			check(duel.fighters[1].hp==(1000 if defended else 500),name+" correct guard "+str(low))
		var miss = near(id,R.ROOK,692)
		miss.fighters[0].meter = 100
		play(miss,80,"ultimate")
		check(miss.fighters[1].hp==1000 and miss.fighters[0].ultimate_used and not miss.fighters[0].meter,name+" whiff costs")
		var interrupted = near(id,R.FLINT,130)
		interrupted.fighters[0].meter = 100
		play(interrupted,48,"ultimate",command("lp"))
		check(interrupted.fighters[0].hp<1000 and interrupted.fighters[1].hp==1000 and not interrupted.final_scene,name+" can be interrupted")
		var ko = near(id,R.NYX)
		ko.fighters[0].meter = 100
		ko.fighters[1].hp = 458
		play(ko,spec[3]+Duel.Ultimate.FINISH[id][0]+1,"ultimate")
		check(ko.winner==-1 and not ko.fighters[1].hp,name+" KO waits for final pose")
		play(ko,Duel.Ultimate.END-Duel.Ultimate.IMPACT)
		check(ko.winner==0 and ko.fighters[0].wins==1 and not ko.final_scene,name+" single resolved KO")
	var combo = near(R.MAKO,R.ROOK)
	combo.fighters[0].meter = 100
	var rival = combo.fighters[1]
	rival.hp = 783
	rival.pose = "hurt"
	rival.stun = 31
	rival.combo = 4
	play(combo,120,"ultimate")
	check(rival.hp==283,"takes half maximum health even after a long combo")
	var counter = near(R.VOLT,R.SUMI)
	counter.fighters[0].meter = 100
	play(counter,10,"ultimate")
	counter.step([Duel.STILL,command("rush")])
	play(counter,48)
	check(counter.fighters[1].hp==1000 and not counter.final_scene and counter.fighters[0].hp<1000,"Still Water can punish a predicted Ultimate")
	var late = near(R.ROOK,R.KITE)
	late.fighters[0].meter = 100
	late.left = Duel.Ultimate.BOOK[R.ROOK][3]+1
	play(late,late.left,"ultimate")
	check(late.final_scene and late.winner==-1,"last tick confirm precedes timeout")
	play(late,Duel.Ultimate.END)
	check(late.winner==0 and late.fighters[1].hp==500 and late.left==0,"timeout compares health after impact")
	var practice = near()
	practice.practice = true
	practice.fighters[0].meter = 100
	for attempt in 2:
		practice.fighters[0].x = -100
		practice.fighters[1].x = 100
		play(practice,121,"ultimate")
		check(practice.fighters[1].hp==500,"practice repeat "+str(attempt))
		play(practice,106)
		check(practice.fighters[1].hp==1000 and practice.fighters[0].meter==100,"practice restores HP and meter")
	var clash = near(R.VOLT,R.VOLT)
	for f in clash.fighters: f.meter = 100
	clash.step([command("ultimate"),command("ultimate")])
	play(clash,110)
	for f in clash.fighters:
		check(f.hp==1000 and f.ultimate_used and not f.meter,"simultaneous clash")
	var invalid = near()
	var hero = invalid.fighters[0]
	hero.meter = 99
	play(invalid,10,"ultimate")
	check(not hero.ultimate_used and hero.meter==99,"no partial bar")
	hero.meter = 100
	hero.vy = -17
	play(invalid,45,"ultimate")
	check(not hero.ultimate_used and hero.meter==100,"no air ultimate")
	var controls = Controls.new()
	controls.local = true
	controls.event(key(KEY_F))
	controls.event(key(KEY_KP_PERIOD))
	for i in 2:
		check(controls.read(i,1,100).button=="ultimate","keyboard shortcut "+str(i))
	for pair in [[key(KEY_I),key(KEY_K)],[button(JOY_BUTTON_Y),button(JOY_BUTTON_B)]]:
		controls = Controls.new()
		var roll = near()
		roll.fighters[0].meter = 100
		for e in pair:
			controls.event(e)
			roll.step([controls.read(0,1,100),Duel.STILL])
			controls.next()
		check(roll.fighters[0].action.get("move")=="ultimate","rolling medium chord")
	var game = new_session(test_profile+".ultimate")
	game.mode = 2
	game.pick = [R.ROOK,R.REGENT]
	game.start()
	game.battle.fighters[0].x = -100
	game.battle.fighters[1].x = 100
	tap(game,KEY_F)
	for i in 46: game._physics_process(1.0/60)
	var scene = game.battle.final_scene
	check(scene!=null,"keyboard triggers real ultimate")
	if scene:
		tap(game,KEY_ESCAPE)
		var age = scene.age
		tap(game,KEY_TAB)
		tap(game,KEY_I)
		check(game.commands.preview and game.commands.index==game.commands.ULTIMATE,"watch Ultimate directly")
		for i in 120: game._physics_process(1.0/60)
		check(scene.age==age and game.battle.fighters[1].hp==1000,"guide freezes mid-Ultimate")
		for i in 3: tap(game,KEY_ESCAPE)
		for i in 84: game._physics_process(1.0/60)
		check(game.screen=="fight" and game.battle.fighters[1].hp==500,"resume impact after guide")
	game.mode = 1
	game.start()
	game.battle.fighters[0].ultimate_used = true
	game.battle.fighters[0].meter = 100
	game.start(false)
	check(Duel.Ultimate.eligible(game.battle,game.battle.fighters[0]),"round resets availability with carried meter")
	game.free()
	DirAccess.remove_absolute(test_profile+".ultimate")

func held_guard():
	# Hold a real direction through startup. No anchoring the defender like
	# the Practice dummy. Include both facing directions for every fighter.
	for id in R.COUNT:
		for side in 2:
			for low in [false,true]:
				var attacker = R.RILL if low else R.ROOK
				var d = near(id,attacker,225) if side==0 else near(attacker,id,225)
				var f = d.fighters[side]
				var before = f.x
				var back = command("",side*2-1,low)
				var label = "%s guard side %d low %s"%[R.DATA[id].name,side,low]
				for tick in 24:
					var a = command("hp" if tick==0 else "")
					d.step([back,a] if side==0 else [a,back])
					if tick==7:
						check(f.blocking and f.brace==1 and f.x==before and not f.walk,label+" planted before impact")
					if f.pose=="guard": break
				check(f.pose=="guard" and f.hp==1000 and "block" in d.sounds and f.crouch==low,label+" confirmed")
				var wrong = near(id,attacker,225) if side==0 else near(attacker,id,225)
				var defense = command("",side*2-1,not low)
				for tick in 24:
					var a = command("hp" if tick==0 else "")
					wrong.step([defense,a] if side==0 else [a,defense])
				check(wrong.fighters[side].hp<1000,label+" wrong height loses")
	for low in [false,true]:
		var mid = near(R.FLINT,R.BRASS,210)
		play(mid,9,"mp",command("",1,low))
		check(mid.fighters[1].pose=="guard" and mid.fighters[1].hp==1000,"medium body blow covered at both heights")
		var grabbed = near(R.ROOK,R.FLINT,149)
		play(grabbed,18,"throw",command("",1,low))
		check(grabbed.fighters[1].hp<1000,"close throw beats held guard")
		var empty = near(R.RILL,R.FLINT,180)
		play(empty,18,"hp",command("",0,low))
		check(empty.fighters[1].hp<1000,"down or neutral cannot guard low")
		var shot = near(R.FLINT,R.MAKO,475)
		play(shot,60,"cast",command("",1,low))
		var o = shot.fighters[1]
		check(o.hp<1000 and o.hp>=980 and o.meter>0,"blocked projectile does chip damage")
	var far = near(R.FLINT,R.ROOK,555)
	play(far,4,"lp",command("",1))
	check(far.fighters[1].x>280 and far.fighters[1].walk==-1,"back walks away from a distant attack")
	var air = near(R.FLINT,R.MAKO,173)
	air.fighters[1].y = -63
	play(air,6,"lp",command("",1))
	check(air.fighters[1].hp<1000 and not air.fighters[1].blocking,"holding away in air cannot block")
	var busy = near(R.FLINT,R.ROOK,158)
	busy.step([command("lp"),command("hp",1)])
	play(busy,5,"",command("",1))
	check(busy.fighters[1].hp<1000,"holding back while attacking cannot block")
	for change in [0,1,2]:
		var mix = near(R.HEX,R.FLINT,172)
		var rival = mix.fighters[1]
		var blocked = 0
		for tick in 41:
			var b = command("",0 if blocked and change==2 else 1,not blocked or change==1)
			mix.step([command("hp" if tick==0 else ""),b])
			if "block" in mix.sounds: blocked += 1
		check(blocked==(2 if change==0 else 1) and (rival.hp==1000)==(change==0),"switch low to standing, stay low or release back "+str(change))
	for reverse in [true,false]:
		var cross = near(R.NYX,R.FLINT,206)
		var rival = cross.fighters[1]
		for tick in 24:
			var side = -1 if reverse and cross.fighters[0].x>rival.x else 1
			cross.step([command("cast" if tick==0 else ""),command("",side)])
		check(rival.dir==1 and (rival.pose=="guard")==reverse,"back changes after Nyx crosses sides")
	for device in ["keys","P2","dpad","stick"]:
		for low in [false,true]:
			var pad = Controls.new()
			var side = 1 if device=="P2" else 0
			pad.local = side==1
			if device=="stick":
				pad.event(stick(-0.8))
				if low:
					var down = stick(0.8)
					down.axis = JOY_AXIS_LEFT_Y
					pad.event(down)
			elif device=="dpad":
				pad.event(button(JOY_BUTTON_DPAD_LEFT))
				if low: pad.event(button(JOY_BUTTON_DPAD_DOWN))
			else:
				pad.event(key(KEY_RIGHT if side else KEY_A))
				if low: pad.event(key(KEY_DOWN if side else KEY_S))
			var attack = R.RILL if low else R.ROOK
			var fight = near(attack,R.MAKO,213) if side else near(R.MAKO,attack,213)
			for tick in 23:
				var a = command("hp" if not tick else "")
				var b = pad.read(side,fight.fighters[side].dir,0,fight.freeze>0)
				fight.step([a,b] if side else [b,a])
				pad.next()
			check(fight.fighters[side].pose=="guard" and fight.fighters[side].hp==1000,device+" held input guards without repeated press")

func arcade_combat():
	# Both directions, including left-facing roll and action prompts.
	for side in 2:
		for id in R.COUNT:
			var d = near(id,id,158)
			var f = d.fighters[side]
			var o = d.fighters[1-side]
			var book = Duel.Schools.BOOK[id]
			var pressed = false
			var inputs = [Duel.STILL,Duel.STILL]
			for t in 88:
				inputs[side] = Duel.STILL
				if not t: inputs[side] = command(book[0])
				if f.action.get("confirm",false) and not pressed:
					inputs[side] = command(book[1])
					pressed = true
				d.step(inputs)
			check(f.links==1 and f.longest>=2,"land "+book[2]+" facing "+str(side))
			d = near(id,id,178)
			f = d.fighters[side]
			o = d.fighters[1-side]
			f.meter = 100
			var spec = Duel.Ultimate.FINISH[id]
			var active = false
			for t in 116:
				inputs[side] = command("ultimate") if not t else Duel.STILL
				if d.final_scene:
					inputs[side] = command("",f.dir if spec[1]=="Forward" else (-f.dir if spec[1]=="Back" else 0),spec[1]=="Down")
					active = active or d.final_scene.branch
				d.step(inputs)
				if active and not d.final_scene: break
			check(active and not d.final_scene and o.hp==500 and f.damage==500,"optional finish "+spec[2]+" / "+str(side))
			check(absf(f.x)<=840 and absf(o.x)<=840,"finish stays in bounds")
			if id in [R.CORAL,R.BRIAR]:
				check(d.fields.size()==1 and d.fields[0].passive,"non-damaging terrain")
				play(d,95)
				check(o.hp==500,"terrain respects 500 HP")
			d = near(id,id,151)
			var held = false
			for t in 51:
				inputs[side] = command("throw") if not t else Duel.STILL
				d.step(inputs)
				held = held or d.grapple!=null
			check(held and not d.grapple and d.fighters[1-side].hp<1000,"paired throw releases "+str(id))
	var retreat = near(R.ROOK,R.FLINT,208)
	play(retreat,32,"cast",command("",1))
	check(retreat.fighters[1].hp==1000 and retreat.fighters[1].x>200,"keep retreating against Bear Trap")
	var clash = near(R.ROOK,R.NYX,149)
	clash.step([command("throw"),command("throw")])
	play(clash,23)
	check(clash.fighters[0].hp==1000 and clash.fighters[1].hp==1000 and not clash.grapple,"break a throw")
	var parry = near(R.FLINT,R.SUMI,150)
	play(parry,4,"lp")
	var tap_in = command("",-1)
	tap_in.tap = -1
	parry.step([Duel.STILL,tap_in])
	check(parry.fighters[1].stock and parry.fighters[0].stun>0 and parry.fighters[1].hp==1000,"ink parry")
	var counter = near(R.SUMI,R.FLINT,140)
	counter.fighters[0].meter = 100
	play(counter,7,"ultimate",command("mp"))
	play(counter,100)
	check(counter.fighters[1].hp==500 and counter.fighters[0].hp==1000,"Sumi catches a delayed fist")
	for x in [-1,1]:
		var roll = near(R.BRASS,R.NYX,500)
		var f = roll.fighters[0]
		f.pose = "down"
		f.stun = 21
		roll.step([command("lk",x),Duel.STILL])
		check(f.roll and f.stun==9 and signf(f.vx)==x,"quick recovery in chosen direction")
		play(roll,10)
		check(f.pose=="ready" and not f.roll,"roll releases")
	for guard in [false,true]:
		var d = near(R.MAKO,R.REGENT,470)
		d.boss = true
		d.fighters[1].hp = 500
		for t in 91:
			var a = command("",-1 if guard else 0)
			a.anchor = true
			d.step([a,Duel.STILL])
		check(d.fury and d.fighters[1].hp==500 and d.fighters[0].hp==(992 if guard else 936),"second phase crown guard "+str(guard))
	for id in R.COUNT:
		var run = Game.Cup.new()
		run.draw(id,1)
		var restored = Game.Cup.new()
		restored.restore(JSON.parse_string(JSON.stringify(run.checkpoint())),true,range(R.COUNT))
		check(restored.opponents[2]==Game.Rivals.STORY[id][0] and restored.venues==run.venues and restored.venues[5]==Stages.KEEP,"rival and stage persistence")

func arcade_menus():
	for classic in [true,false]:
		var pad = Controls.new()
		pad.classic = classic
		for index in 3:
			var event = button(JOY_BUTTON_RIGHT_STICK) if index==2 else stick(0.9)
			if index!=2: event.axis = [JOY_AXIS_TRIGGER_LEFT,JOY_AXIS_TRIGGER_RIGHT][index]
			pad.event(event)
			var wanted = "" if classic else ["cast","rise","rush"][index]
			check(pad.read(0,1,0).button==wanted,"pad shortcut "+str(index))
			check(pad.direction(0)==Vector2i.ZERO,"trigger never moves fighter")
			pad.clear()
			pad.event(key([KEY_Q,KEY_E,KEY_R][index]))
			check(pad.read(0,1,0).button==wanted,"key shortcut "+str(index))
			pad.clear()
		pad.event(key(KEY_SPACE))
		check(pad.read(0,1,100).button==("" if classic else "super"),"classic Surge restriction")
		pad.clear()
		pad.event(key(KEY_I))
		pad.event(key(KEY_K))
		check(pad.read(0,1,100).button=="ultimate","both layouts allow chords")
	var path = test_profile+".arcade"
	var g = new_session(path)
	tap(g,KEY_I)
	check(g.input.classic,"toggle classic on fighter select")
	g.mode = 2
	g.start()
	tap(g,KEY_ESCAPE)
	g.cursor = g.options().find("Training lab")
	tap(g,KEY_ENTER)
	check(g.screen=="lab","open lab from Practice")
	var tick = g.battle.ticks
	for n in 3:
		tap(g,KEY_DOWN)
		tap(g,KEY_ENTER)
	check(g.lab.boxes and g.lab.frames and g.lab.history and g.battle.ticks==tick,"lab toggles while frozen")
	g.lab.row = 5
	tap(g,KEY_ENTER)
	tap(g,KEY_U)
	check(g.lab.mode=="record" and g.battle.fighters[1].action.get("move")=="lp","record P2")
	tap(g,KEY_ESCAPE)
	g.cursor = g.options().find("Training lab")
	tap(g,KEY_ENTER)
	g.lab.row = 6
	tap(g,KEY_ENTER)
	g._physics_process(1.0/60)
	check(g.lab.mode=="play" and g.battle.fighters[1].action.get("move")=="lp","loop P2")
	g.lab.drill = 1
	g.lab.position_fighters(g)
	tap(g,KEY_K)
	for t in 74:
		if g.battle.fighters[0].action.get("confirm",false): tap(g,KEY_J)
		else: g._physics_process(1.0/60)
	check(g.lab.passed and g.lab.lead.ends_with("f") and g.lab.log,"combo drill and measured recovery")
	for stage in Stages.MAPS.size():
		g.sound.stage_music(stage,true)
		check(g.sound.music.stream.loop and g.sound.music.stream.get_length()>23,"stage loop "+str(stage))
	g.choose()
	g.mode = g.arcade.SURVIVAL
	tap(g,KEY_ENTER)
	g.battle.fighters[0].hp = 430
	timed_round(g,0)
	check(g.arcade.count==1 and g.battle.fighters[0].hp==565,"survival carries injury with small heal")
	timed_round(g,1)
	check(g.screen=="result" and g.arcade.scores[0]==1,"record survival")
	tap(g,KEY_ESCAPE)
	g.mode = g.arcade.SPEED
	tap(g,KEY_ENTER)
	for i in 5: timed_round(g,0)
	check(g.screen=="result" and g.arcade.scores[1]==5,"time counts only live match ticks")
	tap(g,KEY_ESCAPE)
	g.mode = g.arcade.MISSIONS
	tap(g,KEY_ENTER)
	timed_round(g,0)
	check(g.screen=="result" and not g.arcade.count,"win without challenge requirement ends run")
	tap(g,KEY_ENTER)
	g.battle.fighters[0].landed_grab = true
	timed_round(g,0)
	check(g.arcade.count==1 and g.battle.left==1800,"challenge advances on goal")
	g.free()
	g = new_session(path)
	check(g.input.classic and g.arcade.scores==[1,5,1],"persist control style and independent arcade records")
	g.free()
	DirAccess.remove_absolute(path)

func pad_tap(g,b):
	g._input(button(b))
	g._input(button(b,false))
	g._physics_process(1.0/60)

func school_pad(g):
	# Play all six with a stick-free pad and Classic chords, including
	# entering from the title and leaving with the south button.
	g.input.classic = true
	g.front.index = 8
	pad_tap(g,JOY_BUTTON_START)
	check(g.lesson.active and g.lesson.index==0,"Start replays completed school")
	for step in 6:
		var sent = false
		for tick in 184:
			if g.lesson.cleared: break
			if tick==0:
				if step in [1,2]:
					g._input(button(JOY_BUTTON_DPAD_LEFT))
					if step==2: g._input(button(JOY_BUTTON_DPAD_DOWN))
				else:
					if step==3: g._input(button(JOY_BUTTON_X))
					if step==5: g._input(button(JOY_BUTTON_Y))
					pad_tap(g,{0:JOY_BUTTON_X,3:JOY_BUTTON_A,4:JOY_BUTTON_Y,5:JOY_BUTTON_B}[step])
					continue
			elif step==4 and g.battle.fighters[0].action.get("confirm",false) and not sent:
				sent = true
				pad_tap(g,JOY_BUTTON_A)
				continue
			g._physics_process(1.0/60)
		check(g.lesson.cleared and g.lesson.index==step,"Classic pad lesson "+str(step))
		if not g.lesson.cleared: break
		for i in 15: g._physics_process(1.0/60)
		pad_tap(g,JOY_BUTTON_A)
	check(g.screen=="home" and not g.lesson.active,"pad completes all lessons")
	g.input.classic = false

func cabinet():
	var path = test_profile+".console"
	var g = load("res://main.tscn").instantiate()
	g.profile_path = path
	root.add_child(g)
	g.set_physics_process(false)
	check(g.screen=="home","console boots to game menu")
	tap(g,KEY_ESCAPE)
	check(g.screen=="exit" and not g.front.leaving,"exit defaults to stay")
	tap(g,KEY_ENTER)
	tap(g,KEY_UP)
	tap(g,KEY_ENTER)
	check(g.screen=="settings","wrap to options")
	tap(g,KEY_RIGHT)
	check(g.input.classic,"change control style before match")
	tap(g,KEY_LEFT)
	tap(g,KEY_ESCAPE)
	tap(g,KEY_UP)
	tap(g,KEY_ENTER)
	check(g.lesson.active and g.artist.flint==null,"guided practice uses standard fighter")
	for step in 6:
		var sent = false
		for t in 184:
			if g.lesson.cleared: break
			if step in [1,2]:
				if not t:
					g._input(key(KEY_A))
					if step==2: g._input(key(KEY_S))
			elif t==0:
				if step==3: g._input(key(KEY_U))
				tap(g,[KEY_U,KEY_A,KEY_S,KEY_J,KEY_I,KEY_F][step])
				continue
			elif step==4 and g.battle.fighters[0].action.get("confirm",false) and not sent:
				sent = true
				tap(g,KEY_J)
				continue
			g._physics_process(1.0/60)
		check(g.lesson.cleared and g.lesson.best==step+1,"finish lesson with live inputs "+str(step))
		if not g.lesson.cleared: break
		for i in 15: g._physics_process(1.0/60)
		tap(g,KEY_ENTER)
	check(g.screen=="home" and not g.lesson.active,"return from lessons")
	school_pad(g)
	g.front.index = 1
	tap(g,KEY_ENTER)
	check(g.screen=="select" and g.mode==0,"select CPU duel")
	tap(g,KEY_ESCAPE)
	check(g.screen=="home","return to main menu")
	g.mode = 2
	g.pick = [R.MAKO,R.FLINT]
	g.stage.select(Stages.FLEET)
	g.start()
	check(not g.studies and g.artist.flint==null and g.options()[3].begins_with("Effects"),"console omits desktop studies")
	check(g.sound.current==Stages.FLEET,"venue theme starts with round")
	g.mode = 0
	g.start()
	g.change_pad(4,false)
	check(g.screen=="pause" and g.paused_from=="intro","disconnect pauses countdown")
	g.back()
	g._notification(Node.NOTIFICATION_APPLICATION_PAUSED)
	check(g.screen=="pause" and not g.input.held[0],"suspend clears inputs")
	g._notification(Node.NOTIFICATION_APPLICATION_RESUMED)
	g.cup.draw(R.FLINT,1)
	g.cup.index = 3
	g.titles = 2
	g.trials.best = 5
	g.trials.won = [R.ZEPH]
	g.save_profile()
	g.save_profile()
	g.free()
	var file = FileAccess.open(path,FileAccess.WRITE)
	file.store_string("{")
	file.close()
	g = new_session(path)
	check(g.lesson.best==6 and g.titles==2 and g.cup.index==3 and g.trials.won==[R.ZEPH],"backup restores progress after a torn write")
	g.front.open(g)
	pad_tap(g,JOY_BUTTON_A)
	check(g.screen=="ladder" and g.active_run().index==3 and g.draft==null,"Continue by pad keeps the restored opponents")
	g.save_profile()
	g.free()
	file = FileAccess.open(path,FileAccess.WRITE)
	file.store_string('{"version":2}')
	file.close()
	g = new_session(path)
	g.save_profile()
	check(not g.saved and FileAccess.get_file_as_string(path)=='{"version":2}',"leave newer save intact")
	g.free()
	for suffix in ["",".bak"]: DirAccess.remove_absolute(path+suffix)
