extends "res://scripts/game.gd"
const Journal = preload("res://scripts/deluxe/journal.gd")
const Score = preload("res://scripts/deluxe/audio.gd")
const Front = preload("res://scripts/deluxe/front.gd")
const Flight = preload("res://scripts/deluxe/flight.gd")
const MODES = ["Story", "Arcade", "Time Attack", "Practice", "Hard", "Challenge", "Boss Rush"]
const CREW = ["Pip", "Gale", "Dot"]
const ACTIONS = ["left", "right", "up", "down", "jump", "trick", "pause"]
const RUSH = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 35, 40]
const OPTION_KEYS = ["music", "sfx", "rumble", "shake", "quiet", "contrast", "big", "assist", "scenery", "stats"]
const OP = [
	"Music",
	"Effects",
	"Controller vibration",
	"Camera shake",
	"Reduced flashes",
	"High contrast",
	"Large HUD",
	"Assist",
	"Scenery",
	"Frame stats",
	"Remap controls",
	"Back"
]
var book := Journal.new()
var score := Score.new()
var ui := Front.new()
var flight := Flight.new()
var page := "boot"
var cursor := 0
var col := 0
var world_id := 1
var mode := "Story"
var previous := "home"
var choose_new := false
var slots: Array = []
var entry := 0.0
var pending_slot := 1
var running := false
var started := false
var saved_icon := 0.0
var idle := 0.0
var target := -1
var record := false
var eligible := true
var trace := PackedVector3Array()
var ticks := 0
var bind_index := -1
var silence := 0.0
var listen := 0
var rush_idx := 0
var total_time := 0.0
const HOLD_SECONDS := 0.8
var hold_time := 0.0
var hold_ready := false
var waiting_neutral := false
var demo_tick := 0
var held_dir := Vector2.ZERO
var repeat_in := 0.0
var shown := 0
var return_scene := false
var star_return := false
var frozen := false
var boss_reveal := 0.0
var frame_times: Array[float] = []
var stamp_usec := 0
var scenery_override := ""
var window_ms := 0.0
var window_frames := 0
var slow_frames := 0


func scenery_mode() -> String:
	return scenery_override if scenery_override else book.settings.scenery


func reset_window():
	stamp_usec = 0
	window_ms = 0
	window_frames = 0
	slow_frames = 0


func sample_scenery(ms: float):
	# A single compilation or save hitch should not decide the whole act.
	# Hold the reduced tier until the next course to avoid visible cycling
	# when a capped 60 Hz display cannot show how much headroom remains.
	window_ms += minf(ms, 50.0)
	window_frames += 1
	slow_frames += int(ms > 20.0)
	if window_ms < 450 or window_frames < 4:
		return
	if window_ms / window_frames > 18.5 or slow_frames * 4 >= window_frames:
		view.light_scenery = true
	reset_window()


func _process(_delta: float):
	if page != "play" or frozen:
		return
	var adapt := not view.light_scenery and scenery_mode() == "Auto"
	if not adapt and not book.settings.stats:
		return
	var now := Time.get_ticks_usec()
	if stamp_usec:
		var ms := float(now - stamp_usec) / 1000.0
		if adapt:
			sample_scenery(ms)
		if book.settings.stats:
			frame_times.append(ms)
			if frame_times.size() > 600:
				frame_times.pop_front()
	stamp_usec = now


func stats_label() -> String:
	if frame_times.is_empty():
		return "Frame stats    •    Run an act to sample"
	var sorted := frame_times.duplicate()
	sorted.sort()
	var elapsed := 0.0
	for ms in sorted:
		elapsed += ms
	return (
		"%s    /    %.1f FPS    /    %d frames    /    median %.1f ms    /    p99 %.1f ms    /    peak %.1f ms"
		% [
			"Light" if view.light_scenery else "Full",
			1000.0 * sorted.size() / maxf(elapsed, 0.001),
			sorted.size(), sorted[sorted.size() / 2], sorted[int(sorted.size() * 0.99)], sorted.back()
		]
	)


var tab := 0
var testing := false
var _old_profile := "user://jetbound-routes.save"


