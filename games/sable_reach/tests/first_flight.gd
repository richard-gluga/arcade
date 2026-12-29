extends SceneTree

const Game = preload("res://scripts/main.gd")
const Flight = preload("res://scripts/flight.gd")
const Profile = preload("res://scripts/profile.gd")
const Pilot = preload("res://tests/sortie_pilot.gd")
var failures := 0
var game: Game

func _initialize():
	var scratch := OS.get_environment("SABLE_TEST_ROOT")
	if scratch.is_empty() or not OS.get_user_data_dir().begins_with(scratch+"/"):
		quit(2)
		return
	call_deferred("run")

func check(ok: bool, label: String):
	if not ok:
		failures+=1
		printerr("FAILED ",label)

func restore(f: Flight) -> Flight:
	var other := Flight.new()
	var profile := Profile.new()
	check(profile.save(f) and profile.restore(other),"checkpoint readable")
	check(other.lesson.phase==f.lesson.phase and other.pilot.credits==f.pilot.credits,"phase and credits")
	check(other.scan==f.scan and other.work==f.work and other.docked==f.docked,"work and dock")
	return other

func press(button: int, down: bool):
	var ev := InputEventJoypadButton.new()
	ev.device = 2
	ev.button_index = button
	ev.pressed = down
	Input.parse_input_event(ev)
	Input.flush_buffered_events()

func trigger(value: float):
	var ev := InputEventJoypadMotion.new()
	ev.device = 2
	ev.axis = JOY_AXIS_TRIGGER_RIGHT
	ev.axis_value = value
	Input.parse_input_event(ev)
	Input.flush_buffered_events()

func tap(button: JoyButton):
	for down in [true,false]:
		press(button,down)
		await physics_frame
		await physics_frame

