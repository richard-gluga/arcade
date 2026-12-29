extends Node3D
const Flight = preload("res://scripts/flight.gd")
const Space = preload("res://scripts/space.gd")
const Hud = preload("res://scripts/hud.gd")
var sim := Flight.new()
var world := Space.new()
var hud := Hud.new()
var quality := "auto"
var detail := 2
var age := 0.
var clean := 0.
var count := 0
var slow := 0

const Controls = preload("res://scripts/controls.gd")
const Audio = preload("res://scripts/audio.gd")
const Profile = preload("res://scripts/profile.gd")
const QUALITY = ["auto","full","minimum"]
const LEVELS = [.72,1.,1.24]
var profile := Profile.new()
var sound := Audio.new()
var mode := "title"
var cursor := 0
var page := 0
var area := 0
var veil_map := false
var rotating := true
var radio_source:=""
var radio_cursor:=0
var berth:=0
var feedback := ""
const DOCK_ROWS = [[-1,0,1,2,5,9],[-1,3,4,6,7,8],[-1,20],[-1,10,11,12,13,14],[-1,21,22,23,24]]
const DOCK_ORDER=[0,3,1,4,2]
var pad := false
var has_save := false
var sandbox := false
var initialized := false
var focus_time := 0.
var save_clock := 0.
var timers := PackedFloat32Array()
var clock := 0
var sample_slot := 0
var stats := ""
var practice := false
var film := false
var reel := false

func _ready():
	get_tree().set_auto_accept_quit(false)
	Engine.max_fps = 60
	Controls.setup()
	pad = OS.has_feature("android") or not Input.get_connected_joypads().is_empty()
	film = "--demo" in OS.get_cmdline_user_args()
	reel = film
	practice = get_tree().root.has_meta("sr_practice")
	if practice:
		var options: Dictionary = get_tree().root.get_meta("sr_practice")
		get_tree().root.remove_meta("sr_practice")
		profile.music = options.music
		profile.preference = options.quality
		sim.invert = options.invert
		sim.sensitivity = options.sensitivity
		pad = options.pad
	sandbox = sandbox or film or practice or "--fresh" in OS.get_cmdline_user_args()
	if not sandbox: has_save = profile.restore(sim)
	quality = profile.preference
	for arg in OS.get_cmdline_user_args():
		if arg.begins_with("--quality="): quality = arg.get_slice("=",1)
	var device := RenderingServer.get_rendering_device()
	var soft: bool = device != null and RenderingServer.get_video_adapter_type()==RenderingDevice.DEVICE_TYPE_CPU
	if quality in ["full","ultra"] or (quality=="auto" and not soft):
		get_viewport().msaa_3d = Viewport.MSAA_2X
	set_detail(0 if quality=="minimum" else 2)
	add_child(world)
	world.setup(sim)
	add_child(hud)
	hud.setup(sim,world)
	hud.game = self
	add_child(sound)
	sim.cue.connect(sound.play)
	sim.cue.connect(vibrate)
	if film: mode = "flight"
	initialized = true
	if practice: open_transmission(sim.lesson.WRECK)

func set_detail(level: int):
	detail = level
	world.detail = level
	get_viewport().scaling_3d_scale = [0.70,0.85,1.][level]

func adapt(dt: float):
	if quality != "auto": return
	age += dt
	count += 1
	if dt > .019: slow += 1
	if age < .45 or count < 4: return
	if age/count > .0185 or slow*4>=count:
		clean = 0.
		set_detail(maxi(0,detail-1))
	elif slow==0 and age/count<.0176:
		clean += age
		if clean>6:
			set_detail(mini(2,detail+1))
			clean = 0.
	else: clean = 0.
	age = 0.
	count = 0
	slow = 0

func _input(event: InputEvent):
	if event is InputEventJoypadButton or (event is InputEventJoypadMotion and absf(event.axis_value)>.33):
		pad = true
	elif event is InputEventKey: pad = false

