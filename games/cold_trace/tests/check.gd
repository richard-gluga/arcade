extends SceneTree
const Mission = preload("res://scripts/mission.gd")
const Campaign = preload("res://scripts/campaign.gd")
const Contract = preload("res://scripts/contract.gd")
const GAME = preload("res://mission.tscn")
const DT := 1.0/60
var sim = Mission.new()
var failures := 0

func check(condition: bool, message: String):
	if not condition:
		push_error(message)
		failures += 1

func _initialize():
	call_deferred("test")

func test():
	if not OS.get_environment("XDG_DATA_HOME").contains("cold-trace-test."):
		push_error("Run tests/check.sh to use disposable saves")
		quit(1)
		return
	geometry()
	hearing()
	audio_response()
	sim = preload("res://tests/route.gd").new().trace()
	check(sim.outcome=="clear" and sim.throws==1 and Campaign.bonus_met(sim), "Could not extract with bonus")
	print("Mission outcome ",sim.outcome,", elapsed ",snappedf(sim.time,0.01)," s")
	save_and_controls()
	campaign_flow()
	special_rules()
	release_rules()
	progress()
	operations()
	controller_prompts()
	print("Cold Trace / ",failures," failed checks")
	quit(0 if failures == 0 else 1)

func geometry():
	check(sim.clear(sim.player),"Start overlaps scenery")
	for phase in 3:
		check(not sim.clear(Vector2(21,6.1)) if phase==0 else sim.clear(Vector2(21,6.1)),"Gate phase")
		sim.use()
		check(sim.phase==phase,"Used from out of range")
		sim.player = Mission.GOALS[phase]+Vector2.DOWN*(0.8 if phase<2 else -0.8)
		check(sim.clear(sim.player),"Inaccessible interaction")
		sim.use()
	check(sim.outcome=="clear","Completion")
	sim = Mission.new()
	for i in 3600:
		sim.tick(DT,Vector2.ZERO,false)
		if i%12==0:
			for g in sim.agents:
				check(sim.clear(g.pos,0.28),"Guard entered cover")
				for a in 8:
					var ray := Vector2.from_angle(PI/4*a)
					var dist: float = sim.cast(g.pos,ray,Mission.REACH)
					check(dist>0 and dist<=Mission.REACH,"Invalid edge distance")
	check(sim.outcome=="","Spawn is unsafe")
	for i in 3:
		check(sim.agents[i].stride>42,"Stuck patrol %s"%i)
	check(is_equal_approx(sim.cast(Vector2(6,12),Vector2.DOWN,7),1.5),"Crate sight clipping")
	sim = Mission.new()
	sim.player = Vector2(11,12)
	for i in 55:
		sim.tick(DT,Vector2.ZERO,false)
	check(sim.outcome=="caught","Exposure should fail")
	sim = Mission.new()
	sim.player = Vector2(11,12)
	sim.tick(DT,Vector2.ZERO,true)
	check(sim.watched and sim.detection>0,"Suspicion")
	sim.player = Mission.START
	sim.tick(DT,Vector2.ZERO,true)
	sim.tick(DT,Vector2.ZERO,true)
	check(not sim.watched and sim.detection==0,"Recovery after breaking sight")
	check(sim.alerts==0 and sim.agents[0].search>0,"Search after losing sight")
	for i in 100: sim.tick(DT,Vector2.ZERO,true)
	check(sim.agents[0].search==0 and sim.alerts==0,"Resume patrol after search")

