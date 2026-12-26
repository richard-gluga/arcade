extends Node3D

const Mission = preload("res://scripts/mission.gd")
const Campaign = preload("res://scripts/campaign.gd")
const Contract = preload("res://scripts/contract.gd")
const District = preload("res://scripts/field.gd")
const Pier = preload("res://scripts/pier.gd")
const HUD = preload("res://scripts/hud.gd")
const Mix = preload("res://scripts/sound.gd")
const PROFILES := ["auto","ultra","sw_playtest"]
const MENU := ["Resume", "Restart mission", "Graphics", "Music", "Effects", "Mute", "Mission select", "Save and quit"]
const SAVE := "user://pier09.save"
const DIRS := ["left","right","up","down"]

var sim = Mission.new()
var site
var records := {}
var evidence:={}
var elite:={}
var blind:={}
var story:=false
var story_index:=0
var briefing:=false
var planning_story:=false
var equipment:=0
var difficulty:=false
var dark:=false
var option_row:=0
var first_boot:=false
var back_to_list:=false
var trigger_held:=false
var ranks := {}
var medals := {}
var new_best := false
var save_failed := false
var choosing := false
var cursor := 1
var directory_was_paused := false
var hud = HUD.new()
var mix = Mix.new()
var options := {"quality":"auto","mute":false,"music":7,"effects":8}
var desktop_preview := false
var quality := "auto"
var active_quality := ""
var frozen := false
var paused := false
var selection := 0
var best := 0.0
var save_interval := 0.0
var menu_stick := Vector2.ZERO
var ready_to_save := false
var no_save := false
var end_delay := 0.0
var fresh := true
var exiting := false

func _ready():
	get_tree().set_auto_accept_quit(false)
	get_tree().set_quit_on_go_back(false)
	configure_input()
	Input.joy_connection_changed.connect(controller_change)
	no_save = OS.get_cmdline_user_args().has("--no-save")
	if not no_save:
		first_boot=not FileAccess.file_exists(SAVE)
		read_save()
	quality = options.quality
	for arg in OS.get_cmdline_user_args():
		if no_save and arg.begins_with("--mission="):
			load_mission(clampi(arg.get_slice("=",1).to_int(),1,Campaign.COUNT))
		elif arg == "--quality=debug" and not OS.has_feature("android"):
			desktop_preview = true
		elif arg == "--quality=full":
			quality = "ultra"
		elif arg.begins_with("--quality=") and arg.get_slice("=",1) in PROFILES:
			quality = arg.get_slice("=",1)
	build_site()
	add_child(hud)
	hud.game = self
	hud.pad = OS.has_feature("android") or not Input.get_connected_joypads().is_empty()
	hud.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	add_child(mix)
	mix.levels(options,paused)
	apply_quality()
	update_pacing()
	ready_to_save = true
	mix.location(sim.district)
	if first_boot or (story and fresh and story_index<Campaign.COUNT):
		directory()
		prepare(true)

func load_mission(id: int):
	sim = Mission.new() if id==1 else Contract.new(id)
	best=records.get(id,0.0)
	new_best=false

func controller_change(_device: int, connected: bool):
	if frozen or not ready_to_save: return
	if connected:
		hud.pad=true
	elif hud.pad and not paused and sim.outcome=="":
		toggle_pause()

func build_site():
	if site: site.free()
	site = Pier.new() if sim.id==1 else District.new()
	add_child(site)
	site.build(sim)

func select_mission(id: int, continuing:=false):
	var changed: bool = id!=sim.id
	load_mission(id)
	story=continuing
	if briefing:
		sim.special=equipment
		sim.expert=difficulty
		sim.blackout=dark
	briefing=false
	first_boot=false
	mix.location(sim.district)
	if changed:
		build_site()
		apply_quality()
	else:
		site.sync(sim)
	choosing=false
	paused=false
	fresh=true
	end_delay=0
	update_pacing()
	mix.levels(options,false)
	write_save()

func next_story()->int:
	return Campaign.story()[story_index%Campaign.COUNT]

