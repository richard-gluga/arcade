extends Node2D

## LUMINA's board stays at display resolution at every detail level.
var _prisms := preload("res://scripts/prism_stage.gd").new()
const FONT := preload("res://art/fonts/display.tres")
const INK := Color("071126")
const PEARL := Color("f4fbff")
const MUTED := Color("b4c8de")
const GOLD := Color("ffda87")
var budget := FrameBudget.new()
var _fixed_detail := -1
var _last_state := -1
var _save_after_spawn := false

enum GameState {
	TITLE,
	PLAYING,
	PAUSED,
	VICTORY,
	GAME_OVER,
}

const BASE_W: float = 1280.0
const BASE_H: float = 960.0
const CELL_SIZE: float = 40.0
const BOARD_W: float = LuminaBoard.COLS * CELL_SIZE          # 400 px
const BOARD_H: float = LuminaBoard.VISIBLE_ROWS * CELL_SIZE  # 800 px

const DAS_DELAY: float = 0.115
const ARR_INTERVAL: float = 0.022
const AUTOSAVE_INTERVAL_SEC: float = 12.0
const AUTOSAVE_PIECE_INTERVAL: int = 3

var state: int = GameState.TITLE
var profile: PlayerProfile
var board: LuminaBoard
var bg: TranceBackground
var music: FlowMusicEngine
var vfx: VfxManager

var _board_glass_rect: ColorRect
var _board_glass_mat: ShaderMaterial

# Dynamic viewport dimensions (1280x960 on 4:3 handheld; ~1707x960 when docked to 16:9 1080p TV!)
var _view_w: float = BASE_W
var _view_h: float = BASE_H
var _ui_offset_x: float = 0.0

var selected_mode: int = PlayerProfile.GameMode.TOURNAMENT
var selected_start_level: int = 1
var title_resume_selected: bool = false
var displayed_score: float = 0.0
var _boost_timer := 0.
var auto_advance_worlds: bool = true
var show_ghost: bool = true
var gyro_enabled: bool = true
var haptics_enabled: bool = true
var game_over_title: String = "TRANSCENDENCE COMPLETE"
var new_record_achieved: bool = false

# 6-Axis Gyroscope / Accelerometer auto-centering holographic tilt vector (-1..1)
var _gyro_tilt: Vector2 = Vector2.ZERO
var _accel_baseline: Vector3 = Vector3(0.0, -9.8, 0.0)
var _accel_initialized: bool = false

# Auto-save state & HUD badge animation
var _locks_since_autosave: int = 0
var _autosave_clock: float = 0.0
var _autosave_badge_timer: float = 0.0

# DAS / ARR lateral auto-shift state
var _move_dir: int = 0
var _das_timer: float = 0.0
var _arr_timer: float = 0.0

# Unconditionally stable bounded board micro-impulse & trauma shake
var _shake_offset: Vector2 = Vector2.ZERO
var _nudge_offset: Vector2 = Vector2.ZERO
var _shake_trauma: float = 0.0
var _hold_pop_anim: float = 0.0
var _lock_reject_anim: float = 0.0
var _beat_glow: float = 0.0
var _strike := Vector3.ZERO
var _ui_time: float = 0.0
var _danger_level: float = 0.0
var _pause_selection: int = 0
var _victory_selection: int = 0
var _last_blitz_sec_tick: int = -1

var _afterimages: Array[Dictionary] = []

const PAUSE_ITEMS: Array[String] = [
	"RESUME FLOW",
	"SWITCH UNLOCKED REALM",
	"AUTO-REALM PROGRESSION",
	"GHOST PIECE GUIDE",
	"GYRO PARALLAX",
	"TACTILE HAPTICS",
	"SYNTH AUDIO",
	"REDUCED MOTION",
	"EFFECT DETAIL",
	"START FRESH RUN (OVERWRITE SAVE)",
	"SAVE & EXIT TO TITLE",
]

const VICTORY_ITEMS: Array[String] = [
	"CONTINUE ENDLESS VICTORY LAP",
	"FINISH RUN & RETURN TO TITLE",
]


func _board_origin() -> Vector2:
	return Vector2(440.0 + _ui_offset_x, 96.0)


func _update_viewport_metrics() -> void:
	var vp := get_viewport_rect().size
	if vp.x >= 200.0 and vp.y >= 200.0:
		_view_w = vp.x
		_view_h = vp.y
	else:
		_view_w = BASE_W
		_view_h = BASE_H
	_ui_offset_x = (_view_w - BASE_W) * 0.5


func _ready() -> void:
	get_tree().set_auto_accept_quit(false)
	_update_viewport_metrics()

	profile = PlayerProfile.new()
	profile.load_profile()
	_fixed_detail = profile.pref_detail
	var cpu_vulkan := DisplayServer.get_name() != "headless" and RenderingServer.get_video_adapter_type() == RenderingDevice.DEVICE_TYPE_CPU
	for arg in OS.get_cmdline_user_args():
		if arg.begins_with("--quality="):
			var q_raw := arg.trim_prefix("--quality=").to_lower()
			if q_raw == "debug" or q_raw == "fast":
				_fixed_detail = 3 if cpu_vulkan else 2
			else:
				_fixed_detail = FrameBudget.DETAIL.find(q_raw.capitalize())
	if _fixed_detail >= 0:
		budget.tier = _fixed_detail
	Engine.max_fps = 60
	InputSetup.configure()

	selected_mode = profile.pref_last_mode
	auto_advance_worlds = profile.pref_auto_advance_worlds
	show_ghost = profile.pref_show_ghost
	gyro_enabled = profile.pref_gyro_parallax
	haptics_enabled = profile.pref_haptics
	selected_start_level = clampi(profile.unlocked_stages, 1, TranceBackground.WORLD_COUNT)


	bg = TranceBackground.new()
	bg.z_index = -10
	bg.reduced_motion = profile.pref_reduced_motion
	add_child(bg)
	# Software Vulkan on Linux can block a second refresh during presentation.
	# Pace it with the frame limiter. Hardware rendering retains project VSync.
	if bg.software_renderer and OS.get_name() == "Linux":
		DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_DISABLED)

	_setup_board_glass()
	_prisms.z_index = -1
	add_child(_prisms)
	_sync_occlusion()
	get_viewport().size_changed.connect(_sync_occlusion)

	music = FlowMusicEngine.new()
	music.muted = profile.pref_audio_muted
	add_child(music)
	music.beat_hit.connect(_on_music_beat)

	vfx = VfxManager.new()
	vfx.z_index = 5
	add_child(vfx)
	_apply_detail()

	board = LuminaBoard.new()
	_connect_board_signals()

	_sync_title_selection_to_mode(true)
	music.target_flow = 0.50


func _notification(what: int) -> void:
	if what == NOTIFICATION_APPLICATION_PAUSED or what == NOTIFICATION_APPLICATION_FOCUS_OUT:
		if state == GameState.PLAYING:
			_trigger_autosave(true)
			if what == NOTIFICATION_APPLICATION_PAUSED:
				_pause_selection = 0
				state = GameState.PAUSED
		elif state == GameState.PAUSED or state == GameState.VICTORY:
			_trigger_autosave(false)
	elif what == NOTIFICATION_WM_GO_BACK_REQUEST:
		if state == GameState.PLAYING:
			_pause_selection = 0
			state = GameState.PAUSED
			_trigger_autosave(true)
		elif state == GameState.PAUSED:
			return_to_title()
	elif what == NOTIFICATION_WM_CLOSE_REQUEST:
		if state == GameState.PLAYING or state == GameState.PAUSED or state == GameState.VICTORY:
			_trigger_autosave(false)
		else:
			_persist_preferences()
		get_tree().quit()


func _persist_preferences() -> void:
	if profile == null:
		return
	profile.pref_last_mode = selected_mode
	profile.pref_auto_advance_worlds = auto_advance_worlds
	profile.pref_show_ghost = show_ghost
	profile.pref_gyro_parallax = gyro_enabled
	profile.pref_haptics = haptics_enabled
	if music != null:
		profile.pref_audio_muted = music.muted
	profile.save_profile()


