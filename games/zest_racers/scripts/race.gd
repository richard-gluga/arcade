extends RefCounted
## Positions are unwrapped meters along the centerline plus signed lateral meters.
## All gameplay, including the AI and projectiles, runs at the same fixed step.
const Course = preload("res://scripts/course.gd")
const PAINT = [Color("ffd327"),Color("ff4860"),Color("00e2cc"),Color("9181ff"),Color("4cacff"),Color("ff8fc9"),
	Color("ff8324"),Color("a4ed2a"),Color("f0fcff"),Color("522296"),Color("0b496e"),Color("ff1481"),Color("b8997a"),Color("ffae00")]
const COLORS = ["Lemon","Cherry","Mint","Grape","Blueberry","Guava","Tangerine","Kiwi","Snowcap","Plum","Midnight","Dragonfruit","Champagne","Crown gold"]
const DRIVERS = ["Pip","Bunji","Dew","Bao","Miso","Skipper","Sunny","Kip"]
const KARTS = ["Comet","Dune Bug","Reef Jet","Petal Pop","Firefly","Moon Bug"]
const TRACKS = ["Clementine Cay","Melon Mesa","Berry Bay","Reef Express","Lava Loops","Toy Town","Star Circuit","Aurora Run","Honey Hollow","Neon Harbor","Citrus Bowl","Candy Court"]
const LEVELS = ["Breezy","Sport","Wild"]
const MODES = ["Single race","Island Cup","Time trial","Elimination","Battle","Daily dash","Sky Cup","Wild Cup"]
enum {SINGLE, CUP, TRIAL, CUT, BATTLE, DAILY, SKY, WILD}
const CUPS = {CUP:[0,1,2], SKY:[3,4,5,6], WILD:[7,8,9]}
const SIGNATURES = ["Quick dodge","Double hop","Tongue pull","Ground slam","Vanish","Ice trail","Sun blast","Rocket roll"]
const STYLES = ["Hunter","Guard","Stunt"]
const Arena = preload("res://scripts/arena.gd")
# Top speed, acceleration, steering rate, rough-ground speed.
const STATS = [[35.0,15.0,1.29,22.0],[33.9,18.0,1.20,29.0],[37.2,12.5,1.12,20.5],[34.2,16.2,1.51,21.0],[36.0,14.0,1.38,22.5],[34.7,17.0,1.34,27.0]]
const POWERS = ["Soda Rush","Pearl Guard","Sting Bee","Jam Jar","Bass Boom","Spring Pop","Slip Siphon","Ice Trio","Big Bite","Hot Trail",
	"Chicken Cannon","Pocket Tornado","Jelly Wheels","Magnet Mayhem","Clone Parade","Time Bubble","Rocket Rewind","Disco Disaster","Portal Punch","Fruit Frenzy"]
const HELP = ["Rocket ahead","Block a hit","Chase one rival","Drop sticky jam","Blast nearby karts","Jump and slam","Steal their speed","Fire a frozen fan","Grow and ram","Leave hot coals",
	"Launch a flock","Sweep the pack","Bounce over trouble","Draw in fruit","Fool attackers","Slow nearby rivals","Recover and boost","Make rivals dance","Make a boost gate","Roll a giant melon"]
enum {SODA, GUARD, BEE, JAM, BOOM, SPRING, SIPHON, ICE, BIG, TRAIL, CHICKEN, TWISTER, JELLY, MAGNET, CLONE, SLOW, REWIND, DISCO, PORTAL, FRUIT}
const LAPS := 3
const GRID := -19.0
const PRIZES = [10,7,5,3,2,1]
const SPARKS = [Color("23baff"), Color("ff821d"), Color("d153ff")]
const THRESHOLDS = [0.46,1.02,1.64]
var track
var cars := []
var cooldowns := []
var objects := []
var events := []
var time := 0.0
var countdown := 3.0
var position := 1
var difficulty := 1
var cpu_speed: float
var trial := false
var lap_times := []
var last_lap := 0.0
var notice := ""
var notice_time := 0.0
var rng := RandomNumberGenerator.new()
var order := []
var done := false
var mode := SINGLE
var humans := 1
var arena := false
var cut_at := 16.0
var survivors := 6
var overtime := false
var goal := 0
var duration := 75.0
var replay := PackedVector4Array()
var ghost := PackedVector4Array()
# Route flags parallel the replay samples, preserving older four-float ghosts.
var replay_routes := PackedByteArray()
var ghost_routes := PackedByteArray()
var sample_tick := 0
var rival := -1
var rules := {}
const FLIP_TIME := 0.57
const RECHARGE := 12.0
const TIMERS := ["item_flash","boost","wait","immune","spin","guard","jump","ice","big","trail","drop","bump","pulse","hit","pad","pull","window","near","toast","jump_lock","jammed","slow","disco","clone","jelly","magnet","invisible","dodge","taunt","extra","warp","double","warning","splash","gust","ramp_lock","rewind","gate_cd","magnet_t","rail_lock","blue_lock","drift_rest","touchdown"]
const PROJECTILES := [BEE,ICE,CHICKEN,TWISTER,FRUIT]
const ATTACKS := [CHICKEN,ICE,FRUIT,BEE,TWISTER,SIPHON,BOOM,DISCO,BIG,SLOW,TRAIL,JAM]

