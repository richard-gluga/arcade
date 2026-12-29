extends "res://scripts/sector.gd"

var lesson := preload("res://scripts/first_flight.gd").new()
var op := preload("res://scripts/operations.gd").new()
var drive := preload("res://scripts/drive.gd").new()
const Gunnery = preload("res://scripts/gunnery.gd")
const CYLINDERS = [[PLANET,RADIUS],[GIANT,GAS_RADIUS],[MOON,1250.],[REFUGE,99.],[PORT,66.],[QUAY,75.],[SITES[2],13.],[SITES[3],20.]]
const ANCHOR = [Vector3(15,8,-521),Vector3(189,52,-685),Vector3(-269,-66,-910),
	SOS+Vector3(-290,90,-200),SOS+Vector3(352,-72,75)]
var steering := Vector2.ZERO
var bank := 0.
var energy := 100.
var boost := false
var winded := false
var shield := 60.
var hull := 100.
var invulnerable := 0.
var flash := 0.
var incoming := Vector3.ZERO
var gun_delay := 0.
var heat := 0.
var overheated := false
var missiles := 5
var missile_delay := 0.
var lock := 0.
var manual_target := 0.
var assist_bank := 0.
var sensitivity := 1.
var invert := false
var cockpit := false
var focus := false
var approach_speed := 0.
var muzzle_flash := 0.
var cells := {}
var fields := {}

func _init():
	build_field()
	for i in ANCHOR.size(): enemies.append(raider(i))
	comm("VESPER   /   Aim for the mint lead circle.")

func bodies() -> Array: return galaxy.bodies if outer() else CYLINDERS

func combat_rating() -> int:
	return roundi((hull+shield+1.8*pilot.firepower())/25.)

func build_field():
	cells.clear()
	fields.clear()
	rocks.clear()
	if outer():
		for pair in galaxy.stone_field: rock(pair[0],pair[1],galaxy.points[1])
		return
	var rng := RandomNumberGenerator.new()
	rng.seed = 477
	for t in [[-90,26,-141,25],[115,-39,-184,31],[-48,-23,-88,9],[88,26,-214,11],
			[-25,23,-215,6],[34,-27,-252,15],[313,-75,-501,53],[-152,37,-341,34]]:
		rock(Vector3(t[0],t[1],t[2]),t[3])
	for i in 180:
		var p := Vector3(rng.randf_range(-1350,1400),rng.randfn(-80,165),rng.randf_range(-1500,380))
		if absf(p.x)<105 or p.distance_to(PORT)<230 or p.distance_to(BELT)<160: continue
		rock(p,rng.randf_range(8,54))
	for center in [QUAY,SOS,VAULT]:
		for i in 45:
			var p: Vector3 = center+Vector3(rng.randf_range(-1150,1150),rng.randfn(0,190),rng.randf_range(-1010,1010))
			if absf(p.x-center.x)<205 or p.distance_to(center)<435: continue
			rock(p,rng.randf_range(19,72),center)

func raider(i: int) -> Dictionary:
	var p: Vector3 = ANCHOR[i]
	if i<3 and raids>0:
		p = SITES[4]+(p-SITES[4]).rotated(Vector3.UP,raids*1.7)
	return {"p":p,"v":Vector3(0,0,25),"hp":ENEMY_HP[i] if i<3 else 0.,
		"reload":3.+i*.8,"breakaway":0.,"salvo":0,"hit":0.}

func cell(p: Vector3) -> Vector3i: return Vector3i((p/240.).floor())

func rock(p: Vector3,r: float,center := Vector3.ZERO):
	var a := {"p":p,"r":r,"v":rocks.size()%8}
	rocks.append(a)
	if not fields.has(center): fields[center] = []
	fields[center].append(a)
	var lo := cell(p-Vector3.ONE*(r+24.))
	var hi := cell(p+Vector3.ONE*(r+24.))
	for x in range(lo.x,hi.x+1):
		for y in range(lo.y,hi.y+1):
			for z in range(lo.z,hi.z+1):
				var k := Vector3i(x,y,z)
				if not cells.has(k): cells[k] = []
				cells[k].append(a)

func blocked(p: Vector3) -> bool:
	if op.active(): return op.solid(p)
	for a in cells.get(cell(p),[]):
		if p.distance_squared_to(a.p)<a.r*a.r*.70: return true
	for a in bodies():
		if p.distance_squared_to(a[0])<a[1]*a[1]: return true
	for i in SEAMS.size():
		if seams[i]>0 and p.distance_squared_to(SEAMS[i])<324: return true
	return false