func _ready():
	managed = true
	for arg in OS.get_cmdline_user_args():
		match arg:
			"--quality=debug", "--quality=fast", "--quality=light":
				scenery_override = "Light"
			"--quality=full", "--quality=ultra":
				scenery_override = "Full"
			"--quality=auto":
				scenery_override = "Auto"
	flight.strike = play_cue
	var muted := headless_test
	headless_test = true
	super._ready()
	headless_test = muted or DisplayServer.get_name() == "headless"
	music.stop()
	bind("trick", [KEY_C, KEY_SHIFT], [JOY_BUTTON_Y, JOY_BUTTON_RIGHT_SHOULDER])
	bind("return_menu", [KEY_BACKSPACE, KEY_Q], [JOY_BUTTON_BACK, JOY_BUTTON_LEFT_SHOULDER])
	book.load_settings()
	if not testing:
		book.migrate(_old_profile)
	restore_controls()
	add_child(score)
	score.prepare(book.settings, players, not headless_test)
	score.play("title")
	hud.shell = true
	hud.large = book.settings.big
	ui.g = self
	add_child(ui)
	ui.z_index = 10
	ui.clock = 0
	started = true
	if opening:
		opening.z_index = 20
		opening.night = book.data.theme == 1
	else:
		open_page("home")
	var uncapped_linux := (
		OS.get_name() == "Linux" and DisplayServer.window_get_vsync_mode() == DisplayServer.VSYNC_DISABLED
	)
	if not headless_test and not testing and (OS.has_feature("android") or uncapped_linux):
		Engine.max_fps = 60


func update_music():
	if started:
		score.pause_mix(frozen or page in ["pause", "flight_pause"])


func play_cue(key: String):
	if not started or headless_test:
		return
	if key == "rev":
		players.rev.pitch_scale = 0.86 + race.revs * 0.14
	if players.has(key) and book.settings.sfx > 0:
		players[key].play()
	if book.settings.rumble and key in ["hit", "rush", "flag", "gem", "crack"]:
		for id in Input.get_connected_joypads():
			Input.start_joy_vibration(id, 0.24, 0.48 if key == "hit" else 0.12, 0.092)


func restore_controls():
	bind("left", [KEY_LEFT, KEY_A], [JOY_BUTTON_DPAD_LEFT], JOY_AXIS_LEFT_X, -1)
	bind("right", [KEY_RIGHT, KEY_D], [JOY_BUTTON_DPAD_RIGHT], JOY_AXIS_LEFT_X, 1)
	bind("up", [KEY_UP, KEY_W], [JOY_BUTTON_DPAD_UP], JOY_AXIS_LEFT_Y, -1)
	bind("down", [KEY_DOWN, KEY_S, KEY_X], [JOY_BUTTON_DPAD_DOWN, JOY_BUTTON_X], JOY_AXIS_LEFT_Y, 1)
	bind("jump", [KEY_SPACE, KEY_Z], [JOY_BUTTON_A, JOY_BUTTON_B])
	bind("pause", [KEY_ESCAPE, KEY_ENTER, KEY_P], [JOY_BUTTON_START])
	bind("trick", [KEY_C, KEY_SHIFT], [JOY_BUTTON_Y, JOY_BUTTON_RIGHT_SHOULDER])
	for action in book.settings.binds:
		var data: Dictionary = book.settings.binds[action]
		for old in InputMap.action_get_events(action):
			if (old is InputEventKey and data.has("key")) or (old is InputEventJoypadButton and data.has("pad")):
				InputMap.action_erase_event(action, old)
		if data.has("key"):
			var e := InputEventKey.new()
			e.physical_keycode = data.key
			InputMap.action_add_event(action, e)
		if data.has("pad"):
			var e := InputEventJoypadButton.new()
			e.button_index = data.pad
			InputMap.action_add_event(action, e)


func binding(action: String, pad: bool) -> String:
	for e in InputMap.action_get_events(action):
		if pad and e is InputEventJoypadButton:
			var names := [
				"South",
				"East",
				"West",
				"North",
				"Select",
				"Guide",
				"Start",
				"L3",
				"R3",
				"L1",
				"R1",
				"D-pad up",
				"D-pad down",
				"D-pad left",
				"D-pad right"
			]
			return names[e.button_index] if e.button_index < names.size() else "Button " + str(e.button_index)
		if not pad and e is InputEventKey:
			return OS.get_keycode_string(e.physical_keycode)
	return "—"


