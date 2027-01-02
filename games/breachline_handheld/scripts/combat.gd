extends "res://scripts/theater.gd"

const REACH=[17,26,21,11,30,19,26,26,3,10,18,17,18,28,23,15,19]
const EXPLOSIVE=[1,2,5,6,7,8,13,14,16]

func protected(o):
	if v.drill and o.uid==ref("gate"):return true
	if o.uid==ref("main"):
		if v.mode=="siege":return v.phase<3
		if v.mode=="battery":return v.clock<=0
		if v.mode=="heist":return true
	if o.uid in [ref("intel"),ref("depot")]:return true
	if o.uid==ref("boss"):
		if v.stage_time>0:return true
		for i in level.refs.get("wards",[]):
			if units[i].hp>0:return true
	if o.uid==ref("prize"):
		if v.f==0:return v.power
		for i in level.refs.get("screen",[]):
			if units[i].hp>0:return true
	return false

func aim(input,dt):
	var dir:Vector2=input.aim
	var manual=dir.length()>.08
	var axis=Vector2(dir.x,dir.y/.66).rotated(-ROT)
	var forward=axis.normalized() if manual else Vector2.from_angle(p.t)
	var best=INF
	var choice=-1
	var reach=REACH[kit.guns[2 if v.hull==4 and kit.guns[2]>=0 else 0]]
	if input.alt:reach=maxi(reach,21)
	for o in agents:
		if o.team!=-1 or o.hp<=0 or hidden(o) or protected(o):continue
		var d=p.pos.distance_to(o.pos)
		if d>maxi(reach,21)+o.r:continue
		var dot=forward.dot(p.pos.direction_to(o.pos))
		if manual and (not profile.prefs.snap or dot<.957):continue
		var score=d+(1.-dot)*(75. if manual else 2.)-(1.8 if v.aim==o.uid else 0.)
		if o.building and o.kind not in GUNS:score+=7.
		if o.kind in ["vent","orbit","boss","prototype","ace","truck"] or o.pos.distance_squared_to(v.goal)<1.:score-=11.
		if o.uid in level.refs.get("screen",[]):score-=13.
		if score<best:best=score;choice=o.uid
	v.aim=choice
	v.reticle=p.pos+forward*(lerpf(7.,21.,minf(1,dir.length())) if manual else 16.)
	if choice>=0:
		var target=units[choice]
		var travel=p.pos.distance_to(target.pos)/48.
		v.reticle=target.pos+target.vel*travel
		forward=p.pos.direction_to(v.reticle)
	p.t=rotate_toward(p.t,forward.angle(),dt*(9.8 if v.hull!=6 else 7.))
	if input.tap.has("auto"):
		v.automatic=not v.automatic
		notify("Auto fire on" if v.automatic else "Auto fire off")
	if v.charge>0:
		v.charge-=dt
		if v.charge<=0:launch(p,4,book.weapons[4].damage,v.reticle)
	if p.emp>0 or v.swap>0 or v.repair>0 or v.hot or input.hack:return
	var quiet=v.cloak>0
	if v.mode=="listen":
		for node in v.nodes:
			if not node.done and p.pos.distance_squared_to(Data.point(node))<29:quiet=true
	var assisted=v.automatic or (manual and profile.prefs.aim_fire)
	var lined=absf(angle_difference(p.t,forward.angle()))<.22
	for j in kit.guns.size():
		var w=kit.guns[j]
		if w<0 or v.cool[j]>0:continue
		var alt=Data.alternate(v.hull,j)
		var direct=input.alt if alt else input.fire
		if not direct and (not assisted or alt or w==8 or quiet or not lined or choice<0 or p.pos.distance_to(units[choice].pos)>REACH[w]+units[choice].r):continue
		var spec=book.weapons[w]
		var tuning=profile.mods[w]
		if w==10 and v.energy<2:continue
		v.cool[j]=spec.delay*(.8 if 0 in tuning else 1.)*(.52 if v.over>0 else 1.)*(.84 if v.promotion else 1.)
		if v.over<=0:v.heat+=spec.cost
		if w==10:v.energy-=1.7
		v.cloak=0.
		v.last_shot=v.time
		v.history[0 if w in EXPLOSIVE else 3]+=1
		v.usage[w]+=1
		var damage=spec.damage*(1.+.2*v.aug[0])*(1.3 if 2 in v.contracts else 1.)
		if w==4:
			v.charge=.48
			sound("charge")
		elif w==2:
			for k in 6:v.salvos.append([k*.08,damage])
			v.rockets=true
		else:launch(p,w,damage,v.reticle)

