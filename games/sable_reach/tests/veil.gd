extends SceneTree

const Flight=preload("res://scripts/flight.gd")
const Profile=preload("res://scripts/profile.gd")
const Game=preload("res://scripts/main.gd")
var failures:=0

func check(ok: bool,detail: String):
	if not ok:
		failures+=1
		printerr("FAILED ",detail)

func _initialize():
	var scratch:=OS.get_environment("SABLE_TEST_ROOT")
	if scratch.is_empty() or not OS.get_user_data_dir().begins_with(scratch+"/"):
		quit(2)
		return
	call_deferred("run")

func roundtrip(f: Flight) -> Flight:
	var fresh:=Flight.new()
	var store:=Profile.new()
	check(store.save(f) and store.restore(fresh),"resume "+str(f.galaxy.current()))
	for key in f.galaxy.d:
		if key=="local": check(is_equal_approx(f.galaxy.d.local,fresh.galaxy.d.local),"local time")
		elif key=="event":
			for k in f.galaxy.d.event:
				var v=f.galaxy.d.event[k]
				var w=fresh.galaxy.d.event[k]
				check(is_equal_approx(v,w) if v is float else v==w,"event "+k)
		else: check(f.galaxy.d[key]==fresh.galaxy.d[key],"persist "+key)
	check(f.galaxy.power==fresh.galaxy.power,"all bonuses restored")
	check(f.pilot.credits==fresh.pilot.credits and f.pilot.ship==fresh.pilot.ship,"pilot restored")
	return fresh

func legacy():
	var f:=Flight.new()
	var a:=f.galaxy
	a.jump(f,1)
	a.d.flags[1]=126
	a.d.echoes[1]=true
	f.pilot.credits=8193
	f.pilot.trade(3)
	var store:=Profile.new()
	check(store.save(f),"fixture")
	var data: Dictionary=JSON.parse_string(FileAccess.get_file_as_string(Profile.PATH))
	data.version=4
	var world: Dictionary=JSON.to_native(data.galaxy)
	for k in ["prisms","hunts","mythic","reveal","tech"]: world.erase(k)
	for k in ["flags","best","ports","visits","echoes"]: world[k].resize(49)
	data.galaxy=JSON.from_native(world)
	var file:=FileAccess.open(Profile.PATH,FileAccess.WRITE)
	file.store_string(JSON.stringify(data,"",false,true))
	file.close()
	var loaded:=Flight.new()
	check(store.restore(loaded),"import v4")
	check(loaded.pilot.fitted==[3] and loaded.pilot.credits==7833,"legacy equipment")
	check(loaded.galaxy.current()==1 and loaded.galaxy.vaults()==1 and loaded.galaxy.unlocked(49) and not loaded.galaxy.unlocked(50),"old signals open correct orbits")
	check(loaded.galaxy.jump(loaded,49) and loaded.galaxy.jump(loaded,0),"travel back to saved home")
	check(loaded.enemies==a.d.home.enemies,"home patrol preserved")

func step(f: Flight,fire:=false):
	f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,fire,false)

func regions():
	var f:=Flight.new()
	var a:=f.galaxy
	for list in [a.Veil.WORLDS,a.Veil.NAMES,a.Veil.MEMORY]:
		var seen:={}
		for item in list: seen[item]=true
		check(list.size()==48 and seen.size()==48,"unique worlds, artefacts and memories")
	for i in range(1,49): a.d.echoes[i]=true
	a.jump(f,49)
	f.heat=55.
	f.move(.1,Vector2.ZERO,Vector2.ZERO,false,true)
	check(is_equal_approx(f.heat,49.5),"solar wind")
	a.jump(f,57)
	f.shield=0.
	f.move(.1,Vector2.ZERO,Vector2.ZERO,true,false)
	check(is_equal_approx(f.shield,1.2),"aurora")
	a.jump(f,65)
	f.pos=f.ore_at(0)+Vector3.BACK*90.
	f.extract(f.STEP,true)
	f.pressure=f.window(0).x+.01
	f.extract(f.STEP,false)
	check(f.pilot.cargo==2,"rich seam")
	a.jump(f,73)
	var alloy: int=a.d.alloy
	a.award(f,4)
	check(a.d.alloy==alloy+6,"wreck tide")
	a.jump(f,81)
	f.drive.cooldown=4.
	f.step(.1,Vector2.ZERO,Vector2.ZERO,false,true,false,false)
	check(is_equal_approx(f.drive.cooldown,3.8),"time slip")
	a.jump(f,89)
	f.energy=0.
	step(f)
	check(is_equal_approx(f.energy,28.*f.STEP),"sun well")
	a.d.threat=2
	a.d.hunts=3
	check(a.bounty()==4,"threat and fourth hunt bonus stack")
	a.jump(f,0)
	f.energy=0.
	step(f)
	check(is_equal_approx(f.energy,14.*f.STEP),"local effects end at jump")