func clear_line(a: Vector3,b: Vector3) -> bool:
	if op.active():
		for i in 22:
			if op.solid(a.lerp(b,(i+1.)/23.)): return false
		return true
	for stone in rocks:
		if Gunnery.segment_hit(a,b,stone.p,stone.r*.85): return false
	for sphere in bodies():
		if Gunnery.segment_hit(a,b,sphere[0],sphere[1]): return false
	return true

func step(dt: float, stick: Vector2, strafe: Vector2, braking: bool, burn: bool, shoot: bool, missile: bool):
	if docked or lesson.cinematic() or op.stage()=="stake": return
	time += dt
	galaxy.fold=maxf(0.,galaxy.fold-dt)
	manual_target -= dt
	remaining -= dt
	muzzle_flash -= dt
	flash = maxf(0.,flash-dt)
	hit = maxf(0.,hit-dt)
	invulnerable -= dt
	for fx in effects: fx.life -= dt
	while effects.size() and effects[0].life<=0: effects.pop_front()
	if invulnerable < -3.: shield = minf(shield+dt*(20. if galaxy.relic(2) else 10.),pilot.shields())
	if stick.length()>.13 or strafe.length()>.13 or braking or burn or focus: auto = false
	if braking or burn or (focus and not galaxy.d.seeking) or shoot or missile: cruise = false
	var old_pos := pos
	# The launcher is idle during the buoy survey and wreck salvage.
	if work>=0 and not outer(): shoot = shoot or missile
	if lesson.phase:
		# Flight school holds a safe position while reading, aiming or scanning.
		# A boost is manual. The normal flight computer handles plotted routes.
		var inbound := lesson.phase==lesson.BUOY and interaction()!=2 and work<0
		var on_course := -basis.z.dot((site()-pos).normalized())>.94
		var thrust := inbound and burn and on_course
		var hold := not auto and not thrust
		if lesson.phase==lesson.INTERCEPT: lesson.orbit(self)
		if (focus or (work==2 and shoot)) and stick.length()<.12:
			align_to(lesson.aim(self).normalized(),dt*1.95)
		move(dt,stick,Vector2.ZERO,hold,thrust)
		if hold and work<0: vel = Vector3.ZERO
	else:
		drive.prepare(self,dt,stick,braking,burn)
		move(dt,stick,strafe,braking,burn)
	if not lesson.phase and not op.active() and not outer():
		update_sector(dt)
		op.transit(self)
	else:
		air_time -= dt
	if safe_time>0 and not op.active() and not outer():
		safe_time -= dt
		if safe_time<=0:
			raids += 1
			for i in 3: enemies[i] = raider(i)
			comm("VESPER   /   New contacts on Patrol Lane.")
			dirty = true
	weapons(dt,shoot,missile)
	was_firing = shoot
	missile_held = missile
	for i in enemies.size():
		if lesson.phase or enemies[i].hp<=0: continue
		if op.active(): op.fly_enemy(self,i,dt)
		elif outer(): galaxy.combat(self,i,dt)
		else: fly_enemy(i,dt)
	Gunnery.travel(self,dt)
	if lesson.phase: lesson.tick(self,dt)
	if hull<=0 and op.active(): op.finish(self,false,"Ship disabled")
	elif op.active(): op.tick(self,old_pos,dt)
	elif outer() and hull>0: galaxy.tick(self,old_pos,dt)
	if hull<=0:
		dock(true)
		op.record.report=[]
	if pos.length()>98000.:
		pos = pos.limit_length(97999.)
		plot(5 if not outer() and pos.distance_to(QUAY)<pos.distance_to(PORT) else 0)
		say("BEYOND BEACONS   /   RETURNING")

