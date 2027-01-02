extends SceneTree
const Bank=preload("res://scripts/pilot.gd")
const Sortie=preload("res://scripts/sortie.gd")
const Controls=preload("res://scripts/pad.gd")
var passed=0
var fails=0
func test_bank():
	var pilot=Bank.new()
	pilot.filename="user://regression-test.json"
	return pilot

var bank=test_bank()
var pad=Controls.new()

func test(ok,note):
	if not ok:
		printerr("FAILED: ",note)
		fails+=1
	else:passed+=1

func joy(button,down=true):
	var event=InputEventJoypadButton.new()
	event.device=3
	event.button_index=button
	event.pressed=down
	pad.feed(event)

func axis(which,value):
	var event=InputEventJoypadMotion.new()
	event.device=3
	event.axis=which
	event.axis_value=value
	pad.feed(event)

func keyboard(code,down=true):
	var event=InputEventKey.new()
	event.keycode=code
	event.pressed=down
	pad.feed(event)

func controller():
	pad.install(true)
	for layout in 2:
		pad.layout=layout
		for row in [["accept",0,"B","A"],["back",1,"A","B"],["hack",2,"Y","X"],["swap",3,"X","Y"],["pause",6,"Start","Start"],["signal",4,"Select","Select"],["boost",9,"L1","L1"],["first",10,"R1","R1"],["second",8,"R3","R3"],["auto",7,"L3","L3"],["up",11,"Up","Up"],["down",12,"Down","Down"],["left",13,"Left","Left"],["right",14,"Right","Right"]]:
			var key=row[0]
			pad.clear()
			test(pad.label(key)==row[layout+2],"cap "+key)
			joy(row[1])
			test(pad.active(key) and pad.pressed.has(key) and pad.slot==3,"action "+key)
			pad.pressed.clear()
			joy(row[1])
			test(not pad.pressed.has(key),"repeat "+key)
			joy(row[1],false)
			test(not pad.active(key),"release "+key)
	for n in 2:
		var a=["alt","fire"][n]
		pad.clear()
		axis(4+n,.29)
		test(not pad.active(a),"trigger threshold")
		axis(4+n,.33)
		test(pad.pressed.has(a) and pad.label(a)==["L2","R2"][n],"analog")
		pad.pressed.clear()
		joy(15+n)
		axis(4+n,0)
		test(pad.active(a) and pad.pressed.is_empty(),"combined reports")
		joy(15+n,false)
		test(not pad.active(a),"both released")
		joy(15+n)
		test(pad.active(a) and pad.pressed.has(a),"digital report")
		pad.clear()
	pad.install(false)
	joy(16)
	test(not pad.active("fire"),"Android raw trigger on desktop")
	keyboard(KEY_J)
	keyboard(KEY_J,false)
	axis(0,.1)
	joy(5)
	test(pad.label("fire")=="J" and pad.stick(0)==Vector2.ZERO,"keyboard and drift")
	axis(3,-.8)
	axis(0,.52)
	test(pad.label("accept")=="A" and pad.stick(2).y<-.7 and pad.stick(0).x<.55 and pad.stick(0).x>.3,"two independent sticks")
	pad.clear()
	joy(12)
	test(pad.menu_direction(.017)==1,"D-pad navigation")
	pad.clear()

func simulate(id):
	var sim=Sortie.new()
	bank.s.prefs.intro=false
	sim.begin(bank,bank.s,id)
	return sim

func progression():
	test(bank.valid(bank.s),"default profile")
	test(not bank.unlocked(16) and bank.unlocked(0),"new campaign")
	var first=simulate(0)
	first.step(pad.sample(),.016)
	test(not first.v.end,"start")
	first.finish(true)
	bank.settle(first)
	test(bank.unlocked(16) and bank.unlocked(2) and not bank.unlocked(3),"branches")
	var balance=bank.s.credits
	bank.settle(first)
	test(bank.s.credits==balance,"idempotent award")
	for f in 3:
		var a=16+f*3
		test(bank.unlocked(a),"entry")
		for n in range(a,a+2):
			var game=simulate(n)
			game.finish(true)
			bank.settle(game)
		test(not bank.unlocked(a+2),"cipher gate")
		var run=simulate(a)
		run.p.pos=Bank.point(run.level.cache)
		run.site(1./60)
		run.finish(false,"Emergency eject")
		bank.settle(run)
		test(bank.unlocked(a+2),"cipher after ejection")
		var vault=simulate(a+2)
		vault.unit("prize").hp=0
		vault.p.pos=vault.unit("prize").pos
		for i in 125:vault.site(1./60)
		test(vault.v.end=="won","salvage")
		bank.settle(vault)
		test((7+f) in bank.s.owned,"prototype")
	for i in 7:bank.study(i)
	test(bank.s.research.size()==7 and bank.s.protocol==6,"all projects")
	test(bank.chassis(0,7)=="" and bank.equip(7,"guns",0,14)=="","Rivet gun")
	test(not bank.equip(7,"guns",0,15).is_empty(),"socket conflict")
	var other=test_bank()
	other.load_pilot()
	test(other.s.protocol==6 and other.s.kits[7].guns[0]==14 and other.s.wins==bank.s.wins,"loadout restored")
	bank=test_bank()

