extends SceneTree

const Mode := PlayerProfile.GameMode
const Synth := preload("res://scripts/flow_synth.gd")
const STACK := [".....2....", "..1222...5", "..1166.555", "661166.444",
	"336655.441", "433355.211", "442233.221", "544223.266"]
var g
var folder := OS.get_environment("CAPTURE_DIR")


func _initialize() -> void:
	var home := OS.get_environment("XDG_DATA_HOME")
	if not home.begins_with("/tmp/lumina-check.") or not OS.get_user_data_dir().begins_with(home + "/"):
		push_error("Run tests/check.sh with disposable saves")
		quit(1)
		return
	run.call_deferred()


func run() -> void:
	g = load("res://scenes/main.tscn").instantiate()
	root.add_child(g)
	# Only the scripted key presses should change the mode or interrupt a capture.
	g.set_process_unhandled_input(false)
	g.board._rng.seed = 477
	g.vfx._rng.seed = 92
	if OS.get_environment("TIMING") == "1":
		await benchmark()
	elif folder.is_empty():
		for i in 3:
			await process_frame
		assert(not g._prisms.visible and not g._board_glass_rect.visible)
		assert(g._prisms.scale == Vector2.ONE and g._board_glass_rect.scale == Vector2.ONE)
		test_budget()
		test_synth()
		test_scoring()
		test_soft_drop()
		test_runs()
		await process_frame
		await process_frame
		assert(g.music._worker.is_started())
		assert(g.music.bpm > 0 and g.music.spectrum_bins.size() == 16)
	else:
		await review()
	g.queue_free()
	await process_frame
	# Allow the audio driver to retire the last playback before the test exits.
	OS.delay_msec(180)
	for i in 6:
		await process_frame
	print("LUMINA checks passed")
	quit()


func test_budget() -> void:
	var budget := FrameBudget.new()
	for i in 60:
		budget.sample(1.0 / 30)
	assert(budget.tier == 3)
	for i in 1300:
		budget.sample(1.0 / 60)
	assert(budget.tier == 0)
	for stamp in [1000, 17667, 51001, 86001, 121001]:
		budget.record_frame(stamp)
	budget.pause_recording()
	budget.record_frame(5000000)
	assert(budget._count == 4 and budget._misses == 2 and budget._longest == 2)
	assert("P99 35.0" in budget.readout)
	for tier in 4:
		g.vfx.set_detail(tier)
		g.bg.set_detail(tier)
		g._prisms.set_detail(tier)
		assert(g.bg._lights.mesh != null)
		assert(g._prisms._dust_count > 0)
		for i in 5:
			g.vfx.spawn_overdrive_burst(Vector2.ZERO)
		assert(g.vfx._p_count == VfxManager.LIMITS[tier])
		assert(g.bg._visible_motes == TranceBackground.COUNTS[tier])
		g.vfx.clear_all()
	g._apply_detail()


func test_synth() -> void:
	assert(FlowMusicEngine.queue_target(.010) == 7 * Synth.BLOCK)
	assert(FlowMusicEngine.queue_target(4096. / Synth.MIX_RATE) == 4096 + Synth.BLOCK)
	var synth := Synth.new()
	synth.target_flow = 1
	synth.rush = 1
	for realm in 10:
		synth.set_world(realm)
		for i in 128:
			synth._on_sequencer_step()
		synth.play_stage_unlock()
		synth.play_line_clear(4, 3, true, true)
		synth.mix_block()
		assert(synth._voices.size() <= 18)
		var peak := 0.0
		for sample in synth.output:
			assert(sample.is_finite())
			peak = maxf(peak, sample.length())
		assert(peak > .01)
	for i in 120:
		synth.mix_block()
	assert(synth._voices.is_empty())
	for frame in synth._sfx:
		assert(frame == Vector4.ZERO)
	synth.muted = true
	for i in 360:
		var before := synth.beat_position()
		synth.mix_block()
		var advanced := synth.beat_position() - before
		assert(absf(advanced - synth.bpm * Synth.BLOCK / Synth.MIX_RATE / 60.) < .00001)
	for sample in synth.output:
		assert(sample == Vector2.ZERO)
	assert(is_equal_approx(roundf(synth.bpm), 158.))
	synth.rush = 0.
	for i in 360:
		synth.mix_block()
	assert(is_equal_approx(roundf(synth.bpm), 142.))


