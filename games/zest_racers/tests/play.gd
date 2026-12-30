extends SceneTree
## Integration pass using normal input and the actual user:// save in an
## isolated XDG profile, including re-instantiation after a handheld pause.
var game
var issues := 0
const Game = preload("res://main.tscn")
const Race = preload("res://scripts/race.gd")
const SLOT = 3

class SplitPad extends "res://scripts/duo.gd":
	func device(i: int) -> int:
		return assigned(i,[SLOT])

func check(value, reason):
	if not value:
		printerr("FAIL ",reason)
		issues += 1

func key(code, held):
	var ev := InputEventKey.new()
	ev.physical_keycode = code
	ev.keycode = code
	ev.pressed = held
	Input.parse_input_event(ev)
	Input.flush_buffered_events()

func tap(code):
	await process_frame
	key(code,true)
	for i in 4:
		await physics_frame
	await process_frame
	key(code,false)
	for i in 4:
		await physics_frame

func button(code,pressed,slot := SLOT):
	var ev := InputEventJoypadButton.new()
	ev.device = slot
	ev.button_index = code
	ev.pressed = pressed
	Input.parse_input_event(ev)
	Input.flush_buffered_events()

func axis(code,value):
	var ev := InputEventJoypadMotion.new()
	ev.device = SLOT
	ev.axis = code
	ev.axis_value = value
	Input.parse_input_event(ev)
	Input.flush_buffered_events()

func pad_tap(code):
	for pressed in [true,false]:
		button(code,pressed)
		for i in 3:
			await physics_frame
		await process_frame

func boot_handheld():
	if game:
		game.sound.stop_all()
		game.free()
		await process_frame
	game = Game.instantiate()
	game.handheld = true
	game.android = true
	root.add_child(game)
	await process_frame

func handheld():
	await boot_handheld()
	check(game.pad and game.prompt("ok")=="B" and game.prompt("help")=="Select","handheld before first input")
	game.profile.erase("buttons")
	game.profile.stars = 2
	game.save()
	await boot_handheld()
	check(game.profile.stars==2 and game.profile.buttons=="RG477V","old profile gets handheld lettering")
	for names in [["B","A","Y","X"],["A","B","X","Y"]]:
		var labels := [game.prompt("ok"),game.prompt("cancel"),game.prompt("reverse_track"),game.prompt("tour")]
		check(labels==names,"menu face prompts "+str(labels))
		labels = [game.prompt("go",0,true),game.prompt("stop",0,true),game.prompt("item",0,true),game.prompt("skill")]
		check(labels==names,"driving face prompts "+str(labels))
		check([game.prompt("go"),game.prompt("stop"),game.prompt("slide"),game.prompt("item"),game.prompt("start"),game.prompt("taunt")]==["R2","L2","R1","L1","Start","R3"],"handheld shoulders and system buttons")
		game.set_physics_process(false)
		for pair in [[JOY_BUTTON_A,"go"],[JOY_BUTTON_B,"stop"],[JOY_BUTTON_X,"item"],[JOY_BUTTON_Y,"skill"]]:
			button(pair[0],true)
			check(Input.is_action_pressed(pair[1]),"pressed "+pair[1])
			button(pair[0],false)
			check(not Input.is_action_pressed(pair[1]),"released "+pair[1])
		# Let the simultaneous face-button probe expire before using the menu.
		await physics_frame
		await physics_frame
		game.set_physics_process(true)
		await pad_tap(JOY_BUTTON_DPAD_RIGHT)
		if names[0]=="B":
			await boot_handheld()
			check(game.profile.buttons=="Xbox","D-pad label change before confirm persists")
	await tap(KEY_H)
	check(game.controls_open and game.prompt("item")=="X" and game.prompt("go")=="W","keyboard guide")
	axis(JOY_AXIS_LEFT_X,0.12)
	axis(JOY_AXIS_TRIGGER_LEFT,0.15)
	button(JOY_BUTTON_GUIDE,true)
	button(JOY_BUTTON_GUIDE,false)
	check(not game.pad,"drift and system button ignored")
	axis(JOY_AXIS_LEFT_X,0.7)
	for i in 4:
		await physics_frame
	check(game.pad and game.profile.buttons=="RG477V","stick restores pad hints without changing labels")
	axis(JOY_AXIS_LEFT_X,0)
	axis(JOY_AXIS_TRIGGER_LEFT,0)
	await pad_tap(JOY_BUTTON_BACK)
	check(not game.controls_open and not game.quit_prompt,"Select closes guide")
	await pad_tap(JOY_BUTTON_BACK)
	check(game.controls_open,"Select opens guide")
	await pad_tap(JOY_BUTTON_A)
	await pad_tap(JOY_BUTTON_RIGHT_SHOULDER)
	check(game.page==1,"R1 style")
	await pad_tap(JOY_BUTTON_LEFT_SHOULDER)
	check(game.players()==2,"L1 players")
	await pad_tap(JOY_BUTTON_LEFT_SHOULDER)
	game.page = 0
	await pad_tap(JOY_BUTTON_X)
	check(game.profile.reverse,"Y changes direction")
	await pad_tap(JOY_BUTTON_X)
	await pad_tap(JOY_BUTTON_Y)
	check(game.mode=="tour","X opens Tour")
	await pad_tap(JOY_BUTTON_B)
	check(game.mode=="garage","A returns to garage")
	await pad_tap(JOY_BUTTON_A)
	check(game.mode=="race","B launches")
	await drive_handheld()
	game.go_garage()
	game.profile.stars = 0
	game.profile.players = 0
	game.profile.erase("buttons")
	game.save()
	game.sound.stop_all()
	game.free()
	await process_frame

