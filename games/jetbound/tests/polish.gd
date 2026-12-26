extends SceneTree
# Regression cases from the 3.0 review. All saves go to a throwaway namespace.
const Shell = preload("res://scripts/deluxe/console.gd")
const Pilot = preload("res://tests/deluxe.gd")
const Race = Shell.Race
var g: Shell
var checks := 0
var failures := 0


func _initialize():
	run.call_deferred()


func verify(ok: bool, note: String):
	checks += 1
	if not ok:
		printerr("FAIL ", note)
		failures += 1


func ticks(n: int):
	for i in n:
		g._physics_process(Race.DT)


func horizontal(stick: bool, active: bool):
	if stick:
		var motion := InputEventJoypadMotion.new()
		motion.axis = JOY_AXIS_LEFT_X
		motion.axis_value = 0.95 if active else 0.0
		Input.parse_input_event(motion)
	else:
		var pad := InputEventJoypadButton.new()
		pad.button_index = JOY_BUTTON_DPAD_RIGHT
		pad.pressed = active
		Input.parse_input_event(pad)
	Input.flush_buffered_events()


func pads():
	for analog in [false, true]:
		horizontal(analog, true)
		g.open_page("pause")
		ticks(90)
		verify(g.cursor == 0 and g.waiting_neutral, "held controller on entry, stick %s" % analog)
		horizontal(analog, false)
		ticks(3)
		horizontal(analog, true)
		ticks(1)
		verify(g.cursor == 1 and not g.waiting_neutral, "fresh controller input, stick %s" % analog)
		horizontal(analog, false)
		ticks(2)


func menus():
	g.launch(1, false)
	g.open_page("play")
	for i in 4100:
		Pilot.advance(g.race, 2)
	Input.action_press("right")
	g.do_back()
	ticks(140)
	verify(g.page == "pause" and g.cursor == 0, "pause ignores running direction")
	Input.action_release("right")
	ticks(1)
	var old := g.race.snapshot()
	g.cursor = 3
	g.select()
	g.select()
	verify(g.page == "pause" and g.race.snapshot() == old, "atlas resumes same act")
	verify(g.book.read_slot(1).run == old, "preserve disk checkpoint")
	g.cursor = 3
	g.select()
	g.book.data.clears[1] = true
	g.col = 1
	g.select()
	verify(g.page == "switch_act" and g.cursor == 0, "different act protected")
	g.do_back()
	g.do_back()
	g.open_page("home", 1)
	g.select()
	g.cursor = 1
	ticks(24)
	Input.action_press("up")
	ticks(1)
	g.select()
	ticks(80)
	verify(g.page == "replace" and g.cursor == 0, "no input carry into erase")
	Input.action_release("up")
	ticks(2)
	g.cursor = 1
	Input.action_press("jump")
	ticks(50)
	verify(g.hold_time > 0.3 and g.hold_time < 0.6, "hold starts only from neutral")
	Input.action_release("jump")
	ticks(2)
	verify(g.hold_time == 0 and g.book.read_slot(1).run == old, "release cancels hold")
	Input.action_press("jump")
	ticks(40)
	g._notification(Node.NOTIFICATION_APPLICATION_PAUSED)
	g._notification(Node.NOTIFICATION_APPLICATION_RESUMED)
	ticks(140)
	verify(g.page == "replace" and g.hold_time == 0, "focus cancels hold")
	Input.action_release("jump")
	ticks(28)
	Input.action_press("jump")
	ticks(98)
	Input.action_release("jump")
	verify(g.page == "card" and g.race.elapsed == 0 and not g.book.data.clears, "deliberate erase works")
	# The same hold guard protects both an act restart and a Rush reset.
	g.open_page("play")
	Pilot.advance(g.race, 2)
	g.do_back()
	g.cursor = 2
	g.select()
	verify(g.page == "restart" and g.cursor == 0, "default to preserving the run")
	g.cursor = 1
	g.select()
	verify(g.race.started and g.page == "restart", "a tap cannot restart")
	g.do_back()
	verify(g.page == "pause" and g.race.started, "Back keeps the run")
	g.mode = "Boss Rush"
	g.rush_idx = 3
	g.total_time = 45.0
	g.launch(g.RUSH[3], false)
	g.do_back()
	g.cursor = 2
	g.select()
	verify(g.page == "restart" and g.total_time == 45, "Rush progress protected before fight")
	g.cursor = 1
	ticks(20)
	Input.action_press("jump")
	ticks(98)
	Input.action_release("jump")
	verify(g.rush_idx == 0 and g.race.act == 2 and g.total_time == 0, "deliberate Rush reset")
	g.open_page("controls")
	g.select()
	g._notification(Node.NOTIFICATION_WM_GO_BACK_REQUEST)
	var key := InputEventKey.new()
	key.physical_keycode = KEY_F
	key.pressed = true
	g._input(key)
	verify(g.page == "settings" and g.bind_index == -1 and g.book.settings.binds.is_empty(), "Back cancels remap")