func blueprints():
	var f:=Flight.new()
	var a:=f.galaxy
	var drops:=[]
	for r in 6:
		var id:=49+8*r
		a.d.echoes[id-48]=true
		a.d.echoes[id]=true
		a.jump(f,id)
		for count in 6:
			a.award(f,a.hunt())
			if a.blueprint(r):
				drops.append(count+1)
				break
		check(a.blueprint(r) and not a.loot_tech(),"regional blueprint with no duplicates")
		f.pilot.mod=6+r
		f=roundtrip(f)
		a=f.galaxy
		check(f.pilot.mod==6+r,"blueprint persists")
	check(a.jump(f,0),"bring tech home")
	f.enemies[0].hp=1000.
	f.enemies[0].p=f.pos+Vector3.FORWARD*200.
	f.pilot.mod=6
	f.drive.hit(f,0,100.)
	check(f.enemies[0].hp==835.,"flare lance")
	f.pilot.mod=7
	f.shield=0.
	f.drive.hit(f,0,100.)
	check(f.shield==12.,"frost siphon")
	f.pilot.mod=8
	f.hull=30.
	f.drive.hit(f,0,100.)
	check(f.hull==34.,"living alloy")
	f.pilot.mod=9
	f.enemies[0].p=f.pos+Vector3.FORWARD*500.
	f.drive.hit(f,0,100.)
	check(f.enemies[0].hp==470.,"siege lens")
	f.pilot.mod=10
	f.drive.cooldown=4.
	f.drive.hit(f,0,100.)
	check(f.drive.cooldown==2.,"rewind")
	f.pilot.mod=11
	f.boost=false
	var base: float=f.drive.shot(f)
	f.boost=true
	check(is_equal_approx(f.drive.shot(f),base*1.7),"sunburn")
	print("Regional weapon drops after hunts ",drops)

func recover_all():
	var f:=Flight.new()
	var a:=f.galaxy
	check(not a.jump(f,49) and not a.jump(f,97) and not a.jump(f,-1),"passage needs source signal")
	check(f.pilot.trade(13).begins_with("Find") and f.pilot.trade(14).begins_with("Find"),"no premature claims")
	# Stand in for the main campaign, then fly every uncharted approach.
	for i in range(1,49):
		a.d.flags[i]=126
		a.d.echoes[i]=true
	for id in range(49,97):
		if not a.jump(f,id):
			check(false,"cannot enter "+str(id))
			return
		check(a.zone()==(id-49)/8 and a.grade(id)==0,"region and unclaimed find")
		a.seek(f)
		check(not a.d.seeking,"must decipher clue")
		a.award(f,a.lead())
		f.pilot.cargo=0
		a.seek(f)
		for i in 120*65:
			f.focus=true
			if f.pos.distance_to(a.secret)<234.: break
			if i==210: f.cruise=true
			f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
		f.focus=false
		if not a.recover_echo(f):
			check(false,"signal unreachable %d at %.1f m"%[id,f.pos.distance_to(a.secret)])
			return
		check(a.busy() and not a.jump(f,0) and not f.op.begin(f,2),"protected relic work")
		var before:=f.pilot.credits
		var balance: int=a.d.prisms
		if id==49:
			while a.aligned(): step(f)
			step(f,true)
			for i in 400: step(f,true)
			check(a.d.event.step==0 and a.d.event.hp==0,"holding fire cannot brute-force a seal")
			step(f)
		for i in 120*25:
			if not a.busy(): break
			step(f,a.aligned())
			if id==49 and a.d.event.step==1 and f.was_firing:
				f=roundtrip(f)
				a=f.galaxy
		check(not a.busy() and a.grade(id)==1 and a.d.reveal,"unsealed "+str(id))
		check(a.d.prisms==balance+(1 if id==49 else 2) and f.pilot.credits==before+900,"recovery loot")
		a.seek(f)
		check(not a.d.seeking and not a.recover_echo(f),"no duplicate loot")
		if id==49:
			f=roundtrip(f)
			a=f.galaxy
		a.d.reveal=false
		check(a.forge(id).begins_with("Open"),"vault required")
		for site in [2,3,4]: a.award(f,site)
		a.award(f,6)
		check(a.grade(id)==2 and a.vaults()==48 and a.d.notice==-1,"rare without chapter replay")
		for attempt in 4:
			if a.d.prisms>=4: break
			var prize:=a.bounty()
			var hunts: int=a.d.hunts
			balance=a.d.prisms
			a.award(f,a.hunt())
			check(a.d.prisms==balance+prize and a.d.hunts==hunts+1,"rotating hunts")
		balance=a.d.prisms
		a.forge(id)
		a.forge(id)
		check(a.grade(id)==3 and a.d.prisms==balance-4,"single forge spend")
		if id==51: check(f.pilot.trade(13).begins_with("KITE") and f.pilot.ship==6,"claim Kite")
		if id==60: check(f.pilot.trade(14).begins_with("ECLIPSE") and f.pilot.ship==7,"claim Eclipse")
		if id%8==0:
			f=roundtrip(f)
			a=f.galaxy
	check(a.power==[24,24,24,24,24,24] and a.finds==48 and a.ascended==48,"max collection")
	check(f.pilot.slots()==3 and f.pilot.armor()==306 and f.pilot.shields()==197,"fleet upgrades")
	check(f.pilot.gun_range()>900 and f.drive.shot(f)>1.4,"weapon upgrades")
	f.dock(false)
	f.pilot.buy_freight()
	f.launch()
	f=roundtrip(f)
	a=f.galaxy
	check(a.jump(f,0),"homeward")
	f.dock(false)
	check(f.pilot.freight==0 and f.pilot.deliveries==1,"trade from Veil")
	f=roundtrip(f)
	f.launch()
	f.heat=94.
	f.drive.activate(f,Vector2.ZERO)
	step(f,true)
	check(f.drive.overdrive(f) and f.heat<6 and f.gun_delay<.1 and f.drive.cooldown<10,"Eclipse overdrive")
	f.dock(false)
	f.pilot.trade(13)
	f.launch()
	f.energy=20.
	f.missiles=0
	var old: float=f.enemies[0].hp
	f.enemies[0].p=f.pos+Vector3.UP*36.
	f.drive.activate(f,Vector2.ZERO)
	check(f.energy==100. and f.enemies[0].hp<old,"Kite pulse")
	if f.enemies[0].hp>0: f.wound(0,1000.)
	check(f.missiles==1,"all Mythics replenish missiles")
	print("Recovered and forged ",a.ascended," artefacts, ",a.d.hunts," hunts, all six collections")

