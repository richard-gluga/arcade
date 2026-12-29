extends SceneTree

const F = preload("res://scripts/flight.gd")
const Game = preload("res://scripts/main.gd")
const Profile = preload("res://scripts/profile.gd")
var failed := 0

func check(ok: bool, what: String):
	if not ok:
		printerr("FAILED: ",what)
		failed += 1

func tick(f: F, fire := false, missile := false):
	f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,fire,missile)

func arrive(f: F, site: int) -> bool:
	f.plot(site)
	for i in 120*60:
		tick(f)
		if f.docked: return false
		if f.pos.distance_to(f.site())<f.REACH[site] and f.vel.length()<4: return true
	return false

func _initialize():
	# This suite writes malformed fixtures as well as valid snapshots.
	var scratch := OS.get_environment("SABLE_TEST_ROOT")
	if scratch.is_empty() or not OS.get_user_data_dir().begins_with(scratch+"/"):
		printerr("Follow the isolated test instructions in README.md.")
		quit(2)
		return
	call_deferred("test")

const Pilot = preload("res://tests/pilot.gd")

func roundtrip(f: F) -> F:
	var profile := Profile.new()
	check(profile.save(f),"atomic save")
	var restored := F.new()
	check(profile.restore(restored),"load active flight")
	return restored

func combat():
	var f := F.new()
	for i in 100: tick(f)
	check(f.lock>=1,"lock on in sight")
	tick(f,true,true)
	check(f.missiles==4 and f.shots.size()==2,"launch missile and gun")
	f.cockpit = true
	var saved := roundtrip(f)
	check(saved.pos.is_equal_approx(f.pos) and saved.cockpit and saved.shots.size()==2,"resume in cockpit with ordnance")
	for i in 244:
		tick(saved)
		tick(f)
	check(saved.enemies[0].hp==f.enemies[0].hp and saved.enemies[0].hp<100,"same missile hit after resume")
	f = F.new()
	for i in 120*65:
		f.focus = i>22
		tick(f,true,true)
	check(f.pilot.kills<3 and f.missiles==5 and f.safe_time<=0,"held buttons cannot clear patrol or fire on future lock")
	f = F.new()
	for i in 120*40:
		Pilot.combat(f,f.STEP)
		if f.pilot.kills==3: break
	check(f.safe_time>269. and f.pilot.credits==480 and f.pilot.rep==4,"lead and dodge defeat opening patrol")
	check(arrive(f,0),"bring bounties home")
	f.interact()
	check(f.docked,"dock to refit")
	f = roundtrip(f)
	f.pilot.trade(5)
	check(f.pilot.ship==0 and f.pilot.credits==480,"first patrol does not buy a freighter")
	f.pilot.trade(4)
	for i in 5:
		f.launch()
		check(f.safe_time>0 and f.enemies[0].hp<=0 and f.pilot.credits==60,"no bounty reset at launch")
		f.dock(false)
	f.launch()
	f.safe_time = .004
	tick(f)
	check(f.raids==1 and f.enemies[0].hp>0 and f.enemies[0].p!=f.ANCHOR[0],"later patrol attacks from new angle")
	f = F.new()
	for i in 430: tick(f,true)
	check(f.overheated,"sustained fire trips heat cutoff")
	for i in 280: tick(f)
	check(f.heat==0 and not f.overheated,"guns cool")
	f = F.new()
	for i in 510: f.step(f.STEP,Vector2(.3,.1),Vector2.ZERO,false,true,false,false)
	check(f.winded and not f.boost,"boost cutoff")
	f = F.new()
	f.pos = f.rocks[0].p+Vector3(0,0,27.6)
	f.vel = Vector3.FORWARD*100.
	tick(f)
	check(f.shield<60 and f.vel.z>0,"rock collision")
	check(not f.clear_line(f.rocks[0].p+Vector3.BACK*64,f.rocks[0].p+Vector3.FORWARD*64),"cover blocks fire")

