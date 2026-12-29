extends SceneTree

# Deterministic combat labs. Set up the encounter, then use only flight
# inputs and hull powers. A tow services the hull, so measure before respawn.
const Flight = preload("res://scripts/flight.gd")
const Profile = preload("res://scripts/profile.gd")
const UNITS = ["Shrike","Refit","Bastion","Eclipse","Mythic"]
const DT = 1./120.
var failures:=0
var samples:=0

func check(ok: bool,reason: String):
	if ok: return
	printerr("FAILED ",reason)
	failures+=1

func loadout(tier: int) -> Flight:
	var f:=Flight.new()
	var p:=f.pilot
	var a:=f.galaxy
	for id in range(1,49): a.d.flags[id]=126
	p.ship=[0,0,3,7,7][tier]
	p.weapon=0 if tier==0 else 1
	p.mod=[0,0,1,5,5][tier]
	if tier: p.fitted=[3]
	if tier>=2: p.fitted.append(6)
	if tier: p.owned.append_array([1,3])
	if tier>=2: p.owned.append_array([6,p.HULL_ITEM[p.ship]])
	a.d.research.fill([0,0,2,4,6][tier])
	a.d.standing.fill([0,0,4,12,20][tier])
	a.d.relic=[0,0,1,2,7][tier]
	for r in 6:
		for k in [0,0,0,3,8][tier]:
			var id: int=49+r*8+k
			a.d.echoes[id-48]=true
			a.d.echoes[id]=true
			a.d.flags[id]=126
			a.d.mythic[id-49]=tier==4 or k==0
	a.recount()
	f.service()
	return f

func fly(f: Flight,style: int,frame: int,held: Dictionary):
	# The fourth pilot corrects its aim every 100 ms with a small steering
	# error. It cannot make frame-perfect trigger or missile decisions.
	if style==3 and frame%12!=0:
		f.step(DT,held.stick,held.dodge,held.brake,false,held.fire,held.missile)
		return
	if f.target>=0 and f.pilot.ship in [3,7] and f.drive.cooldown<=0:
		f.drive.activate(f,Vector2.ZERO)
	var stick:=Vector2.ZERO
	var fire:=false
	var brake:=false
	if f.target>=0:
		var local:=f.basis.inverse()*f.solution(f.target)
		var angle:=Vector2(atan2(local.x,-local.z),atan2(-local.y,Vector2(local.x,local.z).length()))
		if style==3: angle+=Vector2(sin(f.time*3.5),cos(f.time*4.2))*.024
		stick=(angle*6.).limit_length()
		if stick.length()>.12: stick=stick.normalized()*sqrt(stick.length())
		fire=angle.length()<.065 and local.length()<f.pilot.gun_range() and f.heat<82.
		brake=local.length()<116.
	var dodge: Vector2=Vector2(sin(f.time*2.1),cos(f.time*1.75))*[0.,.31,.65,.28][style]
	var ready: bool=frame>=[72,42,12,72][style]
	var missile:=ready and f.lock>=1. and f.missile_delay<=0
	if not ready:
		stick=Vector2.ZERO
		fire=false
	if style==3:
		held.stick=stick
		held.dodge=dodge
		held.brake=brake
		held.fire=fire
		held.missile=missile
	f.step(DT,stick,dodge,brake,false,fire,missile)

func encounter(id: int,site: int,tier: int,threat:=0) -> Flight:
	var f:=loadout(tier)
	var a:=f.galaxy
	a.d.threat=threat
	a.d.echoes[id-48 if id>48 else id]=true
	a.d.flags[id]=62
	if id>48:
		a.d.mythic[id-49]=false
		a.d.echoes[id]=false
	check(a.jump(f,id),"jump to "+str(id))
	f.pos=a.points[site]+Vector3.BACK*a.stop(site)
	f.invulnerable=0.
	f.interact()
	check(a.busy() and (site!=6 or a.d.event.kind=="warden"),"start at "+str(id))
	return f

func trial(id: int,site: int,tier: int,style: int,threat:=0) -> Dictionary:
	samples+=1
	var f:=encounter(id,site,tier,threat)
	var a:=f.galaxy
	var total:=0.
	for e in f.enemies: total+=e.hp
	var lowest:=f.hull+f.shield
	var health:=lowest
	var lost:=0.
	var held:={}
	for i in 120*110:
		var before:=f.hull+f.shield
		fly(f,style,i,held)
		if f.docked: break
		lost+=maxf(0.,before-f.hull-f.shield)
		lowest=minf(lowest,f.hull+f.shield)
		if not a.busy(): break
	return {"win":a.has(id,site),"time":f.time,"min":0. if f.docked else lowest/health,"lost":lost,"pool":total}

func matrix():
	for style in [1,0,2]:
		print("Pilot ",style," seconds / minimum % / damage. X means lost. ",UNITS)
		for area in [[1,4],[2,6],[17,4],[17,6],[41,4],[41,6],[49,6],[91,6],[55,6],[64,6],[70,6],[79,6],[88,6],[94,6],[94,6,5]]:
			var threat: int=area[2] if area.size()==3 else 0
			var line:="%02d %d T%d  "%[area[0],area[1],threat]
			for tier in 5:
				var b:=trial(area[0],area[1],tier,style,threat)
				line+="%s%4.1f/%3d/%3d   "%[" " if b.win else "X",b.time,roundi(b.min*100.),roundi(b.lost)]
			print(line)

