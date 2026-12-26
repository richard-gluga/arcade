class_name LightingRig
extends Node2D

## Real-Time 2D Dynamic Lighting Controller for Anbernic RG477V (Mali-G615 MC6):
## - Per-Sector `DirectionalLight2D` casting 3D normal-mapped sunlight/lava-light/borealis
##   and metallic Blinn-Phong specular highlights onto ships, asteroids, and Colossal Titans
##   (modulated smoothly by 6-axis Gyroscope tilt!).
## - Dedicated continuous `PointLight2D` channels for Player Afterburner/Muzzle & Boss Reactor.
## - Zero-GC Pool of 16 transient `PointLight2D` flashes for explosions, laser hit-points,
##   railgun discharges, power-up pickups, and Overdrive superweapons.

const TRANSIENT_LIGHT_POOL: int = 16

var dir_light: DirectionalLight2D
var player_light: PointLight2D
var laser_hit_light: PointLight2D
var boss_light: PointLight2D

var _pool: Array[PointLight2D] = []
var _pool_age: PackedFloat32Array = PackedFloat32Array()
var _pool_dur: PackedFloat32Array = PackedFloat32Array()
var _pool_peak_energy: PackedFloat32Array = PackedFloat32Array()
var _pool_cursor: int = 0

var _target_dir_color: Color = Color(1.0, 0.90, 0.75)
var _base_sector_color: Color = Color(1.0, 0.90, 0.75)
var _target_dir_angle: float = -0.65
var _base_dir_angle: float = -0.65
var _target_dir_energy: float = 0.72
var _base_dir_energy: float = 0.72
var _event_angle_offset: float = 0.0


func setup(light_tex: Texture2D) -> void:
	dir_light = DirectionalLight2D.new()
	dir_light.blend_mode = Light2D.BLEND_MODE_ADD
	dir_light.color = _target_dir_color
	dir_light.energy = _target_dir_energy
	dir_light.height = 0.42
	dir_light.rotation = _target_dir_angle
	add_child(dir_light)

	player_light = _make_point_light(light_tex, 2.4, 0.34)
	player_light.color = Color(0.24, 0.92, 1.0)
	player_light.energy = 0.75
	player_light.enabled = true
	add_child(player_light)

	laser_hit_light = _make_point_light(light_tex, 2.1, 0.30)
	laser_hit_light.enabled = false
	add_child(laser_hit_light)

	boss_light = _make_point_light(light_tex, 3.8, 0.40)
	boss_light.enabled = false
	add_child(boss_light)

	_pool.clear()
	_pool_age.resize(TRANSIENT_LIGHT_POOL)
	_pool_dur.resize(TRANSIENT_LIGHT_POOL)
	_pool_peak_energy.resize(TRANSIENT_LIGHT_POOL)

	for i in range(TRANSIENT_LIGHT_POOL):
		var pl := _make_point_light(light_tex, 2.5, 0.35)
		pl.enabled = false
		add_child(pl)
		_pool.append(pl)
		_pool_age[i] = 1.0
		_pool_dur[i] = 1.0
		_pool_peak_energy[i] = 0.0


func _make_point_light(tex: Texture2D, tex_scale: float, h: float) -> PointLight2D:
	var pl := PointLight2D.new()
	pl.blend_mode = Light2D.BLEND_MODE_ADD
	pl.texture = tex
	pl.texture_scale = tex_scale
	pl.height = h
	return pl


func set_sector_lighting(sector_idx: int, instant: bool = false) -> void:
	var s: Dictionary = GameData.SECTORS[posmod(sector_idx, GameData.SECTOR_COUNT)]
	_base_sector_color = s["light_color"]
	_target_dir_color = _base_sector_color
	_target_dir_angle = float(s["light_angle"])
	_base_dir_angle = _target_dir_angle
	_base_dir_energy = float(s["light_energy"])
	_target_dir_energy = _base_dir_energy
	_event_angle_offset = 0.0
	if instant and dir_light != null:
		dir_light.color = _target_dir_color
		dir_light.rotation = _target_dir_angle
		dir_light.energy = _target_dir_energy


func apply_dynamic_stage_mood(angle_offset: float, event_col: Color, blend: float, energy_boost: float = 0.0) -> void:
	_event_angle_offset = angle_offset
	_target_dir_color = _base_sector_color.lerp(event_col, clampf(blend, 0.0, 0.65))
	_target_dir_energy = clampf(_base_dir_energy + energy_boost, 0.55, 1.05)


func spawn_flash(pos: Vector2, color: Color, energy: float = 1.45, radius_px: float = 220.0, duration: float = 0.28) -> void:
	if _pool.is_empty():
		return
	var idx := _pool_cursor
	_pool_cursor = (_pool_cursor + 1) % TRANSIENT_LIGHT_POOL

	var pl := _pool[idx]
	pl.position = pos
	pl.color = color
	pl.energy = energy
	pl.texture_scale = clampf(radius_px / 64.0, 0.8, 7.5)
	pl.enabled = true

	_pool_age[idx] = 0.0
	_pool_dur[idx] = maxf(duration, 0.05)
	_pool_peak_energy[idx] = energy


func update_player_light(active: bool, pos: Vector2, color: Color, energy: float) -> void:
	if player_light == null:
		return
	player_light.enabled = active
	if active:
		player_light.position = pos
		player_light.color = player_light.color.lerp(color, 0.25)
		player_light.energy = lerpf(player_light.energy, energy, 0.30)


func update_laser_light(active: bool, pos: Vector2, color: Color, energy: float = 1.45) -> void:
	if laser_hit_light == null:
		return
	laser_hit_light.enabled = active
	if active:
		laser_hit_light.position = pos
		laser_hit_light.color = color
		laser_hit_light.energy = energy


func update_boss_light(active: bool, pos: Vector2, color: Color, energy: float = 1.35) -> void:
	if boss_light == null:
		return
	boss_light.enabled = active
	if active:
		boss_light.position = pos
		boss_light.color = color
		boss_light.energy = energy


func clear_flashes() -> void:
	for i in range(_pool.size()):
		_pool[i].enabled = false
		_pool_age[i] = _pool_dur[i]
	if laser_hit_light != null:
		laser_hit_light.enabled = false
	if boss_light != null:
		boss_light.enabled = false


func update_rig(delta: float, gyro_tilt: Vector2) -> void:
	if dir_light != null:
		dir_light.color = dir_light.color.lerp(_target_dir_color, clampf(delta * 2.5, 0.0, 1.0))
		dir_light.energy = lerpf(dir_light.energy, _target_dir_energy, clampf(delta * 2.5, 0.0, 1.0))
		var desired_rot := _base_dir_angle + _event_angle_offset + gyro_tilt.x * 0.42
		dir_light.rotation = lerp_angle(dir_light.rotation, desired_rot, clampf(delta * 6.0, 0.0, 1.0))
		dir_light.height = clampf(0.42 + gyro_tilt.y * 0.14, 0.22, 0.68)

	for i in range(_pool.size()):
		var pl := _pool[i]
		if not pl.enabled:
			continue
		var age := _pool_age[i] + delta
		var dur := _pool_dur[i]
		if age >= dur:
			pl.enabled = false
		else:
			_pool_age[i] = age
			var k := 1.0 - (age / dur)
			pl.energy = _pool_peak_energy[i] * (k * k)
