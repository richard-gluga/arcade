extends "res://scripts/atlas.gd"

const Contacts=preload("res://scripts/contacts.gd")

# Only the current local frame is simulated. The home patrol sleeps while away.
var fold := 0.
func allowed(f,id: int) -> bool:
	return id!=current() and unlocked(id) and can_travel(f)
func can_travel(f) -> bool:
	return not f.op.active() and not f.docked and f.work<0 and f.drill<0 and f.pilot.convoy!="active" and not busy()

func jump(f,id: int) -> bool:
	if not allowed(f,id): return false
	var returning: bool=d.visits[id]
	if not remote():
		d.home={"enemies":f.enemies,"seams":f.seams,"recover":f.recover}
	d.id=id
	d.reveal=false
	d.seeking=false
	d.visits[id]=true
	generate()
	if remote():
		f.enemies=[]
		for i in 5:
			f.enemies.append(f.raider(i))
			f.enemies[i].hp=0.
		f.seams=[44.,44.,44.,44.,44.,44.]
		f.recover=[0.,0.,0.,0.,0.,0.]
	else:
		f.enemies=d.home.enemies
		f.seams=d.home.seams
		f.recover=d.home.recover
		d.home={}
	f.build_field()
	f.op.plot()
	f.shots.clear()
	f.effects.clear()
	f.steering=Vector2.ZERO
	f.lock=0.
	f.target=-1
	f.bank=0.
	f.waypoint=0
	f.pos=START if remote() else f.PORT+Vector3(-140,67,321)
	f.basis=Basis.IDENTITY if remote() else Basis.looking_at(f.PORT-f.pos)
	f.vel=-f.basis.z*70.
	f.auto=false
	f.cruise=false
	f.spool=0.
	f.boost=false
	f.pressure=0.
	f.invulnerable=2.
	f.drive.reset(false)
	fold=1.35
	d.local=0.
	f.dirty=true
	f.cue.emit("launch")
	f.say("JUMP    /    "+star().to_upper())
	f.comm(REGIONS[zone()]+"   /   Chart three sites for a vault." if remote() else "VESPER   /   Welcome home.")
	if returning and remote() and d.echoes[id] and d.ports[id]:
		f.comm(star().to_upper()+"   /   "+[
			"Night shift’s baking again. Follow the lights.",
			"De-icing crews, clear the new landing stage.",
			"Fresh shoots on the solar wings. Mind the vines.",
			"Bay three just launched its first tug.",
			"Clock’s a minute fast. Welcome back, pilot.",
			"The new mirror array caught the dawn."][zone()])
	elif deep(): f.comm("VEIL   /   "+hint())
	elif remote() and not d.echoes[id]: f.comm("MIRA   /   Track the unknown signal on your chart.")
	elif returning and remote() and has(id,3): f.comm("LIFELINE   /   The boat you towed in is back on patrol.")
	return true

func reach(id: int) -> float: return [186.,224.,198.,190.,345.,166.,224.][id]
func stop(id: int) -> float: return 0. if start_line(id) else [131.,147.,145.,135.,243.,0.,142.][id]
func combat_site(site: int) -> bool:
	return site==4 or (site==6 and trial(current())==1)

func recommended(site: int) -> int:
	if site==6 and stronghold(current()): return 31+6*zone()+4*d.threat
	return (12 if site==6 else 8)+zone()*(3 if site==6 else 2)+6*int(deep())+3*d.threat

func risk(f,site: int) -> String:
	var ratio: float=float(f.combat_rating())/recommended(site)
	if ratio<.73: return "OUTMATCHED"
	if ratio<1.: return "HIGH RISK"
	if ratio<1.5: return "MATCHED"
	return "FAVOURABLE"

func sentries(f) -> int:
	var n:=0
	for enemy in f.enemies:
		if enemy.hp>0 and enemy.get("role","")=="sentry": n+=1
	return n

func disrupt(f):
	d.event.timer=3.5
	for enemy in f.enemies:
		if enemy.hp<=0: continue
		enemy.reload=maxf(enemy.reload,0.)+d.event.timer
		enemy.seeker=maxf(enemy.seeker,1.)+d.event.timer
	f.dirty=true

