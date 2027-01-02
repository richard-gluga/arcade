extends "res://scripts/tactics.gd"

func order(title,where,detail=""):
	v.order=title
	v.goal=where
	v.detail=detail

func finish(won,reason=""):
	if v.end!="":return
	v.choice=false
	v.end="won" if won else "lost"
	if reason:v.reason=reason
	sound(v.end)
	callout((14 if v.id==14 else 9) if won else 10)

func exercise():
	var gate=unit("gate")
	var pad=Data.point(v.pads[0])
	var stage=v.drill
	match stage:
		1:
			order("Drive to the diamond",Vector2(34,81),"{drive}   Drive diagonally")
			if p.pos.distance_to(v.goal)<3.3:v.drill=2
		2:
			order("Engage phase cloak",gate.pos,"{first}   Cloak before moving in")
			if v.cloak>0 or v.skills[0]>0:v.drill=3
		3:
			order("Override the gate gun",gate.pos,"Move closer to the cannon" if v.near<0 else "Hold {hack} until the ring fills")
			if v.hacks:
				gate.lock=1e6
				v.dummy=spawn("bike",Vector2(38,66)).uid
				v.cloak=0.
				v.drill=4
		4:
			var dummy=units[v.dummy]
			order("Destroy the scout",dummy.pos,"{aim} to aim   /   {fire} to fire")
			if dummy.hp<=0:v.drill=5
		5:
			order("Capture the blue pad",pad,"Hold position inside the circle")
			if v.pads[0].progress>=1:v.drill=6
		6:
			order("Call down Vanguard",pad,"{swap}   Change hull on the pad")
			if v.slot==0:
				v.dummy=spawn("tank",Vector2(60,64)).uid
				v.drill=7
		7:
			order("Launch a rocket salvo",units[v.dummy].pos,"{alt}   Fire secondary weapons")
			if v.get("rockets",false):
				units[v.dummy].hp=0
				fx(v.goal,"blast",1.82)
				v.drill=8
				v.boosted=false
				v.skills[2]=0.
				v.energy=100.
		8:
			order("Boost into the last ring",Vector2(61,64),"{drive}   Drive and tap {boost}")
			if v.boosted and p.pos.distance_to(v.goal)<4.6:finish(true)
	if v.drill!=stage:sound("grid")

func squad(where,kinds):
	if p.pos.distance_to(where)<10:where=p.pos+Vector2(17 if p.pos.x<56 else -17,0)
	for j in kinds.size():
		var spot=where+Vector2(j*2.4,(j%2)*2.5)
		spawn(kinds[j],spot)
		fx(spot,"pulse",3,1.)

func turbine():
	var best=1000.
	for i in level.refs.plants:
		var u=units[i]
		if u.hp>0 and u.pos.distance_to(p.pos)<best:
			best=u.pos.distance_to(p.pos)
			v.goal=u.pos
	v.detail="Hack or destroy one turbine"

func siege(dt):
	var gate=unit("gate")
	var pad=Data.point(v.pads[0])
	if v.phase==0 and gate.hp>0 and gate.team<0:
		order("Silence the gate cannon",gate.pos,"Destroy it or hack up close")
		return
	if v.phase==0:
		v.phase=1
		award("gate","Gate clear",120)
	if v.pads[0].progress<1:
		order("Secure the landing zone",pad,"Clear the area and stop on the pad")
		return
	if v.phase==1:
		if v.link<=0:
			heal(p,95)
			squad(Vector2(69,63),["bike","rifle","bike"])
		var close=p.pos.distance_to(pad)<13
		var faster=gate.team==1 or unit("pill").team==1
		if close:v.link+=dt*(1.45 if faster else 1.)
		if v.link>=9 and not v.started:
			v.started=true
			squad(Vector2(34,43),["tank","rifle","bike"])
			callout(1)
		order("Defend the uplink" if close else "Return to the uplink",pad,"Link  %d%%    /    "%(v.link*5)+("Hacked gun boost" if faster else "Hold within 13 m"))
		if v.link<20:return
		v.phase=2
		award("link","Pass secured",180)
	if v.phase==2:
		if v.power:
			v.order="Cut power to the shield"
			turbine()
			return
		v.phase=3
		squad(Vector2(77,43),["tank","bike"])
		callout(2)
	order("Break the command center",unit("main").pos,"Check your flanks")
	if unit("main").hp<=0:finish(true)