func move(dt: float, stick: Vector2, strafe: Vector2, braking: bool, burn: bool):
	assist_bank = 0.
	if galaxy.d.event.kind=="tune": return
	if galaxy.d.seeking and focus and stick.length()<.12:
		align_to((galaxy.secret-pos).normalized(),dt*1.78)
	elif auto: approach(dt)
	elif not lesson.phase and focus and target>=0 and stick.length()<.12:
		# Turn just far enough to put the opponent on the glass. The pilot leads.
		var dir: Vector3 = (enemies[target].p-pos).normalized()
		align_to(dir,clampf((-basis.z).angle_to(dir)-.19,0.,dt*1.95))
	if drive.reversal>0: stick = Vector2.ZERO
	if energy>24: winded = false
	boost = burn and not braking and not winded and work<0 and drive.snare<=0
	var drain := (16.8 if 4 in pilot.fitted else 27.)*(1.-.07*galaxy.level(4))*(.6 if galaxy.relic(6) else 1.)
	drain*=1.-.02*galaxy.power[5]
	var recovery:=14.
	if galaxy.deep() and not op.active():
		match galaxy.zone():
			0:
				if boost: heat=maxf(0.,heat-dt*55.)
			1:
				if braking: shield=minf(pilot.shields(),shield+dt*12.)
			4:
				if boost: drive.cooldown=maxf(0.,drive.cooldown-dt)
			5: recovery*=2.
	energy = clampf(energy+dt*(-drain if boost else recovery),0.,100.)
	if energy<=0: winded = true
	var rate := (2.57 if braking else 1.95)*sensitivity*pilot.rate()
	var steer := stick*(.38+.62*stick.length_squared())
	steer.y *= -1 if invert else 1
	steering = steering.lerp(steer,1.-exp(-dt*21.))
	if work>=0: rate *= .36
	if vel.length()>250: rate *= .22
	basis = (basis*Basis(Vector3.UP,-steering.x*dt*rate)*Basis(Vector3.RIGHT,-steering.y*dt*rate)).orthonormalized()
	bank = lerpf(bank,-steering.x*.79-strafe.x*.32+assist_bank,1.-exp(-dt*6.))
	var speed := 0. if braking else (178. if boost else 62.)
	if boost and 4 in pilot.fitted: speed *= 1.25
	speed *= [1.,1.,1.24,.89,1.11,.88,1.32,1.07][pilot.ship]
	if drive.burning(self) and not braking: speed = 247.
	if drive.snare>0: speed*=.45
	if auto: speed = approach_speed
	var cruising := (auto and approach_speed>170.) or cruise
	spool = clampf(spool+dt*(.68 if cruising else -2.),0,1)
	if cruise: speed = 2300.
	if speed>250:
		speed = minf(speed,168.+2132.*smoothstep(.25,1.,spool))
		for a in bodies():
			speed = minf(speed,maxf(162.,(pos.distance_to(a[0])-a[1])*.95))
		if not cells.get(cell(pos),[]).is_empty(): speed = minf(speed,212.)
	if galaxy.d.seeking:
		var distance:=pos.distance_to(galaxy.secret)
		if distance<500: cruise=false
		speed=minf(speed,maxf(0.,(distance-135.)*1.35))
	var desired := basis*Vector3(strafe.x*53.,-strafe.y*53.,-speed)
	var response := 8. if braking or vel.length()>250 else 4.6
	if drive.drift>0: response=.18
	if drive.power>0 and pilot.ship==0:
		desired=drive.impulse
		response=18.
	vel = vel.lerp(desired,1.-exp(-dt*response))
	if work>=0: vel = Vector3.ZERO
	var last := pos
	pos += vel*dt
	if op.active():
		op.collide(self,last)
		return
	if not outer() and known_sites()==8 and gate<3 and last.z>GATES[gate].z and pos.z<=GATES[gate].z and not auto:
		var cross_at := last.lerp(pos,(last.z-GATES[gate].z)/(last.z-pos.z))
		if cross_at.distance_to(GATES[gate])<31.: pass_gate()
	for a in bodies(): collide(a[0],a[1])
	for a in cells.get(cell(pos),[]):
		drive.graze(self,a)
		collide(a.p,a.r*.89)
	for i in SEAMS.size():
		if seams[i]>0: collide(ore_at(i),19.)

func collide(center: Vector3, radius: float):
	var d := pos-center
	if d.length_squared() > (radius+5.)*(radius+5.): return
	var normal := d.normalized() if d.length()>.01 else basis.z
	pos = center+normal*(radius+5.)
	var speed := -vel.dot(normal)
	if speed>0:
		vel += normal*speed*1.45
		if speed>24.:
			damage(minf(speed*.28,54.),center)
			cruise = false

