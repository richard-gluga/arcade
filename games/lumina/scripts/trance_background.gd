class_name TranceBackground
extends Node2D

## A single opaque landscape pass and batched atmospheric sprites.
const WORLD_COUNT: int = 10

const WORLD_NAMES: Array[String] = [
	"I • ABYSSAL DRIFT",
	"II • SAKURA ZEN",
	"III • LOTUS HYPNOSIS",
	"IV • EMERALD CANOPY",
	"V • SYNTHWAVE ASTRAL",
	"VI • ARCTIC AURORA",
	"VII • CYBERNETIC MATRIX",
	"VIII • VOLCANIC OBSIDIAN",
	"IX • ASTRAL SINGULARITY",
	"X • SOLARIS TRANSCENDENCE",
]

const WORLD_ACCENTS: Array[Color] = [
	Color(0.16, 0.92, 0.96, 1.0),
	Color(1.00, 0.56, 0.78, 1.0),
	Color(0.92, 0.38, 0.96, 1.0),
	Color(0.22, 0.96, 0.52, 1.0),
	Color(0.98, 0.24, 0.68, 1.0),
	Color(0.36, 0.96, 0.88, 1.0),
	Color(0.28, 1.00, 0.38, 1.0),
	Color(1.00, 0.44, 0.14, 1.0),
	Color(0.45, 0.72, 1.00, 1.0),
	Color(1.00, 0.80, 0.28, 1.0),
]

const MOTE_COUNT := 144


var current_world: int = 0
var target_world: int = 0
var transition_t: float = 0.0
var is_transitioning: bool = false

var shader_time: float = 0.0
var flow_level: float = 0.15
var beat_pulse: float = 0.0
var bass_energy: float = 0.0
var high_energy: float = 0.0
var overdrive_level: float = 0.0
var rush := 0.
var finale_age := VfxManager.FINALE_SECONDS
var warp_burst: float = 0.0
var shock_timer: float = 0.0
var shock_uv: Vector2 = Vector2(0.5, 0.5)
var gyro_tilt: Vector2 = Vector2.ZERO


const SCENES := [
	preload("res://art/realm_01.png"),
	preload("res://art/realm_02.png"),
	preload("res://art/realm_03.png"),
	preload("res://art/realm_04.png"),
	preload("res://art/realm_05.png"),
	preload("res://art/realm_06.png"),
	preload("res://art/realm_07.png"),
	preload("res://art/realm_08.png"),
	preload("res://art/realm_09.png"),
	preload("res://art/realm_10.png"),
]
const MOTES := preload("res://art/sparks.svg")
const COUNTS := [MOTE_COUNT, 100, 56, 24]
var _landscapes: Array[Texture2D] = []
var software_renderer := false
var reduced_motion := false
var _visible_motes := MOTE_COUNT
var _mat := ShaderMaterial.new()
var _backdrop := ColorRect.new()
var _viewport_size := Vector2(1280, 960)
var menu := true
var song_beat := 0.0
var _lights := preload("res://scripts/concert_lights.gd").new()
# Petal count, tilt, ribbon frequency and spectral offset by realm.
const LIGHT_PROGRAMS := [
	Vector4(7, .79, 2.7, .00),   # Water currents
	Vector4(5, .34, 1.9, .28),   # Sakura
	Vector4(12, .16, 4.1, .19),  # Lotus
	Vector4(8, 1.18, 2.8, -.41), # Canopy
	Vector4(4, .64, 1.2, .24),   # Synthwave
	Vector4(3, 1.33, 2.2, -.22), # Aurora
	Vector4(6, .28, 5.4, -.36),  # Matrix
	Vector4(9, 1.07, 4.5, .38),  # Magma
	Vector4(2, 1.26, 1.6, .03),  # Singularity
	Vector4(16, .21, 3.5, .40),  # Solaris
]
var _m_pos := PackedVector2Array()
var _m_radius := PackedFloat32Array()
var _m_speed := PackedFloat32Array()
var _m_phase := PackedFloat32Array()
var _m_depth := PackedFloat32Array()


func _ready() -> void:
	# CPU Vulkan drivers repeatedly decode compressed texels in software.
	# Decode once at startup on those drivers only. Keep ASTC on the handheld.
	software_renderer = DisplayServer.get_name() != "headless" and RenderingServer.get_video_adapter_type() == RenderingDevice.DEVICE_TYPE_CPU
	for original: Texture2D in SCENES:
		var texture := original
		if software_renderer:
			var image := original.get_image()
			if image != null and image.is_compressed() and image.decompress() == OK:
				texture = ImageTexture.create_from_image(image)
		_landscapes.append(texture)
	_mat.shader = preload("res://shaders/realm.gdshader")
	_backdrop.material = _mat
	_backdrop.z_index = -2
	_backdrop.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(_backdrop)
	_lights.z_index = -1
	add_child(_lights)
	_resize()
	_init_ambient_motes()
	set_world(0, true)
	set_detail(0)