func prepare(campaign:bool):
	back_to_list=choosing
	if not choosing: directory()
	briefing=true
	planning_story=campaign
	if campaign: cursor=next_story()
	option_row=0
	equipment=sim.special
	difficulty=sim.expert
	dark=sim.blackout
	mix.cue("radio")

func gear_choices()->Array:
	var choices:=range(5)
	for i in 5:
		if records.has(32+i): choices.append(5+i)
	return choices

func directory():
	directory_was_paused=paused
	sim.aiming=false
	cursor=sim.id
	paused=true
	choosing=true
	menu_stick=Vector2.ONE
	update_pacing()
	mix.levels(options,true)
	write_save()

func toggle_directory():
	if briefing:
		briefing=false
		first_boot=false
		if back_to_list: return
	if choosing:
		choosing=false
		paused=directory_was_paused
		update_pacing()
		mix.levels(options,paused)
	else:
		directory()

func update_pacing():
	var uncapped := DisplayServer.window_get_vsync_mode() == DisplayServer.VSYNC_DISABLED
	Engine.max_fps = 30 if paused else (60 if uncapped else 0)

func apply_quality():
	active_quality = quality
	if quality == "auto":
		active_quality = "debug" if desktop_preview else "ultra"
		if not OS.has_feature("android"):
			for token in ["llvmpipe","lavapipe","swiftshader","softpipe","software"]:
				if token in RenderingServer.get_video_adapter_name().to_lower():
					active_quality = "sw_playtest"
	var high := active_quality == "ultra"
	match active_quality:
		"ultra": get_viewport().msaa_3d = Viewport.MSAA_4X
		"debug": get_viewport().msaa_3d = Viewport.MSAA_2X
		_: get_viewport().msaa_3d = Viewport.MSAA_DISABLED
	get_viewport().scaling_3d_scale = 0.5 if active_quality == "sw_playtest" else 1.0
	site.sun.shadow_enabled = high
	print("Cold Trace / ",active_quality," / output ",get_window().size,
		" / 3D scale ",get_viewport().scaling_3d_scale," / shadows ",high)

func bind(action: String, keys: Array, buttons: Array):
	if InputMap.has_action(action):
		return
	InputMap.add_action(action,0.15)
	for code in keys:
		var event := InputEventKey.new()
		event.physical_keycode = code
		InputMap.action_add_event(action,event)
	for code in buttons:
		var event := InputEventJoypadButton.new()
		event.button_index = code
		InputMap.action_add_event(action,event)

func configure_input():
	bind("left",[KEY_A,KEY_LEFT],[JOY_BUTTON_DPAD_LEFT])
	bind("right",[KEY_D,KEY_RIGHT],[JOY_BUTTON_DPAD_RIGHT])
	bind("up",[KEY_W,KEY_UP],[JOY_BUTTON_DPAD_UP])
	bind("down",[KEY_S,KEY_DOWN],[JOY_BUTTON_DPAD_DOWN])
	for i in 4:
		var stick := InputEventJoypadMotion.new()
		stick.axis = JOY_AXIS_LEFT_X if i<2 else JOY_AXIS_LEFT_Y
		stick.axis_value = -1 if i%2==0 else 1
		InputMap.action_add_event(DIRS[i],stick)
	bind("use",[KEY_E,KEY_SPACE,KEY_ENTER],[JOY_BUTTON_A])
	bind("quiet",[KEY_SHIFT,KEY_Z],[JOY_BUTTON_B,JOY_BUTTON_LEFT_SHOULDER])
	bind("decoy",[KEY_X,KEY_C],[JOY_BUTTON_X,JOY_BUTTON_RIGHT_SHOULDER])
	bind("swap",[KEY_Q],[JOY_BUTTON_Y])
	bind("deploy",[KEY_F],[JOY_BUTTON_RIGHT_STICK])
	bind("missions",[KEY_TAB],[JOY_BUTTON_BACK])
	bind("pause",[KEY_ESCAPE,KEY_P],[JOY_BUTTON_START])