func _init(driver := 0, kart := 0, color := 0, course := 0, level := 1, solo := false, seed_value := 942, options := {}):
	rules = options
	mode = rules.get("mode",TRIAL if solo else SINGLE)
	arena = mode==BATTLE
	humans = rules.get("humans",1)
	rival = rules.get("rival",-1)
	goal = rules.get("goal",9)
	track = Arena.new(course) if arena else Course.new(course,options.get("reverse",false))
	rng.seed = seed_value
	trial = solo
	difficulty = level
	cpu_speed = [28.6,32.32,33.8][difficulty]+rules.get("pace_adjust",0.0)
	cooldowns.resize(track.gates.size()*(1 if arena else 3))
	cooldowns.fill(0.0)
	position = 1 if solo else 6
	var drivers := [driver]
	if humans==2:
		drivers.append(options.p2.driver)
	for n in 8:
		var d := (driver+n+1)%8
		if d not in drivers and drivers.size()<6:
			drivers.append(d)
	# Reserve both local choices, including intentional matches. Assign
	# each rival a distinct chassis and paint without consuming item RNG.
	var available := range(KARTS.size())
	var paints := range(6)
	available.erase(kart)
	paints.erase(color)
	if humans==2:
		available.erase(options.p2.kart)
		paints.erase(options.p2.paint)
	for i in position:
		var chassis := kart
		var livery := color
		if i==1 and humans==2:
			chassis = options.p2.kart
			livery = options.p2.paint
		elif i>=humans:
			chassis = (course+i)%KARTS.size()
			while chassis not in available:
				chassis = (chassis+1)%KARTS.size()
			available.erase(chassis)
			livery = (color+i)%6
			while livery not in paints:
				livery = (livery+1)%6
			paints.erase(livery)
		cars.append({"driver":drivers[i], "kart":chassis, "paint":livery,
			"s":GRID+i*3.8, "x":0.0 if solo else (-3.2 if i%2 else 3.2),
			"speed":0.0, "steer":0.0, "angle":0.0, "boost":0.0, "drift":0.0, "slide":0.0, "yaw":0.0,
			"held":-1, "wait":0.0, "immune":0.0, "spin":0.0, "guard":0.0, "jump":0.0,
			"ice":0.0, "big":0.0, "trail":0.0, "drop":0.0, "draft":0.0, "bump":0.0,
			"finish":0.0, "pulse":0.0, "hit":0.0, "pad":0.0, "pull":0.0, "target":-1})
		cars[i].merge({"distance":0.0,"roll":0.0,"medals":0,"tricks":0,"drifts":0,"scrapes":0,"turbo_count":0,"combo":0,"window":0.0,"peak":0,"air":1.16,"lift":3.1,"flip":0.0,"bad":false,
			"slam":false,"jump_lock":0.0,"prev_slide":false,"near":0.0,"flash":"","toast":0.0})
		var c = cars[i]
		# Seeded per entrant, independent of pick-up rolls.
		c.pace = sin(float(seed_value%497)+i*17.4+course*0.83)
		c.line = (seed_value+i*5+course)%7
		var gear = options.get("gear",{}) if not i else (options.p2 if humans==2 and i==1 else {})
		c.merge({"wheel":gear.get("wheel",0),"costume":gear.get("costume",0),"exhaust":gear.get("exhaust",0),
			"charge":RECHARGE,"style":drivers[i]%3,"out":0,"score":0,"hits":0,"cut_lap":0,"start":0.0,
			"evade":0.0,"warn_dir":0,"history":[],"trail_kind":TRAIL,"last_hit":-1,"branch":false,"prize_lap":-1,
			"return_y":0.0,"spin_duration":0.56,"pulse_kind":BOOM,"magnet_id":-1,"magnet_t":0.0,
			"item_status":"","last_item":-1})
		for key in TIMERS:
			if not c.has(key):
				c[key] = 0.0
		if arena:
			track.spawn(c,i)
			if i>=humans:
				# Let each driver launch before the first wave of projectiles.
				c.wait = [2.35,1.45,0.85][difficulty]+i*0.18
			if not rules.get("bag",[]).is_empty():
				c.held = draw_item(i)
		order.append(i)
	if trial:
		cars[0].s = 0.0
	elif not arena:
		order.reverse()
	else:
		position = 1

func ghost_branch() -> bool:
	if ghost_routes.is_empty():
		return false
	var index := clampi(roundi(time*20-1.0/6),0,ghost_routes.size()-1)
	return ghost_routes[index]!=0

func ghost_pose() -> Vector4:
	var t := maxf(time*20-1.0/6,0)
	var i := mini(ghost.size()-1,int(t))
	return ghost[i].lerp(ghost[mini(ghost.size()-1,i+1)],t-floorf(t))

func snapshot() -> Dictionary:
	return {"overtime":overtime,"course":track.id,"day":rules.get("day",""),"order":order,"cut_at":cut_at,"survivors":survivors,"sample_tick":sample_tick,
		"replay":replay,"replay_routes":replay_routes,"notice":notice,"notice_time":notice_time,"cars":cars,"cooldowns":cooldowns,"objects":objects,"time":time,"countdown":countdown,
		"lap_times":lap_times,"last_lap":last_lap,"position":position,"random_state":rng.state}

