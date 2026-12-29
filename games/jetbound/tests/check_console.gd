extends SceneTree
const Shell = preload("res://scripts/deluxe/console.gd")
const Pilot = preload("res://tests/deluxe.gd")
const J = Shell.Journey
const Race = Shell.Race
var issues := 0
var tests := 0
var g: Shell


func _initialize():
	run.call_deferred()


func expect(ok: bool, note: String):
	tests += 1
	if not ok:
		printerr("FAIL ", note)
		issues += 1


func scenery_checks():
	var prefs := Shell.Journal.new()
	prefs.root = g.book.root + "legacy-"
	prefs.write(prefs.root + "controls", {"simple": true})
	prefs.load_settings()
	expect(prefs.settings.scenery == "Light", "preserve the previous Light setting")
	g.mode = "Arcade"
	g.scenery_override = "Auto"
	g.launch(1, false)
	g.open_page("play")
	var view := g.view
	# Solid start, a partial water crossing and a fully submerged chunk.
	for x in [0, 8704, 18432]:
		view.banks[x] = view.build_bank(x)
	expect(view.banks[0] != null and view.banks[8704] != null and view.banks[18432] == null, "coast gaps")
	var before := g.race.snapshot().duplicate(true)
	g.sample_scenery(180)
	for i in 27:
		g.sample_scenery(1000.0 / 60)
	expect(not g.view.light_scenery, "isolated hitch keeps Full")
	g.open_page("pause")
	expect(g.window_frames == 0 and g.stamp_usec == 0, "pause resets frame timing")
	g.open_page("play")
	for i in 20:
		g.sample_scenery(25)
	expect(g.view.light_scenery and not g.view.aa, "Auto reduces work without Frame stats")
	expect(g.race.snapshot() == before, "quality change leaves run and save intact")
	g.open_page("settings", 8)
	g.change_option(1)
	expect(g.items()[8].ends_with("Light") and g.view.light_scenery, "manual Light")
	g.change_option(1)
	expect(g.items()[8].ends_with("Full") and g.view.aa, "manual Full")
	g.change_option(1)
	g.launch(2, false)
	expect(view.banks.is_empty(), "new course discards previous coast")
	expect(g.scenery_mode() == "Auto" and not g.view.light_scenery, "new act retries Full")
	for i in 28:
		g.sample_scenery(25 if i % 4 == 0 else 14)
	expect(g.view.light_scenery, "frequent dropped frames with a low average")


func pickup_checks():
	for id in [1, 2]:
		var indexed := Race.new(id, true)
		var reference := Race.new(id)
		# Deluxe crates move a few stones. Give the classic full scan the
		# very same positions and compare on both sides of each boundary.
		reference.course.stones = indexed.course.stones.duplicate()
		for x in range(512, int(indexed.course.finish), 512):
			for race in [indexed, reference]:
				race.pos = Vector2(x - 1, race.course.floor_y(x) - 29)
				race.powers[Race.Power.MAGNET] = 1.0
				race.collect_stones()
				race.powers.clear()
				race.pos.x += 2
				race.collect_stones()
			expect(
				indexed.pulled == reference.pulled and indexed.collected.keys() == reference.collected.keys(),
				"Magnet at act %d cell %d" % [id, x]
			)


func fly(n: int):
	var f := g.flight
	g.start_flight(n, true)
	var here := g.race.pos
	for i in 7600:
		var q := f.at(f.marker)
		var left := f.gap * (f.marker + 1) - f.now
		var dx := signf(q.x - f.pos.x)
		if f.kind == 4:
			dx = signf(angle_difference(f.angle, q.angle()))
		var leap := q.y < 0 and left < 0.47 and left > 0.45
		f.advance(Race.DT, dx, signf(q.y - f.pos.y), leap if f.kind == 2 else f.pos.y > q.y)
		if f.done:
			break
	print("%s %d/%d  need %d" % [f.title(), f.points, f.length, f.goal])
	expect(f.done and f.won, "flight " + str(n))
	g.silence = 0
	g._physics_process(Race.DT)
	expect(g.page == "flight_done" and g.book.data.stars.has(n), "gate award")
	g.select()
	expect(g.page == "play" and g.race.pos == here, "flight return")