func start_line(id: int) -> bool: return id==5 or (id==6 and trial(current())==2)

func interactable(f) -> int:
	if busy() or d.seeking: return -1
	for id in [0,2,3,4,5,6]:
		if id==6 and remaining()>0: continue
		if f.pos.distance_to(points[id])<reach(id): return id
	return -1

func objective() -> Vector3:
	var e: Dictionary=d.event
	match e.kind:
		"race","dash": return rings[(8 if e.kind=="dash" else 0)+e.step]
		"tow": return PORT
		_: return points[event_site()]

func beam_point(f,which: int=-1) -> Vector3:
	var e: Dictionary=d.event
	var at: Vector3=points[event_site()]
	var axis: Vector3=(at-f.pos).normalized()
	var frame:=Basis.looking_at(axis,Vector3.UP if absf(axis.y)<.98 else Vector3.BACK)
	var code: bool=e.kind=="lock"
	var key:=which if which>=0 else active_key()
	var angle: float=key*TAU/(4. if code else 3.)+(.29 if code else .5)*sin(e.clock*(.9+.04*danger())+d.id)
	return at+(frame.x*cos(angle)+frame.y*sin(angle))*(47. if code else 31.)-axis*10.

func active_key() -> int:
	return (current()+[0,2,1,3,2,0,3,1][d.event.step])%4 if d.event.kind=="lock" else d.event.step

func aim_event(f,dt: float,fire: bool):
	var e: Dictionary=d.event
	if e.kind=="tune":
		tune(f,fire)
		return
	if not fire:
		e.trace=maxf(0.,e.trace-dt*.8)
		return
	var code: bool=e.kind=="lock"
	var direction: Vector3=-f.basis.z
	if direction.dot((beam_point(f)-f.pos).normalized())>.9975:
		e.trace+=dt*(1.+level(7)*.12+.07*rank(0))
		if e.trace>=.62:
			e.trace=0.
			f.burst(beam_point(f),false)
			e.step+=1
			f.cue.emit("ui")
			f.dirty=true
			if e.step>=(5 if code else 3): award(f,6 if code else 2)
	elif code and e.timer<=0:
		for key in 4:
			if key!=active_key() and direction.dot((beam_point(f,key)-f.pos).normalized())>.9975:
				e.timer=.6
				e.left-=2.
				f.say("WRONG SEAL   /   −2 s")
				break

func start(f,site: int) -> bool:
	if not remote() or site!=interactable(f) or site<0: return false
	if site==0:
		f.dock(false)
		return true
	f.auto=false
	f.cruise=false
	f.waypoint=site
	f.vel=Vector3.ZERO
	f.spool=0.
	f.lock=0.
	f.shots.clear()
	f.air_time=0.
	f.remaining=0.
	f.dirty=true
	f.cue.emit("ui")
	reset_event()
	var e: Dictionary=d.event
	match site:
		2: e.kind="beam"
		3:
			e.kind="tow"
			e.left=points[3].distance_to(PORT)/52.+12.-danger()*.65
			f.comm("LIFELINE   /   Keep clear of the red mines. Boost for port.")
		4: e.kind="patrol"
		5:
			e.kind="race"
			e.left=course_limit-d.threat*.6
		6:
			e.kind=["lock","warden","dash"][trial(current())]
			e.left=trial_time() if e.kind=="lock" else (34.-danger()*.55 if e.kind=="dash" else 0.)
	if e.kind in ["race","dash"]:
		var at: Vector3=points[site]
		# Always start on the front of the first hoop, including a manual approach from behind.
		f.pos=at+Vector3.BACK*114.
		f.basis=Basis.IDENTITY
		f.steering=Vector2.ZERO
		f.energy=100.
		f.winded=false
	if e.kind in ["beam","lock"]:
		f.work=site
		f.basis=Basis.looking_at(points[site]-f.pos if f.pos!=points[site] else Vector3.FORWARD)
		f.steering=Vector2.ZERO
	if e.kind in ["patrol","warden"]:
		var boss: bool=e.kind=="warden"
		var elite:=boss and stronghold(current())
		var count:=mini(5,(3 if boss else 2)+zone()/2+int(d.threat>1))
		if elite: count=4+int(zone()>=2)
		elif not deep() and d.threat==0: count=mini(4,count)
		var armour: float=f.pilot.opposition()*(.55+zone()*.09+.12*int(deep()))
		for i in count:
			var fighter: Dictionary=f.raider(i)
			var chief:=boss and i==0
			var sentry:=elite and i in [1,2]
			var strength: float=(535. if chief else 128.+i*12.)*(1.+danger()*.095)*(1.+armour)
			if elite:
				# Fixed defences. Leave, refit and return to the same opposition.
				strength=(1140. if chief else (390. if sentry else 260.))*(1.+.11*zone()+.055*d.threat)
			fighter.maximum=strength
			fighter.hp=strength
			fighter.p=points[site]+Vector3((i%2*2-1)*float(i*54),sin(i*2.)*68.,-357.-i*49)
			fighter.tag=Contacts.NAMES[Contacts.FURNACE+zone()].to_upper() if chief else Contacts.NAMES[Contacts.wing(self,i)].to_upper()+" %02d"%(i+1)
			fighter.role="warden" if chief else "guard"
			if sentry:
				fighter.tag="SENTRY %02d"%i
				fighter.role="sentry"
			fighter.reload=1.8+.49*i
			fighter.seeker=3.+i*2.
			if elite and i==2: fighter.seeker=4.5
			f.enemies[i]=fighter
		if elite: f.target=0 # Cycle to the first shield sentry.
		f.cycle()
	return true