func restore(data):
	for i in cars.size():
		cars[i].merge(data.cars[i],true)
	overtime = data.get("overtime",false)
	order = data.get("order",order)
	cut_at = data.get("cut_at",cut_at)
	survivors = data.get("survivors",survivors)
	sample_tick = data.get("sample_tick",0)
	replay = data.get("replay",PackedVector4Array())
	replay_routes = data.get("replay_routes",PackedByteArray())
	replay_routes.resize(replay.size())
	notice = data.get("notice","")
	notice_time = data.get("notice_time",0.0)
	# A suspended older build can have different pickup positions and counts.
	if data.cooldowns.size()==cooldowns.size():
		cooldowns = data.cooldowns
	else:
		for car in cars:
			car.magnet_t = 0.0
			car.magnet_id = -1
	objects = data.objects
	for obj in objects:
		if not obj.has("branch"):
			obj.branch = false
	time = data.time
	countdown = data.countdown
	lap_times = data.lap_times
	last_lap = data.last_lap
	position = data.position
	rng.state = data.random_state

func tell(msg: String, seconds := 1.2):
	notice = msg
	notice_time = seconds

static func tier(charge: float) -> int:
	return 3 if charge>=THRESHOLDS[2] else (2 if charge>=THRESHOLDS[1] else (1 if charge>=THRESHOLDS[0] else 0))

func message(i: int, msg: String, duration := 0.9):
	cars[i].flash = msg
	cars[i].toast = duration
	if i==0:
		tell(msg,duration)

func chain(i: int, name: String, duration: float):
	var c = cars[i]
	c.combo = mini(9,c.combo+1) if c.window>0 else 1
	c.peak = maxi(c.combo,c.peak)
	c.window = 3.35
	c.turbo_count += 1
	# A short action refreshes the combo without perpetually stacking boost time.
	var extension := minf(0.4,0.055*(c.combo-1))*minf(1,duration/1.45)
	c.boost = minf(3.8,maxf(c.boost,duration)+0.16*minf(duration,c.boost)+extension)
	message(i,name,0.8)
	if i<humans:
		events.append("boost")

func jump(i: int, seconds: float, height: float, slam := false):
	var c = cars[i]
	c.return_y = altitude(c)
	c.jump = seconds
	c.air = seconds
	c.lift = height
	c.slam = slam
	c.bad = false
	c.flip = 0.0
	c.jump_lock = seconds+0.13

func flight(i: int, dt: float, edge: bool):
	var c = cars[i]
	if c.jump<=0:
		return
	if edge and c.flip==0 and c.jump>=FLIP_TIME and not c.bad:
		c.flip = 0.001
	if c.flip>0:
		c.flip = minf(1.0,c.flip+dt/FLIP_TIME)
	if c.jump<=dt:
		c.touchdown = 0.26
		if c.slam:
			pulse(i,SPRING)
		if c.flip>=1 and not c.bad and absf(c.angle)<0.48 and (arena or absf(c.x)<9.4):
			c.tricks += 1
			chain(i,"JELLY FLIP!" if track.id==2 and c.air==1.44 else "STUCK IT!",2.4 if track.id==2 and c.air==1.44 else 1.35)
			if i<humans:
				events.append("land")
		elif c.flip>0:
			c.speed *= 0.83
			message(i,"ROUGH LANDING")
		c.flip = 0.0

func gap(s: float, other: float) -> float:
	if arena:
		return other-s
	return wrapf(other-s,-track.length*0.5,track.length*0.5)

func inactive(c) -> bool:
	return c.finish>0 or c.out>0

func vector(a,b) -> Vector2:
	return Vector2(b.x-a.x,gap(a.s,b.s))

func hit(index: int, owner: int, kind: int):
	var c = cars[index]
	if inactive(c) or c.immune>0 or c.jump>0 or c.big>0 or c.invisible>0:
		return
	if c.guard>0 or c.clone>0:
		if c.clone>0:
			c.clone = 0
		else:
			c.guard = 0
		c.immune = 1.3
		if index<humans:
			events.append("guard")
			message(index,"BLOCKED!")
		return
	c.immune = 2.65 if arena else 2.25
	c.boost = 0.0
	c.drift = 0.0
	c.window = 0.0
	c.slide = 0.0
	c.hit = 0.46
	c.speed *= 0.72 if kind!=SIPHON else 0.78
	c.charge = minf(RECHARGE,c.charge+2)
	match kind:
		ICE:
			c.ice = 1.45
		SLOW:
			c.slow = 2.75
		DISCO:
			c.disco = 2.6
		TWISTER:
			c.spin = 0.76
			c.gust = 0.68
		JAM:
			c.jammed = 1.15
			c.spin = 0.44
		SIPHON:
			pass
		_:
			c.spin = 0.56
	if c.spin>0:
		c.spin_duration = c.spin
	if index<humans:
		events.append("hit")
		message(index,POWERS[kind].to_upper()+"!" if owner>=0 else "OUCH!",0.77)
	if owner>=0 and owner!=index:
		c.last_hit = owner
		var attacker = cars[owner]
		attacker.hits += 1
		attacker.score += 1
		if owner<humans:
			events.append("tag")
			message(owner,"GOT "+DRIVERS[c.driver].to_upper()+"!",0.82)

func pulse(index: int, kind: int):
	var c = cars[index]
	c.pulse_kind = kind
	c.pulse = 0.48
	for j in cars.size():
		if j!=index and c.branch==cars[j].branch and vector(c,cars[j]).length()< (23.0 if kind in [SLOW,DISCO] else 15.0):
			hit(j,index,kind)