func enter(next: String, selection := 0):
	if mode in ["intel","radio"]: world.camera.fov=65.
	mode = next
	cursor = selection
	sim.focus = false
	focus_time = 0.
	clock = 0
	if mode=="flight":
		world.camera.fov = 65.
		world.update_view(0)
	if mode=="dock":
		world.preview_time = 1.97
		page = 0
	if mode=="pause": stats = timings()
	sound.play("ui")

func save():
	save_clock = 0.
	if not initialized or mode=="title": return
	if sandbox:
		if not film and not practice: sim.story.collect(sim)
		has_save = not practice and not film
		return
	has_save = profile.save(sim)
	if not has_save: sim.say("SAVE FAILED")

func pause_game():
	if mode=="radio": close_radio()
	elif mode=="intel": enter("pause")
	elif mode=="pause": enter("flight")
	elif mode=="dispatch" and sim.docked: enter("heading",sim.lesson.DISPATCH)
	elif mode=="heading": enter("dock")
	elif mode=="opening":
		if practice: reload_title()
		else:
			save()
			enter("title")
	elif mode in ["chart","flight","dispatch","atlas","journal","activity"]: enter("pause")
	save()

func _notification(what: int):
	if not initialized: return
	match what:
		NOTIFICATION_APPLICATION_PAUSED,NOTIFICATION_APPLICATION_FOCUS_OUT:
			if mode=="flight" and not film: enter("pause")
			save()
		NOTIFICATION_WM_GO_BACK_REQUEST: pause_game()
		NOTIFICATION_WM_CLOSE_REQUEST:
			sound.stop_all()
			save()
			get_tree().quit()

func _physics_process(dt):
	if film:
		demo(dt)
		return
	if Input.is_action_just_pressed("sr_pause") and mode in ["flight","pause","chart","opening","heading","dispatch","intel","radio"]:
		pause_game()
		return
	if mode!="flight":
		menu_input()
		return
	if sim.lesson.phase:
		guided_input(dt)
		return
	if Input.is_action_just_pressed("sr_view"):
		sim.cockpit = not sim.cockpit
		sound.play("ui")
	if Input.is_action_just_pressed("sr_power"): sim.drive.activate(sim,Controls.slide())
	if Input.is_action_just_pressed("sr_drive") and sim.work<0 and not sim.galaxy.busy() and not sim.op.active():
		sim.auto = false
		sim.cruise = not sim.cruise
		sound.play("launch" if sim.cruise else "ui")
	if Input.is_action_just_pressed("sr_chart"):
		if sim.op.active(): enter("orders")
		elif sim.galaxy.busy(): enter("activity")
		else: enter("chart",sim.waypoint)
		return
	if Input.is_action_just_pressed("sr_use"):
		if sim.galaxy.d.seeking:
			if sim.galaxy.recover_echo(sim):
				if not sim.galaxy.busy(): enter("echo")
				save()
				return
		elif sim.op.active():
			sim.op.interact(sim)
			if not sim.op.active():
				enter("report")
				save()
				return
		elif sim.op.record.offer>=0:
			enter("signal")
			return
		elif not sim.outer() and sim.op.record.trail and sim.interaction()<0 and sim.op.can_begin(sim) and not sim.auto and sim.pos.distance_to(sim.SITES[4])<1500:
			enter("dispatch")
			return
		else: sim.interact()
		save()
	if Input.is_action_just_pressed("sr_back") and not sim.op.active():
		if sim.galaxy.d.seeking:
			sim.galaxy.d.seeking=false
			sim.cruise=false
		elif sim.galaxy.busy():
			enter("activity")
			return
		elif sim.work>=0: sim.interact()
		elif sim.auto or sim.cruise:
			sim.auto = false
			sim.cruise = false
		else: sim.plot(sim.waypoint)
	if Input.is_action_pressed("sr_focus"):
		focus_time += dt
		sim.focus = focus_time>.19
	else:
		if focus_time>0 and not sim.focus:
			sim.cycle()
			sim.manual_target = 2.5
		sim.focus = false
		focus_time = 0.
	sim.step(dt,Controls.steer(),Controls.slide(),Input.is_action_pressed("sr_brake"),
		Input.is_action_pressed("sr_boost"),Input.is_action_pressed("sr_fire"),Input.is_action_pressed("sr_missile"))
	sim.story.tick(sim,dt)
	save_clock += dt
	if sim.docked: enter("dock")
	elif sim.galaxy.d.reveal: enter("echo")
	elif sim.galaxy.d.notice>=0: enter("chapter")
	elif sim.op.stage()=="stake": enter("stake")
	elif sim.op.record.report.size()>0: enter("report")
	elif sim.clamps==2 and not sim.pilot.stripped: enter("choice")
	if sim.dirty or save_clock>12.:
		sim.dirty = false
		save()