func tap(key: JoyButton):
	for down in [true,false]:
		var e:=InputEventJoypadButton.new()
		e.button_index=key
		e.pressed=down
		Input.parse_input_event(e)
		Input.flush_buffered_events()
		await physics_frame
		await physics_frame

func controller():
	var game:=Game.new()
	game.sandbox=true
	root.add_child(game)
	game.enter("flight")
	var f:=game.sim
	var a:=f.galaxy
	await tap(JOY_BUTTON_X)
	await tap(JOY_BUTTON_DPAD_LEFT)
	await tap(JOY_BUTTON_BACK)
	check(game.mode=="atlas" and game.veil_map,"Veil layer")
	await tap(JOY_BUTTON_A)
	check(game.mode=="flight" and a.current()==1,"unidentified world routes to parent")
	await tap(JOY_BUTTON_X)
	await tap(JOY_BUTTON_Y)
	f.pos=a.secret+Vector3.BACK*177.
	await tap(JOY_BUTTON_A)
	check(game.mode=="echo" and a.d.echoes[1],"record echo")
	await tap(JOY_BUTTON_A)
	check(a.current()==49 and game.mode=="flight","cross from field notes")
	await tap(JOY_BUTTON_X)
	await tap(JOY_BUTTON_Y)
	check(game.mode=="chart" and game.cursor==a.lead(),"select clue")
	await tap(JOY_BUTTON_B)
	a.award(f,2)
	await tap(JOY_BUTTON_X)
	await tap(JOY_BUTTON_Y)
	f.pos=a.secret+Vector3.BACK*177.
	await tap(JOY_BUTTON_A)
	check(a.d.event.kind=="tune" and game.mode=="flight","astrolabe begins")
	for i in 2200:
		if not a.busy(): break
		step(f,a.aligned())
	await physics_frame
	await physics_frame
	check(game.mode=="echo" and a.d.reveal,"loot reveal")
	await tap(JOY_BUTTON_A)
	check(not a.d.reveal and game.mode=="flight","continue")
	a.d.flags[49]=126
	a.d.prisms=4
	f.dock(false)
	game.enter("dock")
	await tap(JOY_BUTTON_Y)
	await tap(JOY_BUTTON_BACK)
	check(game.mode=="forge" and game.cursor==0,"dock forge")
	await tap(JOY_BUTTON_A)
	check(a.grade(49)==3 and a.d.prisms==0,"forge by pad")
	await tap(JOY_BUTTON_B)
	check(game.mode=="workshop","back from forge")
	await tap(JOY_BUTTON_B)
	for i in 3: await tap(JOY_BUTTON_DPAD_RIGHT)
	await tap(JOY_BUTTON_DPAD_DOWN)
	a.d.tech[2]=6
	await tap(JOY_BUTTON_A)
	check(game.page==4 and f.pilot.mod==8,"equip recovered tech in Custom")
	await tap(JOY_BUTTON_A)
	check(f.pilot.mod==0,"skip unrecovered blueprints")
	game.sound.stop_all()
	game.queue_free()
	await process_frame

func run():
	legacy()
	regions()
	blueprints()
	recover_all()
	await controller()
	if not failures: print("Veil check passed")
	quit(int(failures>0))