func timing():
	g.mode = "Time Attack"
	var finish := {}
	# A 3.0 best remains in the journal but must never select a ghost with old hazard timing.
	g.launch(1, false)
	var old_key := "1-0-Time Attack"
	var old_file: String = g.book.ghost_path(g.race, g.mode).replace("31-" + old_key, old_key)
	g.book.data.times[old_key] = 1.0
	g.book.write(old_file, {"path": PackedVector3Array([Vector3(0, 1, 2)])})
	g.launch(1, false)
	verify(g.race.echo.is_empty() and g.book.data.times[old_key] == 1.0, "legacy ghost isolation")
	g.book.data.times.erase(old_key)
	for delay in [0, 15, 120, 180, 480]:
		g.launch(1, false)
		g.open_page("play")
		for i in delay:
			g.race.step(0, false, false, false)
		verify(g.race.elapsed == 0 and g.race.time == 0, "stationary start")
		for i in 12000:
			Pilot.advance(g.race, 2)
			if g.race.finished:
				break
		if finish.is_empty():
			finish = g.race.snapshot()
		verify(g.race.finished and g.race.snapshot() == finish, "same finish after wait %d" % delay)
	g.attract()
	ticks(2039)
	verify(g.race.run.damage == 0 and g.race.restarts == 0 and g.race.pos.x > 16000, "clean demonstration")


func skills():
	for leap in [80, 92, 100, 108]:
		var r := Race.new(1, true)
		r.run.hero = 1
		var landed := false
		var bounce := false
		for tick in 146:
			r.step(0, tick == 0 or tick == leap, tick < 70 or tick == leap, tick == leap)
			if r.grounded:
				landed = true
			elif landed:
				bounce = true
		verify(landed and not bounce, "dive consumed %d" % leap)
	var buffer := Race.new(1, true)
	buffer.run.hero = 1
	for tick in 111:
		buffer.step(0, tick in [0, 100, 106], tick <= 70, tick == 100)
	verify(not buffer.grounded and buffer.vel.y < 0, "fresh press after a dive still buffers")
	for cancel in ["down", "trick"]:
		var d := Race.new(1, true)
		for tick in 150:
			d.tricks_held = tick > 0 and (tick <= 50 or cancel == "down")
			d.step(0, tick == 0, true, tick > 0 and (tick <= 50 or cancel == "trick"))
			if d.grounded:
				break
		verify(d.grounded and not d.dash_rolling and d.vel.x == 0, "release " + cancel + " cancels")
	for length in [16, 41, 140]:
		var r := Race.new(1, true)
		for i in 150:
			r.tricks_held = i > 0 and i <= length
			r.step(0, i == 0, true, r.tricks_held)
			if r.grounded:
				break
		verify(r.grounded and (r.vel.x > 1200 if length == 140 else r.vel.x == 0), "drop charge %d" % length)
	var c := Race.new(2, true)
	for j in 3:
		for i in 150:
			c.trick = i == 6 or i == 104
			c.step(0, i == 0, true, false)
			if c.grounded:
				break
	verify(c.run.best < 4 and not g.book.passed(c), "no chain farming at spawn")
	c.run.best = 4
	verify(g.book.passed(c) and g.book.goal(2) == "Reach a chain of 4", "highest chain goal")


func results():
	g.mode = "Challenge"
	g.launch(1, false)
	for i in 12000:
		Pilot.advance(g.race, 0)
		if g.race.finished:
			break
	Input.action_press("right")
	g.finish()
	ticks(67)
	Input.action_release("right")
	verify(g.race.finished and not g.record and g.book.data.times.is_empty(), "failed contract has no record")
	verify(g.cursor == 0 and g.items()[0] == "Retry", "failed challenge defaults to retry")
	g.mode = "Story"
	g.book.settings.assist = true
	g.launch(1, false)
	g.book.settings.assist = false
	g.appearance(false)
	g.finish()
	verify(not g.record and g.book.data.ranks.is_empty() and g.book.data.clears.has(1), "assist protects rewards only")


