extends RefCounted

const POWER = ["Side kick","Auto turret","Afterburner","Torpedo","Cloak","Drone wing","Arc pulse","Overdrive"]
const COOLDOWN = [4.,19.,12.,9.,17.,24.,14.,18.]
const DURATION = [.31,9.,3.4,.75,6.,11.,.45,5.]
var cooldown := 0.
var power := 0.
var pulse := 0.
var drift := 0.
var reversal := 0.
var snare := 0.
var tap := 0.
var brake_was := false
var graze_timer := 0.
var near := Vector3.INF
var impulse := Vector3.ZERO
var kick := 0.
var links := []
var mine_timer := 0.

func reset(service: bool):
	power = 0.
	drift = 0.
	snare = 0.
	tap = 0.
	reversal = 0.
	kick = 0.
	links.clear()
	if service: cooldown = 0.

func cloaked(f) -> bool: return power>0 and f.pilot.ship==4
func burning(f) -> bool: return power>0 and f.pilot.ship==2
func overdrive(f) -> bool: return power>0 and f.pilot.ship==7

func activate(f,slide: Vector2):
	if cooldown>0 or f.work>=0 or f.drill>=0 or f.docked: return
	var id: int=f.pilot.ship
	f.cruise=false
	f.auto=false
	if id==0:
		var direction := Vector2.RIGHT if slide.length()<.1 else slide.normalized()
		impulse=f.basis*Vector3(direction.x*245,-direction.y*245,-70)
	elif id==3:
		if f.target<0 or f.pos.distance_to(f.enemies[f.target].p)>1300.:
			f.say("TORPEDO   /   No target")
			return
		f.shots.append({"p":f.pos-f.basis.z*6.,"v":-f.basis.z*195.,"life":6.,"id":f.target,"torpedo":true})
	power=DURATION[id]
	var mark: int=f.galaxy.mastery(id)
	if id==0: f.energy=minf(100.,f.energy+mark*18.)
	if id==1: power+=4.*mark
	if id==2: power+=mark
	if id==6:
		f.energy=100.
		f.winded=false
		for i in f.enemies.size():
			var e: Dictionary=f.enemies[i]
			if e.hp>0 and f.pos.distance_to(e.p)<580. and f.clear_line(f.pos,e.p):
				link(f.pos,e.p)
				f.wound(i,72.+mark*24.)
	elif id==7:
		f.heat=0.
		f.overheated=false
		power+=mark*1.5
	cooldown=COOLDOWN[id]*(.7 if f.galaxy.relic(5) else 1.)*(1.-.02*f.galaxy.power[4])
	pulse=0.
	kick=.22
	f.say(POWER[id].to_upper())
	f.cue.emit("launch")
	f.dirty=true

func bonus(f,amount: float,label: String):
	f.energy=minf(100.,f.energy+amount)
	f.say(label+"   +%d BOOST"%amount)
	f.cue.emit("ui")

func graze(f,a):
	if graze_timer>0 or f.auto or f.cruise or f.vel.length()<126. or f.vel.length()>340.: return
	var offset: Vector3=f.pos-a.p
	var margin: float=offset.length()-a.r*.89-5.
	if margin>1 and margin<11. and offset.dot(f.vel)>=0 and offset.dot(f.vel.normalized())<3. and near!=a.p:
		near=a.p
		graze_timer=.65
		bonus(f,16.,"ROCK SKIM")