func ahead(index: int, behind := false) -> int:
	var best := -1
	var dist := 140.0
	for i in cars.size():
		if i==index or cars[index].branch!=cars[i].branch or inactive(cars[i]) or cars[i].invisible>0:
			continue
		var delta := vector(cars[index],cars[i])
		var ds := delta.length() if arena else (-delta.y if behind else delta.y)
		if ds>0 and ds<dist:
			best = i
			dist = ds
	return best

func spawn_object(index: int, kind: int, x: float, speed: float, life: float, vx := 0.0, target := -1):
	var c = cars[index]
	var pos := Vector2(x,c.s)
	var dir := Vector2(0,1)
	if arena:
		dir = Vector2(sin(c.angle),cos(c.angle))
		if target>=0:
			dir = vector(c,cars[target]).normalized()
	pos += dir*(1.5 if speed>0 else -2.1)
	var vel := dir*speed+Vector2(dir.y,-dir.x)*vx
	objects.append({"branch":c.branch,"owner":index,"kind":kind,"x":pos.x,"s":pos.y,"speed":vel.y,
		"life":life,"vx":vel.x,"target":target,"age":0.0})

static func item_blocked(c) -> bool:
	return c.spin>0 and c.held!=REWIND

func activate(index: int, brake := false):
	var c = cars[index]
	var kind: int = c.held
	if kind<0:
		if index<humans and not trial and c.item_flash<=0:
			c.item_status = "NO ITEM"
			c.item_flash = 0.65
			c.last_item = -1
		return
	if item_blocked(c):
		return
	var rear: bool = brake and kind in PROJECTILES and not arena
	var direction := -1 if rear else 1
	var target := ahead(index,rear)
	if index<humans:
		c.last_item = kind
		c.item_flash = 0.85
		c.item_status = ("FIRED BACK" if rear else "FIRED") if kind in PROJECTILES else "USED"
		events.append("boost" if kind in [SODA,SPRING,TRAIL] else "use")
		message(index,"REAR SHOT!" if rear else POWERS[kind].to_upper()+"!")
	c.held = -1
	match kind:
		SODA:
			chain(index,"SODA RUSH!",2.45)
		GUARD:
			c.guard = 9.0
		BEE:
			spawn_object(index,BEE,c.x,61*direction,4.1,0,target)
		JAM:
			spawn_object(index,JAM,c.x,0,14)
		BOOM,SLOW,DISCO:
			pulse(index,kind)
			c.boost = 0.62
		SPRING:
			jump(index,1.16,3.1,true)
			chain(index,"SPRING POP!",1.36)
		SIPHON:
			if target!=-1:
				hit(target,index,SIPHON)
				c.pull = 0.59
				c.target = target
			c.boost = 1.68 if target!=-1 else 0.95
		ICE,CHICKEN:
			for j in range(-2 if kind==CHICKEN else -1,3 if kind==CHICKEN else 2):
				spawn_object(index,kind,c.x,(64-abs(j)*2)*direction,2.7,j*7.0)
		BIG:
			c.big = 5.0
		TRAIL:
			c.trail_kind = TRAIL
			c.trail = 2.2
			c.boost = 1.4
		TWISTER,FRUIT:
			spawn_object(index,kind,c.x,54*direction,4.0,0,target if kind==TWISTER else -1)
		JELLY:
			c.jelly = 4.3
			jump(index,0.85,2.8)
		MAGNET:
			c.magnet = 8.0
		CLONE:
			c.clone = 6.0
		REWIND:
			# On circuits undo the crash in place. Restoring a past pose can
			# erase a pass, move the kart off its route or replay a pickup.
			if arena and not c.history.is_empty():
				var prev: Vector4 = c.history[0]
				c.x = prev.x
				c.s = prev.y
				c.angle = prev.z
				c.speed = maxf(prev.w,31.0)
				c.jump = 0.0
			for key in ["spin","ice","jammed","hit","disco","slow","gust","splash","rail_lock"]:
				c[key] = 0.0
			c.rewind = 0.65
			c.immune = maxf(c.immune,2.5)
			c.boost = maxf(c.boost,2.35)
		PORTAL:
			c.warp = 0.55
			c.immune = maxf(c.immune,1.2)
			if arena:
				c.s = -c.s
				c.x = -c.x
			else:
				spawn_object(index,PORTAL,c.x,0,3.7)
				objects.back().s = c.s+7
				c.boost = maxf(c.boost,0.4)

func signature(i: int):
	var c = cars[i]
	if c.double>0 and c.jump>0:
		jump(i,1.08,3.9)
		c.double = 0
		message(i,"SECOND HOP!")
		return
	if c.charge<RECHARGE or c.spin>0:
		return
	var target := ahead(i)
	match c.driver:
		0:
			c.evade = signf(c.steer) if absf(c.steer)>0.12 else (-1 if c.x>0 else 1)
			c.dodge = 0.23
			c.immune = maxf(c.immune,0.47)
		1:
			jump(i,1.2,3.25)
			c.double = 1.18
		2:
			if target<0:
				message(i,"NO TARGET")
				return
			c.target = target
			c.pull = 1.15
			c.boost = 1.4
		3:
			jump(i,0.68,4.4,true)
			c.immune = maxf(c.immune,1.0)
		4:
			c.invisible = 4.0
		5:
			c.trail_kind = ICE
			c.trail = 2.4
		6:
			pulse(i,SLOW)
		7:
			c.immune = maxf(c.immune,1.45)
			c.boost = 1.45
			c.extra = 1.4
	c.charge = 0.0
	message(i,SIGNATURES[c.driver].to_upper()+"!")
	if i<humans:
		events.append("use")