func _input(event: InputEvent):
	if frozen or not ready_to_save or mix.suspended: return
	if event is InputEventKey and event.pressed and not event.echo:
		hud.pad = false
	elif event is InputEventJoypadButton or (event is InputEventJoypadMotion and absf(event.axis_value)>0.35):
		hud.pad = true
	var pressed:=event.is_action_pressed("deploy")
	if event is InputEventJoypadMotion and event.axis==JOY_AXIS_TRIGGER_RIGHT:
		pressed=not trigger_held and event.axis_value>.55
		trigger_held=event.axis_value>.4
	if event.is_action_pressed("missions"):
		toggle_directory()
		return
	if event.is_action_pressed("pause"):
		toggle_pause()
		return
	if sim.outcome != "" and not choosing:
		if end_delay>0: return
		if event.is_action_pressed("use"):
			if sim.outcome!="clear": retry()
			elif story and story_index<Campaign.COUNT: prepare(true)
			elif sim.id<Campaign.SHORT and not story: select_mission(sim.id+1)
			else: directory()
		elif event.is_action_pressed("quiet"):
			restart()
		return
	if paused:
		if choosing and not briefing and event.is_action_pressed("decoy"):
			prepare(false)
		elif choosing and not briefing and event.is_action_pressed("swap"):
			prepare(true)
		elif event.is_action_pressed("quiet"):
			toggle_pause()
		elif event.is_action_pressed("use"):
			choose()
		elif not event is InputEventJoypadMotion:
			for i in 4:
				if event.is_action_pressed(DIRS[i]):
					navigate(i)
		return
	if pressed:
		sim.deploy()
		fresh=false
		return
	if event.is_action_pressed("swap") and sim.id>1:
		sim.swap_tool()
		fresh=false
	if event.is_action_pressed("decoy"):
		sim.begin_aim()
	if event.is_action_released("decoy"):
		if sim.aiming: fresh=false
		sim.toss()
	if event.is_action_pressed("use"):
		if sim.aiming:
			sim.aiming = false
		elif sim.in_reach():
			sim.use()
			fresh=false
			if sim.outcome=="clear": finish_attempt()
			write_save()
		elif sim.extra_prompt()!="":
			sim.extra_use()
			fresh=false
			if sim.intel: evidence[sim.id]=true
			write_save()

func toggle_pause():
	if choosing:
		toggle_directory()
		return
	if sim.outcome != "": return
	paused = not paused
	sim.aiming = false
	selection = 0
	menu_stick = Vector2.ONE
	update_pacing()
	mix.levels(options,paused)
	write_save()

func navigate(i: int):
	if briefing:
		if i>=2:
			option_row=posmod(option_row+(1 if i==3 else -1),3)
		elif option_row==0:
			var choices:=gear_choices()
			equipment=choices[posmod(choices.find(equipment)+(1 if i==1 else -1),choices.size())]
		elif option_row==1: difficulty=not difficulty
		else: dark=not dark
		mix.cue("accept")
		return
	if choosing:
		if i>=2:
			var order:=Campaign.story()
			cursor=order[posmod(order.find(cursor)+(1 if i==3 else -1),order.size())]
		else:
			var zone := posmod(Campaign.district(cursor)+(1 if i==1 else -1),Campaign.FIRST.size())
			cursor=Campaign.FIRST[zone]
		mix.cue("accept")
		return
	if i >= 2:
		selection = posmod(selection+(1 if i==3 else -1),MENU.size())
		mix.cue("accept")
	elif selection in [2,3,4,5]:
		choose(1 if i==1 else -1)

func choose(change := 1):
	if choosing:
		select_mission(cursor,briefing and planning_story)
		return
	match selection:
		0: toggle_pause()
		1: restart()
		2:
			quality = PROFILES[posmod(PROFILES.find(quality)+change,PROFILES.size())]
			options.quality = quality
			apply_quality()
		3: options.music = clampi(options.music+change,0,10)
		4: options.effects = clampi(options.effects+change,0,10)
		5: options.mute = not options.mute
		6: directory()
		7:
			shutdown()
			return
	mix.levels(options,paused)
	mix.cue("accept")
	write_save()

func restart():
	equipment=sim.special
	difficulty=sim.expert
	dark=sim.blackout
	briefing=true
	select_mission(sim.id,story)