func damage(amount: float, source := Vector3.ZERO):
	if invulnerable>0: return
	op.damaged(amount)
	incoming = source-pos
	invulnerable = .25
	flash = .35
	cue.emit("impact")
	hull -= maxf(0,amount-shield)
	shield = maxf(0,shield-amount)

func fly_enemy(i: int, dt: float):
	var e: Dictionary = enemies[i]
	e.hit -= dt
	var home: Vector3 = SOS if i>=3 else SITES[4]
	var victim := pos
	var velocity := vel
	var hunting: bool = i>=3 and pilot.convoy=="active" and e.hit<-.45 and (i==3 or pos.distance_to(SOS)>530.)
	if hunting:
		victim = lantern
		velocity = Vector3.ZERO
	var d: Vector3 = victim-e.p
	var distance := d.length()
	var n := d.normalized()
	var across := n.cross(Vector3.UP).normalized()*(1 if i%2 else -1)
	var out_of_zone: bool = e.p.distance_to(home)>1100 or victim.distance_to(home)>1550
	if out_of_zone and e.p.distance_to(home)<550: return
	e.breakaway -= dt
	if distance<100. and e.breakaway<=0.: e.breakaway = 3.2
	var weave := across*sin(time*.86+i*2.)*.44+Vector3.UP*cos(time+i*1.7)*.24
	var course := n+weave
	if i%3==1 and distance<390: course = n*.49+across*.78+weave
	if i==2 and distance<374: course = n*((distance-298.)/85.)+across*.68+weave
	if e.breakaway>0: course = -n*.8+across*.78+Vector3.UP*.24
	elif distance>800.: course = across*.6+n*.25
	if e.hit>-.3: course += across*.75
	if out_of_zone: course = home-e.p
	for a in cells.get(cell(e.p),[]):
		var offset: Vector3 = e.p-a.p
		if offset.length()<a.r+40: course = course.normalized()+offset.normalized()*1.65
	for a in [PORT,QUAY]:
		if e.p.distance_to(a)<120: course = e.p-a
	var pace := 92. if e.breakaway>0 else (68. if i%3==1 else 51.)
	e.v = e.v.lerp(course.normalized()*pace,1.-exp(-dt*1.7))
	e.p += e.v*dt
	e.reload -= dt
	if distance<490 and e.reload<=0 and e.breakaway<=0 and (e.v.normalized().dot(n)>.28 or i==2):
		e.reload = .3
		if not clear_line(e.p,victim): return
		var aim := Gunnery.lead(d,velocity*.75,247.)+across*sin(time*5.)*5.
		if not hunting and e.salvo==2:
			galaxy.Contacts.guard_shot(self,galaxy.Contacts.HOME[i],e.p,aim,247.,10.)
		else:
			shots.append({"p":e.p,"v":aim.normalized()*247.,"life":2.6,"id":-3 if hunting else -1})
		e.salvo = (e.salvo+1)%3
		e.reload = (3.8 if hunting else 3.15) if e.salvo==0 else .36
		cue.emit("enemy")

func wound(i: int, amount: float):
	var e: Dictionary = enemies[i]
	if e.hp<=0: return
	if op.stage()=="relays" and (absf(pos.y-op.ARENA.y)>40 or pos.z-op.ARENA.z>161 or absf(pos.x-op.ARENA.x)>505):
		say("SHIELDED   /   Fly inside the trench")
		return
	if e.get("role","")=="shadow": return
	if e.get("role","")=="warden" and galaxy.sentries(self)>0:
		amount*=.25
	if e.get("role","")=="ace" and op.m.ace==3:
		# Ashfall routes damage into armoured escort screens.
		for escort in enemies:
			if escort.hp>0 and escort.get("role")=="guard":
				amount*=.62
				break
	e.hp -= amount
	e.hit = .12
	burst(e.p,e.hp<=0)
	hit = .13
	if e.hp<=0:
		pilot.kills += 1
		if e.get("role","")=="sentry" and galaxy.sentries(self)==0:
			galaxy.disrupt(self)
		if galaxy.relic(1):
			heat=maxf(0.,heat-40.)
			energy=minf(100.,energy+25.)
		if galaxy.relic(3): hull=minf(pilot.armor(),hull+6.)
		if galaxy.ascended==48: missiles=mini(pilot.magazine(),missiles+1)
		if op.active(): op.kill(self,e)
		elif outer(): say(e.tag+"   /   DOWN")
		else: payout(REWARDS[i],1,CALLSIGNS[i])
		cue.emit("blast")
		if i==target:
			target = -1
			lock = 0.
		if not lesson.phase and not op.active() and not outer() and i<3 and enemies[0].hp<=0 and enemies[1].hp<=0 and enemies[2].hp<=0:
			safe_time = 270.
			pilot.rep += 1
			op.record.trail = true
			comm("VESPER   /   Lane secure. Follow the scouts?")

