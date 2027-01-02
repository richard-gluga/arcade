extends SceneTree

var game
var dest := OS.get_environment("CAPTURE_DIR")
var prefix: String
var cases: Array = ["opening","handheld","briefing","xbox","directory","sneak","alert","aim","grid","archive","boat","pause","result"]

func _initialize():
	call_deferred("capture")

func shot(tag: String):
	if tag not in cases: return
	game.site.sync(game.sim)
	game.hud.queue_redraw()
	await process_frame
	await RenderingServer.frame_post_draw
	await RenderingServer.frame_post_draw
	var path := prefix+tag+".png"
	var error := root.get_texture().get_image().save_png(path)
	print("Saved ",path," (",error,")")

func capture():
	if not OS.get_cmdline_user_args().has("--no-save"):
		push_error("Use -- --no-save to isolate the capture")
		quit(1)
		return
	if dest.is_empty(): dest = "/tmp"
	DirAccess.make_dir_recursive_absolute(dest)
	game = preload("res://mission.tscn").instantiate()
	game.handheld = true
	root.add_child(game)
	game.frozen = true
	if game.quality == "auto" and not game.desktop_preview and not OS.get_cmdline_user_args().has("--quality=auto"):
		game.quality = "ultra"
		game.apply_quality()
	if OS.has_environment("CASES"):
		cases = OS.get_environment("CASES").split(",")
	game.mix.stop_all()
	game.hud.pad = false
	prefix = "%s/%s-%s-"%[dest,int(root.size.x),game.active_quality]
	var sim = game.sim
	await shot("opening")
	game.hud.pad = true
	await shot("handheld")
	game.directory()
	game.prepare(true)
	await shot("briefing")
	game.option_row = game.BRIEFING_ROWS.find("Button labels")
	game.navigate(1)
	await shot("xbox")
	game.navigate(0)
	game.toggle_directory()
	await shot("directory")
	game.toggle_directory()
	game.hud.pad = false
	sim.player = Vector2(5.5,12.94)
	sim.sneak = true
	await shot("sneak")
	sim.player = Vector2(10.3,12.55)
	for i in 28:
		sim.tick(1.0/60,Vector2.ZERO,true)
	await shot("alert")
	game.restart()
	sim = game.sim
	game.hud.pad = true
	sim.player = Vector2(6.55,8.35)
	sim.begin_aim()
	sim.aim = Vector2(5.5,4.15)
	await shot("aim")
	sim.aiming = false
	sim.player = Vector2(18.7,7.33)
	await shot("grid")
	sim.player = Vector2(6.6,8.35)
	sim.use()
	sim.player = Vector2(21,3.5)
	await shot("archive")
	sim.use()
	sim.player = Vector2(20.4,20.65)
	await shot("boat")
	game.paused = true
	game.selection = game.MENU.find("Button labels")
	await shot("pause")
	game.paused = false
	game.sim = preload("res://tests/route.gd").new().trace()
	game.best = game.sim.time
	await shot("result")
	game.mix.stop_all()
	for voice in game.mix.voices: voice.stop()
	await create_timer(.2).timeout
	game.free()
	await process_frame
	quit()
