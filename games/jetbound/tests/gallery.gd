extends SceneTree
const Tour = preload("res://tests/tour.gd")
const Game = preload("res://scripts/game.gd")
var game: Game
var dir := OS.get_environment("CAPTURE_DIR")
var level := int(OS.get_environment("LEVEL"))
var prefix := ""


func _initialize():
	begin.call_deferred()


func shot(title: String):
	if OS.has_environment("FIGHT") and not title.begins_with("boss") and title != "first":
		return
	game.queue_scene()
	await process_frame
	await RenderingServer.frame_post_draw
	var out := dir.path_join(prefix + title + ".png")
	print(title, "  ", game.race.pos.round())
	root.get_texture().get_image().save_png(out)


func begin():
	if dir.is_empty() or level < 2:
		quit(2)
		return
	DirAccess.make_dir_recursive_absolute(dir)
	game = Game.new()
	game.profile = "user://jb-gallery-%d.save" % OS.get_process_id()
	game.headless_test = true
	root.add_child(game)
	game.active = false
	game.set_physics_process(false)
	for act in [2 * level - 1, 2 * level]:
		if OS.has_environment("FIGHT") and act % 2:
			continue
		var r = Tour.Race.new(act)
		game.install(r)
		prefix = "%02d-" % act
		if level == 10 and act == 19:
			game.hud.paused = true
			game.hud.destination = 20
			game.hud.selected = 3
			await shot("selector")
			game.hud.paused = false
		if act % 2 == 1 and not OS.has_environment("PREVIEW"):
			await story(false)
		var targets = [580.0]
		var first := true
		for a in r.course.stage.forks:
			if first or OS.has_environment("ALL_FRAMES"):
				targets.append_array([a.x - 375, a.x + 222, a.x + 1300, a.x + 2240])
				first = false
			else:
				targets.append(a.x + 1350)
		for coord in OS.get_environment("EXTRA").split(",", false):
			targets.append(float(coord))
		targets.sort()
		var loops := {}
		var boss := {}
		for tick in 120 * 138:
			Tour.advance(r, 2)
			if targets and r.pos.x >= targets[0]:
				await shot("x%d" % targets.pop_front())
			if r.ring_id >= 0 and r.phase >= 3 and not loops.has(r.ring_id):
				loops[r.ring_id] = true
				if r.ring_id % 2 == 0 or OS.has_environment("ALL_FRAMES"):
					await shot("loop%d" % r.ring_id)
			if (
				r.arena
				and not boss.has("tell")
				and (r.boss_time > 1.8 if level != 7 else r.local.has("lock") and r.time - r.local.lock > 0.42)
			):
				boss.tell = true
				await shot("boss-tell")
			if r.arena and not boss.has("first") and r.boss_time > 0.22:
				boss.first = true
				await shot("first")
			if (
				r.arena
				and not boss.has(r.boss_hp)
				and r.boss_flash < 0.13
				and r.boss_time > (0.06 if level == 10 else 0.47)
			):
				boss[r.boss_hp] = true
				await shot("boss%d" % r.boss_hp)
			if OS.has_environment("PREVIEW") and r.pos.x > float(OS.get_environment("PREVIEW")):
				quit()
				return
			if r.finished or r.recover > 0:
				break
		if not r.finished:
			printerr("Incomplete act ", act)
			quit(1)
			return
		game.hud.best[act - 1] = r.elapsed
		await shot("result")
		if act % 2 == 0:
			await story(true)
	quit()


func story(ending: bool):
	game.show_story(ending)
	var times = [1.1, 2.9] if ending else [1.5, 3.42, 6.88]
	if ending and level == 10:
		times = [1.1, 2.9, 5.5, 8.2, 10.6, 11.5]
	for moment in times:
		while game.story.clock < moment:
			game.advance_story(Tour.Race.DT, false)
		await shot("scene%d" % roundi(moment * 10))
	game.advance_story(Tour.Race.DT, true)