func tune_radio(index: int):
	var channel:=sim.story
	cursor=posmod(index,channel.history.size())
	channel.read(channel.history[cursor])
	berth=int(channel.base=="lumen")
	world.preview_time=0.
	sound.play("knock")

func open_radio():
	var channel:=sim.story
	if channel.history.is_empty(): return
	radio_source=mode
	radio_cursor=cursor
	var key: String=channel.history.back()
	if mode=="chapter": key="chapter%d"%sim.galaxy.d.notice
	elif mode=="pause" and channel.live!="": key=channel.live
	elif mode=="dock" and channel.base=="" and "ferry" in channel.history:
		key="home" if "home" in channel.unread else "ferry"
	elif not channel.unread.is_empty(): key=channel.unread.back()
	enter("radio")
	tune_radio(channel.history.find(key))

func close_radio():
	# Return to exactly the same tab, ship purchase or unconfirmed choice.
	var tab:=page
	enter(radio_source,radio_cursor)
	page=tab
	save()

func radio_input(accept: bool,back: bool,turn: int,delta: int):
	var channel:=sim.story
	var key: String=channel.history[cursor]
	if back or Input.is_action_just_pressed("sr_view"):
		close_radio()
	elif delta:
		tune_radio(cursor-delta)
	elif Input.is_action_just_pressed("sr_focus") and "ferry" in channel.history:
		tune_radio(channel.history.find("ferry"))
	elif key=="ferry":
		if turn:
			berth=1-berth
			sound.play("ui")
		elif accept:
			channel.send_ferry(["vesper","lumen"][berth])
			tune_radio(channel.history.find(channel.base))
			save()
	elif turn: tune_radio(cursor-turn*mini(6,channel.history.size()-1))
	elif accept and key=="home" and channel.base=="": tune_radio(channel.history.find("ferry"))
	elif accept: tune_radio(cursor-1)

