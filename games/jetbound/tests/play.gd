extends SceneTree

const Game = preload("res://scripts/game.gd")
const Race = preload("res://scripts/race.gd")
const Power = preload("res://scripts/powers.gd")
const Pilot = preload("res://tests/pilot.gd")
var failures := 0


func check(ok: bool, reason: String):
	if not ok:
		push_error(reason)
		failures += 1


func _initialize():
	run.call_deferred()


func run():
	for i in [1, 2]:
		clear_act(i)
		test_routes(i)
	test_hazards()
	test_jump_spin()
	test_spin_dash()
	test_power_boxes()
	test_air_dash()
	test_other_skills()
	test_movement()
	test_lifecycle()
	test_opening()
	print("Jetbound checks failed: ", failures)
	quit(1 if failures else 0)


func clear_act(act: int):
	var r := Race.new(act)
	var effects := {}
	var looped := {}
	var landed := {}
	var restored := false
	for tick in 120 * 110:
		Pilot.advance(r, 2)
		if r.trail.size() > Race.TRAIL_STEPS + 1:
			check(false, "Trail exceeds its history")
			break
		for burst in r.bursts:
			effects[burst.kind] = true
			if r.time - burst.start >= 0.65:
				check(false, "Expired visual effect")
		if r.ring_id >= 0:
			looped[r.ring_id] = true
			if r.phase > 2.0 and not restored:
				var resumed: Race = Race.restore(r.snapshot())
				check(resumed != null, "Inverted save")
				if resumed:
					var original: Race = Race.new(r.act)
					for n in tick + 1:
						Pilot.advance(original, 2)
					for j in 80:
						Pilot.advance(resumed, 2)
						Pilot.advance(original, 2)
					check(resumed.snapshot() == original.snapshot(), "Restored simulation drift")
				restored = true
		if r.dock >= 0:
			landed[r.dock] = true
		if r.finished:
			break
	check(r.finished and r.restarts == 0, "Clear Act %d" % act)
	check(act == 1 or r.boss_hp == 0, "Gale Ray")
	for event in Race.Effect.values():
		if act == 1 and event in [Race.Effect.BOSS, Race.Effect.FINALE]:
			continue
		check(effects.has(event), "Missing burst for " + Race.Effect.find_key(event))
	check(looped.size() == r.course.loops.size() and restored, "Loop coverage")
	check(landed.size() >= 3, "Sky paths")
	check(r.collected.size() > 130, "Pickup coverage")
	var skills := {}
	for box in r.course.boxes:
		check(r.opened.has(box.base.x), "Reach box at %d in act %d" % [box.base.x, act])
		skills[box.kind] = true
	check(skills.size() == Power.GLIDE + 1, "All six skills in act %d" % act)
	print("Act %d  %d boxes, %d skills" % [act, r.opened.size(), skills.size()])
	print(
		"Act ",
		act,
		"  ",
		r.elapsed,
		"s, ",
		r.collected.size(),
		"/",
		r.course.stones.size(),
		" stones, loops ",
		looped.keys(),
		", piers ",
		landed.keys()
	)


func test_jump_spin():
	var r := Race.new()
	r.step(0, true, true, false)
	var start := r.jump_start
	check(start >= 0 and not r.grounded, "Curl on standing jump")
	for tick in 80:
		r.step(0, false, true, false)
	check(r.vel.y > 0 and r.jump_start == start, "Keep spinning on descent")
	var saved := r.snapshot()
	var resumed: Race = Race.restore(saved)
	check(resumed != null and resumed.jump_start == start, "Resume the midair pose")
	saved.erase("jump_start")
	var legacy: Race = Race.restore(saved)
	check(legacy != null and legacy.jump_start >= 0, "Load jumps saved before the animation change")
	for tick in 40:
		r.step(0, false, false, false)
	check(r.grounded and r.jump_start < 0, "Uncurl on landing")
	r.hurt(r.pos.x + 50)
	check(r.jump_start < 0, "Knockback keeps its own pose")

	r = Race.new()
	for tick in 900:
		Pilot.advance(r)
		if r.ring_id >= 0 and r.phase > 1.2:
			break
	check(r.ring_id >= 0, "Reach the loop")
	r.step(1, true, true, false)
	check(r.jump_start >= 0 and not r.grounded, "Curl when jumping off a loop")