func run():
	# Emulate Android's raw trigger buttons and a non-zero joypad slot.
	Game.Controls.setup(true)
	game=Game.new()
	game.sandbox=true
	root.add_child(game)
	await process_frame
	var f := game.sim
	var g := f.lesson
	await tap(JOY_BUTTON_A)
	check(game.mode=="opening" and g.phase==g.WRECK,"story by default")
	await tap(JOY_BUTTON_A)
	check(g.phase==g.VESPER,"Mira responds")
	restore(f)
	await tap(JOY_BUTTON_DPAD_LEFT)
	check(g.phase==g.WRECK,"read previous line")
	await tap(JOY_BUTTON_B)
	check(game.mode=="flight" and g.phase==g.INTERCEPT,"skip directly to exercise")
	var start := f.pos
	for i in 1200: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
	check(f.pos==start and f.shield==60 and f.hull==100,"safe while learning")
	var early := restore(f)
	early.lesson.finish(early)
	check(early.enemies[0].hp==early.ENEMY_HP[0] and early.enemies[1].p==early.ANCHOR[1],"intact patrol after skip")
	await tap(JOY_BUTTON_START)
	check(game.mode=="pause","pause")
	await tap(JOY_BUTTON_START)
	press(15,true)
	check(Input.is_action_pressed("sr_brake") and not Input.is_action_pressed("sr_fire"),"digital L2")
	press(15,false)
	press(JOY_BUTTON_Y,true)
	press(16,true)
	check(Input.is_action_pressed("sr_fire") and not Input.is_action_pressed("sr_brake"),"digital R2")
	for i in 600:
		game.guided_input(f.STEP)
		if g.phase==g.BUOY: break
	press(JOY_BUTTON_Y,false)
	press(16,false)
	check(not Input.is_action_pressed("sr_fire"),"digital R2 release")
	check(g.phase==g.BUOY and f.pilot.credits==185 and f.pilot.kills==1,"jammer bounty")
	if g.phase!=g.BUOY:
		quit(1)
		return
	var auto := restore(f)
	auto.plot(2)
	for i in 600: auto.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
	check(auto.interaction()==2,"automatic approach")
	Input.action_press("sr_focus")
	Input.action_press("sr_boost")
	for i in 480: game.guided_input(f.STEP)
	Input.action_release("sr_boost")
	Input.action_release("sr_focus")
	check(f.interaction()==2 and f.vel.length()<1.,"manual boost brakes at buoy")
	await tap(JOY_BUTTON_A)
	check(f.work==2,"begin survey")
	trigger(.25)
	for i in 120: game.guided_input(f.STEP)
	check(not f.was_firing and f.trace==0 and f.scan==0,"idle trigger cannot scan")
	trigger(1.)
	press(JOY_BUTTON_DPAD_LEFT,true)
	for i in 90: game.guided_input(f.STEP)
	check(f.was_firing and f.steering.x<-.9 and not f.aligned(),"manual steering overrides tracking")
	press(JOY_BUTTON_DPAD_LEFT,false)
	for i in 360:
		game.guided_input(f.STEP)
		if f.trace>.25: break
	check(f.trace>.25 and not f.focus,"R2 alone acquires the moving echo")
	var charge := f.trace
	trigger(0.)
	for i in 24: game.guided_input(f.STEP)
	check(not f.was_firing and f.trace<charge and f.scan==0,"release stops charging")
	press(16,true)
	for i in 240:
		game.guided_input(f.STEP)
		if f.scan==1: break
	check(f.scan==1,"first echo")
	var partial := restore(f)
	for i in 600:
		game.guided_input(f.STEP)
		if game.mode=="opening": break
	press(16,false)
	check(game.mode=="opening" and g.phase==g.REPLY and f.pilot.charted and f.pilot.credits==400,"one R2 hold reaches the reply")
	# Exercise the alternative through the same input path from a saved survey.
	game.sim=partial
	game.mode="flight"
	press(JOY_BUTTON_RIGHT_SHOULDER,true)
	for i in 600:
		game.guided_input(partial.STEP)
		if game.mode=="opening": break
	press(JOY_BUTTON_RIGHT_SHOULDER,false)
	check(partial.pilot.credits==400 and partial.lesson.phase==g.REPLY and partial.missiles==5,"R1 resumes without consuming a missile")
	game.sim=f
	restore(f)
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_X)
	check(game.mode=="chart" and game.cursor==2,"chart")
	await tap(JOY_BUTTON_A)
	check(game.mode=="chart","wrong destination can be corrected")
	await tap(JOY_BUTTON_DPAD_UP)
	await tap(JOY_BUTTON_DPAD_UP)
	await tap(JOY_BUTTON_A)
	check(f.auto and f.waypoint==0 and g.phase==g.HOME,"plot Vesper")
	for i in 3600:
		game.guided_input(f.STEP)
		if f.interaction()==0: break
	check(f.interaction()==0 and f.hull==100,"return under escort")
	await tap(JOY_BUTTON_A)
	check(game.mode=="dock" and g.phase==g.REFIT and f.pilot.credits==400,"first payday")
	var payday := restore(f)
	check(not payday.op.begin(payday,8) and payday.docked,"travel encounters cannot launch from port")
	check(payday.op.begin(payday,6) and payday.pilot.credits==400 and payday.shield==60,"can save credits and take freight")
	await tap(JOY_BUTTON_DPAD_RIGHT)
	await tap(JOY_BUTTON_DPAD_RIGHT)
	await tap(JOY_BUTTON_DPAD_DOWN)
	await tap(JOY_BUTTON_A)
	check(f.pilot.credits==40 and f.shield==105 and f.pilot.rep==3,"equip shield")
	var refit := restore(f)
	await tap(JOY_BUTTON_B)
	check(game.mode=="heading","offer next jobs")
	await tap(JOY_BUTTON_A)
	check(game.mode=="flight" and not g.phase and f.waypoint==3 and f.auto,"follow recorder lead")
	check(f.enemies[0].hp<=0 and f.enemies[1].hp>0 and f.pilot.credits==40,"kill, fitting and credits persist")
	restore(f)
	for i in [1,2,3]:
		f.dock(false)
		game.cursor=i
		game.depart()
		check(f.outer() if i==3 else f.waypoint in [1,4],"alternate heading")
	game.sound.stop_all()
	game.queue_free()
	await process_frame
	await contract_check(refit)
	game.sound.stop_all()
	game.queue_free()
	await process_frame
	await practice_check()
	if not failures: print("First flight check passed")
	quit(int(failures>0))