func hearing():
	sim=Mission.new()
	sim.player=Mission.GOALS[0]+Vector2.DOWN
	sim.begin_aim()
	check(not sim.in_reach(),"Pier Use prompt while cancelling aim")
	for quiet in [false,true]:
		sim = Mission.new()
		sim.player = Vector2(7.5,12.8)
		for i in 13:
			sim.tick(DT,Vector2.RIGHT,quiet)
		if quiet:
			for i in 12:
				sim.tick(DT,Vector2.RIGHT,true)
		check((sim.agents[0].divert==0)==quiet,"Silent movement")
	sim = Mission.new()
	sim.begin_aim()
	for i in 100:
		sim.tick(DT,Vector2.UP,false)
	check(sim.aim.length()<=7.001 and sim.player==Mission.START,"Aim range")
	sim.toss()
	sim.begin_aim()
	check(not sim.aiming,"Infinite decoys")
	for i in 33: sim.tick(DT,Vector2.ZERO,false)
	check(sim.ripple>0 and sim.agents[0].divert>0,"Decoy ignored")
	for i in 375: sim.tick(DT,Vector2.ZERO,false)
	sim.begin_aim()
	check(sim.aiming,"Decoy did not recharge")

func audio_response():
	var mix=preload("res://scripts/sound.gd").new()
	root.add_child(mix)
	var options:={"mute":false,"effects":8,"music":7}
	mix.levels(options,false)
	mix.location(0)
	for track in [mix.score,mix.chase,mix.search,mix.bed]:
		check(track.stream.loop and track.stream.get_length()>5.,"Missing or unlooped audio")
	var m=Mission.new()
	m.player=Vector2(11,12)
	for i in 10:
		m.tick(DT,Vector2.ZERO,true)
		mix.follow(m,DT)
	check(mix.pressure>0 and mix.score.volume_linear<mix.music and mix.pursuit==0,"Suspicion before pursuit")
	for i in 30:
		m.tick(DT,Vector2.ZERO,true)
		mix.follow(m,DT)
	check(mix.pursuit==1. and mix.searching==0. and mix.alerted,"Confirmed sighting")
	m.player=Mission.START
	# Breaking sight resets the radio timer. Sample the crossfade halfway
	# through, then check that only the search layer remains.
	for i in 270:
		m.tick(DT,Vector2.ZERO,true)
		mix.follow(m,DT)
		if i==210:
			check(mix.pursuit>0. and mix.searching>0. and is_equal_approx(mix.pursuit+mix.searching,1.),"Search crossfade")
	check(mix.pursuit==0. and mix.searching==1. and mix.search.volume_linear>0,"Radio search behind cover")
	var active_volume:float=mix.search.volume_linear
	mix.levels(options,true)
	check(mix.search.volume_linear<active_volume,"Pause lowers search music")
	options.effects=0
	mix.levels(options,false)
	check(mix.search.volume_linear>0 and is_zero_approx(mix.bed.volume_linear) and mix.gain==0,"Effects slider leaves music")
	options.effects=8
	options.music=0
	mix.levels(options,false)
	check(is_zero_approx(mix.search.volume_linear) and mix.bed.volume_linear>0,"Music slider leaves ambience")
	options.music=7
	options.mute=true
	mix.levels(options,false)
	check(is_zero_approx(mix.search.volume_linear) and is_zero_approx(mix.bed.volume_linear) and mix.gain==0,"Mute during search")
	options.mute=false
	mix.levels(options,false)
	for i in 380:
		m.tick(DT,Vector2.ZERO,true)
		mix.follow(m,DT)
	check(not mix.alerted and mix.searching==0 and is_equal_approx(mix.score.volume_linear,mix.music),"District score after escape")
	m=Contract.new(2)
	m.phase=1
	mix.follow(m,1.)
	check(mix.searching==1. and mix.pursuit==0.,"Quiet ferry extraction")
	for success in [true,false]:
		m.alarm=9.
		mix.follow(m,.3)
		check(mix.pursuit==1. and mix.searching==0.,"Reacquiring during extraction")
		mix.finish(success)
		check(mix.finished and mix.pursuit==0. and mix.searching==0.,"No alert loops during results")
		mix.location(m.district)
		check(not mix.finished and mix.beat_in==0 and is_equal_approx(mix.score.volume_linear,mix.music),"Reset audio on retry")
	mix.free()

func button(game,code: int, down := true):
	var event := InputEventJoypadButton.new()
	event.button_index = code
	event.pressed = down
	game._input(event)

