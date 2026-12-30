extends Node2D

## Main Orchestrator, Interactive Hangar Upgrade Workshop, Auto-Save Lifecycle Controller,
## and Responsive 4:3 <-> 16:9 Holographic HUD Renderer for STARBREAKER: Vanguard (Anbernic RG477V).

enum GameState {
	TITLE,
	HANGAR,
	PLAYING,
	PAUSED,
	VICTORY,
	GAME_OVER,
}

const Catalog = preload("res://scripts/flight_catalog.gd")
var lab := HangarLab.new()
var _loaner_preview := PlayerProfile.new()
var _daily_reward := 0
var _day := Catalog.utc_day()
var _day_clock := 0.0
const WORDMARK := preload("res://art/starbreaker.svg")
const INK := Color("061223")
const MUTED := Color("c1d5ea")
const SUN := Color("ffac42")
const ICE := Color("69ebff")

const DISPLAY_FONT := preload("res://art/fonts/display.tres")

const BASE_W: float = 1280.0
const BASE_H: float = 960.0
const AUTOSAVE_INTERVAL_SEC: float = 12.0

var state: int = GameState.TITLE
var profile: PlayerProfile
var mesh_factory: MeshFactory3D
var bg: WorldRenderer3D
var arena: CombatArena
var vfx: VfxEngine
var audio: SynthAudioEngine
var _menu_backdrop_layer: _MenuBackdropCanvas
var _hud_layer: _HudCanvas

var _chamfer_poly: PackedVector2Array = PackedVector2Array()
var _chamfer_border: PackedVector2Array = PackedVector2Array()
var _ui_quad: PackedVector2Array = PackedVector2Array()

var _view_w: float = BASE_W
var _view_h: float = BASE_H
var _ui_offset_x: float = 0.0
var _ui_time: float = 0.0

# Title & Menu Navigation State
var selected_mode: int = GameData.GameMode.CAMPAIGN
var selected_sector_1based: int = 1
var title_cursor: int = 0 # Launch, mode, sector, difficulty, airframe, hangar
var title_use_resume: bool = false

# Hangar Workshop Navigation State
# Rows 0..7 = 8 Upgrade Systems, Row 8 = Starting Weapon, Row 9 = Refund/Respec, Row 10 = Launch Sortie
var hangar_row: int = 0
var _hangar_return_to_title: bool = true

# Pause, Victory & Game Over Menus
var pause_cursor: int = 0
var end_cursor: int = 0
var end_title: String = "SORTIE TERMINATED"
var end_subtitle: String = ""
var new_record_flag: bool = false
var _last_salvage_shards: int = 0

# Settings & Hardware Sensors
var auto_fire_enabled: bool = true
var gyro_enabled: bool = true
var haptics_enabled: bool = true
var screen_shake_enabled: bool = true

var _gyro_tilt: Vector2 = Vector2.ZERO
var _accel_baseline: Vector3 = Vector3(0.0, -9.8, 0.0)
var _accel_initialized: bool = false

var _pickups: Array[Dictionary] = []
var _displayed_score: float = 0.0
var _shake_trauma: float = 0.0
var _shake_offset: Vector2 = Vector2.ZERO
var _autosave_clock: float = 0.0
var _autosave_badge_timer: float = 0.0
var _refit_cursor := 0
var _refit_unlock_time := 0.0
var _pause_consumed := false
var _warning_boss_name: String = ""
var _warning_boss_title: String = ""
var _showcase_autopilot: bool = false

# Click/Touch Rectangles for optional RG477V capacitive touchscreen convenience in menus/Hangar
var _touch_targets: Array[Dictionary] = []

const PAUSE_ITEMS: Array[String] = [
	"RESUME SORTIE",
	"COMBAT DIFFICULTY",
	"AUTO-FIRE CANNONS",
	"6-AXIS GYRO PARALLAX & LIGHT",
	"TACTILE HAPTICS",
	"IMPACT SCREEN SHAKE",
	"SYNTH & SFX AUDIO",
	"BANK SHARDS & END RUN AT SHOP",
	"SAVE & EXIT TO TITLE",
]


class _MenuBackdropCanvas extends Node2D:
	var game: Node2D
	func _draw() -> void:
		if game != null:
			game._draw_menu_backdrop(self)


class _HudCanvas extends Node2D:
	var game: Node2D
	func _draw() -> void:
		if game != null:
			game._draw_hud(self)


func _ready() -> void:
	get_tree().set_auto_accept_quit(false)
	_update_viewport_metrics()

	InputSetup.configure()
	profile = PlayerProfile.new()
	profile.load_profile()
	lab.setup(self)

	selected_mode = profile.pref_last_mode
	selected_sector_1based = clampi(profile.unlocked_sectors, 1, GameData.SECTOR_COUNT)
	auto_fire_enabled = profile.pref_auto_fire
	gyro_enabled = profile.pref_gyro_parallax
	haptics_enabled = profile.pref_haptics
	screen_shake_enabled = profile.pref_screen_shake

	# Synthesize 512x512 PBR aerospace micro-normal maps, 256x256 HDR VFX textures & high-poly 3D meshes across all 8 CPU cores
	mesh_factory = MeshFactory3D.new()
	mesh_factory.build_all()

	bg = WorldRenderer3D.new()
	bg.setup(mesh_factory)
	add_child(bg)

	arena = CombatArena.new()
	arena.z_index = 1
	arena.use_3d_renderer = true
	arena.vfx_flare_tex = mesh_factory.tex_flare_soft
	arena.vfx_orb_tex = mesh_factory.tex_plasma_orb
	arena.vfx_beam_tex = mesh_factory.tex_beam_core
	add_child(arena)
	arena.update_arena_bounds(Vector2(_view_w, _view_h))
	_connect_arena_signals()

	vfx = VfxEngine.new()
	vfx.z_index = 6
	add_child(vfx)
	vfx.setup_textures(mesh_factory.tex_flare_soft, mesh_factory.tex_plasma_orb, mesh_factory.tex_beam_core)

	audio = SynthAudioEngine.new()
	audio.muted = profile.pref_audio_muted
	add_child(audio)
	audio.beat_hit.connect(_on_audio_beat)

	_chamfer_poly.resize(8)
	_chamfer_border.resize(9)
	_ui_quad.resize(4)

	var unshaded := CanvasItemMaterial.new()
	unshaded.light_mode = CanvasItemMaterial.LIGHT_MODE_UNSHADED

	_menu_backdrop_layer = _MenuBackdropCanvas.new()
	_menu_backdrop_layer.game = self
	_menu_backdrop_layer.z_index = 11
	_menu_backdrop_layer.material = unshaded
	add_child(_menu_backdrop_layer)

	_hud_layer = _HudCanvas.new()
	_hud_layer.game = self
	_hud_layer.z_index = 15
	_hud_layer.material = unshaded
	add_child(_hud_layer)

	_sync_title_preview(true)
	_apply_power_saving_fps_cap()
	_check_cli_showcase_args()


func _apply_power_saving_fps_cap() -> void:
	var refitting := state == GameState.PLAYING and arena.awaiting_choice()
	if state == GameState.PAUSED or refitting:
		bg.budget.pause_recording()
	# Follow display vsync during play and cap menus at 60 FPS to save battery.
	if _showcase_autopilot:
		Engine.max_fps = 0
		return
	if state == GameState.PLAYING and not refitting and not (OS.get_name() == "Linux" and DisplayServer.window_get_vsync_mode() == DisplayServer.VSYNC_DISABLED):
		Engine.max_fps = 0
	else:
		Engine.max_fps = 60


func _notification(what: int) -> void:
	if what == NOTIFICATION_APPLICATION_PAUSED or what == NOTIFICATION_APPLICATION_FOCUS_OUT:
		if state == GameState.PLAYING:
			_save_checkpoint(true)
			if what == NOTIFICATION_APPLICATION_PAUSED:
				pause_cursor = 0
				state = GameState.PAUSED
				_apply_power_saving_fps_cap()
		elif state == GameState.PAUSED:
			_save_checkpoint(false)
		else:
			_persist_settings()
	elif what == NOTIFICATION_WM_GO_BACK_REQUEST:
		if state == GameState.PLAYING:
			pause_cursor = 0
			state = GameState.PAUSED
			_save_checkpoint(true)
			_apply_power_saving_fps_cap()
		elif state == GameState.PAUSED:
			_exit_sortie_to_title(true)
		elif state == GameState.HANGAR:
			state = GameState.TITLE
			_apply_power_saving_fps_cap()
	elif what == NOTIFICATION_WM_CLOSE_REQUEST:
		if state == GameState.PLAYING or state == GameState.PAUSED:
			_save_checkpoint(false)
		else:
			_persist_settings()
		get_tree().quit()


func _persist_settings() -> void:
	if profile == null:
		return
	profile.pref_last_mode = selected_mode
	profile.pref_auto_fire = auto_fire_enabled
	profile.pref_gyro_parallax = gyro_enabled
	profile.pref_haptics = haptics_enabled
	profile.pref_screen_shake = screen_shake_enabled
	if audio != null:
		profile.pref_audio_muted = audio.muted
	profile.save_profile()


func _save_checkpoint(show_badge: bool) -> void:
	if profile == null or arena == null or not arena.is_active:
		return
	_autosave_clock = 0.0
	if profile.save_active_session(arena.game_mode, arena.serialize_session()):
		if show_badge:
			_autosave_badge_timer = 1.8
	_persist_settings()


func _pulse_haptics(duration_ms: int, strength: float = 0.5) -> void:
	if not haptics_enabled:
		return
	var amp := clampf(strength, 0.1, 1.0)
	if OS.has_feature("android") or OS.has_feature("mobile"):
		Input.vibrate_handheld(duration_ms, amp)
	for pad_id in Input.get_connected_joypads():
		Input.start_joy_vibration(pad_id, amp * 0.65, amp, float(duration_ms) / 1000.0)


func _connect_arena_signals() -> void:
	arena.sfx_requested.connect(func(sfx_name: String, pitch: float) -> void:
		audio.play_sfx(sfx_name, pitch)
	)
	arena.explosion_triggered.connect(func(pos: Vector2, rad: float, col: Color, is_major: bool) -> void:
		vfx.spawn_explosion(pos, rad, col, is_major)
		bg.spawn_3d_explosion_light(pos, rad, col, is_major)
		if is_major:
			bg.trigger_shockwave(pos, clampf(rad / 340.0, 0.45, 1.0))
	)
	arena.hit_spark_triggered.connect(func(pos: Vector2, col: Color, is_heavy: bool) -> void:
		vfx.spawn_hit_sparks(pos, col, is_heavy)
	)
	arena.pickup_collected.connect(func(label: String, color: Color) -> void:
		_pickups.push_front({"text": label, "color": color, "until": _ui_time + 2.0})
		if _pickups.size() > 4:
			_pickups.pop_back()
	)
	arena.banner_requested.connect(func(pos: Vector2, text: String, col: Color, fsize: int) -> void:
		vfx.spawn_banner(pos, text, col, fsize)
	)
	arena.haptics_requested.connect(func(dur_ms: int, strength: float) -> void:
		_pulse_haptics(dur_ms, strength)
	)
	arena.camera_shake_requested.connect(func(amount: float) -> void:
		if screen_shake_enabled:
			_shake_trauma = clampf(_shake_trauma + amount, 0.0, 1.0)
	)
	arena.boss_warning_started.connect(func(b_name: String, b_title: String) -> void:
		_warning_boss_name = b_name
		_warning_boss_title = b_title
		audio.boss_mode = true
	)
	arena.checkpoint_reached.connect(func() -> void:
		var active_sec := arena.systems.scenery_sector()
		if bg.get_active_sector() != active_sec:
			bg.set_sector(active_sec, false)
			audio.set_sector(active_sec)
		audio.boss_mode = arena.boss_active
		if arena.awaiting_choice():
			_prepare_refit()
		_save_checkpoint(true)
	)
	arena.sector_cleared.connect(func(sec_num: int, dmg_taken: int, killed: int, spawned: int) -> void:
		audio.boss_mode = false
		var res := profile.record_sector_clear(sec_num, dmg_taken, killed, spawned)
		if arena.game_mode == GameData.GameMode.CAMPAIGN:
			selected_sector_1based = clampi(sec_num + 1, 1, profile.unlocked_sectors)
		var rk := str(res["rank"])
		var bonus := int(res["shard_bonus"])
		var unl_ship := int(res["newly_unlocked_ship"])
		bg.trigger_warp(0.95)
		vfx.spawn_banner(Vector2(_view_w * 0.5, _view_h * 0.36), "★ SECTOR %02d CLEARED  [RANK %s] ★" % [sec_num, rk], Color(1.0, 0.90, 0.32), 30, 2.2)
		vfx.spawn_banner(Vector2(_view_w * 0.5, _view_h * 0.42), "COMMAND BONUS  +◆%d AETHER SHARDS" % bonus, Color(0.32, 0.95, 1.0), 22, 2.2)
		if unl_ship >= 0:
			var sh_name := str(GameData.SHIPS[unl_ship]["name"])
			vfx.spawn_banner(Vector2(_view_w * 0.5, _view_h * 0.48), "NEW STRIKER UNLOCKED: %s!" % sh_name, Color(1.0, 0.38, 0.88), 24, 2.5)
	)
	arena.campaign_victory_triggered.connect(func() -> void:
		_finish_sortie(true)
	)
	arena.player_destroyed.connect(func() -> void:
		_finish_sortie(false)
	)


func _finish_sortie(is_victory: bool) -> void:
	arena.is_active = false
	audio.boss_mode = false
	audio.target_intensity = 0.28
	_last_salvage_shards = 0
	_daily_reward = 0
	var daily := arena.game_mode == GameData.GameMode.DAILY
	if not is_victory and not daily:
		_last_salvage_shards = arena.compute_salvage_shards()
		if arena.game_mode == GameData.GameMode.CAMPAIGN:
			var reached_sec := clampi(arena.sector_index + 1, 1, profile.unlocked_sectors)
			selected_sector_1based = reached_sec
			profile.record_sector_failure(reached_sec)

	if daily:
		new_record_flag = arena.score > profile.get_mode_best_score(arena.game_mode)
		_daily_reward = profile.record_daily(arena.systems.day, arena.score, is_victory)
	else:
		profile.add_shards(arena.run_shards_collected + _last_salvage_shards)
		new_record_flag = profile.update_mode_record(arena.game_mode, arena.score)
	profile.total_kills += arena.total_run_kills
	profile.clear_active_session(arena.game_mode)
	_persist_settings()

	end_cursor = 0
	if is_victory:
		state = GameState.VICTORY
		end_title = "HYPERION VANGUARD VICTORIOUS!" if arena.game_mode == GameData.GameMode.CAMPAIGN else "COLOSSUS RUSH CONQUERED!"
		end_subtitle = "All Sector Dreadnoughts Neutralized — Airspace Secured"
		audio.play_sfx("overdrive", 1.15)
	else:
		state = GameState.GAME_OVER
		end_title = "STRIKER HULL BREACHED"
		end_subtitle = "Checkpoint Preserved at %s — Upgrade in Hangar or Retry Immediately" % str(GameData.SECTORS[arena.sector_index]["code"])
	if daily:
		end_title = "DAILY CLEARED" if is_victory else "DAILY CHALLENGE"
		end_subtitle = "%s    /    %s" % [Catalog.DAILY[arena.systems.daily][0], "First clear   +120 shards" if _daily_reward else "Retry for a higher score"]
	_apply_power_saving_fps_cap()


func _sync_title_preview(instant: bool = false) -> void:
	if profile.has_autosave(selected_mode):
		title_use_resume = true
		var sum := profile.get_autosave_summary(selected_mode)
		var sec := clampi(int(sum.get("sector_index", 0)), 0, GameData.SECTOR_COUNT - 1)
		bg.set_sector(sec, instant)
		audio.set_sector(sec)
	else:
		title_use_resume = false
		if not profile.is_sector_unlocked(selected_sector_1based):
			selected_sector_1based = clampi(profile.unlocked_sectors, 1, GameData.SECTOR_COUNT)
		var sec2 := posmod(selected_sector_1based - 1, GameData.SECTOR_COUNT)
		if selected_mode in [GameData.GameMode.DAILY, GameData.GameMode.BOSS_RUSH]:
			sec2 = 0
		bg.set_sector(sec2, instant)
		audio.set_sector(sec2)
	audio.boss_mode = false
	audio.target_intensity = 0.28


func _launch_selected_sortie() -> void:
	bg.budget.reset_history()
	_pickups.clear()
	vfx.clear_all()
	_day = Catalog.utc_day()
	var resume_data := {}
	if title_use_resume and profile.has_autosave(selected_mode):
		resume_data = profile.load_active_session(selected_mode)

	if not resume_data.is_empty():
		arena.restore_session(profile, resume_data)
	else:
		profile.clear_active_session(selected_mode)
		var start_sec := (selected_sector_1based - 1) if selected_mode != GameData.GameMode.BOSS_RUSH else 0
		arena.start_new_sortie(profile, selected_mode, start_sec)

	_displayed_score = float(arena.score)
	bg.set_sector(arena.systems.scenery_sector(), false)
	bg.trigger_warp(0.85)
	audio.set_sector(arena.systems.scenery_sector())
	audio.target_intensity = 0.76
	audio.play_sfx("ui_confirm", 1.1)

	state = GameState.PLAYING
	_pause_consumed = Input.is_action_just_pressed("pause_game")
	if arena.awaiting_choice():
		_prepare_refit()
	else:
		_apply_power_saving_fps_cap()
	_persist_settings()


func _exit_sortie_to_title(save_run: bool) -> void:
	if save_run and arena.is_active:
		_save_checkpoint(false)
	arena.is_active = false
	arena.clear_entities()
	vfx.clear_all()
	state = GameState.TITLE
	_sync_title_preview(false)
	_apply_power_saving_fps_cap()


func _on_audio_beat(_beat_idx: int) -> void:
	bg.beat_pulse = 0.85


func _update_viewport_metrics() -> void:
	var vp := get_viewport_rect().size
	if vp.x >= 200.0 and vp.y >= 200.0:
		_view_w = vp.x
		_view_h = vp.y
	else:
		_view_w = BASE_W
		_view_h = BASE_H
	_ui_offset_x = (_view_w - BASE_W) * 0.5
	if arena != null:
		arena.update_arena_bounds(Vector2(_view_w, _view_h))


func _update_gyro(delta: float) -> void:
	if not gyro_enabled:
		_gyro_tilt = _gyro_tilt.lerp(Vector2.ZERO, clampf(delta * 8.0, 0.0, 1.0))
		bg.gyro_tilt = _gyro_tilt
		return

	var gyro := Input.get_gyroscope()
	var accel := Input.get_accelerometer()
	var has_hw := (gyro.length_squared() > 0.0001) or (accel.length_squared() > 0.1)

	if has_hw:
		if not _accel_initialized and accel.length_squared() > 0.1:
			_accel_baseline = accel
			_accel_initialized = true
		elif accel.length_squared() > 0.1:
			_accel_baseline = _accel_baseline.lerp(accel, clampf(delta * 0.65, 0.0, 1.0))
		var rel := (accel - _accel_baseline) * 0.16
		var target := Vector2(
			clampf(rel.x + gyro.y * 0.35, -1.0, 1.0),
			clampf(-rel.y + gyro.x * 0.35, -1.0, 1.0)
		)
		_gyro_tilt = _gyro_tilt.lerp(target, clampf(delta * 10.0, 0.0, 1.0))
	else:
		var ship_lean := ((arena.player_pos.x / maxf(_view_w, 1.0)) - 0.5) * 0.35 if state == GameState.PLAYING else 0.0
		var fallback := Vector2(sin(_ui_time * 0.7) * 0.14 + ship_lean, cos(_ui_time * 0.52) * 0.12)
		_gyro_tilt = _gyro_tilt.lerp(fallback, clampf(delta * 4.0, 0.0, 1.0))

	bg.gyro_tilt = _gyro_tilt