func menu_input():
	var accept := Input.is_action_just_pressed("sr_use")
	var back := Input.is_action_just_pressed("sr_back")
	var turn := int(Input.is_action_just_pressed("sr_right"))-int(Input.is_action_just_pressed("sr_left"))
	var delta := int(Input.is_action_just_pressed("sr_next"))-int(Input.is_action_just_pressed("sr_prev"))
	var guide := sim.lesson
	if mode=="radio":
		radio_input(accept,back,turn,delta)
		return
	if mode in ["pause","dock","echo","chapter","report","journal"] and Input.is_action_just_pressed("sr_view") and not guide.phase:
		open_radio()
		return
	if mode=="pause" and Input.is_action_just_pressed("sr_focus"):
		var selected:=world.Contacts.DREADNOUGHT if sim.op.job()==7 else world.Contacts.TALON
		if sim.target>=0 and sim.enemies[sim.target].hp>0:
			selected=world.Contacts.identify(sim,sim.target)
		world.preview_time=0.
		rotating=true
		enter("intel",selected)
		return
	if mode=="intel":
		if back or Input.is_action_just_pressed("sr_focus"):
			enter("pause")
		elif delta or turn:
			var group:=world.Contacts.group(cursor)
			var first: int=world.Contacts.STARTS[group]
			var count: int=world.Contacts.STARTS[group+1]-first
			cursor=world.Contacts.STARTS[posmod(group+turn,world.Contacts.GROUPS.size())] if turn else first+posmod(cursor-first+delta,count)
			world.preview_time=0.
			sound.play("ui")
		elif accept:
			rotating=not rotating
			sound.play("ui")
		return
	if mode=="opening":
		if accept or back:
			if guide.phase==guide.REPLY:
				guide.change(guide.HOME)
				enter("flight")
				save()
			elif back or guide.phase==guide.SIGNAL:
				guide.begin(sim)
				enter("flight")
				sound.play("launch")
				save()
			else: open_transmission(guide.phase+1)
		elif turn<0 and guide.phase in [guide.VESPER,guide.SIGNAL]:
			open_transmission(guide.phase-1)
		return
	if mode=="heading":
		if back: enter("dock")
		elif delta:
			cursor=posmod(cursor+delta,guide.HEADINGS.size())
			sound.play("ui")
		elif accept and cursor==guide.DISPATCH: enter("dispatch",2)
		elif accept and practice: reload_title()
		elif accept: depart()
		return
	if mode in ["echo","atlas","journal","chapter","workshop","forge","ending","activity"]:
		atlas_input(accept,back,turn,delta)
		return
	if mode=="dock" and Input.is_action_just_pressed("sr_focus"):
		feedback=""
		enter("workshop")
		return
	var accessible := sim.known_sites() if mode=="chart" else 6
	if mode=="choice": accessible = 2
	if mode in ["signal","stake","dispatch","orders","report"]:
		dispatch_input(accept,back,turn,delta)
		return
	if mode=="chart" and sim.outer() and Input.is_action_just_pressed("sr_focus"):
		if sim.galaxy.d.echoes[sim.galaxy.current()]: enter("echo")
		elif not sim.galaxy.traceable():
			cursor=sim.galaxy.lead()
			sound.play("ui")
		else:
			sim.galaxy.seek(sim)
			enter("flight")
		save()
		return
	if mode=="chart" and guide.phase:
		if back or Input.is_action_just_pressed("sr_chart"): enter("flight")
		elif accept and cursor==0:
			sim.plot(0)
			enter("flight")
			sound.play("launch")
			save()
		elif delta:
			cursor=posmod(cursor+delta,accessible)
			sound.play("ui")
		elif accept or turn: sound.play("impact")
		return
	if mode=="chart" and turn!=0:
		if turn>0: enter("dispatch")
		else: open_atlas()
		return
	if mode=="dock":
		if turn!=0:
			page = DOCK_ORDER[posmod(DOCK_ORDER.find(page)+turn,DOCK_ROWS.size())]
			cursor = 0
			sound.play("ui")
		accessible = DOCK_ROWS[page].size()
	if mode=="pause" and guide.phase and not practice: accessible = 7
	if mode!="title" and delta!=0:
		cursor = posmod(cursor+delta,accessible)
		sound.play("ui")
	match mode:
		"title":
			if has_save and not sandbox and not guide.phase and Input.is_action_just_pressed("sr_chart"):
				get_tree().root.set_meta("sr_practice",{
					"music":profile.music,"quality":profile.preference,"pad":pad,
					"invert":sim.invert,"sensitivity":sim.sensitivity})
				reload_title()
			elif back and not has_save and not guide.phase:
				enter("flight")
				save()
			elif accept or Input.is_action_just_pressed("sr_pause"):
				if guide.cinematic():
					guide.elapsed=0.
					enter("opening")
				elif not has_save and not guide.phase:
					open_transmission(guide.WRECK)
				elif sim.galaxy.d.notice>=0: enter("chapter")
				elif sim.galaxy.d.reveal: enter("echo")
				elif sim.op.stage()=="stake": enter("stake")
				elif not sim.op.record.report.is_empty(): enter("report")
				elif sim.clamps==2 and not sim.pilot.stripped: enter("choice")
				else: enter("dock" if sim.docked else "flight")
				sound.play("launch")
		"chart":
			if back or Input.is_action_just_pressed("sr_chart"): enter("flight")
			elif accept:
				sim.plot(cursor)
				enter("flight")
				sound.play("launch")
		"choice":
			if accept:
				sim.decide(cursor==0)
				enter("flight")
				save()
		"dock":
			if back or (accept and cursor==0):
				if guide.phase:
					enter("heading")
					return
				sim.launch()
				enter("flight")
				sound.play("launch")
				save()
			elif accept:
				var id: int = DOCK_ROWS[page][cursor]
				if id==20: sim.receipt = sim.pilot.buy_freight()
				elif id>20: refit(id)
				else: sim.receipt=sim.pilot.trade(id)
				sim.service()
				sound.play("ui")
				save()
		"pause":
			if back: enter("flight")
			elif accept or turn!=0:
				var dir := turn if turn!=0 else 1
				match cursor:
					0:
						if accept: enter("flight")
					1: sim.invert = not sim.invert
					2: sim.sensitivity = LEVELS[posmod(LEVELS.find(sim.sensitivity)+dir,LEVELS.size())]
					3:
						profile.preference = QUALITY[posmod(QUALITY.find(profile.preference)+dir,3)]
						quality = profile.preference
						set_detail(0 if quality=="minimum" else 2)
					4: profile.music = not profile.music
					5:
						if accept:
							if practice: reload_title()
							else:
								save()
								enter("title")
					6:
						if accept:
							guide.finish(sim)
							enter("flight")
				sound.play("ui")
				save()