func drive_handheld():
	var r = game.race
	var c = r.cars[0]
	r.countdown = 0
	for test in [[JOY_AXIS_TRIGGER_RIGHT,16,"go"],[JOY_AXIS_TRIGGER_LEFT,15,"stop"]]:
		axis(test[0],0.31)
		check(not Input.is_action_pressed(test[2]),"trigger deadzone")
		axis(test[0],0.33)
		check(Input.is_action_pressed(test[2]),"trigger axis")
		button(test[1],true)
		axis(test[0],0)
		check(Input.is_action_pressed(test[2]),"digital report held after axis release")
		button(test[1],false)
		check(not Input.is_action_pressed(test[2]),"both reports released")
		button(test[1],true)
		check(Input.is_action_pressed(test[2]),"Android digital trigger")
		axis(test[0],1)
		button(test[1],false)
		check(Input.is_action_pressed(test[2]),"axis held after digital release")
		axis(test[0],0)
	button(16,true)
	axis(JOY_AXIS_LEFT_X,-0.85)
	for i in 12:
		await physics_frame
	check(c.speed>0 and c.steer<0,"R2 drives and left stick steering")
	axis(JOY_AXIS_LEFT_X,0)
	c.speed = 22
	button(JOY_BUTTON_DPAD_RIGHT,true)
	button(JOY_BUTTON_RIGHT_SHOULDER,true)
	for i in 27:
		await physics_frame
	check(c.steer>0 and c.drift>0,"D-pad turn and R1 drift")
	button(JOY_BUTTON_DPAD_RIGHT,false)
	button(JOY_BUTTON_RIGHT_SHOULDER,false)
	button(16,false)
	var speed: float = c.speed
	button(15,true)
	for i in 6:
		await physics_frame
	check(c.speed<speed-0.9,"L2 brakes")
	c.held = Race.ICE
	button(JOY_BUTTON_LEFT_SHOULDER,true)
	button(15,false)
	for i in 3:
		await physics_frame
	check(c.held<0 and c.item_status=="FIRED BACK" and r.objects[0].speed<0,"quick L2 + L1 rear shot")
	c.held = Race.GUARD
	button(JOY_BUTTON_LEFT_SHOULDER,true)
	for i in 4:
		await physics_frame
	check(c.held==Race.GUARD,"held item button cannot spend next pickup")
	button(JOY_BUTTON_LEFT_SHOULDER,false)
	await pad_tap(JOY_BUTTON_X)
	check(c.guard>0 and c.held<0 and c.item_status=="USED","Y uses item")
	await pad_tap(JOY_BUTTON_Y)
	await pad_tap(JOY_BUTTON_RIGHT_STICK)
	check(c.charge<1 and c.taunt>0,"X skill and R3 taunt")
	await pad_tap(JOY_BUTTON_START)
	await pad_tap(JOY_BUTTON_DPAD_UP)
	await pad_tap(JOY_BUTTON_DPAD_UP)
	await pad_tap(JOY_BUTTON_A)
	check(game.mode=="pause" and game.controls_open,"pause controls")
	await pad_tap(JOY_BUTTON_B)
	await pad_tap(JOY_BUTTON_START)
	c.held = Race.SODA
	button(16,true)
	button(JOY_BUTTON_LEFT_SHOULDER,true)
	game._notification(Node.NOTIFICATION_APPLICATION_PAUSED)
	check(game.mode=="pause" and not Input.is_action_pressed("go") and not game.pending_use,"sleep clears gas and queued shot")
	button(16,false)
	button(JOY_BUTTON_LEFT_SHOULDER,false)
	await pad_tap(JOY_BUTTON_START)
	button(15,true)
	game.controller_change(SLOT,false)
	check(game.mode=="pause" and not Input.is_action_pressed("stop") and c.held==Race.SODA,"disconnect clears brake and pauses")
	button(15,false)
	game.go_garage()
	game.profile.players = 1
	game.start_race()
	game.duo = SplitPad.new(true,true)
	check(game.duo.assigned(0,[3,7])==3 and game.duo.assigned(1,[3,7])==7,"two controllers")
	check(game.prompt("item",0)=="L1" and game.prompt("item",1)=="/","split prompts by device")
	r = game.race
	r.countdown = 0
	r.cars[0].held = Race.GUARD
	r.cars[1].held = Race.GUARD
	button(16,true)
	await pad_tap(JOY_BUTTON_LEFT_SHOULDER)
	button(16,false)
	check(r.cars[0].speed>0 and r.cars[0].guard and not r.cars[1].speed and not r.cars[1].guard,"built-in pad drives P1 only")