func mining():
	var f := F.new()
	check(arrive(f,1),"arrive at mine")
	f.basis = Basis.looking_at(f.SEAMS[0]-f.pos)
	for i in 280: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,true,false,true,false)
	check(f.pilot.cargo==0 and f.drill<0,"held fire overloads the drill")
	f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,true,false,false,false)
	for i in 125: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,true,false,true,false)
	f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,true,false,false,false)
	check(f.pilot.cargo==1 and f.seams[0]<=0,"release in nickel band")
	f.basis = Basis.looking_at(f.SEAMS[1]-f.pos)
	for i in 178: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,true,false,true,false)
	f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,true,false,false,false)
	check(f.pilot.cargo==2 and f.pilot.crystals==1,"opal uses different timing")
	check(arrive(f,0),"fly ore home")
	f.interact()
	check(f.pilot.credits==275 and f.pilot.cargo==0,"mineral sale and opal premium")
	f.launch()
	f = roundtrip(f)
	check(f.seams[0]<=0 and f.recover[0]>0,"depletion survives docking and save")
	f.update_sector(150.)
	check(f.seams[0]>0,"new seam appears later")

func work_and_discovery():
	var f := F.new()
	check(f.known_sites()==7 and arrive(f,2),"buoy before hidden site")
	f.interact()
	for i in 140: tick(f,true)
	check(f.work==2 and f.scan==0 and f.trace==0,"work requires aim")
	for i in 140:
		f.basis = Basis.looking_at(f.work_point()-f.pos)
		tick(f,true)
	f = roundtrip(f)
	check(f.scan==1 and f.trace>0 and f.work==2,"resume a partial survey")
	for i in 210:
		if f.work<0: break
		f.basis = Basis.looking_at(f.work_point()-f.pos)
		tick(f,true)
	f.interact()
	check(f.work<0 and f.pilot.charted and f.pilot.credits==295,"three echoes, one payout")
	check(arrive(f,3),"approach wreck")
	f.interact()
	for i in 210:
		if f.work<0: break
		f.basis = Basis.looking_at(f.work_point()-f.pos)
		tick(f,true)
	check(f.clamps==2 and not f.pilot.stripped,"salvage waits for choice")
	var broker := roundtrip(f)
	broker.decide(false)
	broker.decide(true)
	f.decide(true)
	check(f.pilot.rep==6 and f.pilot.credits==420 and broker.pilot.credits==755,"consequential one-time choice")
	check(f.pilot.mineral_price(0)==broker.pilot.mineral_price(0)+14,"economic consequence of broadcast")
	f = roundtrip(f)
	check(f.known_sites()==8 and arrive(f,7),"vault route unlocks and reaches staging point")
	for i in 300: tick(f)
	check(f.gate==0 and -f.basis.z.dot((f.site()-f.pos).normalized())>.999,"approach aligned before gate")
	f.interact()
	for i in 120*16:
		if f.gate>=3: break
		var local: Vector3 = f.basis.inverse()*(f.site()-f.pos)
		var stick := Vector2(atan2(local.x,-local.z),atan2(-local.y,-local.z))*5.
		f.step(f.STEP,stick.limit_length(),Vector2.ZERO,false,false,false,false)
	check(f.pilot.archive and f.pilot.credits==1240 and f.pilot.rep==12,"manually fly all three gates")
	f = roundtrip(f)
	check(f.pilot.archive and f.gate==3,"beacon persists")
	f.plot(7)
	for i in 120*9: tick(f)
	check(f.interaction()==7,"stage at refuge")
	f.interact()
	check(f.pilot.evac=="aboard" and f.pilot.used()==2,"load escape pod")
	var tow := roundtrip(f)
	tow.dock(true)
	check(tow.pilot.evac=="waiting" and tow.pilot.used()==0,"pod returns to refuge if pilot lost")
	check(arrive(f,0),"bring the crew home")
	f.interact()
	check(f.pilot.evac=="home" and f.pilot.rep==15 and f.pilot.credits==1920,"rescue payout at landing")
	f.dock(false)
	check(f.pilot.credits==1920,"no duplicate rescue pay")
	for i in 4: f.pilot.buy_freight()
	f.launch()
	check(arrive(f,5),"carry a full hold of water to Lumen")
	f.interact()
	f.pilot.trade(5)
	f.launch()
	check(f.pilot.ship==1 and f.missiles==8 and f.pilot.credits==20,"earn a Wayfarer through exploration and trade")
	print("Discovery, evacuation and freight financed a Wayfarer in %.1f simulated seconds"%f.time)