func launch(o,w,damage,dest):
	var player=o.uid==0
	var angle=o.t
	var dir=Vector2.from_angle(angle)
	var reach=REACH[w]
	var pos=o.pos+dir*minf(2.4,o.r+.73)
	o.recoil=1.
	var tone="shot"
	if w in [1,7,13,14,16]:tone="cannon"
	if w==0:tone="mg"
	if w in [10,11,12]:tone="beam"
	if w==4:tone="rail"
	if player or p.pos.distance_to(o.pos)<17:sound(tone)
	if player:
		fx(pos,"muzzle",.85,.095)
		v.shake=maxf(v.shake,.093 if w in [1,4,7,13,14] else .022)
	if w==8:
		v.shots.append(projectile(o,w,o.pos,Vector2.ZERO,damage,80))
		return
	if w in [7,13,16]:
		warning(dest,w,damage,1.5 if w==16 else 1.1,5.3,o.team)
		return
	if w in [4,10,11,12]:
		var end=o.pos+dir*reach
		var victims=[]
		for other in agents:
			if other.hp<=0 or other.team!=-o.team:continue
			var delta=other.pos-o.pos
			if delta.length()<=reach and dir.dot(delta)>0 and abs(dir.cross(delta))<other.r+1.2:victims.append(other)
		victims.sort_custom(func(a,b):return o.pos.distance_squared_to(a.pos)<o.pos.distance_squared_to(b.pos))
		if w==4:
			for u in victims:hit(u,damage,o.team,w,o.pos)
		elif victims:
			var victim=victims[0]
			end=victim.pos
			if w==10 and player:
				v.prism=minf(4.,v.prism+.21) if v.focus==victim.uid else 1.
				v.focus=victim.uid
				damage*=v.prism
			hit(victim,damage,o.team,w,o.pos)
			if w in [11,12]:
				victim.emp=1.7
				if w==12:o.shield=minf(200,o.shield+damage*.15)
				var jumps=0
				for other in agents:
					if other.uid!=victim.uid and other.team==-o.team and other.hp>0 and other.pos.distance_to(end)<8 and jumps<3:
						other.emp=1.4
						hit(other,damage*.66,o.team,w,end)
						fx(end,"arc",1,.25,other.pos)
						jumps+=1
		fx(pos,"arc" if w!=4 else "rail",1,.17,end)
		return
	var velocity=48. if player else 20.
	if w in [2,6]:velocity=30.
	if w==0:velocity=60. if player else 26.
	if w in [3,9]:velocity=23.
	var count=5 if w==15 else (3 if w==9 else 1)
	if player and 2 in profile.mods[w]:
		for other in agents:
			if other.soft and other.team<0 and other.hp>0 and other.pos.distance_to(p.pos)<13:
				dir=p.pos.direction_to(other.pos)
				break
	for j in count:
		var offset=(j-(count-1)*.5)*.12
		if w==2:offset+=rng.randf_range(-.061,.061)
		if player and kit.parts[0]!=2 and p.vel.length()>6:offset+=rng.randf_range(-.025,.025)
		v.shots.append(projectile(o,w,pos,dir.rotated(offset)*velocity,damage/count if w==9 else damage,reach/velocity))

func projectile(o,w,pos,vel,dmg,life):
	return {"pos":pos,"vel":vel,"life":life,"d":dmg,"w":w,"team":o.team,"owner":o.uid,"target":-1,"fuse":-1.}

func warning(pos,w,damage,delay,r,team=-1):
	v.warnings.append({"pos":pos,"w":w,"d":damage,"life":delay,"max":delay,"r":r,"team":team})
	if team<0 and pos.distance_to(p.pos)<11:sound("warn")