func cycle():
	var old := target
	target = -1
	for j in enemies.size():
		var i := (old+j+1)%enemies.size()
		if enemies[i].hp>0 and pos.distance_to(enemies[i].p)<1800:
			target = i
			break
	lock = 0.

func solution(i: int) -> Vector3:
	return Gunnery.lead(enemies[i].p-pos,enemies[i].v,Port.SPEED[pilot.weapon])

func weapons(dt: float, fire: bool, launch_key: bool):
	gun_delay -= dt
	missile_delay -= dt
	if overheated or not fire: heat = maxf(0.,heat-dt*(48. if overheated else 61.))
	if heat<=0: overheated = false
	if work>=0:
		if outer(): galaxy.aim_event(self,dt,fire)
		else: operate(dt,fire)
		return
	if not op.active() and not galaxy.busy() and not galaxy.d.seeking and extract(dt,fire): return
	var forward := -basis.z
	var best := .989
	var picked := -1
	for i in enemies.size():
		var d: Vector3 = enemies[i].p-pos
		if enemies[i].hp<=0 or d.length()>pilot.gun_range(): continue
		var dot := d.normalized().dot(forward)
		if dot>best:
			best = dot
			picked = i
	if picked>=0 and picked!=target and manual_target<=0 and not focus:
		target = picked
		lock = 0.
	if target<0 or enemies[target].hp<=0 or pos.distance_to(enemies[target].p)>1800: cycle()
	var tracking := false
	if target>=0:
		var d: Vector3 = enemies[target].p-pos
		tracking = d.length()<790 and d.normalized().dot(forward)>.988
	lock = clampf(lock+dt*(1.25 if tracking else -2.9),0,1)
	if launch_key and not missile_held and missiles>0 and lock>=1 and missile_delay<=0 and tracking:
		missiles -= 1
		lock = 0
		missile_delay = 1.3
		shots.append({"p":pos-basis.y,"v":forward*214.,"life":3.7,"id":target})
		cue.emit("missile")
	if fire and gun_delay<=0 and not overheated:
		heat = minf(100.,heat+Port.HEAT[pilot.weapon]*(1.-.06*galaxy.level(3))*(1.32 if pilot.mod==5 else 1.)*(.68 if 6 in pilot.fitted else 1.))
		if heat>=100.:
			overheated = true
			cue.emit("impact")
		gun_delay = Port.DELAY[pilot.weapon]*(.56 if drive.overdrive(self) else 1.)
		Gunnery.launch(self)

func interact():
	if outer():
		if galaxy.busy() or galaxy.d.seeking: return
		var site_id:=interaction()
		if site_id>=0: galaxy.start(self,site_id)
		else: auto=not auto
		return
	if work>=0:
		work = -1
		trace = 0.
		say("RELEASED")
		return
	var id := interaction()
	match id:
		7: take_pod()
		0,5: dock(false,1 if id==5 else 0)
		2,3:
			if id==2 and pilot.charted: say("SURVEY ON FILE")
			elif id==3 and pilot.stripped: say("WRECK EMPTY")
			elif id==2 or clamps<2: begin_work(id)
		_: auto = not auto

func service():
	drive.reset(true)
	shield = pilot.shields()
	hull = pilot.armor()
	missiles = pilot.magazine()
	energy = 100.
	heat = 0.
	overheated = false
	winded = false

func dock(rescue: bool, where := 0):
	if outer():
		galaxy.d.seeking=false
		galaxy.clean(self)
	docked = true
	auto = false
	cruise = false
	spool = 0.
	work = -1
	drill = -1
	pressure = 0.
	focus = false
	if rescue:
		pilot.port = 1 if not outer() and pos.distance_to(QUAY)<pos.distance_to(PORT) else 0
		var had_pod := pilot.evac=="aboard"
		var lost := pilot.used()-int(had_pod)*2
		var fee := pilot.rescue()
		receipt = "Tow   -%d CR   /   Lost %d cargo"%[fee,lost]
		if had_pod: receipt = "Tow   -%d CR   /   Pod returned to Choir"%fee
	else:
		var delivered := pilot.evac=="aboard" and not outer()
		var crates:=pilot.freight
		var sale := pilot.visit(where)
		var contract:="" if not outer() or crates<=pilot.freight else galaxy.duty(self,7,crates)
		receipt = ("Sales   +%d CR    /    "%sale if sale else "")+"Serviced"
		if contract!="": receipt=contract
		if delivered: receipt = "Crew home   /   +3 REP   /   Total +%d CR"%sale
	service()
	shots.clear()
	effects.clear()
	cue.emit("reward")
	dirty = true