func test_spin_dash():
	var idle := Race.new()
	for tick in 240:
		idle.step(0, false, false, true)
	idle.step(0, false, false, false)
	check(idle.revs == 0 and idle.vel.x == 0 and not idle.rolling, "Down alone never launches")

	var speeds := PackedFloat32Array()
	for count in range(1, Race.MAX_REVS + 2):
		var r := Race.new()
		var start := r.pos
		var cues := []
		r.cue.connect(func(key): cues.append(key))
		for tap in count:
			r.step(0, true, true, true)
			# Several held ticks must not auto-repeat the press.
			for tick in 13:
				r.step(0, false, true, true)
			r.step(0, false, false, true)
		var expected := mini(count, 6)
		check(r.revs == expected and cues.count("rev") == expected, "One rev per press, capped at six")
		check(r.grounded and r.rolling and r.pos == start and r.jump_buf == 0, "No drift or jump during wind-up")
		r.step(0, false, false, false)
		speeds.append(r.vel.x)
		check(r.vel.x == 980 + 150 * (expected - 1), "Launch speed for tap count %d" % count)
		check(r.pos.x > start.x and r.dash_rolling and r.rolling and r.revs == 0, "Immediate rolling release")
		check(cues.count("rush") == 1 and not cues.has("hop"), "One rush and no jump")
		check(r.bursts.size() == 1 and r.bursts[0].kind == Race.Effect.LAUNCH, "Charge flare")
		for tick in 24:
			r.step(0, false, false, false)
		check(r.grounded and r.rolling, "Maintain launch roll after releasing Down")
		if count == 6:
			var restored: Race = Race.restore(r.snapshot())
			check(restored.bursts.is_empty() and restored.trail.is_empty(), "No stale effects after load")
			check(restored.dash_rolling and restored.rolling, "Restore a rolling launch")
			for tick in 50:
				r.step(0, false, false, false)
			check(r.broken.has(0) and r.hearts == 3, "Dash through first drone")
			r.respawn()
			check(not r.dash_rolling and r.bursts.is_empty() and r.trail.is_empty(), "Clear dash on respawn")
	print("Spin dash speeds for 1-7 taps: ", speeds)

	var left := Race.new()
	left.facing = -1
	left.step(0, true, true, true)
	var saved := left.snapshot()
	var loaded: Race = Race.restore(saved)
	loaded.step(0, false, true, false)
	check(loaded.vel.x == -980 and loaded.grounded, "Resume charge and launch left with Jump held")
	loaded.step(0, false, false, false)
	loaded.step(0, true, true, false)
	check(not loaded.grounded and not loaded.dash_rolling and loaded.jump_start >= 0, "Jump out of the dash")
	saved.erase("revs")
	saved.erase("dash_rolling")
	saved["charge"] = 0.5
	var legacy: Race = Race.restore(saved)
	check(legacy != null and legacy.revs == 3, "Migrate previous half charge")
	left.respawn()
	left.step(0, false, false, false)
	check(left.vel.x == 0 and left.revs == 0, "Respawn discards the wind-up")

	var hill := Race.new()
	hill.pos.x = 860
	hill.pos.y = hill.course.floor_y(hill.pos.x)
	hill.angle = hill.course.slope(hill.pos.x)
	var parked := hill.pos
	for tick in 100:
		hill.step(0, tick == 0, true, true)
	check(hill.revs == 1 and hill.pos == parked, "Hold a single rev on a slope")
	hill.step(0, false, false, false)
	hill.step(0, true, true, true)
	check(not hill.grounded and hill.revs == 0, "Down and Jump at running speed still jumps")


func test_movement():
	var r := Race.new()
	var short := Race.new()
	var full := Race.new()
	for i in 50:
		short.step(0, i == 0, false, false)
		full.step(0, i == 0, true, false)
	check(full.pos.y + 145 < short.pos.y, "Variable jump")
	check(short.grounded and short.jump_start < 0, "Short hop ends on contact")
	for i in 150:
		r.step(1, false, false, false)
	check(r.hearts == 2 and r.invulnerable > 0, "Damage and hit immunity")
	r.pos = Vector2(9010, 630)
	r.vel = Vector2(900, 0)
	r.grounded = true
	for i in 220:
		r.step(1, false, false, false)
	check(r.restarts == 1 and r.last_check == 7780 and r.pos.x < 9010, "Missed water jump and checkpoint")
	r.hearts = 1
	r.invulnerable = 0
	r.hurt(r.pos.x + 30)
	for i in 75:
		r.step(0, false, false, false)
	check(r.hearts == 3 and r.restarts == 2, "Restore hearts")


