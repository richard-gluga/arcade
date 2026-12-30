extends Node2D
const Race = preload("res://scripts/race.gd")
const World = preload("res://scripts/world.gd")
const HUD = preload("res://scripts/hud.gd")
const Garage = preload("res://scripts/garage.gd")
const Sound = preload("res://scripts/sound.gd")
const SAVE := "user://zest-v1.bin"
const Tour = preload("res://scripts/tour.gd")
var event_id := -1
var medal := 0
var gift := ""
var celebration := ""
const League = preload("res://scripts/league.gd")
const Controls = preload("res://scripts/controls.gd")
const Duo = preload("res://scripts/duo.gd")
var handheld := OS.has_feature("rg477v") or OS.has_feature("android")
var android := OS.has_feature("android")
var controls_open := false
var duo := Duo.new(handheld,android)
var page := 0
var rival := -1
var reward := ""
var winner
var day := League.daily(Time.get_date_string_from_system(true))
var pending_skill := false
var pending_taunt := false
const PAUSE_ITEMS = ["Resume","Restart race","Music","Effects","Quality","Controls","Garage"]
var profile := {"driver":0,"kart":0,"paint":0,"mode":0,"track":0,"level":1,"music":true,"effects":2,"quality":"full","bests":{},
	"medals":{},"tour_cursor":0,"reverse":false,
	"wheel":0,"exhaust":0,"costume":0,"stars":0,"trophies":{},"ghosts":{},"daily":"","players":0,"arena":0,
	"p2":{"driver":1,"kart":1,"paint":1,"wheel":0,"exhaust":0,"costume":0}}
var race
var world
var garage
var hud
var backing
var sound := Sound.new()
var quality := "full"
var mode := "garage"
var cursor := 6
var round_id := 0
var points := [0,0,0,0,0,0]
var scores := []
var record := false
var record_driver := 0
var pad := false
var clock := 0.0
var closing := false
var autosave := 0.0
var testing := false
var pending_use := false
var pending_rear := false
var pressed_buttons := {}
var mounted := false
var quit_prompt := false

func prompt(action: String, player := -1, alt := false) -> String:
	var controller := pad
	if player>=0 and players()==2:
		controller = duo.device(player)>=0
	return Controls.prompt(action,controller,profile.buttons,handheld,maxi(0,player),alt)

func change_labels():
	profile.buttons = "Xbox" if profile.buttons=="RG477V" else "RG477V"
	save()

func controller_change(_device: int, connected: bool):
	pad = connected or handheld or not Input.get_connected_joypads().is_empty()
	if not connected:
		pressed_buttons.clear()
		Controls.release_driving()
		pause()

func _ready():
	get_tree().set_auto_accept_quit(false)
	Controls.configure(android)
	Input.joy_connection_changed.connect(controller_change)
	profile.buttons = "RG477V" if handheld else "Xbox"
	testing = "--test" in OS.get_cmdline_user_args()
	var saved := {}
	if not testing and FileAccess.file_exists(SAVE):
		var file := FileAccess.open(SAVE,FileAccess.READ)
		if file:
			var data = file.get_var()
			if data is Dictionary and data.has("profile"):
				saved = data
				profile.merge(saved.profile,true)
	quality = profile.quality
	if OS.get_environment("SW_PLAYTEST")=="1":
		quality = "debug"
	for arg in OS.get_cmdline_user_args():
		if arg.begins_with("--quality="):
			quality = "full" if arg.get_slice("=",1) in ["full","ultra"] else "debug"
	set_quality(quality)
	if profile.buttons not in Controls.FACES:
		profile.buttons = "RG477V" if handheld else "Xbox"
	pad = handheld or not Input.get_connected_joypads().is_empty()
	add_child(sound)
	var layer := CanvasLayer.new()
	layer.layer = -2
	add_child(layer)
	backing = Node2D.new()
	layer.add_child(backing)
	hud = HUD.new()
	hud.game = self
	var overlay := CanvasLayer.new()
	overlay.layer = 3
	add_child(overlay)
	overlay.add_child(hud)
	get_viewport().size_changed.connect(backing.queue_redraw)
	backing.draw.connect(hud.background.bind(backing))
	rival = saved.get("rival",-1)
	if saved.has("next_round"):
		points = saved.points
		round_id = saved.next_round
		start_race()
		pause()
	elif saved.has("race"):
		points = saved.points
		round_id = saved.round_id
		event_id = saved.get("event_id",-1)
		start_race(saved.race)
		pause()
	else:
		go_garage()
	mounted = true