func convoy(dt):
	var escort=v.mode=="escort"
	var n=0
	for index in level.refs.trucks:
		var truck=units[index]
		if truck.hp<=0:continue
		if n==0:v.goal=truck.pos
		n+=1
		if escort and truck.pos.distance_to(p.pos)<10 and v.energy>1:
			truck.shield=minf(130,truck.shield+dt*30)
			v.energy-=dt*3
		if v.signal or not escort:
			if wet(truck.pos) and not escort:hit(truck,dt*30,1,8,p.pos)
			else:truck.pos.x+=dt*((.42 if wet(truck.pos) else 2.25) if escort else 1.13)
		if truck.pos.x>=level.exit.x:finish(escort,"Convoy escaped" if not escort else "")
	if not n:finish(not escort,"Convoy lost" if escort else "")
	v.detail=(("Rolling" if v.signal else "Stopped")+"   /   {signal}   Signal convoy") if escort else "%d carriers remaining"%n

func boss(dt):
	var b=unit("boss")
	var phase=3 if b.hp<.33*b.limit else (2 if b.hp<.67*b.limit else 1)
	if phase>v.stage:
		v.stage=phase
		v.stage_time=1.45
		squad(b.pos+Vector2(-13,9),[level.roster[1],level.roster[3]])
		notify("Phase %d   /   Reinforcements"%phase)
		callout(7)
	v.goal=b.pos
	var protected_by=0
	for i in level.refs.get("wards",[]):
		var u=units[i]
		if u.hp<=0:continue
		protected_by+=1
		var a=v.time*.43+u.get("index",0)*PI/2 if v.f else b.a+PI+(.58 if u.get("index",0) else -.58)
		u.pos=b.pos+Vector2.from_angle(a)*(6. if v.f else 4.1)
		v.goal=u.pos
	v.detail="Phase %d   /   %d%% hull"%[phase,ceil(b.hp*100/b.limit)]
	if protected_by:v.detail="Break rear vents" if v.f==0 else "Destroy orbiting pylons"
	if b.pos.distance_to(p.pos)<30:
		v.boss_cd-=dt
		if v.boss_cd<=0:
			v.boss_cd=10.-phase*1.45
			callout(5)
			for j in range(-phase,phase+1):
				var spot=p.pos+Vector2.from_angle(b.a+PI/2)*j*4.
				if v.f==2:spot=p.pos+Vector2.from_angle(j*1.25)*4
				warning(spot,-2 if v.f==2 else 1,68,2.1+j*.12,3.1)
			if v.f==1:
				for side in [-1,1]:spawn("boss",b.pos+Vector2(side*5,0),-1,95,2,{"ttl":8.,"fake":true,"scale":2.3})
	if b.hp<=0:finish(true)

func wave_step(dt):
	if not v.started:
		v.wave_time-=dt
		if v.wave_time<=0:
			v.started=true
			for j in mini(24,3+v.wave*2):
				var pos=Vector2(48,63)+Vector2.from_angle(rng.randf()*TAU)*24
				spawn(level.roster[j%6],pos,-1,0,0,{"wave":true,"speed":minf(9,4+v.wave*.25)})
	var n=0
	for o in agents:
		if o.get("wave",false) and o.hp>0:
			if n==0:v.goal=o.pos
			n+=1
	v.detail="Wave %d   /   %d hostiles"%[v.wave,n]
	if v.mode=="hold":
		v.detail+="   /   %d HP"%unit("home").hp
		if unit("home").hp<=0:finish(false,"Relay destroyed");return
	if v.started and not n:
		if v.mode=="hold" and v.wave==3:finish(true)
		else:v.choice=true

func choose(bank,n):
	if not v.choice:return
	v.choice=false
	if v.mode=="hold":
		heal(unit("home"),275)
		match n:
			0:spawn("tower",Vector2(55,57),1,235,1.6,{"building":true,"speed":0})
			1:
				for i in 9:v.shots.append(projectile(p,8,Vector2(40+i*2,51),Vector2.ZERO,170,180))
			2:v.pads.append({"x":p.pos.x,"y":p.pos.y,"progress":1.})
		v.wave+=1
		v.started=false
		v.wave_time=3.
	elif n==3:finish(true)
	else:
		var old=v
		v.health[v.slot]=p.hp
		v.shields[v.slot]=p.shield
		begin(bank,profile,15,v.slot,v.contracts,false,v.wave+1)
		for k in ["cash","xp","kills","plans","phoenix","health","shields","usage","history","hacks","loot","time","aug","awards","rebound","light_only"]:v[k]=old[k]
		mount(v.slot)
		v.aug[n]+=1
		if n==2:heal(p,p.limit*.45)
		v.storm=v.time+9
		rebuild=true