func contract_check(f: Flight):
	# Branch from the refit checkpoint, as if resuming after a restart.
	game=Game.new()
	game.sandbox=true
	game.sim=f
	root.add_child(game)
	game.enter("dock")
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_DPAD_UP)
	await tap(JOY_BUTTON_A)
	check(game.mode=="dispatch" and game.cursor==2 and f.docked,"preview sprint while docked")
	await tap(JOY_BUTTON_START)
	check(game.mode=="heading" and game.cursor==f.lesson.DISPATCH,"back to job choice")
	await tap(JOY_BUTTON_A)
	for i in 3: await tap(JOY_BUTTON_DPAD_UP)
	await tap(JOY_BUTTON_A)
	check(game.mode=="dispatch" and game.cursor==7 and f.docked and not f.op.active(),"locked job stays docked")
	await tap(JOY_BUTTON_B)
	await tap(JOY_BUTTON_B)
	check(game.mode=="dock" and f.lesson.phase==f.lesson.REFIT and f.pilot.credits==40,"cancel keeps refit")
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_DPAD_UP)
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_A)
	check(game.mode=="flight" and f.op.job()==2 and not f.docked and not f.lesson.phase,"accept a paid job")
	if f.op.job()!=2: return
	check(restore(f).op.job()==2,"job resume after launch")
	await tap(JOY_BUTTON_X)
	check(game.mode=="orders","review orders")
	await tap(JOY_BUTTON_A)
	for i in 120*115:
		if not f.op.active(): break
		Pilot.fly(f)
	await physics_frame
	await physics_frame
	check(game.mode=="report" and not f.op.record.report.is_empty(),"complete first job")
	if f.op.record.report.is_empty(): return
	var reward: int = f.op.REWARDS[2]+f.op.record.medals[2]*f.op.MEDAL_PAY
	check(f.op.record.report[3]==reward and f.pilot.credits==40+reward,"base pay plus medal")
	var paid := restore(f)
	check(paid.pilot.fitted==[3] and paid.pilot.charted and paid.enemies[0].hp<=0 and paid.enemies[1].hp>0,"patrol and fittings restored")
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_X)
	await tap(JOY_BUTTON_DPAD_RIGHT)
	check(game.mode=="dispatch" and not f.docked,"find more jobs through the normal chart")
	await tap(JOY_BUTTON_DPAD_LEFT)
	check(game.mode=="chart","return to chart")
	for i in game.cursor: await tap(JOY_BUTTON_DPAD_UP)
	await tap(JOY_BUTTON_A)
	for i in 600:
		if f.interaction()==0: break
		f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
	await tap(JOY_BUTTON_A)
	check(f.docked and f.pilot.credits==40+reward and f.shield==105,"dock again with one payout")
	check(not f.op.can_begin(f),"regular docking keeps normal launch rules")

func practice_check():
	# A pre-introduction v4 save can rehearse the lesson without rewriting it.
	var previous := Flight.new()
	previous.pilot.credits = 937
	previous.invert = true
	var profile := Profile.new()
	profile.music = false
	check(profile.save(previous),"write legacy fixture")
	var data: Dictionary = JSON.parse_string(FileAccess.get_file_as_string(Profile.PATH))
	data.erase("first_flight")
	var file := FileAccess.open(Profile.PATH,FileAccess.WRITE)
	file.store_string(JSON.stringify(data,"",false,true))
	file.close()
	var snapshot := FileAccess.get_file_as_string(Profile.PATH)
	change_scene_to_file("res://main.tscn")
	await scene_changed
	await process_frame
	check(current_scene.has_save and not current_scene.sim.lesson.phase,"legacy career")
	await tap(JOY_BUTTON_X)
	for i in 8: await process_frame
	check(current_scene.practice and current_scene.mode=="opening","isolated practice begins")
	check(current_scene.sim.invert and not current_scene.profile.music,"honour stored controls and music")
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_A)
	check(current_scene.mode=="flight" and current_scene.sim.lesson.phase==current_scene.sim.lesson.INTERCEPT,"play full intro")
	await tap(JOY_BUTTON_START)
	await tap(JOY_BUTTON_DPAD_UP)
	await tap(JOY_BUTTON_A)
	for i in 8: await process_frame
	check(current_scene.mode=="title" and not current_scene.practice,"exit practice")
	check(current_scene.sim.pilot.credits==937 and FileAccess.get_file_as_string(Profile.PATH)==snapshot,"practice leaves save untouched")
	# Exercise the other practice exit from a docked lesson. Even cycling
	# rivals (normally an autosave) must leave the original career intact.
	await tap(JOY_BUTTON_X)
	for i in 8: await process_frame
	var training: Flight = current_scene.sim
	training.pilot.charted = true
	training.scan = 3
	training.dock(false)
	training.lesson.change(training.lesson.REFIT)
	current_scene.enter("dock")
	await tap(JOY_BUTTON_B)
	await tap(JOY_BUTTON_DPAD_UP)
	await tap(JOY_BUTTON_A)
	await tap(JOY_BUTTON_DPAD_UP)
	await tap(JOY_BUTTON_Y)
	check(current_scene.mode=="dispatch" and training.op.record.rival==1,"preview practice jobs")
	await tap(JOY_BUTTON_A)
	for i in 8: await process_frame
	check(current_scene.mode=="title" and not current_scene.practice,"finish practice from Dispatch")
	check(FileAccess.get_file_as_string(Profile.PATH)==snapshot,"practice never writes rival or career")
	await tap(JOY_BUTTON_A)
	check(current_scene.mode=="flight" and current_scene.sim.lesson.phase==0,"resume bypasses prologue")