func set_quality(level):
	quality = level
	get_viewport().msaa_3d = Viewport.MSAA_4X if quality=="full" else Viewport.MSAA_DISABLED
	if world:
		world.quality_level(level)

func save():
	if not mounted or testing:
		return
	var data := {"profile":profile,"rival":rival}
	if mode in ["race","pause"]:
		data.merge({"event_id":event_id,"race":race.snapshot(),"round_id":round_id,"points":points})
	elif mode=="result" and cup() and round_id<rounds()-1:
		data.merge({"next_round":round_id+1,"points":points})
	var file := FileAccess.open(SAVE+".tmp",FileAccess.WRITE)
	if not file:
		push_error("Cannot write save")
		return
	file.store_var(data)
	file.flush()
	var status := file.get_error()
	file.close()
	if status!=OK or DirAccess.rename_absolute(ProjectSettings.globalize_path(SAVE+".tmp"),ProjectSettings.globalize_path(SAVE))!=OK:
		push_error("Cannot replace save")

func open_tour(advance := false):
	if advance:
		profile.tour_cursor = Tour.next(profile.medals,event_id)
	if garage:
		garage.free()
		garage = null
	if world:
		world.free()
		world = null
	event_id = -1
	round_id = 0
	points.fill(0)
	rival = -1
	race = null
	hud.race = null
	winner = null
	backing.visible = true
	backing.queue_redraw()
	mode = "tour"
	sound.theme(0)
	save()

func leave_race():
	if event_id>=0:
		open_tour()
	else:
		go_garage()

func go_garage():
	event_id = -1
	if garage:
		garage.free()
	if world:
		world.free()
		world = null
	mode = "garage"
	sound.theme(0)
	round_id = 0
	page = 0
	rival = -1
	day = League.daily(Time.get_date_string_from_system(true))
	winner = null
	points.fill(0)
	race = null
	hud.race = null
	cursor = 6
	backing.visible = true
	backing.queue_redraw()
	garage = Garage.new()
	add_child(garage)
	garage.build(selected(),quality)
	save()

func cup() -> bool:
	return event_id<0 and profile.mode in Race.CUPS

func rounds() -> int:
	return Race.CUPS[profile.mode].size() if cup() else 1

func players() -> int:
	return 1 if event_id>=0 or profile.mode in [Race.DAILY,Race.TRIAL] else 1+profile.players

func selected():
	if page==2:
		return profile.p2
	if profile.mode==Race.DAILY:
		var setup = profile.duplicate()
		setup.merge(day,true)
		return setup
	return profile

func field(i):
	if page==0 and i==4 and profile.mode==Race.BATTLE:
		return "arena"
	return League.ROWS[page][i]

func reversible() -> bool:
	return profile.mode in [Race.SINGLE,Race.CUT,Race.TRIAL]

func choices(key) -> int:
	return League.count(key,profile.stars,Tour.paints(profile.medals) if key=="paint" else 0)

func locked(i) -> bool:
	if i==6:
		return false
	var key = field(i)
	if profile.mode==Race.DAILY and page!=2:
		return key in ["driver","kart","track","level","players"]
	if profile.mode==Race.TRIAL:
		return key in ["level","players"]
	if key=="track" and cup():
		return true
	return choices(key)==1