func _pulse_haptics(duration_ms: int, strength: float = 0.5) -> void:
	if not haptics_enabled:
		return
	duration_ms = clampi(duration_ms, 15, 45)
	var amp := clampf(strength, 0.1, 1.0)
	if OS.has_feature("android") or OS.has_feature("mobile"):
		Input.vibrate_handheld(duration_ms, amp)
	# Also drive connected Bluetooth 5.3 controllers when docked to a TV
	for pad_id in Input.get_connected_joypads():
		Input.start_joy_vibration(pad_id, amp * 0.65, amp, float(duration_ms) / 1000.0)


func _update_gyro_parallax(delta: float) -> void:
	if not gyro_enabled or bg.reduced_motion:
		_gyro_tilt = _gyro_tilt.lerp(Vector2.ZERO, clampf(delta * 8.0, 0.0, 1.0))
		bg.gyro_tilt = _gyro_tilt
		return

	var gyro := Input.get_gyroscope()
	var accel := Input.get_accelerometer()
	var has_sensor := (gyro.length_squared() > 0.0001) or (accel.length_squared() > 0.1)

	if has_sensor:
		if not _accel_initialized and accel.length_squared() > 0.1:
			_accel_baseline = accel
			_accel_initialized = true
		elif accel.length_squared() > 0.1:
			# Slow auto-centering baseline so any comfortable hand posture stays centered
			_accel_baseline = _accel_baseline.lerp(accel, clampf(delta * 0.65, 0.0, 1.0))

		var rel_accel := (accel - _accel_baseline) * 0.16
		var target_tilt := Vector2(
			clampf(rel_accel.x + gyro.y * 0.35, -1.0, 1.0),
			clampf(-rel_accel.y + gyro.x * 0.35, -1.0, 1.0)
		)
		_gyro_tilt = _gyro_tilt.lerp(target_tilt, clampf(delta * 10.0, 0.0, 1.0))
	else:
		# Desktop fallback: gentle harmonic breathing + subtle sympathetic lean toward active piece
		var piece_bias_x := 0.0
		if state == GameState.PLAYING and board.active_type != TetrominoData.PieceType.NONE:
			piece_bias_x = ((float(board.active_pos.x) - 3.5) / 5.0) * 0.22
		var desktop_tilt := Vector2(
			sin(_ui_time * 0.65) * 0.16 + piece_bias_x,
			cos(_ui_time * 0.52) * 0.14
		)
		_gyro_tilt = _gyro_tilt.lerp(desktop_tilt, clampf(delta * 4.0, 0.0, 1.0))

	bg.gyro_tilt = _gyro_tilt


func _trigger_autosave(show_badge: bool = true) -> void:
	if profile == null or board == null:
		return
	_locks_since_autosave = 0
	_autosave_clock = 0.0
	if not board.is_game_over and (state == GameState.PLAYING or state == GameState.PAUSED or state == GameState.VICTORY):
		if profile.save_active_session(board, bg.get_active_world()):
			if show_badge:
				_autosave_badge_timer = 1.65
	_persist_preferences()


func _sync_title_selection_to_mode(instant_bg: bool = false) -> void:
	if profile.has_autosave(selected_mode):
		title_resume_selected = true
		var summary := profile.get_autosave_summary(selected_mode)
		var saved_w := posmod(int(summary.get("world_index", 0)), TranceBackground.WORLD_COUNT)
		bg.set_world(saved_w, instant_bg)
		music.set_world(saved_w)
	else:
		title_resume_selected = false
		if not profile.is_stage_unlocked(selected_start_level):
			selected_start_level = clampi(profile.unlocked_stages, 1, TranceBackground.WORLD_COUNT)
		var w := posmod(selected_start_level - 1, TranceBackground.WORLD_COUNT)
		bg.set_world(w, instant_bg)
		music.set_world(w)


func _sync_occlusion() -> void:
	_update_viewport_metrics()
	# Inset past the largest camera shake so the skipped region stays covered.
	bg.set_opaque_board(Rect2(_board_origin(), Vector2(BOARD_W, BOARD_H)).grow(-16))


func _setup_board_glass() -> void:
	_board_glass_rect = ColorRect.new()
	_board_glass_rect.z_index = -1
	_board_glass_rect.position = _board_origin() - Vector2(32, 20)
	_board_glass_rect.size = Vector2(BOARD_W + 64, BOARD_H + 40)
	_board_glass_rect.mouse_filter = Control.MOUSE_FILTER_IGNORE

	var bshader: Shader = load("res://shaders/board_glass.gdshader")
	_board_glass_mat = ShaderMaterial.new()
	_board_glass_mat.shader = bshader
	_board_glass_rect.material = _board_glass_mat
	add_child(_board_glass_rect)


func _record_afterimage() -> void:
	if bg.reduced_motion or board.active_type == TetrominoData.PieceType.NONE:
		return
	if _afterimages.size() >= 6:
		_afterimages.pop_front()
	_afterimages.append({
		"cells": board.get_active_world_cells().duplicate(),
		"type": board.active_type,
		"age": 0.0,
		"dur": 0.095,
	})


func _connect_board_signals() -> void:
	board.piece_moved.connect(func(dir: int) -> void:
		_prisms.move(dir)
		music.play_move(dir)
	)
	board.piece_rotated.connect(func(cw: bool, kick: int) -> void:
		_prisms.turn(cw)
		music.play_rotate(cw)
		var p_col := TetrominoData.get_color(board.active_type, board.flow_index)
		var center := _get_active_piece_screen_center()
		vfx.spawn_rotation_sparks(center, CELL_SIZE * 1.15, cw, kick > 0, p_col)
		if kick > 0:
			_pulse_haptics(14, 0.30)
	)
	board.piece_soft_dropped.connect(func() -> void:
		music.play_soft_drop()
	)
	board.piece_hard_dropped.connect(func(from_y: int, to_y: int, p_type: int, cells: Array) -> void:
		music.play_hard_drop()
		var col := TetrominoData.get_color(p_type, board.flow_index)
		vfx.spawn_hard_drop_trail(_board_origin(), Vector2(BOARD_W, BOARD_H), CELL_SIZE, LuminaBoard.BUFFER_ROWS, from_y, to_y, col, cells)
		_apply_impulse(Vector2(0.0, clampf(float(to_y - from_y) * 0.45, 2.5, 9.0)))
		_pulse_haptics(20, 0.45)
	)
	board.piece_held.connect(func(_p_type: int) -> void:
		_hold_pop_anim = 1.0
		_afterimages.clear()
		_prisms.reset_motion()
		music.play_hold()
	)
	board.piece_locked.connect(func(p_type: int, cells: Array) -> void:
		_afterimages.clear()
		_prisms.reset_motion()
		var contact := _get_active_piece_screen_center() - _board_origin()
		_strike = Vector3(contact.x, contact.y, 1.0)
		music.play_lock()
		vfx.spawn_lock_sparks(_board_origin(), CELL_SIZE, LuminaBoard.BUFFER_ROWS, TetrominoData.get_color(p_type, board.flow_index), cells)
		_locks_since_autosave += 1
		if _locks_since_autosave >= AUTOSAVE_PIECE_INTERVAL and not board.is_game_over:
			_save_after_spawn = true
	)
	# Piece, line and stage events can all fire during the same lock.
	# Serialize once, after board compaction, rewards and the next spawn.
	board.spawn_resolved.connect(func() -> void:
		if _save_after_spawn and not board.is_game_over:
			_trigger_autosave(true)
		_save_after_spawn = false
	)
	board.lines_cleared.connect(_on_lines_cleared)
	board.flow_overdrive_started.connect(func(_dur: float) -> void:
		music.overdrive_active = true
		music.play_flow_burst()
		var center := _board_origin() + Vector2(BOARD_W * 0.5, BOARD_H * 0.5)
		bg.trigger_shockwave(center, 1.0)
		bg.trigger_warp(0.95)
		vfx.spawn_overdrive_burst(center)
		_apply_impulse(Vector2(0.0, -7.0))
		_pulse_haptics(65, 0.85)
	)
	board.flow_overdrive_ended.connect(func() -> void:
		music.overdrive_active = false
	)
	board.tournament_stage_cleared.connect(_on_tournament_stage_cleared)
	board.tournament_victory_triggered.connect(_on_tournament_victory)
	board.blitz_finished.connect(_on_blitz_finished)
	board.zen_harmony_wave.connect(_on_zen_harmony_wave)
	board.level_changed.connect(func(new_lv: int) -> void:
		bg.trigger_warp(0.72)
		if auto_advance_worlds:
			var target_w := 0
			if board.game_mode == PlayerProfile.GameMode.TOURNAMENT:
				target_w = posmod(new_lv - 1, TranceBackground.WORLD_COUNT)
			else:
				var pool := maxi(1, profile.unlocked_stages)
				target_w = posmod(new_lv - 1, pool)
			_switch_world(target_w)
		if board.game_mode != PlayerProfile.GameMode.TOURNAMENT or board.tournament_victory_lap:
			vfx.spawn_banner("LEVEL %d" % new_lv, bg.get_accent_color(), 30, 1.45)
	)
	board.game_over_triggered.connect(func() -> void:
		game_over_title = "TOURNAMENT RUN ENDED" if board.game_mode == PlayerProfile.GameMode.TOURNAMENT else "TRANSCENDENCE COMPLETE"
		new_record_achieved = profile.update_mode_record(board.game_mode, board.score) or new_record_achieved
		profile.clear_active_session(board.game_mode)
		_persist_preferences()
		state = GameState.GAME_OVER
		music.overdrive_active = false
		music.target_flow = 0.16
		music.play_game_over()
		_pulse_haptics(55, 0.55)
	)


