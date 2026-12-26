class_name SectorBackground
extends Node2D

## Mali-G615 MC6 Optimized 6-Sector 3D-Perspective Background & Speed-Parallax Engine:
## - 6 split branch-free `render_mode unshaded;` sector shaders (minimum Mali VGPR allocation)
## - Startup Vulkan pipeline pre-warming across all 6 sector materials (zero stage-transition hitches)
## - Dual-ColorRect hardware cross-dissolve (`_rect_b` hidden whenever not transitioning)
## - Hardware `GPUParticles2D` high-altitude atmospheric speed-dust / embers / snow
## - Zero-GC Struct-of-Arrays 3-layer high-velocity flight streaks with 6-axis Gyro parallax

const STREAK_COUNT: int = 110

var current_sector: int = 0
var target_sector: int = 0
var transition_t: float = 0.0
var is_transitioning: bool = false

var shader_time: float = 0.0
var scroll_dist: float = 0.0
var scroll_speed: float = 0.52
var intensity: float = 0.35
var beat_pulse: float = 0.0
var bass_energy: float = 0.0
var high_energy: float = 0.0
var overdrive_level: float = 0.0
var warp_burst: float = 0.0
var shock_timer: float = 0.0
var shock_uv: Vector2 = Vector2(0.5, 0.5)
var gyro_tilt: Vector2 = Vector2.ZERO

# Dynamic 3-Act Flight Camera Maneuvers & Atmospheric Wind State
var cam_roll: float = 0.0
var target_cam_roll: float = 0.0
var altitude_scale: float = 1.0
var target_altitude: float = 1.0
var stage_speed_mult: float = 1.0
var target_stage_speed: float = 1.0
var wind_drift_x: float = 0.0
var target_wind_x: float = 0.0
var event_tint: Color = Color(0.0, 0.0, 0.0)
var target_event_tint: Color = Color(0.0, 0.0, 0.0)

var ship_uv: Vector2 = Vector2(0.5, 0.80)
var ship_color: Color = Color(0.22, 0.92, 1.0)
var ship_energy: float = 0.65

var boss_uv: Vector2 = Vector2(0.5, 0.22)
var boss_color: Color = Color(1.0, 0.30, 0.45)
var boss_energy: float = 0.0

var _materials: Array[ShaderMaterial] = []
var _rect_a: ColorRect
var _rect_b: ColorRect
var _warmup_node: Node2D
var _warmup_frames: int = 3
var _unshaded_mat: CanvasItemMaterial
var _gpu_weather: GPUParticles2D
var _gpu_weather_mat: ParticleProcessMaterial
var _viewport_size: Vector2 = Vector2(1280.0, 960.0)

var _s_pos: PackedVector2Array = PackedVector2Array()
var _s_depth: PackedFloat32Array = PackedFloat32Array()
var _s_len: PackedFloat32Array = PackedFloat32Array()
var _s_speed: PackedFloat32Array = PackedFloat32Array()
var _s_hue: PackedFloat32Array = PackedFloat32Array()


func _ready() -> void:
	_unshaded_mat = CanvasItemMaterial.new()
	_unshaded_mat.light_mode = CanvasItemMaterial.LIGHT_MODE_UNSHADED
	material = _unshaded_mat

	_viewport_size = get_viewport_rect().size
	if _viewport_size.x < 100.0:
		_viewport_size = Vector2(1280.0, 960.0)

	_materials.clear()
	for idx in range(GameData.SECTOR_COUNT):
		var sh: Shader = load("res://shaders/sectors/sector_%d.gdshader" % idx)
		var sm := ShaderMaterial.new()
		sm.shader = sh
		sm.set_shader_parameter("u_resolution", _viewport_size)
		_materials.append(sm)

	_rect_a = ColorRect.new()
	_rect_a.z_index = -3
	_rect_a.size = _viewport_size
	_rect_a.color = Color.BLACK
	_rect_a.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_rect_a.material = _materials[0]
	add_child(_rect_a)

	_rect_b = ColorRect.new()
	_rect_b.z_index = -2
	_rect_b.size = _viewport_size
	_rect_b.color = Color.BLACK
	_rect_b.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_rect_b.material = _materials[0]
	_rect_b.visible = false
	add_child(_rect_b)

	_prewarm_pipelines()
	_setup_gpu_weather()
	_init_flight_streaks()


