extends "res://scripts/combat.gd"

func hack(o):
	if o.kind=="depot" and v.phase==0:
		notify("Hack the uplink first")
		return
	v.hacks+=1
	v.xp+=30
	v.streak+=27
	v.last_kill=v.time
	v.history[1]+=18
	sound("grid")
	o.lock=45. if profile.trees[1]>=2 else 30.
	if not o.get("rewarded",false):
		award("hack"+str(mini(3,v.hacks)),"System override",200)
		o.rewarded=true
	if profile.protocol==2 and v.mode!="heist":v.cloak=5.
	if o.kind in PLANTS or o.kind=="depot":
		o.fuse=4.
		notify("Overload   /   4 seconds")
	elif o.kind in WORKS:
		for i in 3:spawn("jet" if o.kind=="helipad" else ("rifle" if o.kind=="barracks" else "tank"),o.pos+Vector2.from_angle(i*2)*4,1,0,0,{"ttl":45.})
		callout(4)
	elif o.kind=="refinery":
		v.cash+=400
		v.cloak=5.
		notify("Siphoned 400 credits")
	elif o.kind=="switch":
		v.derailed=true
		notify("Train diverted to factory")
	elif o.kind=="intel":
		v.phase=1
		v.scope=12.
		o.lock=1e6
	elif o.kind=="lab":
		v.plans+=2
		o.lock=1e6
		if v.mode=="heist" and o.uid==ref("main"):
			v.phase=1
			v.cloak=0.
			notify("Core secured   /   Return to drop")
	elif o.kind=="radar":
		o.emp=40.
		v.scope=12.
	elif o.kind=="pylon":
		for u in agents:
			if u.team==-1:u.shield=0.
	else:
		if o.kind=="veil":v.cloak=30.
		if o.kind=="prism":
			for other in agents:
				if other.kind=="prism":other.team=1;other.lock=o.lock
		o.team=1
		callout(4)

func interact(input,dt):
	var prev=v.near
	v.near=-1
	var distance=6.6
	var online=0
	for i in level.refs.plants:
		if units[i].hp>0 and units[i].emp<=0:online+=1
	var powered=online>=(2 if v.f==2 else level.refs.plants.size())
	if v.power!=powered:
		v.power=powered
		notify("Grid restored" if powered else "Low power   /   Defenses offline")
		sound("grid")
		if not powered:callout(2)
	v.jam=1. if v.power and unit("radar").hp>0 and unit("radar").emp<=0 else 0.
	v.scan_range=42. if v.scope>0 else (32. if v.hull==1 or profile.trees[2]>=3 else 25.)
	for o in agents:
		if o.hp<=0 or o.team!=-1 or not o.building:continue
		var d=o.pos.distance_to(p.pos)
		if d<v.scan_range and o.has("key") and o.key not in v.seen:v.seen.append(o.key)
		if o.kind in ["home","hq","clock","repair","silo"] or o.lock>0:continue
		if d<distance and (not v.drill or v.drill==3):
			v.near=o.uid
			distance=d
	if prev!=v.near:v.hack=0.
	if input.hack and v.near>=0 and v.swap<=0:
		var time=1.2 if v.hull in [1,2,8] else 2.4
		v.hack+=dt*(1.35 if profile.trees[1]>0 else 1.)/time
		if v.hack>=1.:
			hack(units[v.near])
			v.hack=0.
	else:v.hack=0.
	v.pad=-1
	for i in v.pads.size():
		var site=v.pads[i]
		var center=Data.point(site)
		if p.pos.distance_to(center)<4.9:
			v.pad=i
			if site.progress<1.:
				var contested=false
				for u in agents:
					if u.team<0 and u.hp>0 and not u.building and u.pos.distance_to(center)<8:contested=true;break
				if not contested:
					site.progress=minf(1,site.progress+dt/1.65)
					if site.progress>=1:
						v.xp+=20
						callout(3)
						sound("grid")
				elif int(v.time*2)!=int((v.time-dt)*2):notify("Clear hostiles from the pad")
	if input.tap.has("swap") and v.swap<=0 and v.drop<=0:
		if v.pad<0 or v.pads[v.pad].progress<1:notify("Secure a landing pad to change hull")
		elif not v.drill or v.drill==6:
			v.change=0 if v.drill else (v.slot+1)%3
			if v.health[v.change]<=0:v.change=(v.change+1)%3
			v.swap=2.5 if profile.trees[1]>=3 else 4.
			v.invulnerable=v.swap+1.
			sound("boost")
	if v.swap>0:
		v.swap-=dt
		if v.swap<=0:
			v.health[v.slot]=p.hp
			v.shields[v.slot]=p.shield
			mount(v.change)
			v.drop=7.
			v.swap_count+=1
			award("swap","Field relay",250)
			fx(p.pos,"pulse",8.,.54)
	if input.tap.has("signal"):
		v.signal=not v.signal
		if v.mode=="escort":
			if v.signal:callout(11)
			notify("Convoy moving" if v.signal else "Convoy halted")