func _on_tournament_stage_cleared(stage_num: int, stage_sec: float, stage_lines: int, bonus: int) -> void:
	var res := profile.record_tournament_stage_clear(stage_num, stage_sec, stage_lines)
	var rank_str := str(res["rank"])
	var newly_unlocked := int(res["newly_unlocked"])
	vfx.spawn_banner("STAGE +%s   •   RANK %s" % [_format_commas(bonus), rank_str], GOLD, 24, 1.75)
	if newly_unlocked >= 1 and newly_unlocked <= TranceBackground.WORLD_COUNT:
		vfx.spawn_banner("NEW    %s" % TranceBackground.WORLD_NAMES[newly_unlocked - 1],
				TranceBackground.WORLD_ACCENTS[newly_unlocked - 1], 22, 2.05)
		selected_start_level = newly_unlocked


func _on_tournament_victory(_total_score: int, _total_sec: float) -> void:
	_victory_selection = 0
	state = GameState.VICTORY
	music.target_flow = 0.92


func _on_blitz_finished(final_score: int) -> void:
	game_over_title = "3:00 BLITZ COMPLETE!"
	new_record_achieved = profile.update_mode_record(PlayerProfile.GameMode.BLITZ, final_score) or new_record_achieved
	profile.clear_active_session(PlayerProfile.GameMode.BLITZ)
	_persist_preferences()
	state = GameState.GAME_OVER
	music.overdrive_active = false
	music.target_flow = 0.28
	music.play_stage_unlock()
	_pulse_haptics(70, 0.75)


func _on_zen_harmony_wave(purified_cells: Array) -> void:
	music.play_flow_burst()
	var origin := _board_origin()
	var center := origin + Vector2(BOARD_W * 0.5, BOARD_H * 0.72)
	bg.trigger_shockwave(center, 0.85)
	vfx.spawn_zen_purify_wave(origin, Vector2(BOARD_W, BOARD_H), CELL_SIZE, LuminaBoard.BUFFER_ROWS, purified_cells, bg.get_accent_color())
	_pulse_haptics(45, 0.50)
	_save_after_spawn = true


func launch_from_title() -> void:
	if title_resume_selected and profile.has_autosave(selected_mode):
		if resume_saved_game(selected_mode):
			return
	start_new_game()


func start_new_game() -> void:
	if not profile.is_stage_unlocked(selected_start_level):
		_lock_reject_anim = 1.0
		music.play_locked_buzz()
		return

	title_resume_selected = false
	new_record_achieved = false
	_last_blitz_sec_tick = -1
	var start_w := posmod(selected_start_level - 1, TranceBackground.WORLD_COUNT)
	bg.set_world(start_w, false)
	music.set_world(start_w)
	budget.reset_history()
	_save_after_spawn = false
	board.reset(selected_start_level, selected_mode)
	_prisms.reset_motion()
	_strike = Vector3.ZERO
	vfx.clear_all()
	_afterimages.clear()
	displayed_score = 0.0
	_boost_timer = 0.
	_move_dir = 0
	_das_timer = 0.0
	_arr_timer = 0.0
	music.overdrive_active = false
	music.target_flow = board.flow_index
	state = GameState.PLAYING
	_trigger_autosave(true)


func resume_saved_game(mode: int) -> bool:
	var payload := profile.load_active_session(mode)
	if payload.is_empty():
		return false
	var board_dict: Dictionary = payload.get("board", {})
	if not board.deserialize_state(board_dict):
		return false

	selected_mode = board.game_mode
	var saved_w := posmod(int(payload.get("world_index", board.level - 1)), TranceBackground.WORLD_COUNT)
	bg.set_world(saved_w, false)
	music.set_world(saved_w)
	_prisms.reset_motion()
	_strike = Vector3.ZERO
	vfx.clear_all()
	_afterimages.clear()
	displayed_score = float(board.score)
	_boost_timer = 0.
	_move_dir = 0
	_das_timer = 0.0
	_arr_timer = 0.0
	budget.reset_history()
	_save_after_spawn = false
	_locks_since_autosave = 0
	_autosave_clock = 0.0
	new_record_achieved = false
	_last_blitz_sec_tick = -1
	music.overdrive_active = board.overdrive_active
	music.target_flow = board.flow_index
	state = GameState.PLAYING
	if board.game_mode == PlayerProfile.GameMode.TOURNAMENT and not board.tournament_victory_lap and board.level == TranceBackground.WORLD_COUNT and board.stage_lines_progress >= board.stage_lines_target:
		_victory_selection = 0
		state = GameState.VICTORY
	vfx.spawn_banner("✦ SESSION RESUMED ✦", bg.get_accent_color(), 26, 1.35)
	_persist_preferences()
	return true


func return_to_title() -> void:
	if not board.is_game_over and state in [GameState.PLAYING, GameState.PAUSED]:
		_trigger_autosave(true)
	else:
		profile.update_mode_record(board.game_mode, board.score)
		_persist_preferences()

	_prisms.reset_motion()
	_strike = Vector3.ZERO
	vfx.clear_all()
	_afterimages.clear()
	music.overdrive_active = false
	music.target_flow = 0.50
	state = GameState.TITLE
	_sync_title_selection_to_mode(false)


func _cycle_unlocked_world() -> void:
	var pool := maxi(1, profile.unlocked_stages)
	var cur := bg.get_active_world()
	var nxt := posmod(cur + 1, pool)
	bg.set_world(nxt, false)
	music.set_world(nxt)
	if state == GameState.PLAYING or state == GameState.PAUSED:
		_trigger_autosave(false)


func _switch_world(idx: int) -> void:
	bg.set_world(idx, false)
	music.set_world(idx)


func _on_music_beat(beat_idx: int, _bar_idx: int) -> void:
	_beat_glow = 1.0 if beat_idx == 0 else 0.72
	bg.beat_pulse = _beat_glow


func _on_lines_cleared(event: Dictionary) -> void:
	var origin := _board_origin()
	var count: int = int(event.get("count", 0))
	var is_tspin: bool = int(event.get("tspin", 0)) > 0
	var combo_val: int = int(event.get("combo", 0))
	# Share one cue, burst and pulse when several awards land on one lock.
	var stage_complete: bool = event.stage_bonus > 0
	var perfect: bool = event.perfect_clear
	var flourish := stage_complete or perfect or board.clear_streak() == LuminaBoard.STREAK_CAP
	music.play_line_clear(maxi(count, 1), combo_val, is_tspin, flourish)
	if stage_complete and count < 4 and not perfect:
		vfx.spawn_stage_sparks(origin + Vector2(BOARD_W * .5, BOARD_H * .45), bg.get_accent_color())
	if count > 0 and not bg.reduced_motion:
		_prisms.split(event.get("cells", []))
	vfx.spawn_line_clear_explosion(origin, Vector2(BOARD_W, BOARD_H), CELL_SIZE,
			LuminaBoard.BUFFER_ROWS, event, bg.get_accent_color(), "+" + _format_commas(event.points))

	var rows: Array = event.get("rows", [])
	var shock_y := origin.y + BOARD_H * 0.5
	if not rows.is_empty():
		shock_y = origin.y + float(int(rows[0]) - LuminaBoard.BUFFER_ROWS) * CELL_SIZE
	var strength := clampf(0.35 + float(count) * 0.18 + (0.25 if is_tspin else 0.0), 0.35, 1.0)
	bg.trigger_shockwave(Vector2(origin.x + BOARD_W * 0.5, shock_y), strength)
	if stage_complete:
		bg.trigger_warp(.90)
	elif count >= 4 or is_tspin or bool(event.get("b2b", false)):
		bg.trigger_warp(0.55)

	var shake_mag := 3.5 + float(count) * 2.4 + (3.0 if is_tspin else 0.0)
	_apply_impulse(Vector2(sin(_ui_time * 37.0) * shake_mag * 0.5, shake_mag))
	_pulse_haptics(45 if flourish else 21 + count * 6, .95 if flourish else .45 + count * .14)

	var improved := profile.update_mode_record(board.game_mode, board.score, count, false)
	if improved and board.game_mode != PlayerProfile.GameMode.ZEN:
		new_record_achieved = true
	_save_after_spawn = true