func scrap(dt):
	v.goal=Data.point(v.nodes[0])
	for node in v.nodes:
		var pos=Data.point(node)
		if p.pos.distance_to(pos)<5:node.hold=minf(1.,node.hold+dt*.55)
		elif nearest(pos,-1,5):node.hold=maxf(-1.,node.hold-dt*.27)
		if node.hold>=1.:v.score+=dt*1.6
		else:v.goal=pos
		if node.hold<=-1.:v.rival+=dt*.65
	if unit("ore").hp>0:v.rival+=dt*.51
	if v.time>=v.next:spawn("lancer",Vector2(84,54));v.next=v.time+13
	v.detail="%d / 100    Enemy %d"%[v.score,v.rival]
	if v.score>=100 or v.rival>=100:finish(v.score>=100,"Enemy secured the claim")

func recover(dt):
	var b=unit("prize")
	if b.hp<=0:
		if v.phase==0:
			pulse(b.pos,19.,4.5)
			v.phase=1
			v.warnings.clear()
		if p.pos.distance_to(b.pos)<5:v.link+=dt
		order("Salvage the "+b.name,b.pos,"Hold at wreck   /   %d%%"%(v.link*50))
		if v.link>=2:finish(true)
		return
	order("Disable the "+b.name,b.pos,"%d%% hull"%ceil(b.hp*100/b.limit))
	if v.f==0 and v.power:
		v.order="Cut power to the Ram"
		turbine()
	if b.pos.distance_to(p.pos)<29 or b.hp<b.limit:v.boss_cd-=dt
	if v.f==2:
		var screen=level.refs.screen
		var n=0
		for j in 2:
			var drone=units[screen[j]]
			if drone.hp<=0:continue
			n+=1
			drone.pos=b.pos+Vector2.from_angle(v.time+j*PI)*5.
			v.goal=drone.pos
		if n:
			v.order="Break the drone shield"
			v.detail="%d online   /   %d%% hull"%[n,ceil(b.hp*100/b.limit)]
			v.boss_cd=10.
		elif v.boss_cd<0:
			for i in screen:units[i].hp=72
			route_grid()
			v.boss_cd=10.
	elif v.boss_cd<=0:
		v.boss_cd=6.
		if v.f==0:
			for i in range(-2,3):warning(p.pos+Vector2.from_angle(p.pos.angle_to_point(b.pos)+PI/2)*i*4,1,65,2.,3.2)
		else:
			for s in [-1,1]:spawn("prototype",b.pos+Vector2(6*s,0),-1,60,1.6,{"fake":true,"ttl":5.,"hull":8,"weapons":[15],"air":true})
			notify("False contacts   /   Track the diamond")

func complete_node(node):
	node.done=true
	node.progress=1.
	v.phase+=1
	v.xp+=22
	v.cash+=90
	heal(p,18 if v.mode=="sprint" else 52)
	sound("grid")
	fx(Data.point(node),"pulse",5,.66)