# --- Main Frame Loop & Input Handling ---

func _process(delta: float) -> void:
	_ui_time += delta
	if state == GameState.TITLE:
		_day_clock -= delta
		if _day_clock <= 0:
			_day = Catalog.utc_day()
			_day_clock = 1.0
	_update_viewport_metrics()
	_update_gyro(delta)

	bg.bass_energy = audio.env_bass
	bg.high_energy = audio.env_high

	if _autosave_badge_timer > 0.0:
		_autosave_badge_timer = maxf(0.0, _autosave_badge_timer - delta)

	var pause_requested := Input.is_action_just_pressed("pause_game") and not _pause_consumed
	_pause_consumed = false
	if state == GameState.PLAYING and pause_requested:
		pause_cursor = 0
		state = GameState.PAUSED
		_save_checkpoint(true)
		_apply_power_saving_fps_cap()
		audio.play_sfx("ui_move", 0.9)

	if state == GameState.PLAYING and arena.awaiting_choice():
		# There is no decision timer. Ignore fire held across the wave boundary.
		if _showcase_autopilot:
			_refit_unlock_time = 0
			_install_refit(0)
		elif _ui_time >= _refit_unlock_time:
			var nav := int(Input.is_action_just_pressed("ui_nav_right")) - int(Input.is_action_just_pressed("ui_nav_left"))
			if nav == 0 and arena.systems.market_open:
				nav = int(Input.is_action_just_pressed("ui_nav_down")) - int(Input.is_action_just_pressed("ui_nav_up"))
			if nav != 0:
				_refit_cursor = posmod(_refit_cursor + nav, _choice_count())
				audio.play_sfx("ui_move", 1.0)
			if Input.is_action_just_pressed("confirm_ui"):
				_install_refit(_refit_cursor)
		_hud_layer.queue_redraw()
		return

	if state == GameState.PLAYING:
		bg.budget.record_frame(Time.get_ticks_usec())
		while not _pickups.is_empty() and _pickups.back()["until"] <= _ui_time:
			_pickups.pop_back()
		var move_vec := InputSetup.get_move_vector()
		var focusing := Input.is_action_pressed("focus_mode")
		var firing := auto_fire_enabled or Input.is_action_pressed("fire_weapon")

		if _showcase_autopilot:
			move_vec = Vector2(cos(_ui_time * 1.9) * 0.75, sin(_ui_time * 2.4) * 0.25)
			firing = true

		if Input.is_action_just_pressed("phase_dash"):
			arena.trigger_phase_dash(move_vec)
		if Input.is_action_just_pressed("overdrive_burst"):
			arena.trigger_overdrive()
		if Input.is_action_just_pressed("cycle_weapon"):
			arena.cycle_primary_weapon()
		if Input.is_action_just_pressed("chrono") and arena.trigger_chrono():
			bg.trigger_shockwave(arena.player_pos, 0.74)

		arena.step_simulation(delta, move_vec, firing, focusing)

		if arena.systems.scenery_sector() != bg.get_active_sector():
			bg.set_sector(arena.systems.scenery_sector(), false)
			audio.set_sector(arena.systems.scenery_sector())

		var w_col: Color = GameData.WEAPONS[arena.weapon_type]["color"]
		bg.intensity = clampf(0.42 + arena.chain_mult * 0.04, 0.35, 1.15)
		bg.overdrive_level = 1.0 if arena.overdrive_timer > 0.0 else 0.0
		bg.target_cam_roll = arena.stage_cam_roll
		bg.target_altitude = arena.stage_altitude
		bg.target_stage_speed = arena.stage_speed_mult * (1.25 if arena.in_slipstream else 1.0)
		bg.target_wind_x = arena.stage_wind_x
		if arena.stage_event_timer > 0.0:
			var ecol := arena.stage_event_col
			bg.target_event_tint = Color(ecol.r * 0.14, ecol.g * 0.14, ecol.b * 0.14)
		elif arena.boss_active and arena.boss_phase >= 2:
			var p_col := Color(1.0, 0.38, 0.45) if arena.boss_phase == 2 else Color(1.0, 0.82, 0.32)
			bg.target_event_tint = Color(p_col.r * 0.08, p_col.g * 0.08, p_col.b * 0.08)
		else:
			bg.target_event_tint = Color(0.0, 0.0, 0.0)
		bg.update_ship_telemetry(arena.player_pos, w_col, 0.75 + (0.5 if arena.overdrive_timer > 0.0 else 0.0))
		bg.update_boss_telemetry(arena.boss_active, arena.boss_pos, GameData.SECTORS[arena.boss_variant]["accent"])
		audio.target_intensity = clampf(0.68 + arena.chain_mult * 0.03 + (0.12 if arena.stage_event_timer > 0.0 else 0.0), 0.65, 1.10)

		_displayed_score = lerpf(_displayed_score, float(arena.score), clampf(delta * 14.0, 0.0, 1.0))
		if absf(_displayed_score - float(arena.score)) < 1.5:
			_displayed_score = float(arena.score)

		_autosave_clock += delta
		if _autosave_clock >= AUTOSAVE_INTERVAL_SEC:
			_save_checkpoint(false)
	else:
		bg.intensity = 0.32
		bg.overdrive_level = 0.0
		bg.target_cam_roll = 0.0
		bg.target_altitude = 1.0
		bg.target_stage_speed = 1.0
		bg.target_wind_x = 0.0
		bg.target_event_tint = Color(0.0, 0.0, 0.0)
		bg.update_boss_telemetry(false, Vector2.ZERO, Color.WHITE)

	# Decay bounded camera shake
	if _shake_trauma > 0.0:
		_shake_trauma = maxf(0.0, _shake_trauma - delta * 2.4)
		var mag := _shake_trauma * _shake_trauma * (3.0 if arena.is_focusing else 8.0)
		_shake_offset = Vector2(sin(_ui_time * 67.0), cos(_ui_time * 59.0)) * mag
	else:
		_shake_offset = Vector2.ZERO
	arena.position = _shake_offset
	vfx.position = _shake_offset

	var mode_3d := WorldRenderer3D.MODE_COMBAT
	if state == GameState.TITLE:
		mode_3d = WorldRenderer3D.MODE_TITLE
	elif state == GameState.HANGAR:
		mode_3d = WorldRenderer3D.MODE_HANGAR
	bg.customization_cursor = lab.cursor if state == GameState.HANGAR and lab.tab == 2 else -1
	var preview := profile
	if state == GameState.TITLE and selected_mode == GameData.GameMode.DAILY:
		_loaner_preview.paint = profile.paint
		_loaner_preview.trail = profile.trail
		preview = _loaner_preview
	bg.sync_frame(delta, Vector2(_view_w, _view_h), mode_3d, arena, preview, _ui_time, _ui_offset_x, _shake_offset)

	_menu_backdrop_layer.queue_redraw()
	_hud_layer.queue_redraw()


func _prepare_refit() -> void:
	_refit_cursor = 0
	_refit_unlock_time = _ui_time + 0.35
	_apply_power_saving_fps_cap()


func _choice_count() -> int:
	if arena.systems.market_open:
		return Catalog.MARKET.size()
	return maxi(arena.refit_offers.size(), arena.systems.routes.size())


func _install_refit(slot: int) -> void:
	if _ui_time < _refit_unlock_time or slot < 0 or slot >= _choice_count():
		return
	if arena.systems.market_open:
		if not arena.systems.buy_prototype(slot):
			audio.play_sfx("hull_hit", 1.4)
			return
	elif not arena.systems.routes.is_empty():
		arena.systems.choose_route(slot)
	else:
		arena.install_refit(slot)
		_apply_power_saving_fps_cap()
		return
	audio.play_sfx("ui_confirm", 1.1)
	_apply_power_saving_fps_cap()


func _unhandled_input(event: InputEvent) -> void:
	if state == GameState.PLAYING and not arena.awaiting_choice():
		return

	# Optional Capacitive Touchscreen Tap Support on Menus & Hangar Workshop
	if (event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT) or (event is InputEventScreenTouch and event.pressed):
		var tap_pos: Vector2 = event.position
		for t in _touch_targets:
			var r: Rect2 = t["rect"]
			if r.has_point(tap_pos):
				_handle_touch_action(str(t["id"]), int(t.get("arg", 0)))
				get_viewport().set_input_as_handled()
				return

	match state:
		GameState.TITLE:
			_input_title(event)
		GameState.HANGAR:
			_input_hangar(event)
		GameState.PAUSED:
			_input_paused(event)
		GameState.VICTORY, GameState.GAME_OVER:
			_input_end_screen(event)


func _input_title(event: InputEvent) -> void:
	if event.is_action_pressed("open_hangar"):
		_open_hangar(true)
		return
	if event.is_action_pressed("ui_nav_up"):
		title_cursor = posmod(title_cursor - 1, 6)
		audio.play_sfx("ui_move", 1.0)
	elif event.is_action_pressed("ui_nav_down"):
		title_cursor = posmod(title_cursor + 1, 6)
		audio.play_sfx("ui_move", 0.95)
	elif event.is_action_pressed("ui_nav_left") or event.is_action_pressed("ui_nav_right"):
		var dir := 1 if event.is_action_pressed("ui_nav_right") else -1
		_adjust_title_option(title_cursor, dir)
	elif event.is_action_pressed("confirm_ui"):
		if title_cursor == 5:
			_open_hangar(true)
		elif selected_mode == GameData.GameMode.DAILY:
			_launch_selected_sortie()
		elif title_cursor == 4 and not profile.is_ship_unlocked(profile.selected_ship):
			_open_hangar(true)
		elif title_cursor == 3:
			_adjust_title_option(3, 1)
		else:
			_launch_selected_sortie()


func _adjust_title_option(row: int, dir: int) -> void:
	if selected_mode == GameData.GameMode.DAILY and row in [2, 3, 4]:
		return
	match row:
		0:
			if profile.has_autosave(selected_mode):
				title_use_resume = not title_use_resume
				audio.play_sfx("ui_move", 1.08)
		1:
			selected_mode = posmod(selected_mode + dir, GameData.MODE_COUNT)
			_sync_title_preview(false)
			audio.play_sfx("ui_move", 1.05)
		2:
			if selected_mode != GameData.GameMode.BOSS_RUSH:
				var max_sec := maxi(1, profile.unlocked_sectors)
				selected_sector_1based = posmod(selected_sector_1based - 1 + dir, max_sec) + 1
				title_use_resume = false
				var sec0 := selected_sector_1based - 1
				bg.set_sector(sec0, false)
				audio.set_sector(sec0)
				audio.play_sfx("ui_move", 1.1)
		3:
			profile.pref_difficulty = posmod(profile.pref_difficulty + dir, GameData.DIFFICULTY_COUNT)
			profile.save_profile()
			audio.play_sfx("ui_move", 1.06)
		4:
			_cycle_unlocked_or_preview_ship(dir)
		5:
			_open_hangar(true)


func _cycle_unlocked_or_preview_ship(dir: int) -> void:
	for step in range(1, GameData.SHIP_COUNT + 1):
		var cand := posmod(profile.selected_ship + dir * step, GameData.SHIP_COUNT)
		if profile.is_ship_unlocked(cand):
			profile.selected_ship = cand
			profile.save_profile()
			audio.play_sfx("weapon_switch", 1.0 + float(cand) * 0.08)
			return


func _open_hangar(from_title: bool) -> void:
	_hangar_return_to_title = from_title
	lab.tab = 0
	hangar_row = 0
	for row in GameData.UPGRADE_COUNT:
		if profile.can_purchase_upgrade(row):
			hangar_row = row
			break
	state = GameState.HANGAR
	_apply_power_saving_fps_cap()
	audio.play_sfx("ui_confirm", 1.05)


func _input_hangar(event: InputEvent) -> void:
	if lab.handle(event):
		return
	if event.is_action_pressed("cancel_ui") or event.is_action_pressed("pause_game"):
		state = GameState.TITLE
		_sync_title_preview(false)
		audio.play_sfx("ui_move", 0.9)
		return

	# L1 / R1 or Cycle Weapon switches Striker Ship in Hangar!
	if event.is_action_pressed("focus_mode"): # L1
		_hangar_switch_ship(-1)
		return
	if event.is_action_pressed("phase_dash") and not event.is_action_pressed("cancel_ui"): # R1
		_hangar_switch_ship(1)
		return

	if event.is_action_pressed("ui_nav_up"):
		hangar_row = posmod(hangar_row - 1, 11)
		audio.play_sfx("ui_move", 1.02)
	elif event.is_action_pressed("ui_nav_down"):
		hangar_row = posmod(hangar_row + 1, 11)
		audio.play_sfx("ui_move", 0.98)
	elif event.is_action_pressed("ui_nav_left") or event.is_action_pressed("ui_nav_right"):
		var dir := 1 if event.is_action_pressed("ui_nav_right") else -1
		if hangar_row == 8:
			profile.selected_start_weapon = posmod(profile.selected_start_weapon + dir, GameData.WEAPON_COUNT)
			profile.save_profile()
			audio.play_sfx("weapon_switch", 1.05)
		else:
			_hangar_switch_ship(dir)
	elif event.is_action_pressed("confirm_ui"):
		_activate_hangar_row(hangar_row)


func _hangar_switch_ship(dir: int) -> void:
	var nxt := posmod(profile.selected_ship + dir, GameData.SHIP_COUNT)
	profile.selected_ship = nxt
	if profile.is_ship_unlocked(nxt):
		profile.save_profile()
	audio.play_sfx("ui_move", 1.1)


func _activate_hangar_row(row: int) -> void:
	# If viewing a locked ship, allow buying/unlocking it right here if shards suffice!
	if not profile.is_ship_unlocked(profile.selected_ship) and row < 10:
		var s_idx := profile.selected_ship
		if profile.unlock_ship(s_idx):
			audio.play_sfx("overdrive", 1.2)
			_pulse_haptics(35, 0.65)
			vfx.spawn_explosion(Vector2(_ui_offset_x + 280.0, 330.0), 180.0, GameData.SHIPS[s_idx]["color_primary"], true)
			vfx.spawn_banner(Vector2(_ui_offset_x + 280.0, 220.0), "UNLOCKED %s!" % str(GameData.SHIPS[s_idx]["name"]), Color(1.0, 0.9, 0.3), 24)
			return

	if row >= 0 and row < GameData.UPGRADE_COUNT:
		if profile.purchase_upgrade(row):
			var u_info: Dictionary = GameData.UPGRADES[row]
			var new_lv := profile.get_upgrade_level(row)
			audio.play_sfx("upgrade", 0.95 + float(new_lv) * 0.06)
			_pulse_haptics(22, 0.45)
			vfx.spawn_hit_sparks(Vector2(_ui_offset_x + 880.0, 178.0 + float(row) * 66.0), u_info["color"], true)
			vfx.spawn_banner(Vector2(_ui_offset_x + 280.0, 235.0), "%s LV.%d!" % [str(u_info["short"]), new_lv], u_info["color"], 22)
		else:
			audio.play_sfx("hull_hit", 1.4)
	elif row == 8:
		profile.selected_start_weapon = (profile.selected_start_weapon + 1) % GameData.WEAPON_COUNT
		profile.save_profile()
		audio.play_sfx("weapon_switch", 1.08)
	elif row == 9:
		var refunded := profile.refund_all_upgrades()
		if refunded > 0:
			audio.play_sfx("powerup", 0.92)
			vfx.spawn_banner(Vector2(_ui_offset_x + 880.0, 720.0), "REFUNDED +◆%d SHARDS" % refunded, Color(0.35, 0.96, 1.0), 22)
		else:
			audio.play_sfx("ui_move", 0.8)
	elif row == 10:
		if not profile.is_ship_unlocked(profile.selected_ship):
			profile.selected_ship = 0
		title_use_resume = false
		_launch_selected_sortie()


func _resume_flight() -> void:
	# Start also confirms menus. Consume this press before polling flight input.
	_pause_consumed = true
	_refit_unlock_time = _ui_time + 0.35
	state = GameState.PLAYING
	_apply_power_saving_fps_cap()
	audio.play_sfx("ui_confirm", 1.0)


func _input_paused(event: InputEvent) -> void:
	if event.is_action_pressed("pause_game") or event.is_action_pressed("cancel_ui"):
		_resume_flight()
		return
	if event.is_action_pressed("ui_nav_up"):
		pause_cursor = posmod(pause_cursor - 1, PAUSE_ITEMS.size())
		audio.play_sfx("ui_move", 1.02)
	elif event.is_action_pressed("ui_nav_down"):
		pause_cursor = posmod(pause_cursor + 1, PAUSE_ITEMS.size())
		audio.play_sfx("ui_move", 0.98)
	elif event.is_action_pressed("confirm_ui") or event.is_action_pressed("ui_nav_left") or event.is_action_pressed("ui_nav_right"):
		var is_confirm := event.is_action_pressed("confirm_ui")
		var dir_p := -1 if event.is_action_pressed("ui_nav_left") else 1
		match pause_cursor:
			0:
				if is_confirm:
					_resume_flight()
			1:
				if arena.game_mode == GameData.GameMode.DAILY:
					return
				profile.pref_difficulty = posmod(profile.pref_difficulty + dir_p, GameData.DIFFICULTY_COUNT)
				arena.difficulty_level = profile.pref_difficulty
				_persist_settings()
				audio.play_sfx("ui_move", 1.08)
			2:
				auto_fire_enabled = not auto_fire_enabled
				_persist_settings()
				audio.play_sfx("ui_move", 1.1)
			3:
				gyro_enabled = not gyro_enabled
				_persist_settings()
				audio.play_sfx("ui_move", 1.1)
			4:
				haptics_enabled = not haptics_enabled
				_persist_settings()
				if haptics_enabled:
					_pulse_haptics(20, 0.5)
				audio.play_sfx("ui_move", 1.1)
			5:
				screen_shake_enabled = not screen_shake_enabled
				_persist_settings()
				audio.play_sfx("ui_move", 1.1)
			6:
				audio.muted = not audio.muted
				_persist_settings()
				if not audio.muted:
					audio.play_sfx("ui_move", 1.1)
			7:
				if is_confirm:
					if arena.game_mode != GameData.GameMode.DAILY:
						profile.add_shards(arena.run_shards_collected)
					profile.clear_active_session(arena.game_mode)
					profile.save_profile()
					arena.is_active = false
					arena.clear_entities()
					vfx.clear_all()
					_open_hangar(true)
			8:
				if is_confirm:
					_exit_sortie_to_title(true)


func _input_end_screen(event: InputEvent) -> void:
	if event.is_action_pressed("ui_nav_up") or event.is_action_pressed("ui_nav_down"):
		end_cursor = posmod(end_cursor + (1 if event.is_action_pressed("ui_nav_down") else -1), 3)
		audio.play_sfx("ui_move", 1.0)
	elif event.is_action_pressed("confirm_ui"):
		match end_cursor:
			0: # Open Hangar Workshop to spend newly earned Aether Shards!
				_open_hangar(true)
			1: # Launch Immediate Re-Sortie
				title_use_resume = false
				_launch_selected_sortie()
			2: # Return to Title
				state = GameState.TITLE
				_sync_title_preview(false)
				audio.play_sfx("ui_move", 0.95)


