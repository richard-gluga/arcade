extends SceneTree
# Two ticks per draw keep the workload identical on fast and slow hosts.
# CAPTURE_DIR runs a separate visual review with no timing report.
const Shell = preload("res://scripts/deluxe/console.gd")
const Play = preload("res://tests/deluxe.gd")
const FRAMES := 120
const WARMUP := 14
const SHOTS := {"run": 0, "impact": 37, "loop": 34, "gap": 35, "boss": 65}
var g: Shell
var out := OS.get_environment("CAPTURE_DIR")


func _initialize():
	run.call_deferred()


func run():
	if DisplayServer.get_name() == "headless":
		printerr("Render checks require a display")
		quit(1)
		return
	g = Shell.new()
	g.testing = true
	g.headless_test = true
	g.book.root = "user://render-check-%d-" % Time.get_ticks_usec()
	root.add_child(g)
	g.set_physics_process(false)
	g.mode = "Arcade"
	if out:
		DirAccess.make_dir_recursive_absolute(out)
	var scenes := SHOTS.keys() if out else ["run", "loop", "boss"]
	for mode in ["Full", "Light", "Auto"]:
		g.book.settings.scenery = mode
		for scene in scenes:
			await replay(scene)
	quit()


func replay(scene: String):
	g.launch(10 if scene == "boss" else 1, false)
	g.open_page("play")
	g.entry = 2.0
	g.saved_icon = 0.0
	var r := g.race
	if scene == "boss":
		r.last_check = r.course.checks[-1]
		r.respawn()
	for tick in 4800:
		Play.advance(r, 2)
		if (
			(scene == "boss" and r.arena)
			or (scene == "loop" and r.pos.x > r.course.loops[0].x - 451)
			or (scene == "gap" and r.pos.x > r.course.gaps[0].x - 535)
			or (scene in ["run", "impact"] and tick == 35)
		):
			break
	var intervals: Array[float] = []
	var calls: Array[int] = []
	var sim: Array[int] = []
	var elapsed := 0.0
	var previous := 0
	var misses := 0
	var streak := 0
	var longest := 0
	var name := "%s-%s" % [g.scenery_mode(), scene]
	for i in range(-WARMUP, FRAMES + 1):
		await process_frame
		var now := Time.get_ticks_usec()
		if i > 0 and not out:
			var ms := (now - previous) / 1000.0
			elapsed += ms
			intervals.append(ms)
			calls.append(root.get_render_info(Viewport.RENDER_INFO_TYPE_CANVAS, Viewport.RENDER_INFO_DRAW_CALLS_IN_FRAME))
			streak = streak + 1 if ms > 1000.0 / 60 else 0
			longest = maxi(streak, longest)
			misses += int(streak > 0)
		previous = now
		var start := Time.get_ticks_usec()
		for j in 2:
			Play.advance(r, 2)
		if i >= 0 and i < FRAMES:
			sim.append(Time.get_ticks_usec() - start)
		g.queue_scene()
		g.ui.queue_redraw()
		if out and i == SHOTS[scene]:
			await RenderingServer.frame_post_draw
			var file := name + ("-Light.png" if g.view.light_scenery else "-Full.png")
			var image := root.get_texture().get_image()
			print(file, " ", image.get_size())
			if image.save_png(out.path_join(file)) != OK:
				quit(1)
			return
	intervals.sort()
	calls.sort()
	sim.sort()
	print(
		"%s ends %s | %.1f FPS | median/p99/max %.2f/%.2f/%.2f ms | misses %d/%d streak %d | draws %d | pilot %d us"
		% [
			name, "Light" if g.view.light_scenery else "Full", 1000.0 * FRAMES / elapsed,
			intervals[FRAMES / 2], intervals[int(FRAMES * 0.99)], intervals[-1],
			misses, FRAMES, longest, calls[FRAMES / 2], sim[FRAMES / 2]
		]
	)