func save_and_controls():
	var game = GAME.instantiate()
	game.handheld = true
	root.add_child(game)
	if game.first_boot:
		check(game.choosing and game.briefing,"New campaign briefing")
		check(game.hud.pad and game.hud.prompt("use")=="B","RG477V labels before first input")
		button(game,JOY_BUTTON_DPAD_UP)
		button(game,JOY_BUTTON_DPAD_RIGHT)
		check(game.hud.prompt("use")=="A","Change labels before confirming")
		button(game,JOY_BUTTON_DPAD_LEFT)
		check(game.hud.prompt("use")=="B","Restore RG477V labels")
		button(game,JOY_BUTTON_B)
		button(game,JOY_BUTTON_A)
	for action in ["left","right","up","down"]:
		check(InputMap.action_get_events(action).size()==4,"Keyboard, D-pad and stick")
	var key := InputEventKey.new()
	key.physical_keycode = KEY_X
	key.pressed = true
	game._input(key)
	check(game.sim.aiming,"Keyboard aim")
	button(game,JOY_BUTTON_A)
	check(not game.sim.aiming,"Cancel throw")
	button(game,JOY_BUTTON_X)
	button(game,JOY_BUTTON_X,false)
	check(game.sim.flight==0,"Controller throw")
	game.sim.player = Vector2(6.5,8.4)
	button(game,JOY_BUTTON_A)
	game._physics_process(DT)
	check(game.sim.phase==1,"Controller interact")
	game.notification(Node.NOTIFICATION_APPLICATION_PAUSED)
	var before: Dictionary = game.sim.snapshot()
	game._physics_process(1.0)
	check(game.paused and game.mix.suspended and game.sim.time==before.time,"Sleep freeze")
	game.notification(Node.NOTIFICATION_APPLICATION_RESUMED)
	check(game.paused and not game.mix.suspended,"Resume gate")
	for i in 3: button(game,JOY_BUTTON_DPAD_DOWN)
	button(game,JOY_BUTTON_DPAD_LEFT)
	check(game.options.music==6,"Menu adjustment")
	button(game,JOY_BUTTON_START)
	game.notification(Node.NOTIFICATION_APPLICATION_FOCUS_OUT)
	check(game.paused and game.mix.suspended,"Lost focus")
	game.notification(Node.NOTIFICATION_APPLICATION_FOCUS_IN)
	check(FileAccess.file_exists(game.SAVE) and not FileAccess.file_exists(game.SAVE+".tmp"),"Commit")
	game.free()
	game = GAME.instantiate()
	root.add_child(game)
	check(game.paused and game.sim.snapshot()==before,"Suspended state round trip")
	check(game.options.music==6 and game.sim.clear(Vector2(21,6.1)),"Saved settings / grid")
	game.notification(Node.NOTIFICATION_WM_GO_BACK_REQUEST)
	check(not game.paused,"Android Back toggle")
	game.sim.player = Vector2(21,3.5)
	button(game,JOY_BUTTON_A)
	game.sim.player = Vector2(20,20.5)
	button(game,JOY_BUTTON_A)
	game._physics_process(DT)
	check(game.sim.outcome=="clear" and game.best>0,"Best time")
	game.free()
	game = GAME.instantiate()
	root.add_child(game)
	check(game.best>0 and game.sim.phase==0 and not game.paused,"Fresh run after clear")
	game.free()

# Exercise the real InputMap on a pad that was not assigned slot zero.
func send_pad(code: int, down: bool):
	var event := InputEventJoypadButton.new()
	event.device = 2
	event.button_index = code
	event.pressed = down
	Input.parse_input_event(event)
	Input.flush_buffered_events()

func send_axis(axis: JoyAxis, value: float):
	var event := InputEventJoypadMotion.new()
	event.device = 2
	event.axis = axis
	event.axis_value = value
	Input.parse_input_event(event)
	Input.flush_buffered_events()