func pulse(pos,radius,duration):
	for u in agents:
		if u.team<0 and u.hp>0 and u.pos.distance_to(pos)<radius:u.emp=maxf(duration,u.emp)
	fx(pos,"pulse",radius,.48)

func splash(pos,radius,damage,team,w,both=false):
	for u in units:
		if u.hp<=0 or (u.team==team and not both) or u.kind in ["cliff","crate"]:continue
		var d=maxf(0,u.pos.distance_to(pos)-u.r)
		if d>=radius:continue
		var amount=damage*(1.-.68*d/radius)
		# Neighboring fuel tanks count as one blast against the pilot.
		if both and u.uid==0:
			if v.time<v.get("fuel_grace",0.):continue
			v.fuel_grace=v.time+.82
			amount*=.32
		hit(u,amount,team,w,pos)
	if pos.distance_to(p.pos)<28:
		fx(pos,"blast",radius*.68)
		sound("blast")

func ordnance(dt):
	for k in range(v.salvos.size()-1,-1,-1):
		var rocket=v.salvos[k]
		rocket[0]-=dt
		if rocket[0]<=0:
			launch(p,2,rocket[1],v.reticle)
			v.salvos.remove_at(k)
	for k in range(v.warnings.size()-1,-1,-1):
		var b=v.warnings[k]
		b.life-=dt
		if b.w==16:
			for u in agents:
				if u.team==-b.team and not u.building and u.pos.distance_to(b.pos)<8:u.pos=u.pos.move_toward(b.pos,dt*8)
		if b.life>0:continue
		v.warnings.remove_at(k)
		splash(b.pos,b.r,b.d,b.team,b.w)
		if b.w==13:
			for j in 3:v.shots.append(projectile(p,8,b.pos+Vector2.from_angle(j*2.1)*2,Vector2.ZERO,90,55))
		if b.w==-2 and p.pos.distance_to(b.pos)<b.r:p.emp=1.6
	for k in range(v.shots.size()-1,-1,-1):
		var b=v.shots[k]
		b.life-=dt
		if b.team<0 and v.matrix>0 and b.pos.distance_to(p.pos)<6:
			fx(b.pos,"spark",.76,.23)
			v.shots.remove_at(k)
			continue
		if b.fuse>=0:
			b.fuse-=dt
			b.pos=units[b.target].pos
			if b.fuse<=0:
				splash(b.pos,4,b.d*1.9,b.team,b.w)
				v.shots.remove_at(k)
			continue
		if b.w==6:
			var other=nearest(b.pos,-b.team,15)
			if other:b.vel=b.vel.rotated(clampf(angle_difference(b.vel.angle(),b.pos.angle_to_point(other.pos)),-dt*5,dt*5))
		b.pos+=b.vel*dt
		var struck={}
		for u in units:
			if u.hp<=0 or u.team==b.team or u.uid==b.owner:continue
			if not u.team and u.kind not in ["wall","fuel","crystal","bridge","dam","cliff"]:continue
			if b.w==8 and u.team!=-b.team:continue
			if u.kind in ["bridge","dam"] and not (b.w in EXPLOSIVE and b.team==1 and v.mode=="ambush"):continue
			if u.pos.distance_squared_to(b.pos)>pow(u.r+(1.4 if b.w in [5,8] else .36),2):continue
			struck=u
			break
		if struck:
			if b.w in [1,2,5,6,8]:splash(b.pos,4. if b.w==8 else 2.55,b.d,b.team,b.w)
			else:
				hit(struck,b.d,b.team,b.w,units[b.owner].pos)
				if b.w==14:
					b.fuse=.9
					b.target=struck.uid
					continue
			if b.w==5:
				for missile in v.shots:
					if missile.team!=b.team and missile.pos.distance_to(b.pos)<4:missile.life=0
		if struck or b.life<=0:v.shots.remove_at(k)

func nearest(pos,team,reach):
	var best={}
	for u in agents:
		if u.hp<=0 or u.team!=team:continue
		var d=pos.distance_to(u.pos)
		if d<reach:best=u;reach=d
	return best

