extends SceneTree
## Integration pass using normal input and the actual user:// save in an
## isolated XDG profile, including re-instantiation after a handheld pause.
var game
var issues := 0
const Game = preload("res://main.tscn")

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

func pad_tap(button):
	for pressed in [true,false]:
		var ev := InputEventJoypadButton.new()
		ev.button_index = button
		ev.pressed = pressed
		Input.parse_input_event(ev)
		Input.flush_buffered_events()
		for i in 3:
			await physics_frame
		await process_frame

func _initialize():
	call_deferred("play")

func play():
	if not OS.get_user_data_dir().contains("/zest-check."):
		printerr("Run via tests/check.sh for an isolated save")
		quit(2)
		return
	game = Game.instantiate()
	root.add_child(game)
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