func controller_prompts():
	var game = GAME.instantiate()
	# Upgrade a v2.0 profile from before the button-label preference existed.
	var file := FileAccess.open(game.SAVE, FileAccess.WRITE)
	file.store_var({"version":4, "prefs":{"music":6}, "id":3})
	file.close()
	game.handheld = true
	root.add_child(game)
	var hud = game.hud
	# Independent expected labels in bottom, right, left, top order.
	var actions := ["use","quiet","decoy","swap","pause","missions","deploy"]
	var rg := ["B","A","Y","X","Start","Select","R2"]
	var xbox := ["A","B","X","Y","Start","Select","R2"]
	var keys := ["E","Shift","X","Q","Esc","Tab","F"]
	for i in actions.size():
		check(hud.prompt(actions[i])==rg[i],"Handheld prompt for "+actions[i])
	check(hud.prompt("quiet",true)=="L1" and hud.prompt("decoy",true)=="R1" and hud.prompt("deploy",true)=="R3","Shoulder and stick aliases")
	var key := InputEventKey.new()
	key.pressed = true
	key.physical_keycode = KEY_VOLUMEUP
	game._input(key)
	check(hud.pad,"Unrelated Android key replaced gamepad prompts")
	key.physical_keycode = KEY_A
	game._input(key)
	send_axis(JOY_AXIS_LEFT_X,.1)
	send_axis(JOY_AXIS_RIGHT_X,.8)
	send_pad(JOY_BUTTON_A,false)
	for i in actions.size():
		check(hud.prompt(actions[i])==keys[i],"Keyboard prompt for "+actions[i])
	send_axis(JOY_AXIS_LEFT_X,-1.)
	check(hud.pad and Input.is_action_pressed("left"),"Left stick restores pad on slot two")
	send_axis(JOY_AXIS_LEFT_X,0.)
	send_pad(JOY_BUTTON_B,true)
	game._physics_process(DT)
	check(game.sim.sneak and hud.prompt("quiet")=="A","Right face sneaks")
	send_pad(JOY_BUTTON_B,false)
	send_pad(JOY_BUTTON_LEFT_SHOULDER,true)
	check(Input.is_action_pressed("quiet"),"L1 alternate")
	send_pad(JOY_BUTTON_LEFT_SHOULDER,false)
	send_pad(JOY_BUTTON_Y,true)
	send_pad(JOY_BUTTON_Y,false)
	check(game.sim.selected=="Smoke" and hud.prompt("swap")=="X","Top face swaps")
	send_pad(JOY_BUTTON_X,true)
	check(game.sim.aiming and hud.prompt("decoy")=="Y","Left face aims")
	send_pad(JOY_BUTTON_A,true)
	send_pad(JOY_BUTTON_A,false)
	send_pad(JOY_BUTTON_X,false)
	check(not game.sim.aiming and game.sim.flight<0,"Bottom face cancels before release")
	game.sim.special = 2 # Scout toggles immediately if R2 accidentally fires twice.
	send_axis(JOY_AXIS_TRIGGER_RIGHT,.30)
	check(not game.sim.scouting,"Trigger below threshold")
	send_axis(JOY_AXIS_TRIGGER_RIGHT,.34)
	check(game.sim.scouting,"R2 axis activates gear")
	send_pad(16,true)
	send_axis(JOY_AXIS_TRIGGER_RIGHT,1.)
	send_axis(JOY_AXIS_TRIGGER_RIGHT,0.)
	send_pad(16,false)
	check(game.sim.scouting and game.sim.stock==1,"One activation for both R2 reports")
	send_pad(16,true)
	send_pad(16,false)
	check(not game.sim.scouting and game.sim.stock==1,"Digital Android R2 recalls scout")
	button(game,JOY_BUTTON_START)
	check(game.paused,"Start pauses")
	for i in game.MENU.find("Button labels"): button(game,JOY_BUTTON_DPAD_DOWN)
	button(game,JOY_BUTTON_DPAD_RIGHT)
	for i in actions.size():
		check(hud.prompt(actions[i])==xbox[i],"Xbox prompt for "+actions[i])
	button(game,JOY_BUTTON_B)
	button(game,JOY_BUTTON_BACK)
	check(game.choosing,"Select opens directory after changing labels")
	button(game,JOY_BUTTON_X)
	check(game.briefing and not game.planning_story,"Left face plans on Xbox layout")
	button(game,JOY_BUTTON_A)
	check(not game.paused and not game.choosing,"Bottom face deploys on Xbox layout")
	game.free()
	game = GAME.instantiate()
	game.handheld = true
	root.add_child(game)
	check(game.hud.prompt("use")=="A" and game.options.buttons=="Xbox","Label setting survived reload")
	game.free()
	game = GAME.instantiate()
	root.add_child(game)
	game.select_mission(3)
	game.sim.special = 2
	send_pad(16,true)
	send_pad(16,false)
	check(not game.sim.scouting,"Desktop paddle is not R2")
	game.free()