func value(i) -> String:
	var key = field(i)
	if key=="track" and cup():
		return "%d courses"%rounds()
	if key=="level" and profile.mode==Race.TRIAL:
		return "Solo"
	if key=="players":
		return League.CHOICES.players[players()-1]
	return League.CHOICES[key][selected()[key]]

func start_race(data := {}):
	if garage:
		garage.free()
		garage = null
	if world:
		world.free()
	backing.visible = false
	mode = "race"
	var course: int = profile.track
	var gear = League.loadout(profile)
	var rng_seed: int = 942 if testing else randi()
	var date := ""
	var mission := Tour.event(event_id) if event_id>=0 else {}
	match -1 if event_id>=0 else profile.mode:
		-1:
			course = mission.track
			rng_seed = 4340+event_id*71
		Race.CUP,Race.SKY,Race.WILD:
			course = Race.CUPS[profile.mode][round_id]
		Race.BATTLE:
			course = Race.Course.COUNT+profile.arena
		Race.DAILY:
			# Suspended v2 daily runs used a seven-course seed range.
			var count := 7 if data.has("day") and not data.has("course") else Race.Course.COUNT
			var daily := League.daily(data.get("day",Time.get_date_string_from_system(true)),count)
			if data.has("course"):
				daily.track = data.course
				daily.driver = data.cars[0].driver
				daily.kart = data.cars[0].kart
			date = daily.day
			gear.driver = daily.driver
			gear.kart = daily.kart
			rng_seed = daily.seed
			course = daily.track
	var opts := {"mode":profile.mode,"humans":players(),"gear":gear,"p2":profile.p2,"rival":rival,"day":date}
	opts.reverse = reversible() and profile.reverse
	opts.merge(mission,true)
	var level: int = mission.get("level",1 if date else profile.level)
	race = Race.new(gear.driver,gear.kart,gear.paint,course,level,opts.mode==Race.TRIAL,rng_seed,opts)
	if race.trial and profile.ghosts.has(best_key()):
		var ghost = profile.ghosts[best_key()]
		race.ghost = ghost.samples
		race.ghost_routes = ghost.get("routes",PackedByteArray())
		race.rules.ghost_gear = ghost.gear
	if not data.is_empty():
		race.restore(data)
	winner = null
	duo = Duo.new(handheld,android)
	pending_skill = false
	pending_taunt = false
	world = World.new()
	add_child(world)
	world.build(race,quality)
	sound.theme([4,9][course-Race.Course.COUNT] if race.arena else course)
	hud.race = race
	world.update(race)
	pending_use = false
	pending_rear = false
	autosave = 0.0
	save()

func best_key() -> String:
	var key := str(race.track.id)+("-trial" if race.trial else "-race")
	if race.rules.get("reverse",false):
		key += "-reverse"
	# Tour time trials have identical rules to garage trials.
	if event_id>=0 and not race.trial:
		key += "-event%d"%event_id
	return key