func _input(event):
	super._input(event)
	if not started or not event.is_pressed() or event.is_echo():
		return
	if page != "controls" or bind_index < 0:
		return
	var pad := event is InputEventJoypadButton
	if not (pad or event is InputEventKey):
		return
	var code: int = event.button_index if pad else event.physical_keycode
	if (
		(pad and code in [JOY_BUTTON_BACK, JOY_BUTTON_LEFT_SHOULDER])
		or (not pad and code in [KEY_BACKSPACE, KEY_Q])
	):
		bind_index = -1
		silence = 0.2
		return
	var kind := "pad" if pad else "key"
	var act: String = ACTIONS[bind_index]
	var prior := 0
	for e in InputMap.action_get_events(act):
		if pad and e is InputEventJoypadButton:
			prior = e.button_index
			break
		if not pad and e is InputEventKey:
			prior = e.physical_keycode
			break
	for a in ACTIONS:
		if a == act:
			continue
		for e in InputMap.action_get_events(a):
			if (
				(pad and e is InputEventJoypadButton and e.button_index == code)
				or (not pad and e is InputEventKey and e.physical_keycode == code)
			):
				if not book.settings.binds.has(a):
					book.settings.binds[a] = {}
				book.settings.binds[a][kind] = prior
	if not book.settings.binds.has(act):
		book.settings.binds[act] = {}
	book.settings.binds[act][kind] = code
	bind_index = -1
	restore_controls()
	silence = 0.22
	book.prefs()
	play_cue("accept")


func open_page(dest: String, index := 0):
	reset_window()
	bind_index = -1
	hold_time = 0.0
	hold_ready = false
	waiting_neutral = menu_direction() != Vector2.ZERO
	page = dest
	cursor = index
	entry = 0
	idle = 0
	repeat_in = 0.27
	held_dir = Vector2.ZERO
	silence = 0.0 if dest in ["play", "demo"] else 0.105
	hud.paused = page == "pause"
	hud.visible = page in ["play", "pause", "results", "demo", "card"]
	view.visible = hud.visible or page == "resume"
	if (
		dest
		in [
			"home",
			"mode",
			"slots",
			"replace",
			"extras",
			"collection",
			"dress",
			"guide",
			"art",
			"episodes",
			"settings",
			"controls"
		]
	):
		score.wind(-1)
		score.play("title" if dest == "home" else "chart")
	if dest == "map":
		score.wind(-1)
		score.play("chart")
	if dest == "credits":
		score.wind(-1)
		score.play("credits")
	if dest == "slots":
		slots.clear()
		for i in range(1, 4):
			slots.append(book.read_slot(i))
	if dest == "music":
		cursor = listen
		score.play(Score.TRACKS[listen])
	if dest == "play":
		score.follow(race)
		queue_scene()
	if dest == "results":
		score.wind(-1)
		if mode != "Challenge" or book.passed(race):
			score.play("victory")
		else:
			score.play("chart")
	if dest == "flight":
		score.play("race")
	update_music()
	ui.queue_redraw()