func _apply_impulse(vel_impulse: Vector2) -> void:
	if bg.reduced_motion:
		return
	_nudge_offset = (_nudge_offset + vel_impulse).limit_length(10.0)
	_shake_trauma = clampf(_shake_trauma + vel_impulse.length() * 0.075, 0.0, 1.0)


func _get_active_piece_screen_center() -> Vector2:
	var origin := _board_origin()
	var cells := board.get_active_world_cells()
	if cells.is_empty():
		return origin + Vector2(BOARD_W * 0.5, BOARD_H * 0.3)
	var sum := Vector2.ZERO
	for wc in cells:
		sum += Vector2(float(wc.x) + 0.5, float(wc.y - LuminaBoard.BUFFER_ROWS) + 0.5)
	sum /= float(cells.size())
	return origin + sum * CELL_SIZE


func _compute_stack_danger() -> float:
	if board.game_mode == PlayerProfile.GameMode.ZEN:
		return 0.0
	for r in range(LuminaBoard.BUFFER_ROWS, LuminaBoard.BUFFER_ROWS + 6):
		for c in range(LuminaBoard.COLS):
			if int(board.grid[r][c]) != TetrominoData.PieceType.NONE:
				return clampf(1.0 - float(r - LuminaBoard.BUFFER_ROWS) / 6.0, 0.0, 1.0)
	return 0.0


func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_pressed("cycle_world"):
		if state == GameState.TITLE:
			_step_title_stage(1)
		elif board.game_mode != PlayerProfile.GameMode.TOURNAMENT or board.tournament_victory_lap:
			_cycle_unlocked_world()
		return

	match state:
		GameState.TITLE:
			_handle_title_input(event)
		GameState.VICTORY:
			_handle_victory_input(event)
		GameState.GAME_OVER:
			if event.is_action_pressed("pause_game"):
				return_to_title()
			elif event.is_action_pressed("confirm_ui"):
				start_new_game()
		GameState.PAUSED:
			_handle_pause_input(event)
		GameState.PLAYING:
			_handle_playing_input(event)


func _menu_up(event: InputEvent) -> bool:
	if event.is_action_pressed("confirm_ui"):
		return false
	return event.is_action_pressed("hard_drop") or (event is InputEventKey and event.pressed and not event.echo and event.keycode == KEY_UP)


func _handle_title_input(event: InputEvent) -> void:
	if event.is_action_pressed("soft_drop"):
		selected_mode = posmod(selected_mode + 1, PlayerProfile.MODE_COUNT)
		_sync_title_selection_to_mode(false)
		_persist_preferences()
		music.play_move(1)
	elif _menu_up(event):
		selected_mode = posmod(selected_mode - 1, PlayerProfile.MODE_COUNT)
		_sync_title_selection_to_mode(false)
		_persist_preferences()
		music.play_move(-1)
	elif event.is_action_pressed("move_right"):
		_step_title_stage(1)
	elif event.is_action_pressed("move_left"):
		_step_title_stage(-1)
	elif event.is_action_pressed("confirm_ui") or event.is_action_pressed("rotate_cw"):
		launch_from_title()


func _step_title_stage(delta_stage: int) -> void:
	var has_save := profile.has_autosave(selected_mode)
	if has_save:
		var cur_slot := 0 if title_resume_selected else selected_start_level
		var next_slot := posmod(cur_slot + delta_stage, TranceBackground.WORLD_COUNT + 1)
		if next_slot == 0:
			title_resume_selected = true
			var summary := profile.get_autosave_summary(selected_mode)
			var sw := posmod(int(summary.get("world_index", 0)), TranceBackground.WORLD_COUNT)
			bg.set_world(sw, false)
			music.set_world(sw)
			music.play_move(delta_stage)
			return
		title_resume_selected = false
		selected_start_level = next_slot
	else:
		selected_start_level = posmod(selected_start_level - 1 + delta_stage, TranceBackground.WORLD_COUNT) + 1

	if profile.is_stage_unlocked(selected_start_level):
		bg.set_world(selected_start_level - 1, false)
		music.set_world(selected_start_level - 1)
		music.play_move(delta_stage)
	else:
		music.play_locked_buzz()


func _handle_victory_input(event: InputEvent) -> void:
	if event.is_action_pressed("soft_drop") or _menu_up(event):
		_victory_selection = posmod(_victory_selection + 1, VICTORY_ITEMS.size())
		music.play_move(1)
	elif event.is_action_pressed("confirm_ui") or event.is_action_pressed("rotate_cw"):
		if _victory_selection == 0:
			board.tournament_victory_lap = true
			state = GameState.PLAYING
			_trigger_autosave(true)
			vfx.spawn_banner("★ ENDLESS VICTORY LAP ★", Color(1.0, 0.88, 0.35), 28, 1.6)
		else:
			profile.clear_active_session(PlayerProfile.GameMode.TOURNAMENT)
			return_to_title()


func _handle_pause_input(event: InputEvent) -> void:
	if event.is_action_pressed("pause_game"):
		state = GameState.PLAYING
		return
	if event.is_action_pressed("soft_drop"):
		_pause_selection = posmod(_pause_selection + 1, PAUSE_ITEMS.size())
		music.play_move(1)
	elif _menu_up(event):
		_pause_selection = posmod(_pause_selection - 1, PAUSE_ITEMS.size())
		music.play_move(-1)
	elif _pause_selection == 8 and (event.is_action_pressed("move_left") or event.is_action_pressed("move_right")):
		_cycle_detail(-1 if event.is_action_pressed("move_left") else 1)
	elif event.is_action_pressed("confirm_ui") or event.is_action_pressed("rotate_cw"):
		match _pause_selection:
			0:
				state = GameState.PLAYING
			1:
				if board.game_mode != PlayerProfile.GameMode.TOURNAMENT or board.tournament_victory_lap:
					_cycle_unlocked_world()
				else:
					music.play_locked_buzz()
			2:
				auto_advance_worlds = not auto_advance_worlds
				_persist_preferences()
			3:
				show_ghost = not show_ghost
				_persist_preferences()
			4:
				gyro_enabled = not gyro_enabled
				_persist_preferences()
			5:
				haptics_enabled = not haptics_enabled
				if haptics_enabled:
					_pulse_haptics(22, 0.5)
				_persist_preferences()
			6:
				music.muted = not music.muted
				_persist_preferences()
			7:
				profile.pref_reduced_motion = not profile.pref_reduced_motion
				bg.reduced_motion = profile.pref_reduced_motion
				bg.queue_redraw()
				_shake_trauma = 0
				_nudge_offset = Vector2.ZERO
				_afterimages.clear()
				vfx.clear_all()
				_apply_detail()
				_persist_preferences()
			8:
				_cycle_detail(1)
			9:
				selected_start_level = clampi(board.start_level, 1, profile.unlocked_stages)
				start_new_game()
			10:
				return_to_title()