func _resize() -> void:
	_viewport_size = get_viewport_rect().size.max(Vector2(200, 200))
	_backdrop.size = _viewport_size
	_lights.resize_stage(_viewport_size)
	var aspect := _viewport_size.aspect()
	_mat.set_shader_parameter("aspect", aspect)
	_mat.set_shader_parameter("crop", Vector2(minf(aspect / 1.5, 1), minf(1.5 / aspect, 1)) * 0.948)


func set_opaque_board(rect: Rect2) -> void:
	_resize()
	var top := rect.position / _viewport_size
	var bottom := rect.end / _viewport_size
	_mat.set_shader_parameter("occluded", Vector4(top.x, top.y, bottom.x, bottom.y))


func set_detail(level: int) -> void:
	_visible_motes = COUNTS[level]
	_lights.set_detail(level)
	_mat.set_shader_parameter("rich", level < 2)


func set_world(world_idx: int, instant := false) -> void:
	var id := posmod(world_idx, WORLD_COUNT)
	if not instant and id == get_active_world():
		return
	if instant or (is_transitioning and transition_t > 0.5):
		current_world = id if instant else target_world
	target_world = id
	transition_t = 0
	is_transitioning = current_world != target_world
	_mat.set_shader_parameter("landscape", _landscapes[current_world])
	_mat.set_shader_parameter("incoming", _landscapes[target_world])
	_mat.set_shader_parameter("transition", 0.0)
	if is_transitioning:
		trigger_warp(0.45)


func get_active_world() -> int:
	return target_world if is_transitioning else current_world


func get_accent_color() -> Color:
	var a: Color = WORLD_ACCENTS[current_world]
	if is_transitioning:
		var b: Color = WORLD_ACCENTS[target_world]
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


func _process(delta: float) -> void:
	var rate := 1.0 + flow_level * .68 + overdrive_level * .55 + rush * .85
	if reduced_motion:
		rate = 0.0
	shader_time += delta * rate
	beat_pulse = move_toward(beat_pulse, 0.0, delta * 3.2)
	shock_timer = move_toward(shock_timer, 0.0, delta * 1.32)
	warp_burst = move_toward(warp_burst, 0.0, delta * 1.65)
	if is_transitioning:
		transition_t += delta * 0.64
		if transition_t >= 1.0:
			set_world(target_world, true)
		else:
			_mat.set_shader_parameter("transition", smoothstep(0.0, 1.0, transition_t))
	var color := get_accent_color()
	_lights.visible = not reduced_motion
	if not reduced_motion:
		var levels := Vector3(minf(1.,beat_pulse + bass_energy * .38), flow_level, minf(high_energy,1.))
		var mix_amount := smoothstep(0.0,1.0,transition_t) if is_transitioning else 0.0
		_lights.conduct(song_beat, color, levels, overdrive_level, shock_timer, rush, finale_age, menu,
				LIGHT_PROGRAMS[current_world], LIGHT_PROGRAMS[target_world], mix_amount)
	var pan := Vector2(sin(shader_time * .21), cos(shader_time * .31)) * .016
	var breath := .5 + .5 * sin(song_beat * PI / 8.)
	_mat.set_shader_parameter("zoom", 0.0 if reduced_motion else .026 * breath + .022 * warp_burst)
	_mat.set_shader_parameter("drift", Vector2.ZERO if reduced_motion else pan + gyro_tilt * .007)
	_mat.set_shader_parameter("clock", shader_time)
	_mat.set_shader_parameter("pulse", 0.0 if reduced_motion else beat_pulse + bass_energy * .35)
	_mat.set_shader_parameter("tint", Vector3(color.r, color.g, color.b))
	_mat.set_shader_parameter("menu", menu)
	_mat.set_shader_parameter("impact", shock_uv)
	_mat.set_shader_parameter("wave", 0.0 if reduced_motion else shock_timer)
	_mat.set_shader_parameter("power", overdrive_level)
	if not reduced_motion:
		_update_motes(delta, rate)
		queue_redraw()