func freight_and_convoy():
	var f := F.new()
	f.dock(false)
	f.pilot.buy_freight()
	f.launch()
	check(arrive(f,5) and f.time>17.,"long trip to Lumen")
	check(f.pilot.convoy=="waiting","freight run does not start the rescue")
	f.interact()
	check(f.pilot.deliveries==1 and f.pilot.credits==150,"water sold at Lumen")
	f.pilot.buy_freight()
	f.launch()
	check(arrive(f,0),"return to Vesper")
	f.interact()
	check(f.pilot.deliveries==2 and f.pilot.credits==222,"fuel backhaul")
	f.launch()
	check(arrive(f,6) and f.pilot.convoy=="active","arrive under fire at Lantern")
	var lost := roundtrip(f)
	lost.update_sector(96.)
	check(lost.pilot.convoy=="lost" and lost.pilot.market(1)==160,"lost convoy shortage")
	for i in 120*40:
		Pilot.combat(f,f.STEP)
		if f.pilot.convoy!="active": break
	check(f.pilot.convoy=="saved" and f.pilot.market(0)==189 and f.integrity>0,"rescue freighter")
	f = roundtrip(f)
	f.pilot.buy_freight()
	var before := f.pilot.credits
	f.hull = 0.
	tick(f)
	check(f.docked and f.pilot.used()==0 and f.pilot.port==1 and f.pilot.credits==before-ceili(before*.12),"rescue loses cargo and tow fee")
	check(f.pilot.losses==1 and f.pilot.convoy=="saved","rescue keeps consequences")
	var p := f.pilot
	p.credits = 16000
	p.rep = 0
	p.trade(9)
	check(p.ship==0,"interceptor needs rank")
	p.rep = 19
	p.trade(5)
	p.trade(7)
	p.trade(8)
	check(p.capacity()==11 and p.fitted==[7,8] and p.credits==12780,"hauler with two utilities")
	for i in 11: p.buy_freight()
	p.trade(9)
	check(p.ship==1 and p.used()==11 and 9 not in p.owned,"cannot shrink below freight volume")
	p.visit(0)
	p.trade(9)
	f.launch()
	check(p.ship==2 and p.fitted==[8] and f.hull==85 and f.missiles==10,"interceptor launch and slot limit")

func legacy():
	var f := F.new()
	f.pilot.owned = [0,1,3,4,5]
	f.pilot.charted = true
	f.pilot.ship = 1
	f.pilot.weapon = 1
	f.enemies.resize(3)
	var state := {}
	var p := {}
	for key in Profile.LEGACY_FLIGHT: state[key] = f.get(key)
	for key in Profile.LEGACY_PILOT: p[key] = f.pilot.get(key)
	var file := FileAccess.open(Profile.PATH,FileAccess.WRITE)
	file.store_string(JSON.stringify({"version":1,"flight":JSON.from_native(state),"pilot":JSON.from_native(p)}))
	file.close()
	var loaded := F.new()
	check(Profile.new().restore(loaded),"read first patrol save")
	check(loaded.pilot.ship==1 and loaded.pilot.fitted==[3,4] and loaded.scan==3 and loaded.enemies.size()==5,"migrate gear and discoveries")
	var v2:=F.new()
	v2.pilot.convoy="saved"
	v2.pilot.evac="aboard"
	v2.pilot.charted=true
	v2.pilot.stripped=true
	v2.pilot.recorder="public"
	v2.gate=3
	v2.pilot.archive=true
	v2.pilot.credits=4330
	state.clear()
	p.clear()
	for key in Profile.FLIGHT: state[key]=v2.get(key)
	for key in Profile.PILOT: p[key]=v2.pilot.get(key)
	file = FileAccess.open(Profile.PATH,FileAccess.WRITE)
	file.store_string(JSON.stringify({"version":2,"flight":JSON.from_native(state),"pilot":JSON.from_native(p)}))
	file.close()
	loaded=F.new()
	check(Profile.new().restore(loaded) and loaded.pilot.evac=="aboard" and loaded.pilot.credits==4330 and loaded.op.stars()==0,"migrate Lantern crew and balance")
	file = FileAccess.open(Profile.PATH,FileAccess.WRITE)
	file.store_string("{}")
	file.close()
	check(not Profile.new().restore(loaded),"reject broken save")