func items() -> Array:
	match page:
		"home":
			return [
				"Continue" if book.data.run else "Start journey",
				"New game",
				"World map",
				"Play modes",
				"Collection",
				"Extras",
				"Options",
				"Save and quit"
			]
		"mode":
			return ["Arcade", "Time Attack", "Practice", "Hard", "Challenge", "Boss Rush", "Star gates", "Back"]
		"extras":
			return [
				"Courier gear", "Music player", "Story theater", "Art gallery", "How to play", "Credits", "Back"
			]
		"pause":
			return [
				"Resume",
				"Retry checkpoint",
				"Restart act",
				"Practice flag" if mode == "Practice" else "World map",
				"Options",
				"Main menu",
				"Save and quit"
			]
		"flight_pause":
			return ["Resume", "Retry", "Exit flight"]
		"results":
			if mode == "Challenge":
				return ["Retry", "Atlas", "Modes", "Home"]
			return ["Next", "Retry", "Map", "Home"]
		"settings":
			var a := OP.duplicate()
			for i in OPTION_KEYS.size():
				var value = book.settings[OPTION_KEYS[i]]
				if OPTION_KEYS[i] == "scenery":
					a[i] += "     " + scenery_mode()
				else:
					a[i] += "     " + (str(value) if i < 2 else ("On" if value else "Off"))
			return a
		"dress":
			return [
				"Courier     " + CREW[book.data.hero],
				"Jacket     " + ["Cloud", "Cherry", "Mint", "Gold"][book.data.paint],
				"Skates     " + ["Rocket", "Ruby", "Ice", "Solar"][book.data.skates],
				"Trail     " + ["Surf", "Berry", "Lime", "Sun"][book.data.trail],
				"Title     " + ["Dawn", "Night"][book.data.theme],
				"Back"
			]
		"controls":
			var a := []
			for action in ACTIONS:
				a.append(action.capitalize() + "     " + binding(action, false) + "   /   " + binding(action, true))
			return a + ["Reset to defaults", "Back"]
		"slots":
			return ["1", "2", "3"]
		"replace":
			return ["Keep file", "Replace file"]
		"switch_act":
			return ["Back to atlas", "Start new act"]
		"restart":
			return ["Back to pause", "Restart run"]
		"collection", "episodes", "gates", "art":
			return range(12 if page in ["collection", "art"] else 10)
		"music":
			return Score.NAMES
		"guide":
			return range(4)
	return []


func map_to(id: int):
	world_id = Journey.level(id)
	col = Journey.ordinal(id) - 1
	open_page("map")


func selected() -> int:
	return Journey.at(world_id, col)


func allowed(id: int) -> bool:
	if mode == "Story":
		return book.open_act(id)
	if id > 30:
		return book.open_act(id)
	return true


func suspended() -> bool:
	return mode == "Story" and book.data.run.get("started", false) and not book.data.run.get("finished", false)


func load_story():
	mode = "Story"
	if book.data.run:
		var next = Race.restore(book.data.run)
		if next:
			install(next)
			running = true
			boss_reveal = 0
			trace.clear()
			eligible = false
			if not race.run:
				race.run = Race.Skills.start()
				race.run["classic"] = true
				preload("res://scripts/deluxe/routes.gd").decorate(race.course, race.act)
				view.set_course()
			appearance(false)
			if race.finished:
				open_page("results")
			elif race.started:
				open_page("pause")
			else:
				open_page("card")
			return
	launch(1)


func appearance(fresh: bool):
	var a: Dictionary = race.run
	if a.assist:
		a.assisted = true
	if fresh:
		a.hero = book.data.hero
		a.hard = mode == "Hard"
		if mode == "Story":
			a.shards = book.data.fragments.get(race.act, 0)
		if mode == "Time Attack":
			var best := book.fetch(book.ghost_path(race, mode))
			if best.get("path") is PackedVector3Array:
				race.echo = best.path
	race.gates_enabled = mode == "Story"
	race.wait_for_start = true
	a.paint = book.data.paint
	a.trail = book.data.trail
	a["skates"] = book.data.skates
	a["shake"] = book.settings.shake
	a.quiet = book.settings.quiet
	if scenery_mode() != "Auto":
		view.light_scenery = scenery_mode() == "Light"
	a.contrast = book.settings.contrast
	a.assist = book.settings.assist and mode in ["Story", "Practice", "Arcade"]
	if a.assist:
		a.assisted = true
		eligible = false


func launch(id: int, first := true):
	var next := Race.new(id, true)
	install(next)
	eligible = true
	running = true
	boss_reveal = 0
	ticks = 0
	trace.clear()
	record = false
	appearance(true)
	if mode == "Boss Rush":
		race.last_check = race.course.checks.back()
		race.respawn()
		race.restarts = 0
	if mode == "Practice":
		target = -1
	frame_times.clear()
	stamp_usec = 0
	if mode == "Story":
		book.data.active = id
		save()
	if first and mode == "Story" and id <= 20 and id > 2 and id % 2 == 1:
		film(false)
	else:
		open_page("card")


func film(ending: bool):
	page = "film"
	score.wind(-1)
	score.play("chart" if not ending else "crown")
	show_story(ending)
	ui.queue_redraw()