func clean(f):
	f.work=-1
	f.trace=0.
	f.shots.clear()
	f.target=-1
	f.lock=0.
	for enemy in f.enemies: enemy.hp=0.
	reset_event()
	f.dirty=true

func abandon(f,why: String):
	if not busy(): return
	clean(f)
	f.say(why)
	f.cue.emit("impact")

func award(f,site: int):
	var first:=not has(current(),site)
	var old_chapter:=chapter()
	var before:=remaining()
	d.flags[d.id]|=1<<site
	var coin:=roundi([0,65,240,480,510,390,1100][site]*factor()*(1. if first else .48))
	if d.ending==1 and site==6: coin=roundi(coin*1.2)
	if site==1: coin=65 if first else 0
	var metal: int=[0,1,0,2,3,1,4][site]+int(d.threat>1 and site!=1)
	if deep() and zone()==3 and site==4: metal+=3
	var data: int=[0,0,2,1,1,2,4][site]+int(first)
	if site==5:
		if d.best[d.id]==0 or d.event.clock<d.best[d.id]:
			d.best[d.id]=d.event.clock
			coin+=120
	if site==6 and first:
		if deep():
			if stronghold(current()):
				d.prisms+=Veil.COST
				coin+=1200
			recount()
			if stronghold(current()): f.comm("STRONGHOLD   /   +4 prisms   •   +1200 CR bonus")
			else: f.comm("RARE   /   Upgrade at the forge." if grade(current()) else "Vault open   /   Find the hidden artefact.")
		else:
			if chapter()>old_chapter: d.notice=zone()
			f.comm("RELIC   /   "+RELICS[zone()+1]+"   •   Equip at any workshop.")
	elif before>0 and remaining()==0:
		f.comm("MIRA   /   Hidden vault revealed. Check the chart.")
	elif site==5: f.comm("Best run   /   %.2f seconds"%d.best[d.id])
	d.alloy+=metal
	d.science+=data
	f.pilot.credits+=coin
	f.pilot.rep+=int(first)+int(site==6)
	var contract:=duty(f,site)
	if contract!="": f.comm(contract)
	if deep() and site!=6 and not d.echoes[d.id] and traceable():
		f.comm("MIRA   /   Signal clear. Track the artefact on your chart.")
	if deep() and d.echoes[d.id] and site==hunt():
		var prize:=bounty()
		d.prisms+=prize
		var found:=loot_tech()
		d.hunts+=1
		var message:="HUNT   +%d PRISM%s    /    "%[prize,"S" if prize!=1 else ""]
		if found: f.comm(message+Veil.BLUEPRINTS[zone()]+" unlocked in Custom")
		else: f.comm(message+"Next   "+title(hunt()))
	if site!=1:
		clean(f)
		f.say("+%d CR    /    +%d ALLOY    +%d DATA"%[coin,metal,data])
		f.cue.emit("reward")
	f.dirty=true

