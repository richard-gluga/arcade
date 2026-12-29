extends SceneTree
const Shell = preload("res://scripts/deluxe/console.gd")
const Play = preload("res://tests/deluxe.gd")
var g: Shell
var dir := OS.get_environment("OUT")


func _initialize():
	begin.call_deferred()


func shot(title: String, t := 2.5):
	g.entry = t
	g.ui.clock = t + 1.5
	g.queue_scene()
	g.ui.queue_redraw()
	await process_frame
	await RenderingServer.frame_post_draw
	root.get_texture().get_image().save_png(dir.path_join(title + ".png"))


func begin():
	DirAccess.make_dir_recursive_absolute(dir)
	g = Shell.new()
	g.headless_test = true
	g.testing = true
	g.book.root = "user://showroom%d-" % Time.get_ticks_usec()
	root.add_child(g)
	g.active = false
	g.set_physics_process(false)
	for p in [
		"home",
		"slots",
		"settings",
		"controls",
		"mode",
		"map",
		"extras",
		"dress",
		"music",
		"collection",
		"guide",
		"art",
		"episodes",
		"gates"
	]:
		g.open_page(p)
		await shot(p)
	g.launch(1)
	await shot("card")
	g.open_page("play")
	for i in 15000:
		Play.advance(g.race, 2)
		if i == 419:
			g.open_page("pause")
			await shot("pause")
			g.open_page("play")
			await shot("play")
		if g.race.finished:
			break
	if g.race.finished:
		g.finish()
		await shot("results")
	for n in 5:
		g.start_flight(n + 1, false)
		for j in 266:
			g.flight.advance(g.race.DT, 0, 0, false)
		await shot("flight" + str(n))
	g.open_page("flight_done")
	await shot("flight_done")
	for j in 10:
		g.book.data.clears[2 * j + 2] = true
		g.book.data.stars[j + 1] = true
	g.map_to(20)
	await shot("map10")
	g.map_to(36)
	await shot("map12")
	g.open_page("credits")
	await shot("ending", 21.9)
	for i in 3:
		g.book.data.hero = i
		g.book.data.paint = i + 1
		g.book.data.skates = i + 1
		g.book.data.trail = i + 1
		g.book.settings.big = true
		g.book.settings.contrast = i == 2
		g.hud.large = true
		g.launch(1)
		g.open_page("play")
		for j in 461:
			Play.advance(g.race, 2)
		await shot("courier" + str(i))
	g.book.settings.scenery = "Light"
	g.book.settings.quiet = true
	g.book.settings.contrast = false
	g.book.data.hero = 0
	g.launch(35)
	g.open_page("play")
	for j in 2271:
		Play.advance(g.race, 2)
	await shot("light")
	g.race.echo.resize(800)
	for j in 800:
		g.race.echo[j] = Vector3(g.race.pos.x + 260 + (j - 378) * 40, g.race.pos.y - 30, 0)
	await shot("ghost")
	g.start_flight(1, false)
	g.flight.points = g.flight.goal
	g.flight.done = true
	g.flight.won = true
	g.open_page("flight_done")
	await shot("lit")
	g.open_page("credits")
	await shot("coda", 35)
	quit()