func save():
	if not started:
		return
	if running and mode == "Story" and race.run:
		if race.run.safe:
			book.data.towns[race.act] = true
		book.data.run = race.snapshot()
		book.data.active = race.act
	since_save = 0
	if book.commit():
		saved_icon = 1.2
	else:
		saved_icon = 5.0


func home():
	if running:
		save()
	running = false
	mode = "Story"
	open_page("home")


func use_slot(n: int, erase := false):
	book.load_slot(n)
	if erase:
		book.data = Journal.blank()
		book.data["id"] = Time.get_ticks_usec()
		book.commit()
	book.prefs()
	if choose_new:
		load_story()
	else:
		open_page("home")


func start_flight(n: int, from_story: bool):
	star_return = from_story
	shown = n
	flight.reset(n)
	score.wind(-1)
	open_page("flight")


func leave_flight():
	if star_return:
		star_return = false
		open_page("play")
	else:
		open_page("gates", shown - 1)


func next_result():
	var id := race.act
	if mode == "Boss Rush":
		if rush_idx == RUSH.size() - 1:
			if book.data.get("rush", INF) > total_time:
				book.data["rush"] = total_time
			save()
			home()
		else:
			rush_idx += 1
			launch(RUSH[rush_idx], false)
	elif mode == "Story" and id == 20:
		running = false
		open_page("credits")
	elif mode == "Story" and id in [35, 40]:
		map_to(id)
		running = false
	elif mode in ["Challenge", "Time Attack", "Practice"]:
		map_to(id)
		running = false
	else:
		var idx := Journey.number(id)
		var next_id: int = Journey.ORDER[idx % 30] if id <= 30 else mini(id + 1, 40)
		if id in [35, 40] or id == 20:
			running = false
			map_to(id)
		elif allowed(next_id):
			launch(next_id)
		else:
			running = false
			map_to(id)


func do_back():
	match page:
		"home":
			open_page("slots", book.slot - 1)
			choose_new = false
		"flight":
			open_page("flight_pause")
		"flight_pause":
			open_page("flight")
		"flight_done":
			leave_flight()
		"settings":
			book.prefs()
			if running:
				appearance(false)
			open_page(previous)
		"pause":
			open_page("play")
		"play", "card":
			save()
			open_page("pause")
		"demo":
			running = false
			mode = "Story"
			open_page("home")
		"film":
			end_film(0, true)
		"controls":
			open_page("settings", 10)
		"music", "art", "dress", "episodes", "guide":
			open_page("extras")
		"replace":
			open_page("slots", pending_slot - 1)
		"switch_act":
			open_page("map")
		"restart":
			open_page("pause")
		"credits", "collection", "slots", "mode", "map", "extras", "gates":
			home()
		"results":
			home()
	play_cue("cancel")


func change_option(dir: int):
	var key: String = OPTION_KEYS[cursor]
	var opt := book.settings
	if cursor < 2:
		opt[key] = clampi(opt[key] + dir, 0, 10)
	elif key == "scenery":
		var index := Journal.SCENERY.find(scenery_mode())
		scenery_override = ""
		opt.scenery = Journal.SCENERY[posmod(index + dir, Journal.SCENERY.size())]
		view.light_scenery = opt.scenery == "Light"
		frame_times.clear()
	else:
		opt[key] = not opt[key]
	score.balance(players)
	if running:
		appearance(false)
	hud.large = opt.big
	book.prefs()


func choose_gear(dir: int):
	if cursor == 5:
		open_page("extras")
		return
	var k: String = ["hero", "paint", "skates", "trail", "theme"][cursor]
	var count: int = [
		book.unlocked(),
		mini(4, 1 + int(book.count_shards() / 5)),
		mini(4, 1 + int(book.data.tasks.size() / 2)),
		mini(4, 1 + book.data.stars.size()),
		2 if book.data.clears.has(20) else 1
	][cursor]
	book.data[k] = posmod(book.data[k] + dir, count)
	save()


