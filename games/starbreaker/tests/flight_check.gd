extends SceneTree

## Use a temporary user directory. Showcase scenes deliberately change progression.
const SECTORS := [
	"combat_vulcan", "dynamic_windmill", "boss_abyssal", "boss_lithos",
	"arsenal_mayhem", "combat_boss", "arsenal_xeno", "combat_aurora",
	"boss_matrix", "combat_singularity"
]


func _initialize() -> void:
	_run.call_deferred()


func _run() -> void:
	if not OS.get_user_data_dir().begins_with("/tmp/starbreaker-check."):
		printerr("Run tests/check.sh to isolate the test profile.")
		quit(1)
		return
	var budget := FrameBudget.new()
	for i in 16:
		budget.sample(1.0 / 30.0)
	assert(budget.tier == 1)
	for i in 100:
		budget.sample(1.0 / 25.0)
	assert(budget.tier == 3)
	for i in 1800:
		budget.sample(1.0 / 60.0)
	assert(budget.tier == 0)
	# A stale outlier should roll off and time spent paused should be excluded.
	budget.record_frame(1)
	budget.record_frame(50001)
	for i in 600:
		budget.record_frame(60001 + i * 10000)
	budget.pause_recording()
	budget.record_frame(18000000)
	budget.record_frame(18010000)
	budget.pause_recording()
	assert(budget.readout.contains("600 FRAMES") and budget.readout.contains("100.0 FPS"))
	assert(budget.readout.contains("WORST 10.0 ms"))
	assert(budget.sortie_readout.contains("1 / 602 OVER"))
	assert(budget.sortie_readout.contains("WORST 50.0 ms"))
	budget.reset_history()
	assert(budget.readout.is_empty() and budget.sortie_readout.is_empty())
	for tick in [1, 33335, 70000, 110000]:
		budget.record_frame(tick)
	budget.pause_recording()
	assert(budget.sortie_readout.contains("2 / 3 OVER") and budget.sortie_readout.contains("LONGEST RUN 2"))
	assert(WorldRenderer3D.CHARTS.size() == GameData.SECTOR_COUNT + 2)
	for art in WorldRenderer3D.CHARTS:
		assert(art.get_width() >= 1280 and art.get_height() >= 960)
	var game = load("res://scenes/main.tscn").instantiate()
	root.add_child(game)
	var frames := maxi(6, int(OS.get_environment("FRAMES_PER_SECTOR")))
	var captures := OS.get_environment("CAPTURE_DIR")
	var headless := DisplayServer.get_name() == "headless"
	var times := PackedFloat64Array()
	var previous := Time.get_ticks_usec()
	var calls := 0
	game.arena._rng.seed = 477
	game.vfx._rng.seed = 8300
	for scene in ["start", "title", "hangar", "hangar_titan", "pause", "debrief"] + SECTORS:
		if scene != "start":
			game._setup_showcase_scene(scene)
		var flight := SECTORS.has(scene)
		if flight:
			assert(game.arena.sector_index == SECTORS.find(scene))
			game.bg.set_sector(game.arena.sector_index, true)
			game.arena.invuln_timer = 90.0
		for i in (frames if flight else 6):
			await process_frame
			if flight and i == 5:
				game.arena.trigger_phase_dash(Vector2.RIGHT)
			if flight and i == 40:
				game.arena.overdrive_charge = 100
				game.arena.trigger_overdrive()
			if flight and i == 120:
				game.arena.cycle_primary_weapon()
			var now := Time.get_ticks_usec()
			if flight and i > 2:
				times.append((now - previous) / 1000.0)
				calls = maxi(calls, int(Performance.get_monitor(Performance.RENDER_TOTAL_DRAW_CALLS_IN_FRAME)))
			previous = now
		if not headless and not captures.is_empty():
			await RenderingServer.frame_post_draw
			_capture(captures, scene)
		print("Checked ", scene)
	times.sort()
	print("Mode ", "CPU only" if headless else RenderingServer.get_video_adapter_name(),
		" | frames ", times.size(), " | median %.2f ms | p99 %.2f ms | worst %.2f ms | peak calls %d" %
		[times[times.size() / 2], times[int(times.size() * 0.99)], times[-1], calls])
	var bounds: Rect2 = game.arena.arena_rect
	Input.action_press("focus_mode")
	for tier in [1, 2, 3, 0]:
		game.bg.budget.tier = tier
		game.bg._apply_quality()
		for i in 3:
			await process_frame
		assert(is_equal_approx(root.scaling_3d_scale, FrameBudget.SCALE[tier]))
		assert(game.arena.arena_rect == bounds and game.arena.is_focusing)
		assert(root.msaa_3d == Viewport.MSAA_4X)
		assert(game.bg._motes.multimesh.visible_instance_count > 0)
		assert(game.bg._canyon_mm.visible_instance_count > 0)
		assert(game.bg._contrails.visible_instance_count <= WorldRenderer3D.POOL_ENEMIES * 2)
		if tier == 3 and not headless and not captures.is_empty():
			await RenderingServer.frame_post_draw
			_capture(captures, "minimum_scale")
	Input.action_release("focus_mode")
	Input.action_press("pause_game")
	await process_frame
	await process_frame
	Input.action_release("pause_game")
	assert(game.state == game.GameState.PAUSED and not game.bg.budget.readout.is_empty())
	if not headless and not captures.is_empty():
		await RenderingServer.frame_post_draw
		_capture(captures, "flight_stats")
	await _check_flight_controls(game, captures if not headless else "")
	print("Checked adaptive rendering and pause")
	game.queue_free()
	for i in 3:
		await process_frame
	OS.delay_msec(100)
	quit()