func ability(index):
	var id=kit.active[index] if index<2 else 0
	var spec=book.skills[id]
	if v.skills[index]>0 or v.swap>0 or p.emp>0:return
	if v.energy<spec[2]:notify("Capacitor charging");return
	if id==6 and v.jam:notify("Disable enemy radar first");return
	if id==3 and v.mode=="heist" and v.phase:notify("Core disrupts cloak");return
	v.energy-=spec[2]
	v.skills[index]=spec[1]
	sound("boost")
	match id:
		0:
			v.boost=.64
			if kit.parts[2]==11:v.heat+=16.
			v.boosted=true
			v.historical_boost=true
			if v.hull==4:v.jump=1.2
			if v.hull==7:
				pulse(p.pos,9.,3.)
				splash(p.pos,8.,95,1,1)
			if v.hull==8 and not (v.mode=="heist" and v.phase):
				spawn("mirage",p.pos,1,240,1,{"speed":0,"ttl":9.})
				v.cloak=3.
			if profile.protocol==0:
				var charge=minf(35,v.heat)
				v.heat-=charge
				p.shield+=charge
		1:v.matrix=6.
		2:v.surge=true
		3:v.cloak=15.
		4:v.repair=4.
		5:v.over=5.;v.slow=7.
		6:warning(v.reticle,7,500,1.6 if profile.trees[1]>=4 else 3.,7.,1)
		7:pulse(p.pos,13.,4.)
		8:
			for i in 3:spawn("drone",p.pos+Vector2.from_angle(i*2),1,0,0,{"role":i,"ttl":18.})
		9:spawn("mirage",p.pos+Vector2.from_angle(p.a)*4,1,270,1.,{"speed":0,"ttl":14.})
		10:
			v.scope=9.
			fx(p.pos,"pulse",42,.85)
			for u in agents:
				if u.team==-1 and p.pos.distance_to(u.pos)<42:u.acid=8.
	if index<2:notify(spec[0])

func maintain(input,dt):
	for name in ["invulnerable","scope","drop","jump","boost","cloak","over","matrix","repair","slow","radio_time","notice_time","stage_time"]:
		v[name]=maxf(0,v[name]-dt)
	v.light=maxf(0,v.light-3.4*dt)
	v.shake=maxf(0,v.shake-.9*dt)
	if v.repair>0:heal(p,p.limit*.1*dt)
	v.heat=maxf(0,v.heat-dt*(19.+v.aug[1]*4))
	v.energy=minf(100.,v.energy+dt*(8.+v.aug[1]*2))
	if v.heat>=99:v.hot=true
	if v.heat<42:v.hot=false
	if v.time-v.last_kill>7:v.streak=maxf(0,v.streak-4.*dt)
	var tier=clampi(int(v.streak*(1.35 if profile.trees[0]>=2 else 1.)/36),0,3)
	if tier>v.promotion:
		sound("grid")
		if profile.trees[0]>=3:p.shield+=35
	v.promotion=tier
	if tier>=2 and v.time-v.last_hit>5:heal(p,6*dt)
	if v.hull==3 and v.time-v.last_hit>3:p.shield=minf(160.,p.shield+dt*15.)
	if v.hull in [5,3,8]:v.history[2]+=dt
	for i in v.cool.size():v.cool[i]=maxf(0,v.cool[i]-dt)
	for i in 3:
		v.skills[i]=maxf(0,v.skills[i]-dt)
		if input.tap.has(["first","second","boost"][i]) or (i==2 and input.tap.has("accept")):ability(i)
	if v.hull==9 or v.hull==2:
		var interval=8. if v.hull==9 else 12.
		if v.time>=v.get("resupply",0.):
			v.resupply=v.time+interval
			if v.hull==9:
				for i in 2:spawn("drone",p.pos,1,76,.65,{"ttl":interval,"role":i})
			else:spawn("pill",p.pos,1,130,1,{"ttl":interval,"speed":0.,"building":true})
	if p.hp<p.limit*.25 and not v.critical:v.critical=true;callout(6)
	if p.hp>p.limit*.5:v.critical=false

