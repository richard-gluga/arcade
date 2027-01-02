extends Node3D

const Pilot=preload("res://scripts/pilot.gd")
const Sortie=preload("res://scripts/sortie.gd")
const Pad=preload("res://scripts/pad.gd")
const World=preload("res://scripts/arena.gd")
const Overlay=preload("res://scripts/hud.gd")
const Console=preload("res://scripts/console.gd")
const Mixer=preload("res://scripts/mixer.gd")
const STEP=1./60
var bank=Pilot.new()
var pad=Pad.new()
var arena=World.new()
var hud=Overlay.new()
var menu=Console.new()
var sounds=Mixer.new()
var sim
var preview=""
var override=""
var sleeping=false
var started=false
var tier=0
var elapsed=0.
var total=0
var misses=0
var sample=0.
var count=0
var streak=0.
var checkpoint_time=0.
var auto_tier=true
var tick=0.
var software=false
var game_time=0.

func _ready():
	get_tree().set_auto_accept_quit(false)
	get_tree().set_quit_on_go_back(false)
	Engine.max_fps=60
	pad.install()
	bank.load_pilot()
	for arg in OS.get_cmdline_user_args():
		if arg.begins_with("--quality="):override=arg.get_slice("=",1)
	var adapter=RenderingServer.get_video_adapter_name().to_lower()
	software="llvmpipe" in adapter or "swiftshader" in adapter
	add_child(arena)
	add_child(sounds)
	var layer=CanvasLayer.new()
	add_child(layer)
	layer.add_child(hud)
	layer.add_child(menu)
	for ui in [hud,menu]:
		ui.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
		ui.mouse_filter=Control.MOUSE_FILTER_IGNORE
	hud.arena=arena
	hud.pad=pad
	preferences()
	menu.boot(self)
	get_viewport().size_changed.connect(func():menu.queue_redraw())
	Input.joy_connection_changed.connect(_connected)
	started=true

func preferences():
	var prefs=bank.s.prefs
	pad.layout=prefs.layout
	pad.deadzone=[.14,.16,.20,.24][prefs.deadzone]
	sounds.prefs=prefs
	var q=["auto","full","performance"][prefs.quality] if not override else override
	var cheap=q in ["debug","performance","minimum"] or (software and q=="auto")
	tier=2 if cheap and q!="debug" else 0
	auto_tier=q=="auto" and not software
	arena.adjust(tier)
	arena.sun.shadow_enabled=not (software and cheap)
	get_viewport().msaa_3d=Viewport.MSAA_DISABLED if cheap else (Viewport.MSAA_4X if q=="ultra" else Viewport.MSAA_2X)
	sample=0.
	count=0
	streak=0.

func deploy(id,slot,contracts):
	var practice=id<0
	sim=Sortie.new()
	sim.begin(bank,bank.s,maxi(0,id),slot,contracts if id in bank.s.wins else [],practice)
	if not practice:bank.checkpoint(sim)
	enter()

func restore():
	if not bank.suspended:return
	sim=Sortie.new()
	sim.resume(bank,bank.s,bank.suspended)
	enter()

func enter():
	menu.stack.clear()
	menu.show_page("choice" if sim.v.choice else "play")
	hud.sim=sim
	arena.load_zone(sim)
	sim.refit=false
	arena.update_world(sim,0)
	pad.clear()
	checkpoint_time=0.
	total=0
	elapsed=0.
	game_time=0.
	misses=0
	reset_time()

func wave_choice(n):
	sim.choose(bank,n)
	if sim.v.end:result()
	else:
		if sim.rebuild:
			arena.load_zone(sim)
			sim.rebuild=false
			sim.refit=false
		bank.checkpoint(sim)
		resume_game()

func pause_game():
	if not sim or menu.page!="play":return
	pad.clear()
	menu.show_page("pause")
	bank.checkpoint(sim)
	reset_time()

func resume_game():
	pad.clear()
	menu.show_page("play")
	reset_time()