# Six setup rows, then two wells that span the end of one bag and the start
# of the next. Drop J, Z, S, L, O, I, I in order without editing the stack.
const STREAK_STACK := [
	"11......33", "11......35", "22.555.555", "52.5116222",
	"52...16624", "55..333644", "664433.445", "566443.455",
	"551133.355", "451153.366", "442255.116", "344225.116",
	"332665.222", "336655.443",
]
const STREAK_X := [1, 5, 4, 2, 1, 4, 4]


func streak_fixture(board: LuminaBoard) -> void:
	board.hold_type = 2
	board.active_type = 5
	board.next_queue.assign([4, 3, 6, 1, 0, 0, 2, 4, 6, 3, 5, 1])
	board.score = 4450
	for i in STREAK_STACK.size():
		for x in 10:
			var id: String = STREAK_STACK[i][x]
			board.grid[10 + i][x] = -1 if id == "." else int(id)


func place_streak_piece(board: LuminaBoard, i: int) -> void:
	if i in [0, 1, 5, 6]:
		board.rotate_piece(1)
	var offset: int = STREAK_X[i] - board.active_pos.x
	for step in absi(offset):
		board.move_horizontal(signi(offset))
	if i == 5:
		board.activate_flow_overdrive()
	board.hard_drop()


func test_scoring() -> void:
	var board := LuminaBoard.new(477)
	var awards: Array[Dictionary] = []
	board.lines_cleared.connect(func(event: Dictionary): awards.append(event))
	for i in LuminaBoard.SCORE_STEPS.size():
		board.score = LuminaBoard.SCORE_STEPS[i] - 1
		assert(board.score_tier() == i)
		board.score += 1
		assert(board.score_tier() == i + 1)
	streak_fixture(board)
	for i in 7:
		var before := board.score
		var energy := board.concert_energy()
		var expected := board.streak_multiplier(true)
		place_streak_piece(board, i)
		assert(awards.size() == i + 1 and board.clear_streak() == i + 1)
		assert(board.streak_multiplier() == expected)
		assert(expected == [1., 1.5, 2., 2.5, 3., 3., 3.][i])
		assert(board.concert_energy() >= energy and board.concert_energy() <= 1.)
		assert(awards[i].points == [100, 225, 400, 781, 1875, 9844, 65625][i])
		assert(awards[i].stage_bonus == (1000 if i == 5 else 0))
		assert(board.score == before + awards[i].points + [18, 18, 20, 22, 24, 36, 36][i] + (1000 if i == 5 else 0))
	assert(awards.back().perfect_clear and awards.back().b2b and board.quads == 2)
	assert(board.level == 2 and board.lines == 14 and board.score_multiplier() == 1.75)
	var saved := board.serialize_state()
	board.reset()
	assert(board.best_streak == 0 and board.quads == 0 and board.concert_energy() == 0.)
	assert(board.deserialize_state(saved))
	assert(board.quads == 2 and board.best_streak == 7 and board.clear_streak() == 7)
	assert(board.hold() and board.clear_streak() == 7)
	board.hard_drop()
	assert(board.clear_streak() == 0 and board.best_streak == 7 and board.back_to_back == 2)
	assert(board.streak_multiplier() == 1. and board.score_multiplier() == 1.75)
	saved.erase("quads")
	saved.erase("best_streak")
	assert(board.deserialize_state(saved))
	assert(board.quads == 0 and board.best_streak == 7)
	board._evaluate_and_clear_lines(2) # No lines, even a T-spin breaks a streak.
	assert(board.clear_streak() == 0 and awards.back().points == 2000)
	assert(board.back_to_back == 2)
	board.reset(1, Mode.ZEN)
	board.combo = 3
	board._zen_purify_bottom_rows(8)
	assert(board.clear_streak() == 0 and board.quads == 0)

	# A regular single ends back-to-back even when it empties the board.
	board.reset()
	board.back_to_back = 1
	board.active_type = 0
	for x in 10:
		if x < 3 or x > 6:
			board.grid[23][x] = 1
	board.hard_drop()
	assert(board.back_to_back == 0 and board.quads == 0)
	assert(awards.back().perfect_clear and awards.back().points == 2100)

	# An imported stack can already contain completed rows.
	board.reset()
	for y in range(19, 24):
		board.grid[y].fill(2)
	board._evaluate_and_clear_lines(0)
	assert(awards.back().count == 5 and awards.back().points == 3100)
	assert(awards.back().label == "5 LINES" and board.quads == 1)