func test_lifecycle():
	var game := Game.new()
	game.headless_test = true
	game.profile = "user://test-%d.save" % OS.get_process_id()
	root.add_child(game)
	game.set_physics_process(false)
	var stick := InputEventJoypadMotion.new()
	stick.axis = JOY_AXIS_LEFT_X
	stick.axis_value = 0.9
	check(stick.is_action_pressed("right"), "Stick right")
	var button := InputEventJoypadButton.new()
	button.button_index = JOY_BUTTON_DPAD_LEFT
	button.pressed = true
	check(button.is_action_pressed("left"), "D-pad left")
	button.button_index = JOY_BUTTON_A
	check(button.is_action_pressed("jump"), "South jump")
	button.button_index = JOY_BUTTON_B
	check(button.is_action_pressed("jump"), "East jump")
	button.button_index = JOY_BUTTON_DPAD_DOWN
	check(button.is_action_pressed("down"), "D-pad spin dash")
	stick.axis = JOY_AXIS_LEFT_Y
	check(stick.is_action_pressed("down"), "Stick spin dash")
	button.button_index = JOY_BUTTON_DPAD_UP
	stick.axis_value = -0.9
	check(button.is_action_pressed("up") and stick.is_action_pressed("up"), "Glide on D-pad and stick")
	var key := InputEventKey.new()
	key.pressed = true
	key.physical_keycode = KEY_SPACE
	check(key.is_action_pressed("jump"), "Space jump")
	game.install(Race.new(2))
	for i in 480:
		Pilot.advance(game.race)
	var state := game.race.snapshot()
	game.hud.sound = false
	game.hud.best[0] = 47.0
	game.notification(Node.NOTIFICATION_APPLICATION_PAUSED)
	check(game.hud.paused and FileAccess.file_exists(game.profile), "Suspend and commit")
	game.install(Race.new(1))
	game.resume_save()
	check(game.hud.paused and game.race.snapshot() == state, "Restore exact suspended state")
	check(game.race.powers.has(Power.MAGNET) and game.race.powers.has(Power.GLIDE), "Restore stacked timers")
	game._physics_process(Race.DT)
	check(game.race.snapshot() == state, "Pause freezes powers")
	check(game.hud.best[0] == 47.0 and not game.hud.sound, "Restore records and audio")
	game.notification(Node.NOTIFICATION_WM_GO_BACK_REQUEST)
	check(not game.hud.paused, "Back toggles pause")
	game.notification(Node.NOTIFICATION_APPLICATION_FOCUS_OUT)
	check(game.hud.paused, "Focus loss")
	check(not FileAccess.file_exists(game.profile + ".tmp"), "Atomic save completed")
	game.hud.selected = 3
	game.select_option()
	check(game.race.act == 1 and not game.hud.paused, "Switch acts from pause")
	DirAccess.remove_absolute(game.profile)
	game.free()