func launch():
	docked = false
	service()
	pos = (PORT if pilot.port==0 else QUAY)+Vector3(-114,-18,-175)
	waypoint = (4 if safe_time<=0 else 1) if pilot.port==0 else 6
	if outer():
		pos = galaxy.PORT+Vector3(-120,-18,-182)
		waypoint=1
	basis = Basis.looking_at(site()-pos,Vector3.UP)
	vel = -basis.z*40
	steering = Vector2.ZERO
	bank = 0
	boost = false
	flash = 0
	hit = 0
	invulnerable = 2.
	missile_delay = 0
	gun_delay = 0
	cycle()
	say("DEPARTING   /   "+(galaxy.dock_name() if outer() else Port.PORT_NAMES[pilot.port]).to_upper())

func align_to(dir: Vector3,max_turn: float):
	if dir.is_zero_approx() or max_turn<=0: return
	assist_bank = clampf(-basis.x.dot(dir)*1.5,-.7,.7)
	var axis := -basis.z.cross(dir)
	if axis.length_squared()<.000001: axis = basis.y
	basis = basis.rotated(axis.normalized(),minf((-basis.z).angle_to(dir),max_turn)).orthonormalized()

func plot(i: int):
	if galaxy.busy(): return
	galaxy.d.seeking=false
	op.plot()
	if i<0 or i>=known_sites(): return
	work = -1
	drill = -1
	pressure = 0.
	waypoint = i
	auto = true
	cruise = false

func approach(dt: float):
	var aim := site()
	var lineup:=galaxy.start_line(waypoint) if outer() else (waypoint==7 and gate<3)
	if lineup: aim += Vector3.BACK*113.
	var d := aim-pos
	var stop: float = [130.,131.,108.,100.,105.,148.,174.,0.][waypoint]
	if outer(): stop=galaxy.stop(waypoint)
	elif waypoint==7 and gate==3: stop = 186.
	var distance := d.length()
	approach_speed = clampf((distance-stop)*1.7,0,168)
	if distance>1650: approach_speed = clampf((distance-1500.)*.87,168.,2300.)
	if lineup and distance<4.:
		approach_speed = 0.
		align_to((site()-pos).normalized(),dt*1.74)
		return
	var n := d.normalized()
	var ahead := minf(distance-stop,clampf(vel.length()*.5,220.,1400.))
	# Slide around a planet before resuming the direct route on its near side.
	for body in bodies():
		var radial: Vector3 = pos-body[0]
		var altitude: float = radial.length()-body[1]
		if altitude<480. and radial.dot(n)<0 and distance>stop and site()!=body[0]:
			var up := radial.normalized()
			var tangent := n.slide(up)
			if tangent.length_squared()<.0001: tangent = up.cross(Vector3.RIGHT)
			n = (tangent.normalized()+up*clampf((90.-altitude)/180.,-.55,.62)).normalized()
			approach_speed = minf(approach_speed,380.)
			break
	var obstacle := Vector3.ZERO
	# Skip entire asteroid fields beyond this tick's avoidance horizon.
	for center in fields:
		if not outer() and pos.distance_squared_to(center)>pow(2400.+ahead,2): continue
		for a in fields[center]:
			var delta: Vector3 = a.p-pos
			var proj := delta.dot(n)
			if proj<0 or proj>ahead: continue
			var off := n*proj-delta
			if off.length()<a.r+16:
				ahead = proj
				obstacle = (off.normalized() if off.length()>.1 else basis.y)*(a.r+30.)
	if not obstacle.is_zero_approx():
		n = (n*ahead*.53+obstacle).normalized()
		approach_speed = minf(approach_speed,85.)
	align_to(n,dt*1.74)
	approach_speed *= smoothstep(.3,.97,-basis.z.dot(n))