func _handle_playing_input(event: InputEvent) -> void:
	if event.is_action_pressed("pause_game"):
		_pause_selection = 0
		state = GameState.PAUSED
		profile.update_mode_record(board.game_mode, board.score)
		_trigger_autosave(true)
		return

	if event.is_action_pressed("move_left"):
		_move_dir = -1
		_das_timer = 0.0
		_arr_timer = 0.0
		_record_afterimage()
		board.move_horizontal(-1)
	elif event.is_action_pressed("move_right"):
		_move_dir = 1
		_das_timer = 0.0
		_arr_timer = 0.0
		_record_afterimage()
		board.move_horizontal(1)
	elif event.is_action_pressed("rotate_cw"):
		_record_afterimage()
		board.rotate_piece(1)
	elif event.is_action_pressed("rotate_ccw"):
		_record_afterimage()
		board.rotate_piece(-1)
	elif event.is_action_pressed("rotate_180"):
		_record_afterimage()
		board.rotate_piece(2)
	elif event.is_action_pressed("hard_drop"):
		board.hard_drop()
	elif event.is_action_pressed("hold_piece"):
		board.hold()
	elif event.is_action_pressed("flow_burst"):
		board.activate_flow_overdrive()


func _cycle_detail(direction: int) -> void:
	_fixed_detail = posmod(_fixed_detail + 1 + direction, FrameBudget.DETAIL.size() + 1) - 1
	profile.pref_detail = _fixed_detail
	budget.reset_sample()
	if _fixed_detail >= 0:
		budget.tier = _fixed_detail
		_apply_detail()
	music.play_move(direction)
	_persist_preferences()


func _apply_detail() -> void:
	bg.set_detail(budget.tier)
	vfx.reduced_motion = bg.reduced_motion
	vfx.set_detail(budget.tier)
	_prisms.set_detail(budget.tier)
	_board_glass_mat.set_shader_parameter("rich", budget.tier < 2)


func _warm_board_materials() -> void:
	# Cache score, goal and HUD glyphs before gameplay.
	for size in [18, 19, 20, 21, 22, 23, 24, 25, 28, 30, 40, 44, 61]:
		FONT.base_font.render_range(0, Vector2i(size, 0), 44, 57) # Punctuation and digits
		FONT.base_font.render_range(0, Vector2i(size, 0), 65, 90) # A to Z
	# Exercise both canvas pipelines once behind the opaque title landscape.
	# Keep the footprint tiny and reuse the actual in-game materials.
	_prisms.update_stage(board, _board_origin(), _ui_offset_x, bg.get_accent_color(),
			0., 0., false, 0., Vector2.ZERO, 0.)
	var layers := [_board_glass_rect, _prisms]
	for layer in layers:
		layer.z_index = bg.z_index - 4
		layer.scale = Vector2.ONE * .05
		layer.show()
	await get_tree().process_frame
	for layer in layers:
		layer.z_index = -1
		layer.scale = Vector2.ONE
		layer.hide()


func _process(delta: float) -> void:
	var first_title := _last_state == -1 and state == GameState.TITLE
	if _last_state != state:
		if _last_state == GameState.PLAYING:
			budget.pause_recording()
		var vsync_off := OS.get_name() == "Linux" and DisplayServer.window_get_vsync_mode() == DisplayServer.VSYNC_DISABLED
		Engine.max_fps = 0 if (state == GameState.PLAYING and not bg.software_renderer and not vsync_off) else 60
		_last_state = state
		vfx.on_results = state == GameState.VICTORY
		vfx.visible = state == GameState.PLAYING or vfx.on_results
		vfx.set_process(vfx.visible)
		vfx.queue_redraw()
		bg.menu = state == GameState.TITLE
		_board_glass_rect.visible = not bg.menu
		_prisms.visible = not bg.menu
		if first_title:
			_warm_board_materials()
	if state == GameState.PLAYING:
		if budget.update(Time.get_ticks_usec(), _fixed_detail < 0):
			_apply_detail()

	_ui_time += delta
	_strike.z = move_toward(_strike.z, 0., delta * 1.9)
	_beat_glow = move_toward(_beat_glow, 0.0, delta * 3.0)
	_hold_pop_anim = move_toward(_hold_pop_anim, 0.0, delta * 5.0)
	_lock_reject_anim = move_toward(_lock_reject_anim, 0.0, delta * 4.0)
	_autosave_badge_timer = move_toward(_autosave_badge_timer, 0.0, delta)

	_update_gyro_parallax(delta)

	var ai := _afterimages.size() - 1
	while ai >= 0:
		var entry: Dictionary = _afterimages[ai]
		var age_a := float(entry["age"]) + delta
		if age_a >= float(entry["dur"]):
			_afterimages.remove_at(ai)
		else:
			entry["age"] = age_a
		ai -= 1

	_nudge_offset = _nudge_offset * exp(-16.0 * delta)
	_shake_trauma = move_toward(_shake_trauma, 0.0, delta * 2.6)
	var wobble := Vector2(
		sin(_ui_time * 48.0) * 5.5,
		cos(_ui_time * 56.0) * 5.5
	) * (_shake_trauma * _shake_trauma)
	_shake_offset = (_nudge_offset + wobble).limit_length(12.0)
	if _shake_offset.length_squared() < 0.02:
		_shake_offset = Vector2.ZERO
	vfx.position = _shake_offset
	_board_glass_rect.position = _board_origin() - Vector2(32, 20) + _shake_offset

	bg.song_beat = music.song_beat
	bg.bass_energy = music.env_bass
	bg.high_energy = music.env_high

	if state == GameState.PLAYING:
		_update_das_arr(delta)
		var soft := Input.is_action_pressed("soft_drop")
		board.step(delta, soft)

		if not board.is_game_over and state == GameState.PLAYING:
			_autosave_clock += delta
			if _autosave_clock >= AUTOSAVE_INTERVAL_SEC:
				_trigger_autosave(true)

		music.target_flow = board.flow_index
		bg.flow_level = lerpf(bg.flow_level, board.flow_index, clampf(delta * 3.0, 0.0, 1.0))
		bg.overdrive_level = move_toward(bg.overdrive_level, 1.0 if board.overdrive_active else 0.0, delta * 2.5)
		_danger_level = lerpf(_danger_level, _compute_stack_danger(), clampf(delta * 4.0, 0.0, 1.0))

		if board.game_mode == PlayerProfile.GameMode.BLITZ and board.blitz_time_left <= 10.0 and board.blitz_time_left > 0.0:
			var sec_int := int(ceil(board.blitz_time_left))
			if sec_int != _last_blitz_sec_tick:
				_last_blitz_sec_tick = sec_int
				music.play_rotate(true)

	elif state == GameState.TITLE:
		bg.flow_level = 0.42 + 0.08 * sin(_ui_time * 0.5)
		bg.overdrive_level = 0.0
		_danger_level = 0.0
	elif state == GameState.VICTORY:
		bg.flow_level = 0.95
		bg.overdrive_level = 0.85

	bg.finale_age = vfx.finale_age if vfx.visible else VfxManager.FINALE_SECONDS
	var rush := board.concert_energy() if state == GameState.PLAYING else 0.
	if bg.finale_age < VfxManager.FINALE_SECONDS:
		rush = maxf(rush, 1. - smoothstep(.85, VfxManager.FINALE_SECONDS, bg.finale_age))
	bg.rush = move_toward(bg.rush, rush, delta * (2.6 if rush > bg.rush else .8))
	music.rush = bg.rush

	if state != GameState.TITLE:
		_update_board_glass_uniforms()
		var paint := GOLD if board.overdrive_active else bg.get_accent_color()
		_prisms.update_stage(board, _board_origin() + _shake_offset, _ui_offset_x, paint,
				_beat_glow, music.song_beat, not bg.reduced_motion, _hold_pop_anim, _gyro_tilt, delta)

	var target_sc := float(board.score)
	_boost_timer = move_toward(_boost_timer, 0., delta)
	if LuminaBoard.SCORE_STEPS.bsearch(roundi(displayed_score), false) < board.score_tier():
		_boost_timer = 1.4
	if absf(target_sc - displayed_score) < 1.0:
		displayed_score = target_sc
	else:
		displayed_score = lerpf(displayed_score, target_sc, clampf(delta * 14.0, 0.0, 1.0))

	queue_redraw()


