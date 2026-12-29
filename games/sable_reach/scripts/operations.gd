extends "res://scripts/dreadnought.gd"

const Gunnery = preload("res://scripts/gunnery.gd")
const Contacts = preload("res://scripts/contacts.gd")

func begin(f,id: int) -> bool:
	if id<0 or id>=14 or not can_begin(f) or (id==7 and not unlocked(f)): return false
	# Only an accepted first contract ends guidance. Save the departure in
	# open space so the normal debrief returns to the patrol outside Vesper.
	if f.docked:
		if id>=JOBS.size(): return false
		f.lesson.finish(f)
		f.launch()
	save_departure(f,id)
	record.trail = false
	match id:
		0:
			phase(f,"scouts","Eliminate the scouts")
			deploy(f,3,2)
		1: duel(f,record.rival)
		2,3,6,12:
			m.gates = {2:10,3:8,6:6,12:3}[id]
			m.radius = 17. if id==3 else 31.
			phase(f,"course","Fly the gates in order",40. if id==12 else 115.)
		4:
			phase(f,"blitz","Score kills before time expires",60.)
			deploy(f,3,1)
		5:
			phase(f,"survival","Survive the next wave")
			deploy(f,2,1)
		7: begin_siege(f)
		8,10:
			m.friend = ARENA+Vector3(136,37,-682)
			phase(f,"pickup","Approach the pod and recover it" if id==8 else "Recover the weapons crate",24.)
		9:
			phase(f,"pirates","Break the blockade")
			deploy(f,3,3)
		11:
			phase(f,"escort","Protect the civilian hauler",28.)
			m.friend = ARENA+Vector3(42,0,-249)
			deploy(f,3,2)
		13:
			phase(f,"shadow","Track the unknown ship",5.)
			spawn(f,0,ARENA+Vector3(82,23,-146),"shadow",500.,"UNKNOWN")
			f.cycle()
	return true

func duel(f,index: int):
	reset_targets(f)
	phase(f,"duel","Intercept "+RIVALS[index]+" before escape",100.)
	m.ace=index
	record.meet[index]+=1
	# An escaped rival can ambush you with a wingman. Retrying the bounty
	# itself only ramps up after victories, never from a string of losses.
	var ambush: bool=job()==13 and record.escapes[index]>0
	var grudges: int = mini(4,maxi(record.wins[index],int(ambush)))
	var at: Vector3 = f.pos-f.basis.z*(665 if index==2 else 450)
	if solid(at): at = ARENA+Vector3(0,140,-390)
	spawn(f,0,at,"ace",565.+grudges*60.+(190 if index==3 else 0),RIVALS[index])
	var escorts := mini(4, [1,3,1,2][index]+int(grudges>0))
	for i in escorts:
		var drone := index==1
		var wing: Vector3 = at+Vector3((1 if i%2 else -1)*(85+i*24),26-i*25,90.)
		spawn(f,i+1,wing,"drone" if drone else "guard",86. if drone else 177.,"DRONE" if drone else "RETINUE")
	f.cycle()
	var speech: String = ["I will be on your six.","You cannot lock what you cannot see.","Engines first. Then the cockpit.","My pilots will finish this."][index]
	if grudges or record.escapes[index]: speech = "I remember you. My wing is ready."
	f.comm(RIVALS[index]+"   /   "+speech)

func bank(f,double: bool):
	if stage()!="stake": return
	if double:
		m.risk = true
		duel(f,record.rival)
	else: finish(f,true,"Bounty secured",m.clock,m.bank)

func kill(f,e: Dictionary):
	m.kills += 1
	if job()==0 and not m.risk:
		m.bank += 65 if m.signal else 110
		if e.role=="relay" and not m.signal: m.bank+=270
	f.say(e.tag+"    /    DOWN")
	f.dirty = true