func pursue(o,dest,dt,stop):
	if o.speed<=0:return
	if o.pos.distance_to(dest)<stop:
		o.vel=o.vel.move_toward(Vector2.ZERO,15*dt)
		return
	if v.time>=o.next_route:
		o.next_route=v.time+.27+rng.randf()*.28
		o.dest=dest
		if not o.air and o.pos.distance_to(dest)>5:
			var start=Vector2i(o.pos/2.)
			var end=Vector2i(dest.clamp(Vector2.ZERO,Vector2(111,111))/2.)
			var path=grid.get_point_path(start,end,true)
			if path.size()>1:o.dest=path[mini(2,path.size()-1)]
	var dir=o.pos.direction_to(o.dest)
	o.a=rotate_toward(o.a,dir.angle(),dt*3.7)
	o.vel=o.vel.move_toward(dir*o.speed,18.*dt)
	move(o,dt)

func enemy(o,dt):
	if o.kind in ["truck","vent","orbit","train","collector","home"] or v.drill:return
	if o.building and o.kind not in GUNS and o.kind not in WORKS:return
	if o.building and not v.power and o.team<0 and o.kind!="pill":return
	if o.kind in WORKS:
		if o.cd<=0 and o.team<0 and o.lock<=0 and o.pos.distance_to(p.pos)<32 and units.size()<155:
			var reinforcement=level.roster[rng.randi_range(0,3)]
			if o.kind=="helipad":reinforcement="jet"
			spawn(reinforcement,o.pos+Vector2(3,3))
			o.cd=15.
		return
	var target=p
	if o.team<0:
		if v.cloak>0 or o.get("wave",false) or o.focus>=0:
			target={}
		if o.focus>=0 and o.focus<units.size() and units[o.focus].hp>0:target=units[o.focus]
		if o.get("wave",false) and v.mode=="hold":target=unit("home")
		if v.mode=="escort":
			for j in level.refs.trucks:
				if units[j].hp>0 and units[j].pos.distance_to(o.pos)<17:target=units[j];break
		if o.pos.distance_to(p.pos)<22:
			if v.cloak<=0 and not target:target=p
			if o.next_route<=v.time:
				for friend in agents:
					if friend.team==1 and friend.uid!=0 and friend.hp>0 and o.pos.distance_to(friend.pos)<10:
						o.focus=friend.uid
						target=friend
						break
		if not target or target.hp<=0:o.focus=-1;return
	elif o.team==1:
		if o.has("role"):
			if o.role==1:heal(p,8*dt)
			elif o.role==2:v.energy=minf(100,v.energy+dt*5)
			pursue(o,p.pos+Vector2.from_angle(v.time+o.role*2.1)*3,dt,1)
		target=nearest(o.pos,-1,18)
		if not target:
			if not o.has("role"):pursue(o,p.pos,dt,4)
			return
	else:return
	var d=o.pos.distance_to(target.pos)
	var big=o.kind in ["boss","ace","prototype"]
	var reach=21. if big or o.kind in ["sniper","siege","tower","spire","prism"] else (9. if o.soft else 15.)
	if d>reach+5 and not o.hunt:
		if o.has("patrol"):
			var mark=Data.point(o.patrol)
			if o.pos.distance_to(mark)<2:
				o.patrol=o.origin
				o.origin={"x":mark.x,"y":mark.y}
			pursue(o,mark,dt,1.)
		return
	if o.team==-1 and target.uid==0 and v.cloak>0:return
	if d<15 and o.team==-1:v.detected=true
	if not o.building and not o.has("role"):
		var dest=target.pos
		if o.uid%3==1 and d>13 and not big:dest+=Vector2.from_angle(o.uid)*4.
		pursue(o,dest,dt,reach*(.42 if big else .55))
	var aim=target.pos+target.vel*minf(.55,d/30.)
	o.t=rotate_toward(o.t,o.pos.angle_to_point(aim),dt*(1.4 if big else 3.8))
	if d>reach or o.cd>0 or abs(angle_difference(o.t,o.pos.angle_to_point(aim)))>.32:return
	var w={"tank":1,"tower":1,"aa":6,"jet":6,"sniper":4,"lancer":10,"prism":10,"spire":11,
		"bearer":11,"siege":7,"scorch":9,"flame":9,"boss":1,"ace":2,"prototype":14+v.f}.get(o.kind,0)
	var damage=34. if big else (20. if o.building or w==1 else 9.)
	o.cd=(1.7 if big else (2.1 if o.building or w==1 else 1.33))+rng.randf()*.49
	if v.mode=="endless":damage*=1.+minf(.8,v.wave*.052)
	if w==7:warning(aim,7,49,1.9,3.75,o.team)
	elif w==4 or w==16:warning(aim,w,40,1.45,3.,o.team)
	else:launch(o,w,damage,aim)
	if big and v.stage==3:o.cd*=.64