func storage():
	var sim=simulate(0)
	sim.launch(sim.p,1,88,sim.unit("gate").pos)
	var before=sim.v.shots[0].pos
	bank.checkpoint(sim)
	var restore=test_bank()
	restore.load_pilot()
	test(not bank.save_error and restore.suspended.has("shots"),"suspend")
	if restore.suspended:
		var saved=Sortie.new()
		restore.s.bay=[2,1,0]
		restore.s.kits[0].guns[0]=2
		saved.resume(restore,restore.s,restore.suspended)
		test(saved.profile.bay==[0,1,2] and saved.kit.guns[0]==1,"suspended loadout independent of subsequent garage changes")
		test(saved.v.shots[0].pos==before and saved.p.pos==sim.p.pos,"projectile restore")
		for j in 10:
			saved.step(pad.sample(),1./60)
			sim.step(pad.sample(),1./60)
		test(saved.v.shots==sim.v.shots and saved.units==sim.units,"replay resumes identically")
	bank.checkpoint(sim)
	var file=FileAccess.open(bank.filename,FileAccess.WRITE)
	file.store_string("{}")
	file.close()
	restore=test_bank()
	restore.load_pilot()
	test(not restore.suspended.is_empty(),"backup")
	bank.suspended={}
	bank.checkpoint()

func weapons():
	for i in 17:
		var sim=simulate(0)
		var opponent=sim.unit("gate")
		sim.p.t=sim.p.pos.angle_to_point(opponent.pos)
		sim.launch(sim.p,i,sim.book.weapons[i].damage,opponent.pos)
		for j in 105:sim.ordnance(1./60)
		test(sim.p.pos.is_finite(),"weapon "+str(i))
	for i in 11:
		var sim=simulate(0)
		sim.kit.active[0]=i
		sim.ability(0)
		test(sim.v.skills[0]>0,"system "+str(i))
	bank=test_bank()

func upgrades():
	var sim=simulate(0)
	var target=sim.spawn("tank",Vector2(39,83))
	target.a=0.
	target.shield=0.
	sim.profile.trees[0]=1
	var hp=target.hp
	sim.hit(target,20,1,1,target.pos-Vector2(3,0))
	test(is_equal_approx(hp-target.hp,27.),"rear critical")
	sim.profile.trees[2]=1
	sim.hit(target,200,1,1,sim.p.pos)
	test(sim.v.cash==57,"bonus salvage")
	sim.kit.parts[2]=11
	sim.ability(2)
	test(sim.v.heat==16,"unstable core")
	sim.v.invulnerable=0.
	sim.splash(sim.p.pos,4.8,146,1,1,true)
	var remaining=sim.p.hp
	sim.splash(sim.p.pos,4.8,146,1,1,true)
	test(remaining<sim.p.limit and remaining==sim.p.hp,"chain blast grace period")
	bank=test_bank()

func objectives():
	for id in 25:
		var s=simulate(id)
		var v=s.v
		for j in 4:s.step(pad.sample(),1./60)
		match v.mode:
			"siege":
				s.unit("gate").hp=0
				v.pads[0].progress=1.
				v.link=20.
				v.power=false
				s.unit("main").hp=0
			"intel","heist":
				if v.mode=="intel":
					s.hack(s.unit("intel"))
					s.hack(s.unit("depot"))
					s.update_units(4.3)
				else:s.hack(s.unit("main"))
				s.p.pos=v.start
			"boss","clock","battery":s.unit("boss" if v.mode=="boss" else "main").hp=0
			"hunt","ambush":
				for n in s.level.refs.trucks:s.units[n].hp=0
			"escort":s.units[s.level.refs.trucks[0]].pos.x=104.
			"scrap":v.score=100.
			"hold","endless":
				v.started=true
				if id==15:
					s.objectives(.01)
					s.choose(bank,0)
					test(s.v.wave==2 and s.v.aug[0]==1,"next wave")
					s.v.choice=true
					s.choose(bank,3)
				else:v.wave=3
			"recover":s.unit("prize").hp=0;s.p.pos=s.unit("prize").pos;s.recover(2.1)
			_:
				for n in v.nodes:
					s.p.pos=Bank.point(n)
					for j in 220:s.objectives(1./60)
				s.p.pos=v.start
		if not s.v.end:s.objectives(.016)
		test(s.v.end=="won","completion "+str(id)+" "+s.v.order)
	var listen=simulate(19)
	listen.v.automatic=true
	listen.p.pos=Bank.point(listen.v.nodes[0])
	listen.aim(pad.sample(),.017)
	test(listen.v.shots.is_empty(),"quiet during recording")
	for id in [1,7,17,20]:
		var s=simulate(id)
		s.v.detected=true
		s.v.alarm=60
		s.v.phase=s.v.nodes.size() if id==17 else 1
		s.v.clock=.001
		s.objectives(1.)
		test(s.v.end=="lost","deadline "+str(id))

func _initialize():
	controller()
	weapons()
	progression()
	storage()
	upgrades()
	objectives()
	print("Handheld checks passed ",passed,", failed ",fails)
	quit(1 if fails else 0)