func retry():
	if sim.id<=31 or sim.checkpoint.is_empty():
		restart()
		return
	var cp:Dictionary=sim.checkpoint
	load_mission(sim.id)
	sim.restore(cp)
	sim.checkpoint=cp
	fresh=false
	end_delay=0.
	site.sync(sim)
	mix.location(sim.district)
	write_save()

func finish_attempt():
	end_delay=0.38
	for cue in sim.cues: mix.cue(cue)
	sim.cues.clear()
	if sim.outcome!="clear": return
	var id: int=sim.id
	if story and id==next_story(): story_index=story_index%Campaign.COUNT+1
	if sim.expert: elite[id]=true
	if sim.blackout: blind[id]=true
	if sim.intel: evidence[id]=true
	if id==1 or site.get("exit_kind")!="":
		sim.departure=.001
		end_delay=1.65
		mix.cue("departure" if sim.district in [3,4] else "relay")
	if best==0 or best>sim.time:
		new_best=true
		best=sim.time
		records[id]=best
	ranks[id]=mini(ranks.get(id,3),sim.rank_index())
	if Campaign.bonus_met(sim): medals[id]=true

func _physics_process(delta: float):
	if frozen or mix.suspended: return
	if paused:
		var stick := Input.get_vector("left","right","up","down",0.24)
		if stick.length() < 0.2:
			menu_stick = Vector2.ZERO
		elif stick.length() > 0.52 and menu_stick == Vector2.ZERO:
			menu_stick = stick
			# Key and D-pad navigation is handled on press in _input.
			for id in Input.get_connected_joypads():
				var x := Input.get_joy_axis(id, JOY_AXIS_LEFT_X)
				var y := Input.get_joy_axis(id, JOY_AXIS_LEFT_Y)
				if maxf(absf(x),absf(y)) > 0.5:
					navigate((1 if x>0 else 0) if absf(x)>absf(y) else (3 if y>0 else 2))
					break
		return
	if end_delay > 0:
		if sim.departure>0: sim.departure+=delta
		end_delay -= delta
		return
	if sim.outcome != "" and sim.cues.is_empty(): return
	var input := Input.get_vector("left","right","up","down",0.15)
	var before: int = sim.phase
	var pending:bool=sim.id>31 and sim.pending_checkpoint
	var partial: String = sim.done if sim.id>1 else ""
	sim.tick(delta,input.rotated(-PI/4),Input.is_action_pressed("quiet"))
	mix.follow(sim,delta)
	if sim.outcome != "":
		finish_attempt()
		write_save()
		return
	for cue in sim.cues:
		mix.cue(cue)
	sim.cues.clear()
	fresh = fresh and sim.stride==0 and sim.flight<0 and sim.phase==0
	save_interval += delta
	if (pending and not sim.pending_checkpoint) or before!=sim.phase or (sim.id>1 and partial!=sim.done) or (save_interval >= 8 and not fresh):
		write_save()

func _process(_delta):
	if not ready_to_save:
		return
	if not paused:
		site.sync(sim)
	hud.queue_redraw()

func write_save():
	if not ready_to_save or no_save: return
	var state := {"version":4, "prefs":options, "records":records, "id":sim.id,
		"ranks":ranks,"medals":medals,"evidence":evidence,"story":story,"story_index":story_index,
		"elite":elite,"blind":blind,"loadout":[sim.special,sim.expert,sim.blackout]}
	if sim.outcome == "" and (not fresh or sim.aiming or sim.flight>=0):
		state.run = sim.snapshot()
	elif sim.id>31 and sim.outcome=="caught" and not sim.checkpoint.is_empty():
		state.run=sim.checkpoint.duplicate(true)
		state.run.checkpoint=sim.checkpoint
	var file := FileAccess.open(SAVE+".tmp",FileAccess.WRITE)
	if not file:
		save_failed=true
		push_warning("Could not open save file.")
		return
	file.store_var(state)
	file.flush()
	var ok := file.get_error()==OK
	file.close()
	save_failed=not ok or DirAccess.rename_absolute(ProjectSettings.globalize_path(SAVE+".tmp"),ProjectSettings.globalize_path(SAVE))!=OK
	if save_failed:
		push_warning("Could not commit save file.")
	save_interval = 0.0

