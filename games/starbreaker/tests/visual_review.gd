extends SceneTree

## Capture one simulation state under the actual automatic, full and minimum
## rendering settings. Real-time intervals here include GPU readback stalls.
func _initialize() -> void:
	_run.call_deferred()


func _run() -> void:
	var output := OS.get_environment("CAPTURE_DIR")
	if not OS.get_user_data_dir().begins_with("/tmp/starbreaker-check.") or output.is_empty():
		printerr("Use CAPTURE_DIR=<directory> VISUAL_REVIEW=1 ./tests/check.sh")
		quit(1)
		return
	var game = load("res://scenes/main.tscn").instantiate()
	root.add_child(game)
	game.arena._rng.seed = 477
	game.vfx._rng.seed = 8300
	assert(game.bg._fixed_detail < 0)
	for i in 22:
		await process_frame
	for scene in ["opening", "crossfire", "arsenal_mayhem", "combat_singularity"]:
		if scene == "opening":
			game._launch_selected_sortie()
		elif scene == "crossfire":
			# Reproduce a quick clear after the first field refit.
			game.arena.wave_index = 4
			game.arena.wave_timer = 1.5
			game.arena.enemies.clear()
			game.arena._update_wave_director(0.0)
			Input.action_press("focus_mode")
		else:
			game._setup_showcase_scene(scene)
		game.bg.set_sector(game.arena.sector_index, true)
		game.arena.invuln_timer = 100.0
		var start: float = game._ui_time
		var duration := 1.65 if scene == "opening" else 1.25
		if scene == "crossfire":
			duration = 2.55
		while game._ui_time - start < duration:
			await process_frame
		game.set_process(false)
		var automatic: int = game.bg.budget.tier
		var bounds: Rect2 = game.arena.arena_rect
		for setting in ["auto", "full", "minimum"]:
			var tier := automatic if setting == "auto" else (0 if setting == "full" else 3)
			game.bg.budget.tier = tier
			game.bg._apply_quality()
			game.bg.sync_frame(0.0, Vector2(game._view_w, game._view_h), WorldRenderer3D.MODE_COMBAT,
				game.arena, game.profile, game._ui_time, game._ui_offset_x, game._shake_offset)
			for i in 3:
				await process_frame
			await RenderingServer.frame_post_draw
			assert(bounds == game.arena.arena_rect)
			var cockpit: Vector2 = game.bg.camera.unproject_position(game.bg._player_mi.global_position)
			assert(cockpit.distance_to(game.arena.player_pos + game._shake_offset) < 1.0)
			var frame := preload("res://tests/capture.gd").display_frame(root)
			print(scene, " ", setting, " ", frame.get_size(), " scale ", root.scaling_3d_scale, " tier ", tier)
			var err := frame.save_png(output.path_join(scene + "_" + setting + ".png"))
			assert(err == OK)
		game.bg.budget.tier = automatic
		game.bg._apply_quality()
		Input.action_release("focus_mode")
		game.set_process(true)
	print("Checked visual tiers")
	game.queue_free()
	for i in 5:
		await process_frame
	OS.delay_msec(120)
	quit()