func select():
	match page:
		"home":
			match cursor:
				0:
					if book.data.run.get("finished", false) and book.data.active == 20:
						map_to(20)
					else:
						load_story()
				1:
					choose_new = true
					open_page("slots", book.slot - 1)
				2:
					mode = "Story"
					map_to(book.data.active)
				3:
					open_page("mode")
				4:
					open_page("collection")
				5:
					open_page("extras")
				6:
					previous = "home"
					open_page("settings")
				7:
					close_game()
		"mode":
			if cursor == 7:
				home()
			elif cursor == 6:
				open_page("gates")
			elif cursor == 5:
				mode = "Boss Rush"
				total_time = 0
				rush_idx = 0
				launch(2)
			else:
				mode = MODES[cursor + 1]
				map_to(1)
		"extras":
			open_page(["dress", "music", "episodes", "art", "guide", "credits", "home"][cursor])
		"slots":
			pending_slot = cursor + 1
			if choose_new and slots[cursor]:
				open_page("replace")
			else:
				use_slot(pending_slot, choose_new)
		"replace", "switch_act", "restart":
			if cursor == 0:
				do_back()
			# A tap can only cancel. The hold is completed in navigate().
		"results":
			if mode == "Challenge":
				running = false
				match cursor:
					0: launch(race.act, false)
					1: map_to(race.act)
					2: open_page("mode", 4)
					3: home()
				return
			match cursor:
				0:
					next_result()
				1:
					if mode == "Boss Rush":
						rush_idx = 0
						total_time = 0
						launch(2, false)
					else:
						launch(race.act, false)
				2:
					running = false
					if mode == "Boss Rush":
						mode = "Arcade"
					map_to(race.act)
				3:
					home()
		"pause":
			match cursor:
				0:
					open_page("play")
				1:
					race.respawn()
					open_page("play")
					save()
				2:
					if race.started or (mode == "Boss Rush" and rush_idx > 0):
						open_page("restart")
					else:
						launch(race.act, false)
				3:
					if mode == "Practice":
						race.last_check = 0.0 if target < 0 else race.course.checks[target]
						race.respawn()
						open_page("play")
					else:
						save()
						running = false
						if mode == "Boss Rush":
							mode = "Arcade"
						map_to(race.act)
				4:
					previous = "pause"
					open_page("settings")
				5:
					home()
				6:
					close_game()
		"map":
			if not allowed(selected()):
				play_cue("cancel")
			elif suspended():
				if selected() == book.data.active:
					load_story()
				else:
					open_page("switch_act")
			else:
				launch(selected())
		"settings":
			if cursor < 10:
				change_option(1)
			elif cursor == 10:
				open_page("controls")
			else:
				do_back()
		"controls":
			if cursor == 8:
				do_back()
			elif cursor == 7:
				book.settings.binds.clear()
				restore_controls()
				book.prefs()
			else:
				bind_index = cursor
		"dress":
			choose_gear(1)
		"gates":
			if book.data.gates.has(cursor + 1):
				start_flight(cursor + 1, false)
		"episodes":
			if book.data.clears.has(cursor * 2 + 2):
				shown = cursor
				return_scene = true
				install(Race.new(cursor * 2 + 2, true))
				if cursor == 0:
					opening = Intro.new()
					add_child(opening)
					opening.cue.connect(play_cue)
					page = "theft"
					ui.hide()
				else:
					film(tab == 1)
		"flight_pause":
			if cursor == 0:
				open_page("flight")
			elif cursor == 1:
				start_flight(shown, star_return)
			else:
				leave_flight()
		"flight_done":
			if flight.won:
				leave_flight()
			else:
				start_flight(shown, star_return)
		"credits":
			home()
		"guide", "collection", "art", "music":
			browse(1)


func browse(delta: int):
	var line = items()
	if line.is_empty():
		return
	cursor = posmod(cursor + delta, line.size())
	if page == "music":
		listen = cursor
		score.play(Score.TRACKS[listen])


func menu_direction() -> Vector2:
	var d := Vector2(Input.get_axis("left", "right"), Input.get_axis("up", "down"))
	return Vector2(signf(d.x) if absf(d.x) > 0.54 else 0.0, signf(d.y) if absf(d.y) > 0.54 else 0.0)


func confirm_hold(dt: float):
	if menu_direction() != Vector2.ZERO or not Input.is_action_pressed("jump"):
		hold_time = 0.0
		return
	if not hold_ready:
		return
	hold_time += dt
	if hold_time < HOLD_SECONDS:
		return
	hold_time = 0.0
	play_cue("accept")
	match page:
		"replace":
			use_slot(pending_slot, true)
		"switch_act":
			launch(selected())
		"restart":
			if mode == "Boss Rush":
				rush_idx = 0
				total_time = 0
				launch(2, false)
			else:
				launch(race.act, false)