func hit(o,amount,team,w,source):
	if o.hp<=0 or protected(o) or o.kind=="cliff" or (o.uid==0 and v.invulnerable>0):return
	if o.kind=="crystal" and w not in EXPLOSIVE:return
	if o.kind=="fuel" and o.fuse>0:return
	if o.kind=="fuel" and w in EXPLOSIVE and o.pos.distance_to(source)>1:
		o.fuse=.42
		return
	if o.uid==0:
		var side=Vector2.from_angle(p.a).dot(p.pos.direction_to(source))
		var sloped=kit.parts[1]==5
		if side>.64:amount*=.31 if sloped else .5
		elif side<-.64:amount*=2.2 if sloped else 1.75
		if kit.parts[1]==6:amount*=.58 if w in EXPLOSIVE else 1.23
		if v.surge and amount>24:
			v.surge=false
			splash(p.pos,6,amount,1,1)
			return
		v.last_hit=v.time
		v.hit_angle=p.pos.angle_to_point(source)
		v.shake=.19
		sound("hit")
	elif o.team<0:
		if team==1 and profile.trees[0]>=1 and not (o.building or o.air or o.soft or w in [11,12]):
			if Vector2.from_angle(o.a).dot(o.pos.direction_to(source))<-.64:
				amount*=1.35
				fx(o.pos,"spark",1.6,.28)
		if o.kind=="ace" and profile.aces[v.f]==w+1:amount*=.42
		if o.acid>0:amount*=1.42
		if w>=0:
			if 1 in profile.mods[w] or w==9:o.burn=2.2
			if 3 in profile.mods[w]:o.emp=.6
		if w==3:o.acid=8.
		if w==0:amount*=1.65 if o.soft or o.shield>0 else .68
	if o.shield>0 and w not in [11,12]:
		var absorbed=minf(o.shield,amount)
		o.shield-=absorbed
		amount-=absorbed
	o.flash=.11
	o.hp=maxf(0,o.hp-amount)
	if o.pos.distance_squared_to(p.pos)<730:fx(o.pos,"spark",minf(1.6,o.r),.19)
	if o.hp>0:return
	if o.uid==0:
		if profile.protocol==6 and not v.phoenix:
			v.phoenix=true
			p.hp=p.limit*.35
			v.invulnerable=4.
			pulse(p.pos,12,3)
			notify("Phoenix   /   Reactor restored")
		elif profile.trees[2]>=2 and not v.rebound:
			v.rebound=true
			p.hp=p.limit*.21
			v.invulnerable=2.
			notify("Second wind")
		else:v.reason="Hull breached by "+book.weapons[w].name if w in range(17) else "Hull breached"
		return
	if o.solid or o.kind in ["bridge","dam"]:restore_grid=true
	if o.kind=="fuel":splash(o.pos,4.8,146,team,1,true)
	if o.pos.distance_squared_to(p.pos)<900:
		fx(o.pos,"blast",clampf(o.r*1.2,.64,3.))
		sound("blast")
	if o.team<0 and team==1 and not o.get("fake",false):
		v.cash+=roundi((80 if o.building else 44)*(1.3 if profile.trees[2]>0 else 1.))
		v.xp+=42 if o.building else 21
		v.kills+=1
		v.streak+=18 if v.time-v.last_kill<3. else 11
		v.last_kill=v.time
		if profile.protocol==4 and v.kills%4==0:
			v.energy=minf(100.,v.energy+35.)
			pulse(p.pos,10,2)
		if o.kind in ["lab","ace","boss"]:v.plans+=2
		if o.kind in ["ace","boss"] or (o.uid==ref("main") and v.contracts.size()>=2):
			var exotic=12 if 12 not in profile.gear and 12 not in v.loot else 13
			if exotic not in v.loot:v.loot.append(exotic)
			notify(book.weapons[exotic].name+" recovered")
		if 2 in v.contracts and not o.building:warning(o.pos,1,38,.2,3)
		if 3 not in v.contracts and rng.randf()<.105:spawn("crate",o.pos,0,12,.68)
