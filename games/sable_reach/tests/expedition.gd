extends SceneTree

const Flight=preload("res://scripts/flight.gd")
const Profile=preload("res://scripts/profile.gd")
const Pilot=preload("res://tests/sortie_pilot.gd")
const Combat=preload("res://tests/pilot.gd")
var f:=Flight.new()
var failed:=0

func check(ok: bool,detail: String):
	if not ok:
		failed+=1
		printerr("FAILED ",detail," star ",f.galaxy.current()," event ",f.galaxy.d.event.kind," t ",f.time)

func reload_ship():
	var save:=Profile.new()
	check(save.save(f),"save")
	var fresh:=Flight.new()
	if not save.restore(fresh):
		check(false,"restore")
		return
	for key in ["id","flags","research","standing","contracts","visits","ports","notice","origin","alloy","science"]:
		check(f.galaxy.d[key]==fresh.galaxy.d[key],"restore "+key)
	var now:=f.galaxy.d.event as Dictionary
	var restored:=fresh.galaxy.d.event as Dictionary
	check(is_equal_approx(now.clock,restored.clock) and now.kind==restored.kind and now.step==restored.step,"resume job")
	check(f.pos==fresh.pos,"restore position")
	f=fresh

func tick(firing:=false):
	f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,firing,false)

func arrive(id: int) -> bool:
	f.plot(id)
	for j in 120*82:
		tick()
		if f.vel.length()<3 and f.pos.distance_to(f.site())<f.galaxy.reach(id): return true
		if f.docked: return false
	print("Route gap ",f.pos.distance_to(f.site())," velocity ",f.vel)
	return false

func align_beam(at: Vector3,work: bool):
	var local: Vector3=f.basis.inverse()*(at-f.pos)
	var angle:=Vector2(atan2(local.x,-local.z),atan2(-local.y,Vector2(local.x,local.z).length()))
	var stick: Vector2=(angle*13.).limit_length()
	if stick.length()>.02: stick=stick.normalized()*sqrt(stick.length())
	f.step(f.STEP,stick,Vector2.ZERO,true,false,work and angle.length()<.063,false)

func mine():
	f.auto=false
	var best:=-1
	var near:=1000.
	for i in 6:
		var gap:=f.ore_at(i).distance_to(f.pos)
		if gap<near:
			best=i
			near=gap
	for j in 260: align_beam(f.ore_at(best),false)
	var id:=f.prospect()
	if id<0:
		check(false,"align ore")
		return
	for j in 200:
		f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,true,false,true,false)
		if f.pressure>=f.window(id).x+.04: break
	f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,true,false,false,false)

func fly_job(id: int,save:=false) -> bool:
	if not arrive(id):
		check(false,"approach "+str(id))
		return false
	if id==1: mine()
	else:
		f.interact()
		check(f.galaxy.busy(),"start "+str(id))
		if not f.galaxy.busy(): return false
		check(not f.galaxy.jump(f,0) and not f.op.begin(f,1),"protect live job")
		for i in 120*110:
			if not f.galaxy.busy(): break
			if i==125 and save: reload_ship()
			match f.galaxy.d.event.kind:
				"beam","lock": align_beam(f.galaxy.beam_point(f),true)
				"patrol","warden": Combat.combat(f,f.STEP)
				"dash","race":
					var aim:=f.galaxy.objective()-f.pos
					Pilot.point(f,aim,aim.length()>133. and aim.z<0)
				"tow":
					var offset:=f.galaxy.PORT-f.pos
					var lead:=offset+Vector3.UP*clampf((offset.length()-370.)*.62,0.,300.)
					Pilot.point(f,lead,lead.normalized().dot(-f.basis.z)>.91)
	var complete:=f.galaxy.has(f.galaxy.current(),id)
	if not complete: print("Outcome ",f.message," at ",f.pos," step ",f.galaxy.d.event.step)
	check(complete,"complete "+str(id))
	return complete

