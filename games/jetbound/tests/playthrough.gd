extends SceneTree
# One continuous campaign using a disposable profile. Let the game handle
# the last stretch, award records, run the films and advance on Jump.
const Game = preload("res://scripts/game.gd")
const Coast = preload("res://tests/pilot.gd")
const Tour = preload("res://tests/tour.gd")


func _initialize():
	run.call_deferred()


func fail(game, why):
	printerr("Stopped at act ", game.race.act, " • ", why)
	game.active = false
	DirAccess.remove_absolute(game.profile)
	quit(1)


func run():
	var g := Game.new()
	g.profile = "user://jb-through-%d.save" % OS.get_process_id()
	g.headless_test = true
	root.add_child(g)
	g.set_physics_process(false)
	for id in range(1, Game.Journey.COUNT + 1):
		var r = g.race
		if r.act != id or g.hud.paused or r.started:
			return fail(g, "unexpected start")
		if id > 2:
			if not g.view.world or not g.view.backdrop or not g.view.ground:
				return fail(g, "scene resources")
			if id % 2:
				if not g.story:
					return fail(g, "no intro")
				for i in 1000:
					g._physics_process(r.DT)
					if not g.story:
						break
		if g.story or r.time != 0 or not g.hud.visible or not g.view.visible:
			return fail(g, "intro clock")
		for i in 135 * 120:
			if r.pos.x > r.course.finish - 182:
				break
			if id <= 2:
				Coast.advance(r, 2)
			else:
				Tour.advance(r, 2)
		Input.action_press("right")
		for i in 180:
			if r.finished:
				break
			g._physics_process(r.DT)
		Input.action_release("right")
		if not r.finished or r.restarts or g.hud.best[id - 1] != r.elapsed:
			return fail(g, "finish or record")
		var save = FileAccess.open(g.profile, FileAccess.READ).get_var(false)
		if not save.run.finished or save.run.act != id or save.best != g.hud.best:
			return fail(g, "completed save")
		if id > 2 and id % 2 == 0:
			if not g.story:
				return fail(g, "no handoff")
			for i in 1500:
				g._physics_process(r.DT)
				if not g.story:
					break
		if g.story or not g.hud.visible or r.elapsed != save.best[id - 1]:
			return fail(g, "result clock")
		print("%02d %s  %.2f" % [id, Game.Journey.title(id), r.elapsed])
		Input.action_press("jump")
		await physics_frame
		g._physics_process(r.DT)
		Input.action_release("jump")
		await physics_frame
		await process_frame
	if g.race.act != 1 or g.hud.best.has(0.0):
		return fail(g, "replay")
	g.active = false
	DirAccess.remove_absolute(g.profile)
	print("Campaign complete, all records present, back at Kite Cove.")
	quit(0)