func _prewarm_pipelines() -> void:
	_warmup_node = Node2D.new()
	_warmup_node.z_index = -4
	for idx in range(GameData.SECTOR_COUNT):
		var q := ColorRect.new()
		q.position = Vector2(float(idx * 3), 0.0)
		q.size = Vector2(2.0, 2.0)
		q.modulate = Color(1.0, 1.0, 1.0, 0.004)
		q.mouse_filter = Control.MOUSE_FILTER_IGNORE
		q.material = _materials[idx]
		_warmup_node.add_child(q)
	add_child(_warmup_node)
	_warmup_frames = 3


func _setup_gpu_weather() -> void:
	_gpu_weather = GPUParticles2D.new()
	_gpu_weather.z_index = -1
	_gpu_weather.material = _unshaded_mat
	_gpu_weather.amount = 180
	_gpu_weather.lifetime = 3.2
	_gpu_weather.preprocess = 1.5
	_gpu_weather.position = Vector2(_viewport_size.x * 0.5, -20.0)
	_gpu_weather.visibility_rect = Rect2(-1200.0, -200.0, 2400.0, 1600.0)

	var grad := Gradient.new()
	grad.set_color(0, Color(1.25, 1.35, 1.45, 0.42))
	grad.set_color(1, Color(1.0, 1.0, 1.0, 0.0))
	var tex := GradientTexture2D.new()
	tex.gradient = grad
	tex.fill = GradientTexture2D.FILL_RADIAL
	tex.fill_from = Vector2(0.5, 0.5)
	tex.fill_to = Vector2(0.5, 0.0)
	tex.width = 16
	tex.height = 16
	_gpu_weather.texture = tex

	_gpu_weather_mat = ParticleProcessMaterial.new()
	_gpu_weather_mat.emission_shape = ParticleProcessMaterial.EMISSION_SHAPE_BOX
	_gpu_weather_mat.emission_box_extents = Vector3(_viewport_size.x * 0.58, 24.0, 1.0)
	_gpu_weather_mat.direction = Vector3(0.0, 1.0, 0.0)
	_gpu_weather_mat.spread = 14.0
	_gpu_weather_mat.initial_velocity_min = 210.0
	_gpu_weather_mat.initial_velocity_max = 460.0
	_gpu_weather_mat.gravity = Vector3(0.0, 40.0, 0.0)
	_gpu_weather_mat.scale_min = 0.25
	_gpu_weather_mat.scale_max = 0.85
	_gpu_weather_mat.turbulence_enabled = true
	_gpu_weather_mat.turbulence_noise_strength = 18.0
	_gpu_weather_mat.turbulence_noise_scale = 3.5
	_gpu_weather.process_material = _gpu_weather_mat
	add_child(_gpu_weather)


func _init_flight_streaks() -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 477120
	_s_pos.resize(STREAK_COUNT)
	_s_depth.resize(STREAK_COUNT)
	_s_len.resize(STREAK_COUNT)
	_s_speed.resize(STREAK_COUNT)
	_s_hue.resize(STREAK_COUNT)

	for i in range(STREAK_COUNT):
		var d := rng.randf_range(0.35, 1.45)
		_s_pos[i] = Vector2(rng.randf() * _viewport_size.x, rng.randf() * _viewport_size.y)
		_s_depth[i] = d
		_s_len[i] = rng.randf_range(8.0, 26.0) * d
		_s_speed[i] = rng.randf_range(120.0, 390.0) * d
		_s_hue[i] = rng.randf_range(-0.1, 0.1)


func set_sector(sector_idx: int, instant: bool = false) -> void:
	var wrapped := posmod(sector_idx, GameData.SECTOR_COUNT)
	if instant:
		current_sector = wrapped
		target_sector = wrapped
		is_transitioning = false
		transition_t = 0.0
		if not _materials.is_empty():
			_rect_a.material = _materials[current_sector]
			_rect_b.visible = false
		return
	if wrapped == target_sector and is_transitioning:
		return
	if wrapped == current_sector and not is_transitioning:
		return
	if is_transitioning and transition_t > 0.5:
		current_sector = target_sector
		_rect_a.material = _materials[current_sector]
	target_sector = wrapped
	transition_t = 0.0
	is_transitioning = true
	_rect_b.material = _materials[target_sector]
	_rect_b.modulate.a = 0.0
	_rect_b.visible = true
	trigger_warp(0.65)


func get_active_sector() -> int:
	return target_sector if is_transitioning else current_sector


func get_accent_color() -> Color:
	var a: Color = GameData.SECTORS[current_sector]["accent"]
	if is_transitioning:
		var b: Color = GameData.SECTORS[target_sector]["accent"]
		return a.lerp(b, smoothstep(0.0, 1.0, transition_t))
	return a