func _handle_touch_action(id: String, arg: int) -> void:
	match id:
		"lab_tab": lab.change(arg)
		"lab_item": lab.activate(arg)
		"refit":
			if state == GameState.PLAYING:
				_install_refit(arg)
		"title_launch":
			_launch_selected_sortie()
		"title_hangar":
			_open_hangar(true)
		"title_mode":
			selected_mode = posmod(selected_mode + arg, GameData.MODE_COUNT)
			_sync_title_preview(false)
			audio.play_sfx("ui_move", 1.05)
		"title_sector":
			_adjust_title_option(2, arg)
		"title_diff":
			_adjust_title_option(3, arg)
		"title_ship":
			_adjust_title_option(4, arg)
		"title_star_node":
			if arg >= 1 and arg <= profile.unlocked_sectors and selected_mode not in [GameData.GameMode.BOSS_RUSH, GameData.GameMode.DAILY]:
				selected_sector_1based = arg
				title_use_resume = false
				var sec0 := selected_sector_1based - 1
				bg.set_sector(sec0, false)
				audio.set_sector(sec0)
				audio.play_sfx("ui_move", 1.12)
		"hangar_ship":
			_hangar_switch_ship(arg)
		"hangar_ship_set":
			profile.selected_ship = clampi(arg, 0, GameData.SHIP_COUNT - 1)
			if profile.is_ship_unlocked(profile.selected_ship):
				profile.save_profile()
			audio.play_sfx("ui_move", 1.12)
		"hangar_weapon_set":
			profile.selected_start_weapon = clampi(arg, 0, GameData.WEAPON_COUNT - 1)
			hangar_row = 8
			profile.save_profile()
			audio.play_sfx("weapon_switch", 1.08)
		"hangar_row":
			hangar_row = arg
			_activate_hangar_row(arg)
		"hangar_back":
			state = GameState.TITLE
			_sync_title_preview(false)
		"pause_row":
			pause_cursor = arg
			var ev := InputEventAction.new()
			ev.action = "confirm_ui"
			ev.pressed = true
			_input_paused(ev)
		"end_row":
			end_cursor = arg
			var ev2 := InputEventAction.new()
			ev2.action = "confirm_ui"
			ev2.pressed = true
			_input_end_screen(ev2)


# ==============================================================================
# Flight instruments and menus
# ==============================================================================

func _draw_menu_backdrop(canvas: CanvasItem) -> void:
	if state == GameState.HANGAR:
		var s_col: Color = GameData.SHIPS[profile.selected_ship]["color_primary"]
		var lb_x := _ui_offset_x + 26.0
		var lb_w := 488.0
		# Frame around the transparent 3D Carrier Catapult Observation Window (`Rect2(lb_x + 18, 154, 452, 314)`)
		# so the real 3D PBR Carrier Flight Deck, Close-Up 3/4 3D Hero Striker & 3D Target Construct shine right through!
		var top_tabs_bg := Rect2(lb_x, 86.0, lb_w, 66.0)
		_draw_chamfer_panel(canvas, top_tabs_bg, s_col, 0.94, false, 14.0)
		var bot_stats_bg := Rect2(lb_x, 472.0, lb_w, 462.0)
		_draw_chamfer_panel(canvas, bot_stats_bg, s_col, 0.94, false, 16.0)
		canvas.draw_rect(Rect2(lb_x, 150.0, 18.0, 324.0), Color(0.014, 0.022, 0.052, 0.94), true)
		canvas.draw_rect(Rect2(lb_x + lb_w - 18.0, 150.0, 18.0, 324.0), Color(0.014, 0.022, 0.052, 0.94), true)

		var range_r := Rect2(lb_x + 18.0, 154.0, lb_w - 36.0, 314.0)
		_draw_chamfer_panel(canvas, range_r, s_col, 0.06, false, 12.0)


func _draw_hud(canvas: CanvasItem) -> void:
	_touch_targets.clear()
	match state:
		GameState.TITLE:
			_draw_title_screen(canvas)
		GameState.HANGAR:
			if lab.tab > 0:
				lab.draw(canvas)
			else:
				_draw_hangar_screen(canvas)
		GameState.PLAYING:
			_draw_combat_hud(canvas)
			if not arena.refit_offers.is_empty():
				_draw_refit(canvas)
			elif arena.awaiting_choice():
				_draw_routes(canvas)
		GameState.PAUSED:
			_draw_combat_hud(canvas)
			_draw_pause_overlay(canvas)
		GameState.VICTORY, GameState.GAME_OVER:
			_draw_end_overlay(canvas)


func _fill_chamfer_points(rect: Rect2, cut: float) -> void:
	var c := minf(cut, minf(rect.size.x, rect.size.y) * 0.32)
	var x0 := rect.position.x
	var y0 := rect.position.y
	var x1 := rect.end.x
	var y1 := rect.end.y
	_chamfer_poly[0] = Vector2(x0 + c, y0)
	_chamfer_poly[1] = Vector2(x1 - c, y0)
	_chamfer_poly[2] = Vector2(x1, y0 + c)
	_chamfer_poly[3] = Vector2(x1, y1 - c)
	_chamfer_poly[4] = Vector2(x1 - c, y1)
	_chamfer_poly[5] = Vector2(x0 + c, y1)
	_chamfer_poly[6] = Vector2(x0, y1 - c)
	_chamfer_poly[7] = Vector2(x0, y0 + c)
	for i in range(8):
		_chamfer_border[i] = _chamfer_poly[i]
	_chamfer_border[8] = _chamfer_poly[0]


func _draw_chamfer_panel(canvas: CanvasItem, rect: Rect2, accent: Color, fill_alpha: float = 0.93, highlight: bool = false, cut: float = 12.0, show_cursor: bool = false) -> void:
	_fill_chamfer_points(rect, cut)
	var base := Color("25415e").lerp(accent, 0.23) if highlight else Color("1a304b")
	canvas.draw_colored_polygon(_chamfer_poly, Color(base, fill_alpha))
	if fill_alpha < 0.20:
		return
	var stroke := Color(accent, 0.85) if highlight else Color("536b8496")
	canvas.draw_polyline(_chamfer_border, stroke, 1.8 if highlight else 1.0, true)
	var c := minf(cut, minf(rect.size.x, rect.size.y) * 0.32)
	canvas.draw_rect(Rect2(rect.position.x + c, rect.position.y, minf(54.0, rect.size.x * 0.25), 2), Color(accent, 0.88 if highlight else 0.5))
	if highlight:
		var pulse := 0.75 + 0.25 * sin(_ui_time * 8.0)
		var spine_c := Color(accent.r * 1.9, accent.g * 1.9, accent.b * 2.0, 0.96 * pulse)
		canvas.draw_line(Vector2(rect.position.x + 3.0, rect.position.y + c), Vector2(rect.position.x + 3.0, rect.end.y - c), spine_c, 4.0)
		if show_cursor:
			var py := rect.get_center().y
			var px := rect.position.x - 10.0 + sin(_ui_time * 9.0) * 2.5
			_ui_quad[0] = Vector2(px - 6.0, py - 7.0)
			_ui_quad[1] = Vector2(px + 4.0, py)
			_ui_quad[2] = Vector2(px - 6.0, py + 7.0)
			_ui_quad[3] = Vector2(px - 3.0, py)
			canvas.draw_colored_polygon(_ui_quad, spine_c)


func _draw_glass_panel(canvas: CanvasItem, rect: Rect2, accent: Color, fill_alpha: float = 0.86, highlight: bool = false) -> void:
	_draw_chamfer_panel(canvas, rect, accent, fill_alpha, highlight, 10.0)


func _draw_crisp_text(canvas: CanvasItem, pos: Vector2, text: String, fsize: int, col: Color) -> void:
	var font := DISPLAY_FONT
	var safe := Color(minf(col.r, 1.0), minf(col.g, 1.0), minf(col.b, 1.0), col.a)
	canvas.draw_string(font, pos, text, HORIZONTAL_ALIGNMENT_LEFT, -1, fsize, safe)


func _draw_centered_text(canvas: CanvasItem, cx: float, y: float, text: String, fsize: int, col: Color) -> void:
	var font := DISPLAY_FONT
	var sz := font.get_string_size(text, HORIZONTAL_ALIGNMENT_LEFT, -1, fsize)
	_draw_crisp_text(canvas, Vector2(cx - sz.x * 0.5, y), text, fsize, col)


func _draw_right_text(canvas: CanvasItem, rx: float, y: float, text: String, fsize: int, col: Color) -> void:
	var font := DISPLAY_FONT
	var sz := font.get_string_size(text, HORIZONTAL_ALIGNMENT_LEFT, -1, fsize)
	_draw_crisp_text(canvas, Vector2(rx - sz.x, y), text, fsize, col)


func _draw_button_pill(canvas: CanvasItem, pos: Vector2, btn_txt: String, action_txt: String, btn_col: Color) -> float:
	var font := DISPLAY_FONT
	var bsz := font.get_string_size(btn_txt, HORIZONTAL_ALIGNMENT_LEFT, -1, 15)
	var is_round := (btn_txt.length() == 1)
	var bw := maxf(24.0, bsz.x + 14.0)
	var bh := 22.0
	if is_round:
		var center := pos + Vector2(11.0, -5.0)
		canvas.draw_circle(center, 11.5, Color(btn_col.r * 1.35, btn_col.g * 1.35, btn_col.b * 1.4, 0.95))
		canvas.draw_arc(center, 11.5, 0.0, TAU, 20, Color(1.4, 1.45, 1.55, 0.85), 1.4, true)
		canvas.draw_string(font, Vector2(center.x - bsz.x * 0.5, pos.y), btn_txt, HORIZONTAL_ALIGNMENT_LEFT, -1, 15, Color(0.02, 0.04, 0.10, 0.98))
		bw = 23.0
	else:
		var pr := Rect2(pos.x, pos.y - 16.0, bw, bh)
		canvas.draw_rect(pr, Color(btn_col.r * 0.35, btn_col.g * 0.38, btn_col.b * 0.45, 0.95), true)
		canvas.draw_rect(pr, Color(btn_col.r * 1.45, btn_col.g * 1.45, btn_col.b * 1.5, 0.92), false, 1.6)
		_draw_crisp_text(canvas, Vector2(pos.x + (bw - bsz.x) * 0.5, pos.y), btn_txt, 15, Color(1.0, 1.0, 1.05, 0.98))
	_draw_crisp_text(canvas, Vector2(pos.x + bw + 7.0, pos.y), action_txt, 18, Color(0.90, 0.95, 1.0, 0.95))
	var asz := font.get_string_size(action_txt, HORIZONTAL_ALIGNMENT_LEFT, -1, 18)
	return bw + 7.0 + asz.x


func _draw_vector_emblem(canvas: CanvasItem, c: Vector2, kind: int, col: Color, rad: float = 16.0) -> void:
	var hc := Color(col.r * 1.55, col.g * 1.55, col.b * 1.65, 0.95)
	canvas.draw_circle(c, rad * 1.15, Color(col.r, col.g, col.b, 0.16))
	match kind:
		0: # Twin Cannon Barrels / Launch Arrow
			canvas.draw_line(c + Vector2(-6.0, 10.0), c + Vector2(-6.0, -10.0), hc, 3.2, true)
			canvas.draw_line(c + Vector2(6.0, 10.0), c + Vector2(6.0, -10.0), hc, 3.2, true)
			canvas.draw_circle(c + Vector2(0.0, 2.0), 4.0, Color(1.8, 1.9, 2.0, 0.95))
		1: # Armored Hull Chevron Shield
			canvas.draw_line(c + Vector2(-11.0, -6.0), c + Vector2(0.0, -12.0), hc, 2.8, true)
			canvas.draw_line(c + Vector2(0.0, -12.0), c + Vector2(11.0, -6.0), hc, 2.8, true)
			canvas.draw_line(c + Vector2(11.0, -6.0), c + Vector2(0.0, 12.0), hc, 2.8, true)
			canvas.draw_line(c + Vector2(0.0, 12.0), c + Vector2(-11.0, -6.0), hc, 2.8, true)
		2: # Hexagonal Aegis Field
			canvas.draw_arc(c, rad * 0.78, 0.0, TAU, 6, hc, 2.6, true)
			canvas.draw_circle(c, 4.2, hc)
		3: # Wingman Orbiting Drones
			canvas.draw_circle(c, 4.5, hc)
			canvas.draw_arc(c, rad * 0.78, _ui_time * 1.8, _ui_time * 1.8 + PI * 0.8, 12, hc, 2.2, true)
			canvas.draw_arc(c, rad * 0.78, _ui_time * 1.8 + PI, _ui_time * 1.8 + PI * 1.8, 12, hc, 2.2, true)
		4: # Seeker Missile Warhead
			_ui_quad[0] = c + Vector2(0.0, -12.0)
			_ui_quad[1] = c + Vector2(7.0, 4.0)
			_ui_quad[2] = c + Vector2(0.0, 10.0)
			_ui_quad[3] = c + Vector2(-7.0, 4.0)
			canvas.draw_colored_polygon(_ui_quad, hc)
		5: # Vector Phase Thruster Wings
			canvas.draw_line(c + Vector2(-12.0, 6.0), c + Vector2(0.0, -9.0), hc, 3.0, true)
			canvas.draw_line(c + Vector2(0.0, -9.0), c + Vector2(12.0, 6.0), hc, 3.0, true)
			canvas.draw_line(c + Vector2(-7.0, 11.0), c + Vector2(0.0, 1.0), hc, 2.4, true)
			canvas.draw_line(c + Vector2(0.0, 1.0), c + Vector2(7.0, 11.0), hc, 2.4, true)
		6: # Tractor Magnet Field Waves
			canvas.draw_arc(c, rad * 0.42, -PI * 0.85, -PI * 0.15, 12, hc, 2.4, true)
			canvas.draw_arc(c, rad * 0.80, -PI * 0.85, -PI * 0.15, 16, hc, 2.4, true)
			canvas.draw_circle(c + Vector2(0.0, 5.0), 3.8, hc)
		7: # Overdrive Star Reactor
			for s_i in range(4):
				var sa := float(s_i) * (PI * 0.25) + _ui_time * 0.8
				var sv := Vector2.RIGHT.rotated(sa) * (rad * 0.82)
				canvas.draw_line(c - sv, c + sv, hc, 2.2, true)
			canvas.draw_circle(c, 4.8, Color(2.0, 1.9, 1.4, 0.96))
		8: # Galactic Planet / Sector Ring
			canvas.draw_circle(c, 6.5, hc)
			canvas.draw_arc(c, 12.5, -0.4, PI + 0.4, 16, hc, 2.2, true)
		_: # Engineering Gear / Mode Crosshair
			canvas.draw_arc(c, 9.5, 0.0, TAU, 8, hc, 3.0, true)
			canvas.draw_circle(c, 3.5, Color(0.02, 0.04, 0.09, 1.0))


func _draw_live_weapon_demo(canvas: CanvasItem, ship_p: Vector2, target_y: float) -> void:
	var s_idx := profile.selected_ship
	var w_idx := profile.selected_start_weapon
	var w_col: Color = GameData.WEAPONS[w_idx]["color"]
	var cannon_lv := profile.get_upgrade_level(GameData.UpgradeId.CANNON)
	var b_tex := mesh_factory.tex_beam_core if mesh_factory != null else null
	var o_tex := mesh_factory.tex_plasma_orb if mesh_factory != null else null
	var f_tex := mesh_factory.tex_flare_soft if mesh_factory != null else null

	if not profile.is_ship_unlocked(s_idx):
		return

	# 2. Live High-Res Volumetric Weapon Stream (scales visibly with Cannon Upgrade Tier!)
	var muz_y := ship_p.y - 69.0
	var span := maxf(40.0, muz_y - target_y)
	match w_idx:
		GameData.WeaponType.VULCAN:
			var streams := 2 if cannon_lv <= 2 else (3 if cannon_lv <= 4 else 5)
			for st in range(streams):
				var frac_s := float(st) - float(streams - 1) * 0.5
				for b_i in range(3):
					var prog := fposmod(_ui_time * 2.8 + float(b_i) * 0.33 + absf(frac_s) * 0.08, 1.0)
					var bp := Vector2(ship_p.x + frac_s * (13.0 + prog * 12.0), muz_y - prog * span)
					if b_tex != null:
						canvas.draw_set_transform(bp + Vector2(0.0, 9.0), -PI * 0.5, Vector2.ONE)
						canvas.draw_texture_rect(b_tex, Rect2(Vector2(-18.0, -7.5), Vector2(36.0, 15.0)), false, Color(0.22, 1.75, 2.05, 0.88))
						canvas.draw_texture_rect(b_tex, Rect2(Vector2(-12.0, -3.2), Vector2(24.0, 6.4)), false, Color(2.2, 2.25, 2.4, 0.98))
						canvas.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
		GameData.WeaponType.LASER:
			var beam_n := 1 if cannon_lv <= 2 else (2 if cannon_lv <= 4 else 3)
			for b_i in range(beam_n):
				var x_off := (float(b_i) - float(beam_n - 1) * 0.5) * 16.0
				var la := Vector2(ship_p.x + x_off, muz_y)
				var lb := Vector2(ship_p.x + x_off * 0.55, target_y + 12.0)
				var lw := (4.8 + float(cannon_lv) * 0.6) * (0.9 + 0.1 * sin(_ui_time * 38.0))
				canvas.draw_line(la, lb, Color(1.75, 0.35, 1.45, 0.38), lw * 2.4, true)
				canvas.draw_line(la, lb, Color(2.15, 1.75, 2.25, 0.95), lw * 0.55, true)
				if f_tex != null:
					canvas.draw_texture_rect(f_tex, Rect2(lb - Vector2(18.0, 18.0), Vector2(36.0, 36.0)), false, Color(2.1, 0.9, 1.9, 0.90))
		GameData.WeaponType.PLASMA:
			for b_i in range(4):
				var prog_p := fposmod(_ui_time * 1.9 + float(b_i) * 0.25, 1.0)
				var py := muz_y - prog_p * span
				for s_h: float in [-1.0, 1.0]:
					var px := ship_p.x + sin(prog_p * 9.0 + _ui_time * 6.0) * 22.0 * s_h
					if o_tex != null:
						canvas.draw_texture_rect(o_tex, Rect2(Vector2(px - 13.0, py - 13.0), Vector2(26.0, 26.0)), false, Color(0.32, 1.95, 0.98, 0.94))
		GameData.WeaponType.RAIL:
			for b_i in range(2):
				var prog_r := fposmod(_ui_time * 3.2 + float(b_i) * 0.5, 1.0)
				var rp := Vector2(ship_p.x, muz_y - prog_r * span)
				if b_tex != null:
					canvas.draw_set_transform(rp + Vector2(0.0, 16.0), -PI * 0.5, Vector2.ONE)
					canvas.draw_texture_rect(b_tex, Rect2(Vector2(-26.0, -8.5), Vector2(52.0, 17.0)), false, Color(0.58, 1.25, 2.2, 0.92))
					canvas.draw_texture_rect(b_tex, Rect2(Vector2(-18.0, -3.5), Vector2(36.0, 7.0)), false, Color(2.2, 2.25, 2.45, 0.98))
					canvas.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)

			var arc_mid := Vector2(ship_p.x + sin(_ui_time * 48.0) * 22.0, (muz_y + target_y) * 0.5)
			canvas.draw_line(Vector2(ship_p.x, target_y + 18.0), arc_mid, Color(1.3, 1.75, 2.35, 0.85), 2.4, true)
			canvas.draw_line(arc_mid, Vector2(ship_p.x + cos(_ui_time * 37.0) * 34.0, target_y + 6.0), Color(1.3, 1.75, 2.35, 0.85), 2.4, true)

	var tgt_c := Vector2(_ui_offset_x + 270.0 + sin(_ui_time * 1.8) * 10.0, 206.0)
	canvas.draw_arc(tgt_c, 38.0, _ui_time * 2.0, _ui_time * 2.0 + PI * 1.35, 36, Color(w_col.r * 1.7, w_col.g * 1.7, w_col.b * 1.8, 0.72), 2.2, true)
	if f_tex != null:
		var sp_pulse := 0.5 + 0.5 * sin(_ui_time * 28.0)
		var fsz := 26.0 * sp_pulse
		canvas.draw_texture_rect(f_tex, Rect2(tgt_c + Vector2(-fsz * 0.5, 16.0 - fsz * 0.5), Vector2(fsz, fsz)), false, Color(w_col.r * 1.9, w_col.g * 1.9, w_col.b * 2.0, 0.88))


