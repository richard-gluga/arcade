extends SceneTree
const Flight = preload("res://scripts/flight.gd")
const Profile = preload("res://scripts/profile.gd")
const Pilot = preload("res://tests/sortie_pilot.gd")
const Patrol = preload("res://tests/pilot.gd")
var failures:=0

func check(ok: bool, label: String):
	if not ok:
		printerr("FAILED ",label)
		failures+=1

func _initialize():
	var scratch:=OS.get_environment("SABLE_TEST_ROOT")
	if scratch.is_empty() or not OS.get_user_data_dir().begins_with(scratch+"/"):
		printerr("Follow the isolated test instructions in README.md.")
		quit(2)
		return
	manoeuvres()
	branches()
	career()
	for id in [0,1,2,3,4,5,6,7,8,9,10,11,12,13]: sortie(id)
	for i in range(1,4): sortie(1,i)
	if not failures: print("Dispatch check passed")
	quit(int(failures>0))

# Start with the default Shrike and earn every prerequisite in one profile.
func career():
	var f:=Flight.new()
	for i in 120*45:
		Patrol.combat(f,f.STEP)
		if f.safe_time>0: break
	check(f.pilot.rep==4 and f.pilot.credits==480,"career patrol")
	for id in [2,3,6,0,1,7]:
		if id in [2,1,7]:
			f.plot(0)
			for i in 120*40:
				tick(f)
				if f.interaction()==0 and f.vel.length()<4: break
			f.interact()
			check(f.docked and f.pilot.losses==0,"career docking")
			if id==7:
				check(f.op.unlocked(f) and f.op.stars()>=10,"career unlocks")
				print("Career refit at %.1f s, %d CR, %d REP, %d points"%[f.time,f.pilot.credits,f.pilot.rep,f.op.stars()])
				f.pilot.trade(10)
				f.pilot.trade(1)
				check(f.pilot.ship==3 and f.pilot.weapon==1,"earned Bastion and rail lance")
				f=reload_flight(f)
			f.launch()
		if not f.op.begin(f,id):
			check(false,"career launch "+str(id))
			return
		for i in 120*155:
			if not f.op.active(): break
			if id==1 and f.op.m.clock>4.2 and f.drive.cooldown<=0: f.drive.activate(f,Vector2.RIGHT)
			if f.op.stage()=="stake": f.op.bank(f,false)
			else: Pilot.fly(f)
		if f.op.record.report.is_empty() or not f.op.record.report[5]:
			check(false,"career failed "+str(id)+" "+str(f.op.record.report))
			return
		f.op.record.report=[]
	f=reload_flight(f)
	check(f.op.record.fleet==1 and f.pilot.losses==0,"fresh to victory")
	print("Career victory at %.1f s, %d CR, %d REP"%[f.time,f.pilot.credits,f.pilot.rep])

func sortie(id: int,rival:=0):
	var f:=Flight.new()
	f.pilot.rep=19
	f.op.record.rival=rival
	if id==7:
		f.op.record.wins[0]=1
		f.pilot.weapon=1
		f.pilot.ship=3
		f.service()
	check(f.op.begin(f,id),"launch "+str(id))
	var last:=""
	var stages:=[]
	var original_credits:=f.pilot.credits
	for frame in 120*145:
		if not f.op.active(): break
		if f.op.stage()!=last:
			last=f.op.stage()
			stages.append(last)
			if id==7: print("Siege ",last," at ",f.pos-f.op.ARENA," hull ",f.hull," clock ",f.op.m.clock)
		if frame==188:
			var copy:=Flight.new()
			check(Profile.new().save(f),"save")
			if Profile.new().restore(copy):
				check(copy.op.stage()==last and copy.pos==f.pos and copy.op.record.rival==rival,"resume "+last)
				f=copy
			else: check(false,"restore "+last)
		if id==1 and rival==0 and f.op.m.clock>4.2 and f.drive.cooldown<=0: f.drive.activate(f,Vector2.RIGHT)
		if last=="stake": f.op.bank(f,false)
		elif id==5 and f.op.m.waves==2: f.op.leave(f)
		else: Pilot.fly(f)
	var complete: bool=f.pilot.credits>original_credits and not f.docked
	print(id,"  %.1f s  "%f.time,stages,"  ",f.op.record.report," pos ",f.pos-f.op.ARENA if f.op.active() else f.pos)
	check(complete and f.pos==Vector3.ZERO,"finish "+str(id))
	if id==1: check(f.op.record.drop[rival],"tech drop")
	if id==2:
		f=reload_flight(f)
		check(f.op.record.ghost.size()>50 and f.op.record.best[2]>10,"persistent ghost and best")
		var old: Array=f.op.record.ghost.duplicate()
		f.op.begin(f,2)
		f.op.finish(f,true,"slower",96.)
		check(f.op.record.ghost==old,"slower run preserves best ghost")
	if id==7: check(f.op.record.fleet==1 and stages.size()==6,"six stages")

func reload_flight(f: Flight) -> Flight:
	var other:=Flight.new()
	check(Profile.new().save(f),"snapshot")
	check(Profile.new().restore(other),"restore snapshot")
	return other

func tick(f: Flight,brake:=false,burn:=false,stick:=Vector2.ZERO):
	f.step(f.STEP,stick,Vector2.ZERO,brake,burn,false,false)