func result():
	bank.settle(sim)
	menu.stack.clear()
	menu.show_page("result")
	pad.clear()

func performance():
	return "%d FPS    /    %d%% render scale    /    %d long frames"%[round(total/maxf(elapsed,.001)),round(100.*get_viewport().scaling_3d_scale),misses]

func reset_time():
	tick=0.
	sample=0.
	count=0
	streak=0.

func timing(dt):
	if game_time<.55:return
	total+=1
	elapsed+=dt
	count+=1
	sample+=dt
	if dt>.020:misses+=1
	if auto_tier and sample>=.45:
		var previous=tier
		var average=sample/count
		if average>.0185:
			tier=mini(2,tier+1)
			streak=0.
		elif average<.0172:
			streak+=sample
			if streak>=6.:
				tier=maxi(0,tier-1)
				streak=0.
		else:streak=0.
		if tier!=previous:
			arena.adjust(tier)
			get_viewport().msaa_3d=Viewport.MSAA_DISABLED if tier==2 else Viewport.MSAA_2X
		count=0
		sample=0.

func _process(dt):
	if sleeping or not started:return
	if menu.page!="play":
		menu.navigate(dt)
		if arena.bay:arena.show_turn(dt)
		pad.pressed.clear()
	elif pad.pressed.has("pause") or pad.pressed.has("back"):pause_game()
	else:
		timing(dt)
		game_time+=dt
		tick=minf(tick+dt,.1)
		while tick>=STEP:
			tick-=STEP
			sim.step(pad.sample(),STEP)
			pad.pressed.clear()
			if sim.v.end or sim.v.choice:break
		if sim.refit:
			arena.add_model(sim,0)
			sim.refit=false
		arena.update_world(sim,dt)
		hud.queue_redraw()
		if bank.s.prefs.vibration and pad.slot>=0 and sim.v.light>1 and sim.v.light<1.1:
			Input.start_joy_vibration(pad.slot,.23,.55,.034)
		checkpoint_time+=dt
		if sim.v.end:result()
		elif sim.v.choice:
			menu.show_page("choice")
			bank.checkpoint(sim)
		elif checkpoint_time>35 and not sim.v.drill:
			checkpoint_time=0.
			bank.checkpoint(sim)
	sounds.update(dt,sim,menu.page=="play")

func _input(event):
	if not started or sleeping:return
	if event is InputEventMouseButton and event.pressed and event.button_index==MOUSE_BUTTON_LEFT and menu.visible:
		for entry in menu.row_boxes:
			if entry[0].has_point(event.position):
				menu.cursor=entry[1]
				menu.activate()
				break
		return
	var old=pad.keyboard
	pad.feed(event)
	if old!=pad.keyboard and menu.visible:menu.rebuild()

func _connected(id,connected):
	if not connected and id==pad.slot:
		pad.clear()
		pause_game()

func save_now():
	if menu.page=="play":pause_game()
	else:bank.checkpoint(sim if sim and not sim.v.end else null)
	pad.clear()

func shutdown():
	save_now()
	started=false
	for player in sounds.get_children():player.stop()
	# Allow the mixer to release any playing streams before quitting.
	await get_tree().create_timer(.1).timeout
	get_tree().quit()

func _notification(what):
	if not started:return
	match what:
		NOTIFICATION_APPLICATION_FOCUS_OUT,NOTIFICATION_APPLICATION_PAUSED:
			if not sleeping:save_now()
			sleeping=true
			sounds.sleep(true)
		NOTIFICATION_APPLICATION_FOCUS_IN,NOTIFICATION_APPLICATION_RESUMED:
			sleeping=false
			sounds.sleep(false)
			reset_time()
		NOTIFICATION_WM_GO_BACK_REQUEST:
			if menu.page=="play":pause_game()
			else:menu.back();bank.checkpoint()
		NOTIFICATION_WM_CLOSE_REQUEST:shutdown()