func _label(canvas: CanvasItem, p: Vector2, content: String, size: int, col: Color, width: float = -1, align := HORIZONTAL_ALIGNMENT_LEFT) -> void:
	canvas.draw_string(DISPLAY_FONT, p, content, align, width, size, col)


func _band(canvas: CanvasItem, rect: Rect2, slope: float, color: Color) -> void:
	_ui_quad[0] = rect.position + Vector2(slope, 0.0)
	_ui_quad[1] = Vector2(rect.end.x, rect.position.y)
	_ui_quad[2] = rect.end - Vector2(slope, 0.0)
	_ui_quad[3] = Vector2(rect.position.x, rect.end.y)
	canvas.draw_colored_polygon(_ui_quad, color)


func _draw_title_screen(canvas: CanvasItem) -> void:
	var ox := _ui_offset_x
	var rx := ox + 738.0
	var rw := 498.0
	var cur := selected_sector_1based - 1
	var daily := selected_mode == GameData.GameMode.DAILY
	var challenge: Array = Catalog.DAILY[Catalog.challenge(_day)]
	if daily:
		cur = 0
	var rush := selected_mode == GameData.GameMode.BOSS_RUSH
	var saved := profile.has_autosave(selected_mode)
	var resume_run := saved and title_use_resume
	var summary := profile.get_autosave_summary(selected_mode)
	var preview := int(summary.get("sector_index", cur)) if resume_run else (0 if rush else cur)
	var sector: Dictionary = GameData.SECTORS[preview]
	var ship: Dictionary = GameData.SHIPS[0 if daily else profile.selected_ship]
	var weapon: Dictionary = GameData.WEAPONS[0 if daily else profile.selected_start_weapon]
	var acc: Color = sector["accent"]

	# Keep the airframe and the planet unobstructed between the insignia and the route.
	canvas.draw_texture_rect(WORDMARK, Rect2(ox + 36, 41, 652, 85), false)
	_label(canvas, Vector2(ox + 164, 154), "H Y P E R I O N     V A N G U A R D", 25, Color("ffe3b1"))
	for i in 3:
		_band(canvas, Rect2(ox + 47 + i * 33, 137, 35, 12), 7, Color(SUN, 0.40 + i * 0.29))
		_band(canvas, Rect2(ox + 559 + i * 33, 137, 35, 12), 7, Color(SUN, 0.98 - i * 0.29))

	_label(canvas, Vector2(rx + 18, 65), "AETHER SHARDS", 18, MUTED)
	_label(canvas, Vector2(rx + 18, 106), "◆ " + _format_int(profile.aether_shards), 36, ICE)
	_label(canvas, Vector2(rx + 224, 65), "PERSONAL BEST", 18, MUTED, rw - 242, HORIZONTAL_ALIGNMENT_RIGHT)
	_label(canvas, Vector2(rx + 224, 106), _format_int(profile.get_mode_best_score(selected_mode)), 36, Color.WHITE, rw - 242, HORIZONTAL_ALIGNMENT_RIGHT)
	canvas.draw_line(Vector2(rx + 216, 53), Vector2(rx + 216, 105), Color(MUTED, 0.40), 1.5)

	var launch := Rect2(rx, 149, rw, 100)
	var selected := title_cursor == 0
	var launch_text := "LAUNCH SORTIE"
	var detail := "SECTOR  %02d    /    %s" % [preview + 1, sector["name"]]
	if daily:
		detail = "%s   /   %s" % [Time.get_date_string_from_unix_time(_day * 86400), challenge[0].to_upper()]
	if rush:
		detail = "10 BOSSES    /    BACK TO BACK"
	if saved:
		launch_text = "RESUME SORTIE" if resume_run else "NEW SORTIE"
		detail = "SECTOR %02d    /    WAVE %02d    /    %s PTS" % [preview + 1, summary.get("wave_index", 1), _format_int(summary.get("score", 0))] if resume_run else "OVERWRITES THE SUSPENDED SORTIE"
	_band(canvas, launch, 19, SUN if selected else Color("203651"))
	_band(canvas, Rect2(rx - 10, 149, 25, 100), 19, Color.WHITE if selected else SUN)
	var ink := INK if selected else Color.WHITE
	_label(canvas, Vector2(rx + 40, 202), launch_text, 42, ink)
	_label(canvas, Vector2(rx + 41, 232), detail, 19, ink if selected else MUTED)
	if saved:
		_label(canvas, Vector2(rx + 377, 197), "◀   ▶", 21, ink)
	else:
		for i in 3:
			var x := rx + 393 + i * 19 + sin(_ui_time * 4.0 - i * 0.35) * 3.0
			var color := Color(ink, 0.45 + i * 0.26)
			canvas.draw_line(Vector2(x, 177), Vector2(x + 14, 195), color, 6.0, true)
			canvas.draw_line(Vector2(x + 14, 195), Vector2(x, 213), color, 6.0, true)
	_touch_targets.append({"rect": launch, "id": "title_launch", "arg": 0})

	var values := [GameData.MODE_NAMES[selected_mode], "ALL TEN SECTORS" if rush else GameData.SECTORS[cur]["name"], GameData.DIFFICULTY_PROFILES[profile.pref_difficulty]["name"], ship["name"]]
	var notes := ["MISSION TYPE", "SECTOR  %02d" % (cur + 1), "DIFFICULTY", "AIRFRAME"]
	if daily:
		values = [GameData.MODE_NAMES[selected_mode], challenge[0].to_upper(), "VANGUARD", "VALKYRIE"]
		notes = ["MISSION TYPE", "TODAY'S RULE", "DIFFICULTY", "LOANER SHIP"]
		ship = GameData.SHIPS[0]
		weapon = GameData.WEAPONS[0]
	for i in 4:
		var row := Rect2(rx, 278 + i * 101, rw, 94)
		var focus := title_cursor == i + 1
		var y := row.position.y
		_band(canvas, row, 12, Color("455e7c") if focus else Color("2b405cdb"))
		canvas.draw_line(Vector2(rx + 13, y), Vector2(rx + rw, y), Color(SUN if focus else MUTED, .23), 1.5)
		canvas.draw_line(Vector2(rx + 12, y), Vector2(rx, y + row.size.y), SUN if focus else Color("4a6584"), 5 if focus else 2, true)
		_label(canvas, Vector2(rx + 25, y + 31), notes[i], 18, SUN if focus else MUTED)
		_label(canvas, Vector2(rx + 25, y + 69), values[i], 30, Color.WHITE)
		var changeable := not (i == 1 and (rush or profile.unlocked_sectors == 1))
		changeable = changeable and not (i == 3 and profile.unlocked_ships.count(true) == 1)
		if daily and i > 0:
			changeable = false
		var arrow := SUN if focus else Color("7aa3bf")
		if changeable:
			_label(canvas, Vector2(rx + rw - 81, y + 58), "‹   ›", 36, arrow)
		else:
			_label(canvas, Vector2(rx + rw - 85, y + 56), "FIXED" if daily or (rush and i == 1) else "01 / 01", 18, MUTED)
		var action: String = ["title_mode", "title_sector", "title_diff", "title_ship"][i]
		_touch_targets.append({"rect": Rect2(rx, y, rw * 0.5, 94), "id": action, "arg": -1})
		_touch_targets.append({"rect": Rect2(rx + rw * 0.5, y, rw * 0.5, 94), "id": action, "arg": 1})

	var ready_count := _count_affordable_upgrades()
	var hangar := Rect2(rx, 706, rw, 80)
	var active := title_cursor == 5
	_band(canvas, hangar, 14, SUN if active else Color("384f69"))
	_draw_vector_emblem(canvas, Vector2(rx + 47, 746), 9, INK if active else ICE)
	_label(canvas, Vector2(rx + 80, 756), "UPGRADE SHOP", 29, INK if active else Color.WHITE)
	var upgrade_text := "%d UPGRADE%s READY" % [ready_count, "" if ready_count == 1 else "S"] if ready_count > 0 else "WEAPONS BAY"
	_label(canvas, Vector2(rx + 234, 753), upgrade_text, 19, INK if active else ICE, 230, HORIZONTAL_ALIGNMENT_RIGHT)
	_touch_targets.append({"rect": hangar, "id": "title_hangar", "arg": 0})
	var hint: String = [
		"◀  ▶    Switch between resume and a new run" if saved else "Deploy with your current loadout",
		["Clear ten sectors and upgrade your fleet", "Survive escalating waves of enemies", "Defeat all ten bosses in succession", "One boss   /   +120 shards for today's first win"][selected_mode],
		"Finish the previous sector to unlock the next" if not rush else "Boss rush always begins in Sector 01",
		["Reduced damage and faster shield recovery", "Standard damage and enemy speed", "Faster enemies, +35% Aether Shards"][profile.pref_difficulty],
		"Unlock more airframes in the hangar",
		"Spend shards on permanent fleet upgrades",
	][title_cursor]
	if daily and title_cursor in [0, 1, 2, 3, 4]:
		hint = challenge[1]
	_label(canvas, Vector2(rx, 838), hint, 21, MUTED, rw, HORIZONTAL_ALIGNMENT_CENTER)

	# The route doubles as a touch selector. Preview art matches the actual mission.
	var left := ox + 45.0
	var panel := Rect2(left, 671, 642, 192)
	canvas.draw_rect(panel, Color("1e324ada"))
	canvas.draw_line(panel.position, panel.position + Vector2(642, 0), Color(acc,.66), 2.0)
	var tex: Texture2D = WorldRenderer3D.CHARTS[preview]
	var region := Rect2(Vector2(0.06, 0.0) * tex.get_size(), Vector2(0.80, 1.0) * tex.get_size())
	canvas.draw_texture_rect_region(tex, Rect2(left, 671, 158, 130), region)
	canvas.draw_rect(Rect2(left + 158, 671, 4, 130), acc)
	var wave_count := CombatArena.ENDLESS_WAVES if selected_mode == GameData.GameMode.ENDLESS else int(GameData.SECTOR_CURVE[preview]["waves"])
	_label(canvas, Vector2(left + 184, 701), "%s    /    %02d WAVES" % [sector["code"], wave_count] if not rush else "COLOSSUS BOSS RUSH", 18, acc)
	_label(canvas, Vector2(left + 184, 741), sector["name"], 32, Color.WHITE)
	var caption: String = sector["boss_name"]
	if daily:
		caption = "CLEARED TODAY" if profile.daily_day == _day and profile.daily_cleared else "FIRST WIN    /    +120 SHARDS"
	_label(canvas, Vector2(left + 184, 777), caption, 21, MUTED)
	for i in GameData.SECTOR_COUNT:
		var center := Vector2(left + 34 + i * 64, 832)
		var open := i < profile.unlocked_sectors or rush
		var chosen := preview == i
		var tint := SUN if chosen else (ICE if open else Color("93acc6"))
		if i > 0:
			canvas.draw_line(center - Vector2(42, 0), center - Vector2(22, 0), Color(tint, 0.6), 2)
		_band(canvas, Rect2(center - Vector2(22, 16), Vector2(44, 32)), 6, tint if chosen else Color(tint, 0.15))
		_label(canvas, center + Vector2(-21, 7), "%02d" % (i + 1), 21, INK if chosen else tint, 42, HORIZONTAL_ALIGNMENT_CENTER)
		var rank := profile.get_sector_rank(i + 1)
		if profile.mastery & (1 << i):
			_label(canvas, center + Vector2(15, -11), "★", 20, SUN)
		elif not rank.is_empty():
			_label(canvas, center + Vector2(19, -8), rank, 16, SUN)
		_touch_targets.append({"rect": Rect2(center - Vector2(29, 24), Vector2(58, 48)), "id": "title_star_node", "arg": i + 1})

	canvas.draw_rect(Rect2(0, 891, _view_w, 69), Color("07101ef7"))
	canvas.draw_rect(Rect2(0, 891, _view_w, 1), Color(MUTED, 0.3))
	_draw_button_pill(canvas, Vector2(left, 932), "D-PAD", "Navigate", MUTED)
	_draw_button_pill(canvas, Vector2(ox + 224, 932), "A", "Confirm", ICE)
	_draw_button_pill(canvas, Vector2(ox + 365, 932), "Y", "Upgrade shop", SUN)
	_label(canvas, Vector2(ox + 546, 933), "DRONE FLEET" if daily and Catalog.challenge(_day) == Catalog.Daily.DRONES else weapon["name"], 20, weapon["color"])
	_label(canvas, Vector2(ox + 768, 933), "L2    /    " + str(ship["overdrive_name"]), 20, Color.WHITE, 464, HORIZONTAL_ALIGNMENT_RIGHT)