func _update_board_glass_uniforms() -> void:
	var accent := bg.get_accent_color()
	if board.overdrive_active:
		accent = accent.lerp(Color(1.0, 0.86, 0.32), 0.72)

	var col_range := Vector2(-1.0, -1.0)
	var pcol := accent
	if state == GameState.PLAYING and board.active_type != TetrominoData.PieceType.NONE:
		pcol = TetrominoData.get_color(board.active_type, board.flow_index)
		var min_c := 99
		var max_c := -99
		for wc in board.get_active_world_cells():
			min_c = mini(min_c, wc.x)
			max_c = maxi(max_c, wc.x + 1)
		if max_c > min_c:
			col_range = Vector2(float(min_c) / float(LuminaBoard.COLS), float(max_c) / float(LuminaBoard.COLS))

	_board_glass_mat.set_shader_parameter("strike", Vector3.ZERO if bg.reduced_motion else _strike)
	_board_glass_mat.set_shader_parameter("u_beat", 0.0 if bg.reduced_motion else _beat_glow)
	_board_glass_mat.set_shader_parameter("clock", 0.0 if bg.reduced_motion else music.song_beat)
	_board_glass_mat.set_shader_parameter("power", bg.overdrive_level)
	_board_glass_mat.set_shader_parameter("energy", board.flow_index)
	_board_glass_mat.set_shader_parameter("u_accent", Vector3(accent.r, accent.g, accent.b))
	_board_glass_mat.set_shader_parameter("u_piece_col", Vector3(pcol.r, pcol.g, pcol.b))
	_board_glass_mat.set_shader_parameter("u_col_range", col_range)
	_board_glass_mat.set_shader_parameter("u_danger", _danger_level)


func _update_das_arr(delta: float) -> void:
	var left_held := Input.is_action_pressed("move_left")
	var right_held := Input.is_action_pressed("move_right")

	if not left_held and not right_held:
		_move_dir = 0
		return
	if left_held and not right_held and _move_dir != -1:
		_move_dir = -1
		_das_timer = 0.0
		_arr_timer = 0.0
		_record_afterimage()
		board.move_horizontal(-1)
		return
	if right_held and not left_held and _move_dir != 1:
		_move_dir = 1
		_das_timer = 0.0
		_arr_timer = 0.0
		_record_afterimage()
		board.move_horizontal(1)
		return

	if _move_dir != 0:
		_das_timer += delta
		if _das_timer >= DAS_DELAY:
			_arr_timer += delta
			while _arr_timer >= ARR_INTERVAL:
				_arr_timer -= ARR_INTERVAL
				_record_afterimage()
				if not board.move_horizontal(_move_dir):
					_arr_timer = 0.0
					break


func _draw_playfield() -> void:
	var origin := _board_origin() + _shake_offset

	var cells := board.get_active_world_cells()
	var light_col := TetrominoData.get_color(board.active_type)
	if state == GameState.PLAYING:
		for entry in _afterimages:
			var d_ai: Dictionary = entry
			var k_ai := 1.0 - float(d_ai["age"]) / float(d_ai["dur"])
			var ai_col := TetrominoData.get_color(int(d_ai["type"]), board.flow_index)
			var ai_cells: Array = d_ai["cells"]
			for wc_val in ai_cells:
				var wc_a: Vector2i = wc_val
				var vr_a := wc_a.y - LuminaBoard.BUFFER_ROWS
				if vr_a < 0:
					continue
				var apos := origin + Vector2(float(wc_a.x) * CELL_SIZE + 3.0, float(vr_a) * CELL_SIZE + 3.0)
				var ar := Rect2(apos, Vector2(CELL_SIZE - 6.0, CELL_SIZE - 6.0))
				draw_rect(ar, Color(ai_col.r * 1.3, ai_col.g * 1.3, ai_col.b * 1.3, k_ai * 0.16), true)
				draw_rect(ar, Color(ai_col.r * 1.5, ai_col.g * 1.5, ai_col.b * 1.5, k_ai * 0.28), false, 1.4)

	if not cells.is_empty():
		var act_col := light_col
		var ghost_y := board.get_ghost_y() if show_ghost else board.active_pos.y

		if show_ghost and ghost_y > board.active_pos.y:
			var ghost_cells := board.get_active_world_cells(ghost_y)
			var min_cx := 99
			var max_cx := -99
			var min_act_y := 99.0
			var max_ghost_y := -99.0

			for ac in cells:
				min_cx = mini(min_cx, ac.x)
				max_cx = maxi(max_cx, ac.x)
				min_act_y = minf(min_act_y, float(ac.y - LuminaBoard.BUFFER_ROWS + 1))

			for gc in ghost_cells:
				var gvr := gc.y - LuminaBoard.BUFFER_ROWS
				max_ghost_y = maxf(max_ghost_y, float(gvr))
				if gvr >= 0 and not cells.has(gc):
					var gpos := origin + Vector2(float(gc.x) * CELL_SIZE, float(gvr) * CELL_SIZE)
					_draw_ghost_block(gpos, CELL_SIZE, act_col)

			if ghost_y > board.active_pos.y and max_ghost_y > min_act_y:
				var rail_top := origin.y + maxf(0.0, min_act_y * CELL_SIZE)
				var rail_bot := origin.y + clampf((max_ghost_y + 1.0) * CELL_SIZE, 0.0, BOARD_H)
				if rail_bot > rail_top:
					var rail_col := Color(act_col.lightened(.13), .19 if bg.reduced_motion else .17 + .10 * _beat_glow)
					var left_x := origin.x + float(min_cx) * CELL_SIZE + 1.0
					var right_x := origin.x + float(max_cx + 1) * CELL_SIZE - 1.0
					draw_line(Vector2(left_x, rail_top), Vector2(left_x, rail_bot), rail_col, 1.6)
					draw_line(Vector2(right_x, rail_top), Vector2(right_x, rail_bot), rail_col, 1.6)


func _draw_padlock_icon(center: Vector2, scale_px: float, col: Color) -> void:
	var body_w := scale_px * 1.2
	var body_h := scale_px * 0.95
	var body_r := Rect2(center.x - body_w * 0.5, center.y - body_h * 0.25, body_w, body_h)
	draw_arc(Vector2(center.x, body_r.position.y), scale_px * 0.36, PI, TAU, 16, col, 2.0, true)
	draw_rect(body_r, Color(col.r * 0.25, col.g * 0.25, col.b * 0.32, 0.85), true)
	draw_rect(body_r, col, false, 1.8)
	draw_circle(body_r.get_center(), scale_px * 0.13, col)


func _draw_ghost_block(pos: Vector2, size: float, color: Color) -> void:
	var box := Rect2(pos + Vector2.ONE * 2, Vector2.ONE * (size - 4))
	draw_rect(box, Color(color, .11))
	draw_rect(box, Color(color.lightened(.3), .92), false, 1.8)
	var at := box.get_center()
	if not bg.reduced_motion:
		var fade := fposmod(music.song_beat,1.)
		at.y += sin(fade * TAU) * 2.8
		draw_line(Vector2(box.position.x,box.position.y + fade * box.size.y),
				Vector2(box.end.x,box.position.y + fade * box.size.y),Color(color, .20 * sin(fade * PI)), 2)
	draw_line(at - Vector2(6, 2), at + Vector2(0, 3), Color(color, .75), 2, true)
	draw_line(at + Vector2(0, 3), at + Vector2(6,-2), Color(color, .75), 2, true)


static func _format_commas(num: int) -> String:
	var s := str(absi(num))
	var out := ""
	var count := 0
	for i in range(s.length() - 1, -1, -1):
		if count > 0 and (count % 3) == 0:
			out = "," + out
		out = s[i] + out
		count += 1
	return ("-" + out) if num < 0 else out

const LOGO := preload("res://art/lumina.svg")
const MODES := ["Tournament", "Marathon", "Overdrive Blitz", "Zen"]
const GOALS := [
	"Clear all ten stages and earn medals for speed.",
	"Keep building as the tempo climbs.",
	"Three minutes to score. Charge Overdrive 50% faster.",
	"Relax. A full stack clears the bottom eight rows.",
]
const TRACKS := ["Ambient trance", "Koto chillstep", "Psy trance", "Kalimba breakbeat", "Synthwave", "Future garage", "Acid techno", "Industrial drums", "Berlin school", "Uplifting trance"]
const STEM := ["Pad", "Bass", "Arpeggio", "Hats", "Lead"]


func _draw() -> void:
	var accent := bg.get_accent_color().lerp(Color.WHITE, .20)
	if state == GameState.TITLE:
		_title(accent)
		return
	if board.overdrive_active:
		accent = GOLD
	_draw_playfield()
	_instruments(accent)
	if state == GameState.PAUSED:
		_pause_menu(accent)
	elif state == GameState.GAME_OVER or state == GameState.VICTORY:
		_results(accent)


