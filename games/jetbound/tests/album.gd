extends SceneTree
const Game = preload("res://scripts/game.gd")
const Play = preload("res://tests/deluxe.gd")
var g: Game
var dir := OS.get_environment("OUT")


func _initialize():
	begin.call_deferred()


func shot(title: String):
	g.queue_scene()
	await process_frame
	await RenderingServer.frame_post_draw
	var f := dir.path_join(str(g.race.act) + "-" + title + ".png")
	if root.get_texture().get_image().save_png(f) != OK:
		printerr("Could not save ", f)
		quit(1)
	print(f)


func begin():
	g = Game.new()
	g.headless_test = true
	g.profile = "user://labonly.save"
	root.add_child(g)
	g.active = false
	g.hud.shell = true
	g.set_physics_process(false)
	DirAccess.make_dir_recursive_absolute(dir)
	for n in OS.get_environment("IDS").split(","):
		var id := int(n)
		var r := Game.Race.new(id, true)
		g.install(r)
		var taken := {}
		var more := OS.has_environment("FULL")
		for tick in 120 * 302:
			Play.advance(r, 2)
			if tick == 312:
				await shot("play")
			if tick == 1056 and more:
				await shot("fork")
			if r.ring_id >= 0 and r.phase > 3.0 and not taken.has("loop"):
				taken.loop = true
				await shot("loop")
			if (
				id > 20
				and not taken.has("chase")
				and r.course.stage.chase_at(r) >= 0
				and r.time - r.local.get("pursuit", r.time) > 2.1
			):
				taken.chase = true
				await shot("chase")
			if r.arena and r.boss_time > 1 and not taken.has("arena"):
				taken.arena = true
				await shot("arena")
			if r.run.beat > 0.87 and not taken.has("warn"):
				taken.warn = true
				await shot("warn")
			if r.finished or r.recover > 0:
				break
		if not r.finished:
			printerr("Replay stopped ", id, " x", r.pos.x)
	quit()