func altitude(c) -> float:
	if c.jump>0:
		var t: float = c.jump/c.air
		return c.lift*sin(t*PI)+c.return_y*t
	if arena or c.branch:
		return 0
	# Wheels, camera, ghost and jump takeoff use the same ramp surface.
	# Keep the lip for one step beyond the trigger before easing a slow
	# kart back down, so crossing between physics steps never loses height.
	var s := fposmod(c.s,track.length)
	for ramp in track.ramps:
		var d: float = ramp.x-s
		if d< -2 or d>5:
			continue
		var side := 1.0-smoothstep(3.14,3.65,absf(c.x-ramp.y))
		return 0.72*side*(1.0-smoothstep(0.0,5.0,d))*smoothstep(-2.0,-0.7,d)
	return 0

func near_miss(i: int):
	var c = cars[i]
	if c.near<=0 and c.bump<=0 and c.speed>17 and c.spin<=0:
		c.near = 1.45
		chain(i,"CLOSE CALL!",0.56)
		if i<humans:
			events.append("evade")

func advance_objects(dt: float):
	for n in range(objects.size()-1,-1,-1):
		var obj = objects[n]
		obj.life -= dt
		obj.age = obj.get("age",0.0)+dt
		if obj.target>=0 and (cars[obj.target].invisible>0 or cars[obj.target].branch!=obj.branch or inactive(cars[obj.target])):
			obj.target = -1
		if obj.target>=0 and cars[obj.target].clone>0:
			obj.target = -1
			obj.vx += 18.0 if n%2 else -18.0
		if arena:
			track.projectile(obj,cars,dt)
		else:
			if obj.target>=0:
				obj.x = move_toward(obj.x,cars[obj.target].x,dt*(8 if obj.kind==TWISTER else 15))
			obj.s += dt*obj.speed*(track.cut.scale if obj.branch else 1.0)
			obj.x += obj.vx*dt
			if obj.branch:
				if track.cut.progress(obj.s)>=1.0:
					obj.branch = false
				elif absf(obj.x-track.cut.lane)>3.7:
					obj.vx *= -1
					obj.x = track.cut.lane+signf(obj.x-track.cut.lane)*3.7
			if absf(obj.x)>10.0:
				obj.vx *= -1
				obj.x = clampf(obj.x,-10.0,10.0)
		for i in cars.size():
			var c = cars[i]
			if c.branch!=obj.branch or inactive(c) or (i==obj.owner and obj.kind!=PORTAL):
				continue
			var d := vector(c,obj)
			var r := 3.38 if obj.kind in [TWISTER,FRUIT] else (2.57 if obj.kind==JAM else 1.83)
			if obj.kind==PORTAL:
				# Each kart can take the shared boost once, even if it stops
				# inside the hoop. Only driving can advance the race clock's splits.
				var used: int = obj.get("used",0)
				if d.length()<2.8 and c.gate_cd<=0 and not (used & (1<<i)):
					obj.used = used | (1<<i)
					c.gate_cd = 0.6
					c.warp = 0.45
					c.immune = maxf(c.immune,0.68)
					chain(i,"PORTAL BOOST!",2.1)
					if i<humans:
						events.append("warp")
				continue
			if i<humans:
				var local := d.rotated(c.angle) if arena else d
				var closing := Vector2(obj.vx,obj.speed).rotated(c.angle).y if arena else float(obj.speed)
				if closing>c.speed and local.y<0 and local.y> -35 and absf(local.x)<r+3:
					c.warning = 0.16
					c.warn_dir = signf(local.x)
			if c.jump>0 or absf(d.y)>r:
				continue
			if absf(d.x)<r:
				hit(i,obj.owner,obj.kind)
				if obj.kind not in [FRUIT,TWISTER]:
					obj.life = 0
					break
			elif absf(d.x)<r+1.1 and absf(d.y)<0.5:
				near_miss(i)
		if obj.life<=0:
			objects.remove_at(n)

func draw_item(_i: int) -> int:
	if rules.get("bag",[]).size():
		var bag = rules.bag
		return bag[rng.randi_range(0,bag.size()-1)]
	if arena:
		return ATTACKS[rng.randi_range(0,ATTACKS.size()-1)]
	return rng.randi_range(0,POWERS.size()-1)

func take_item(i: int):
	var c = cars[i]
	c.held = draw_item(i)
	if i<humans:
		# The item slot has its own feedback so a drift, lap or hit message
		# cannot hide a pickup on the same tick.
		c.item_flash = 1.15
		c.item_status = "PICKED UP"
		events.append("pickup")