func run():
	g = Shell.new()
	g.show_opening = true
	g.headless_test = true
	g.testing = true
	g.book.root = "user://test-%s-%s-" % [OS.get_process_id(), Time.get_ticks_usec()]
	root.add_child(g)
	g.set_physics_process(false)
	g.opening.advance(0, true)
	g.opening.advance(0, true)
	for i in 66:
		g._physics_process(Race.DT)
	expect(g.page == "home" and not g.opening, "intro to home")
	g.select()
	expect(g.page == "card" and g.book.ok, "start")
	for i in 203:
		g._physics_process(Race.DT)
	expect(g.page == "play" and not g.race.started, "card and clock")
	Input.action_press("right")
	for i in 163:
		g._physics_process(Race.DT)
	Input.action_release("right")
	expect(g.race.pos.x > 920 and g.race.elapsed > 1, "input")
	g._notification(Node.NOTIFICATION_APPLICATION_PAUSED)
	expect(g.page == "pause" and g.frozen, "background")
	g._notification(Node.NOTIFICATION_APPLICATION_RESUMED)
	var old := g.race.snapshot()
	g.home()
	g.book.load_slot(1)
	g.load_story()
	expect(g.page == "pause" and old == g.race.snapshot(), "story resume")
	g.home()
	g.use_slot(2)
	expect(g.book.data.run.is_empty(), "empty slot")
	g.mode = "Practice"
	g.launch(23)
	g.open_page("pause", 3)
	g.target = 4
	g.select()
	expect(g.race.pos.x == g.race.course.checks[4], "practice flag")
	g.home()
	expect(not g.book.data.run and not g.book.data.clears, "practice isolation")
	g.use_slot(1)
	expect(g.book.data.run == old, "slot isolation")
	g.book.commit()
	var file := FileAccess.open(g.book.path(1), FileAccess.WRITE)
	file.store_8(4)
	file.close()
	g.book.load_slot(1)
	expect(g.book.recovered and g.book.data.run == old, "backup")
	g.save()
	g.open_page("controls")
	g.bind_index = 4
	var key := InputEventKey.new()
	key.physical_keycode = KEY_C
	key.pressed = true
	g._input(key)
	expect(g.binding("jump", false) == "C" and g.binding("trick", false) == "Space", "key swap")
	g.bind_index = 5
	var pad := InputEventJoypadButton.new()
	pad.button_index = JOY_BUTTON_X
	pad.pressed = true
	g._input(pad)
	expect(g.binding("trick", true) == "West", "pad")
	g.book.load_settings()
	expect(g.book.settings.binds.size() >= 3, "save bindings")
	g.cursor = 7
	g.select()
	expect(g.binding("jump", false) == "Space", "reset bindings")
	g.mode = "Time Attack"
	g.launch(1, false)
	g.open_page("play")
	for i in 12000:
		Pilot.advance(g.race, 2)
		if i % 6 == 0:
			g.trace.append(Vector3(g.race.pos.x, g.race.pos.y, g.race.angle))
		if g.race.finished:
			break
	expect(g.race.finished and g.race.run.safe, "clear and rescue")
	g.finish()
	expect(g.page == "results" and g.record and not g.book.data.clears, "time attack record")
	var points := g.trace.size()
	g.launch(1)
	expect(g.race.echo.size() == points and points > 100, "ghost reload")
	g.home()
	g.use_slot(3)
	if OS.has_environment("LEGACY"):
		g.book.slot = 1
		g.book.root += "old-"
		g.book.migrate(OS.get_environment("LEGACY"))
		expect(not g.book.data.run.is_empty(), "import 2.0 profile")
		print("Imported act ", g.book.data.active)
		g.load_story()
		expect(not g.race.run.is_empty(), "profile conversion")
		g.save()
		expect(not g.book.read_slot(1).is_empty(), "converted data readable")
		g.home()
	g.use_slot(3, true)
	expect(g.book.open_act(1) and not g.book.open_act(21), "new file progression")
	for id in J.ORDER:
		expect(g.book.open_act(id), "story path " + str(id))
		var r := Race.new(id, true)
		r.elapsed = 100
		g.book.record(r, "Story", true)
		expect(J.at(J.level(id), J.ordinal(id) - 1) == id, "map index")
	expect(g.book.unlocked() == 2, "Gale unlock")
	g.launch(21)
	for n in range(1, 11):
		fly(n)
	expect(
		g.book.unlocked() == 3 and g.book.open_act(31) and g.book.open_act(36) and not g.book.open_act(32),
		"gate unlocks"
	)
	g.book.settings.assist = true
	g.launch(1)
	g.race.hurt(200)
	expect(g.race.hearts == 3 and not g.eligible, "assist")
	g.mode = "Hard"
	g.launch(1)
	g.race.hurt(200)
	expect(g.race.hearts == 2 and g.race.run.hard and g.eligible, "hard")
	g.mode = "Boss Rush"
	g.book.data.rush = 1.0
	for i in g.RUSH.size():
		g.rush_idx = i
		g.launch(g.RUSH[i])
		for t in 9600:
			Pilot.advance(g.race, 2)
			if g.race.finished or g.race.recover > 0:
				break
		expect(g.race.finished, "rush " + str(g.race.act))
		g.finish()
	expect(g.book.data.rush31 == g.total_time and g.book.data.rush == 1.0, "separate Rush records")
	for key_name in g.Score.TRACKS + g.Score.SFX + ["air0", "air1", "air2", "air3", "air4"]:
		var clip = g.score.stream(key_name, false)
		expect(clip != null and clip.get_length() > 0.03, "audio " + key_name)
	for id in range(1, J.TOTAL + 1):
		g.map_to(id)
		expect(g.selected() == id, "course lookup")
		var act := Race.new(id, true)
		for box in act.course.boxes:
			expect(box.kind >= 0 and box.kind < 10, "box")
	scenery_checks()
	pickup_checks()
	g.active = false
	print("Console checks ", tests, "   Issues ", issues)
	quit(int(issues > 0))