func read_save():
	if not FileAccess.file_exists(SAVE): return
	var file := FileAccess.open(SAVE,FileAccess.READ)
	if not file: return
	var state = file.get_var()
	if not state is Dictionary or state.get("version") not in [1,2,3,4]: return
	var prefs=state.get("prefs")
	if prefs is Dictionary:
		if prefs.get("quality") in PROFILES: options.quality=prefs.quality
		if prefs.get("mute") is bool: options.mute=prefs.mute
		for key in ["music","effects"]:
			if prefs.get(key) is int: options[key]=clampi(prefs[key],0,10)
	if state.version==1:
		if state.get("best",0)>0: records[1]=state.best
	else:
		for key in ["records","ranks","medals","evidence","elite","blind"]:
			if not state.get(key) is Dictionary: continue
			for id in state[key]:
				if not id is int or id<1 or id>Campaign.COUNT: continue
				var value=state[key][id]
				match key:
					"records":
						if value is float and is_finite(value) and value>0: records[id]=value
					"ranks":
						if value is int and value>=0 and value<Campaign.RANKS.size(): ranks[id]=value
					"medals","evidence","elite","blind":
						if value is bool and value: get(key)[id]=true
	var saved_id=state.get("id",1)
	load_mission(clampi(saved_id,1,Campaign.COUNT) if saved_id is int else 1)
	story=state.get("story")==true
	if state.get("story_index") is int: story_index=clampi(state.story_index,0,Campaign.COUNT)
	var gear=state.get("loadout")
	if gear is Array and gear.size()==3 and gear[0] in gear_choices():
		sim.special=gear[0]
		sim.expert=gear[1]==true
		sim.blackout=gear[2]==true
	if state.get("run") is Dictionary and valid_run(state.run,state.version):
		sim.restore(state.run)
		fresh = false
		paused = true

func valid_run(run: Dictionary, version: int) -> bool:
	# Old saves predate these counters and clocks. Preserve their actual route.
	var defaults: Dictionary=sim.snapshot()
	for key in defaults:
		if version<4 and (key in Mission.NEW_FIELDS or key in ["access","crossing_cd","pending_checkpoint"]): continue
		if version<3 and key in ["alerts","loud_steps","retries","backup","lamp_start","tool_uses"]: continue
		if typeof(run.get(key))!=typeof(defaults[key]): return false
	if version>=4:
		if run.special not in gear_choices() or run.stock<0 or run.stock>2: return false
		if sim.id>31 and not run.checkpoint.is_empty():
			if run.checkpoint.get("checkpoint")!={} or not valid_run(run.checkpoint,version): return false
	if run.phase<0 or run.phase>=(3 if sim.id==1 else sim.tasks.size()): return false
	var reserve: bool=version==2 and sim.id==31
	if run.agents.size()!=sim.agents.size()-int(reserve): return false
	for i in run.agents.size():
		var agent=run.agents[i]
		var j: int=i+int(reserve and i>0)
		if not agent is Dictionary: return false
		for key in sim.agents[j]:
			if key=="round" and version<4: continue
			if typeof(agent.get(key))!=typeof(sim.agents[j][key]): return false
		if agent.next<0 or agent.next>=sim.paths[j].size(): return false
	return true

func _notification(what: int):
	if not ready_to_save: return
	match what:
		NOTIFICATION_APPLICATION_PAUSED, NOTIFICATION_APPLICATION_FOCUS_OUT:
			if frozen: return # Staged captures already stop the simulation.
			if choosing: directory_was_paused=true
			if not paused and sim.outcome == "":
				toggle_pause()
			else:
				write_save()
			mix.suspend(true)
		NOTIFICATION_APPLICATION_RESUMED, NOTIFICATION_APPLICATION_FOCUS_IN:
			mix.suspend(false)
		NOTIFICATION_WM_GO_BACK_REQUEST:
			toggle_pause()
			write_save()
		NOTIFICATION_WM_CLOSE_REQUEST:
			shutdown()

func shutdown():
	if exiting: return
	exiting = true
	frozen = true
	write_save()
	mix.stop_all()
	for voice in mix.voices:
		voice.stop()
	# Allow the audio server to release the last playing streams.
	await get_tree().create_timer(0.12).timeout
	get_tree().quit()