func tick(f,old: Vector3,dt: float):
	d.local+=dt
	for i in 6:
		if f.recover[i]>0:
			f.recover[i]-=dt
			if f.recover[i]<=0: f.seams[i]=44.
	if not busy(): return
	var e: Dictionary=d.event
	e.clock+=dt
	e.timer-=dt
	if e.left>0:
		e.left-=dt
		if e.left<=0:
			abandon(f,"Time expired   /   Return to retry")
			return
	match e.kind:
		"tow":
			for p in mines:
				if f.pos.distance_squared_to(p)<1521. and e.timer<=0:
					e.timer=1.3
					e.hp-=29.+d.threat*2.
					f.burst(p,true)
					f.damage(14.,p)
			if e.hp<=0: abandon(f,"Tether lost")
			elif f.pos.distance_to(PORT)<184.:
				award(f,3)
				f.waypoint=0
		"race","dash":
			var aim:=objective()
			if old.z>aim.z and f.pos.z<=aim.z:
				var cross_at:=old.lerp(f.pos,(old.z-aim.z)/(old.z-f.pos.z))
				if cross_at.distance_to(aim)<(27. if e.kind=="dash" else 34.):
					e.step+=1
					f.energy=minf(100.,f.energy+24.)
					f.cue.emit("reward")
					f.dirty=true
					if e.step==gate_count(event_site()): award(f,event_site())
				else: f.say("Missed gate   /   Circle back")
		"patrol","warden":
			if f.pos.distance_to(objective())>2900.:
				abandon(f,"Left the combat zone")
				return
			var chief: Dictionary=f.enemies[0]
			if e.kind=="warden" and chief.hp>0 and chief.hp<chief.maximum*.48 and e.step==0:
				e.step=1
				chief.seeker=1.2+maxf(0.,e.timer)
				f.comm("WARDEN   /   Armour shedding. Missile salvo incoming.")
			for enemy in f.enemies:
				if enemy.hp>0: return
			award(f,event_site())

func combat(f,i: int,dt: float):
	var e: Dictionary=f.enemies[i]
	var boss: bool=e.role=="warden"
	var elite: bool=d.event.kind=="warden" and stronghold(current())
	e.hit-=dt
	e.reload-=dt
	e.seeker-=dt
	var delta: Vector3=f.pos-e.p
	var r:=delta.length()
	var n:=delta.normalized()
	var side:=n.cross(Vector3.UP).normalized()*(-1 if i%2==0 else 1)
	var style: int=(zone()+i)%3
	var goal: float=[242.,457.,130.][style]
	# Give pilots space to react to a Prime's double shot.
	if elite and boss: goal=maxf(goal,220.)
	var v:=n*clampf((r-goal)/186.,-1.,1.)+side*(.47+.26*sin(d.local+i))+Vector3.UP*cos(d.local+i)*.38
	for rock in f.cells.get(f.cell(e.p),[]):
		if e.p.distance_to(rock.p)<rock.r+37.: v+=(e.p-rock.p).normalized()*2.
	if f.drive.cloaked(f): v=side
	var speed: float=(75.+danger()*2.4)*(1.4 if boss and d.event.step==1 else 1.)
	e.v=e.v.lerp(v.normalized()*speed,1.-exp(-2.*dt))
	e.p+=e.v*dt
	if f.drive.cloaked(f) or r>840: return
	var pressure: float=minf(1.,danger()/12.+(.16 if elite else 0.))
	if e.reload<=0:
		var velocity:=284.+72.*pressure
		var lead: Vector3=f.Gunnery.lead(delta,f.vel*(.77+.11*pressure),velocity)+side*7.*sin(d.local*4.+i)
		var power:=10.+pressure*6.+(1. if elite else 0.)
		if boss and e.salvo==2:
			Contacts.signature(f,zone(),e.p+n*12,lead,velocity,power)
		elif e.role=="guard" and e.salvo==2:
			Contacts.guard_shot(f,Contacts.wing(self,i),e.p+n*12,lead,velocity,power)
		else:
			f.shots.append({"id":-1,"p":e.p+n*12,"v":lead.normalized()*velocity,"life":3.2,
				"damage":power,"snare":boss and zone()%2==1})
		e.salvo=(e.salvo+1)%3
		e.reload=.34 if e.salvo else (1.82 if boss else 3.7)*(1.-.25*pressure)
		f.cue.emit("enemy")
	if (boss or e.role=="sentry") and e.seeker<=0 and r>165.:
		e.seeker=4.5 if boss else 7.5
		for dir in ([-1,1] if boss and d.event.step else [0]):
			f.shots.append({"id":-4,"p":e.p+n*19,"v":(n+side*dir*.45).normalized()*190.,
				"life":4.1,"closest":9999.,"age":0.,"damage":28.+10.*pressure})
		f.cue.emit("missile")