func follow_signal() -> bool:
	var a:=f.galaxy
	a.seek(f)
	for i in 120*55:
		f.focus=true
		if f.pos.distance_to(a.secret)<=237.: break
		if i==240: f.cruise=true
		tick()
	f.focus=false
	if not a.recover_echo(f):
		check(false,"unreachable signal from job")
		return false
	if not a.deep(): return true
	for i in 120*36:
		if not a.busy(): break
		tick(a.aligned())
	check(a.d.reveal and a.grade(a.current())==1,"clean astrolabe recovery")
	a.d.reveal=false
	return not failed

# Fly the first ship unlock from a fresh start without seeding any finds,
# paying out jobs directly, teleporting, or using upgraded gear.
func veil_career():
	f=Flight.new()
	for star in [1,2,3]:
		check(f.galaxy.jump(f,star),"reach source")
		if not follow_signal(): return
		check(f.galaxy.jump(f,star+48),"cross the Veil")
		if not fly_job(f.galaxy.lead()): return
		if not follow_signal(): return
		if star==1:
			check(f.galaxy.hunt()==2,"first hunt")
			if not fly_job(2): return
			check(f.galaxy.d.hunts==1 and f.galaxy.d.prisms==3,"repeat survey earns prism")
		if star==2:
			for site in [1,2,6]:
				if not fly_job(site): return
		if not arrive(0):
			check(false,"hidden port")
			return
		f.interact()
		check(f.docked,"dock in hidden orbit")
		if star==2:
			f.galaxy.forge(50)
			# The second survey also matches the rotating hunt on Votive.
			check(f.galaxy.grade(50)==3 and f.galaxy.d.hunts==2 and f.galaxy.d.prisms==2,"earn first Mythic")
		if star==3:
			f.pilot.trade(13)
			f.service()
			check(f.pilot.ship==6 and f.galaxy.finds==3,"claim first discovery hull")
		reload_ship()
		f.launch()
	check(f.galaxy.jump(f,0) and f.pilot.ship==6 and f.galaxy.power[0]==5,"fly Kite home")
	print("Kite career in %.1f s, "%f.time,f.pilot.credits," CR, ",f.pilot.kills," kills")

func campaign():
	f=Flight.new()
	check(not f.galaxy.jump(f,9),"locked")
	var initial:=f.enemies.duplicate(true)
	for zone in 6:
		for order in 2:
			var slot:=posmod((0 if order==0 else 2)-zone*2,3)
			var id:=1+slot+8*zone
			check(f.galaxy.jump(f,id),"campaign jump")
			for site in [1,2,5,6]:
				if not fly_job(site,zone==0): return
			if order:
				check(f.galaxy.d.notice==zone and f.galaxy.chapter()==zone+1,"unlock chapter")
				reload_ship()
				f.galaxy.d.notice=-1
			if not arrive(0):
				check(false,"return to port")
				return
			f.interact()
			check(f.docked and f.pilot.cargo==0,"trade minerals")
			f.galaxy.workshop(f.pilot,7 if order else 4)
			f.launch()
		print("Chapter ",zone+1," at %.1f s, "%f.time,f.pilot.credits," CR, upgrades ",f.galaxy.d.research)
	check(f.galaxy.chapter()==6 and f.pilot.kills==0,"peaceful finish")
	check(f.galaxy.jump(f,0) and f.enemies==initial,"restore home patrol")
	reload_ship()
	check(f.galaxy.vaults()==12 and f.galaxy.d.standing[0]>0,"campaign persists")

func combat_and_tow():
	for site in [3,4,6]:
		f=Flight.new()
		f.galaxy.jump(f,2)
		if site==6:
			f.galaxy.d.flags[2]=14
			f.pilot.weapon=1
			f.pilot.ship=3
			f.service()
		fly_job(site,true)
	f=Flight.new()
	f.galaxy.jump(f,2)
	f.pos=f.galaxy.points[3]+Vector3.BACK*111.
	f.interact()
	f.galaxy.d.event.left=.001
	tick()
	check(not f.galaxy.busy() and not f.galaxy.has(2,3),"tow expiration")
	f.pos=f.galaxy.points[4]+Vector3.BACK*146.
	f.interact()
	f.hull=0.
	tick()
	check(f.docked and not f.galaxy.busy() and f.pilot.losses==1,"frontier rescue")
	f.launch()
	f.op.begin(f,2)
	tick()
	reload_ship()
	f.op.leave(f)
	check(f.outer() and f.galaxy.current()==2,"dispatch returns abroad")

