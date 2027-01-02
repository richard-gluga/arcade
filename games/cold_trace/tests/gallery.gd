extends SceneTree
var game
var dest := OS.get_environment("CAPTURE_DIR")
var failed := false

func _initialize():
	call_deferred("run")

func shot(tag: String):
	game.site.sync(game.sim)
	game.hud.queue_redraw()
	await process_frame
	await RenderingServer.frame_post_draw
	await RenderingServer.frame_post_draw
	var path := "%s/%s-%s-%s.png"%[dest,int(root.size.x),game.active_quality,tag]
	var error := root.get_texture().get_image().save_png(path)
	if error!=OK: failed=true
	print("Saved ",path," (",error,")")

func run():
	if not OS.get_cmdline_user_args().has("--no-save") or dest.is_empty():
		push_error("Set CAPTURE_DIR and use -- --no-save")
		quit(1)
		return
	DirAccess.make_dir_recursive_absolute(dest)
	game=preload("res://mission.tscn").instantiate()
	game.handheld = true
	root.add_child(game)
	game.frozen=true
	game.mix.stop_all()
	game.hud.pad=true
	var ids=OS.get_environment("LEVELS").split(",",false)
	for value in ids:
		game.select_mission(int(value))
		await shot("%02d"%game.sim.id)
	if OS.has_environment("EXTRAS"):
		game.directory()
		await shot("index")
		game.toggle_directory()
		game.toggle_pause()
		if not game.paused: game.toggle_pause()
		await shot("brief")
		game.toggle_pause()
		game.select_mission(3)
		game.sim.swap_tool()
		game.sim.begin_aim()
		game.sim.toss()
		for i in 45: game.sim.tick(1./60,Vector2.ZERO,false)
		await shot("smoke")
	if OS.has_environment("RELEASE_VIEWS"):
		await release_views()
	# Mission switches restart district audio even in a frozen capture.
	game.mix.stop_all()
	for voice in game.mix.voices: voice.stop()
	await create_timer(.2).timeout
	game.free()
	await process_frame
	quit(int(failed))

# Matched, staged snapshots. The survey drives full mission completions.
func release_views():
	game.select_mission(14)
	game.sim.phase=1
	game.sim.player=game.sim.point("5")
	await shot("sequencer")
	game.sim.swap_tool()
	game.sim.begin_aim()
	game.sim.toss()
	for i in 35: game.sim.tick(1./60,Vector2.ZERO,true)
	game.sim.use()
	for i in 55: game.sim.tick(1./60,Vector2.ZERO,true)
	await shot("upload")
	game.select_mission(10)
	game.sim.player=game.sim.point("1")
	game.sim.use()
	game.sim.player=game.sim.point("2")
	game.sim.timer=.025
	await shot("timer")
	game.select_mission(28)
	game.sim.player=Vector2(1,8.5)
	await shot("witness")
	game.select_mission(17)
	game.sim.player=game.sim.point("1")
	game.sim.use()
	game.sim.player=game.sim.point("3")-Vector2(2,1)
	await shot("lit")
	game.sim.time+=5
	await shot("dark")
	game.select_mission(22)
	game.sim.swap_tool()
	game.sim.begin_aim()
	game.sim.aim=(game.sim.point("8")-game.sim.player).limit_length(7.)
	await shot("pulse")
	game.sim.toss()
	for i in 40: game.sim.tick(1./60,Vector2.ZERO,true)
	await shot("disabled")
	game.select_mission(27)
	game.sim.player=game.sim.point("3")
	await shot("gates")
	game.sim.complete("1")
	game.sim.use()
	await shot("shortcut")
	game.select_mission(31)
	game.sim.phase=3
	game.sim.player=game.sim.point("4")
	game.sim.power(false)
	game.sim.complete("4")
	await shot("backup")
	for i in 190: game.sim.tick(1./60,Vector2.ZERO,true)
	game.sim.player=Vector2(15,21)
	await shot("runway")
	game.sim.outcome="caught"
	await shot("caught")
	for id in range(1,32):
		game.records[id]=13.5+id
		game.ranks[id]=id%4
		if id%3: game.medals[id]=true
	game.sim.phase=5
	game.sim.time=59.8
	game.sim.outcome="clear"
	game.best=44.5
	await shot("victory")
	game.directory()
	game.cursor=2
	await shot("medals")
	game.hud.pad=false
	game.cursor=29
	await shot("keys")
	game.toggle_directory()