func _draw_hangar_screen(canvas: CanvasItem) -> void:
	var ox := _ui_offset_x
	var s_idx := profile.selected_ship
	var s_info: Dictionary = GameData.SHIPS[s_idx]
	var s_col: Color = s_info["color_primary"]
	var unlocked := profile.is_ship_unlocked(s_idx)

	# 1. TOP CARRIER ENGINEERING HEADER BAR
	var hdr := Rect2(ox + 26.0, 16.0, BASE_W - 52.0, 58.0)
	_draw_chamfer_panel(canvas, hdr, s_col, 0.94, false, 12.0)
	_draw_vector_emblem(canvas, Vector2(hdr.position.x + 30.0, hdr.get_center().y), 9, s_col, 15.0)
	_draw_crisp_text(canvas, Vector2(hdr.position.x + 56.0, 53.0), "HANGAR    /    PERMANENT UPGRADES", 23, Color(1.06, 1.10, 1.14, 0.99))
	_draw_right_text(canvas, hdr.end.x - 22.0, 53.0, "AETHER VAULT:  ◆ %s" % _format_int(profile.aether_shards), 22, Color(0.42, 1.10, 1.14, 0.99))

	var lab_button := Rect2(ox + 520, 24, 389, 42)
	_band(canvas, lab_button, 9, ICE)
	_label(canvas, Vector2(ox + 540, 52), "Y / Tab    RESEARCH  +  LOADOUT", 21, INK)
	_touch_targets.append({"rect": lab_button, "id": "lab_tab", "arg": 1})

	# 2. LEFT BAY: 3-SHIP TABS, LIVE WEAPONS-TEST CATAPULT RANGE & CHASSIS TELEMETRY
	var left_bay := Rect2(ox + 26.0, 86.0, 488.0, 848.0)
	# (Left bay frame & perspective runway grid are drawn on _menu_backdrop_layer behind the 3D normal-lit ship!)

	# 3 Interactive Ship Chassis Tabs at Top of Left Bay ([L1] VX-01 | VX-02 | VX-03 [R1])
	var tab_w := 144.0
	for t_i in range(GameData.SHIP_COUNT):
		var t_info: Dictionary = GameData.SHIPS[t_i]
		var t_col: Color = t_info["color_primary"]
		var t_sel := (t_i == s_idx)
		var t_unl := profile.is_ship_unlocked(t_i)
		var tr := Rect2(left_bay.position.x + 18.0 + float(t_i) * 154.0, 98.0, tab_w, 44.0)
		_draw_chamfer_panel(canvas, tr, t_col if t_unl else Color(0.4, 0.46, 0.58), 0.95 if t_sel else 0.82, t_sel, 8.0)
		var short_n := str(t_info["name"]).trim_prefix("VX-01 ").trim_prefix("VX-02 ").trim_prefix("VX-03 ")
		if not t_unl:
			short_n = "× " + short_n
		_draw_centered_text(canvas, tr.get_center().x, tr.position.y + 28.0, short_n, 15, Color(1.08, 1.10, 1.14, 0.99) if t_sel else Color(0.78, 0.86, 0.96, 0.88))
		_touch_targets.append({"rect": tr, "id": "hangar_ship_set", "arg": t_i})

	# Live Weapons-Test Range HUD Overlay (Afterburners, Live Weapon Fire & Calibration Readouts)
	var range_r := Rect2(left_bay.position.x + 18.0, 154.0, left_bay.size.x - 36.0, 314.0)
	var ship_ph := Vector2(ox + 270.0 + sin(_ui_time * 1.8) * 14.0, 364.0)
	_draw_live_weapon_demo(canvas, ship_ph, 206.0)

	canvas.draw_rect(Rect2(range_r.position.x + 6.0, range_r.position.y + 6.0, range_r.size.x - 12.0, 25.0), Color(0.01, 0.018, 0.045, 0.78), true)
	_draw_crisp_text(canvas, Vector2(range_r.position.x + 14.0, range_r.position.y + 23.0), "LIVE WEAPONS CALIBRATION RANGE", 12, Color(s_col.r * 1.08, s_col.g * 1.08, s_col.b * 1.12, 0.96))
	_draw_right_text(canvas, range_r.end.x - 14.0, range_r.position.y + 23.0, "[L1 / R1] SWITCH CHASSIS", 12, Color(0.86, 0.93, 1.0, 0.94))

	if not unlocked:
		var u_cost := int(s_info["unlock_cost"])
		var can_unlock := (profile.aether_shards >= u_cost)
		var lock_banner := Rect2(range_r.position.x + 16.0, range_r.end.y - 78.0, range_r.size.x - 32.0, 64.0)
		var lcol := Color(0.28, 1.0, 0.68) if can_unlock else Color(1.0, 0.40, 0.45)
		_draw_chamfer_panel(canvas, lock_banner, lcol, 0.96, true, 8.0)
		_draw_centered_text(canvas, lock_banner.get_center().x, lock_banner.position.y + 25.0, "CHASSIS LOCKED  —  ◆ %d  (OR CLEAR SECTOR %02d)" % [u_cost, int(s_info["unlock_sector"])], 14, Color(1.08, 1.08, 1.10, 0.99))
		var sub_u := "PRESS [A / ENTER] TO COMMISSION AIRFRAME NOW!" if can_unlock else "Earn more Aether Shards or advance Campaign to unlock"
		_draw_centered_text(canvas, lock_banner.get_center().x, lock_banner.position.y + 48.0, sub_u, 13, Color(0.75, 1.12, 0.90, 0.98) if can_unlock else Color(0.95, 0.78, 0.80, 0.92))
	else:
		canvas.draw_rect(Rect2(range_r.position.x + 6.0, range_r.end.y - 28.0, range_r.size.x - 12.0, 22.0), Color(0.01, 0.018, 0.045, 0.78), true)
		_draw_crisp_text(canvas, Vector2(range_r.position.x + 14.0, range_r.end.y - 12.0), str(s_info["name"]), 14, Color(1.06, 1.10, 1.14, 0.98))
		_draw_right_text(canvas, range_r.end.x - 14.0, range_r.end.y - 12.0, str(s_info["role"]), 13, Color(s_col.r * 1.1, s_col.g * 1.1, s_col.b * 1.14, 0.96))

	# Segmented Dual-Tone Upgraded Performance Gauges (Base Chassis + Gold Upgrade Boost!)
	var cannon_lv := profile.get_upgrade_level(GameData.UpgradeId.CANNON)
	var hull_lv := profile.get_upgrade_level(GameData.UpgradeId.HULL)
	var shield_lv := profile.get_upgrade_level(GameData.UpgradeId.SHIELD)
	var thrust_lv := profile.get_upgrade_level(GameData.UpgradeId.THRUSTERS)
	var drone_lv := profile.get_upgrade_level(GameData.UpgradeId.DRONES)
	var missile_lv := profile.get_upgrade_level(GameData.UpgradeId.MISSILES)

	var base_atk := clampf(float(s_info["damage_mult"]) * 0.45, 0.1, 1.0)
	var tot_atk := clampf(float(s_info["damage_mult"]) * (0.45 + float(cannon_lv - 1) * 0.11), base_atk, 1.0)
	var base_def := clampf((float(s_info["hull"]) + float(s_info["shield"])) / 430.0, 0.1, 1.0)
	var hull := float(s_info["hull"]) + float(hull_lv - 1) * 34.0
	var shield := float(s_info["shield"]) + float(shield_lv - 1) * 26.0
	var speed := float(s_info["speed"]) * (1.0 + float(thrust_lv - 1) * 0.055)
	match profile.frame:
		1: shield = roundf(shield * 0.8)
		2:
			hull = roundf(hull * 1.35)
			speed *= 0.88
		3: hull = roundf(hull * 0.85)
	var tot_def := clampf((hull + shield) / 430.0, 0.1, 1.0)
	var base_spd := clampf(float(s_info["speed"]) * 0.68 / 690.0, 0.1, 1.0)
	var tot_spd := clampf(speed * 0.68 / 690.0, 0.1, 1.0)
	var base_pod := 0.10
	var tot_pod := clampf(0.10 + float(drone_lv + missile_lv - 2) * 0.09, 0.10, 1.0)

	var stats: Array[Array] = [
		["FIREPOWER", base_atk, tot_atk, "%+d%% DMG" % int(round((float(s_info["damage_mult"]) * (1.0 + float(cannon_lv - 1) * 0.22) - 1.0) * 100.0)), Color(0.24, 0.94, 1.0)],
		["HULL & AEGIS", base_def, tot_def, "%d TOTAL" % roundi(hull + shield), Color(0.32, 1.0, 0.65)],
		["VECTOR AGILITY", base_spd, tot_spd, "%d M/S" % roundi(speed), Color(0.88, 0.44, 1.0)],
		["ORDNANCE PODS", base_pod, tot_pod, "DRONES LV.%d   MISSILES LV.%d" % [drone_lv, missile_lv], Color(1.0, 0.68, 0.22)],
	]

	for st_i in range(stats.size()):
		var sy := 488.0 + float(st_i) * 54.0
		var st_lbl: String = stats[st_i][0]
		var b_f: float = stats[st_i][1]
		var t_f: float = stats[st_i][2]
		var val_txt: String = stats[st_i][3]
		var st_col: Color = stats[st_i][4]
		_draw_crisp_text(canvas, Vector2(left_bay.position.x + 22.0, sy + 16.0), st_lbl, 17, Color(0.92, 0.96, 1.02, 0.96))
		_draw_right_text(canvas, left_bay.end.x - 22.0, sy + 16.0, val_txt, 17, Color(st_col.r * 1.1, st_col.g * 1.1, st_col.b * 1.12, 0.98))

		var seg_n := 14
		var seg_w := (left_bay.size.x - 44.0 - float(seg_n - 1) * 4.0) / float(seg_n)
		for sg in range(seg_n):
			var sf := (float(sg) + 0.5) / float(seg_n)
			var sr := Rect2(left_bay.position.x + 22.0 + float(sg) * (seg_w + 4.0), sy + 24.0, seg_w, 12.0)
			if sf <= b_f:
				canvas.draw_rect(sr, Color(st_col.r * 1.45, st_col.g * 1.45, st_col.b * 1.55, 0.95), true)
			elif sf <= t_f:
				canvas.draw_rect(sr, Color(1.65, 1.35, 0.35, 0.96), true) # Bright gold Hangar upgrade bonus cells!
			else:
				canvas.draw_rect(sr, Color(0.06, 0.10, 0.20, 0.92), true)

	# Superweapon Schematic Box & Return Button
	var od_box := Rect2(left_bay.position.x + 18.0, 714.0, left_bay.size.x - 36.0, 142.0)
	_draw_chamfer_panel(canvas, od_box, s_info["color_secondary"], 0.94, false, 10.0)
	_draw_crisp_text(canvas, Vector2(od_box.position.x + 16.0, od_box.position.y + 26.0), "L2 SUPERWEAPON  •  %s" % str(s_info["overdrive_name"]), 15, Color(1.12, 0.98, 0.48, 0.99))
	var font := DISPLAY_FONT
	canvas.draw_multiline_string(font, Vector2(od_box.position.x + 16.0, od_box.position.y + 52.0), str(s_info["overdrive_desc"]), HORIZONTAL_ALIGNMENT_LEFT, od_box.size.x - 32.0, 14, 2, Color(0.90, 0.95, 1.0, 0.95))
	canvas.draw_multiline_string(font, Vector2(od_box.position.x + 16.0, od_box.position.y + 98.0), str(s_info["desc"]), HORIZONTAL_ALIGNMENT_LEFT, od_box.size.x - 32.0, 13, 2, Color(0.74, 0.84, 0.96, 0.90))

	var back_r := Rect2(left_bay.position.x + 18.0, 870.0, left_bay.size.x - 36.0, 48.0)
	_draw_chamfer_panel(canvas, back_r, Color(0.55, 0.78, 1.0), 0.92, false, 10.0)
	_draw_button_pill(canvas, Vector2(back_r.get_center().x - 108.0, back_r.position.y + 30.0), "B", "RETURN TO COMMAND DECK", Color(1.0, 0.38, 0.48))
	_touch_targets.append({"rect": back_r, "id": "hangar_back", "arg": 0})

	# 3. RIGHT BAY: 8 ULTRA-CLEAN MODULAR UPGRADE CARDS + SCHEMATIC INSPECTOR + WEAPON CHIPS
	var right_bay := Rect2(ox + 530.0, 86.0, 724.0, 848.0)
	_draw_chamfer_panel(canvas, right_bay, s_col, 0.93, false, 18.0)

	for u_i in range(GameData.UPGRADE_COUNT):
		var u_info: Dictionary = GameData.UPGRADES[u_i]
		var u_col: Color = u_info["color"]
		var lv := profile.get_upgrade_level(u_i)
		var is_sel := (hangar_row == u_i)
		var row_r := Rect2(right_bay.position.x + 20.0, 100.0 + float(u_i) * 56.0, right_bay.size.x - 40.0, 49.0)
		_draw_chamfer_panel(canvas, row_r, u_col, 0.95 if is_sel else 0.88, is_sel, 9.0, is_sel)
		_touch_targets.append({"rect": row_r, "id": "hangar_row", "arg": u_i})

		_draw_vector_emblem(canvas, Vector2(row_r.position.x + 26.0, row_r.get_center().y), u_i, u_col, 14.0)
		_draw_crisp_text(canvas, Vector2(row_r.position.x + 52.0, row_r.position.y + 31.0), str(u_info["name"]), 21, Color(1.08, 1.12, 1.15, 0.99) if is_sel else Color(0.93, 0.97, 1.02, 0.95))

		# Tier Badge + 6 Large Chamfered Energy Pips
		_draw_crisp_text(canvas, Vector2(row_r.end.x - 322.0, row_r.position.y + 31.0), "LV.%d" % lv, 15, Color(u_col.r * 1.1, u_col.g * 1.1, u_col.b * 1.12, 0.96))
		for pip in range(GameData.MAX_UPGRADE_LEVEL):
			var pr := Rect2(row_r.end.x - 266.0 + float(pip) * 22.0, row_r.position.y + 15.0, 17.0, 18.0)
			if pip < lv:
				canvas.draw_rect(pr, Color(u_col.r * 1.55, u_col.g * 1.55, u_col.b * 1.65, 0.96), true)
			else:
				canvas.draw_rect(pr, Color(0.06, 0.10, 0.20, 0.94), true)
				canvas.draw_rect(pr, Color(u_col.r, u_col.g, u_col.b, 0.36), false, 1.2)

		# High-Contrast Cost / Ready / Max Pill
		var pill_r := Rect2(row_r.end.x - 122.0, row_r.position.y + 10.0, 108.0, 29.0)
		if lv >= GameData.MAX_UPGRADE_LEVEL:
			_draw_chamfer_panel(canvas, pill_r, Color(0.30, 1.0, 0.68), 0.94, false, 6.0)
			_draw_centered_text(canvas, pill_r.get_center().x, pill_r.position.y + 20.0, "★ MAXED", 14, Color(0.55, 1.12, 0.82, 0.99))
		else:
			var cost := GameData.get_upgrade_cost(u_i, lv)
			var can_buy := (profile.aether_shards >= cost)
			_draw_chamfer_panel(canvas, pill_r, Color(1.0, 0.82, 0.26) if can_buy else Color(0.55, 0.32, 0.38), 0.95, can_buy and is_sel, 6.0)
			_draw_centered_text(canvas, pill_r.get_center().x, pill_r.position.y + 20.0, "◆ %d" % cost, 16, Color(1.14, 1.02, 0.45, 0.99) if can_buy else Color(0.82, 0.54, 0.58, 0.90))

	# Dedicated Spacious Schematic Inspector Panel (Huge 15-16px crisp description of currently focused row!)
	var insp_r := Rect2(right_bay.position.x + 20.0, 554.0, right_bay.size.x - 40.0, 78.0)
	var insp_col := s_col
	var insp_title := "ENGINEERING SCHEMATIC"
	var insp_desc := ""
	if hangar_row >= 0 and hangar_row < GameData.UPGRADE_COUNT:
		var ui_sel: Dictionary = GameData.UPGRADES[hangar_row]
		var ulv := profile.get_upgrade_level(hangar_row)
		insp_col = ui_sel["color"]
		var tier_tag := "[MAX TIER 6]" if ulv >= GameData.MAX_UPGRADE_LEVEL else ("[TIER %d  →  TIER %d]" % [ulv, ulv + 1])
		insp_title = "%s   %s" % [str(ui_sel["name"]), tier_tag]
		insp_desc = str(ui_sel["desc"])
	elif hangar_row == 8:
		var wi_sel: Dictionary = GameData.WEAPONS[profile.selected_start_weapon]
		insp_col = wi_sel["color"]
		insp_title = "STARTING PRIMARY WEAPON  •  %s" % str(wi_sel["name"])
		insp_desc = str(wi_sel["desc"])
	elif hangar_row == 9:
		insp_col = Color(0.42, 0.88, 1.0)
		insp_title = "FULL ENGINEERING RESPEC  •  ZERO PENALTY"
		insp_desc = "Refunds 100% of spent Aether Shards so you can freely experiment with different builds."
	else:
		insp_col = Color(0.28, 1.0, 0.68)
		insp_title = "CATAPULT LAUNCH READY  •  %s" % str(GameData.SECTORS[selected_sector_1based - 1]["name"])
		insp_desc = "Deploy your upgraded Striker directly into active combat airspace."

	_draw_chamfer_panel(canvas, insp_r, insp_col, 0.96, false, 10.0)
	_draw_crisp_text(canvas, Vector2(insp_r.position.x + 18.0, insp_r.position.y + 28.0), insp_title, 16, Color(insp_col.r * 1.1, insp_col.g * 1.1, insp_col.b * 1.14, 0.99))
	_draw_crisp_text(canvas, Vector2(insp_r.position.x + 18.0, insp_r.position.y + 56.0), insp_desc, 15, Color(0.92, 0.96, 1.02, 0.96))

	# Row 8: 4-Chip Interactive Starting Weapon Loadout Bar!
	var w_info: Dictionary = GameData.WEAPONS[profile.selected_start_weapon]
	var w_col: Color = w_info["color"]
	var r8 := Rect2(right_bay.position.x + 20.0, 644.0, right_bay.size.x - 40.0, 82.0)
	_draw_chamfer_panel(canvas, r8, w_col, 0.95 if hangar_row == 8 else 0.88, hangar_row == 8, 10.0, hangar_row == 8)
	_draw_crisp_text(canvas, Vector2(r8.position.x + 18.0, r8.position.y + 26.0), "STARTING PRIMARY WEAPON   (◀ / ▶ TO TEST LIVE ON RANGE)", 13, Color(w_col.r * 1.08, w_col.g * 1.08, w_col.b * 1.12, 0.95))
	_touch_targets.append({"rect": r8, "id": "hangar_row", "arg": 8})

	var chip_w := (r8.size.x - 36.0 - 36.0) / 4.0
	for w_i in range(GameData.WEAPON_COUNT):
		var wi: Dictionary = GameData.WEAPONS[w_i]
		var wc: Color = wi["color"]
		var w_act := (w_i == profile.selected_start_weapon)
		var cr_w := Rect2(r8.position.x + 18.0 + float(w_i) * (chip_w + 12.0), r8.position.y + 38.0, chip_w, 34.0)
		_draw_chamfer_panel(canvas, cr_w, wc, 0.96 if w_act else 0.80, w_act, 6.0)
		_draw_centered_text(canvas, cr_w.get_center().x, cr_w.position.y + 23.0, "[%s] %s" % [str(wi["glyph"]), str(wi["short"])], 14, Color(1.08, 1.10, 1.14, 0.99) if w_act else Color(0.75, 0.84, 0.95, 0.86))
		_touch_targets.append({"rect": cr_w, "id": "hangar_weapon_set", "arg": w_i})

	# Row 9: Respec / Refund All Upgrade Shards
	var r9 := Rect2(right_bay.position.x + 20.0, 738.0, right_bay.size.x - 40.0, 50.0)
	_draw_chamfer_panel(canvas, r9, Color(0.45, 0.85, 1.0), 0.94 if hangar_row == 9 else 0.85, hangar_row == 9, 10.0, hangar_row == 9)
	_draw_centered_text(canvas, r9.get_center().x, r9.position.y + 32.0, "↺ RESPEC & REFUND ALL UPGRADE SHARDS   (+◆ %s)" % _format_int(profile.get_total_spent_upgrade_shards()), 16, Color(0.92, 0.97, 1.04, 0.97))
	_touch_targets.append({"rect": r9, "id": "hangar_row", "arg": 9})

	# Row 10: Catapult Launch Sortie CTA
	var r10 := Rect2(right_bay.position.x + 20.0, 800.0, right_bay.size.x - 40.0, 68.0)
	_draw_chamfer_panel(canvas, r10, Color(0.26, 1.0, 0.68), 0.96 if hangar_row == 10 else 0.88, hangar_row == 10, 14.0, hangar_row == 10)
	var deploy_sec := str(GameData.SECTORS[selected_sector_1based - 1]["code"])
	_draw_centered_text(canvas, r10.get_center().x, r10.position.y + 43.0, "▶▶  CATAPULT LAUNCH INTO %s  ◀◀" % deploy_sec, 22, Color(0.72, 1.14, 0.94, 0.99))
	_touch_targets.append({"rect": r10, "id": "hangar_row", "arg": 10})

	# Bottom Right Button Legend
	var hy := 904.0
	var hx := right_bay.position.x + 28.0
	hx += _draw_button_pill(canvas, Vector2(hx, hy), "A", "Upgrade / Launch", Color(0.28, 0.96, 0.64)) + 28.0
	hx += _draw_button_pill(canvas, Vector2(hx, hy), "L1/R1", "Switch Striker", Color(0.55, 0.78, 1.0)) + 28.0
	_draw_button_pill(canvas, Vector2(hx, hy), "D-PAD", "Select Module / Weapon", Color(1.0, 0.80, 0.24))


func _gauge(canvas: CanvasItem, pos: Vector2, fraction: float, color: Color, height := 10.0) -> void:
	var w := 140.0 * clampf(fraction, 0.0, 1.0)
	canvas.draw_rect(Rect2(pos, Vector2(140, height)), Color("526786"))
	canvas.draw_rect(Rect2(pos, Vector2(w, height)), color)
	if height >= 10:
		canvas.draw_rect(Rect2(pos, Vector2(w, 2)), Color(Color.WHITE, .64))
		for i in range(1, 10):
			canvas.draw_rect(Rect2(pos + Vector2(i * 14 - 1, 0), Vector2(2, height)), Color(INK, .78))


# Chamfered instrument glass. The centre of each rail stays open for scenery.
func _instrument(canvas: CanvasItem, edge: Vector2, sx: float, sy: float, depth: float, accent: Color) -> void:
	var x := Vector2(sx, 0)
	var y := Vector2(0, sy)
	var corner := edge + y * depth
	var a := corner - y * 24
	var b := corner + x * 24
	var c := corner + x * 180
	var points := PackedVector2Array([edge, a, b, c, edge + x * 180])
	var colors := PackedColorArray([Color("172b48ef"), Color("344967ef"), Color("3b5171eb"), Color("172942e6"), Color("13233ee6")])
	canvas.draw_polygon(points, colors)
	canvas.draw_polyline(PackedVector2Array([edge, a, b, c]), Color(accent, .78), 2, true)
	canvas.draw_line(a - y * 32, a, accent, 4, true)
	canvas.draw_line(b, b + x * 40, accent, 4, true)
	for i in 3:
		var mark := b + x * (47 + 7 * i)
		canvas.draw_line(mark, mark + x * 4 - y * 6, Color(accent, .85 - .2 * i), 2, true)


func _buff(canvas: CanvasItem, x: float, y: float, title: String, remaining: float, color: Color) -> float:
	if remaining <= 0:
		return y
	canvas.draw_rect(Rect2(x - 8, y - 22, 156, 43), Color("101d32ed"))
	_label(canvas, Vector2(x, y), title, 17, Color.WHITE)
	_gauge(canvas, Vector2(x, y + 7), remaining, color, 5)
	return y + 46