func get_secondary_color() -> Color:
	var a: Color = GameData.SECTORS[current_sector]["secondary"]
	if is_transitioning:
		var b: Color = GameData.SECTORS[target_sector]["secondary"]
		return a.lerp(b, smoothstep(0.0, 1.0, transition_t))
	return a


func trigger_shockwave(screen_pos: Vector2, strength: float = 1.0) -> void:
	shock_uv = Vector2(
		clampf(screen_pos.x / maxf(_viewport_size.x, 1.0), 0.0, 1.0),
		clampf(screen_pos.y / maxf(_viewport_size.y, 1.0), 0.0, 1.0)
	)
	shock_timer = clampf(maxf(shock_timer, strength), 0.0, 1.0)


func trigger_warp(strength: float = 0.75) -> void:
	warp_burst = clampf(maxf(warp_burst, strength), 0.0, 1.0)


func update_ship_telemetry(screen_pos: Vector2, col: Color, energy: float) -> void:
	var tuv := Vector2(
		clampf(screen_pos.x / maxf(_viewport_size.x, 1.0), 0.0, 1.0),
		clampf(screen_pos.y / maxf(_viewport_size.y, 1.0), 0.0, 1.0)
	)
	ship_uv = ship_uv.lerp(tuv, 0.28)
	ship_color = ship_color.lerp(col, 0.22)
	ship_energy = lerpf(ship_energy, energy, 0.20)


func update_boss_telemetry(active: bool, screen_pos: Vector2, col: Color) -> void:
	if active:
		var buv := Vector2(
			clampf(screen_pos.x / maxf(_viewport_size.x, 1.0), 0.0, 1.0),
			clampf(screen_pos.y / maxf(_viewport_size.y, 1.0), 0.0, 1.0)
		)
		boss_uv = boss_uv.lerp(buv, 0.20)
		boss_color = boss_color.lerp(col, 0.20)
		boss_energy = lerpf(boss_energy, 1.0, 0.12)
	else:
		boss_energy = lerpf(boss_energy, 0.0, 0.10)


func _apply_uniforms(mat: ShaderMaterial) -> void:
	mat.set_shader_parameter("u_time", shader_time)
	mat.set_shader_parameter("u_scroll", scroll_dist)
	mat.set_shader_parameter("u_intensity", intensity)
	mat.set_shader_parameter("u_beat", beat_pulse)
	mat.set_shader_parameter("u_bass", bass_energy)
	mat.set_shader_parameter("u_high", high_energy)
	mat.set_shader_parameter("u_overdrive", overdrive_level)
	mat.set_shader_parameter("u_warp", warp_burst)
	mat.set_shader_parameter("u_shock", shock_timer)
	mat.set_shader_parameter("u_shock_uv", shock_uv)
	mat.set_shader_parameter("u_ship_uv", ship_uv)
	mat.set_shader_parameter("u_ship_col", Vector3(ship_color.r, ship_color.g, ship_color.b))
	mat.set_shader_parameter("u_ship_energy", ship_energy)
	mat.set_shader_parameter("u_boss_uv", boss_uv)
	mat.set_shader_parameter("u_boss_col", Vector3(boss_color.r, boss_color.g, boss_color.b))
	mat.set_shader_parameter("u_boss_energy", boss_energy)
	mat.set_shader_parameter("u_gyro", gyro_tilt)
	mat.set_shader_parameter("u_cam_roll", cam_roll)
	mat.set_shader_parameter("u_altitude", altitude_scale)
	mat.set_shader_parameter("u_event_tint", Vector3(event_tint.r, event_tint.g, event_tint.b))
	mat.set_shader_parameter("u_resolution", _viewport_size)