func navigate(dt: float, ok: bool, back: bool):
	if back:
		do_back()
		return
	var dir := Vector2.ZERO if waiting_neutral else menu_direction()
	var guarded := page in ["replace", "restart", "switch_act"]
	if guarded:
		if waiting_neutral or dir != Vector2.ZERO:
			hold_time = 0.0
			hold_ready = false
			ok = false
		elif not Input.is_action_pressed("jump"):
			hold_ready = true
	repeat_in -= dt
	if dir != held_dir:
		repeat_in = 0
	held_dir = dir
	if dir != Vector2.ZERO and repeat_in <= 0:
		play_cue("tick")
		repeat_in = 0.19
		idle = 0
		var dx := int(dir.x)
		var dy := int(dir.y)
		if page == "map":
			world_id = 1 + posmod(world_id - 1 + dx, 12)
			col = posmod(col + dy, 5 if world_id > 10 else 3)
		elif dx and page == "settings" and cursor < 10:
			change_option(dx)
		elif dx and page == "dress":
			choose_gear(dx)
		elif dx and page == "episodes":
			tab = 1 - tab
		elif dx and page == "pause" and mode == "Practice" and cursor == 3:
			target = posmod(target + 1 + dx, race.course.checks.size() + 1) - 1
		elif dx and page == "home":
			choose_new = false
			open_page("slots", book.slot - 1)
		elif dy or dx:
			browse(dy if dy else dx)
		if guarded or waiting_neutral:
			return
	if guarded and cursor == 1:
		confirm_hold(dt)
		return
	if ok:
		play_cue("accept")
		select()


func end_film(dt: float, skip: bool):
	advance_story(dt, skip)
	if story:
		return
	if return_scene:
		return_scene = false
		open_page("episodes", shown)
	else:
		open_page("results" if race.finished else "card")


func _physics_process(dt: float):
	if not started or frozen or not active:
		return
	ui.clock += dt
	entry += dt
	silence -= dt
	saved_icon = maxf(0, saved_icon - dt)
	idle += dt
	if Engine.get_physics_frames() % 2 == 0:
		ui.queue_redraw()
	var ok := Input.is_action_just_pressed("jump")
	var start := Input.is_action_just_pressed("pause")
	var back := Input.is_action_just_pressed("return_menu")
	if opening:
		if return_scene and (ok or back or start or opening.clock >= Intro.TITLE):
			opening.queue_free()
			opening = null
			return_scene = false
			ui.show()
			open_page("episodes")
			return
		opening.advance(dt, ok or start or tap)
		if opening.done:
			opening.queue_free()
			opening = null
		elif opening.exiting and page == "boot":
			open_page("home")
		tap = false
		if not opening:
			open_page("home")
		elif opening.clock > Intro.TITLE + 20 and not opening.exiting:
			opening.queue_free()
			opening = null
			attract()
		return
	if page == "film":
		end_film(dt, ok or start or back or tap)
		tap = false
		return
	if page == "demo":
		if ok or back or start or entry > 17:
			do_back()
			return
		# Recorded 120 Hz Kite Cove performance. No special physics or immunity.
		var jump := false
		var held := false
		for takeoff in [601, 1162, 1432, 1531, 1636, 1835, 2000]:
			jump = jump or demo_tick == takeoff
			held = held or (demo_tick >= takeoff and demo_tick < takeoff + 56)
		var roll := false
		for span in DEMO_ROLLS:
			if demo_tick >= span.x and demo_tick < span.y:
				roll = true
				break
		race.step(1, jump, held, roll)
		demo_tick += 1
		queue_scene()
		return
	if page == "home" and idle > 32:
		attract()
		return
	if waiting_neutral and menu_direction() == Vector2.ZERO:
		waiting_neutral = false
	if bind_index >= 0 or silence > 0:
		return
	if page == "card":
		if entry > 1.6 or ok or start:
			open_page("play")
		return
	if page == "flight":
		if start or back:
			open_page("flight_pause")
			return
		flight.advance(
			dt,
			Input.get_axis("left", "right"),
			Input.get_axis("up", "down"),
			Input.is_action_pressed("jump") if flight.kind == 1 else ok
		)
		if flight.done:
			if flight.won:
				book.data.stars[shown] = true
				save()
				play_cue("gem")
			open_page("flight_done")
		return
	if page != "play":
		if page == "credits" and entry > 37:
			home()
			return
		navigate(
			dt,
			ok or (start and page not in ["pause", "settings", "controls"]),
			back or (start and page in ["pause", "settings", "controls"])
		)
		return
	if start or back:
		do_back()
		return
	race.trick = Input.is_action_just_pressed("trick")
	race.tricks_held = Input.is_action_pressed("trick")
	var old := race.last_check
	var shards: int = race.run.shards
	var gate: bool = race.run.gate
	var fighting := race.arena
	race.step(
		Input.get_axis("left", "right"),
		ok,
		Input.is_action_pressed("jump"),
		Input.is_action_pressed("down"),
		Input.is_action_pressed("up")
	)
	if race.started:
		book.data.total += dt
		if mode == "Time Attack":
			if ticks % 6 == 0:
				trace.append(Vector3(race.pos.x, race.pos.y, race.angle))
			ticks += 1
	if race.arena and not fighting:
		boss_reveal = 1.04
	boss_reveal = maxf(0, boss_reveal - dt)
	since_save += dt
	if race.run.shards != shards and mode == "Story":
		book.data.fragments[race.act] = race.run.shards
		save()
	if race.run.gate and not gate and mode == "Story":
		var w := Journey.level(race.act)
		book.data.gates[w] = true
		save()
		start_flight(w, true)
		return
	if race.finished:
		finish()
	elif old != race.last_check or (since_save >= 10 and race.started):
		save()
	if page == "play" and Engine.get_physics_frames() % 6 == 0:
		score.follow(race)
	queue_scene()