func update_units(dt):
	var count=units.size()
	for i in count:
		var o=units[i]
		if o.hp<=0:continue
		o.cd-=dt
		o.recoil=maxf(0.,o.recoil-dt*4.5)
		o.flash=maxf(0.,o.flash-dt)
		if o.emp>0:o.emp=maxf(0.,o.emp-dt)
		if o.lock>0:
			o.lock-=dt
			if o.lock<=0 and o.building:o.team=-1
		if o.acid>0:o.acid-=dt
		if o.burn>0:
			o.burn-=dt
			if o.burn>0:hit(o,dt*8,1,-1,p.pos)
		if o.fuse>0:
			o.fuse-=dt
			if o.fuse<=0:
				o.hp=0
				restore_grid=true
				if o.kind=="fuel":splash(o.pos,4.8,146,1,1,true)
				else:splash(o.pos,9,164,1,1)
		if i==0 or o.hp<=0:continue
		if o.ttl>=0:
			o.ttl-=dt
			if o.ttl<=0:o.hp=0;continue
		var d=o.pos.distance_to(p.pos)
		if o.kind=="crate" and d<2.2:
			o.hp=0
			if 3 not in v.contracts:heal(p,100)
			v.cash+=55
			sound("ping")
		if o.kind=="crystal" and d<6 and kit.parts[1]==7:heal(p,10*dt)
		if o.kind in ["mine","gridmine"] and d<1.7 and not p.air and v.hull not in [3,8] and not v.jump:
			o.hp=0
			if o.kind=="gridmine":p.emp=2.6
			if kit.parts[0]!=1:hit(p,64,-1,8,o.pos)
			fx(o.pos,"blast",1.65)
		if o.kind=="train":
			if v.derailed:
				o.a=o.pos.angle_to_point(unit("factory").pos)
				o.pos=o.pos.move_toward(unit("factory").pos,dt*16)
				if o.pos.distance_to(unit("factory").pos)<2:
					o.hp=0
					splash(o.pos,9,525,1,1)
			else:o.pos.x=105 if o.pos.x<9 else o.pos.x-dt*5.
		if o.team<0 and d<o.r+p.r and not p.air and not o.building and not o.air and (v.boost>0 or (o.soft and p.vel.length()>4.)):
			hit(o,dt*(620 if profile.trees[0]>=4 else 310),1,-1,p.pos)
		if o.hp>0 and o.team!=0 and o.emp<=0:enemy(o,dt)
	if restore_grid:route_grid()