func prepare(f,dt: float,steer: Vector2,brake: bool,burn: bool):
	for link in links: link.life-=dt
	while links.size()>0 and links[0].life<=0: links.pop_front()
	power=maxf(0,power-dt)
	if overdrive(f): f.heat=maxf(0.,f.heat-dt*65.)
	cooldown=maxf(0,cooldown-dt)
	pulse-=dt
	mine_timer-=dt
	snare-=dt
	graze_timer-=dt
	kick=maxf(0.,kick-dt)
	tap-=dt
	drift-=dt
	if not f.auto and not f.cruise and f.work<0:
		if f.boost and not burn and not brake and steer.length()>.54 and f.vel.length()>99.:
			drift=.94
			kick=.16
			f.cue.emit("ui")
		if brake and not brake_was and reversal<=0:
			if tap>0 and f.energy>=18.:
				reversal=PI
				f.energy-=18.
				drift=.86
				kick=.24
				f.cue.emit("launch")
				tap=0.
			else: tap=.31
		if reversal>0:
			var step:=minf(reversal,dt*7.4)
			f.basis=f.basis*Basis(Vector3.UP,step)
			reversal-=step
		elif brake or burn: drift=0.
	else:
		drift=0.
		reversal=0.
	brake_was=brake
	if power>0 and f.pilot.ship in [1,5] and pulse<=0:
		pulse=.41/(1.+.25*f.galaxy.mastery(5)) if f.pilot.ship==5 else .41
		for i in (3 if f.pilot.ship==5 else 1):
			var origin:=drone(f,i) if f.pilot.ship==5 else Vector3(f.pos+f.basis.y*2.)
			var target:=nearest(f,origin,-1,515.)
			if target>=0:
				var to: Vector3 = f.enemies[target].p
				if f.clear_line(origin,to):
					link(origin,to)
					f.wound(target,9. if f.pilot.ship==5 else 17.)

func drone(f,i: int) -> Vector3:
	var a: float=f.time*1.75+i*TAU/3.
	return f.pos+f.basis*Vector3(cos(a)*15.,sin(a)*9.+3.,-14.-6*sin(a))

func link(a,b):
	links.append({"a":a,"b":b,"life":.14})

func nearest(f,at: Vector3,skip: int,distance: float) -> int:
	var result:=-1
	for i in f.enemies.size():
		var e: Dictionary=f.enemies[i]
		if i==skip or e.hp<=0: continue
		if at.distance_to(e.p)<distance:
			result=i
			distance=at.distance_to(e.p)
	return result

func shot(f):
	var damage: float=f.pilot.gun_multiplier()
	if cloaked(f):
		power=0.
		damage=(4.+2.*f.galaxy.mastery(4))*(1.+.02*f.galaxy.power[0])
		f.say("AMBUSH")
	if f.pilot.mod==5: damage*=1.48
	if f.pilot.mod==11 and f.boost: damage*=1.7
	if f.pilot.mod==4 and mine_timer<=0:
		mine_timer=1.35
		f.shots.append({"p":f.pos+f.basis.z*8.,"v":Vector3.ZERO,"life":8.,"id":-6})
	return damage

func hit(f,i: int,amount: float):
	var victim: Dictionary=f.enemies[i]
	match f.pilot.mod:
		1:
			var other:=nearest(f,victim.p,i,254.)
			if other>=0:
				link(victim.p,f.enemies[other].p)
				f.wound(other,amount*.56)
		2:
			if victim.v.length()>0:
				link(f.pos,victim.p)
				victim.v=victim.v*.34+(f.pos-victim.p).normalized()*23.
				victim.reload+=.16
		3: amount*=1.25 if victim.get("role","") in ["ace","turret","core","node"] else 1.08
		6:
			if f.pos.distance_to(victim.p)<=250.: amount*=1.65
		9:
			if f.pos.distance_to(victim.p)>450.: amount*=1.65
	var before: float=victim.hp
	f.wound(i,amount)
	# Shielded targets and overkill cannot be farmed for repairs.
	var dealt:=maxf(0.,before-maxf(0.,victim.hp))
	match f.pilot.mod:
		7: f.shield=minf(f.pilot.shields(),f.shield+dealt*.12)
		8:
			if f.hull>0: f.hull=minf(f.pilot.armor(),f.hull+dealt*.04)
		10: cooldown=maxf(0.,cooldown-dealt*.02)