func _draw_chrono(canvas: CanvasItem, left: float) -> void:
	var active := arena.chrono_timer > 0.0
	var ready := not active and arena.chrono_cd <= 0.0
	var tint := Color("8bffdb") if ready else (ICE if active else MUTED)
	var amount := arena.chrono_timer / arena.chrono_duration if active else 1.0 - arena.chrono_cd / arena.chrono_recharge
	var y := _view_h - 425.0
	_draw_chamfer_panel(canvas, Rect2(left - 9, y - 32, 156, 111), tint, 0.95, active, 12)
	_label(canvas, Vector2(left, y - 3), "CHRONO", 21, tint)
	var status := "RDY" if ready else ("%.1f" % arena.chrono_timer if active else "%ds" % ceili(arena.chrono_cd))
	_label(canvas, Vector2(left, y - 3), status, 21, Color.WHITE, 138, HORIZONTAL_ALIGNMENT_RIGHT)
	_gauge(canvas, Vector2(left, y + 9), amount, tint, 12)
	_label(canvas, Vector2(left, y + 45), "SLOW TIME" if not active else "TIME ×0.30", 18, Color.WHITE, 138, HORIZONTAL_ALIGNMENT_CENTER)
	_label(canvas, Vector2(left, y + 67), "SELECT   /   R", 16, tint, 138, HORIZONTAL_ALIGNMENT_CENTER)
	if active:
		# Thin pips at the boundary track time without covering the aiming plane.
		for edge in [arena.arena_rect.position.x, arena.arena_rect.end.x]:
			var h := 420.0 * amount
			canvas.draw_rect(Rect2(edge - 2, _view_h * 0.5 - h * 0.5, 4, h), ICE)


func _draw_refit(canvas: CanvasItem) -> void:
	var center := _view_w * 0.5
	var y := _view_h * 0.5 - 145.0
	var colors := [SUN, Color("7effba"), ICE]
	var roles := ["FIREPOWER", "TACTICS" if arena.systems.daily == Catalog.Daily.GLASS else "SURVIVAL", "CHRONO"]
	var chosen := arena.refits.size()
	canvas.draw_rect(Rect2(0, 0, _view_w, _view_h), Color(INK, 0.88))
	_fill_chamfer_points(Rect2(center - 554, y - 159, 1108, 591), 26)
	canvas.draw_colored_polygon(_chamfer_poly, Color("09192e"))
	canvas.draw_polyline(_chamfer_border, Color("436585"), 2.0, true)
	var health := "HULL  %d / %d       SHIELD  %d / %d" % [ceili(arena.hull), arena.max_hull, ceili(arena.shield), arena.max_shield]
	_label(canvas, Vector2(center + 128, y - 106), health, 20, MUTED, 392, HORIZONTAL_ALIGNMENT_RIGHT)
	_label(canvas, Vector2(center - 520, y - 106), "SECTOR  %02d     /     FIELD REFIT  %d OF %d" % [arena.sector_index + 1, chosen + 1, arena.refit_limit()], 21, ICE)
	_label(canvas, Vector2(center - 520, y - 45), "Choose a ship upgrade", 53, Color.WHITE)
	var fitted := "Choose one of three" if chosen == 0 else "Fitted   /   " + str(GameData.MODULES[arena.refits[0]]["name"])
	_label(canvas, Vector2(center + 128, y - 54), fitted, 22, SUN, 392, HORIZONTAL_ALIGNMENT_RIGHT)
	for i in arena.refit_offers.size():
		var info: Dictionary = GameData.MODULES[arena.refit_offers[i]]
		var tint: Color = colors[i]
		if arena.refit_offers[i] == GameData.Module.RECHARGE and (arena.systems.has_tech(Catalog.Tech.CLOCK) or arena.systems.daily == Catalog.Daily.LORD):
			info = info.duplicate()
			var cooldown := (6 if arena.systems.has_tech(Catalog.Tech.CLOCK) else 8) * (0.5 if arena.systems.daily == Catalog.Daily.LORD else 1.0)
			info["effect"] = "%d s Chrono cooldown" % cooldown
			info["detail"] = "Perfect timing halves this"
		var focus := _refit_cursor == i
		var card := Rect2(center - 520 + 354 * i, y - (10 if focus else 0), 332, 334)
		var cx := card.get_center().x
		var top := card.position.y
		_draw_chamfer_panel(canvas, card, tint, 0.98, focus, 20)
		_label(canvas, Vector2(cx - 140, top + 39), roles[i], 19, tint)
		_label(canvas, Vector2(cx + 64, top + 39), "0%d" % (i + 1), 19, MUTED, 76, HORIZONTAL_ALIGNMENT_RIGHT)
		var glyph := Vector2(cx, top + 111)
		canvas.draw_circle(glyph, 59, Color(INK, 0.75))
		canvas.draw_arc(glyph, 50, 0, TAU, 64, Color(tint, 0.35), 1.5, true)
		for j in 20:
			var angle := j * TAU / 20 + (_ui_time * 0.32 if focus else 0.0)
			var ray := Vector2.from_angle(angle)
			canvas.draw_line(glyph + ray * 51, glyph + ray * (61 if j % 5 == 0 else 55), tint, 2, true)
		canvas.draw_set_transform(glyph, 0.0, Vector2.ONE * 2.2)
		_draw_vector_emblem(canvas, Vector2.ZERO, info["icon"], tint)
		canvas.draw_set_transform(Vector2.ZERO)
		_label(canvas, Vector2(cx - 162, top + 218), str(info["name"]).to_upper(), 34, Color.WHITE, 324, HORIZONTAL_ALIGNMENT_CENTER)
		_label(canvas, Vector2(cx - 162, top + 260), info["effect"], 23, tint, 324, HORIZONTAL_ALIGNMENT_CENTER)
		_label(canvas, Vector2(cx - 162, top + 294), info["detail"], 20, Color.WHITE, 324, HORIZONTAL_ALIGNMENT_CENTER)
		_label(canvas, Vector2(cx - 162, top + 321), arena.systems.hint(arena.refit_offers[i]), 17, tint, 324, HORIZONTAL_ALIGNMENT_CENTER)
		if focus:
			_band(canvas, Rect2(cx - 44, card.end.y - 3, 88, 6), 4, tint)
		_touch_targets.append({"rect": card, "id": "refit", "arg": i})
	_label(canvas, Vector2(center - 520, y + 389), "Free to install. Lasts through this sector's boss.", 23, Color.WHITE)
	_label(canvas, Vector2(center + 15, y + 389), "Left / Right    Choose        South / Enter    Install", 21, ICE, 505, HORIZONTAL_ALIGNMENT_RIGHT)


func _draw_combat_hud(canvas: CanvasItem) -> void:
	var lx := arena.arena_rect.position.x
	var rx := arena.arena_rect.end.x
	var left := lx - 160
	var right := rx + 20
	var accent := bg.get_accent_color()
	var vital := Color("6affbd") if arena.hull > 0.35 * arena.max_hull else Color("ff5366")
	var lavender := Color("d39aff")
	var weapon: Dictionary = GameData.WEAPONS[arena.weapon_type]
	var wc: Color = weapon["color"]
	# Anchor the instruments to the combat boundary even when docked.
	for side in 2:
		var edge := lx if side == 0 else rx
		var x := edge - 180 if side == 0 else edge
		var sx := -1.0 if side == 0 else 1.0
		canvas.draw_rect(Rect2(x, 0, 180, _view_h), Color("11254247"))
		_instrument(canvas, Vector2(edge, 0), sx, 1, 216, accent)
		_instrument(canvas, Vector2(edge, _view_h), sx, -1, 300, accent)
		canvas.draw_line(Vector2(edge, 192), Vector2(edge, _view_h - 276), Color("b3edff8e"), 1.5)
		for i in 19:
			var y_tick := 242.0 + i * 22
			var tick := 10.0 if i % 3 == 0 else 5.0
			canvas.draw_line(Vector2(edge, y_tick), Vector2(edge + sx * tick, y_tick), Color("ceefffa3"), 1.5)
		for i in 4:
			_band(canvas, Rect2(x + 20 + i * 15, 0, 14, 7), 5, Color(accent, 1.0 - .14 * i))

	var score := _format_int(roundi(_displayed_score))
	_label(canvas, Vector2(left, 43), "SCORE", 18, MUTED)
	_label(canvas, Vector2(left, 81), score, mini(37, 264 / score.length()), Color.WHITE)
	_label(canvas, Vector2(left, 111), "BEST   " + _format_int(maxi(arena.score, profile.get_mode_best_score(arena.game_mode))), 16, MUTED)
	var chain_col := SUN if arena.chain_mult > 1.0 else Color.WHITE
	_label(canvas, Vector2(left, 170), "CHAIN", 18, MUTED)
	_label(canvas, Vector2(left + 46, 172), "×%.1f" % arena.chain_mult, 31, chain_col, 94, HORIZONTAL_ALIGNMENT_RIGHT)
	_gauge(canvas, Vector2(left, 186), arena.chain_timer / 5.2, chain_col, 6)

	_draw_chrono(canvas, left)
	var sy := _view_h - 252
	_label(canvas, Vector2(left, sy), "SHIELD", 20, ICE)
	_label(canvas, Vector2(left, sy), str(ceili(arena.shield)), 26, Color.WHITE, 140, HORIZONTAL_ALIGNMENT_RIGHT)
	_gauge(canvas, Vector2(left, sy + 12), arena.shield / maxf(arena.max_shield, 1.0), ICE, 16)
	_label(canvas, Vector2(left, sy + 70), "HULL", 20, vital)
	_label(canvas, Vector2(left, sy + 70), str(ceili(arena.hull)), 26, Color.WHITE, 140, HORIZONTAL_ALIGNMENT_RIGHT)
	_gauge(canvas, Vector2(left, sy + 82), arena.hull / maxf(arena.max_hull, 1.0), vital, 16)
	if arena.reflective_charges > 0:
		_label(canvas, Vector2(left, sy + 217), "◆  REFLECT   ×%d" % arena.reflective_charges, 18, ICE)
	var dash := 1.0 - arena.dash_cd / maxf(arena.dash_cooldown_max, 0.1)
	_label(canvas, Vector2(left, sy + 140), "R1   /   DASH", 19, lavender)
	if dash >= 0.99:
		_label(canvas, Vector2(left, sy + 140), "OK", 18, Color.WHITE, 140, HORIZONTAL_ALIGNMENT_RIGHT)
	_gauge(canvas, Vector2(left, sy + 152), dash, lavender, 11)

	_label(canvas, Vector2(right, 43), "SECTOR   %02d" % (arena.sector_index + 1), 21, accent)
	var wave := "WAVE  %02d" % maxi(1, arena.wave_index)
	if arena.game_mode != GameData.GameMode.BOSS_RUSH:
		var waves := arena.wave_count()
		wave = "WAVE  %d / %d" % [clampi(arena.wave_index, 1, waves), waves]
	_label(canvas, Vector2(right, 80), "BOSS" if arena.boss_active else wave, 26, Color.WHITE)
	if arena.game_mode != GameData.GameMode.BOSS_RUSH:
		var count := arena.wave_count()
		for step in count:
			var pitch := 140.0 / count
			_band(canvas, Rect2(right + step * pitch, 95, pitch - 2, 7), 3, accent if arena.boss_active or step < arena.wave_index else Color("647899"))
	if arena.game_mode == GameData.GameMode.DAILY:
		_label(canvas, Vector2(right, 145), "DAILY", 18, MUTED)
		_label(canvas, Vector2(right, 178), Catalog.DAILY[arena.systems.daily][0].to_upper(), 16, ICE)
	else:
		_label(canvas, Vector2(right, 145), "AETHER SHARDS", 18, MUTED)
		_label(canvas, Vector2(right, 181), "◆ " + _format_int(profile.aether_shards + arena.run_shards_collected), 29, ICE)
	_draw_objective(canvas, left, right)
	if _autosave_badge_timer > 0.0:
		canvas.draw_rect(Rect2(left - 8, 235, 94, 33), Color(INK, .83))
		_label(canvas, Vector2(left, 258), "●  SAVED", 18, Color("9bffd2"))

	# Route simultaneous pickups to the empty left rail, clear of the hitbox.
	for i in _pickups.size():
		var pickup := _pickups[i]
		var py := 295.0 + 42.0 * i
		var fade := clampf((pickup["until"] - _ui_time) * 3.0, 0.0, 1.0)
		canvas.draw_rect(Rect2(left - 8, py - 24, 156, 36), Color(INK, 0.94 * fade))
		canvas.draw_rect(Rect2(left - 8, py - 24, 4, 36), Color(pickup["color"], fade))
		_label(canvas, Vector2(left + 4, py), pickup["text"], 17, Color(Color.WHITE, fade))

	var y := 265.0
	for id in arena.refits:
		canvas.draw_rect(Rect2(right - 6, y - 23, 154, 31), Color(INK, 0.88))
		_draw_vector_emblem(canvas, Vector2(right + 10, y - 7), GameData.MODULES[id]["icon"], SUN, 12)
		_label(canvas, Vector2(right + 32, y), str(GameData.MODULES[id]["name"]).to_upper(), 18, SUN)
		y += 36
	y = _buff(canvas, right, y, "GLAIVES", arena.glaive_timer / 13.0, SUN)
	y = _buff(canvas, right, y, "HOLO MIRAGE", arena.holo_decoy_timer / 12.5, lavender)
	y = _buff(canvas, right, y, "CRYO STASIS", arena.cryo_slow_timer / 7.5, ICE)
	y = _buff(canvas, right, y, "SWARM POD", arena.swarm_pod_timer / 8.5, SUN)
	y = _buff(canvas, right, y, "NANO MATRIX", arena.nano_regen_timer / 10.0, Color("6affbd"))
	y = _buff(canvas, right, y, "OVERCLOCK", arena.temp_drone_timer / 14.0, SUN)
	if not arena._player_vortices.is_empty():
		var vortex: Dictionary = arena._player_vortices[0]
		_buff(canvas, right, y, "VORTEX", 1.0 - float(vortex["age"]) / float(vortex["dur"]), lavender)

	_label(canvas, Vector2(right, sy - 6), "FORMATION" if arena.systems.daily == Catalog.Daily.DRONES else "Y    /    WEAPON", 17, MUTED)
	_label(canvas, Vector2(right, sy + 29), "DRONES" if arena.systems.daily == Catalog.Daily.DRONES else weapon["short"], 32, wc)
	for i in GameData.MAX_WEAPON_POWER:
		_band(canvas, Rect2(right + i * 28, sy + 42, 27, 12), 4, wc if i < arena.weapon_power else Color("344965"))
	if arena.hyper_timer > 0.0:
		_label(canvas, Vector2(right, sy + 78), "HYPER", 18, SUN, 140, HORIZONTAL_ALIGNMENT_CENTER)
	var running := arena.overdrive_timer > 0.0
	var charged := arena.overdrive_charge >= 50.0
	var level := arena.overdrive_timer / maxf(arena.overdrive_max_dur, 0.1) if running else arena.overdrive_charge / 100.0
	var tint := SUN if charged or running else ICE
	var at := Vector2(right + 70, sy + 154)
	var a := PI * 0.79
	var sweep := PI * 1.42
	canvas.draw_circle(at, 52, Color("142e49d4"))
	canvas.draw_arc(at, 51, a, a + sweep, 56, Color(tint, .34), 1.5, true)
	for i in 31:
		var ray := Vector2.from_angle(a + sweep * i / 30.0)
		canvas.draw_line(at + ray * 65, at + ray * (71 if i % 5 == 0 else 68), Color(tint, .65), 1.4, true)
	canvas.draw_arc(at, 59, a, a + sweep, 48, Color("526786"), 8, true)
	canvas.draw_arc(at, 59, a, a + sweep * clampf(level, 0, 1), 48, tint, 9, true)
	canvas.draw_rect(Rect2(at.x - 1, at.y - 67, 2, 16), Color.WHITE)
	_label(canvas, Vector2(right, at.y + 4), "%d%%" % int(level * 100), 33, Color.WHITE, 140, HORIZONTAL_ALIGNMENT_CENTER)
	_label(canvas, Vector2(right, at.y + 29), "ACTIVE" if running else ("L2 READY" if charged else "CHARGING"), 16, tint, 140, HORIZONTAL_ALIGNMENT_CENTER)
	_label(canvas, Vector2(right, sy + 228), "OVERDRIVE", 20, tint, 140, HORIZONTAL_ALIGNMENT_CENTER)

	# TOP-CENTER COLOSSAL BOSS HEALTH BAR
	if arena.boss_active:
		var b_info: Dictionary = GameData.SECTORS[arena.boss_variant]
		var b_col: Color = b_info["accent"]
		var bw := 606.0
		var bx := _view_w * 0.5 - bw * 0.5
		var b_panel := Rect2(bx, 12.0, bw, 56.0)
		_draw_glass_panel(canvas, b_panel, b_col, 0.80, arena.boss_phase >= 2)
		var phase_tag := ""
		if arena.boss_phase == 4:
			phase_tag = " [SUPERNOVA IV]"
		elif arena.boss_phase == 3:
			phase_tag = " [RESONANCE III]"
		elif arena.boss_phase == 2:
			phase_tag = " [OVERCLOCK II]"
		_draw_centered_text(canvas, _view_w * 0.5, 32.0, "%s%s" % [str(b_info["boss_name"]), phase_tag], 20, Color(1.6, 1.45, 1.55, 0.98))

		var hp_bar := Rect2(bx + 18.0, 42.0, bw - 36.0, 14.0)
		canvas.draw_rect(hp_bar, Color(0.06, 0.06, 0.12, 0.92), true)
		var b_frac := clampf(arena.boss_hp / maxf(arena.boss_max_hp, 1.0), 0.0, 1.0)
		var fill_c := b_col
		if arena.boss_phase == 2:
			fill_c = Color(1.75, 0.32, 0.52, 0.96)
		elif arena.boss_phase == 3:
			fill_c = Color(1.90, 1.45, 0.32, 0.96)
		elif arena.boss_phase >= 4:
			fill_c = Color(2.1, 1.85, 0.65, 0.98)
		canvas.draw_rect(Rect2(hp_bar.position, Vector2(hp_bar.size.x * b_frac, hp_bar.size.y)), fill_c, true)
		canvas.draw_rect(Rect2(hp_bar.position, Vector2(hp_bar.size.x * b_frac, 2.5)), Color(Color.WHITE, .56))
		for i in range(1, 30):
			var pos := hp_bar.position + Vector2(i * 19, 0)
			canvas.draw_line(pos + Vector2(4, 0), pos + Vector2(0, 14), Color(INK, .48), 2, true)

		var b_phases := int(GameData.SECTOR_CURVE[arena.boss_variant]["phases"])
		var p2_x := hp_bar.position.x + hp_bar.size.x * (0.72 if b_phases == 4 else (0.60 if b_phases == 3 else 0.50))
		canvas.draw_line(Vector2(p2_x, hp_bar.position.y), Vector2(p2_x, hp_bar.end.y), Color(1.8, 1.8, 1.9, 0.8), 1.5)
		if b_phases >= 3:
			var p3_x := hp_bar.position.x + hp_bar.size.x * (0.45 if b_phases == 4 else 0.28)
			canvas.draw_line(Vector2(p3_x, hp_bar.position.y), Vector2(p3_x, hp_bar.end.y), Color(1.9, 1.6, 0.5, 0.85), 1.5)
		if b_phases >= 4:
			var p4_x := hp_bar.position.x + hp_bar.size.x * 0.20
			canvas.draw_line(Vector2(p4_x, hp_bar.position.y), Vector2(p4_x, hp_bar.end.y), Color(2.1, 2.0, 1.2, 0.90), 1.5)

	# TOP-CENTER LIVE DYNAMIC STAGE EVENT & SLIPSTREAM OVERCLOCK TELEMETRY
	if not arena.boss_active and arena.stage_event_timer > 0.0 and arena.boss_warning_timer <= 0.0:
		var ev_w := 460.0
		var ev_x := _view_w * 0.5 - ev_w * 0.5
		var ev_rect := Rect2(ev_x, 14.0, ev_w, 40.0)
		var ecol_h := arena.stage_event_col
		_draw_glass_panel(canvas, ev_rect, ecol_h, 0.78, true)
		_draw_centered_text(canvas, _view_w * 0.5, 34.0, arena.stage_event_title, 14, Color(ecol_h.r * 1.6, ecol_h.g * 1.6, ecol_h.b * 1.7, 0.98))
		var ev_frac := clampf(arena.stage_event_timer / 9.5, 0.0, 1.0)
		canvas.draw_rect(Rect2(ev_x + 14.0, 46.0, (ev_w - 28.0) * ev_frac, 4.0), Color(ecol_h.r * 1.8, ecol_h.g * 1.8, ecol_h.b * 1.8, 0.92), true)

	if arena.in_slipstream:
		_draw_centered_text(canvas, _view_w * 0.5, _view_h - 18.0, "» SLIPSTREAM OVERCLOCK ACTIVE  •  +42% FIRE RATE & REACTOR SURGE «", 14, Color(0.42, 2.0, 1.45, 0.95))

	# DRAMATIC BOSS WARNING SIREN BANNER
	if arena.boss_warning_timer > 0.0:
		var pulse := 0.55 + 0.45 * sin(_ui_time * 18.0)
		var wy := _view_h * 0.28
		var wrect := Rect2(arena.arena_rect.position.x + 30.0, wy, arena.arena_rect.size.x - 60.0, 118.0)
		canvas.draw_rect(wrect, Color(0.18, 0.02, 0.05, 0.86), true)
		canvas.draw_rect(wrect, Color(1.9, 0.28, 0.38, 0.92 * pulse), false, 3.0)
		_draw_centered_text(canvas, _view_w * 0.5, wy + 38.0, "⚠ WARNING — COLOSSAL TITAN DETECTED ⚠", 26, Color(2.0, 0.42, 0.45, 0.98))
		_draw_centered_text(canvas, _view_w * 0.5, wy + 72.0, "%s  •  %s" % [_warning_boss_name, _warning_boss_title], 18, Color(1.7, 1.45, 0.55, 0.96))
		_draw_centered_text(canvas, _view_w * 0.5, wy + 100.0, "Destroy either gold-marked wing to expose the core", 21, Color.WHITE)

	# Only the cockpit is vulnerable. Keep it visible through flashes and
	# show the actual collision radius even when flying at full speed.
	var center := arena.player_pos + _shake_offset
	if arena.is_focusing:
		canvas.draw_arc(center, arena.graze_radius, 0, TAU, 48, INK, 3.5, true)
		canvas.draw_arc(center, arena.graze_radius, 0, TAU, 48, ICE, 1.5, true)
	canvas.draw_circle(center, arena.hitbox_radius + 2.5, INK)
	canvas.draw_circle(center, arena.hitbox_radius, Color("ff366b") if arena.is_focusing else ICE)
	canvas.draw_circle(center, arena.hitbox_radius * 0.60, Color.WHITE)


