extends SceneTree
const Game = preload("res://scripts/game.gd")
const Race = Game.Race
const Tour = preload("res://tests/tour.gd")
var problems := 0


func _initialize():
	test.call_deferred()


func check(ok: bool, label: String):
	if not ok:
		printerr(label)
		problems += 1


func test():
	var game := Game.new()
	game.profile = "user://test-stages-%s.save" % OS.get_process_id()
	root.add_child(game)
	game.set_physics_process(false)
	if OS.has_environment("LEGACY_PROFILE"):
		var original := OS.get_environment("LEGACY_PROFILE")
		var legacy_data: Dictionary = FileAccess.open(original, FileAccess.READ).get_var(false)
		# The external v1 file is read only. Work on a private copy.
		var f := FileAccess.open(game.profile, FileAccess.WRITE)
		f.store_var(legacy_data)
		f.close()
		game.resume_save()
		var from_save := game.race.snapshot()
		from_save.erase("revision")
		from_save.erase("local")
		check(game.hud.paused and from_save == legacy_data.run, "pre-expansion snapshot")
		check(
			game.hud.best.slice(0, 2) == legacy_data.best and game.hud.sound == legacy_data.sound,
			"pre-expansion records"
		)
		for i in 320:
			preload("res://tests/pilot.gd").advance(game.race, 2)
		check(game.race.ring_id < 0 and not game.race.restarts, "finish saved loop")
		print("Legacy save checked at ", legacy_data.run.pos)
	var old := Race.new(2)
	for i in 173:
		old.step(1, false, false, false)
	var snap := old.snapshot()
	snap.erase("revision")
	snap.erase("local")
	var file := FileAccess.open(game.profile, FileAccess.WRITE)
	file.store_var({"version": 1, "best": [57.52, 81.34], "run": snap, "sound": false})
	file.close()
	game.resume_save()
	check(game.hud.best.slice(0, 2) == [57.52, 81.34] and not game.hud.sound, "legacy records")
	check(game.race.snapshot() == old.snapshot() and game.hud.paused, "legacy pause")
	for act in range(3, Game.Journey.COUNT + 1):
		game.begin_act(act)
		if act % 2:
			check(game.story != null and not game.view.visible, "start chapter")
			var before := game.race.snapshot()
			game.advance_story(1.0, false)
			game.advance_story(0.0, true)
			check(game.race.snapshot() == before and game.view.visible and game.hud.visible, "skip")
		for i in 177:
			game.race.step(1, false, false, false)
		var save := game.race.snapshot()
		game.save()
		game.install(Race.new())
		game.resume_save()
		check(game.race.snapshot() == save and game.hud.paused and game.story == null, "resume %s" % act)
		check(game.hud.best.slice(0, 2) == [57.52, 81.34], "best times")
		await process_frame
	game.hud.selected = 3
	game.hud.destination = 3
	game.select_option()
	check(game.story and not game.race.started, "selector chapter")
	game.notification(Node.NOTIFICATION_APPLICATION_FOCUS_OUT)
	game.advance_story(1, true)
	check(game.story and game.story.suspended and game.story.clock == 0, "focus lost")
	game.notification(Node.NOTIFICATION_APPLICATION_FOCUS_IN)
	game.notification(Node.NOTIFICATION_WM_GO_BACK_REQUEST)
	check(not game.story and not game.race.started, "chapter back")
	if Game.Journey.COUNT == 20:
		await finale(game)
	game.active = false
	DirAccess.remove_absolute(game.profile)
	print("Journey issues ", problems)
	quit(1 if problems else 0)


func finale(game: Game):
	var r := Race.new(20)
	game.install(r)
	for tick in 120 * 121:
		if r.arena and r.boss_hp == 1:
			break
		Tour.advance(r, 2)
	check(r.arena and r.boss_hp == 1, "reached upper ring")
	game.save()
	game.install(Race.new(1))
	game.resume_save()
	check(game.hud.paused and game.race.snapshot() == r.snapshot(), "hold both rings across save")
	var full: Race = Race.restore(r.snapshot())
	for tick in 215:
		full.step(0, false, false, false)
	for tick in 180:
		if full.dock >= 0 and full.pos.x < full.course.stage.center(full) + 174 and absf(full.vel.x) < 50:
			break
		full.step(Tour.steer(full, full.course.stage.center(full) + 111), false, false, false)
	if full.dock >= 0:
		for tick in 96:
			var axis := Tour.steer(full, full.course.stage.center(full) + 100)
			full.step(axis, false, false, false)
			if absf(full.vel.x) < 65 and full.facing < 0:
				break
		for press in 6:
			full.step(0, true, true, true)
			for gap in 6:
				full.step(0, false, false, true)
		check(full.revs == 6, "charge on upper landing")
		full.step(0, false, false, false)
		full.step(-1, true, true, false)
		for tick in 75:
			full.step(-1, false, true, false)
		check(full.boss_hp == 0, "six-tap delivery")
	else:
		check(false, "room to charge")
	var miss := game.race
	for tick in 150:
		miss.step(1, false, false, false)
	check(miss.arena and miss.boss_hp == 1 and miss.grounded and miss.dock < 0, "keep rings on miss")
	for tick in 1200:
		Tour.advance(miss, 2)
		if miss.finished:
			break
	check(miss.finished and miss.restarts == 0, "recover from missed delivery")
	# No powers or residual speed are required at the bell.
	var plain = Race.new(20)
	plain.pos = Vector2(plain.course.stage.center(plain) - 229, 720)
	plain.last_check = plain.course.checks.back()
	plain.arena = true
	plain.boss_hp = 2
	plain.started = true
	for tick in 1250:
		Tour.advance(plain, 2)
		if plain.finished:
			break
	check(plain.finished and plain.restarts == 0 and plain.powers.is_empty(), "unpowered delivery")
	game.install(r)
	for tick in 1000:
		if r.boss_hp == 0 and r.pos.x > r.course.finish - 73:
			break
		Tour.advance(r, 2)
	Input.action_press("right")
	for tick in 34:
		if game.story:
			break
		game._physics_process(Race.DT)
	Input.action_release("right")
	check(game.story and game.story.ending and game.story.duration == 12 and r.finished, "begin ending")
	if not game.story:
		return
	var saved: Dictionary = FileAccess.open(game.profile, FileAccess.READ).get_var()
	check(saved.run.finished and saved.best[19] == r.elapsed, "record before ending")
	var snapshot := r.snapshot()
	game.advance_story(0, true)
	check(not game.story and r.snapshot() == snapshot and game.hud.visible, "skip on results")
	game.show_story(true)
	for tick in 1500:
		if not game.story:
			break
		game.advance_story(Race.DT, false)
		if tick % 120 == 0:
			await process_frame
	check(not game.story and r.snapshot() == snapshot and game.hud.visible, "full ending")
	game.install(Race.new(1))
	game.resume_save()
	check(game.race.snapshot() == snapshot and game.hud.best[19] == r.elapsed, "restore clear")
	check(Game.Journey.next_act(game.race.act) == 1, "replay after final")