func _process(dt):
	if mode=="opening":
		var guide := sim.lesson
		var before := guide.elapsed
		guide.elapsed += dt
		if guide.phase in [guide.SIGNAL,guide.REPLY]:
			for tick in guide.KNOCKS:
				if before<tick and guide.elapsed>=tick: sound.play("knock")
		world.transmission(guide.phase,guide.elapsed)
	elif mode=="intel":
		world.inspect_ship(dt if rotating else 0.,cursor)
	elif mode=="radio":
		var channel:=sim.story
		world.radio_scene(dt,channel.CALLS[channel.history[cursor]][1])
	elif mode in ["title","dock","workshop","ending"]:
		var hull_id := sim.pilot.ship
		if mode=="dock":
			var index: int = sim.Port.HULL_ITEM.find(DOCK_ROWS[page][cursor])
			if index>0: hull_id=0 if hull_id==index else index
		world.preview(dt,mode=="title",hull_id)
	else:
		if mode=="flight":
			adapt(dt)
			measure()
		world.update_view(dt if mode=="flight" else 0.)
	sound.update(profile.music,mode=="flight",sim.vel.length())
	hud.queue_redraw()

func measure():
	var now := Time.get_ticks_usec()
	if clock>0:
		var ms := (now-clock)*.001
		if timers.size()<600: timers.append(ms)
		else:
			timers[sample_slot] = ms
			sample_slot = (sample_slot+1)%600
	clock = now

func timings() -> String:
	if timers.is_empty(): return "No samples"
	var sorted := timers.duplicate()
	sorted.sort()
	var misses := 0
	var longest := 0
	var streak := 0
	var total := 0.
	for i in timers.size():
		var ms := timers[(sample_slot+i)%timers.size()]
		total += ms
		if ms>1000./60.:
			misses += 1
			streak += 1
			longest = maxi(longest,streak)
		else: streak = 0
	var n := timers.size()
	return "%.1f FPS    MED %.1f    P99 %.1f    MAX %.1f ms    LATE %d/%d    RUN %d"%[
		n*1000./total,sorted[n/2],sorted[ceili(n*.99)-1],sorted[-1],misses,n,longest]