func _draw_pause_overlay(canvas: CanvasItem) -> void:
	canvas.draw_rect(Rect2(0.0, 0.0, _view_w, _view_h), Color(0.05, 0.09, 0.15, 0.68), true)
	var acc := bg.get_accent_color()
	var pw := 680.0
	var ph := 696.0
	var prect := Rect2(_view_w * 0.5 - pw * 0.5, _view_h * 0.5 - ph * 0.5, pw, ph)
	_draw_chamfer_panel(canvas, prect, acc, 0.96, false, 20.0)

	var tips := [
		"Tap Chrono just before impact for an extra second and half cooldown.",
		"Dash through a shot to launch a counterattack.",
		"Graze five shots within two seconds of each other for Overclock.",
		"Change weapons with Y to discover new combinations with your refits.",
		"Clear a wave without taking damage for a chance at a rare drop.",
	]
	_draw_chamfer_panel(canvas, Rect2(prect.position.x, 32, pw, 86), ICE, 0.96, false, 14)
	_label(canvas, Vector2(prect.position.x + 8, 66), arena.systems.loadout_summary(), 20, ICE, pw - 16, HORIZONTAL_ALIGNMENT_CENTER)
	_label(canvas, Vector2(prect.position.x + 8, 98), tips[int(_ui_time / 6) % tips.size()], 19, Color.WHITE, pw - 16, HORIZONTAL_ALIGNMENT_CENTER)

	# Diegetic Cockpit Visor Header & Live Sortie Status Strip
	_draw_crisp_text(canvas, Vector2(prect.position.x + 28.0, prect.position.y + 42.0), "SORTIE PAUSED", 26, Color(1.08, 1.12, 1.15, 0.99))
	_draw_right_text(canvas, prect.end.x - 28.0, prect.position.y + 40.0, "● CHECKPOINT SAVED", 14, Color(0.38, 1.10, 0.76, 0.98))

	var sec_info: Dictionary = GameData.SECTORS[arena.sector_index]
	var w_info: Dictionary = GameData.WEAPONS[arena.weapon_type]
	var status_strip := Rect2(prect.position.x + 28.0, prect.position.y + 56.0, pw - 56.0, 38.0)
	_draw_chamfer_panel(canvas, status_strip, acc, 0.92, false, 8.0)
	var status := "%s    /    %s LV.%d    /    FLIGHT SHARDS +◆%d" % [sec_info["name"], w_info["short"], arena.weapon_power, arena.run_shards_collected]
	if arena.game_mode == GameData.GameMode.DAILY:
		status = "DAILY    /    RESUME FROM WAVE START    /    FIRST WIN +120 SHARDS"
	_draw_centered_text(canvas, status_strip.get_center().x, status_strip.position.y + 25.0, status, 14, Color(0.86, 0.94, 1.02, 0.95))

	for i in range(PAUSE_ITEMS.size()):
		var is_sel := (pause_cursor == i)
		var row_col := Color(0.28, 1.0, 0.70) if i == 0 else (Color(1.0, 0.78, 0.24) if i == 7 else (Color(1.0, 0.45, 0.48) if i == 8 else acc))
		var r := Rect2(prect.position.x + 28.0, prect.position.y + 110.0 + float(i) * 58.0, pw - 56.0, 49.0)
		_draw_chamfer_panel(canvas, r, row_col, 0.95 if is_sel else 0.86, is_sel, 10.0, is_sel)
		_touch_targets.append({"rect": r, "id": "pause_row", "arg": i})

		if i == 0 or i == 7 or i == 8:
			var prefix := "▶▶  " if i == 0 else ("⚙  " if i == 7 else "⌂  ")
			_draw_centered_text(canvas, r.get_center().x, r.position.y + 31.0, prefix + ("END DAILY & VISIT SHOP" if i == 7 and arena.game_mode == GameData.GameMode.DAILY else PAUSE_ITEMS[i]), 19, Color(1.08, 1.12, 1.15, 0.99) if is_sel else Color(0.92, 0.96, 1.02, 0.94))
		elif i == 1:
			_draw_crisp_text(canvas, Vector2(r.position.x + 22.0, r.position.y + 31.0), PAUSE_ITEMS[i], 17, Color(1.05, 1.08, 1.12, 0.98))
			var d_short := "FIXED" if arena.game_mode == GameData.GameMode.DAILY else str(GameData.DIFFICULTY_PROFILES[profile.pref_difficulty]["short"])
			var d_col := Color(0.35, 1.0, 0.72) if profile.pref_difficulty == 0 else (Color(0.32, 0.90, 1.0) if profile.pref_difficulty == 1 else Color(1.0, 0.45, 0.35))
			var d_pill := Rect2(r.end.x - 168.0, r.position.y + 10.0, 148.0, 29.0)
			_draw_chamfer_panel(canvas, d_pill, d_col, 0.95, is_sel, 6.0)
			_draw_centered_text(canvas, d_pill.get_center().x, d_pill.position.y + 20.0, "◀ %s ▶" % d_short, 14, Color(d_col.r * 1.1, d_col.g * 1.1, d_col.b * 1.12, 0.99))
		else:
			_draw_crisp_text(canvas, Vector2(r.position.x + 22.0, r.position.y + 31.0), PAUSE_ITEMS[i], 17, Color(1.05, 1.08, 1.12, 0.98) if is_sel else Color(0.88, 0.94, 1.0, 0.93))
			var is_on := true
			match i:
				2: is_on = auto_fire_enabled
				3: is_on = gyro_enabled
				4: is_on = haptics_enabled
				5: is_on = screen_shake_enabled
				6: is_on = not audio.muted
			var sw_col := Color(0.28, 1.0, 0.68) if is_on else Color(0.45, 0.52, 0.65)
			var sw_r := Rect2(r.end.x - 132.0, r.position.y + 10.0, 112.0, 29.0)
			_draw_chamfer_panel(canvas, sw_r, sw_col, 0.95, is_on, 6.0)
			var led_x := (sw_r.end.x - 18.0) if is_on else (sw_r.position.x + 18.0)
			canvas.draw_circle(Vector2(led_x, sw_r.get_center().y), 6.0, Color(0.45, 1.8, 1.1, 0.98) if is_on else Color(0.35, 0.40, 0.50, 0.85))
			_draw_crisp_text(canvas, Vector2(sw_r.position.x + (16.0 if is_on else 34.0), sw_r.position.y + 20.0), "ACTIVE" if is_on else "OFF", 13, Color(0.75, 1.12, 0.90, 0.99) if is_on else Color(0.72, 0.78, 0.88, 0.88))

	if not bg.budget.readout.is_empty():
		var strip := Rect2(prect.position.x, prect.end.y + 12, pw, 66)
		canvas.draw_rect(strip, Color(INK, 0.97))
		_draw_centered_text(canvas, strip.get_center().x, strip.position.y + 25, bg.budget.readout, 17, MUTED)
		_draw_centered_text(canvas, strip.get_center().x, strip.position.y + 50, bg.budget.sortie_readout, 17, MUTED)

	var py_bot := prect.end.y - 22.0
	var px_bot := prect.position.x + 42.0
	px_bot += _draw_button_pill(canvas, Vector2(px_bot, py_bot), "A", "Confirm / Toggle", Color(0.28, 0.96, 0.64)) + 34.0
	px_bot += _draw_button_pill(canvas, Vector2(px_bot, py_bot), "D-PAD", "Select / Adjust", Color(0.55, 0.78, 1.0)) + 34.0
	_draw_button_pill(canvas, Vector2(px_bot, py_bot), "B", "Resume Flight", Color(1.0, 0.38, 0.48))


func _draw_end_overlay(canvas: CanvasItem) -> void:
	canvas.draw_rect(Rect2(0.0, 0.0, _view_w, _view_h), Color(0.05, 0.09, 0.15, 0.45), true)
	var is_vic := (state == GameState.VICTORY)
	var acc := Color(1.0, 0.82, 0.26) if is_vic else Color(1.0, 0.36, 0.48)
	var pw := 780.0
	var ph := 560.0
	var prect := Rect2(_view_w * 0.5 - pw * 0.5, _view_h * 0.5 - ph * 0.5, pw, ph)
	_draw_chamfer_panel(canvas, prect, acc, 0.96, false, 22.0)

	# Top Angled Mission Status Crest Banner
	var banner_r := Rect2(prect.position.x + 28.0, prect.position.y + 24.0, pw - 56.0, 96.0)
	_draw_chamfer_panel(canvas, banner_r, acc, 0.94, true, 14.0)
	_draw_centered_text(canvas, banner_r.get_center().x, banner_r.position.y + 44.0, end_title, 32, Color(1.14, 1.02, 0.48, 0.99) if is_vic else Color(1.14, 0.58, 0.65, 0.99))
	_draw_centered_text(canvas, banner_r.get_center().x, banner_r.position.y + 76.0, end_subtitle, 15, Color(0.90, 0.95, 1.02, 0.95))

	# 3 Side-by-Side Chamfered After-Action Telemetry Stat Cards!
	var card_w := (pw - 56.0 - 28.0) / 3.0
	var card_y := prect.position.y + 136.0
	var total_earned := _daily_reward if arena.game_mode == GameData.GameMode.DAILY else arena.run_shards_collected + _last_salvage_shards

	# Card 1: Final Sortie Score
	var c1 := Rect2(prect.position.x + 28.0, card_y, card_w, 122.0)
	_draw_chamfer_panel(canvas, c1, Color(0.38, 0.86, 1.0), 0.94, new_record_flag, 10.0)
	_draw_centered_text(canvas, c1.get_center().x, card_y + 28.0, "FINAL SORTIE SCORE", 13, Color(0.74, 0.90, 1.02, 0.94))
	_draw_centered_text(canvas, c1.get_center().x, card_y + 68.0, _format_int(arena.score), 28, Color(1.08, 1.12, 1.15, 0.99))
	var rec_sub := "★ NEW PERSONAL RECORD! ★" if new_record_flag else ("BEST: %s" % _format_int(profile.get_mode_best_score(arena.game_mode)))
	_draw_centered_text(canvas, c1.get_center().x, card_y + 100.0, rec_sub, 13, Color(1.14, 0.98, 0.42, 0.99) if new_record_flag else Color(0.78, 0.86, 0.96, 0.88))

	# Card 2: Aether Shards Banked (+ Salvage)
	var c2 := Rect2(c1.end.x + 14.0, card_y, card_w, 122.0)
	_draw_chamfer_panel(canvas, c2, Color(0.26, 0.98, 0.94), 0.94, false, 10.0)
	_draw_centered_text(canvas, c2.get_center().x, card_y + 28.0, "AETHER SHARDS BANKED", 13, Color(0.68, 0.98, 0.98, 0.94))
	_draw_centered_text(canvas, c2.get_center().x, card_y + 68.0, "+◆ %s" % _format_int(total_earned), 28, Color(0.45, 1.12, 1.14, 0.99))
	var salv_txt := ("INCLUDES +◆%d SALVAGE" % _last_salvage_shards) if _last_salvage_shards > 0 else ("VAULT TOTAL: ◆ %s" % _format_int(profile.aether_shards))
	_draw_centered_text(canvas, c2.get_center().x, card_y + 100.0, salv_txt, 13, Color(0.75, 1.08, 0.92, 0.94))

	# Card 3: Combat Kills & Sector Reached
	var c3 := Rect2(c2.end.x + 14.0, card_y, card_w, 122.0)
	_draw_chamfer_panel(canvas, c3, acc, 0.94, false, 10.0)
	_draw_centered_text(canvas, c3.get_center().x, card_y + 28.0, "COMBAT TELEMETRY", 13, Color(0.95, 0.86, 0.78, 0.94))
	_draw_centered_text(canvas, c3.get_center().x, card_y + 68.0, "%d KILLS" % arena.total_run_kills, 26, Color(1.08, 1.10, 1.14, 0.99))
	_draw_centered_text(canvas, c3.get_center().x, card_y + 100.0, "AIRSPACE: %s" % str(GameData.SECTORS[arena.sector_index]["code"]), 13, Color(0.86, 0.92, 1.0, 0.92))

	# 3 Large High-Contrast Next-Action Command Modules
	var affordable := _count_affordable_upgrades()
	var upg_tag := ("   [★ %d UPGRADE%s READY!]" % [affordable, "S" if affordable > 1 else ""]) if affordable > 0 else ""
	var retry_lbl := ("▶▶  IMMEDIATE RE-SORTIE  (%s)" % str(GameData.SECTORS[selected_sector_1based - 1]["code"])) if (not is_vic and arena.game_mode == GameData.GameMode.CAMPAIGN) else "▶▶  LAUNCH NEW SORTIE"
	var opts: Array[String] = [
		"⚙  UPGRADE SHOP  (VAULT: ◆ %s)%s" % [_format_int(profile.aether_shards), upg_tag],
		retry_lbl,
		"⌂  RETURN TO COMMAND DECK",
	]
	var opt_cols: Array[Color] = [
		Color(1.0, 0.80, 0.24),
		Color(0.28, 1.0, 0.70),
		Color(0.55, 0.78, 1.0),
	]
	for i in range(opts.size()):
		var is_sel := (end_cursor == i)
		var r := Rect2(prect.position.x + 36.0, prect.position.y + 280.0 + float(i) * 70.0, pw - 72.0, 56.0)
		_draw_chamfer_panel(canvas, r, opt_cols[i], 0.95 if is_sel else 0.86, is_sel, 12.0, is_sel)
		_draw_centered_text(canvas, r.get_center().x, r.position.y + 35.0, opts[i], 19, Color(1.08, 1.12, 1.15, 0.99) if is_sel else Color(0.92, 0.96, 1.02, 0.95))
		_touch_targets.append({"rect": r, "id": "end_row", "arg": i})

	_draw_button_pill(canvas, Vector2(prect.get_center().x - 95.0, prect.end.y - 22.0), "A", "CONFIRM SELECTION", Color(0.28, 0.96, 0.64))


func _count_affordable_upgrades() -> int:
	var count := 0
	for i in range(GameData.UPGRADE_COUNT):
		if profile.can_purchase_upgrade(i):
			count += 1
	return count


static func _format_int(val: int) -> String:
	var s := str(maxi(0, val))
	var out := ""
	var len_s := s.length()
	for i in range(len_s):
		if i > 0 and ((len_s - i) % 3) == 0:
			out += ","
		out += s[i]
	return out


# --- Optional CLI Visual Showcase Staging (for automated frame rendering & verification) ---

func _check_cli_showcase_args() -> void:
	for arg in OS.get_cmdline_user_args():
		if arg.begins_with("--showcase="):
			var mode_str := arg.trim_prefix("--showcase=")
			_setup_showcase_scene(mode_str)
			return