func seek(f):
	if not remote() or busy() or d.echoes[d.id] or not traceable(): return
	d.seeking=true
	f.auto=false
	f.cruise=false
	f.drill=-1
	f.pressure=0.
	f.air_time=0.
	f.remaining=0.
	f.dirty=true

func recover_echo(f) -> bool:
	if not d.seeking or d.echoes[d.id] or f.pos.distance_to(secret)>250.: return false
	if deep():
		if not traceable(): return false
		d.seeking=false
		reset_event()
		d.event.kind="tune"
		d.event.trace=0.
		f.work=2
		f.drive.reset(false)
		f.shots.clear()
		f.cruise=false
		f.spool=0.
		f.vel=Vector3.ZERO
		f.steering=Vector2.ZERO
		var axis: Vector3=(secret-f.pos).normalized()
		if axis.is_zero_approx(): axis=Vector3.FORWARD
		f.pos=secret-axis*168.
		f.basis=Basis.looking_at(axis,Vector3.UP if absf(axis.y)<.98 else Vector3.BACK)
		f.dirty=true
		f.cue.emit("ui")
		return true
	d.echoes[d.id]=true
	d.seeking=false
	d.science+=3
	d.alloy+=2
	f.pilot.credits+=650
	f.pilot.rep+=1
	f.cue.emit("reward")
	f.dirty=true
	return true

func hint() -> String:
	if d.echoes[d.id]:
		return "Hunt   /   %s   +%d prism%s"%[title(hunt()),bounty(),"s" if bounty()!=1 else ""]
	if traceable(): return "Track the artefact from your local chart"
	return DUTY[lead()]+" or clear any two sites"

# The spark travels around a broken astrolabe. Its period, direction and
# gate depend only on the saved time, world and number of aligned rings.
func seals() -> int: return 3+zone()/2
func spark() -> float:
	var e: Dictionary=d.event
	return e.clock*(1.42+slot(current())*.065+e.step*.17)*(-1. if (e.step+current())%2 else 1.)
func arc_target() -> float: return current()*2.4+d.event.step*1.72
func arc_width() -> float: return .44+.022*level(7)-.025*zone()
func aligned() -> bool: return absf(angle_difference(spark(),arc_target()))<=arc_width()

func tune(f,fire: bool):
	var e: Dictionary=d.event
	if not fire or f.was_firing or e.timer>0: return
	if not aligned():
		e.hp=0.
		e.timer=.32
		f.cue.emit("impact")
		f.dirty=true
		return
	e.step+=1
	f.cue.emit("ui")
	f.dirty=true
	if e.step<seals(): return
	d.echoes[d.id]=true
	var prize:=2 if e.hp>0 else 1
	d.prisms+=prize
	d.reveal=true
	f.pilot.credits+=900
	f.pilot.rep+=2
	f.burst(secret,true)
	clean(f)
	recount()
	f.say("+900 CR   /   +%d PRISM%s   /   +2 REP"%[prize,"S" if prize>1 else ""])
	f.cue.emit("reward")