func _process(delta: float) -> void:
	if _warmup_node != null:
		_warmup_frames -= 1
		if _warmup_frames <= 0:
			_warmup_node.queue_free()
			_warmup_node = null

	var vp := get_viewport_rect().size
	if vp.x > 100.0 and vp != _viewport_size:
		_viewport_size = vp
		_rect_a.size = vp
		_rect_b.size = vp
		_gpu_weather.position = Vector2(vp.x * 0.5, -20.0)
		_gpu_weather_mat.emission_box_extents = Vector3(vp.x * 0.58, 24.0, 1.0)

	cam_roll = lerpf(cam_roll, target_cam_roll, clampf(delta * 2.2, 0.0, 1.0))
	altitude_scale = lerpf(altitude_scale, target_altitude, clampf(delta * 1.8, 0.0, 1.0))
	stage_speed_mult = lerpf(stage_speed_mult, target_stage_speed, clampf(delta * 2.0, 0.0, 1.0))
	wind_drift_x = lerpf(wind_drift_x, target_wind_x, clampf(delta * 2.4, 0.0, 1.0))
	event_tint = event_tint.lerp(target_event_tint, clampf(delta * 2.2, 0.0, 1.0))

	var speed_mult := (1.0 + intensity * 0.45 + overdrive_level * 0.75 + warp_burst * 1.6) * stage_speed_mult
	shader_time += delta * (1.0 + intensity * 0.25)
	scroll_dist += delta * scroll_speed * speed_mult

	beat_pulse = move_toward(beat_pulse, 0.0, delta * 3.2)
	shock_timer = move_toward(shock_timer, 0.0, delta * 1.4)
	warp_burst = move_toward(warp_burst, 0.0, delta * 1.6)

	if is_transitioning:
		transition_t += delta * 0.65
		if transition_t >= 1.0:
			current_sector = target_sector
			transition_t = 0.0
			is_transitioning = false
			_rect_a.material = _materials[current_sector]
			_rect_b.visible = false
		else:
			_rect_b.modulate.a = smoothstep(0.0, 1.0, transition_t)

	_apply_uniforms(_materials[current_sector])
	if is_transitioning and target_sector != current_sector:
		_apply_uniforms(_materials[target_sector])

	var acc := get_accent_color()
	var sec_idx := get_active_sector()
	var wind_dir_x := clampf(wind_drift_x / 220.0 - cam_roll * 1.4, -0.85, 0.85)
	if sec_idx == 2 or sec_idx == 5 or sec_idx == 6:
		# Rising bubbles in Abyssal Trench (2), cinders in Magma Foundry (5), spores in Xeno-Hive (6)
		_gpu_weather.position = Vector2(_viewport_size.x * 0.5, _viewport_size.y + 20.0)
		_gpu_weather_mat.direction = Vector3(wind_dir_x, -1.0, 0.0).normalized()
	else:
		_gpu_weather.position = Vector2(_viewport_size.x * 0.5, -20.0)
		_gpu_weather_mat.direction = Vector3(wind_dir_x, 1.0, 0.0).normalized()
	_gpu_weather.modulate = Color(acc.r * 1.1, acc.g * 1.1, acc.b * 1.1, 0.24 + 0.22 * intensity + absf(wind_dir_x) * 0.16)
	_gpu_weather.speed_scale = (0.85 + intensity * 0.6 + warp_burst * 1.2) * stage_speed_mult

	var vw := _viewport_size.x
	var vh := _viewport_size.y
	var bank_drift := -(ship_uv.x - 0.5) * 110.0 + wind_drift_x - cam_roll * 210.0
	for i in range(STREAK_COUNT):
		var p := _s_pos[i]
		var spd := _s_speed[i] * speed_mult
		p.y += spd * delta
		p.x += bank_drift * _s_depth[i] * delta
		if p.y > vh + 40.0:
			p.y = -35.0
			p.x = fposmod(p.x + 137.0, vw)
		if p.x < -20.0:
			p.x += vw + 40.0
		elif p.x > vw + 20.0:
			p.x -= vw + 40.0
		_s_pos[i] = p

	queue_redraw()


func _draw() -> void:
	var acc := get_accent_color()
	var sec := get_secondary_color()
	var warp_boost := (1.0 + warp_burst * 2.2 + overdrive_level * 0.8) * stage_speed_mult
	var streak_tilt_x := (wind_drift_x * 0.09) - (cam_roll * 28.0)

	for i in range(STREAK_COUNT):
		var d := _s_depth[i]
		var p := _s_pos[i] + gyro_tilt * (d * 22.0)
		var slen := _s_len[i] * warp_boost
		var alpha := (0.10 + 0.14 * intensity + 0.18 * warp_burst) * clampf(d * 0.75, 0.2, 1.0)
		var c := acc.lerp(sec, clampf(0.5 + _s_hue[i] * 3.5, 0.0, 1.0))
		draw_line(p - Vector2(streak_tilt_x * d, slen), p, Color(c.r * 1.15, c.g * 1.15, c.b * 1.15, alpha), maxf(1.1, d * 1.35), true)
		draw_circle(p, maxf(1.2, d * 1.5), Color(1.1, 1.15, 1.2, alpha * 1.15))