func _init_ambient_motes() -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 4772026
	_m_pos.resize(MOTE_COUNT)
	_m_radius.resize(MOTE_COUNT)
	_m_speed.resize(MOTE_COUNT)
	_m_phase.resize(MOTE_COUNT)
	_m_depth.resize(MOTE_COUNT)

	for i in range(MOTE_COUNT):
		var p := Vector2(rng.randf() * _viewport_size.x, rng.randf() * _viewport_size.y)
		var depth := rng.randf_range(0.35, 1.35)
		_m_pos[i] = p
		_m_depth[i] = depth
		_m_radius[i] = rng.randf_range(1.4, 4.8) * depth
		_m_speed[i] = rng.randf_range(16.0, 62.0) * (0.55 + depth * 0.65)
		_m_phase[i] = rng.randf() * TAU


func _update_motes(delta: float, time_scale: float) -> void:
	var active_w := get_active_world()
	var center := _viewport_size * 0.5
	var vw := _viewport_size.x
	var vh := _viewport_size.y

	for i in _visible_motes:
		var p := _m_pos[i]
		var spd := _m_speed[i] * time_scale * (1.0 + warp_burst * 1.4)
		var ph := _m_phase[i]
		var depth := _m_depth[i]

		match active_w:
			0:
				p.y -= spd * 0.78 * delta
				p.x += sin(shader_time * 1.25 + ph + p.y * 0.008) * 30.0 * depth * delta
			1:
				p.x += spd * 0.75 * delta + sin(shader_time * 1.6 + ph) * 22.0 * delta
				p.y += spd * 0.52 * delta + cos(shader_time * 2.1 + ph) * 14.0 * delta
			2:
				var rel := p - center
				var dir_sign := 1.0 if (i & 1) == 0 else -1.0
				rel = rel.rotated(dir_sign * delta * (0.18 + depth * 0.22) * time_scale)
				p = center + rel
			3:
				p.x += sin(shader_time * 1.8 + ph * 1.3) * spd * 0.65 * delta
				p.y += cos(shader_time * 1.3 + ph) * spd * 0.55 * delta - 8.0 * delta
			4:
				var dir := p - center
				var len := dir.length()
				if len < 10.0:
					dir = Vector2.RIGHT.rotated(ph)
					len = 10.0
				p += (dir / len) * spd * (0.65 + len / 290.0) * 1.9 * delta
				if p.x < -24.0 or p.x > vw + 24.0 or p.y < -24.0 or p.y > vh + 24.0:
					p = center + Vector2.RIGHT.rotated(ph + shader_time * 0.7) * 26.0
			5:
				p.y += spd * 0.48 * delta
				p.x += sin(shader_time * 0.95 + ph) * 26.0 * delta
			6:
				p.y += spd * 1.75 * delta
			7:
				p.y -= spd * 1.45 * delta
				p.x += sin(shader_time * 3.8 + ph + p.y * 0.015) * 48.0 * delta
			8:
				var rel8 := p - center
				var r8 := rel8.length()
				rel8 = rel8.rotated(delta * (0.58 + 150.0 / maxf(r8, 44.0)) * 0.46 * time_scale)
				r8 -= spd * 0.44 * delta
				if r8 < 44.0:
					r8 = maxf(vw, vh) * 0.60
				p = center + rel8.normalized() * r8
			_:
				p.y -= spd * 1.08 * delta
				p.x += cos(shader_time * 1.65 + ph) * 36.0 * depth * delta

		if active_w != 4 and active_w != 8:
			if p.y < -24.0:
				p.y = vh + 22.0
			elif p.y > vh + 24.0:
				p.y = -22.0
			if p.x < -24.0:
				p.x = vw + 22.0
			elif p.x > vw + 24.0:
				p.x = -22.0

		_m_pos[i] = p


func _draw() -> void:
	if reduced_motion:
		return
	var realm := get_active_world()
	var tint := get_accent_color().lerp(Color.WHITE, .36)
	var wind := gyro_tilt * 23
	for i in _visible_motes:
		var point := _m_pos[i] + wind * _m_depth[i]
		if not menu and absf(point.x - _viewport_size.x * .5) < 201:
			continue
		var phase := shader_time * .75 + _m_phase[i]
		var size := _m_radius[i] * (4.1 + high_energy + sin(phase))
		if i % 13 == 0:
			size *= 1.5
		var kind := 3 if realm == 1 else (2 if i % 5 == 0 else 1)
		var extent := Vector2(size, size)
		if realm == 6:
			extent *= Vector2(.35, 2.75)
		if realm == 1:
			extent *= Vector2(1.0, 0.8 + sin(phase) * .52)
		var color := Color(tint, .55 + .31 * cos(phase * 2.4))
		draw_texture_rect_region(MOTES, Rect2(point - extent * .5, extent), Rect2(kind * 64, 0, 64, 64), color)