func site(dt):
	if v.mode=="recover":recover(dt);return
	if level.has("cache") and v.f not in profile.ciphers and not v.cipher:
		var d=p.pos.distance_to(Data.point(level.cache))
		if (d<19 or v.scope>0) and not v.get("found",false):
			v.found=true
			notify("Violet cipher nearby")
		if d<3.6:
			v.cipher=true
			v.plans+=1
			sound("grid")
			notify("Cipher recovered   /   +1 BP")
	if v.mode=="battery":
		if unit("main").hp<=0:finish(true);return
		var best=INF
		for node in v.nodes:
			node.cool=maxf(0,node.cool-dt)
			var d=p.pos.distance_to(Data.point(node))
			if d<4 and node.cool<=0:
				node.cool=22.
				v.clock=16.
				v.energy=100.
				notify("Shield collapsed")
			if d+node.cool*8<best:
				best=d+node.cool*8
				v.goal=Data.point(node)
				v.detail="Drive through a blue cell" if not node.cool else "Recharging   /   %d s"%ceil(node.cool)
		v.clock=maxf(0,v.clock-dt)
		if v.clock:order("Breach the command hub",unit("main").pos,"Exposed   /   %d s   /   %d%% hull"%[ceil(v.clock),ceil(unit("main").hp/unit("main").limit*100)])
		return
	if (v.mode=="sprint" and v.phase) or (v.mode=="demolition" and v.phase==v.nodes.size()):
		v.clock-=dt
		if v.clock<=0:finish(false,"Out of fuel" if v.mode=="sprint" else "Forge detonation");return
	if v.phase>=v.nodes.size():
		if v.mode in ["sprint","ground"]:finish(true)
		else:
			order("Return to extraction",v.start,("Blast in %d s"%ceil(v.clock)) if v.mode=="demolition" else ("All crews aboard" if v.mode=="rescue" else "Recordings secured"))
			if p.pos.distance_to(v.start)<5:finish(true)
		return
	var node=v.nodes[v.phase] if v.mode=="sprint" else {}
	if not node:
		var distance=INF
		for test in v.nodes:
			if test.done:continue
			var d=p.pos.distance_to(Data.point(test))
			if d<distance or test.get("struck",false):
				distance=d
				node=test
				if test.get("struck",false):break
	v.goal=Data.point(node)
	var inside=p.pos.distance_to(v.goal)<node.r
	var count="%d / %d    "%[v.phase,v.nodes.size()]
	match v.mode:
		"sprint":
			v.order="Gate %d of %d"%[v.phase+1,v.nodes.size()]
			v.detail="Fuel   /   %d s"%ceil(v.clock) if v.phase else "Cross to start the clock"
			if inside:
				complete_node(node)
				v.skills[2]=0.
				v.energy=100.
				v.clock=minf(14,v.clock+10)
		"ground":
			v.detail=count+"Stand inside to attract a bolt"
			if inside and not node.has("struck"):
				node.struck=true
				node.cool=2.3
				warning(v.goal,-2,88,2.3,5.5)
			if node.get("struck",false):
				node.cool-=dt
				v.order="Leave the red circle"
				v.detail=count+"Grounded   /   %.1f s"%maxf(0,node.cool)
				if node.cool<=0:complete_node(node)
		_:
			var noisy=v.mode=="listen" and v.time-v.last_shot<.55
			if inside:
				if noisy:node.progress=0.
				else:node.progress+=dt/{"listen":3.5,"rescue":2.0,"demolition":2.6}[v.mode]
			v.detail=count+("Cease fire" if noisy and inside else ("%d%%"%(node.progress*100) if inside else ("Record in silence" if v.mode=="listen" else "Hold inside the ring")))
			if node.progress>=1:
				complete_node(node)
				if v.mode=="listen":v.scope=6.
				else:squad(v.goal+Vector2(15 if v.goal.x<55 else -15,6),[level.roster[0],level.roster[1]])
				if v.mode=="demolition" and v.phase==v.nodes.size():
					v.clock=27.
					notify("Charges armed   /   Escape now")

func objectives(dt):
	v.order=book.missions[v.id].goal
	v.detail=""
	match v.mode:
		"training":exercise()
		"siege":siege(dt)
		"intel","heist":
			if v.mode=="intel":
				if v.detected:v.alarm+=dt
				v.detail="Lockdown   /   %d%%"%(v.alarm/60.*100)
				if v.alarm>=60:finish(false,"Lockdown")
				v.goal=unit("intel").pos
				if v.phase==1:
					v.order="Overload the depot"
					v.goal=unit("depot").pos
					if unit("depot").hp<=0:v.phase=2
			else:v.goal=unit("main").pos
			if v.phase==(2 if v.mode=="intel" else 1):
				v.order="Return to extraction"
				v.goal=v.start
				if p.pos.distance_to(v.start)<4:finish(true)
				if v.time>=v.next:
					spawn(level.roster[1],p.pos+Vector2(15,0))
					v.next=v.time+7
		"clock":
			v.clock-=dt*(1. if v.power else .25)
			v.goal=unit("main").pos
			v.detail="%d s to launch"%ceil(v.clock)
			if v.clock<=0 or unit("main").hp<=0:finish(v.clock>0,"Warhead launched")
		"escort","hunt","ambush":convoy(dt)
		"boss":boss(dt)
		"scrap":scrap(dt)
		"endless","hold":wave_step(dt)
		_:site(dt)

func step(input,dt):
	if v.end or v.choice:return
	if v.fly>0:
		v.fly-=dt
		if input.move.length()>.1 or input.fire or input.aim.length()>.1 or input.tap:v.fly=0.
		return
	v.time+=dt
	for j in range(effects.size()-1,-1,-1):
		effects[j].life-=dt
		if effects[j].life<=0:effects.remove_at(j)
	maintain(input,dt)
	drive(input,dt)
	interact(input,dt)
	aim(input,dt)
	update_units(dt)
	ordnance(dt)
	if p.hp<=0:finish(false,v.reason if v.reason else "Hull breached");return
	if 0 in v.contracts and v.time>v.storm:
		v.storm=v.time+9.
		warning(p.pos,-2,70,2.,5.)
	if 1 in v.contracts:
		for u in agents:
			if u.building and u.team<0:heal(u,dt*2.)
	objectives(dt)