func finish():
	world.update(race)
	mode = "result"
	cursor = 0
	record_driver = 0
	if race.humans==2 and race.cars[1].finish and race.cars[1].finish<race.cars[0].finish:
		record_driver = 1
	var best: float = race.cars[record_driver].finish
	record = best>0 and best<profile.bests.get(best_key(),INF)
	if record:
		profile.bests[best_key()] = best
	if race.trial and race.cars[0].finish<profile.ghosts.get(best_key(),{}).get("time",INF) and race.sample_tick<=216000 and not race.replay.is_empty():
		profile.ghosts[best_key()] = {"samples":race.replay,"routes":race.replay_routes,"gear":race.rules.gear,"time":race.cars[0].finish}
	scores = race.order.duplicate()
	if cup():
		for j in race.order.size():
			points[race.order[j]] += Race.PRIZES[j]
		scores.sort_custom(func(a,b): return points[a]>points[b] if points[a]!=points[b] else race.in_front(a,b))
		rival = race.cars[0].last_hit
		if rival<race.humans:
			for i in scores:
				if i>=race.humans:
					rival = i
					break
	var place := scores.find(0)+1
	if race.humans==2:
		place = mini(place,scores.find(1)+1)
	if race.arena:
		place = mini(race.place(0),race.place(1)) if race.humans==2 else race.place(0)
	reward = League.award(profile,race,place,cup() and round_id==rounds()-1,record)
	celebration = ""
	var hero: int = scores[0]
	if event_id>=0:
		gift = ""
		medal = Tour.grade(race)
		var paints := Tour.paints(profile.medals)
		if medal>profile.medals.get(event_id,0):
			profile.medals[event_id] = medal
			var now := Tour.paints(profile.medals)
			if now>paints:
				gift = " + ".join(Race.COLORS.slice(6+paints,6+now))+" paint unlocked!"
				if now==8:
					celebration = "ALL 60 GOLD!"
				elif now==7:
					celebration = "ALL 60 CLEARED!"
				elif now==6:
					celebration = "TOUR CHAMPION!" if medal==3 else "TOUR COMPLETE!"
				else:
					celebration = "CHAPTER CLEAR!"
		if medal:
			hero = 0
	winner = world.celebrate(race.cars[hero])
	save()

func pause():
	if mode=="race":
		mode = "pause"
		cursor = 0
		pending_use = false
		pending_rear = false
		pending_skill = false
		pending_taunt = false
		duo = Duo.new(handheld,android)
		save()

func back():
	if controls_open:
		controls_open = false
		return
	match mode:
		"garage":
			quit_prompt = not quit_prompt
		"race":
			pause()
		"pause":
			mode = "race"
		"tour":
			go_garage()
		"result":
			if celebration:
				celebration = ""
			else:
				leave_race()

func _notification(what):
	if not mounted:
		return
	match what:
		NOTIFICATION_APPLICATION_PAUSED,NOTIFICATION_APPLICATION_FOCUS_OUT:
			pressed_buttons.clear()
			Controls.release_driving()
			if mode=="race":
				pause()
			else:
				save()
		NOTIFICATION_WM_GO_BACK_REQUEST:
			back()
			save()
		NOTIFICATION_WM_CLOSE_REQUEST:
			close_game()

func close_game():
	if closing:
		return
	closing = true
	set_process(false)
	set_physics_process(false)
	save()
	sound.stop_all()
	await get_tree().create_timer(0.12).timeout
	get_tree().quit()

func _input(event):
	pad = Controls.uses_pad(event,pad)
	if event is InputEventJoypadButton:
		# Some pads send repeated down events while a button is held.
		var button := Vector2i(event.device,event.button_index)
		if not event.pressed:
			pressed_buttons.erase(button)
			return
		if pressed_buttons.has(button):
			return
		pressed_buttons[button] = true
	elif not event is InputEventKey or not event.pressed or event.echo:
		return
	if mode!="race":
		return
	if race.humans==2:
		duo.press(event)
	else:
		if event.is_action_pressed("item"):
			pending_use = true
			# A quick combination may be released before the physics step.
			pending_rear = Input.is_action_pressed("stop")
		pending_skill = pending_skill or event.is_action_pressed("skill")
		pending_taunt = pending_taunt or event.is_action_pressed("taunt")

func tapped(action):
	return Input.is_action_just_pressed(action)