func test_opening():
	var scene := preload("res://main.tscn")
	const Console = preload("res://scripts/deluxe/console.gd")
	var game: Console = scene.instantiate()
	var prefix := "user://intro-fixture-%d-" % Time.get_ticks_usec()
	game.testing = true
	game.book.root = prefix
	game.headless_test = true
	game.profile = "user://opening-test-%d.save" % OS.get_process_id()
	root.add_child(game)
	game.set_physics_process(false)
	check(game.opening != null and not game.hud.visible and not game.view.visible, "Start with the splash")
	var before := game.race.snapshot()
	for tick in 1300:
		game.advance_opening(Race.DT, false)
	check(game.opening.clock >= Game.Intro.TITLE and not game.opening.exiting, "Wait at the title")
	check(game.race.snapshot() == before, "Opening never starts the race")
	var touch := InputEventScreenTouch.new()
	touch.pressed = true
	game._input(touch)
	game._physics_process(Race.DT)
	check(game.opening.exiting, "Tap the play emblem")
	for tick in 63:
		game._physics_process(Race.DT)
	check(not game.opening and game.page == "home", "Enter home from title")
	game.select()
	check(game.page == "card" and game.hud.visible and game.view.visible, "Play reveals both gameplay layers")
	check(not game.race.started and game.race.grounded, "Title input does not carry over")
	game.launch(2)
	for tick in 460:
		Pilot.advance(game.race)
	game.save()
	var saved := game.race.snapshot()
	var path := game.book.path(1)
	game.free()

	# Headless fixtures skip disk reads during _ready. Load the isolated
	# suspended run explicitly, then test focus changes and the skip path.
	game = scene.instantiate()
	game.testing = true
	game.book.root = prefix
	game.headless_test = true
	root.add_child(game)
	game.set_physics_process(false)
	game.advance_opening(2.4, false)
	game.notification(Node.NOTIFICATION_APPLICATION_FOCUS_OUT)
	game.advance_opening(1.0, true)
	check(game.opening.clock == 2.4 and not game.opening.exiting, "Suspend the intro on focus loss")
	game.notification(Node.NOTIFICATION_APPLICATION_FOCUS_IN)
	game.advance_opening(Race.DT, true)
	check(game.opening.clock == Game.Intro.TITLE and not game.opening.exiting, "Skip stops at the title")
	game.advance_opening(Race.DT, true)
	for tick in 65:
		game._physics_process(Race.DT)
	game.select()
	check(game.hud.paused and game.race.snapshot() == saved, "Opening preserves a suspended run")
	DirAccess.remove_absolute(path)
	game.free()


# Use a flat stretch for isolated interactions. Full-act replays above
# verify the authored boxes at live speed, including the high routes.
func with_box(kind: int) -> Race:
	var r := Race.new()
	r.course.boxes.clear()
	r.course.box(kind, r.pos.x)
	r.step(0, false, false, false)
	return r


func test_power_boxes():
	var r := with_box(Power.DASH)
	var end: float = r.powers[Power.DASH]
	for tick in 30:
		r.step(0, false, false, false)
	check(r.opened.size() == 1 and r.powers[Power.DASH] == end, "Only open each crate once")
	r.course.box(Power.GUARD, 390)
	r.step(0, false, false, false)
	check(r.powers.size() == 2 and r.powers[Power.DASH] == end, "Independent timers")
	r.course.box(Power.DASH, 395)
	r.step(0, false, false, false)
	check(r.powers.size() == 2 and r.powers[Power.DASH] > end, "A duplicate refreshes its timer")
	for tick in 721:
		r.step(0, false, false, false)
	check(r.powers.keys() == [Power.DASH], "Shorter power expires first")
	var old := r.snapshot()
	for field in ["powers", "opened", "air_spent", "air_time", "pulled", "gliding"]:
		old.erase(field)
	var legacy: Race = Race.restore(old)
	check(legacy != null and legacy.powers.is_empty() and legacy.opened.is_empty(), "Pre-box save migration")
	var bad := r.snapshot()
	bad.powers[-8] = 10.0
	check(Race.restore(bad) == null, "Reject unknown skill")
	r.respawn()
	check(r.powers.is_empty() and r.opened.is_empty(), "Retry resets powers and boxes")
	var over := Race.new()
	over.course.box(Power.GUARD, 358)
	over.grounded = false
	over.pos.y -= 251
	over.step(0, false, false, false)
	check(over.powers.is_empty(), "Flying above a box leaves it intact")