func demo(dt: float):
	# Recorded flight uses normal control inputs and never writes the player's save.
	if reel and sim.time>=4.8:
		trailer(dt)
		return
	sim.cockpit = not reel and sim.time>=4.25 and sim.time<8.5
	if sim.target<0:
		sim.step(dt,Vector2(.55,.16),Vector2.ZERO,false,true,false,false)
		return
	var local := sim.basis.inverse()*sim.solution(sim.target)
	var angle := Vector2(atan2(local.x,-local.z),atan2(-local.y,Vector2(local.x,local.z).length()))
	var stick := (angle*5.5).limit_length()
	var slide := Vector2(.55*sin(sim.time*2.),.32*cos(sim.time*1.6))
	var fire := sim.time>1.42 and angle.length()<.072 and sim.heat<83.
	sim.step(dt,stick,slide,local.length()<133.,false,fire,sim.time>3.9 and sim.lock>=1 and sim.missile_delay<=0)

func vibrate(event: String):
	if not pad or event not in ["impact","blast","launch","missile"]: return
	for id in Input.get_connected_joypads():
		Input.start_joy_vibration(id,.34,.5 if event in ["impact","blast"] else .15,.095)

func refit(id: int):
	var p:=sim.pilot
	if id==21:
		for i in sim.op.MODS.size():
			p.mod=(p.mod+1)%sim.op.MODS.size()
			if p.mod==0 or (p.mod==5 and sim.op.stars()>=10) or (p.mod in range(1,5) and sim.op.record.drop[p.mod-1]): break
			if p.mod>=6 and sim.galaxy.blueprint(p.mod-6): break
		sim.receipt=sim.op.MODS[p.mod]+" equipped"
		if p.mod==0 and true not in sim.op.record.drop and sim.op.stars()<10 and sim.galaxy.Veil.HUNT_LIMIT not in sim.galaxy.d.tech:
			sim.receipt="Defeat an ace or complete Veil hunts"
	else:
		var need: int=[1,3,6][id-22]
		if sim.op.stars()<need:
			sim.receipt="Earn %d more medal points"%(need-sim.op.stars())
			return
		var field: String=["paint","jets","trim"][id-22]
		p.set(field,not p.get(field))
		sim.receipt="Customs updated"

func dispatch_input(accept: bool,back: bool,turn: int,delta: int):
	var op:=sim.op
	var close:=back or Input.is_action_just_pressed("sr_chart")
	if mode=="dispatch":
		if sim.docked and (close or turn!=0):
			enter("heading",sim.lesson.DISPATCH)
			return
		if turn!=0:
			if turn>0: open_atlas()
			else: enter("chart",sim.waypoint)
			return
		if close:
			enter("flight")
			return
		if delta!=0:
			cursor=posmod(cursor+delta,op.JOBS.size())
			sound.play("ui")
		if cursor==1 and Input.is_action_just_pressed("sr_focus"):
			op.record.rival=(op.record.rival+1)%4
			sound.play("ui")
			save()
		if accept:
			if practice:
				if cursor==7 and not op.unlocked(sim): sound.play("impact")
				else: reload_title()
				return
			if not op.begin(sim,cursor):
				sound.play("impact")
				return
			enter("flight")
			sound.play("launch")
			save()
		return
	if mode=="report":
		if accept or close:
			op.record.report=[]
			enter("flight")
			save()
		return
	var toll: bool=mode=="signal" and op.record.offer==1 and sim.pilot.freight>0
	if delta!=0:
		cursor=posmod(cursor+delta,3 if toll else 2)
		sound.play("ui")
	if close and mode!="stake":
		if mode=="signal": op.record.offer=-1
		enter("flight")
		save()
		return
	if not accept: return
	match mode:
		"signal":
			if cursor==0: op.begin(sim,8+op.record.offer)
			elif cursor==2 and toll:
				sim.pilot.freight-=1
				sim.say("ONE CRATE TRANSFERRED")
				# The pirates grant a clean slingshot out of their territory.
				var path:=sim.site()-sim.pos
				sim.pos+=path.normalized()*clampf(path.length()-6000,0.,9200.)
			op.record.offer=-1
		"stake": op.bank(sim,cursor==1)
		"orders":
			if cursor==1: op.leave(sim)
	enter("flight" if op.record.report.is_empty() else "report")
	save()