func _capture(directory: String, scene: String) -> void:
	var err := preload("res://tests/capture.gd").display_frame(root).save_png(directory.path_join(scene + ".png"))
	assert(err == OK)


func _press(action: String) -> void:
	# Capture callers may have resumed at frame_post_draw, after input polling.
	await process_frame
	Input.action_press(action)
	await process_frame
	await process_frame
	Input.action_release(action)
	await process_frame


func _check_flight_controls(game, captures: String) -> void:
	game._showcase_autopilot = false
	game.selected_mode = GameData.GameMode.CAMPAIGN
	game.selected_sector_1based = 1
	game.title_use_resume = false
	game._launch_selected_sortie()
	var arena: CombatArena = game.arena
	var select := InputEventJoypadButton.new()
	select.button_index = JOY_BUTTON_BACK
	select.pressed = true
	assert(select.is_action_pressed("chrono") and not select.is_action_pressed("cycle_weapon"))
	await _press("chrono")
	assert(arena.chrono_timer > 2.8)
	arena.wave_index = 3
	arena._update_wave_director(1.0)
	var pending := arena.refit_offers.duplicate()
	var remaining := arena.chrono_timer
	assert(pending.size() == 3)
	await _press("confirm_ui")
	assert(arena.refit_offers == pending and remaining == arena.chrono_timer)
	await _press("pause_game")
	assert(game.state == game.GameState.PAUSED)
	game._exit_sortie_to_title(true)
	game._launch_selected_sortie()
	assert(arena.refit_offers == pending and is_equal_approx(remaining, arena.chrono_timer))
	game._refit_unlock_time = 0.0
	await _press("ui_nav_left")
	assert(game._refit_cursor == 2)
	if not captures.is_empty():
		await RenderingServer.frame_post_draw
		_capture(captures, "field_refit")
	await _press("confirm_ui")
	assert(arena.refits.size() == 1 and arena.refits[0] == pending[2])
	assert(arena.wave_index == 4)
	for i in 10:
		await process_frame
	assert(arena.chrono_timer > 0.0 and game.bg._chrono_blend > 0.7)
	if not captures.is_empty():
		await RenderingServer.frame_post_draw
		_capture(captures, "chrono")
	arena.wave_index = 8
	arena._update_wave_director(10.0)
	assert(arena.refit_offers.size() == 3)
	var second := arena.refit_offers[1]
	game._refit_unlock_time = 0.0
	game._handle_touch_action("refit", 1)
	assert(arena.refits.size() == 2 and arena.refits[1] == second)
	print("Checked controller bindings, refit input, pause and resume")
	arena._on_boss_defeated()
	game._save_checkpoint(false)
	game._exit_sortie_to_title(true)
	game._launch_selected_sortie()
	for i in 20:
		await process_frame
	assert(arena.systems.routes.size() == 2 and arena.sector_index == 1)
	arena.systems.routes.assign([FlightCatalog.Route.PORT, FlightCatalog.Route.MARKET])
	game._refit_unlock_time = 0
	await _press("ui_nav_right")
	await _press("confirm_ui")
	assert(arena.systems.market_open and game._refit_cursor == 0)
	arena.run_shards_collected = 22
	game._refit_unlock_time = 0
	await _press("ui_nav_down")
	await _press("confirm_ui")
	assert(arena.systems.prototype == 1 and arena.run_shards_collected == 2)
	game._exit_sortie_to_title(true)
	game._open_hangar(true)
	var north := InputEventJoypadButton.new()
	north.button_index = JOY_BUTTON_Y
	north.pressed = true
	game._input_hangar(north)
	assert(game.lab.tab == 1)
	game._handle_touch_action("lab_tab", 2)
	game._handle_touch_action("lab_item", 10)
	assert(game.lab.tab == 2 and game.profile.trail == 0)
	game._input_hangar(north)
	assert(game.lab.tab == 3)
	game._handle_touch_action("lab_item", 19)
	assert(game.lab.cursor == 19)
	game._input_hangar(north)
	assert(game.lab.tab == 0)
	game.selected_mode = GameData.GameMode.DAILY
	game.title_use_resume = false
	var difficulty: int = game.profile.pref_difficulty
	game._handle_touch_action("title_diff", 1)
	assert(game.profile.pref_difficulty == difficulty)
	game._launch_selected_sortie()
	var bank: int = game.profile.aether_shards
	arena.run_shards_collected = 1234
	arena._on_boss_defeated()
	arena._advance_after_sector_clear()
	assert(game.profile.aether_shards == bank + 120 and game.state == game.GameState.VICTORY)
	assert(not game.profile.has_autosave(GameData.GameMode.DAILY))
	print("Checked route and market controls, Hangar tabs, and daily debrief")