func collect(i: int, old: float):
	var c = cars[i]
	if arena:
		track.pickup(self,i)
		return
	if c.branch:
		return
	var s := fposmod(c.s,track.length)
	if c.jump_lock<=0 and c.speed>8:
		for ramp in track.ramps:
			if fposmod(old,track.length)<ramp.x and s>=ramp.x and absf(c.x-ramp.y)<3.46:
				jump(i,1.24,3.6)
	if c.pad<=0.0:
		for pad in track.pads:
			if absf(s-pad.x)<2.6 and absf(c.x-pad.y)<2.63 and c.jump<=0:
				chain(i,"TURBO!",1.01)
				c.pad = 0.55
	var magnet: bool = c.magnet>0 and c.held<0
	if trial or (c.jump>0 and not magnet) or (c.held>=0 and (i>=humans or c.item_flash>0)):
		return
	for g in track.gates.size():
		var ahead_by := gap(c.s,track.gates[g])
		if magnet:
			if ahead_by< -1 or ahead_by>46:
				continue
		elif s<track.gates[g] or fposmod(old,track.length)>=track.gates[g]:
			continue
		var lane := clampi(roundi(c.x/5.4),-1,1)
		var id: int = 3*g+lane+1
		if magnet:
			for j in 3:
				if cooldowns[3*g+j]<=0:
					id = 3*g+j
					break
		elif absf(c.x-5.4*lane)>2.32:
			continue
		if cooldowns[id]>0:
			continue
		if c.held>=0:
			c.item_status = "SLOT FULL"
			c.item_flash = 0.9
			return
		if magnet:
			c.magnet_id = id
			c.magnet_t = 0.32
		cooldowns[id] = 1.55
		take_item(i)
		c.wait = rng.randf_range(0.66,2.38)
		break

func contacts():
	for i in cars.size():
		var a = cars[i]
		for j in range(i+1,cars.size()):
			var b = cars[j]
			if a.branch!=b.branch or a.jump>0 or b.jump>0 or inactive(a) or inactive(b) or a.invisible or b.invisible:
				continue
			var ds := gap(a.s,b.s)
			var width := 3.1 if a.big>0 or b.big>0 else 2.48
			var dx: float = a.x-b.x
			if absf(ds)<0.55 and absf(dx)>=width and absf(dx)<width+1.14:
				if a.speed>b.speed+1.0:
					near_miss(i)
				elif b.speed>a.speed+1.0:
					near_miss(j)
			if absf(ds)>width or absf(dx)>width:
				continue
			if a.big>0:
				hit(j,i,BIG)
			if b.big>0:
				hit(i,j,BIG)
			var direction := 1 if dx>=0 else -1
			var push := direction*minf(0.094,(width-absf(dx))*0.5)
			a.x = clampf(a.x+push,-track.RAIL,track.RAIL)
			b.x = clampf(b.x-push,-track.RAIL,track.RAIL)
			if a.bump<=0 and b.bump<=0:
				a.bump = 0.44
				b.bump = 0.44
				a.angle += 0.093*direction
				b.angle -= 0.093*direction
				if i<humans:
					events.append("bump")

func crossing(i: int, stamp: float):
	if arena or mode==CUT:
		return
	var c = cars[i]
	if c.finish or c.s<track.length*(c.cut_lap+1):
		return
	c.cut_lap = mini(LAPS,int(c.s/track.length))
	if c.cut_lap==LAPS:
		c.finish = stamp
	if i==0:
		lap_times.append(stamp-last_lap)
		last_lap = stamp
	if i<humans and not c.finish:
		events.append("lap")
		message(i,"FINAL LAP!" if c.cut_lap==2 else "LAP 2!")

func tick(dt: float, steer: float, gas: bool, brake: bool, slide: bool, use := false, skill := false, taunt := false, second := []):
	if done:
		return
	if countdown>0:
		for i in humans:
			var c = cars[i]
			var pressed: bool = gas if i==0 else (not second.is_empty() and second[1])
			c.start = c.start+dt if pressed else 0.0
		var before := ceili(countdown)
		countdown = maxf(0,countdown-dt)
		if ceili(countdown)<before:
			events.append("tick" if countdown else "go")
		if not countdown:
			for i in humans:
				if cars[i].start>0.13 and cars[i].start<1.01:
					chain(i,"PERFECT START!",1.25)
		return
	time += dt
	sample_tick += 1
	notice_time -= dt
	for n in cooldowns.size():
		cooldowns[n] = maxf(0,cooldowns[n]-dt)
	for i in cars.size():
		var c = cars[i]
		if inactive(c):
			continue
		var input := [steer,gas,brake,slide,use,skill,taunt] if not i else second
		var bot: bool = i>=humans
		if bot or input.is_empty():
			input = [0.0,false,false,false,false,false,false]
		if arena and sample_tick%12==1:
			c.history.append(Vector4(c.x,c.s,c.angle,c.speed))
			if c.history.size()>12:
				c.history.pop_front()
		flight(i,dt,(input[3] and not c.prev_slide) or (bot and c.jump<c.air-0.12 and (c.style==2 or (c.line+c.cut_lap)%3<=difficulty)))
		c.prev_slide = input[3]
		for key in TIMERS:
			c[key] = maxf(0,c[key]-dt)
		c.charge = minf(RECHARGE,c.charge+dt*rules.get("charge_rate",1.0))
		if c.jelly>0 and c.jump_lock<=0:
			jump(i,0.81,2.92)
		if bot:
			tactics(i)
		else:
			if input[4]:
				activate(i,input[2])
			if input[5]:
				signature(i)
			if input[6]:
				c.taunt = 1.25
				message(i,["CATCH ME!","BOING!","RIBBIT!","OH YEAH!","MEOW!","WHEEE!","SURPRISE!","ZOOM!"][c.driver])
		if c.trail>0 and c.drop<=0:
			c.drop = 0.19
			spawn_object(i,c.trail_kind,c.x,0,3.8)
		var old: float = c.s
		if arena:
			track.drive(self,i,dt,input)
		else:
			drive(i,dt,input[0],input[1],input[2],input[3])
			if i<humans and fposmod(old,track.length)<=track.cut.start-70 and fposmod(c.s,track.length)>track.cut.start-70:
				events.append("gate")
			track.cut.guide(c,old,self,i)
			if not c.branch:
				track.interact(self,i,old,dt)
		collect(i,old)
		c.roll = fposmod(c.roll+c.speed*dt/0.45,TAU)
		if bot or input[1]:
			c.distance += c.speed*dt
		if not arena and c.s>=track.length*(c.cut_lap+1):
			var excess: float = c.s-track.length*mini(LAPS,int(c.s/track.length))
			crossing(i,time-dt*clampf(excess/maxf(c.s-old,0.001),0,1))
	if trial and sample_tick%6==1 and replay.size()<36000:
		var p = cars[0]
		replay_routes.append(int(p.branch))
		replay.append(Vector4(p.s,p.x,p.angle+p.yaw*0.33,altitude(p)))
	contacts()
	advance_objects(dt)
	order.sort_custom(in_front)
	if arena:
		var lead: int = cars[order[0]].score
		if overtime or time>=duration or lead>=goal:
			done = lead>cars[order[1]].score
			if not done and not overtime:
				overtime = true
				events.append("lap")
				for j in humans:
					message(j,"SUDDEN DEATH!",1.6)
	elif mode==CUT:
		if time>=cut_at:
			var loser = cars[order[survivors-1]]
			loser.out = survivors
			survivors -= 1
			cut_at += 12
			events.append("hit")
			for j in humans:
				message(j,DRIVERS[loser.driver].to_upper()+" OUT!")
		done = survivors==1 or (cars[0].out and (humans==1 or cars[1].out))
	else:
		done = cars[0].finish>0 and (humans==1 or cars[1].finish>0)
	position = place(0)
	if done:
		events.append("finish")