func test_soft_drop() -> void:
	for fps in [30, 60, 120]:
		var board := LuminaBoard.new(477)
		board.flow_charge = 1.0
		assert(board.activate_flow_overdrive())
		board.step(1.1, false)
		var y := board.active_pos.y
		board.step(1.0 / fps, true)
		assert(board.active_pos.y == y + 1)
		for i in fps / 2:
			board.step(1.0 / fps, true)
		assert(board.active_pos.y == y + 14)


func key_press(key: Key) -> void:
	var event := InputSetup._key(key)
	event.pressed = true
	g._unhandled_input(event)


func fixture() -> void:
	var board: LuminaBoard = g.board
	board.hold_type = 3
	board.next_queue.assign([1, 4, 5, 2, 3, 6, 0])
	board.active_type = 0
	board.active_rot = 1
	board.active_pos = Vector2i(4, 10)
	board.score = 28940
	board.stage_lines_progress = board.stage_lines_target - 4
	board.lines = 6
	board.flow_charge = .83
	board.flow_index = .61
	g.displayed_score = board.score
	for i in STACK.size():
		for x in 10:
			var id: String = STACK[i][x]
			board.grid[16 + i][x] = -1 if id == "." else int(id)


func test_runs() -> void:
	var board: LuminaBoard = g.board
	key_press(KEY_RIGHT)
	key_press(KEY_SPACE)
	assert(g.state == g.GameState.TITLE)
	key_press(KEY_LEFT)
	key_press(KEY_SPACE)
	assert(g.state == g.GameState.PLAYING and board.game_mode == Mode.TOURNAMENT)
	for i in 3:
		board.hard_drop()
	var pos := board.active_pos
	var queue := board.next_queue.duplicate()
	assert(g.resume_saved_game(Mode.TOURNAMENT))
	assert(board.active_pos == pos and board.next_queue == queue)
	g.start_new_game()
	fixture()
	assert(board.activate_flow_overdrive())
	board.hard_drop()
	assert(board.lines == 10 and board.level == 2 and board.active_type == 1)
	assert(g.vfx.finale_age == 0.)
	assert(g._prisms._fragments.size() == 40)
	g._process(1.0/60)
	assert(g.music.rush > 0. and g.bg.rush == g.music.rush)
	assert(g._prisms._used == 40 + 4 + 24 + 22)
	assert(g._prisms._batch.multimesh.visible_instance_count == g._prisms._used)
	assert(g.profile.unlocked_stages == 2 and g.profile.get_stage_rank(1) != "")
	var after := board.serialize_state()
	assert(g.resume_saved_game(Mode.TOURNAMENT))
	assert(g.bg.get_active_world() == 1 and board.overdrive_active)
	assert(board.grid == after.grid and board.score == after.score)
	assert(board.best_streak == 1 and board.quads == 1 and board.clear_streak() == 1)
	assert(g.vfx.finale_age == VfxManager.FINALE_SECONDS)
	assert(board.next_queue == after.next_queue and board.active_pos == Vector2i(3, 2))
	assert(board.active_type == 1 and not board.hold_used_this_turn)
	key_press(KEY_ESCAPE)
	assert(g.state == g.GameState.PAUSED)
	for i in 7:
		key_press(KEY_DOWN)
	key_press(KEY_ENTER)
	assert(g.bg.reduced_motion and g.vfx.reduced_motion)
	g.bg._process(.1)
	assert(not g.bg._lights.visible and g._prisms._fragments.is_empty())
	g.vfx.spawn_overdrive_burst(Vector2.ZERO)
	assert(g.vfx._p_count == 0 and g.vfx._shock_rings.is_empty())
	key_press(KEY_DOWN)
	for i in FrameBudget.DETAIL.size():
		if g._fixed_detail == 0:
			break
		key_press(KEY_ENTER)
	key_press(KEY_RIGHT)
	assert(g._fixed_detail == 1 and g.budget.tier == 1)
	key_press(KEY_LEFT)
	key_press(KEY_LEFT)
	assert(g._fixed_detail == -1 and g.profile.pref_detail == -1)
	key_press(KEY_LEFT)
	assert(g._fixed_detail == 3 and g.vfx._limit == VfxManager.LIMITS[3])
	key_press(KEY_ESCAPE)
	assert(g.state == g.GameState.PLAYING)
	g.return_to_title()
	assert(g.title_resume_selected)
	for mode in [Mode.INFINITE, Mode.BLITZ, Mode.ZEN]:
		g.selected_mode = mode
		g.start_new_game()
		assert(board.hold())
		assert(board.rotate_piece(1))
		board.hard_drop()
		g.return_to_title()
		assert(g.resume_saved_game(mode) and board.game_mode == mode)
	var disk := PlayerProfile.new()
	disk.load_profile()
	for mode in 4:
		assert(disk.has_autosave(mode))
	assert(disk.unlocked_stages == 2 and disk.pref_reduced_motion and disk.pref_detail == 3)
	assert(g.resume_saved_game(Mode.BLITZ))
	board.blitz_time_left = .01
	board.step(.1, false)
	assert(g.state == g.GameState.GAME_OVER and not g.profile.has_autosave(Mode.BLITZ))
	key_press(KEY_ESCAPE)
	g.profile.unlocked_stages = 10
	g.selected_start_level = 10
	g.selected_mode = Mode.TOURNAMENT
	g.start_new_game()
	fixture()
	board.hard_drop()
	assert(g.state == g.GameState.VICTORY and g.profile.tournament_champion)
	g._process(.016)
	assert(g.vfx.visible and g.vfx.on_results and g.bg.finale_age < VfxManager.FINALE_SECONDS)
	disk.load_profile()
	assert(disk.tournament_champion and disk.best_tournament_score == board.score)
	assert(g.resume_saved_game(Mode.TOURNAMENT) and g.state == g.GameState.VICTORY)
	key_press(KEY_DOWN)
	key_press(KEY_ENTER)
	assert(g.state == g.GameState.TITLE and not g.profile.has_autosave(Mode.TOURNAMENT))