func test():
	combat()
	mining()
	work_and_discovery()
	freight_and_convoy()
	legacy()
	await pad_flow()
	if failed==0: print("Sable Reach flight check passed")
	quit(int(failed>0))

func press(button: JoyButton, down: bool):
	var ev := InputEventJoypadButton.new()
	ev.button_index = button
	ev.pressed = down
	Input.parse_input_event(ev)
	Input.flush_buffered_events()
	await physics_frame
	await physics_frame

func tap(button: JoyButton):
	await press(button,true)
	await press(button,false)

func pad_flow():
	var game := Game.new()
	game.sandbox = true
	root.add_child(game)
	await process_frame
	await tap(JOY_BUTTON_B)
	check(game.mode=="flight" and game.pad and not game.sim.lesson.phase,"east launches free flight")
	await tap(JOY_BUTTON_BACK)
	check(game.sim.cockpit,"Select changes camera")
	await tap(JOY_BUTTON_LEFT_STICK)
	check(game.sim.cruise,"L3 starts cruise")
	await tap(JOY_BUTTON_X)
	await tap(JOY_BUTTON_DPAD_DOWN)
	await tap(JOY_BUTTON_A)
	check(game.mode=="flight" and game.sim.auto and game.sim.waypoint==1,"chart via pad")
	await tap(JOY_BUTTON_START)
	var p := game.sim.pos
	await tap(JOY_BUTTON_DPAD_DOWN)
	await tap(JOY_BUTTON_A)
	check(game.mode=="pause" and game.sim.invert and game.sim.pos==p,"pause freezes and toggles")
	await tap(JOY_BUTTON_B)
	game._notification(Node.NOTIFICATION_APPLICATION_PAUSED)
	check(game.mode=="pause","sleep pauses flight")
	game._notification(Node.NOTIFICATION_WM_GO_BACK_REQUEST)
	check(game.mode=="flight","Android back")
	var trigger := InputEventJoypadMotion.new()
	trigger.axis = JOY_AXIS_TRIGGER_RIGHT
	for pressure in [.27,.6,0.]:
		trigger.axis_value = pressure
		Input.parse_input_event(trigger.duplicate())
		Input.flush_buffered_events()
		await physics_frame
		check(Input.is_action_pressed("sr_fire")==bool(pressure>.32),"digital trigger threshold")
	game.sim.dock(false)
	game.enter("dock")
	await tap(JOY_BUTTON_DPAD_LEFT)
	await tap(JOY_BUTTON_DPAD_DOWN)
	await tap(JOY_BUTTON_A)
	check(game.page==2 and game.sim.pilot.freight==1,"buy freight by pad")
	await tap(JOY_BUTTON_B)
	check(game.mode=="flight" and not game.sim.docked,"launch by pad")
	await tap(JOY_BUTTON_X)
	await tap(JOY_BUTTON_DPAD_RIGHT)
	check(game.mode=="dispatch","chart to dispatch via pad")
	await tap(JOY_BUTTON_DPAD_UP)
	await tap(JOY_BUTTON_A)
	check(game.mode=="dispatch" and game.cursor==7,"lock protected by reputation")
	await tap(JOY_BUTTON_DPAD_DOWN)
	await tap(JOY_BUTTON_DPAD_DOWN)
	await tap(JOY_BUTTON_Y)
	await tap(JOY_BUTTON_A)
	check(game.mode=="flight" and game.sim.op.m.ace==1,"select Mother Nine and launch")
	await tap(JOY_BUTTON_RIGHT_STICK)
	check(game.sim.drive.cooldown>0,"R3 activates ability")
	await tap(JOY_BUTTON_X)
	check(game.mode=="orders","contract menu")
	await tap(JOY_BUTTON_DPAD_DOWN)
	await tap(JOY_BUTTON_A)
	check(game.mode=="report","withdraw with debrief")
	await tap(JOY_BUTTON_A)
	check(game.mode=="flight" and game.sim.op.record.report.is_empty(),"resume after withdraw")
	game.sim.pilot.credits=10000
	game.sim.pilot.rep=25
	game.sim.op.record.medals=[4,4,2,0,0,0,0,0]
	game.sim.op.record.drop[0]=true
	game.sim.dock(false)
	game.enter("dock")
	await tap(JOY_BUTTON_DPAD_RIGHT)
	await tap(JOY_BUTTON_DPAD_DOWN)
	await tap(JOY_BUTTON_A)
	check(game.sim.pilot.ship==3 and game.sim.pilot.credits==7000,"buy Bastion")
	await tap(JOY_BUTTON_DPAD_RIGHT)
	await tap(JOY_BUTTON_DPAD_RIGHT)
	for i in 4:
		await tap(JOY_BUTTON_DPAD_DOWN)
		await tap(JOY_BUTTON_A)
	var ship:=game.sim.pilot
	check(ship.mod==1 and ship.trim and ship.jets and ship.paint,"equip weapon tech and earned cosmetics")
	await tap(JOY_BUTTON_B)
	game.sim.op.record.offer=1
	game.sim.pilot.freight=1
	game.enter("signal")
	await tap(JOY_BUTTON_DPAD_UP)
	await tap(JOY_BUTTON_A)
	check(game.mode=="flight" and ship.freight==0,"pay toll by pad")
	await tap(JOY_BUTTON_X)
	await tap(JOY_BUTTON_DPAD_LEFT)
	check(game.mode=="atlas","open atlas")
	await tap(JOY_BUTTON_RIGHT_SHOULDER)
	await tap(JOY_BUTTON_A)
	check(game.area==1 and game.mode=="atlas","locked region")
	await tap(JOY_BUTTON_Y)
	await tap(JOY_BUTTON_A)
	check(game.mode=="atlas" and game.area==0,"locate contract")
	await tap(JOY_BUTTON_A)
	check(game.mode=="flight" and game.sim.outer(),"jump")
	await tap(JOY_BUTTON_X)
	await tap(JOY_BUTTON_Y)
	check(game.sim.galaxy.d.seeking,"seek signal")
	await tap(JOY_BUTTON_B)
	check(not game.sim.galaxy.d.seeking,"cancel search")
	game.sim.dock(false)
	game.enter("dock")
	await tap(JOY_BUTTON_Y)
	game.sim.galaxy.d.alloy=5
	game.sim.galaxy.d.science=5
	await tap(JOY_BUTTON_A)
	check(game.mode=="workshop" and game.sim.pilot.armor()==193,"research from dock")
	game.sim.galaxy.d.flags.fill(126)
	await tap(JOY_BUTTON_DPAD_UP)
	await tap(JOY_BUTTON_A)
	check(game.mode=="ending","open final choice")
	await tap(JOY_BUTTON_DPAD_DOWN)
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_A)
	check(game.mode=="workshop" and game.sim.pilot.armor()==213 and game.sim.galaxy.d.ending==2,"Citadel once")
	game.sound.stop_all()
	game.queue_free()
	await process_frame