func test_air_dash():
	var r := with_box(Power.DASH)
	r.step(0, true, true, false)
	for tick in 27:
		r.step(0, false, true, false)
	check(not r.air_spent and r.vel.y < 0, "Holding Jump never fires a dash")
	r.step(0, false, false, false)
	var start := r.pos
	r.step(0, true, true, false)
	check(
		r.vel == Vector2(Race.AIR_SPEED, 0) and r.jump_start >= 0 and r.air_spent, "Second press starts a fast spin"
	)
	check(r.jump_buf == 0, "Air dash consumes the jump")
	var resumed: Race = Race.restore(r.snapshot())
	for tick in 18:
		r.step(0, false, false, false)
		resumed.step(0, false, false, false)
	check(r.snapshot() == resumed.snapshot(), "Mid-dash restore")
	check(r.pos.x > start.x + 300 and r.pos.y == start.y, "Dash travels level")
	for tick in 16:
		r.step(0, false, false, false)
	r.step(0, true, true, false)
	check(r.air_time == 0 and r.air_spent and r.vel.y > 0, "One dash until landing")
	for tick in 100:
		r.step(0, false, false, false)
		if r.grounded:
			break
	check(r.grounded and not r.air_spent, "Landing restores air dash")
	r = with_box(Power.DASH)
	r.facing = -1
	r.step(0, true, true, false)
	r.step(0, false, false, false)
	r.step(0, true, true, false)
	check(r.vel.x == -Race.AIR_SPEED, "Air dash left")
	r.respawn()
	check(r.air_time == 0 and not r.air_spent, "No dash after respawn")
	r = with_box(Power.DASH)
	r.powers[Power.DASH] = r.time + Race.DT
	r.step(0, true, true, false)
	r.step(0, false, false, false)
	r.step(0, true, true, false)
	check(not r.air_spent and r.powers.is_empty(), "No dash after expiry")


func test_other_skills():
	var r := with_box(Power.GUARD)
	r.course.bots[0] = Vector3(358, 0, 0)
	r.step(0, false, false, false)
	r.hurt(390)
	check(r.hearts == 3 and r.broken.has(0) and r.grounded, "Sun Guard destroys a drone without recoil")
	r.powers[Power.GUARD] = r.time + Race.DT
	r.step(0, false, false, false)
	r.hurt(390)
	check(r.hearts == 2, "Damage after Sun Guard expires")
	r = Race.new(2)
	r.pos = Vector2(r.course.finish - 820, 720)
	r.powers[Power.GUARD] = 3.0
	r.powers[Power.ARC] = 3.0
	r.boss_time = PI / 3.5
	r.step(0, false, false, false)
	check(r.hearts == 3 and r.boss_hp == 4, "Guard blocks boss contact without a free hit")
	r.leave_ground(false)
	r.pos.y = 623
	r.step(0, false, false, false)
	check(r.boss_hp == 3 and r.vel.y < 0, "Jump onto Gale Ray while guarded")
	r = with_box(Power.MAGNET)
	check(not r.pulled.is_empty() and r.pulled[0].x < r.course.stones[0].x, "Magnet attracts distant stones")
	var saved: Race = Race.restore(r.snapshot())
	for tick in 30:
		r.step(0, false, false, false)
		saved.step(0, false, false, false)
	check(saved.collected == r.collected and r.collected.size() == 2, "Restore magnet position and range")
	r = with_box(Power.ARC)
	r.course.bots = [Vector3(635, 0, 0), Vector3(1030, 0, 0), Vector3(1390, 0, 0), Vector3(1770, 0, 0)]
	r.step(0, false, false, false)
	check(r.broken.keys() == [0, 1, 2], "Storm Arc reaches up to three drones per chain")
	r = with_box(Power.TIDE)
	r.pos = Vector2(9120, 630)
	r.vel = Vector2(900, 0)
	for tick in 58:
		r.step(1, false, false, false)
		check(r.grounded, "Tide Ride keeps contact over the inlet")
	check(r.pos.x > 9504, "Clear the water without jumping")
	r.pos = Vector2(9290, 515)
	r.leave_ground(false)
	r.vel = Vector2(0, 310)
	for tick in 36:
		r.step(0, false, false, false)
	check(r.grounded and r.pos.y == 630, "Land on the wave")
	r = with_box(Power.GLIDE)
	for tick in 82:
		r.step(0, tick == 0, true, false, true)
	check(r.gliding and r.vel.y == 158, "Up caps falling speed")
	r.step(0, false, false, false, false)
	check(not r.gliding and r.vel.y > 158, "Release Up to drop")