func in_front(a: int, b: int) -> bool:
	if arena:
		return cars[a].score>cars[b].score
	if cars[a].out or cars[b].out:
		return cars[a].out<cars[b].out
	if cars[a].finish and cars[b].finish:
		return cars[a].finish<cars[b].finish
	return cars[a].s>cars[b].s

func place(i: int) -> int:
	if not arena:
		return order.find(i)+1
	var rank := 1
	for other in cars:
		if other.score>cars[i].score:
			rank += 1
	return rank

func nearby_opponent(i: int, radius: float) -> bool:
	var c = cars[i]
	for j in cars.size():
		var other = cars[j]
		if j==i or inactive(other) or other.invisible or other.branch!=c.branch:
			continue
		if vector(c,other).length_squared()<radius*radius:
			return true
	return false

func tactics(i: int):
	var c = cars[i]
	if item_blocked(c) or c.wait>0:
		return
	if c.held>=0:
		if not arena and c.style==1 and c.held in [BOOM,DISCO,SLOW] and not nearby_opponent(i,15 if c.held==BOOM else 23):
			c.wait = 0.36
			return
		activate(i)
	if c.charge>=RECHARGE and time>4+i*0.92 and (arena or nearby_opponent(i,38)):
		signature(i)
	elif c.double and c.jump<0.54:
		signature(i)
	c.wait = 0.42

func bot_line(i: int) -> float:
	var c = cars[i]
	if c.branch:
		return track.cut.lane+track.cut.prize_x(time+0.25)
	var approach: float = track.cut.start-fposmod(c.s,track.length)
	if approach>0 and approach<64 and (rival==i or (c.cut_lap*3+c.line)%7<2+difficulty):
		return track.cut.lane
	var bend: float = track.turn(c.s+13)
	var lane := sin(i*13+time*0.86)*4.2+clampf(bend*94,-2.6,2.6)
	if c.style==0 or rival==i:
		var target := ahead(i)
		if target>=0:
			var other = cars[target]
			var diff := gap(c.s,other.s)
			if diff>1 and diff<25:
				lane = other.x+(-1.3 if other.x>0 else 1.3)
	elif c.style==1:
		for obj in objects:
			if obj.branch!=c.branch:
				continue
			var d := vector(c,obj)
			if obj.owner!=i and absf(d.y)<19 and absf(d.x)<4:
				lane = -5.4 if obj.x>0 else 5.4
				break
	if c.style==2 or (i+c.cut_lap)%2==0:
		for pad in track.ramps+track.pads:
			var dist := gap(c.s,pad.x)
			if dist>=0 and dist<31:
				lane = pad.y
				break
	return track.safe_lane(c.s,lane,time)

func scrape(i: int, side: float):
	var c = cars[i]
	if not c.rail_lock:
		c.speed *= 0.8
		c.scrapes += 1
		if i<humans:
			events.append("bump")
	c.rail_lock = 0.42
	c.bad = true
	c.window = 0.0
	c.combo = 0
	c.boost = 0.0
	c.drift = 0.0
	c.slide = 0.0
	c.angle = -side*maxf(0.16,absf(c.angle)*0.63)