func fly_enemy(f,i: int,dt: float):
	var e: Dictionary = f.enemies[i]
	e.hit-=dt
	e.reload-=dt
	e.seeker-=dt
	var ally: bool = stage() in ["bombers","escort"] and (i%2==0 or f.drive.cloaked(f))
	var victim: Vector3 = m.friend if ally else f.pos
	var motion: Vector3 = Vector3.ZERO if ally else f.vel
	var delta: Vector3 = victim-e.p
	var d := delta.length()
	var n := delta.normalized()
	var side := n.cross(Vector3.UP).normalized()*(1 if i%2 else -1)
	var stationary: bool = e.role in ["turret","node","core"]
	var rival: int = m.ace if e.role=="ace" else -1
	if e.role=="shadow":
		e.v=f.vel
		e.p+=e.v*dt
		return
	if not stationary:
		var range_goal:=237.
		var speed := 73. if rival<0 else 98.
		if e.role=="guard" and not ally:
			match Contacts.identify(f,i):
				Contacts.LANCER: range_goal=423.
				Contacts.MANTIS:
					range_goal=132.
					speed=103.
				Contacts.MAUL: speed=61.
				Contacts.VIPER: range_goal=338.
		var course := n*clampf((d-range_goal)/205.,-1.,1.)+side*(.51+.3*sin(m.clock+i))+Vector3.UP*(.24*cos(m.clock*.87+i))
		if rival==0: course = (f.pos+f.basis.z*95.-e.p).normalized()+side*.45
		if rival==2: course = n*clampf((d-583.)/155.,-1.,1.)+side*.39
		if rival==3: speed = 65.
		if e.role=="drone": speed = 118.
		if e.role=="relay": speed = 48.
		if e.role=="runner" or (rival>=0 and m.escape):
			course = Vector3(sin(m.elapsed*1.33)*.48,cos(m.elapsed)*.31,-1.) if e.role=="runner" else -n
			speed = 106. if e.role=="runner" else 142.
		if job()==7 and e.p.z<ARENA.z+215.: course.z = 1.
		if rival>=0 and not m.escape and e.hit>-.24:
			course+=side*(1.45 if rival==0 else .7)
			speed*=1.36
		if f.drive.cloaked(f) and not ally: course=side+Vector3.UP*.27
		for a in rocks:
			var off: Vector3 = e.p-a.p
			if off.length_squared()<(a.r+42.)*(a.r+42.): course+=off.normalized()*2.2
		e.v=e.v.lerp(course.normalized()*speed,1.-exp(-dt*2.1))
		e.p+=e.v*dt
	if e.role in ["node","runner"] or (f.drive.cloaked(f) and not ally): return
	var range_m := 1050. if rival==2 or stationary else 695.
	if d>range_m: return
	# Let players bank between waves. Pressure grows after the initial
	# qualifying waves, then plateaus to preserve readable dodge windows.
	var pressure:=0.
	if job()==5: pressure=clampf((m.waves-2.)/8.,0.,1.)
	elif rival>=0: pressure=minf(1.,record.wins[rival]*.25)
	if e.reload<=0:
		var speed := (395. if rival==2 else 265.)+50.*pressure
		var lead := Gunnery.lead(delta,motion*.78,speed)+side*sin(5.*m.clock+i)*4.
		if not ally and e.role=="guard" and e.salvo==2:
			Contacts.guard_shot(f,Contacts.identify(f,i),e.p+n*5.,lead,speed,10.+pressure*7.)
		else:
			f.shots.append({"p":e.p+n*(24. if stationary else 5.),"v":lead.normalized()*speed,"life":3.7,
				"id":-5 if ally else -1,"snare":rival==2,"damage":10.+pressure*7.})
		e.salvo = (e.salvo+1)%3
		e.reload = (.34 if e.salvo else (2.3 if rival>=0 or stationary else 3.45)*(1.-.25*pressure))
		f.cue.emit("enemy")
	if (rival>=0 or e.role=="turret" or (i==0 and job()==5)) and e.seeker<=0 and d>155.:
		e.seeker=6.
		f.shots.append({"p":e.p+n*22.,"v":n*208.,"life":4.1,"id":-4,"closest":9999.,"age":0.})
		f.cue.emit("missile")