func test_routes(act: int):
	# Below the planks, along the middle, then the express route. The
	# upper line has to be faster, and completable without taking a hit.
	var times := []
	for lane in 3:
		var r := Race.new(act)
		var hit := false
		var jam := false
		var docks := {}
		for tick in 120 * 110:
			var before := r.hearts
			Pilot.advance(r, lane)
			hit = hit or before > r.hearts
			jam = jam or r.jammed
			if r.dock >= 0:
				docks[r.dock] = true
			if r.finished or r.restarts:
				break
		check(r.finished and r.restarts == 0, "Act %d route %d complete without retry" % [act, lane])
		if lane == 2:
			check(not hit and not jam, "A clean express run is possible")
			for index in r.course.boosts:
				check(docks.has(index), "Land on every express deck")
		var first := r.course.forks[0]
		var lane_height := 0.0
		for index in docks:
			var l := r.course.ledges[index]
			if l.x > first + 1400 and l.x < first + 2200:
				lane_height = maxf(lane_height, r.course.floor_y(l.x) - l.y)
		check(
			(
				(lane == 0 and lane_height == 0)
				or (lane == 1 and lane_height > 140 and lane_height < 300)
				or (lane == 2 and lane_height > 450)
			),
			"Different routes through the first split"
		)
		times.append(r.elapsed)
	check(times[2] + 2 < minf(times[0], times[1]), "Upper route rewards precision")
	print("Act %d  coast %.2f  middle %.2f  high %.2f" % [act, times[0], times[1], times[2]])
	# Replay the inputs that previously reached the finish or boss.
	for period in [24, 36]:
		var mash := Race.new(act)
		for tick in 120 * 12:
			mash.step(1, tick % period == 0, tick % period < period * 0.64, false)
		check(mash.pos.x <= mash.course.gates[1], "Fixed tapping cannot bypass the gates")
		# Even if the player knows when to roll, they must aim their jumps.
		mash = Race.new(act)
		for tick in 120 * 75:
			var roll := mash.near_gate(164)
			mash.step(1, tick % period == 0 and not roll, tick % period < period * 0.64, roll)
			if mash.restarts >= 3 or mash.finished or mash.arena:
				break
		check(
			mash.restarts > 0 and not mash.finished and not mash.arena,
			"Water punishes untimed hops even with rolling"
		)


func test_hazards():
	var r := Race.new()
	r.pos = Vector2(2300, 590)
	r.vel = Vector2(1680, 0)
	for tick in 28:
		r.step(1, false, false, false)
	check(r.jammed and r.vel.x == 0 and r.hearts == 3, "A gate safely stops upright runners")
	for tick in 154:
		r.step(1, false, false, true)
	check(r.pos.x > 2760 and not r.jammed, "Roll through from a stop")
	r = Race.new()
	r.pos = Vector2(2300, 590)
	r.vel = Vector2(1670, 0)
	for tick in 42:
		r.step(1, false, false, true)
	check(r.pos.x > 2760 and r.vel.x > 1500, "Correct roll keeps speed")
	r.pos = Vector2(20120, 520)
	r.vel = Vector2(1700, 0)
	for tick in 8:
		r.step(1, false, false, true)
	check(r.hearts == 2 and r.vel.x < 0, "Spikes stop a fast roll")
	r = Race.new()
	var vent := r.course.vents[0]
	r.pos = Vector2(vent, r.course.floor_y(vent))
	r.time = fposmod(1.1 - vent * 0.013, 2.8)
	r.step(0, false, false, false)
	check(r.hearts == 3, "Vent warning is safe")
	for i in 100:
		r.step(0, false, false, false)
	check(r.hearts == 2, "Eruption hits a waiting player")
	r = Race.new()
	r.pos = Vector2(19000, 450)
	r.leave_ground(false)
	r.vel.y = 200
	for tick in 26:
		r.step(0, false, false, false)
	check(r.dock >= 0 and r.collapse.has(r.dock), "Cracked span starts on landing")
	var resumed: Race = Race.restore(r.snapshot())
	for i in 80:
		r.step(0, false, false, false)
		resumed.step(0, false, false, false)
	check(
		r.snapshot() == resumed.snapshot() and not resumed.grounded and resumed.dock < 0,
		"Mid-collapse restore and fall"
	)
	for tick in 165:
		resumed.step(0, false, false, false)
	check(
		resumed.restarts == 1 and resumed.collapse.is_empty() and resumed.last_check == 17230,
		"Fall restores pier and checkpoint"
	)