# Unwind the steering faster than the initial turn-in. Consume only the
# time needed to return to centre, then turn the other way at the usual rate.
func steer_toward(i: int, target: float, rate: float, dt: float) -> float:
	var c = cars[i]
	var current: float = c.steer
	if c.ice:
		return move_toward(current,target,dt*2.0)
	if i<humans:
		var release := 11.5
		if current*target<0:
			var neutral := absf(current)/release
			if dt<=neutral:
				return move_toward(current,0.0,release*dt)
			dt -= neutral
			current = 0.0
		elif absf(target)<absf(current):
			rate = release
	return move_toward(current,target,rate*dt)

func drive(i: int, dt: float, steer: float, gas: bool, brake: bool, slide: bool):
	var c = cars[i]
	var bend: float = track.cut.bend(c.s) if c.branch else track.turn(c.s)
	var stats = STATS[c.kart]
	var target: float = stats[0] if gas else 0
	if i>=humans:
		var lane := bot_line(i)
		steer = clampf(bend*c.speed/stats[2] + (lane-c.x)*0.15 - c.angle*2.6,-1,1)
		# Pace depends only on the entrant and event, never the gap or lap.
		target = minf(stats[0],cpu_speed+c.pace*1.35+0.52*(stats[0]-35))
		brake = false
		var charge: float = [1.25,1.73,1.95][c.style]
		slide = absf(bend)>[0.016,0.013,0.009][difficulty] and c.drift<charge
	elif brake:
		target = 0.0
	if c.spin>0:
		steer = 0.0
		slide = false
		target *= 0.6
	c.steer = steer_toward(i,steer,5.9,dt)
	if slide and not c.jump and not c.rail_lock and not c.drift_rest and c.speed>10 and not brake and (absf(c.steer)>0.24 or c.slide!=0):
		if c.slide==0.0:
			c.slide = signf(c.steer)
		var old_tier := tier(c.drift)
		c.drift += dt*(0.16+absf(c.steer)*0.42+minf(0.76,absf(bend)*36))
		if i<humans and tier(c.drift)>old_tier:
			events.append("spark"+str(old_tier+1))
	else:
		var level := tier(c.drift)
		if level>0 and not c.spin and not c.rail_lock:
			if level==1 and c.blue_lock>0:
				message(i,"HOLD FOR ORANGE",0.54)
			else:
				c.drifts += 1
				chain(i,["","BLUE DRIFT!","HOT DRIFT!","VIOLET DRIFT!"][level],[0.0,0.81,1.62,2.45][level])
				c.blue_lock = 2.65 if level==1 else 0.0
			c.drift_rest = 0.19
		c.drift = 0.0
		c.slide = 0.0
	c.yaw = move_toward(c.yaw,c.slide,dt*6.8)
	var drafting := false
	# Sitting on the grid or following a stopped kart gives no tow.
	if c.s>=0 and c.speed>17 and not c.spin:
		for other in cars:
			var distance: float = other.s-c.s
			if distance<=2.5 or distance>=15 or absf(other.x-c.x)>=2.05:
				continue
			if other.speed>17 and other.branch==c.branch and not inactive(other) and not other.invisible:
				drafting = true
				break
	c.draft = move_toward(c.draft,1.0 if drafting else 0.0,dt*(0.76 if drafting else 1.6))
	if c.draft>=1.0:
		chain(i,"SLIPSTREAM!",1.13)
		c.draft = 0.0
	if c.boost>0 and not brake:
		var limit := 46.0+minf(4,maxf(0,c.combo-1))
		if i>=humans:
			target = minf(limit,target+[6.0,9.8,11.45][difficulty]+minf(2,c.combo*0.25))
		else:
			target = limit
	if c.rail_lock:
		target = minf(target,stats[3])
	if absf(c.x)>8.97 and c.jump<=0 and c.big<=0:
		target = minf(target,stats[3])
	if c.slow or c.jammed or c.splash:
		target *= 0.51
	if c.pull>0 and c.driver==2 and c.target>=0 and c.branch==cars[c.target].branch:
		c.x = move_toward(c.x,cars[c.target].x,dt*7)
		target += 7
	var accel: float = 29.0 if c.boost>0 else stats[1]
	var decel := 34.0 if brake else (21.0 if absf(c.x)>8.97 else 11.5)
	c.speed = move_toward(c.speed,target,dt*(accel if c.speed<target else decel))
	# Integrate heading relative to the bend. Limited grip lets the rear swing
	# out, while countersteering can bring the kart back across the road.
	var grip := 3.45 if c.slide else 4.65
	if c.ice>0:
		grip = 2.35
	var rate: float = (c.steer*stats[2]+c.slide*0.19)*minf(1,c.speed/9.0)
	c.angle = clampf(c.angle+(rate-bend*c.speed-c.angle*grip)*dt,-0.65,0.65)
	c.x += sin(c.angle)*c.speed*dt
	if c.dodge:
		c.x += c.evade*dt*21
	if c.disco or c.gust:
		c.x += dt*(8 if c.disco else 16)*cos(13*time)
	if c.branch:
		var offset: float = c.x-track.cut.lane
		if absf(offset)>track.cut.LIMIT:
			c.x = track.cut.lane+signf(offset)*track.cut.LIMIT
			scrape(i,signf(offset))
		c.s += cos(c.angle)*c.speed*dt*track.cut.scale
		return
	if absf(c.x)>track.RAIL:
		c.x = signf(c.x)*track.RAIL
		scrape(i,signf(c.x))
	c.s += cos(c.angle)*c.speed*dt/clampf(1.0-c.x*bend,0.75,1.26)