func campaign_flow():
	var game=GAME.instantiate()
	root.add_child(game)
	button(game,JOY_BUTTON_BACK)
	check(game.choosing and game.cursor==1,"Mission directory shortcut")
	button(game,JOY_BUTTON_DPAD_RIGHT)
	check(game.cursor==8,"Next district")
	button(game,JOY_BUTTON_A)
	check(game.sim.id==8 and not game.paused,"Begin contract")
	button(game,JOY_BUTTON_Y)
	check(game.sim.selected=="Smoke","Swap gadget")
	button(game,JOY_BUTTON_X)
	button(game,JOY_BUTTON_X,false)
	for i in 42: game._physics_process(DT)
	check(game.sim.mist>0 and game.sim.cooldown>0,"Smoke deployment")
	game.notification(Node.NOTIFICATION_APPLICATION_PAUSED)
	var saved=game.sim.snapshot()
	game.free()
	game=GAME.instantiate()
	root.add_child(game)
	check(game.paused and game.sim.id==8 and game.sim.snapshot()==saved,"Suspended gadget state")
	button(game,JOY_BUTTON_START)
	button(game,JOY_BUTTON_START)
	for j in game.MENU.find("Mission select"): button(game,JOY_BUTTON_DPAD_DOWN)
	button(game,JOY_BUTTON_A)
	check(game.choosing and game.cursor==8,"Directory from pause")
	button(game,JOY_BUTTON_B)
	check(game.paused and not game.choosing,"Return to pause")
	button(game,JOY_BUTTON_START)
	game.select_mission(2)
	# The route survey verifies movement. Here exercise the end screen and save path.
	for mark in "124":
		game.sim.player=game.sim.point(mark)
		button(game,JOY_BUTTON_A)
		game._physics_process(DT)
	check(game.sim.outcome=="clear" and game.records.has(2),"Clear saved")
	for i in 110: game._physics_process(DT)
	button(game,JOY_BUTTON_A)
	check(game.sim.id==3 and game.best==0 and not game.paused,"Continue to next")
	game.select_mission(2)
	check(game.best>0 and game.sim.done=="" and game.sim.phase==0,"Best time after replay")
	game.select_mission(31)
	game.sim.phase=4
	game.sim.player=game.sim.point("5")
	game.sim.time=28.0
	button(game,JOY_BUTTON_A)
	for i in 110: game._physics_process(DT)
	button(game,JOY_BUTTON_A)
	check(game.choosing and game.cursor==31,"Final mission returns to list")
	var path=game.SAVE
	game.free()
	var file:=FileAccess.open(path,FileAccess.WRITE)
	file.store_var({"version":1,"prefs":{"mute":true},"best":26.4,"run":Mission.new().snapshot()})
	file.close()
	game=GAME.instantiate()
	root.add_child(game)
	check(game.options.mute and game.best==26.4 and game.sim.id==1 and game.paused,"Original save migration")
	game.free()