# Reference coordinates stay in the middle 1280 units of wide TV viewports.
func _label(x: float, y: float, value: String, size: int, color := PEARL, width := -1.0, align := HORIZONTAL_ALIGNMENT_LEFT) -> void:
	draw_string(FONT, Vector2(_ui_offset_x + x, y), value, align, width, size, color)


func _center(x: float, y: float, value: String, size: int, color := PEARL, width := 400.0) -> void:
	_label(x - width * .5, y, value, size, color, width, HORIZONTAL_ALIGNMENT_CENTER)


func _right(x: float, y: float, value: String, size: int, color := PEARL, width := 260.0) -> void:
	_label(x - width, y, value, size, color, width, HORIZONTAL_ALIGNMENT_RIGHT)


func _box(x: float, y: float, w: float, h: float, color: Color) -> void:
	draw_rect(Rect2(x + _ui_offset_x, y, w, h), color)


func _jewel(x: float, y: float, radius: float, color: Color) -> void:
	var at := Vector2(x + _ui_offset_x, y)
	draw_set_transform(at, PI * .25)
	draw_rect(Rect2(-radius, -radius, 2*radius, 2*radius), color)
	draw_set_transform(Vector2.ZERO)


func _panel(x: float, y: float, width: float, height: float, accent: Color, opacity := .88) -> void:
	var r := Rect2(x + _ui_offset_x, y, width, height)
	var cut := 14.0
	var points := PackedVector2Array([
		r.position + Vector2(cut,0), r.position + Vector2(width,0), r.end - Vector2(0,cut),
		r.end - Vector2(cut,0), r.position + Vector2(0,height), r.position + Vector2(0,cut),
		r.position + Vector2(cut,0)])
	draw_colored_polygon(points, Color(INK, opacity))
	draw_polyline(points, Color(accent, .45), 1.2, true)
	_box(x + cut, y, width * .28, 2, accent)
	_box(x + width * .72 - cut, y + height - 1, width * .28, 1, Color(accent, .9))


func _meter(x: float, y: float, width: float, frac: float, accent: Color) -> void:
	_box(x, y, width, 8, Color("314660"))
	var filled := width * clampf(frac, 0, 1)
	_box(x, y, filled, 8, accent)
	if filled > 2:
		_box(x + filled - 2, y, 2, 8, PEARL)


func _clock_label(rem: float) -> String:
	return "%d:%02d.%d" % [int(rem)/60, int(rem)%60, int(rem*10)%10]


func _streak_display() -> void:
	var streak := board.clear_streak()
	var difficult := board.back_to_back > 0
	if streak == 0:
		if difficult:
			_panel(884, 590, 322, 92, GOLD)
			_label(908, 628, "BACK-TO-BACK", 24, GOLD)
			_right(1182, 630, "×1.5", 30)
			_label(908, 660, "NEXT QUAD OR T-SPIN CLEAR", 20, MUTED)
		return
	var full := streak >= LuminaBoard.STREAK_CAP
	var tint := GOLD if full else Color("78ffe0")
	_panel(884, 560, 322, 122, tint)
	_label(908, 601, "STREAK   %d" % streak, 28, tint, 186)
	_right(1182, 603, "×" + String.num(board.streak_multiplier()), 40)
	var stride := 280.0 / LuminaBoard.STREAK_CAP
	for i in LuminaBoard.STREAK_CAP:
		_box(908 + i * stride, 616, stride - 6, 8, tint if i < streak else Color("314660"))
	var hint := "MAX BONUS" if full else "NEXT  ×" + String.num(board.streak_multiplier(true))
	_label(908, 659, hint, 21, tint if full else MUTED)
	if difficult:
		_right(1182, 659, "B2B READY", 20, GOLD)


func _instruments(accent: Color) -> void:
	var realm := bg.get_active_world()
	var mode := board.game_mode
	var score := _format_commas(roundi(displayed_score))
	var summary := profile.get_mode_best_value(mode)
	var active := board.overdrive_active
	var charged := board.flow_charge >= .5
	var tier := board.score_tier()
	var best := "LIFETIME    %s LINES" % _format_commas(profile.total_zen_lines) if mode == PlayerProfile.GameMode.ZEN else "BEST    " + _format_commas(maxi(summary, board.score))

	# The top rail frames the well. Stages and the beat remain visible above the stack.
	_panel(884, 19, 355, 57, accent)
	_center(1061, 55, TranceBackground.WORLD_NAMES[realm], 24, PEARL, 347)
	draw_texture_rect(LOGO, Rect2(_ui_offset_x + 34, 28, 192, 40), false)
	if _autosave_badge_timer > 0.0:
		_panel(254, 27, 142, 38, accent)
		_center(325, 53, "●  SAVED", 19, Color("9dffcc"), 142)
	_center(301, 129, "H O L D", 21, accent)
	if board.hold_type == TetrominoData.PieceType.NONE:
		_center(301, 185, "L1   /   C", 24, MUTED)
	if board.hold_used_this_turn:
		_draw_padlock_icon(Vector2(_ui_offset_x + 376, 120), 12, GOLD)
	_center(979, 129, "N E X T", 21, accent)
	for i in mini(board.next_queue.size(), 5):
		var at := 176.0 if i == 0 else 281.0 + (i - 1) * 74
		if i > 0 and i < 4:
			_box(948, at + 36, 62, 1, Color(accent, .33))

	# The painted landmark occupies the open gap between Hold and score.
	var boosted := _boost_timer > 0.
	_panel(74, 590, 322, 142, GOLD if boosted else accent)
	_label(98, 625, "BOOST UP" if boosted else "S C O R E", 20, GOLD if boosted else accent)
	for i in LuminaBoard.SCORE_STEPS.size():
		var lit := boosted and i == tier - 1
		_jewel(228 + 18 * i, 618, 5.8 if lit else 4.4, PEARL if lit else (GOLD if i < tier else Color("435675")))
	_right(373, 627, "×" + String.num(board.score_multiplier()), 28, GOLD if tier else MUTED)
	_label(96, 682, score, mini(61, 492 / maxi(1, score.length())), GOLD if boosted else PEARL, 285)
	_label(98, 711, best, 20, MUTED)
	if tier < LuminaBoard.SCORE_STEPS.size() and best.length() <= 17:
		_right(373, 711, "NEXT  %dK" % (LuminaBoard.SCORE_STEPS[tier] / 1000), 18, accent)
	_streak_display()
	_panel(74, 750, 322, 146, accent)
	_label(98, 786, "FLOW", 23, accent)
	var stem := int(board.flow_index >= .24) + int(board.flow_index >= .45) + int(board.flow_index >= .66) + int(board.flow_index >= .85)
	_label(163, 785, STEM[stem].to_upper(), 18, MUTED)
	_right(374, 786, "%d BPM" % roundi(music.bpm), 22)
	for i in 32:
		var h := 3 + 23.0 * music.spectrum_bins[i % 16] * (.64 + .33 * sin(i * 2))
		_box(98 + 8.6 * i, 820 - h, 6, h, Color(accent, 1 if active or i < board.flow_index * 32 else .35))
	var charge := board.overdrive_timer / board.overdrive_duration if active else board.flow_charge
	var label := "2.5×  OVERDRIVE" if active else ("L2 / E   OVERDRIVE" if charged else "OVERDRIVE")
	_label(98, 854, label, 21, GOLD if active or charged else MUTED)
	_right(374, 855, "%.1f s" % board.overdrive_timer if active else "%d%%" % int(charge * 100), 25)
	_meter(98, 868, 274, charge, GOLD if active or charged else accent)
	if not active:
		_box(234, 864, 2, 16, PEARL)

	_panel(884, 700, 322, 196, accent)
	_label(908, 738, MODES[mode].to_upper(), 24, accent)
	var objective := "LINES"
	var value := str(board.lines)
	var sub := "LEVEL   %d" % board.level
	if mode == PlayerProfile.GameMode.TOURNAMENT and not board.tournament_victory_lap:
		sub = "STAGE   %02d / 10" % board.level
		value = "%d / %d" % [board.stage_lines_progress, board.stage_lines_target]
	elif mode == PlayerProfile.GameMode.BLITZ:
		objective = "TIME"
		value = _clock_label(board.blitz_time_left)
		sub = "LINES    %d" % board.lines
	elif mode == PlayerProfile.GameMode.ZEN:
		sub = "REALMS    %d / 10" % profile.unlocked_stages
	_label(908, 789, objective, 21, MUTED)
	_right(1182, 791, value, 44, Color("ff8e95") if mode == PlayerProfile.GameMode.BLITZ and board.blitz_time_left < 15 else PEARL)
	var progress := board.blitz_time_left / LuminaBoard.BLITZ_DURATION_SEC if mode == PlayerProfile.GameMode.BLITZ else float(board.stage_lines_progress) / maxi(1, board.stage_lines_target)
	_meter(908, 810, 274, progress, accent)
	_label(908, 851, sub, 22, accent)
	_label(908, 878, TRACKS[realm], 20, MUTED)
	var rank := profile.get_stage_rank(realm + 1)
	if rank:
		_right(1180, 851, "RANK  " + rank, 20, GOLD)
	_box(-_ui_offset_x, 916, _view_w, 44, Color(INK, .86))
	_center(640, 945, "D-pad   Move      •      R2 / Space   Drop      •      East / South   Rotate      •      L1 / C   Hold      •      L2 / E   Overdrive      •      Start / Esc   Pause", 19, PEARL, 1240)