func gates():
	for mode in ["Arcade", "Practice", "Time Attack", "Challenge", "Hard", "Story"]:
		g.mode = mode
		g.launch(21, false)
		g.open_page("play")
		var r := g.race
		var x := r.course.portal.x - 520
		r.pos = Vector2(x, r.course.floor_y(x))
		verify(r.gate_in_view() == (mode == "Story"), "ring visibility " + mode)
		Input.action_press("right")
		Input.action_press("up")
		for i in 160:
			g._physics_process(Race.DT)
			if g.page == "flight":
				break
		Input.action_release("up")
		Input.action_release("right")
		verify(r.run.gate == (mode == "Story") and (g.page == "flight") == (mode == "Story"), "gate " + mode)
	g.leave_flight()
	verify(not g.race.gate_in_view(), "used gate hidden")
	# A flag immediately before the ring used to hide the cue during the entire usable window.
	var shortest := INF
	for id in range(21, 31):
		g.launch(id, false)
		var trip := g.race
		var before := 0
		var contacts := 0
		var missed := 0
		for tick in 120 * 310:
			Pilot.advance(trip, 2)
			var portal := trip.course.portal
			if trip.pos.x > portal.x + 440:
				break
			var shown := trip.gate_in_view() and g.hud.guidance() and not trip.arena
			if trip.pos.distance_to(portal) < 230:
				contacts += 1
				if not shown:
					missed += 1
			elif contacts == 0:
				before = before + 1 if shown else 0
		shortest = minf(shortest, before * Race.DT)
		verify(before >= 72 and contacts > 0 and missed == 0, "gate cue timing %d" % id)
	print("Shortest gate warning %.3f seconds" % shortest)


func passages():
	for id in range(21, 31):
		var old := Race.new(id, true, 1)
		for i in 800:
			Pilot.advance(old, 0)
		var restored = Race.restore(bytes_to_var(var_to_bytes(old.snapshot())))
		verify(restored and restored.course.revision == 1 and restored.snapshot() == old.snapshot(), "3.0 run %d" % id)
		if id == 21:
			verify(old.course.portal.x == 238057, "old Breakwater layout")
		var course := Race.new(id, true).course
		var area = course.stage
		verify(course.revision == 2 and area.lessons.size() >= 6, "chapter %d" % id)
		var variants := {}
		for q in area.sections:
			if variants.has(q.z):
				continue
			var start: float = q.x + 1480
			var r := Race.new(id, true)
			r.pos = Vector2(start - 1250, r.course.floor_y(start - 1250))
			for tick in 455:
				var dx := r.pos.x - start
				var down := id in [21, 22, 30] and dx > -209 and dx < 32
				var jump := (dx >= -180 and dx < 0 and id in [23, 24, 25, 26, 28, 29]) or (id == 30 and dx > 126 and dx < 214)
				r.step(1, jump and r.grounded, true, down)
				if r.dock >= 0 and area.devices.has(r.dock):
					variants[q.z] = area.devices[r.dock].kind
					break
				if dx > 1470 or r.recover > 0:
					break
		verify(variants.size() == 3, "all device approaches %d" % id)


func guardians():
	for id in [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 35, 40]:
		for counter in [false, true]:
			var r := Race.new(id, true)
			var s = r.course.stage
			r.last_check = r.course.checks[-1]
			r.respawn()
			var parries := 0
			for tick in 7200:
				var hp := r.boss_hp
				var left: float = s.windup(r) - s.gate_time(r)
				r.trick = counter and r.arena and r.run.beat <= 0 and left > 0.125 and left <= 0.125 + r.DT
				Pilot.advance(r, 2)
				if hp > r.boss_hp and r.local.get("countered", false):
					parries += 1
				if r.finished or r.recover > 0:
					break
			verify(r.finished, "guardian %d counter %s" % [id, counter])
			verify(parries > 0 if counter else parries == 0, "counter window %d" % id)


func run():
	g = Shell.new()
	g.headless_test = true
	g.testing = true
	g.book.root = "user://polish-%d-%d-" % [OS.get_process_id(), Time.get_ticks_usec()]
	root.add_child(g)
	g.set_physics_process(false)
	menus()
	pads()
	timing()
	skills()
	results()
	gates()
	passages()
	guardians()
	print("Polish checks ", checks, "   Issues ", failures)
	g.active = false
	quit(int(failures > 0))