func special_rules():
	var contract=preload("res://scripts/contract.gd")
	var m=contract.new(13)
	m.player=m.point("1")
	m.use()
	check(m.targets()=="2" and m.timer>0,"Opposite switch")
	m.player=Vector2(13,21)
	for i in 850: m.tick(DT,Vector2.ZERO,true)
	check(m.phase==0 and m.spent=="" and m.powered,"Retry after timer")
	m=contract.new(6)
	m.player=m.point("1")
	m.use()
	m.begin_aim()
	check(m.carrying and not m.aiming,"Block throws under load")
	m=contract.new(20)
	m.player=m.point("1")
	m.use()
	m.player=Vector2(11,21)
	m.tick(DT,Vector2.ZERO,true)
	check(m.upload==0 and m.done=="","Interrupted recording")
	m=contract.new(7)
	var camera=m.agents[0]
	m.lure=camera.pos
	m.shot="Pulse"
	m.impact()
	check(m.reach(camera)==0,"Pulse stops camera")
	for i in 365: m.tick(DT,Vector2.ZERO,true)
	check(m.reach(camera)>0,"Camera recovery")
	m=contract.new(3)
	var guard=m.agents[-1]
	var dir:=Vector2.RIGHT
	var length_before=m.sight(guard,dir)
	m.mist=4
	m.cloud=guard.pos+dir*3
	check(length_before>1 and m.sight(guard,dir)<=1.001,"Smoke clips sight")

func rest(m,steps: int):
	for i in steps: m.tick(DT,Vector2.ZERO,true)

func release_rules():
	# A closer shuttered or occluded objective must not steal Use.
	for example in [[3,Vector2(8,4.5)],[28,Vector2(1,8.5)],[30,Vector2(18.75,14.5)]]:
		var m=Contract.new(example[0])
		m.player=example[1]
		check(m.requirement(m.nearest(m.player))!="" and m.focus_target()=="1","Eligible target %d"%m.id)
		m.use()
		check("1" in m.done+m.spent,"Interaction %d"%m.id)
	var m=Contract.new(22)
	m.shot="Pulse"
	m.lure=m.point("8")
	m.impact()
	rest(m,550)
	m.impact()
	rest(m,400)
	check(m.done=="8" and m.reach(m.agents[2])==0,"Second Pulse restored a completed camera")
	var legacy=m.snapshot()
	legacy.agents[2].offline=0.0
	m.restore(legacy)
	check(is_inf(m.agents[2].offline),"Repair old Blind Spots save")
	m=Contract.new(17)
	rest(m,765)
	m.player=m.point("1")
	m.use()
	check(m.lit() and m.cycle_time()==0.0,"Lamp activation from dark")
	m.player=m.point("@")
	rest(m,120)
	var saved=m.snapshot()
	m=Contract.new(17)
	m.restore(saved)
	rest(m,149)
	check(m.lit(),"Short light cycle")
	rest(m,2)
	check(not m.lit(),"Lamp never went dark")
	check(preload("res://scripts/hud.gd").countdown(.009)=="0.1","Rounding a live countdown")
	m=Contract.new(16)
	m.complete("*")
	m.player=m.point("1")
	m.use()
	saved=m.snapshot()
	m=Contract.new(16)
	m.restore(saved)
	rest(m,270)
	check(m.agents[m.officer].pos.x<10 and m.phase==2,"Courier did not change route")
	m=Contract.new(24)
	var arrivals: Array[int]=[]
	var close:=false
	var window:=0
	for i in 1250:
		if m.docked("1") and not close: arrivals.append(i)
		close=m.docked("1")
		if close and arrivals.size()==1: window+=1
		rest(m,1)
	check(arrivals.size()>=2 and arrivals[1]-arrivals[0]<13*60 and window>3*60,"Express inspection window")
	for id in [6,9,27]:
		m=Contract.new(id)
		for gate in m.gates: check(not m.clear(gate.get_center()),"Gate open early")
		m.complete("1")
		if id!=9: m.complete(m.targets()[0])
		saved=m.snapshot()
		m=Contract.new(id)
		m.restore(saved)
		for gate in m.gates: check(m.clear(gate.get_center()),"Shortcut locked %d"%id)
		if id==27: check(m.reach(m.agents[m.drone])>0,"Shortcut cut security")
	m=Contract.new(31)
	check(m.reach(m.agents[1])==0,"Runway camera awake at spawn")
	m.power(false)
	m.phase=3
	m.player=m.point("4")
	m.complete("4")
	rest(m,120)
	saved=m.snapshot()
	m=Contract.new(31)
	m.restore(saved)
	rest(m,59)
	check(m.reach(m.agents[1])==0 and m.backup>0,"Backup warning")
	rest(m,3)
	check(m.reach(m.agents[1])>0 and m.powered,"Backup failed to start")