func balance():
	# Use wide guardrails. The exact path and number of hits will vary.
	var easy:=trial(1,4,0,0)
	check(easy.win and easy.min>.3 and easy.time<25,"starter can clear Ilex without strafing")
	var first:=trial(2,6,0,1)
	check(first.win and first.time>6 and first.min>.15,"first Warden is survivable")
	var mid:=trial(17,6,1,1)
	check(mid.win and mid.time>6,"a shield and rail lance reach the middle regions")
	var late:=trial(41,6,2,1)
	var master:=trial(41,6,4,1)
	check(late.win and late.min>.1,"mid-career Bastion can complete late story combat")
	check(master.win and master.time>5 and master.time<late.time,"upgrades retain a real advantage")
	check(master.pool>late.pool and master.pool<late.pool*2.1,"bounded armour response")
	var deep:=trial(91,6,3,1)
	check(deep.win and deep.min>.1 and deep.time>8,"ordinary late Veil Warden")
	var strongholds:=[]
	var a:=Flight.new().galaxy
	for id in range(1,97):
		if a.stronghold(id): strongholds.append(id)
	check(strongholds==[55,64,70,79,88,94],"exactly one optional stronghold in each hidden region")
	for id in strongholds:
		var stock:=trial(id,6,0,1)
		var geared:=trial(id,6,4,1)
		check(is_equal_approx(stock.pool,geared.pool),"fixed sentry armour "+str(id))
		check(not stock.win and geared.win and geared.time>8,"return after investing at "+str(id))
		if id==94: check(geared.min>.06 and geared.min<.85,"final challenge leaves room for mistakes")
	var expert:=trial(94,6,4,2,5)
	check(expert.win and expert.time>15,"maximum Threat remains beatable")

func stronghold():
	var f:=encounter(94,6,2)
	var a:=f.galaxy
	check(f.target==1 and a.sentries(f)==2 and a.risk(f,6)=="OUTMATCHED","sentry targeting and risk")
	var hp: float=f.enemies[0].hp
	f.wound(0,100.)
	check(is_equal_approx(f.enemies[0].hp,hp-25.),"shield mitigates damage")
	f.wound(1,10000.)
	var store:=Profile.new()
	var restored:=Flight.new()
	check(store.save(f) and store.restore(restored),"stronghold reload")
	f=restored
	a=f.galaxy
	check(a.sentries(f)==1 and a.d.event.kind=="warden","one sentry remains")
	f.wound(2,10000.)
	check(a.sentries(f)==0 and a.d.event.timer>3.,"shield disruption window")
	f.wound(0,100.)
	check(is_equal_approx(f.enemies[0].hp,hp-125.),"full damage after disruption")
	for i in 240: f.step(DT,Vector2.ZERO,Vector2.ZERO,true,false,false,false)
	check(f.shots.is_empty(),"disruption prevents new shots")
	a.abandon(f,"")
	check(a.d.prisms==0 and not a.has(94,6) and not a.busy(),"withdraw without losing access")
	for run in 2:
		f.pos=a.points[6]+Vector3.BACK*a.stop(6)
		f.interact()
		for i in [1,2,0,3,4]: f.wound(i,10000.)
		f.step(DT,Vector2.ZERO,Vector2.ZERO,true,false,false,false)
		check(a.d.prisms==4 and a.has(94,6),"first-clear reward is paid once")

func progression():
	var f:=loadout(1)
	var armour:=f.pilot.opposition()
	f.pilot.credits+=50000
	f.pilot.rep+=50
	for i in [0,1,4,6,7]: f.galaxy.d.research[i]=6
	f.pilot.fitted=[8]
	check(f.pilot.opposition()==armour,"trade, mining and defensive investment cannot buff enemies")
	var first:=loadout(0)
	first.op.begin(first,1)
	f=loadout(0)
	f.op.record.escapes[0]=9
	f.op.begin(f,1)
	check(f.enemies[0].hp==first.enemies[0].hp and f.enemies[2].hp==0,"losses do not stack rival difficulty")
	var rematch:=loadout(0)
	rematch.op.record.wins[0]=3
	rematch.op.begin(rematch,1)
	check(rematch.enemies[0].hp>first.enemies[0].hp and rematch.enemies[2].hp>0,"victories increase rival challenge")
	var waves:=[]
	for n in [0,2,6,10,30]:
		var wave:=loadout(3)
		wave.op.begin(wave,5)
		wave.op.m.waves=n
		wave.enemies[0].reload=0.
		wave.op.fly_enemy(wave,0,DT)
		waves.append(wave.shots.front().damage)
	check(waves[0]==waves[1] and waves[1]<waves[2] and waves[2]<waves[3] and waves[3]==waves[4],"survival ramp and ceiling")

func delayed_input():
	for area in [[1,4,0],[2,6,0],[2,6,1],[17,4,1],[17,6,2],[41,4,2],[41,6,3]]:
		var b:=trial(area[0],area[1],area[2],3)
		check(b.win,"delayed corrections with appropriate equipment "+str(area))
		print("Delayed inputs ",area," ",b.win," %.1f s, %d%% low"%[b.time,roundi(b.min*100.)])

func _initialize():
	var scratch:=OS.get_environment("SABLE_TEST_ROOT")
	if scratch.is_empty() or not OS.get_user_data_dir().begins_with(scratch+"/"):
		quit(2)
		return
	balance()
	stronghold()
	progression()
	delayed_input()
	if "--matrix" in OS.get_cmdline_user_args(): matrix()
	if not failures: print("Difficulty check passed, ",samples," simulated engagements")
	quit(int(failures>0))