func shot(id: String) -> void:
	for i in 3:
		await process_frame
	await RenderingServer.frame_post_draw
	var frame := preload("res://tests/capture.gd").display_frame(root)
	assert(frame.save_png(folder.path_join(id + ".png")) == OK)
	print(id, "  ", frame.get_size(), "  ", FrameBudget.DETAIL[g.budget.tier],
			"  calls ", Performance.get_monitor(Performance.RENDER_TOTAL_DRAW_CALLS_IN_FRAME))


func review() -> void:
	var board: LuminaBoard = g.board
	for i in 6:
		await process_frame
	await shot("01-title")
	g.selected_mode = Mode.TOURNAMENT
	g.start_new_game()
	fixture()
	if OS.get_environment("QUALITY") == "auto":
		# No capture/readback during automatic tier selection.
		for i in 150:
			await process_frame
		print("Automatic after 150 gameplay frames   ", FrameBudget.DETAIL[g.budget.tier])
		fixture()
		await shot("02-automatic")
		board.activate_flow_overdrive()
		board.hard_drop()
		await shot("03-four")
		await create_timer(.45).timeout
		await shot("04-transition")
		return
	await shot("02-board")
	assert(board.activate_flow_overdrive())
	board.hard_drop()
	assert(board.lines == 10 and board.level == 2 and g.bg.is_transitioning)
	await shot("03-four")
	for i in 25:
		await process_frame
	await shot("04-transition")
	key_press(KEY_ESCAPE)
	for i in 8:
		key_press(KEY_DOWN)
	await shot("05-pause")
	g.return_to_title()
	await shot("06-resume")
	g._step_title_stage(-1)
	await shot("07-locked")
	g.profile.unlocked_stages = 10
	for i in 10:
		g.selected_mode = [Mode.TOURNAMENT, Mode.INFINITE, Mode.BLITZ, Mode.ZEN][i % 4]
		g.selected_start_level = i + 1
		g.start_new_game()
		g.bg.set_world(i, true)
		fixture()
		await shot("realm-%02d" % (i + 1))
	g.selected_mode = Mode.TOURNAMENT
	g.start_new_game()
	fixture()
	board.hard_drop()
	assert(g.state == g.GameState.VICTORY)
	await shot("08-victory")
	key_press(KEY_ENTER)
	assert(board.tournament_victory_lap)
	g.selected_mode = Mode.BLITZ
	g.start_new_game()
	fixture()
	board.blitz_time_left = .01
	await shot("09-results")
	g.return_to_title()
	g.selected_mode = Mode.TOURNAMENT
	g._sync_title_selection_to_mode(true)
	await shot("10-champion")
	g.selected_start_level = 1
	g.start_new_game()
	g.bg.set_world(0, true)
	fixture()
	board.score = 1234567890
	g.displayed_score = board.score
	key_press(KEY_ESCAPE)
	for i in 7:
		key_press(KEY_DOWN)
	key_press(KEY_ENTER)
	key_press(KEY_ESCAPE)
	board.activate_flow_overdrive()
	board.hard_drop()
	assert(g.state == g.GameState.PLAYING and g.vfx.reduced_motion)
	await shot("11-reduced")
	key_press(KEY_ESCAPE)
	for i in 7:
		key_press(KEY_DOWN)
	key_press(KEY_ENTER)
	key_press(KEY_ESCAPE)
	g.profile.best_tournament_score = 0
	g.start_new_game()
	streak_fixture(board)
	g.displayed_score = board.score
	for i in 7:
		place_streak_piece(board, i)
		for frame in 35:
			await process_frame
		if i == 2:
			await shot("12-streak")
		if i == 4:
			await shot("13-max")
	assert(board.best_streak == 7 and board.quads == 2)
	await shot("14-perfect-quad")
	board.hard_drop()
	for frame in 125:
		await process_frame
	await shot("15-recovery")
	g.start_new_game()
	board.active_type = 1
	for y in [22, 23]:
		for x in 10:
			if x != 4 and x != 5:
				board.grid[y][x] = 2
	board.hard_drop()
	await shot("16-perfect-double")