func tick(f,old: Vector3,dt: float):
	if not active(): return
	m.clock+=dt
	m.elapsed+=dt
	m.left-=dt
	if f.pos.distance_to(ARENA)>6400.:
		finish(f,false,"Left the operations area")
		return
	var clear := true
	for e in f.enemies:
		if e.hp>0: clear=false
	if job()==7:
		siege(f,dt,clear)
		return
	match stage():
		"scouts":
			if clear:
				phase(f,"relay","Stop the distress transmission",12.)
				deploy(f,2,2)
				spawn(f,0,f.pos-f.basis.z*529.,"relay",305.,"UPLINK")
		"relay":
			if m.left<=0 and f.enemies[0].hp>0 and not m.signal:
				m.signal=true
				m.order="Break the reinforcements"
				for i in range(2,5): spawn(f,i,f.pos+f.basis*Vector3(i*120-375,50,-485),"guard",181.,"BACKUP")
				f.comm("MIRA   /   Signal away. Three more on scope.")
			if clear:
				phase(f,"runner","Boost after the courier",30.)
				reset_targets(f)
				f.pos=ARENA
				f.basis=Basis.IDENTITY
				f.vel=Vector3.FORWARD*124.
				spawn(f,0,ARENA+Vector3(0,0,-490),"runner",269.,"COURIER")
				f.cycle()
		"runner":
			if clear: phase(f,"stake","Bank or challenge "+RIVALS[record.rival])
			elif m.left<=0: finish(f,false,"Courier escaped")
		"duel":
			var boss: Dictionary=f.enemies[0]
			if boss.hp<=0 and not clear:
				m.escape=false
				m.left=0.
				m.order="Break the remaining wing"
				return
			if boss.hp<=0:
				finish(f,true,RIVALS[m.ace]+" defeated",m.clock,m.bank*2 if m.risk else REWARDS[1])
				return
			if m.ace==1:
				m.jam_in-=dt
				m.jam-=dt
				if m.jam_in<=0:
					m.jam_in=7.
					m.jam=2.5
					f.say("LOCK JAMMED")
				if m.jam>0: f.lock=0.
			if not m.escape and boss.hp<boss.maximum*.33:
				m.escape=true
				m.left=minf(14.,m.left)
				f.comm(RIVALS[m.ace]+"   /   Disengaging. You will see me again.")
			if m.left<=0 or (m.escape and f.pos.distance_to(boss.p)>1350):
				record.escapes[m.ace]+=1
				record.pursuer=m.ace
				finish(f,false,RIVALS[m.ace]+" escaped to refit")
		"blitz","survival":
			if job()==4 and m.left<=0:
				finish(f,m.kills>0,"Time expired",m.kills,m.kills*KILL_PAY)
			elif clear:
				if m.pause<=0:
					m.waves+=1
					f.missiles = mini(f.pilot.magazine(),f.missiles+2)
					f.shield=minf(f.pilot.shields(),f.shield+32.)
					m.pause=4. if job()==5 else 1.
					f.dirty=true
				m.pause-=dt
				if m.pause<=0: deploy(f,mini(5,m.waves+2),m.waves+1)
		"course": run_course(f,old,dt)
		"pickup":
			if m.left<=0: finish(f,false,"Beacon expired")
		"pirates":
			if clear: finish(f,true,"Blockade broken",0.,510)
		"escort":
			m.friend+=Vector3.FORWARD*dt*26.
			if m.support<=0 or (m.left<=0 and not clear): finish(f,false,"Convoy overrun")
			elif clear: finish(f,true,"Transport escaped",0.,460)
		"shadow":
			if m.left<=0: duel(f,record.rival)

func interact(f):
	if stage()=="pickup" and f.pos.distance_to(m.friend)<117:
		if job()==10:
			var first: int = record.drop.find(false)
			if first>=0: learn(first)
			else: m.bonus=260
		finish(f,true,"Recovery successful")
	elif stage()=="survival" and m.pause>0: leave(f)