func finish():
	var id := race.act
	record = book.record(race, mode, eligible)
	if record and mode == "Time Attack" and trace.size() > 0:
		book.write(book.ghost_path(race, mode), {"path": trace})
	if mode == "Boss Rush":
		total_time += race.elapsed
		if rush_idx == RUSH.size() - 1:
			book.data.rush31 = minf(book.data.rush31, total_time)
	save()
	if mode == "Story" and id <= 20 and id > 2 and id % 2 == 0:
		film(true)
	else:
		open_page("results", 1 if mode == "Challenge" and book.passed(race) else 0)


const DEMO_ROLLS = [
	Vector2i(110, 159), Vector2i(290, 358), Vector2i(361, 413), Vector2i(667, 713),
	Vector2i(1024, 1085), Vector2i(1272, 1333), Vector2i(1513, 1573), Vector2i(1974, 2017)
]


func attract():
	demo_tick = 0
	running = false
	install(Race.new(1, true))
	appearance(false)
	race.run.assist = false
	open_page("demo")
	score.play("tailwind")


func close_game():
	score.shutdown()
	super.close_game()


func _notification(what: int):
	if not started or not active:
		return
	match what:
		NOTIFICATION_APPLICATION_FOCUS_OUT, NOTIFICATION_APPLICATION_PAUSED:
			frozen = true
			hold_time = 0.0
			hold_ready = false
			bind_index = -1
			tap = false
			if opening:
				opening.suspended = true
			if story:
				story.suspended = true
			if page in ["play", "flight"]:
				do_back()
			score.pause_mix(true)
			if running:
				save()
		NOTIFICATION_APPLICATION_RESUMED, NOTIFICATION_APPLICATION_FOCUS_IN:
			frozen = false
			if opening:
				opening.suspended = false
			if story:
				story.suspended = false
			waiting_neutral = menu_direction() != Vector2.ZERO
			silence = 0.18
			update_music()
		NOTIFICATION_WM_GO_BACK_REQUEST:
			if opening:
				if opening.clock < Intro.TITLE:
					opening.advance(0, true)
				elif return_scene:
					opening.clock = Intro.TITLE
				else:
					close_game()
			else:
				do_back()
		NOTIFICATION_WM_CLOSE_REQUEST:
			close_game()