func _setup_showcase_scene(scene_id: String) -> void:
	_showcase_autopilot = true
	Engine.max_fps = 0
	selected_mode = GameData.GameMode.CAMPAIGN
	title_use_resume = false
	match scene_id:
		"title":
			profile.aether_shards = 640
			profile.unlocked_sectors = 6
			profile.sector_ranks = {1: "S", 2: "A", 3: "S", 4: "A", 5: "B"}
			profile.unlocked_ships = [true, true, false]
			profile.selected_ship = GameData.ShipType.VALKYRIE
			profile.upgrade_levels["cannon"] = 3
			profile.upgrade_levels["drones"] = 4
			selected_sector_1based = 5
			bg.set_sector(4, true)
			state = GameState.TITLE
		"hangar":
			profile.aether_shards = 1280
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.VALKYRIE
			profile.selected_start_weapon = GameData.WeaponType.VULCAN
			profile.upgrade_levels["cannon"] = 4
			profile.upgrade_levels["shield"] = 3
			profile.upgrade_levels["drones"] = 4
			profile.upgrade_levels["missiles"] = 3
			state = GameState.HANGAR
			hangar_row = 0
		"hangar_titan":
			profile.aether_shards = 1650
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.TITAN
			profile.selected_start_weapon = GameData.WeaponType.PLASMA
			profile.upgrade_levels["cannon"] = 5
			profile.upgrade_levels["drones"] = 5
			bg.set_sector(5, true)
			state = GameState.HANGAR
			hangar_row = 0
		"pause":
			selected_sector_1based = 5
			_launch_selected_sortie()
			bg.set_sector(4, true)
			arena.weapon_power = 4
			arena.run_shards_collected = 185
			arena._spawn_choreographed_wave(4, 3)
			state = GameState.PAUSED
			pause_cursor = 2
		"debrief":
			profile.aether_shards = 820
			selected_sector_1based = 6
			_launch_selected_sortie()
			arena.score = 184650
			arena.run_shards_collected = 240
			arena.total_run_kills = 164
			_last_salvage_shards = 75
			new_record_flag = true
			end_title = "⚠ STRIKER DOWN — SALVAGE RECOVERED"
			end_subtitle = "Emergency telemetry & Aether Salvage Pods extracted to Carrier Hangar"
			state = GameState.GAME_OVER
			end_cursor = 0
		"combat_vulcan":
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.VALKYRIE
			profile.upgrade_levels["drones"] = 4
			profile.upgrade_levels["missiles"] = 4
			selected_sector_1based = 1
			selected_mode = GameData.GameMode.CAMPAIGN
			_launch_selected_sortie()
			arena.weapon_type = GameData.WeaponType.VULCAN
			arena.weapon_power = 4
			arena._spawn_choreographed_wave(0, 2)
			arena._spawn_pickup(arena.player_pos + Vector2(110.0, -210.0), GameData.PickupType.WEAPON_LASER)
		"combat_laser":
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.PHANTOM
			profile.upgrade_levels["drones"] = 4
			selected_sector_1based = 2
			_launch_selected_sortie()
			bg.set_sector(1, true)
			arena.weapon_type = GameData.WeaponType.LASER
			arena.weapon_power = 5
			arena._spawn_choreographed_wave(1, 5)
		"combat_boss":
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.TITAN
			profile.upgrade_levels["drones"] = 5
			profile.upgrade_levels["missiles"] = 5
			selected_sector_1based = 6
			_launch_selected_sortie()
			bg.set_sector(5, true)
			arena.weapon_type = GameData.WeaponType.PLASMA
			arena.weapon_power = 5
			arena._spawn_sector_boss(5)
			arena.boss_entering = false
			arena.boss_pos = arena.boss_target_pos
			arena.boss_phase = 2
			arena._execute_boss_signature_ability()
			arena.overdrive_charge = 82.0
		"combat_singularity":
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.VALKYRIE
			profile.upgrade_levels["drones"] = 6
			profile.upgrade_levels["missiles"] = 5
			selected_sector_1based = 10
			_launch_selected_sortie()
			bg.set_sector(9, true)
			arena.weapon_type = GameData.WeaponType.RAIL
			arena.weapon_power = 5
			arena._spawn_sector_boss(9)
			arena.boss_entering = false
			arena.boss_pos = arena.boss_target_pos
			arena.boss_phase = 4
			arena._execute_boss_signature_ability()
			arena.overdrive_charge = 88.0
		"combat_kuiper":
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.PHANTOM
			profile.upgrade_levels["drones"] = 4
			profile.upgrade_levels["missiles"] = 5
			selected_sector_1based = 4
			_launch_selected_sortie()
			bg.set_sector(3, true)
			arena.weapon_type = GameData.WeaponType.RAIL
			arena.weapon_power = 5
			arena._spawn_choreographed_wave(3, 2)
		"boss_abyssal":
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.VALKYRIE
			profile.upgrade_levels["drones"] = 4
			profile.upgrade_levels["missiles"] = 4
			selected_sector_1based = 3
			_launch_selected_sortie()
			bg.set_sector(2, true)
			arena.weapon_type = GameData.WeaponType.VULCAN
			arena.weapon_power = 4
			arena._spawn_sector_boss(2)
			arena.boss_entering = false
			arena.boss_pos = arena.boss_target_pos
			arena._execute_boss_signature_ability()
		"boss_graveyard":
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.PHANTOM
			profile.upgrade_levels["drones"] = 5
			selected_sector_1based = 5
			_launch_selected_sortie()
			bg.set_sector(4, true)
			arena.weapon_type = GameData.WeaponType.RAIL
			arena.weapon_power = 5
			arena._spawn_sector_boss(4)
			arena.boss_entering = false
			arena.boss_pos = arena.boss_target_pos
			arena.boss_phase = 2
			arena._execute_boss_signature_ability()
		"boss_xeno":
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.TITAN
			profile.upgrade_levels["drones"] = 5
			profile.upgrade_levels["missiles"] = 5
			selected_sector_1based = 7
			_launch_selected_sortie()
			bg.set_sector(6, true)
			arena.weapon_type = GameData.WeaponType.PLASMA
			arena.weapon_power = 5
			arena._spawn_sector_boss(6)
			arena.boss_entering = false
			arena.boss_pos = arena.boss_target_pos
			arena._execute_boss_signature_ability()
		"boss_matrix":
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.VALKYRIE
			profile.upgrade_levels["drones"] = 6
			selected_sector_1based = 9
			_launch_selected_sortie()
			bg.set_sector(8, true)
			arena.weapon_type = GameData.WeaponType.LASER
			arena.weapon_power = 5
			arena._spawn_sector_boss(8)
			arena.boss_entering = false
			arena.boss_pos = arena.boss_target_pos
			arena.boss_phase = 2
			arena._execute_boss_signature_ability()
		"boss_kuro":
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.PHANTOM
			profile.upgrade_levels["drones"] = 4
			selected_sector_1based = 2
			_launch_selected_sortie()
			bg.set_sector(1, true)
			arena.weapon_type = GameData.WeaponType.VULCAN
			arena.weapon_power = 4
			arena._spawn_sector_boss(1)
			arena.boss_entering = false
			arena.boss_pos = arena.boss_target_pos
			arena._execute_boss_signature_ability()
		"boss_lithos":
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.VALKYRIE
			profile.upgrade_levels["drones"] = 5
			selected_sector_1based = 4
			_launch_selected_sortie()
			bg.set_sector(3, true)
			arena.weapon_type = GameData.WeaponType.RAIL
			arena.weapon_power = 5
			arena._spawn_sector_boss(3)
			arena.boss_entering = false
			arena.boss_pos = arena.boss_target_pos
			arena.boss_phase = 2
			arena._execute_boss_signature_ability()
		"combat_aurora":
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.VALKYRIE
			profile.upgrade_levels["drones"] = 5
			selected_sector_1based = 8
			_launch_selected_sortie()
			bg.set_sector(7, true)
			arena.weapon_type = GameData.WeaponType.VULCAN
			arena.weapon_power = 5
			arena._spawn_sector_boss(7)
			arena.boss_entering = false
			arena.boss_pos = arena.boss_target_pos
			arena.boss_phase = 2
			arena._execute_boss_signature_ability()
		"arsenal_mayhem":
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.VALKYRIE
			profile.upgrade_levels["drones"] = 4
			selected_sector_1based = 5
			_launch_selected_sortie()
			bg.set_sector(4, true)
			arena.weapon_type = GameData.WeaponType.VULCAN
			arena.weapon_power = 4
			arena.enemies.clear()
			var cx_a := arena.arena_rect.get_center().x
			arena._spawn_enemy(15, Vector2(cx_a, 95.0), 4.5, 0, true) # Swarm Carrier Mother
			arena._spawn_enemy(12, Vector2(cx_a - 250.0, 125.0), 4.0, 0, false) # Phantom Sniper
			arena._spawn_enemy(16, Vector2(cx_a + 250.0, 125.0), 4.0, 1, false) # Pyro-Lance Beamer
			arena._spawn_enemy(13, Vector2(cx_a - 140.0, 210.0), 4.0, 0, false) # Aegis Bulwark
			arena._spawn_enemy(19, Vector2(cx_a + 90.0, 165.0), 4.0, 0, true) # Golden Aether Courier
			arena.enemies[1]["fire_cd"] = 0.72
			arena.enemies[1]["age"] = 1.0
			arena.enemies[2]["beam_timer"] = 0.95
			arena.enemies[2]["age"] = 1.0
			arena._collect_pickup(GameData.PickupType.ORBITAL_GLAIVES, arena.player_pos)
			arena._collect_pickup(GameData.PickupType.HOLO_DECOY, arena.player_pos)
			arena._collect_pickup(GameData.PickupType.VORTEX_BOMB, arena.player_pos)
			arena._collect_pickup(GameData.PickupType.NANO_MATRIX, arena.player_pos)
			arena._spawn_pickup(Vector2(cx_a - 180.0, 470.0), GameData.PickupType.CRYO_NOVA)
			arena._spawn_pickup(Vector2(cx_a + 195.0, 490.0), GameData.PickupType.MISSILE_SWARM)
		"arsenal_xeno":
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.PHANTOM
			profile.upgrade_levels["drones"] = 5
			selected_sector_1based = 7
			_launch_selected_sortie()
			bg.set_sector(6, true)
			arena.weapon_type = GameData.WeaponType.LASER
			arena.weapon_power = 4
			arena.enemies.clear()
			var cx_x := arena.arena_rect.get_center().x
			arena._spawn_enemy(17, Vector2(cx_x - 190.0, 150.0), 4.0, 0, false) # Bio-Splitter Wyrm
			arena._spawn_enemy(17, Vector2(cx_x + 190.0, 150.0), 4.0, 1, false)
			arena._spawn_enemy(14, Vector2(cx_x - 90.0, 220.0), 4.0, 0, false) # Quantum Blink Stalker
			arena._spawn_enemy(18, Vector2(cx_x + 85.0, 250.0), 4.0, 0, false) # Micro-Swarmer
			arena._spawn_enemy(18, Vector2(cx_x + 145.0, 275.0), 4.0, 1, false)
			arena._collect_pickup(GameData.PickupType.CRYO_NOVA, arena.player_pos)
			arena._collect_pickup(GameData.PickupType.MISSILE_SWARM, arena.player_pos)
			arena._collect_pickup(GameData.PickupType.HOLO_DECOY, arena.player_pos)
			arena._spawn_pickup(Vector2(cx_x - 175.0, 480.0), GameData.PickupType.ORBITAL_GLAIVES)
			arena._spawn_pickup(Vector2(cx_x + 185.0, 500.0), GameData.PickupType.VORTEX_BOMB)
		"dynamic_gantry":
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.VALKYRIE
			profile.upgrade_levels["drones"] = 4
			selected_sector_1based = 5
			_launch_selected_sortie()
			bg.set_sector(4, true)
			arena.weapon_type = GameData.WeaponType.VULCAN
			arena.weapon_power = 4
			arena.wave_index = 5
			arena.enemies.clear()
			var cx_dg := arena.arena_rect.get_center().x
			arena._trigger_sector_dynamic_event(4)
			arena.stage_cam_roll = 0.13
			bg.cam_roll = 0.13
			bg.altitude_scale = 0.84
			arena._spawn_gantry_bridge(true, 235.0, 3.8)
			arena._spawn_gantry_bridge(false, 445.0, 3.8)
			arena._spawn_boost_lane(cx_dg - 140.0)
			arena._boost_lanes[0]["y"] = 690.0
			arena.player_pos = Vector2(cx_dg - 140.0, 800.0)
			arena._spawn_bombard_zone(Vector2(cx_dg + 135.0, 290.0))
			arena._bombard_zones[0]["age"] = 0.55
			arena._spawn_enemy(12, Vector2(cx_dg + 165.0, 130.0), 3.5, 0, false)
			arena.enemies[arena.enemies.size() - 1]["fire_cd"] = 0.65
			arena.enemies[arena.enemies.size() - 1]["age"] = 1.0
		"dynamic_windmill":
			profile.unlocked_ships = [true, true, true]
			profile.selected_ship = GameData.ShipType.PHANTOM
			profile.upgrade_levels["drones"] = 5
			selected_sector_1based = 2
			_launch_selected_sortie()
			bg.set_sector(1, true)
			arena.weapon_type = GameData.WeaponType.RAIL
			arena.weapon_power = 4
			arena.wave_index = 4
			arena.enemies.clear()
			var cx_dw := arena.arena_rect.get_center().x
			arena._trigger_sector_dynamic_event(1)
			arena.stage_cam_roll = -0.14
			bg.cam_roll = -0.14
			bg.altitude_scale = 0.83
			arena._spawn_laser_windmill(Vector2(cx_dw - 135.0, 285.0), 3, 3.5)
			arena.enemies[0]["age"] = 1.6
			arena._spawn_gantry_bridge(false, 165.0, 3.5)
			arena._spawn_boost_lane(cx_dw + 170.0)
			arena._boost_lanes[0]["y"] = 640.0
			arena.player_pos = Vector2(cx_dw + 170.0, 790.0)
			arena._spawn_enemy(14, Vector2(cx_dw - 220.0, 135.0), 3.2, 0, false)

func _draw_routes(canvas: CanvasItem) -> void:
	var s := arena.systems
	var cx := _view_w * 0.5
	var y := _view_h * 0.5 - 286
	var x := cx - 520
	canvas.draw_rect(Rect2(0, 0, _view_w, _view_h), Color(INK, 0.86))
	_draw_chamfer_panel(canvas, Rect2(x - 34, y, 1108, 572), ICE, 0.98, false, 26)
	_label(canvas, Vector2(x, y + 52), "EN ROUTE   /   %02d    %s" % [arena.sector_index + 1, GameData.SECTORS[arena.sector_index]["name"].to_upper()], 21, ICE)
	_label(canvas, Vector2(x, y + 112), "Smuggler's quay" if s.market_open else "Plot your course", 52, Color.WHITE)
	_label(canvas, Vector2(cx, y + 104), "FLIGHT SHARDS     ◆  %d" % arena.run_shards_collected, 24, SUN, 518, HORIZONTAL_ALIGNMENT_RIGHT)
	if s.market_open:
		for i in Catalog.MARKET.size():
			var item: Array = Catalog.MARKET[i]
			var price: int = item[1]
			var col := ICE if arena.run_shards_collected >= price else Color("ff8299")
			var box := Rect2(x, y + 150 + i * 119, 1040, 104)
			_draw_chamfer_panel(canvas, box, col, 0.98, _refit_cursor == i, 16, _refit_cursor == i)
			_label(canvas, box.position + Vector2(38, 64), item[0], 32, Color.WHITE)
			_label(canvas, box.position + Vector2(320, 60), item[2], 23, MUTED)
			var tag := "PASS" if price == 0 else ("NEED " if price > arena.run_shards_collected else "") + "◆ " + str(price)
			_label(canvas, box.position + Vector2(838, 62), tag, 25, col, 170, HORIZONTAL_ALIGNMENT_RIGHT)
			_touch_targets.append({"rect": box, "id": "refit", "arg": i})
	else:
		for i in s.routes.size():
			var info: Array = Catalog.ROUTES[s.routes[i]]
			var col := ICE if i == 0 else SUN
			var box := Rect2(x + 534 * i, y + 152, 506, 344)
			_draw_chamfer_panel(canvas, box, col, 0.98, _refit_cursor == i, 15)
			var tex: Texture2D = WorldRenderer3D.CHARTS[info[4]]
			var region := Rect2(Vector2(0, 0.29) * tex.get_size(), Vector2(1, 0.32) * tex.get_size())
			canvas.draw_texture_rect_region(tex, Rect2(box.position + Vector2(12, 12), Vector2(482, 138)), region)
			_band(canvas, Rect2(box.position.x + 12, box.position.y + 147, 482, 4), 4, col)
			_label(canvas, box.position + Vector2(24, 187), info[1].to_upper(), 19, col)
			_label(canvas, box.position + Vector2(24, 232), info[0], 39, Color.WHITE)
			var effect: String = info[2]
			if s.routes[i] == Catalog.Route.LAB:
				effect = "Fit a prototype   /   " + Catalog.PROJECTS[s.offered_tech()][0]
			_label(canvas, box.position + Vector2(24, 278), effect, 23, Color.WHITE)
			_label(canvas, box.position + Vector2(24, 311), info[3], 22, col)
			_touch_targets.append({"rect": box, "id": "refit", "arg": i})
	_label(canvas, Vector2(x, y + 541), "Route upgrades last until the next boss.", 22, MUTED)
	_label(canvas, Vector2(cx, y + 541), "D-pad    Choose        South / Enter    Confirm", 21, ICE, 518, HORIZONTAL_ALIGNMENT_RIGHT)


func _draw_objective(canvas: CanvasItem, left: float, right: float) -> void:
	var s := arena.systems
	var cx := _view_w * 0.5
	if not s.active_names.is_empty():
		var name := s.active_names[int(_ui_time / 2.5) % s.active_names.size()]
		canvas.draw_rect(Rect2(left - 8, 433, 156, 53), Color(INK, 0.9))
		_label(canvas, Vector2(left, 454), "EVOLVED", 16, SUN)
		_label(canvas, Vector2(left, 477), name, 16, Color.WHITE)
	if s.route >= 0 and arena.wave_index <= 3:
		canvas.draw_rect(Rect2(right - 6, 196, 154, 31), Color(INK, 0.88))
		_label(canvas, Vector2(right, 219), Catalog.ROUTES[s.route][0], 18, SUN)
	elif s.stored_missiles > 0:
		_label(canvas, Vector2(right, 219), "BANKED   ×%d" % s.stored_missiles, 18, ICE)
	elif s.graze_window > 0 and s.grazes > 0:
		_label(canvas, Vector2(right, 219), "GRAZE   %d / 5" % s.grazes, 18, ICE)
		_gauge(canvas, Vector2(right, 227), s.graze_window * 0.5, ICE, 4)
	var top := 78.0 if arena.boss_active else 12.0
	if not arena.boss_active and arena.stage_event_timer > 0 and arena.boss_warning_timer <= 0:
		top = 62.0
	if s.mission >= 0:
		var goal: String = Catalog.MISSIONS[s.mission][1]
		if s.mission == Catalog.Event.CONVOY:
			goal += "   %d / 3" % s.mission_hits
		if s.mission == Catalog.Event.RESCUE:
			var pos := s.escort + _shake_offset
			canvas.draw_arc(pos, 51, 0, TAU, 40, Color(ICE, 0.68), 2.5, true)
			for i in 3:
				_band(canvas, Rect2(pos.x - 35 + i * 24, pos.y + 54, 22, 6), 3, ICE if i < 3 - s.mission_hits else INK)
		_band(canvas, Rect2(cx - 268, top, 536, 48), 14, Color(INK, 0.92))
		_label(canvas, Vector2(cx - 250, top + 32), "%s     /     %.1f s" % [goal.to_upper(), s.mission_left], 23, SUN, 500, HORIZONTAL_ALIGNMENT_CENTER)
		_band(canvas, Rect2(cx - 244, top + 45, 488 * s.mission_left / 9.0, 3), 2, SUN)
		top += 56.0
	if s.notice_time > 0 and (s.mission < 0 or s.notice != Catalog.MISSIONS[s.mission][1].to_upper()):
		var fade := minf(1.0, s.notice_time * 3)
		_band(canvas, Rect2(cx - 264, top, 528, 42), 14, Color(INK, 0.88 * fade))
		_label(canvas, Vector2(cx - 254, top + 29), s.notice, 21, Color(s.notice_color, fade), 508, HORIZONTAL_ALIGNMENT_CENTER)
	for e: Dictionary in arena.enemies:
		var target := e.has("objective")
		var frozen := float(e.get("frozen", 0)) > 0
		if not target and not frozen and not (s.mission == Catalog.Event.RESCUE and e.has("interceptor")):
			continue
		var ep: Vector2 = e["pos"] + _shake_offset
		var r: float = e["radius"] + 9.0
		for arc in 4:
			var angle := arc * PI * 0.5 + _ui_time
			canvas.draw_arc(ep, r, angle, angle + 0.88, 8, ICE if frozen else SUN, 2.3, true)
		if target:
			canvas.draw_rect(Rect2(ep.x - r, ep.y - r - 8, r * 2, 5), INK)
			canvas.draw_rect(Rect2(ep.x - r, ep.y - r - 8, r * 2 * e["hp"] / e["max_hp"], 5), SUN)