# With fixed simulation steps, both windows span the same action even on
# slower renderers. Use QUALITY=auto to check real-time pacing separately.
func benchmark() -> void:
	for i in 11:
		await process_frame
	g.start_new_game()
	if OS.get_environment("SHOWCASE") == "streak":
		await benchmark_streak()
		return
	fixture()
	for i in 5:
		await process_frame
	if OS.get_environment("QUALITY") == "auto":
		for i in 180:
			await process_frame
		fixture()
	await sample("Board")
	g.board.activate_flow_overdrive()
	g.board.hard_drop()
	await sample("Four lines and realm change")
	assert(g.board.lines == 10)
	if OS.get_environment("QUALITY") == "auto":
		for i in 180:
			await process_frame
		g.budget.pause_recording()
		print("First gameplay interval   %.2f ms" % (g.budget._history[0] / 1000.0))
		print(g.budget.readout)
		print(g.budget.run_readout)


func benchmark_streak() -> void:
	# Include the whole lock (input, scoring, save and effects) in each window.
	var board: LuminaBoard = g.board
	streak_fixture(board)
	g.displayed_score = board.score
	var audio: AudioStreamGeneratorPlayback = g.music._playback
	var skips := audio.get_skips()
	for i in 90:
		await process_frame
	for i in 7:
		var start := Time.get_ticks_usec()
		place_streak_piece(board, i)
		var lock_us := Time.get_ticks_usec() - start
		var worst := 0
		for frame in 36:
			await process_frame
			var now := Time.get_ticks_usec()
			worst = maxi(worst, now - start)
			start = now
		print("Streak %d   %s   lock %.2f ms   worst %.2f ms   audio skips %d" % [
			i + 1, FrameBudget.DETAIL[g.budget.tier], lock_us / 1000., worst / 1000., audio.get_skips() - skips])
	assert(board.quads == 2 and board.clear_streak() == 7 and board.lines == 14)
	for i in 120:
		await process_frame
	g.budget.pause_recording()
	print(g.budget.readout)
	print(g.budget.run_readout)
	print("Audio skips during streak run   ", audio.get_skips() - skips)


func sample(label: String) -> void:
	var times := PackedInt64Array()
	for i in 24:
		var stamp := Time.get_ticks_usec()
		await process_frame
		times.append(Time.get_ticks_usec() - stamp)
	times.sort()
	print("%s   %s   24 frames   median %.2f ms   worst %.2f ms" % [
		label, FrameBudget.DETAIL[g.budget.tier], (times[11] + times[12]) / 2000.0, times[-1] / 1000.0])