func _title(accent: Color) -> void:
	draw_texture_rect(LOGO, Rect2(_ui_offset_x + 325, 44, 630, 130), false)
	_center(640, 220, "P R I S M     F L O W", 27, GOLD)
	for left in [388, 786]:
		_box(left, 210, 106, 1, Color(GOLD, .7))
		_jewel(left + 53, 210, 5, GOLD)
	_panel(310, 257, 660, 604, accent, .91)
	_label(355, 303, "M O D E", 21, accent)
	if profile.tournament_champion:
		_label(465, 303, "★   GRAND CHAMPION", 21, GOLD)
	_right(923, 303, "P E R S O N A L    B E S T", 19, MUTED)
	for i in MODES.size():
		var y := 320 + 60 * i
		var focused := i == selected_mode
		var ink := INK if focused else PEARL
		if focused:
			_box(335, y, 610, 56, accent)
			_jewel(359, y + 28, 7, INK)
		else:
			_box(355, y + 57, 570, 1, Color(MUTED, .17))
		_label(380, y + 39, MODES[i], 33, ink)
		if profile.has_autosave(i):
			_label(636, y + 35, "SAVED", 18, INK if focused else GOLD)
		var best := profile.get_mode_best_value(i)
		var value := _format_commas(best) + (" lines" if i == PlayerProfile.GameMode.ZEN else "")
		_right(922, y + 37, value if best > 0 else "—", 28, ink)
	_center(640, 595, GOALS[selected_mode], 23, MUTED, 610)
	_box(355, 621, 570, 1, Color(accent, .42))
	var saved := profile.get_autosave_summary(selected_mode)
	var realm := int(saved.get("world_index", 0)) if title_resume_selected else selected_start_level - 1
	var locked := not title_resume_selected and not profile.is_stage_unlocked(realm + 1)
	var highlight := Color("ff878d") if locked and _lock_reject_anim > 0 else GOLD
	_center(640, 675, TranceBackground.WORLD_NAMES[realm], 31, highlight, 510)
	_center(366, 678, "‹", 42, accent, 50)
	_center(914, 678, "›", 42, accent, 50)
	var subtitle: String = TRACKS[realm]
	if title_resume_selected:
		subtitle = "Level %d    •    %s points    •    %d lines" % [saved.level, _format_commas(saved.score), saved.lines]
	elif locked:
		subtitle = "Clear stage %d in Tournament to unlock" % realm
	elif profile.get_stage_rank(realm + 1):
		subtitle += "    •    Rank " + profile.get_stage_rank(realm + 1)
	_center(640, 707, subtitle, 22, PEARL, 580)
	for i in 10:
		var x := 415 + i * 50
		if i == realm:
			_jewel(x, 750, 20, highlight)
		if not profile.is_stage_unlocked(i + 1):
			_draw_padlock_icon(Vector2(_ui_offset_x + x, 750), 16, INK if i == realm else MUTED)
		else:
			_center(x, 757, "%02d" % (i + 1), 20, INK if i == realm else PEARL, 42)
			_center(x, 787, profile.get_stage_rank(i + 1), 18, GOLD, 42)
	var action := "RESUME RUN" if title_resume_selected else ("STAGE LOCKED" if locked else "START RUN")
	_center(640, 828, action, 30, highlight if locked else accent)
	_box(-_ui_offset_x, 896, _view_w, 64, Color(INK, .86))
	_center(640, 937, "↑ ↓    Mode                ← →    Stage / Resume                East / Enter    Select", 24, PEARL, 1200)


func _pause_menu(accent: Color) -> void:
	_box(-_ui_offset_x, 0, _view_w, BASE_H, Color(INK, .68))
	_panel(255, 68, 770, 824, accent, .98)
	_center(640, 144, "P A U S E D", 41)
	_center(640, 184, TranceBackground.WORLD_NAMES[bg.get_active_world()], 24, accent, 670)
	var options := [auto_advance_worlds, show_ghost, gyro_enabled, haptics_enabled, not music.muted, bg.reduced_motion]
	for i in PAUSE_ITEMS.size():
		var y := 196 + 48 * i
		var focused := _pause_selection == i
		var ink := INK if focused else PEARL
		if focused:
			_box(306, y, 668, 46, accent)
			_jewel(328, y + 26, 6, INK)
		_label(350, y + 35, PAUSE_ITEMS[i], 25, ink)
		if i == 1 and board.game_mode == PlayerProfile.GameMode.TOURNAMENT and not board.tournament_victory_lap:
			_right(940, y + 35, "LOCKED", 23, ink)
		elif i >= 2 and i <= 7:
			_right(940, y + 35, "ON" if options[i - 2] else "OFF", 23, INK if focused else accent)
		elif i == 8:
			var detail: String = FrameBudget.DETAIL[budget.tier].to_upper()
			if _fixed_detail < 0:
				detail = "AUTO  •  " + detail
			_right(940, y + 35, "‹  %s  ›" % detail, 23, INK if focused else accent)
	_box(306, 731, 668, 1, Color(accent, .5))
	_center(640, 773, budget.readout, 20, MUTED, 730)
	_center(640, 803, budget.run_readout, 20, MUTED, 730)
	_center(640, 855, "↑ ↓   Navigate         East / Enter   Select         Start / Esc   Resume", 22, accent, 722)


func _results(accent: Color) -> void:
	var victory := state == GameState.VICTORY
	_box(-_ui_offset_x, 0, _view_w, BASE_H, Color(INK, .65))
	_panel(280, 207, 720, 546, accent, .98)
	_center(640, 278, "TEN REALMS COMPLETE" if victory else game_over_title, 40, GOLD, 680)
	_center(640, 333, "NEW PERSONAL BEST" if new_record_achieved else MODES[board.game_mode].to_upper(), 24, accent)
	_center(640, 413, _format_commas(board.score), 76, PEARL, 660)
	_center(640, 454, "%d LINES       •       LEVEL %d       •       %s" % [board.lines, board.level, _clock_label(board.run_elapsed_sec)], 26, MUTED, 645)
	_center(640, 487, "BEST STREAK   %d       •       QUADS   %d" % [board.best_streak, board.quads], 23, GOLD, 645)
	if victory:
		for i in 10:
			var rank := profile.get_stage_rank(i + 1)
			var x := 397 + i * 54
			_jewel(x, 520, 18, GOLD if rank == "S" else MUTED)
			_center(x, 527, rank if rank else "–", 21, INK, 40)
		for i in VICTORY_ITEMS.size():
			var y := 550 + 66 * i
			if _victory_selection == i:
				_box(370, y, 540, 58, accent)
			_center(640, y + 39, VICTORY_ITEMS[i], 27, INK if i == _victory_selection else PEARL, 535)
		_center(640, 719, "↑ ↓   Navigate          East / Enter   Select", 22, MUTED, 640)
	else:
		_box(370, 518, 540, 1, Color(accent, .45))
		_center(640, 590, "BEST     " + _format_commas(profile.get_mode_best_value(board.game_mode)), 28, accent)
		_center(640, 689, "East / Enter   Retry            Start / Esc   Title", 26, PEARL, 640)