func _initialize():
	call_deferred("play")

func play():
	if not OS.get_user_data_dir().contains("/zest-check."):
		printerr("Run via tests/check.sh for an isolated save")
		quit(2)
		return
	await handheld()
	game = Game.instantiate()
	root.add_child(game)
	button(15,true)
	button(16,true)
	check(not Input.is_action_pressed("go") and not Input.is_action_pressed("stop"),"digital fallback restricted to Android")
	button(15,false)
	button(16,false)
	check(game.prompt("go")=="W" or game.prompt("go")=="RT","desktop prompts")
	for i in 3:
		await physics_frame
	await tap(KEY_DOWN)
	await tap(KEY_RIGHT)
	await tap(KEY_DOWN)
	await tap(KEY_LEFT)
	check(game.profile.driver==1 and game.profile.kart==3,"garage selection")
	await tap(KEY_P)
	check(game.mode=="race","start")
	if game.mode!="race":
		quit(1)
		return
	game.race.countdown = 0.1
	key(KEY_W,true)
	var times := []
	var t := Time.get_ticks_usec()
	var capture := OS.get_environment("CAPTURE_DIR")
	var step := 0
	while game.race.time<6.4 and game.mode=="race":
		await process_frame
		var now := Time.get_ticks_usec()
		times.append((now-t)*0.001)
		t = now
		var s: float = game.race.cars[0].s
		if s>48 and step==0:
			key(KEY_RIGHT,true)
			key(KEY_SPACE,true)
			step = 1
		if s>70 and step==1:
			key(KEY_X,true)
			step = 2
		if s>81 and step==2:
			key(KEY_X,false)
			key(KEY_RIGHT,false)
			step = 3
		if s>95 and step==3:
			key(KEY_SPACE,false)
			step = 4
		if not capture.is_empty() and times.size()%8==1:
			await RenderingServer.frame_post_draw
			root.get_texture().get_image().save_jpg(capture+"/motion%04d.jpg"%times.size(),0.9)
	if capture.is_empty() and DisplayServer.get_name()!="headless":
		times.sort()
		print("Desktop update intervals ",times.size()," frames, median ",times[times.size()/2],"ms p99 ",times[int(times.size()*0.99)],"ms")
	key(KEY_W,false)
	check(step==4 and game.race.cars[0].speed>0,"throttle")
	await tap(KEY_ESCAPE)
	check(game.mode=="pause","escape")
	await tap(KEY_ESCAPE)
	check(game.mode=="race","resume")
	game._notification(Node.NOTIFICATION_APPLICATION_PAUSED)
	var before = game.race.snapshot()
	check(game.mode=="pause","sleep")
	game.sound.stop_all()
	game.free()
	await process_frame
	game = Game.instantiate()
	root.add_child(game)
	check(game.mode=="pause" and game.race.snapshot()==before,"resume saved state")
	await tap(KEY_UP)
	await tap(KEY_ENTER)
	check(game.mode=="garage","pause to garage")
	await pad_tap(JOY_BUTTON_DPAD_UP)
	check(game.cursor==5,"D-pad menu")
	await pad_tap(JOY_BUTTON_START)
	check(game.mode=="race","pad start")
	await pad_tap(JOY_BUTTON_START)
	check(game.mode=="pause","pad pause")
	await pad_tap(JOY_BUTTON_DPAD_UP)
	await pad_tap(JOY_BUTTON_A)
	check(game.mode=="garage","south button")
	game.profile.mode = 1
	game.start_race()
	game.race.countdown = 0.0
	game.race.cars[0].s = game.race.track.length*3-0.01
	game.race.cars[0].speed = 29.0
	for i in 4:
		await physics_frame
	check(game.mode=="result" and game.points[0]==10,"cup result")
	game.sound.stop_all()
	game.free()
	await process_frame
	game = Game.instantiate()
	root.add_child(game)
	check(game.mode=="pause" and game.round_id==1 and game.points[0]==10,"cup save")
	check(game.race.rival>=1,"cup rivalry")
	await process_frame
	await process_frame
	game.go_garage()
	await tap(KEY_F)
	await tap(KEY_TAB)
	await tap(KEY_TAB)
	await tap(KEY_DOWN)
	await tap(KEY_RIGHT)
	check(game.players()==2 and game.profile.p2.driver==2,"split setup")
	await tap(KEY_P)
	check(game.race.humans==2 and game.world.cameras.size()==2,"two cameras")
	game.race.countdown = 0.0
	key(KEY_W,true)
	key(KEY_LEFT,true)
	for i in 38:
		await physics_frame
	key(KEY_W,false)
	key(KEY_LEFT,false)
	var a = game.race.cars[0]
	var b = game.race.cars[1]
	check(a.speed>1 and b.speed==0 and b.steer<0 and a.steer==0,"separate throttle and steering")
	var gate: float = game.race.track.gates[0]
	var start: float = a.s
	a.s = gate+2
	game.world.update(game.race)
	var fruit = game.world.island.fruit[0]
	check(fruit.visible and fruit.layers==4,"passed orange visible only to trailing camera")
	game.race.spawn_object(0,Race.TWISTER,a.x,-54.0,4.0)
	game.world.update(game.race)
	check(game.world.pool[0].layers==4,"rear shot visible to trailing player without blocking driver")
	game.race.objects.clear()
	a.s = start
	game.world.update(game.race)
	check(fruit.visible and fruit.layers==6,"both players approaching fruit")
	var opponent = game.race.cars[4]
	opponent.invisible = 1.0
	game.world.update(game.race)
	var ghost = game.world.ghosts[4]
	check(ghost!=null and ghost.visible and ghost.body.layers==6,"Vanish pass visible to both racers")
	opponent.invisible = 0.0
	game.world.update(game.race)
	check(game.world.karts[4].visible and not ghost.visible,"Vanish returns to solid kart")
	a.held = 0
	b.held = 0
	await tap(KEY_SLASH)
	check(b.held<0 and a.held==0,"P2 item")
	await tap(KEY_X)
	await tap(KEY_E)
	await tap(KEY_COMMA)
	check(a.held<0 and a.charge<2 and b.charge==12 and b.taunt>0,"separate specials")
	game.pause()
	before = game.race.snapshot()
	game.sound.stop_all()
	game.free()
	await process_frame
	game = Game.instantiate()
	root.add_child(game)
	check(game.race.humans==2 and game.race.snapshot()==before,"split restore")
	await process_frame
	await process_frame
	game.go_garage()
	game.profile.mode = 2
	game.start_race()
	check(game.race.humans==1,"solo overrides split")
	await process_frame
	await process_frame
	game.race.countdown = 0
	for i in 35:
		game.race.tick(1.0/120,0,true,false,false)
	game.race.cars[0].s = game.race.track.length*3-0.001
	game.race.tick(1.0/120,0,true,false,false)
	game.finish()
	await process_frame
	await process_frame
	var samples = game.race.replay
	game.go_garage()
	game.sound.stop_all()
	game.free()
	await process_frame
	game = Game.instantiate()
	root.add_child(game)
	game.start_race()
	check(not samples.is_empty() and game.race.ghost==samples,"PB playback after restart")
	await process_frame
	game.go_garage()
	game.profile.mode = 5
	game.start_race()
	var seed_value = game.race.rng.state
	await process_frame
	game.start_race()
	check(game.race.rng.state==seed_value and game.race.humans==1,"fixed daily draw")
	await process_frame
	game.go_garage()
	game.profile.mode = 6
	game.profile.players = 0
	game.start_race()
	for i in 4:
		check(game.race.track.id==i+3,"Sky Cup order")
		await process_frame
		game.race.cars[0].s = game.race.track.length*3-0.01
		game.race.cars[0].speed = 31.0
		game.race.countdown = 0
		for j in 3:
			await physics_frame
		if i<3:
			await tap(KEY_ENTER)
	check(game.points[0]==40 and game.profile.trophies.get("6-1",0)==3,"Sky Cup gold")
	game.go_garage()
	game.cursor = 3
	await tap(KEY_RIGHT)
	check(game.profile.mode==7 and game.rounds()==3,"Wild Cup selected")
	await tap(KEY_P)
	for j in 3:
		check(game.race.track.id==7+j,"Wild Cup order")
		await process_frame
		game.race.countdown = 0
		game.race.cars[0].s = game.race.track.length*3-0.05
		game.race.cars[0].speed = 34
		for i in 3:
			await physics_frame
		if j<2:
			await tap(KEY_ENTER)
	check(game.points[0]==30 and game.profile.trophies.get("7-1",0)==3,"Wild Cup gold")
	game.go_garage()
	game.profile.mode = 0
	game.profile.track = 0
	game.cursor = 4
	await tap(KEY_LEFT)
	check(game.profile.track==9,"all tracks in garage")
	await tap(KEY_P)
	check(game.race.track.id==9 and not game.race.arena,"last circuit")
	game.go_garage()
	game.profile.mode = 2
	game.profile.track = 0
	await tap(KEY_G)
	await tap(KEY_P)
	check(game.race.track.reverse and game.race.ghost.is_empty(),"separate reverse trial")
	game.race.countdown = 0
	game.race.cars[0].speed = 28
	game.race.cars[0].s = 3*game.race.track.length-0.01
	for i in 6:
		await physics_frame
	check(game.mode=="result" and game.best_key()=="0-trial-reverse" and game.profile.ghosts.has("0-trial-reverse"),"reverse record")
	game.go_garage()
	game.profile.mode = 7
	game.profile.players = 1
	await pad_tap(JOY_BUTTON_Y)
	check(game.mode=="tour","north opens Tour")
	await tap(KEY_RIGHT)
	await tap(KEY_ENTER)
	check(game.mode=="tour" and game.profile.tour_cursor==10,"locked chapter")
	await tap(KEY_LEFT)
	await tap(KEY_ESCAPE)
	await tap(KEY_T)
	await tap(KEY_DOWN)
	await tap(KEY_ENTER)
	check(game.mode=="race" and game.event_id==1 and game.race.humans==1 and not game.cup(),"career solo from multiplayer cup")
	if game.mode!="race":
		quit(1)
		return
	game.race.cars[0].drifts = game.race.rules.targets[1]
	await tap(KEY_ESCAPE)
	for i in 2:
		await tap(KEY_DOWN)
	await tap(KEY_LEFT)
	await tap(KEY_DOWN)
	await tap(KEY_LEFT)
	check(not game.profile.music and game.profile.effects==1,"audio controls")
	before = game.race.snapshot()
	game.sound.stop_all()
	game.free()
	await process_frame
	game = Game.instantiate()
	root.add_child(game)
	check(game.mode=="pause" and game.event_id==1 and game.race.snapshot()==before,"mid-mission resume")
	check(not game.profile.music and game.profile.effects==1,"persistent mix")
	await tap(KEY_ESCAPE)
	game.race.countdown = 0
	game.race.cars[0].speed = 28
	game.race.cars[0].s = 3*game.race.track.length-0.01
	for i in 6:
		await physics_frame
	check(game.profile.medals.get(1)==2,"silver on restored run")
	await tap(KEY_ENTER)
	check(game.mode=="tour" and game.profile.tour_cursor==2,"next event")
	for i in [0,2,3,4]:
		game.profile.medals[i] = 1
	game.profile.tour_cursor = 5
	await tap(KEY_ENTER)
	game.race.countdown = 0
	game.race.cars[0].speed = 28
	game.race.cars[0].medals = 3
	game.race.cars[0].s = 3*game.race.track.length-0.01
	for i in 6:
		await physics_frame
	check(game.choices("paint")==7 and game.gift.contains("Tangerine"),"chapter paint")
	check(not game.celebration.is_empty(),"chapter ceremony")
	await tap(KEY_ENTER)
	await tap(KEY_ESCAPE)
	await tap(KEY_ESCAPE)
	check(game.mode=="garage" and game.profile.players==1 and game.cup() and game.profile.reverse,"leave Tour, original setup")
	game.cursor = 2
	game.profile.paint = 5
	await tap(KEY_RIGHT)
	await tap(KEY_P)
	check(game.race.cars[0].paint==6 and game.race.humans==2 and not game.race.track.reverse,"reward paint, forward cup")
	# Earlier cup fixtures crossed this circuit in a single tick. Seed a beatable best.
	game.profile.bests[game.best_key()] = 77.0
	game.race.time = 76.0
	game.race.countdown = 0.0
	for i in 2:
		var racer = game.race.cars[i]
		racer.s = 3*game.race.track.length-(0.26 if i==0 else 0.11)
		racer.cut_lap = 2
		racer.speed = 35
	for i in 6:
		await physics_frame
	check(game.record_driver==1 and game.profile.bests.get(game.best_key())==game.race.cars[1].finish,"P2 sets shared record")
	game.sound.stop_all()
	await create_timer(0.17).timeout
	print("Keyboard, pad events, pause, sleep, all cups, split controls, ghosts, daily, Tour, reverse, mix and resume. Failures ",issues)
	quit(1 if issues else 0)