func manoeuvres():
	var f:=Flight.new()
	for i in 95: tick(f,false,true)
	var speed:=f.vel
	tick(f,false,false,Vector2.RIGHT)
	for i in 35: tick(f,false,false,Vector2.RIGHT)
	check(f.drive.drift>0 and f.vel.normalized().dot(speed.normalized())>.98 and f.basis.z.dot(Vector3.BACK)<.92,"drift carries velocity through turn")
	f=Flight.new()
	tick(f,true)
	tick(f)
	for i in 60: tick(f,true)
	check(f.basis.z.dot(Vector3.BACK)<-.99 and f.vel.z<0 and f.energy<94,"double brake reversal")
	f=Flight.new()
	f.energy=8.
	f.shots=[{"id":-4,"p":Vector3(14.,0.,-34.),"v":Vector3.BACK*230.,"age":2.6,"life":1.,"closest":9999.}]
	for i in 31: tick(f,true)
	check(f.energy>35. and f.shield==60. and f.shots.is_empty(),"evade seeker for energy")
	f=Flight.new()
	f.energy=21.
	f.pos=f.rocks[0].p+Vector3(33,0,1)
	f.vel=Vector3.FORWARD*165.
	tick(f,false,true)
	check(f.energy>33. and f.shield==60,"asteroid skim earns energy")
	for id in 6:
		f=Flight.new()
		f.pilot.ship=id
		f.service()
		f.drive.activate(f,Vector2.LEFT)
		tick(f)
		check(f.drive.cooldown>0,"power cooldown")
		var copy:=reload_flight(f)
		check(copy.pilot.ship==id and copy.drive.power>0,"ability survives save")
		match id:
			0: check(f.vel.x<0,"Shrike side kick")
			1,5:
				for i in 120: tick(f)
				check(f.enemies[0].hp<145,"defensive fire")
			2:
				for i in 75: tick(f)
				check(f.vel.length()>216,"afterburner")
			3:
				check(f.shots.size()>0 and f.shots[0].get("torpedo",false),"torpedo")
				for i in 290: tick(f)
				check(f.enemies[0].hp<=0,"heavy hit")
			4:
				check(f.drive.cloaked(f) and f.drive.shot(f)>1 and not f.drive.cloaked(f),"ambush")
	f=Flight.new()
	f.pilot.mod=1
	var health: float=f.enemies[1].hp
	f.drive.hit(f,0,10.)
	check(f.enemies[1].hp<health,"arc chain")
	f.pilot.mod=2
	f.drive.hit(f,0,10.)
	check(f.enemies[0].reload>3,"tractor")
	f.pilot.mod=3
	health=f.enemies[0].hp
	f.drive.hit(f,0,10.)
	check(f.enemies[0].hp<health-10.,"penetrator")
	f.pilot.mod=4
	f.drive.shot(f)
	check(f.shots[-1].id==-6,"deploy mine")
	f.pilot.mod=5
	check(f.drive.shot(f)>1.3,"overclock")

func branches():
	var f:=Flight.new()
	check(not f.op.begin(f,7),"fleet locked for new career")
	f.op.begin(f,0)
	for i in 3: f.wound(i,999.)
	tick(f)
	f.op.m.left=.001
	tick(f)
	check(f.op.m.signal and f.enemies[4].hp>0,"missed uplink calls reinforcements")
	for i in 5: f.wound(i,999.)
	tick(f)
	f.wound(0,999.)
	tick(f)
	f=reload_flight(f)
	check(f.op.stage()=="stake","save at stake choice")
	var stake:int=f.op.m.bank
	f.op.bank(f,true)
	for i in 5: f.wound(i,9999.)
	tick(f)
	check(f.pilot.credits>=80+stake*2 and f.op.record.wins[0]==1,"double bounty")
	var credits:=f.pilot.credits
	f.op.finish(f,true,"repeat")
	check(f.pilot.credits==credits,"idempotent debrief")
	f=Flight.new()
	f.op.begin(f,1)
	f.op.m.left=.001
	tick(f)
	f=reload_flight(f)
	check(f.op.record.escapes[0]==1 and f.op.record.pursuer==0,"persistent rival escape")
	f.plot(5)
	for i in 3600:
		tick(f)
		if f.op.record.offer>=0: break
	check(f.op.record.offer==5,"returning rival shadows next crossing")
	f.op.begin(f,13)
	for i in 602: tick(f)
	check(f.enemies[0].hp>565 and f.enemies[2].hp>0 and f.op.record.meet[0]==2,"return with armour and wingmen")
	f.op.leave(f)
	check(f.auto and f.waypoint==5,"resume plotted route after encounter")
	for i in 6:
		f=Flight.new()
		f.op.record.deck=i
		f.plot(5)
		for j in 3600:
			tick(f)
			if f.op.record.offer>=0: break
		check(f.op.record.offer==i,"travel signal "+str(i))
		f.op.begin(f,8+i)
		var origin: Vector3=f.op.base.pos
		f.op.finish(f,true,"rejoin course")
		check(f.auto and (f.pos==origin if i!=4 else f.pos.distance_to(origin)>9000.),"signal exit "+str(i))
	f=Flight.new()
	f.pilot.rep=10
	f.op.record.wins[3]=1
	f.op.begin(f,7)
	f.op.phase(f,"relays","Test")
	f.op.hardpoints(f,2,4)
	f.wound(2,999.)
	check(f.enemies[2].hp==195,"relay protected from outside")
	f.op.phase(f,"bombers","Escort",12.)
	f.op.m.support=0.
	tick(f)
	check(not f.op.active() and f.pilot.credits==80,"lose bomber wing")
	f.op.begin(f,7)
	f.op.phase(f,"escape","Escape",.001)
	tick(f)
	check(f.docked and f.pilot.losses==1,"blast tow")