func discoveries():
	f=Flight.new()
	f.galaxy.d.flags.fill(126)
	for star in range(1,49):
		var a:=f.galaxy
		a.jump(f,star)
		a.seek(f)
		for i in 120*45:
			f.focus=true
			if f.pos.distance_to(a.secret)<240: break
			f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,i>204,false,false)
		f.focus=false
		var cash:=f.pilot.credits
		check(a.recover_echo(f) and f.pilot.credits==cash+650,"signal")
		a.seek(f)
		check(not a.recover_echo(f) and not a.d.seeking,"no duplicate payout")
		if star%8==3: check(a.mastery(a.zone())==1,"first mastery")
		if star%8==0: check(a.mastery(a.zone())==2,"second mastery")
	reload_ship()
	check(f.galaxy.d.echoes.count(true)==48,"all uncharted finds")
	print("Recovered ",f.galaxy.d.echoes.count(true)," signals")

func trade():
	f=Flight.new()
	var p:=f.pilot
	var a:=f.galaxy
	p.credits=6000
	a.jump(f,1)
	f.dock(false)
	p.buy_freight()
	p.buy_freight()
	var cash:=p.credits
	f.launch()
	var next:=a.best_market(1)
	var pay:=a.bid(next,1)*2
	a.jump(f,next)
	f.dock(false)
	check(p.freight==0 and p.credits==cash+pay and a.d.turn==1,"interstellar profits")
	a.d.flags[next]=126
	a.d.alloy=6
	a.workshop(p,9)
	check(a.d.ports[next] and a.bid(next,1)*2>pay,"port restoration")
	p.buy_freight()
	f.launch()
	a.jump(f,0)
	f.dock(false)
	check(p.freight==0 and a.d.turn==2,"sale at home")
	p.buy_freight()
	f.launch()
	a.jump(f,3)
	f.dock(false)
	check(p.freight==0 and a.d.turn==3,"home goods in new market")
	p.credits=999999
	a.d.alloy=999
	a.d.science=999
	for i in 8:
		for j in 6: a.workshop(p,i)
		cash=p.credits
		a.workshop(p,i)
		check(a.level(i)==6 and p.credits==cash,"research cap")
	check(p.armor()==208 and p.shields()==132 and p.magazine()==17 and p.capacity()==10,"ship stats")
	a.d.flags.fill(126)
	for i in 7: a.workshop(p,8)
	check(a.d.relic==7 and a.relic(3) and p.gun_range()>800,"ultimate relic")
	reload_ship()

func migrate():
	f=Flight.new()
	f.pilot.credits=2710
	f.op.begin(f,2)
	tick()
	check(Profile.new().save(f),"v3 fixture")
	var legacy=JSON.parse_string(FileAccess.get_file_as_string(Profile.PATH))
	legacy.erase("galaxy")
	legacy.version=3
	var file:=FileAccess.open(Profile.PATH,FileAccess.WRITE)
	file.store_string(JSON.stringify(legacy,"",false,true))
	file.close()
	f=Flight.new()
	check(Profile.new().restore(f) and f.op.active() and f.pilot.credits==2710 and not f.outer(),"v3 import")

func _initialize():
	var scratch:=OS.get_environment("SABLE_TEST_ROOT")
	if scratch.is_empty() or not OS.get_user_data_dir().begins_with(scratch+"/"):
		quit(2)
		return
	migrate()
	discoveries()
	trade()
	combat_and_tow()
	campaign()
	veil_career()
	if failed==0: print("Expedition check passed")
	quit(int(failed>0))