func trailer(dt: float):
	# Store reel only. Cut between staged starts, then fly using normal inputs.
	var a:=sim.galaxy
	if sim.time<7.4:
		if not sim.outer(): a.jump(sim,1)
		sim.step(dt,Vector2(.16,0),Vector2.ZERO,false,false,false,false)
	elif sim.time<10.1:
		if not a.busy():
			sim.cockpit=true
			sim.pos=a.points[5]+Vector3.BACK*110.
			a.start(sim,5)
		film_steer(dt,a.objective()-sim.pos,true,false)
	elif sim.time<12.65:
		if a.current()!=2:
			a.clean(sim)
			a.d.flags.fill(126)
			a.jump(sim,2)
			a.fold=0.
			sim.cockpit=false
			sim.pilot.ship=3
			sim.pilot.weapon=1
			sim.service()
			sim.pos=a.points[6]+Vector3.BACK*196.
			a.start(sim,6)
		film_steer(dt,sim.solution(maxi(0,sim.target)),false,true)
	else:
		if a.current()!=33:
			a.clean(sim)
			a.jump(sim,33)
			a.fold=0.
			sim.pilot.ship=2
			sim.service()
			sim.pos=a.secret+Vector3(15,58,351)
			sim.basis=Basis.looking_at(a.secret-sim.pos)
			sim.vel=-sim.basis.z*95.
			a.seek(sim)
		film_steer(dt,a.secret-sim.pos,false,false)

func film_steer(dt: float,offset: Vector3,burn: bool,fire: bool):
	var local:=sim.basis.inverse()*offset
	var angle:=Vector2(atan2(local.x,-local.z),atan2(-local.y,Vector2(local.x,local.z).length()))
	sim.step(dt,(angle*5.8).limit_length(),Vector2.ZERO,false,burn,fire and angle.length()<.071,false)

func open_atlas():
	area=sim.galaxy.zone()
	veil_map=sim.galaxy.deep()
	enter("atlas",sim.galaxy.slot(sim.galaxy.current())+1)

func atlas_input(accept: bool,back: bool,turn: int,delta: int):
	var a:=sim.galaxy
	var close:=back or Input.is_action_just_pressed("sr_chart")
	var north:=Input.is_action_just_pressed("sr_focus")
	var shoulder:=int(Input.is_action_just_pressed("sr_missile"))-int(Input.is_action_just_pressed("sr_boost"))
	if delta or shoulder: sound.play("ui")
	match mode:
		"atlas":
			if close: enter("flight")
			elif Input.is_action_just_pressed("sr_view"):
				veil_map=not veil_map
				sound.play("ui")
			elif north: enter("journal")
			elif turn:
				if turn>0: enter("chart",sim.waypoint)
				else: enter("dispatch")
			else:
				area=posmod(area+shoulder,6)
				if shoulder: cursor=1
				cursor=posmod(cursor+delta,9)
				if accept:
					var id:=area*8+cursor if cursor else 0
					if veil_map and id and a.unlocked(id+48): id+=48
					if id==a.current(): enter("chart",sim.waypoint)
					elif a.jump(sim,id):
						enter("flight")
						save()
					else: sound.play("impact")
		"journal":
			if close or north: open_atlas()
			else:
				area=posmod(area+shoulder+turn,6)
				cursor=posmod(cursor+delta,3)
				if accept:
					var id: int=a.d.contracts[cursor][0]
					area=a.region(id)
					veil_map=false
					enter("atlas",a.slot(id)+1)
		"echo":
			if delta and not a.deep(): cursor=1-cursor
			if accept or close:
				if accept and cursor==0 and not a.deep():
					if not a.jump(sim,a.current()+48):
						sound.play("impact")
						return
				a.d.reveal=false
				enter("flight")
				save()
		"chapter":
			if accept or close:
				sim.story.read("chapter%d"%a.d.notice)
				a.d.notice=-1
				enter("flight")
				save()
		"activity":
			cursor=posmod(cursor+delta,2)
			if close or accept:
				if accept and cursor==1: a.abandon(sim,"Job cancelled   /   Return to retry")
				enter("flight")
				save()
		"workshop":
			if close or north: enter("dock")
			elif turn or Input.is_action_just_pressed("sr_view"):
				area=a.zone()
				feedback=""
				enter("forge",a.slot(a.current()))
			else:
				cursor=posmod(cursor+delta,12)
				if delta: feedback=""
				if not accept: return
				if cursor==11:
					if a.chapter()==6 and not a.d.ending: enter("ending")
					else: sound.play("impact")
				else:
					feedback=a.workshop(sim.pilot,cursor)
					sim.service()
					sound.play("ui")
					save()
		"forge":
			if close or north or turn or Input.is_action_just_pressed("sr_view"):
				feedback=""
				enter("workshop")
				return
			area=posmod(area+shoulder,6)
			cursor=posmod(cursor+delta,8)
			if shoulder or delta: feedback=""
			if accept:
				var id:=49+area*8+cursor
				var previous: int=a.grade(id)
				feedback=a.forge(id)
				if a.grade(id)>previous:
					sim.service()
					sound.play("reward")
					save()
				else: sound.play("impact")
		"ending":
			cursor=posmod(cursor+delta,2)
			if close: enter("workshop",11)
			elif accept:
				a.d.ending=cursor+1
				feedback="Meridian online"
				sim.service()
				sim.story.collect(sim)
				sim.story.read("refuge" if a.d.ending==1 else "citadel")
				enter("workshop",11)
				sound.play("reward")
				save()