func progress():
	var game=GAME.instantiate()
	root.add_child(game)
	game.select_mission(2)
	for attempt in 2:
		game.restart()
		game.sim.time=30.0-attempt*5
		game.sim.alerts=attempt*3
		for mark in ("324" if attempt==0 else "124"):
			game.sim.player=game.sim.point(mark)
			button(game,JOY_BUTTON_A)
		# No physics frame between Use and closing the game.
		check(game.records[2]==game.sim.time,"No immediate result commit")
	game.free()
	game=GAME.instantiate()
	root.add_child(game)
	check(game.best==25 and game.ranks.get(2)==0 and game.medals.has(2),"Independent bests")
	button(game,JOY_BUTTON_RIGHT_SHOULDER)
	game.controller_change(0,false)
	check(game.paused and not game.sim.aiming,"Pad disconnect during aim")
	button(game,JOY_BUTTON_START)
	button(game,JOY_BUTTON_BACK)
	game.notification(Node.NOTIFICATION_APPLICATION_FOCUS_OUT)
	button(game,JOY_BUTTON_A)
	check(game.choosing,"Input accepted during sleep")
	game.notification(Node.NOTIFICATION_APPLICATION_FOCUS_IN)
	button(game,JOY_BUTTON_B)
	check(game.paused and not game.choosing,"Unpaused on returning from sleeping in directory")
	var path=game.SAVE
	game.free()
	var m=Contract.new(31)
	m.phase=4
	m.power(false)
	var old=m.snapshot()
	old.agents.remove_at(1)
	for key in ["lamp_start","backup","alerts","loud_steps","retries"]: old.erase(key)
	var file:=FileAccess.open(path,FileAccess.WRITE)
	file.store_var({"version":2,"prefs":{"music":4},"records":{31:71.3},"id":31,"run":old})
	file.close()
	game=GAME.instantiate()
	root.add_child(game)
	check(game.paused and game.sim.backup==3.0 and game.best==71.3,"Legacy campaign save")
	check(game.sim.agents[1].role=="camera" and game.sim.agents[game.sim.drone].role=="drone","Legacy agent order")
	game.free()

