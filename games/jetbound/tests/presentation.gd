extends SceneTree
# OUT is a fresh directory. LIGHT selects simplified scenery, QUICK a smaller sample.
const Shell = preload("res://scripts/deluxe/console.gd")
const Play = preload("res://tests/deluxe.gd")
var g: Shell
var dir := OS.get_environment("OUT")


func _initialize():
	begin.call_deferred()


func shot(title: String):
	g.entry = 2.0
	g.ui.clock = 2.0
	g.queue_scene()
	g.ui.queue_redraw()
	await process_frame
	await RenderingServer.frame_post_draw
	if root.get_texture().get_image().save_png(dir.path_join(title + ".png")) != OK:
		quit(1)


func begin():
	if dir.is_empty():
		quit(1)
		return
	DirAccess.make_dir_recursive_absolute(dir)
	g = Shell.new()
	g.testing = true
	g.headless_test = true
	g.book.root = "user://presentation-%s-" % Time.get_ticks_usec()
	root.add_child(g)
	g.set_physics_process(false)
	g.active = false
	var light := OS.has_environment("LIGHT")
	g.book.settings.scenery = "Light" if light else "Full"
	g.book.settings.quiet = light
	g.hud.large = light
	g.mode = "Story"
	var quick := OS.has_environment("QUICK")
	for id in range(21, 31):
		if quick and id not in [21, 24, 28, 29]:
			continue
		g.launch(id, false)
		g.open_page("play")
		var r := g.race
		var s = r.course.stage
		var start: float = s.lessons[0].x
		r.pos = Vector2(start - 1370, r.course.floor_y(start - 1370))
		r.cam = r.pos + Vector2(130, -200)
		g.saved_icon = 0
		for tick in 445:
			var dx: float = r.pos.x - start
			var down: bool = id in [21, 22, 30] and dx > -209 and dx < 32
			var jump: bool = (dx >= -180 and dx < 0 and id in [23, 24, 25, 26, 28, 29]) or (id == 30 and dx > 126 and dx < 214)
			r.step(1, jump and r.grounded, true, down)
			if tick == 125:
				await shot("%d-approach" % id)
			if r.pos.x - start > (949 if id == 23 else 643):
				await shot("%d-device" % id)
				break
		r.last_check = r.course.checks[-1]
		r.respawn()
		for i in 2500:
			Play.advance(r, 2)
			if r.arena and s.gate_time(r) >= s.windup(r) - 0.18:
				await shot("%d-guardian" % id)
				break
		print("Captured ", id)
	g.mode = "Story"
	g.launch(21, false)
	g.open_page("play")
	var trip := g.race
	var pursuit := false
	var spot := false
	for i in 36500:
		Play.advance(trip, 2)
		if not pursuit and trip.local.has("pursuit") and trip.pos.x - trip.local.wave > 3510:
			await shot("lead")
			pursuit = true
			var copy = g.Race.restore(trip.snapshot())
			for j in 2000:
				copy.step(0, false, false, false)
				if copy.recover > 0:
					break
				if copy.local.has("pursuit") and copy.pos.x - copy.local.wave < 480:
					g.install(copy)
					await shot("chase")
					g.install(trip)
					break
		if not spot and trip.pos.x >= trip.course.portal.x - 271:
			await shot("entry")
			spot = true
			break
	g.do_back()
	g.cursor = 3
	g.select()
	await shot("atlas")
	g.open_page("replace", 1)
	g.hold_time = 0.52
	await shot("replace")
	g.mode = "Challenge"
	g.launch(1, false)
	for i in 13000:
		Play.advance(g.race, 0)
		if g.race.finished:
			break
	g.finish()
	await shot("retry")
	quit()