func open_transmission(phase: int):
	sim.lesson.change(phase)
	enter("opening")
	save()

func reload_title():
	# Practice is a new, non-writing scene. Drop it before reloading the career.
	sound.stop_all()
	get_tree().call_deferred("reload_current_scene")

func guided_input(dt: float):
	var guide := sim.lesson
	if Input.is_action_just_pressed("sr_view"): sim.cockpit = not sim.cockpit
	if Input.is_action_just_pressed("sr_chart") and guide.phase==guide.HOME:
		enter("chart",sim.waypoint)
		return
	if Input.is_action_just_pressed("sr_back") and guide.phase==guide.BUOY and sim.work<0:
		sim.plot(2)
	if Input.is_action_just_pressed("sr_use"):
		if guide.phase==guide.BUOY and sim.interaction()==2 and sim.work<0:
			sim.interact()
			save()
		elif guide.phase==guide.HOME and sim.interaction()==0:
			sim.interact()
			guide.change(guide.REFIT)
			enter("dock")
			save()
			return
	sim.focus = Input.is_action_pressed("sr_focus") and guide.phase!=guide.HOME
	var burn := Input.is_action_pressed("sr_boost") and guide.phase==guide.BUOY and sim.work<0
	var fire := Input.is_action_pressed("sr_fire") and (guide.phase==guide.INTERCEPT or sim.work==2)
	sim.step(dt,Controls.steer(),Vector2.ZERO,Input.is_action_pressed("sr_brake"),burn,fire,
		guide.phase==guide.INTERCEPT and Input.is_action_pressed("sr_missile"))
	save_clock += dt
	if guide.phase==guide.REPLY:
		sim.remaining=0.
		enter("opening")
	if sim.docked:
		guide.change(guide.REFIT)
		enter("dock")
	if sim.dirty or save_clock>12.:
		sim.dirty=false
		save()

func depart():
	sim.lesson.finish(sim)
	sim.launch()
	if cursor==3:
		sim.galaxy.jump(sim,1)
	else:
		sim.plot([3,1,4][cursor])
		sim.say(["KESTREL   /   Retrieve the recorder","CINDER   /   Mine marked veins","PATROL   /   Hunt the raiders"][cursor])
	enter("flight")
	sound.play("launch")
	save()