func operations():
	# The old rear-camera false positive was visible at x=2.19 on mission 22.
	var m=Contract.new(22)
	m.player=Vector2(2.19,13)
	var cam:Dictionary=m.agents[2]
	check(cam.role=="camera" and cam.pos.distance_to(m.player)<.88,"Camera regression setup")
	for i in 80:
		m.tick(DT,Vector2.ZERO,true)
		check(not cam.sees,"Camera detects behind the lens")
	check(m.alerts==0 and m.outcome=="","Camera grace")
	m=Mission.new()
	m.player=Vector2(11,12)
	rest(m,6)
	check(m.watched and m.alerts==0 and m.detection>0,"Alert before confirmation")
	rest(m,22)
	check(m.alerts==1 and m.alarm>0,"Radio did not alert")
	m.player=Mission.START
	rest(m,1)
	check(m.agents[1].divert>0 and not m.agents[1].track.is_empty(),"Radio path around cover")
	rest(m,620)
	check(m.alarm==0 and m.alerts==1 and m.outcome=="","Alert recovery")
	m=Mission.new()
	m.player=Vector2(7.25,12)
	m.sneak=true
	check(m.extra_prompt()=="Subdue","Rear action")
	m.extra_use()
	check(m.reach(m.agents[0])==0 and m.extra_prompt()=="Take pass","Temporary takedown")
	m.extra_use()
	check(m.passkey,"Service badge")
	for gear in 10:
		m=Contract.new(32)
		m.special=gear
		m.player=m.markers.j
		if gear in [0,8]:
			m.player=m.agents[3].pos+Vector2(.94,0)
		m.deploy()
		check(m.stock==1 and m.tool_uses==1,"Deploy %d"%gear)
		match gear:
			0,8: check(m.agents[3].get("sleep",0)>0,"Dart")
			1,3,4:
				if gear==4: m.deploy()
				check(m.service_open(),"Bypass hatch %d"%gear)
				m.extra_use()
				check(m.player==m.markers.z and m.vented,"Service exit %d"%gear)
			2,9:
				check(m.scouting,"Launch scout")
				m.probe=m.intel_pos
				m.extra_use()
				check(m.intel,"Scout intel")
				m.deploy()
				check(not m.scouting and m.stock==1,"Recall scout")
			5: check(m.masked>0,"Veil")
			6:
				rest(m,250)
				check(m.fuse==0 and m.cues.has("lure"),"Timed distraction")
			7: check(m.agents[0].offline>0,"Scrambler")
	var revised:=0
	for id in range(2,Campaign.COUNT+1):
		m=Contract.new(id)
		m.expert=true
		check(m.clear(m.intel_pos),"Intel in cover %d"%id)
		for path in m.paths:
			if path.size()>2: revised+=1
		rest(m,1800)
		check(m.outcome=="" and m.alerts==0,"Expert insertion %d"%id)
		if id>31:
			m.dispatch()
			check(not m.agents[m.reserve].standby,"No response unit %d"%id)
	check(revised>26,"Relief rounds")
	print("Relief rounds / ",revised)
	var game=GAME.instantiate()
	root.add_child(game)
	game.select_mission(32)
	button(game,JOY_BUTTON_BACK)
	button(game,JOY_BUTTON_X)
	button(game,JOY_BUTTON_DPAD_RIGHT)
	button(game,JOY_BUTTON_DPAD_DOWN)
	button(game,JOY_BUTTON_DPAD_RIGHT)
	button(game,JOY_BUTTON_DPAD_DOWN)
	button(game,JOY_BUTTON_DPAD_RIGHT)
	button(game,JOY_BUTTON_A)
	m=game.sim
	check(m.special==1 and m.expert and m.blackout,"Loadout menu")
	m.player=m.markers.j
	button(game,JOY_BUTTON_RIGHT_STICK)
	check(m.access,"Deploy from controller")
	m.phase=3
	m.power(false)
	m.pending_checkpoint=true
	game._physics_process(DT)
	check(not m.checkpoint.is_empty() and m.checkpoint.phase==3,"Safe checkpoint")
	m.phase=4
	m.outcome="caught"
	game.write_save()
	game.free()
	game=GAME.instantiate()
	root.add_child(game)
	m=game.sim
	check(game.paused and m.phase==3 and m.expert and m.player==m.markers.j,"Checkpoint after shutdown")
	button(game,JOY_BUTTON_START)
	m.phase=5
	m.outcome="caught"
	button(game,JOY_BUTTON_A)
	check(game.sim.phase==3 and game.sim.stock==1 and not game.sim.powered,"Checkpoint retry")
	game.sim.outcome="clear"
	game.sim.time=103.
	game.sim.intel=true
	game.finish_attempt()
	check(game.elite.has(32) and game.blind.has(32) and game.evidence.has(32) and 5 in game.gear_choices(),"Unlocks")
	game.story_index=6
	game.prepare(true)
	check(game.cursor==7,"Story resume")
	button(game,JOY_BUTTON_A)
	game.sim.outcome="clear"
	game.finish_attempt()
	check(game.next_story()==32,"Story district finale")
	game.free()