func menu_input():
	var y := int(tapped("down"))-int(tapped("up"))
	var x := int(tapped("right"))-int(tapped("left"))
	var ok: bool = tapped("ok")
	var start: bool = tapped("start")
	if x or y or ok or start or tapped("cancel"):
		sound.cue("menu")
	if controls_open:
		if tapped("labels"):
			change_labels()
		elif ok or start or tapped("cancel") or tapped("help"):
			controls_open = false
		return
	if tapped("help") and not quit_prompt and (mode=="garage" or (mode=="pause" and not pad)):
		controls_open = true
		return
	if tapped("cancel"):
		back()
		return
	match mode:
		"garage":
			if quit_prompt:
				if ok or start:
					close_game()
				return
			if tapped("tour"):
				sound.cue("menu")
				open_tour()
				return
			if tapped("reverse_track") and page==0 and reversible():
				profile.reverse = not profile.reverse
				sound.cue("menu")
				save()
				return
			if tapped("page") or tapped("players"):
				if tapped("players") and profile.mode not in [Race.DAILY,Race.TRIAL]:
					profile.players = 1-profile.players
				else:
					page = (page+1)%3
				cursor = 6
				garage.select(selected())
				sound.cue("menu")
				save()
				return
			if y:
				cursor = posmod(cursor+y,7)
				while locked(cursor):
					cursor = posmod(cursor+y,7)
			if cursor==6 and tapped("labels"):
				change_labels()
			elif start or (ok and cursor==6):
				start_race()
			elif cursor<6 and not locked(cursor) and (x or ok):
				var key = field(cursor)
				var p = profile.p2 if page==2 else profile
				p[key] = posmod(p[key]+(x if x else 1),choices(key))
				garage.select(selected())
				save()
		"tour":
			var id: int = profile.tour_cursor
			if x:
				id = posmod(id/Tour.SIZE+x,Tour.CHAPTERS.size())*Tour.SIZE
			if y:
				id = (id/Tour.SIZE)*Tour.SIZE+posmod(id%Tour.SIZE+y,Tour.SIZE)
			profile.tour_cursor = id
			if (ok or start) and Tour.unlocked(profile.medals,id):
				event_id = id
				start_race()
		"pause":
			cursor = posmod(cursor+y,PAUSE_ITEMS.size())
			if start:
				mode = "race"
			elif ok or x:
				match cursor:
					0:
						if ok:
							mode = "race"
					1:
						if ok:
							start_race()
					2:
						profile.music = not profile.music
						save()
					3:
						profile.effects = posmod(profile.effects+(-1 if x<0 else 1),3)
						save()
					4:
						set_quality("debug" if quality=="full" else "full")
						profile.quality = quality
						save()
					5:
						if ok:
							controls_open = true
					6:
						if ok:
							leave_race()
		"result":
			if celebration:
				if ok or start:
					celebration = ""
				return
			cursor = posmod(cursor+y,2)
			if ok or start:
				if event_id>=0:
					if cursor==0 and medal:
						open_tour(true)
					elif cursor==1 and not medal:
						open_tour()
					else:
						start_race()
				elif cursor==1:
					go_garage()
				else:
					if cup():
						round_id = (round_id+1)%rounds()
						if round_id==0:
							points.fill(0)
							rival = -1
					start_race()

func _physics_process(dt):
	if mode!="race":
		menu_input()
		return
	if tapped("start") or tapped("suspend"):
		pause()
		return
	if race.humans==2:
		var cmd = duo.read(0)
		race.tick(dt,cmd[0],cmd[1],cmd[2],cmd[3],cmd[4],cmd[5],cmd[6],duo.read(1))
	else:
		var axis := Input.get_action_raw_strength("right")-Input.get_action_raw_strength("left")
		race.tick(dt,Controls.steer(axis),Input.is_action_pressed("go"),pending_rear or Input.is_action_pressed("stop"),Input.is_action_pressed("slide"),pending_use,pending_skill,pending_taunt)
	pending_skill = false
	pending_taunt = false
	pending_use = false
	pending_rear = false
	for event in race.events:
		sound.cue(event)
	race.events.clear()
	autosave += dt
	if race.done:
		finish()
	elif autosave>8:
		autosave = 0
		save()

func _process(dt):
	clock += dt
	if garage:
		garage.pose(dt)
	elif world and mode=="race":
		world.update(race)
	elif world and mode=="result":
		world.dance(clock)
	sound.mix(mode=="race",race,profile.music,mode=="pause",profile.effects*0.5,dt)
	hud.queue_redraw()
