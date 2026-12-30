class_name WorldRenderer3D
extends Node3D

## Perspective fleet rendering with an opaque, scrolling painted horizon.
## Model positions are projected from the same logical coordinates as hit tests.

# Preload the compressed scenery so a sector change only swaps two bindings.
const CHARTS := [
	preload("res://art/sector_01.png"),
	preload("res://art/sector_02.png"),
	preload("res://art/sector_03.png"),
	preload("res://art/sector_04.png"),
	preload("res://art/sector_05.png"),
	preload("res://art/sector_06.png"),
	preload("res://art/sector_07.png"),
	preload("res://art/sector_08.png"),
	preload("res://art/sector_09.png"),
	preload("res://art/sector_10.png"),
	preload("res://art/orbit.png"),
	preload("res://art/hangar.png"),
]
const DRIFT := [0.091, 0.16, 0.08, 0.0, 0.0, 0.19, 0.16, 0.14, 0.24, 0.0, 0.0, 0.0]
const ORBIT := 10
const FLIGHT_DECK := 11

const CAM_Z: float = 26.0
const CAM_FOV_DEG: float = 38.0
const HORIZON_Z: float = -112.0

const POOL_ENEMIES: int = 44
const POOL_GANTRIES: int = 6
const POOL_PICKUPS: int = 18
const POOL_DRONES: int = 6
const POOL_GLAIVES: int = 3
const POOL_OMNI_FLASHES: int = 8
const POOL_GPU_FIREBALLS: int = 6
const CANYON_COUNT: int = 12

# Showcase Modes
const MODE_COMBAT: int = 0
const MODE_TITLE: int = 1
const MODE_HANGAR: int = 2

var factory: MeshFactory3D
var budget := FrameBudget.new()

# Background & Shader Uniform State (replaces 2D ColorRect background!)
var current_sector: int = 0
var target_sector: int = 0
var transition_t: float = 0.0
var is_transitioning: bool = false

var shader_time: float = 0.0
var _chrono_blend := 0.0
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

var _viewport_size: Vector2 = Vector2(1280.0, 960.0)
var _zoom := 1.0
var _world_per_px: float = 0.018651

# 3D Environment, Sky, Lights & Camera
var world_env: WorldEnvironment
var _env: Environment
var _sky_mat: ProceduralSkyMaterial
var _sun_light: DirectionalLight3D
var _rim_light: DirectionalLight3D
var _player_omni: OmniLight3D
var _boss_omni: OmniLight3D
var _flash_omnis: Array[OmniLight3D] = []
var _flash_ages: PackedFloat32Array = PackedFloat32Array()
var _flash_durs: PackedFloat32Array = PackedFloat32Array()
var _flash_energies: PackedFloat32Array = PackedFloat32Array()
var _flash_cursor: int = 0

var camera: Camera3D
var _horizon := ShaderMaterial.new()
var _atmosphere := ShaderMaterial.new()
var _motes := MultiMeshInstance3D.new()
var _fixed_detail := -1
var _debug_playtest := false
var _charts_runtime: Array[Texture2D] = []
var _chart_a := -1
var _chart_b := -1
var _plumes: Array[MeshInstance3D] = []
var _exhaust := ShaderMaterial.new()

# Scrolling 3D Canyon Megastructures
var _canyon_root: Node3D
var _canyon_mmi: MultiMeshInstance3D
var _canyon_mm: MultiMesh
var _canyon_y: PackedFloat32Array = PackedFloat32Array()
var _canyon_x: PackedFloat32Array = PackedFloat32Array()
var _canyon_z: PackedFloat32Array = PackedFloat32Array()
var _canyon_scale: PackedFloat32Array = PackedFloat32Array()
var _canyon_rot: PackedFloat32Array = PackedFloat32Array()
var _scenery := ShaderMaterial.new()
var _canyon_mesh_sector: int = -1

# Pooled 3D PBR Fleet, Bosses, Props & Menu Hero Stage
var _mat_locked_hull: StandardMaterial3D

var _player_mi: MeshInstance3D
var _player_ship_cached: int = -1
var _holo_mi: MeshInstance3D
var _echoes: Array[MeshInstance3D] = []
var _transport: MeshInstance3D
var _trail := 0
var _paint := -1
var customization_cursor := -1
var _drone_pool: Array[MeshInstance3D] = []
var _glaive_pool: Array[MeshInstance3D] = []
var _contrails := MultiMesh.new()
var _enemy_pool: Array[MeshInstance3D] = []
var _enemy_key_cache: Array[String] = []
var _gantry_pool: Array[MeshInstance3D] = []
var _pickup_pool: Array[MeshInstance3D] = []

var _boss_mi: MeshInstance3D
var _boss_cached_var: int = -1
var _boss_wing_l: MeshInstance3D
var _boss_wing_r: MeshInstance3D
var _boss_ring_inner: MeshInstance3D
var _boss_ring_outer: MeshInstance3D

var _carrier_deck_mi: MeshInstance3D
var _hangar_target_mi: MeshInstance3D

# 3D Volumetric Fireball GPUParticles3D Pool
var _gpu_fireballs: Array[GPUParticles3D] = []
var _gpu_fb_mats: Array[StandardMaterial3D] = []
var _gpu_fb_cursor: int = 0


func setup(mesh_factory: MeshFactory3D) -> void:
	factory = mesh_factory
	_charts_runtime.clear()
	var cpu_vulkan := DisplayServer.get_name() != "headless" and RenderingServer.get_video_adapter_type() == RenderingDevice.DEVICE_TYPE_CPU
	for orig: Texture2D in CHARTS:
		var tex := orig
		if cpu_vulkan:
			var img := orig.get_image()
			if img != null and img.is_compressed() and img.decompress() == OK:
				tex = ImageTexture.create_from_image(img)
		_charts_runtime.append(tex)
	_setup_hit_and_override_materials()
	_setup_environment_and_lights()
	_setup_camera_and_horizon()
	_update_projection_metrics(_viewport_size, 1.0)
	_setup_canyon_multimesh()
	_setup_atmosphere()
	_setup_entity_pools()
	_setup_gpu_3d_fireballs()
	set_sector(0, true)


func _ready() -> void:
	# The renderer is built before it is parented to the game viewport.
	if OS.is_debug_build():
		for flag in OS.get_cmdline_user_args():
			if flag == "--quality=full" or flag == "--quality=minimum" or flag == "--quality=debug" or flag == "--quality=fast":
				_debug_playtest = (flag == "--quality=debug" or flag == "--quality=fast")
				_fixed_detail = 0 if flag == "--quality=full" else FrameBudget.SCALE.size() - 1
				budget.tier = _fixed_detail
				_apply_quality()
				print("Development preview ", flag, " at ", FrameBudget.SCALE[_fixed_detail], "x on ", RenderingServer.get_video_adapter_name())


func _update_projection_metrics(vp: Vector2, zoom: float) -> void:
	if vp.x >= 200.0 and vp.y >= 200.0:
		_viewport_size = vp
	# Reproject every anchor through the same lens. The HUD, beams, boss
	# parts and physical obstacles must stay on their simulation coordinates.
	_zoom = zoom
	var half_slope := tan(deg_to_rad(CAM_FOV_DEG * 0.5)) / zoom
	camera.fov = rad_to_deg(2.0 * atan(half_slope))
	_world_per_px = 2.0 * CAM_Z * half_slope / _viewport_size.y


func screen_to_world(screen_pos: Vector2, z_depth: float = 0.0) -> Vector3:
	var depth_ratio := (CAM_Z - z_depth) / CAM_Z
	var wx := (screen_pos.x - _viewport_size.x * 0.5) * _world_per_px * depth_ratio
	var wy := (_viewport_size.y * 0.5 - screen_pos.y) * _world_per_px * depth_ratio
	return Vector3(wx, wy, z_depth)


func _setup_hit_and_override_materials() -> void:
	_mat_locked_hull = StandardMaterial3D.new()
	_mat_locked_hull.albedo_color = Color(0.18, 0.24, 0.36, 1.0)
	_mat_locked_hull.metallic = 0.85
	_mat_locked_hull.roughness = 0.34
	_mat_locked_hull.normal_enabled = true
	_mat_locked_hull.normal_texture = factory.tex_panel_normal
	_mat_locked_hull.rim_enabled = true
	_mat_locked_hull.rim = 0.65


func _setup_environment_and_lights() -> void:
	world_env = WorldEnvironment.new()
	_env = Environment.new()
	_sky_mat = ProceduralSkyMaterial.new()
	_sky_mat.sky_top_color = Color(0.05, 0.14, 0.32)
	_sky_mat.sky_horizon_color = Color(0.22, 0.58, 0.86)
	_sky_mat.ground_horizon_color = Color(0.14, 0.30, 0.52)
	_sky_mat.ground_bottom_color = Color(0.02, 0.04, 0.10)
	_sky_mat.sun_angle_max = 28.0
	_sky_mat.sun_curve = 0.12

	var sky := Sky.new()
	sky.sky_material = _sky_mat
	sky.radiance_size = Sky.RADIANCE_SIZE_64

	_env.background_mode = Environment.BG_COLOR
	_env.sky = sky
	_env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	_env.ambient_light_sky_contribution = 0.65
	_env.ambient_light_energy = 0.49
	_env.reflected_light_source = Environment.REFLECTION_SOURCE_SKY

	_env.tonemap_mode = Environment.TONE_MAPPER_ACES
	_env.tonemap_exposure = 0.96
	_env.tonemap_white = 5.0

	_env.glow_enabled = true
	_env.glow_normalized = false
	_env.glow_intensity = 0.64
	_env.glow_strength = 0.90
	_env.glow_bloom = 0.0
	_env.glow_blend_mode = Environment.GLOW_BLEND_MODE_ADDITIVE
	_env.glow_hdr_threshold = 1.30
	_env.glow_hdr_scale = 1.85
	world_env.environment = _env
	add_child(world_env)

	# Primary Raking 3/4 Key Directional Sun Light (calibrated PBR exposure — zero hull over-exposure!)
	_sun_light = DirectionalLight3D.new()
	_sun_light.light_color = Color(1.0, 0.96, 0.90)
	_sun_light.light_energy = 2.15
	_sun_light.sky_mode = DirectionalLight3D.SKY_MODE_LIGHT_ONLY
	_sun_light.shadow_enabled = true
	_sun_light.shadow_bias = 0.04
	_sun_light.shadow_normal_bias = 1.4
	_sun_light.shadow_opacity = 0.82
	_sun_light.directional_shadow_mode = DirectionalLight3D.SHADOW_ORTHOGONAL
	_sun_light.directional_shadow_max_distance = 58.0
	_sun_light.rotation_degrees = Vector3(-52.0, 54.0, 0.0)
	add_child(_sun_light)

	# Secondary Colored Rim / Back-Edge Directional Light
	_rim_light = DirectionalLight3D.new()
	_rim_light.light_color = Color(0.32, 0.84, 1.0)
	_rim_light.light_energy = 1.6
	_rim_light.sky_mode = DirectionalLight3D.SKY_MODE_LIGHT_ONLY
	_rim_light.shadow_enabled = false
	_rim_light.rotation_degrees = Vector3(27.0, 78.0, 0.0)
	add_child(_rim_light)

	# Dynamic 3D Point Lights (Player Reactor/Afterburner, Boss Core, 8 Explosion Flash Omnis)
	_player_omni = OmniLight3D.new()
	_player_omni.omni_range = 8.5
	_player_omni.omni_attenuation = 1.25
	_player_omni.light_energy = 1.8
	_player_omni.shadow_enabled = false
	add_child(_player_omni)

	_boss_omni = OmniLight3D.new()
	_boss_omni.omni_range = 14.0
	_boss_omni.omni_attenuation = 1.15
	_boss_omni.light_energy = 0.0
	_boss_omni.visible = false
	add_child(_boss_omni)

	_flash_ages.resize(POOL_OMNI_FLASHES)
	_flash_durs.resize(POOL_OMNI_FLASHES)
	_flash_energies.resize(POOL_OMNI_FLASHES)
	for i in range(POOL_OMNI_FLASHES):
		var ol := OmniLight3D.new()
		ol.omni_range = 11.0
		ol.omni_attenuation = 1.2
		ol.light_energy = 0.0
		ol.visible = false
		add_child(ol)
		_flash_omnis.append(ol)
		_flash_ages[i] = 1.0
		_flash_durs[i] = 0.25
		_flash_energies[i] = 0.0


func _setup_camera_and_horizon() -> void:
	camera = Camera3D.new()
	camera.projection = Camera3D.PROJECTION_PERSPECTIVE
	camera.keep_aspect = Camera3D.KEEP_HEIGHT
	camera.fov = CAM_FOV_DEG
	camera.near = 0.25
	camera.far = 220.0
	camera.position = Vector3(0.0, 0.0, CAM_Z)
	camera.current = true
	add_child(camera)

	var horizon := MeshInstance3D.new()
	var quad := QuadMesh.new()
	quad.size = Vector2(195.0, 100.0)
	horizon.mesh = quad
	horizon.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	horizon.position.z = HORIZON_Z - CAM_Z
	_horizon.shader = preload("res://shaders/flight.gdshader")
	var weather_noise := NoiseTexture2D.new()
	weather_noise.width = 256
	weather_noise.height = 256
	weather_noise.seamless = true
	var clouds := FastNoiseLite.new()
	clouds.frequency = 0.027
	clouds.fractal_octaves = 5
	weather_noise.noise = clouds
	_horizon.set_shader_parameter("turbulence", weather_noise)
	horizon.material_override = _horizon
	camera.add_child(horizon)


func _setup_atmosphere() -> void:
	var particles := MultiMesh.new()
	particles.transform_format = MultiMesh.TRANSFORM_3D
	particles.use_custom_data = true
	particles.mesh = QuadMesh.new()
	particles.instance_count = 320
	var rng := RandomNumberGenerator.new()
	rng.seed = 843
	for i in particles.instance_count:
		particles.set_instance_transform(i, Transform3D.IDENTITY)
		particles.set_instance_custom_data(i, Color(rng.randf(), rng.randf(), rng.randf(), rng.randf()))
	_motes.multimesh = particles
	_motes.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	_motes.custom_aabb = AABB(Vector3(-21, -15, -12), Vector3(42, 30, 11))
	_atmosphere.shader = preload("res://shaders/atmosphere.gdshader")
	_motes.material_override = _atmosphere
	add_child(_motes)


func _setup_canyon_multimesh() -> void:
	_canyon_root = Node3D.new()
	add_child(_canyon_root)

	_canyon_mm = MultiMesh.new()
	_canyon_mm.transform_format = MultiMesh.TRANSFORM_3D
	_canyon_mm.instance_count = CANYON_COUNT
	_canyon_mm.mesh = factory.get_mesh("canyon_0")

	_canyon_mmi = MultiMeshInstance3D.new()
	_canyon_mmi.multimesh = _canyon_mm
	_scenery.shader = preload("res://shaders/scenery.gdshader")
	_canyon_mmi.material_override = _scenery
	_canyon_mmi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	_canyon_root.add_child(_canyon_mmi)

	_canyon_y.resize(CANYON_COUNT)
	_canyon_x.resize(CANYON_COUNT)
	_canyon_z.resize(CANYON_COUNT)
	_canyon_scale.resize(CANYON_COUNT)
	_canyon_rot.resize(CANYON_COUNT)

	var rng := RandomNumberGenerator.new()
	rng.seed = 8300477
	for i in range(CANYON_COUNT):
		var side := -1.0 if i % 2 == 0 else 1.0
		var lane_i := i / 2
		var tier := (lane_i + i) % 2
		_canyon_y[i] = -24.0 + float(lane_i) * 9.6 + float(i % 2) * 5.2 + rng.randf_range(-2.4, 2.4)
		_canyon_x[i] = side * (10.8 + float(tier) * 4.2 + rng.randf_range(-1.1, 1.1))
		_canyon_z[i] = -9.5 - float(tier) * 6.5 + rng.randf_range(-1.4, 1.4)
		_canyon_scale[i] = rng.randf_range(0.94, 1.48) * (1.0 + float(tier) * 0.28)
		_canyon_rot[i] = rng.randf() * TAU


func _setup_entity_pools() -> void:
	_player_mi = _make_mi(factory.get_mesh("player_0"), true)
	_exhaust.shader = preload("res://shaders/exhaust.gdshader")
	var plume_quad := QuadMesh.new()
	for i in 4:
		var jet := MeshInstance3D.new()
		jet.mesh = plume_quad
		jet.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		jet.material_override = _exhaust
		_player_mi.add_child(jet)
		_plumes.append(jet)
	_holo_mi = _make_mi(factory.get_mesh("player_0"), false)
	_holo_mi.material_override = factory.mat_holo
	_holo_mi.visible = false
	for i in 2:
		var echo := _make_mi(factory.get_mesh("player_0"), false)
		echo.material_override = factory.mat_holo
		echo.visible = false
		_echoes.append(echo)
	_transport = _make_mi(factory.get_mesh("player_2"), false)
	_transport.visible = false
	_transport.set_instance_shader_parameter("livery", Vector4(0.12, 0.98, 1.0, 0.88))

	for _i in range(POOL_DRONES):
		var dmi := _make_mi(factory.get_mesh("drone"), true)
		dmi.visible = false
		_drone_pool.append(dmi)

	for _i in range(POOL_GLAIVES):
		var gmi := _make_mi(factory.get_mesh("glaive_blade"), false)
		gmi.visible = false
		_glaive_pool.append(gmi)

	for _i in range(POOL_GANTRIES):
		var br := _make_mi(factory.get_mesh("prop_gantry"), true)
		br.visible = false
		_gantry_pool.append(br)

	for _i in range(POOL_PICKUPS):
		var pmi := _make_mi(factory.get_mesh("pickup_crystal"), false)
		pmi.visible = false
		_pickup_pool.append(pmi)

	# All hostile exhausts share one additive draw. The instance count is
	# the number of visible engines, independent of enemy array order.
	_contrails.transform_format = MultiMesh.TRANSFORM_3D
	_contrails.mesh = plume_quad
	_contrails.instance_count = POOL_ENEMIES * 2
	_contrails.visible_instance_count = 0
	var flames := MultiMeshInstance3D.new()
	flames.multimesh = _contrails
	flames.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	var amber := ShaderMaterial.new()
	amber.shader = _exhaust.shader
	amber.set_shader_parameter("fuel", Color("ff6428"))
	flames.material_override = amber
	add_child(flames)

	_enemy_key_cache.resize(POOL_ENEMIES)
	for i in range(POOL_ENEMIES):
		var emi := _make_mi(factory.get_mesh("enemy_0"), true)
		emi.visible = false
		_enemy_pool.append(emi)
		_enemy_key_cache[i] = "enemy_0"

	_boss_mi = _make_mi(factory.get_mesh("boss_0"), true)
	_boss_mi.visible = false
	_boss_wing_l = _make_mi(factory.get_mesh("wing_0"), true)
	_boss_wing_l.visible = false
	_boss_wing_r = _make_mi(factory.get_mesh("wing_0"), true)
	_boss_wing_r.visible = false
	_boss_ring_inner = _make_mi(factory.get_mesh("boss_ring"), false)
	_boss_ring_inner.visible = false
	_boss_ring_outer = _make_mi(factory.get_mesh("boss_ring"), false)
	_boss_ring_outer.visible = false

	_carrier_deck_mi = _make_mi(factory.get_mesh("carrier_deck"), true)
	_carrier_deck_mi.visible = false
	_hangar_target_mi = _make_mi(factory.get_mesh("enemy_6"), true)
	_hangar_target_mi.visible = false


func _make_mi(m: ArrayMesh, casts_shadow: bool) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	mi.mesh = m
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON if casts_shadow else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(mi)
	return mi


func _setup_gpu_3d_fireballs() -> void:
	var qm := QuadMesh.new()
	qm.size = Vector2(0.85, 0.85)

	for _i in range(POOL_GPU_FIREBALLS):
		var bmat := StandardMaterial3D.new()
		bmat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		bmat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
		bmat.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
		bmat.billboard_mode = BaseMaterial3D.BILLBOARD_PARTICLES
		bmat.billboard_keep_scale = true
		bmat.vertex_color_use_as_albedo = true
		bmat.albedo_texture = factory.tex_flare_soft
		bmat.albedo_color = Color(2.2, 1.4, 0.6, 0.92)
		bmat.depth_draw_mode = BaseMaterial3D.DEPTH_DRAW_DISABLED
		_gpu_fb_mats.append(bmat)

		var gp := GPUParticles3D.new()
		gp.amount = 96
		gp.lifetime = 0.85
		gp.one_shot = true
		gp.explosiveness = 0.95
		gp.emitting = false
		gp.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		gp.draw_pass_1 = qm
		gp.material_override = bmat

		var pmat := ParticleProcessMaterial.new()
		pmat.emission_shape = ParticleProcessMaterial.EMISSION_SHAPE_SPHERE
		pmat.emission_sphere_radius = 0.35
		pmat.spread = 180.0
		pmat.initial_velocity_min = 2.4
		pmat.initial_velocity_max = 9.8
		pmat.gravity = Vector3(0.0, -1.2, 0.0)
		pmat.damping_min = 6.0
		pmat.damping_max = 12.0
		pmat.scale_min = 0.35
		pmat.scale_max = 1.65
		pmat.turbulence_enabled = true
		pmat.turbulence_noise_strength = 3.2
		pmat.turbulence_noise_scale = 2.4
		gp.process_material = pmat

		add_child(gp)
		_gpu_fireballs.append(gp)


# ==============================================================================
# Public Sector, Shockwave, Warp & Explosion Light API (Drop-in for SectorBackground)
# ==============================================================================

func set_sector(sector_idx: int, instant: bool = false) -> void:
	var wrapped := posmod(sector_idx, GameData.SECTOR_COUNT)
	if instant:
		current_sector = wrapped
		target_sector = wrapped
		is_transitioning = false
		transition_t = 0.0
		_apply_sector_pbr_lighting(wrapped, 1.0)
		_sync_canyon_mesh(wrapped)
		return

	if wrapped == target_sector and is_transitioning:
		return
	if wrapped == current_sector and not is_transitioning:
		return
	if is_transitioning and transition_t > 0.5:
		current_sector = target_sector
	target_sector = wrapped
	transition_t = 0.0
	is_transitioning = true
	_sync_canyon_mesh(wrapped)
	trigger_warp(0.65)


func _sync_canyon_mesh(sec_idx: int) -> void:
	if _canyon_mesh_sector == sec_idx or _canyon_mm == null:
		return
	_canyon_mesh_sector = sec_idx
	_scenery.set_shader_parameter("sector", sec_idx)
	_scenery.set_shader_parameter("mist", GameData.SECTORS[sec_idx]["accent"])
	var cm := factory.get_mesh("canyon_%d" % sec_idx)
	if cm != null:
		_canyon_mm.mesh = cm


func _apply_sector_pbr_lighting(sec_idx: int, blend: float) -> void:
	var s_info: Dictionary = GameData.SECTORS[sec_idx]
	var acc: Color = s_info["accent"]
	var sec: Color = s_info["secondary"]

	var desired_top := Color(0.03, 0.06, 0.14).lerp(acc.darkened(0.62), 0.48)
	var desired_hor := acc.lerp(sec, 0.35).lightened(0.12)
	var desired_gnd := sec.darkened(0.65)
	var desired_sun := Color(1.0, 0.96, 0.90).lerp(sec.lightened(0.45), 0.32)

	if blend >= 0.999:
		_sky_mat.sky_top_color = desired_top
		_sky_mat.sky_horizon_color = desired_hor
		_sky_mat.ground_horizon_color = desired_gnd
		_sun_light.light_color = desired_sun
		_rim_light.light_color = acc.lightened(0.20)
	else:
		_sky_mat.sky_top_color = _sky_mat.sky_top_color.lerp(desired_top, blend)
		_sky_mat.sky_horizon_color = _sky_mat.sky_horizon_color.lerp(desired_hor, blend)
		_sky_mat.ground_horizon_color = _sky_mat.ground_horizon_color.lerp(desired_gnd, blend)
		_sun_light.light_color = _sun_light.light_color.lerp(desired_sun, blend)
		_rim_light.light_color = _rim_light.light_color.lerp(acc.lightened(0.20), blend)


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


func spawn_3d_explosion_light(screen_pos: Vector2, radius_px: float, col: Color, is_major: bool) -> void:
	var wpos := screen_to_world(screen_pos, 1.2)
	var idx := _flash_cursor
	_flash_cursor = (_flash_cursor + 1) % (2 if budget.tier >= 2 else POOL_OMNI_FLASHES)
	var ol := _flash_omnis[idx]
	ol.position = wpos
	ol.light_color = col.lightened(0.22)
	ol.omni_range = clampf(radius_px * _world_per_px * 2.6, 5.5, 20.0)
	var peak_e := 5.8 if is_major else 3.0
	ol.light_energy = peak_e
	ol.visible = true
	_flash_ages[idx] = 0.0
	_flash_durs[idx] = 0.42 if is_major else 0.22
	_flash_energies[idx] = peak_e

	if is_major and budget.tier < 2 and not _gpu_fireballs.is_empty():
		var fb := _gpu_fireballs[_gpu_fb_cursor]
		var fb_mat := _gpu_fb_mats[_gpu_fb_cursor]
		_gpu_fb_cursor = (_gpu_fb_cursor + 1) % _gpu_fireballs.size()
		fb.position = screen_to_world(screen_pos, 0.4)
		fb_mat.albedo_color = Color(col.r * 2.2 + 0.35, col.g * 2.1 + 0.25, col.b * 2.2 + 0.2, 0.92)
		fb.restart()
		fb.emitting = true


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


func _update_horizon(mode: int) -> void:
	var a := current_sector if mode == MODE_COMBAT else (ORBIT if mode == MODE_TITLE else FLIGHT_DECK)
	var b := target_sector if mode == MODE_COMBAT else a
	if a != _chart_a or b != _chart_b:
		_chart_a = a
		_chart_b = b
		var chart_list := _charts_runtime if not _charts_runtime.is_empty() else CHARTS
		_horizon.set_shader_parameter("chart_a", chart_list[a])
		_horizon.set_shader_parameter("chart_b", chart_list[b])
		_horizon.set_shader_parameter("speed", Vector2(DRIFT[a], DRIFT[b]))
		_horizon.set_shader_parameter("mode", mode)
		_horizon.set_shader_parameter("region_id", Vector2i(a, b))
	var acc := get_accent_color()
	_motes.visible = mode == MODE_COMBAT
	if _motes.visible:
		var streaks := 10.0 if b == 1 or b == 8 else (0.1 if b == 2 or b == 6 else 1.8)
		_atmosphere.set_shader_parameter("distance_flown", scroll_dist)
		_atmosphere.set_shader_parameter("stretch", streaks + 17.0 * warp_burst + 5.0 * overdrive_level)
		_atmosphere.set_shader_parameter("wind", cam_roll * 12.0 - wind_drift_x * 0.006)
		_atmosphere.set_shader_parameter("tint", acc)
		_atmosphere.set_shader_parameter("pulse", high_energy)
	_horizon.set_shader_parameter("light_color", Vector3(acc.r, acc.g, acc.b))
	_horizon.set_shader_parameter("transition", smoothstep(0.0, 1.0, transition_t))
	_horizon.set_shader_parameter("resolution", _viewport_size)
	_horizon.set_shader_parameter("scroll", scroll_dist)
	_horizon.set_shader_parameter("time", shader_time)
	_horizon.set_shader_parameter("beat", beat_pulse + 0.45 * bass_energy)
	_horizon.set_shader_parameter("afterglow", Vector3(ship_color.r, ship_color.g, ship_color.b) * ship_energy)
	_horizon.set_shader_parameter("core", Vector3(boss_color.r, boss_color.g, boss_color.b) * boss_energy)
	_horizon.set_shader_parameter("boss", boss_uv)
	_horizon.set_shader_parameter("charge", overdrive_level)
	_horizon.set_shader_parameter("chrono", _chrono_blend)
	_horizon.set_shader_parameter("warp", warp_burst)
	_horizon.set_shader_parameter("shock", shock_timer)
	_horizon.set_shader_parameter("shock_origin", shock_uv)
	_horizon.set_shader_parameter("ship", ship_uv)
	_horizon.set_shader_parameter("tilt", gyro_tilt)
	_horizon.set_shader_parameter("bank", cam_roll)
	_horizon.set_shader_parameter("altitude", altitude_scale / _zoom)
	_horizon.set_shader_parameter("weather", Vector3(event_tint.r, event_tint.g, event_tint.b))


# ==============================================================================
# Per-Frame Zero-GC 3D World, Canyon Megastructure & PBR Fleet Synchronization
# ==============================================================================

func _apply_quality() -> void:
	var vp := get_viewport()
	# Keep the sample count fixed during normal gameplay; disable 3D MSAA & HDR 2D in local --quality=debug playtests.
	vp.scaling_3d_scale = FrameBudget.SCALE[budget.tier]
	if _debug_playtest:
		vp.msaa_3d = Viewport.MSAA_DISABLED
		vp.use_hdr_2d = false
	_sun_light.shadow_enabled = budget.tier < 2
	_env.glow_enabled = budget.tier < 3
	_canyon_mm.visible_instance_count = 6 if budget.tier == 3 else CANYON_COUNT
	_motes.multimesh.visible_instance_count = 88 if budget.tier == 3 else (192 if budget.tier == 2 else 320)


func sync_frame(
	delta: float,
	viewport_size: Vector2,
	mode: int,
	arena: CombatArena,
	profile: PlayerProfile,
	ui_time: float,
	ui_offset_x: float,
	shake_offset: Vector2
) -> void:
	_trail = customization_cursor - 10 if customization_cursor >= 10 else profile.trail
	var finish := customization_cursor - 5 if customization_cursor >= 5 and customization_cursor < 10 else profile.paint
	if _paint != finish:
		_paint = finish
		var paint: Color = FlightCatalog.PAINTS[_paint].srgb_to_linear()
		_player_mi.set_instance_shader_parameter("livery", Vector4(paint.r, paint.g, paint.b, 0.85 if _paint else 0.0))
	if _fixed_detail < 0 and budget.sample(delta):
		_apply_quality()
	var zoom := CombatArena.FLIGHT_ZOOM if mode == MODE_COMBAT else 1.0
	if viewport_size != _viewport_size or zoom != _zoom:
		_update_projection_metrics(viewport_size, zoom)

	# 1. Advance Background Horizon Uniforms & Cross-Fade
	cam_roll = lerpf(cam_roll, target_cam_roll, clampf(delta * 2.2, 0.0, 1.0))
	altitude_scale = lerpf(altitude_scale, target_altitude, clampf(delta * 1.8, 0.0, 1.0))
	stage_speed_mult = lerpf(stage_speed_mult, target_stage_speed, clampf(delta * 2.0, 0.0, 1.0))
	wind_drift_x = lerpf(wind_drift_x, target_wind_x, clampf(delta * 2.4, 0.0, 1.0))
	event_tint = event_tint.lerp(target_event_tint, clampf(delta * 2.2, 0.0, 1.0))

	var speed_mult := (1.0 + intensity * 0.45 + overdrive_level * 0.75 + warp_burst * 1.6) * stage_speed_mult
	var slowing := mode == MODE_COMBAT and arena.chrono_timer > 0.0
	_chrono_blend = move_toward(_chrono_blend, 1.0 if slowing else 0.0, delta * 5.0)
	var scenery_dt := delta * lerpf(1.0, CombatArena.CHRONO_SCALE, _chrono_blend)
	shader_time += scenery_dt * (1.0 + intensity * 0.25)
	scroll_dist += scenery_dt * scroll_speed * speed_mult

	beat_pulse = move_toward(beat_pulse, 0.0, delta * 3.2)
	shock_timer = move_toward(shock_timer, 0.0, delta * 1.4)
	warp_burst = move_toward(warp_burst, 0.0, delta * 1.6)

	if is_transitioning:
		transition_t += delta * 0.70
		if transition_t >= 1.0:
			current_sector = target_sector
			transition_t = 0.0
			is_transitioning = false
			_apply_sector_pbr_lighting(current_sector, 1.0)
		else:
			_apply_sector_pbr_lighting(target_sector, clampf(delta * 2.5, 0.0, 1.0))
	_update_horizon(mode)

	# 2. Subtle Gyro-Reactive Directional Specular Glint & Decay Transient Explosion Lights
	_sun_light.light_energy = 2.15 + 0.24 * sin(scroll_dist * 4.5)
	_sun_light.rotation_degrees = Vector3(
		-34.0 + gyro_tilt.y * 12.0,
		-38.0 + gyro_tilt.x * 16.0 - cam_roll * 24.0,
		0.0
	)
	for f_i in range(POOL_OMNI_FLASHES):
		if _flash_omnis[f_i].visible:
			var age_f := _flash_ages[f_i] + delta
			_flash_ages[f_i] = age_f
			if age_f >= _flash_durs[f_i]:
				_flash_omnis[f_i].visible = false
				_flash_omnis[f_i].light_energy = 0.0
			else:
				var kf := 1.0 - (age_f / _flash_durs[f_i])
				_flash_omnis[f_i].light_energy = _flash_energies[f_i] * kf * kf

	# 3. Scroll 3D Canyon Megastructures in Hardware MultiMesh
	_update_canyon_megastructures(scenery_dt, speed_mult, mode)

	# 4. Sync Active 3D Entities for Current Mode
	if mode == MODE_TITLE:
		_sync_title_hero_showcase(profile, ui_time, ui_offset_x)
	elif mode == MODE_HANGAR:
		_sync_hangar_hero_showcase(profile, ui_time, ui_offset_x)
	else:
		_sync_combat_fleet(arena, shake_offset)


func _update_canyon_megastructures(delta: float, speed_mult: float, mode: int) -> void:
	if _canyon_mm == null:
		return
	if mode != MODE_COMBAT:
		_canyon_mmi.visible = false
		return
	_canyon_root.rotation.z = -cam_roll * 0.75
	_canyon_root.position.x = -gyro_tilt.x * 0.45

	_canyon_mmi.visible = get_active_sector() != 0
	if not _canyon_mmi.visible:
		return
	_scenery.set_shader_parameter("clock", shader_time)
	var canyon_spd := 5.8 * speed_mult
	var sec_idx := get_active_sector()
	var spin_rate := 0.55 if (sec_idx == 3 or sec_idx == 4) else 0.0
	if sec_idx == 6 or sec_idx == 8 or sec_idx == 9:
		spin_rate = .23
	if sec_idx == 2:
		canyon_spd *= .52

	for i in range(CANYON_COUNT):
		var cy := _canyon_y[i] - canyon_spd * delta * (1.0 if _canyon_z[i] > -12.0 else 0.65)
		if cy < -28.0:
			cy += 57.6
		_canyon_y[i] = cy
		var rot_v := _canyon_rot[i] + spin_rate * delta
		_canyon_rot[i] = rot_v

		var sc := _canyon_scale[i] * smoothstep(0.0, 6.0, 28.0 - absf(cy))
		sc = maxf(sc, 0.01)
		if sec_idx == 2 or sec_idx == 6:
			sc *= .82 + .16 * sin(shader_time * 2.15 + rot_v)
		if sec_idx == 5:
			sc *= 1.0 + .22 * sin(shader_time * 3.2 + rot_v)
		var b := Basis.IDENTITY
		if sec_idx == 6 or sec_idx == 8 or sec_idx == 9:
			b = Basis(Vector3.BACK, rot_v) * Basis(Vector3.UP, rot_v * .5)
		elif sec_idx == 3 or sec_idx == 4:
			b = Basis(Vector3(0.45, 0.75, 0.48).normalized(), rot_v)
		else:
			var inward := -1.0 if _canyon_x[i] > 0.0 else 1.0
			b = Basis(Vector3.UP, inward * 0.36 + sin(rot_v) * 0.22) * Basis(Vector3.BACK, cos(rot_v) * 0.18)
		b = b.scaled(Vector3.ONE * sc)
		_canyon_mm.set_instance_transform(i, Transform3D(b, Vector3(_canyon_x[i], cy, _canyon_z[i])))


func _hide_all_combat_pools() -> void:
	_contrails.visible_instance_count = 0
	_transport.visible = false
	for echo in _echoes:
		echo.visible = false
	_holo_mi.visible = false
	_boss_mi.visible = false
	_boss_wing_l.visible = false
	_boss_wing_r.visible = false
	_boss_ring_inner.visible = false
	_boss_ring_outer.visible = false
	_boss_omni.visible = false
	for mi in _enemy_pool:
		mi.visible = false
	for mi in _gantry_pool:
		mi.visible = false
	for mi in _pickup_pool:
		mi.visible = false
	for mi in _glaive_pool:
		mi.visible = false


func _ensure_player_mesh(ship_idx: int) -> void:
	if _player_ship_cached != ship_idx:
		_player_ship_cached = ship_idx
		var pm := factory.get_mesh("player_%d" % ship_idx)
		_player_mi.mesh = pm
		_holo_mi.mesh = pm
		for echo in _echoes:
			echo.mesh = pm


func _update_exhaust(ship: int, power: float) -> void:
	var span := 0.29 if ship == 0 else (0.22 if ship == 1 else 0.46)
	var aft := 0.96 if ship == 0 else (1.00 if ship == 1 else 0.91)
	_exhaust.set_shader_parameter("fuel", FlightCatalog.PAINTS[_trail] if _trail else GameData.SHIPS[ship]["color_primary"])
	_exhaust.set_shader_parameter("thrust", power)
	for i in _plumes.size():
		var jet := _plumes[i]
		jet.visible = (i < 2 or ship == 2) and power > 0.0
		if jet.visible:
			var side := -1.0 if i % 2 == 0 else 1.0
			var length := power * (1.48 + 0.09 * sin(shader_time * 24.0 + float(i)))
			jet.scale = Vector3(0.62, length, 1.0)
			jet.position = Vector3(side * (span if i < 2 else 0.18), -(aft if i < 2 else 0.97) - length * 0.5, 0.0)


func _sync_title_hero_showcase(profile: PlayerProfile, ui_time: float, ui_offset_x: float) -> void:
	_hide_all_combat_pools()
	_carrier_deck_mi.visible = false
	_hangar_target_mi.visible = false

	var s_idx := profile.selected_ship
	_ensure_player_mesh(s_idx)
	_player_mi.visible = true
	_player_mi.material_override = null

	_player_mi.set_instance_shader_parameter("impact", 0.0)
	_update_exhaust(s_idx, 1.15)
	var bank := sin(ui_time * 0.78) * 0.20 + gyro_tilt.x * 0.24
	var ship_2d := Vector2(ui_offset_x + 380.0 + sin(ui_time * 0.74) * 13.0, 420.0 + cos(ui_time * 1.21) * 9.0)
	var hero_pos := screen_to_world(ship_2d, 5.5)
	var hero_scale := (169.0 if s_idx == 0 else 165.0) * _world_per_px
	var hero_basis := (
		Basis(Vector3.BACK, -1.03 + 0.04 * sin(ui_time * 0.63))
		* Basis(Vector3.RIGHT, 0.24 + sin(ui_time * 0.65) * 0.07)
		* Basis(Vector3.UP, 0.48 + bank)
	).scaled(Vector3.ONE * hero_scale)
	_player_mi.transform = Transform3D(hero_basis, hero_pos)

	var s_col: Color = GameData.SHIPS[s_idx]["color_primary"]
	_player_omni.visible = true
	_player_omni.light_color = s_col.lightened(0.15)
	_player_omni.light_energy = 0.65
	_player_omni.position = hero_pos + Vector3(cos(ui_time * 1.7) * 1.8, -0.9, 1.4)

	var drone_lv := profile.get_upgrade_level(GameData.UpgradeId.DRONES)
	var n_drones := 0 if drone_lv <= 1 else (1 if drone_lv <= 3 else 2)
	for d_i in range(POOL_DRONES):
		var dmi := _drone_pool[d_i]
		if d_i < n_drones:
			dmi.visible = true
			var side := -1.0 if d_i == 0 else 1.0
			var dp_2d := ship_2d + Vector2(side * 242.0, side * 68.0 + sin(ui_time * 2.4 + side) * 7.0)
			var dw := screen_to_world(dp_2d, 4.8)
			var db := (
				Basis(Vector3.BACK, -1.03) * Basis(Vector3.RIGHT, 0.24)
				* Basis(Vector3.UP, -bank * 0.72 + sin(ui_time * 3.0 + side) * 0.15)
			).scaled(Vector3.ONE * (28.0 * _world_per_px))
			dmi.transform = Transform3D(db, dw)
		else:
			dmi.visible = false


func _sync_hangar_hero_showcase(profile: PlayerProfile, ui_time: float, ui_offset_x: float) -> void:
	_hide_all_combat_pools()

	var s_idx := profile.selected_ship
	var unlocked := profile.is_ship_unlocked(s_idx)
	_ensure_player_mesh(s_idx)
	_player_mi.visible = true
	_player_mi.material_override = null if unlocked else _mat_locked_hull

	# 1. 3D PBR Carrier Catapult Flight Deck tilted into 3D perspective inside Hangar Observation Bay!
	_carrier_deck_mi.visible = true
	var deck_center_2d := Vector2(ui_offset_x + 270.0, 326.0)
	var deck_pos := screen_to_world(deck_center_2d, -1.8)
	var deck_basis := Basis(Vector3.RIGHT, -0.36).scaled(Vector3(0.84, 0.78, 0.80))
	_carrier_deck_mi.transform = Transform3D(deck_basis, deck_pos)

	# 2. Close-Up 3/4 Hero 3D Striker Ship hovering over Catapult Track!
	_player_mi.set_instance_shader_parameter("impact", 0.0)
	var preview := customization_cursor >= 0
	_update_exhaust(s_idx, 1.1 if preview else (0.48 if unlocked else 0.0))
	var bank_h := cos(ui_time * 1.8) * 0.44
	var ship_2d := Vector2(ui_offset_x + 270.0 + sin(ui_time * 1.8) * 14.0, 311.0 if preview else 364.0)
	var ship_pos := screen_to_world(ship_2d, 3.8)
	var ship_scale := (91.0 if preview else 69.0) * _world_per_px
	var ship_b := (
		Basis(Vector3.BACK, (-0.72 if preview else 0.0) - bank_h * 0.14)
		* Basis(Vector3.RIGHT, -0.44)
		* Basis(Vector3.UP, -bank_h * 0.58)
	).scaled(Vector3.ONE * ship_scale)
	_player_mi.transform = Transform3D(ship_b, ship_pos)

	# 3. 3D Rotating Crystalline Target Drone at Far End of Weapons Calibration Range!
	_hangar_target_mi.visible = not preview
	var tgt_2d := Vector2(ui_offset_x + 270.0 + sin(ui_time * 1.8) * 10.0, 206.0)
	var tgt_pos := screen_to_world(tgt_2d, 2.0)
	var tgt_b := (
		Basis(Vector3.RIGHT, -0.35)
		* Basis(Vector3.UP, ui_time * 1.2)
		* Basis(Vector3.BACK, ui_time * 0.9)
	).scaled(Vector3.ONE * (36.0 * _world_per_px))
	_hangar_target_mi.transform = Transform3D(tgt_b, tgt_pos)

	var s_col: Color = GameData.SHIPS[s_idx]["color_primary"]
	_player_omni.visible = true
	_player_omni.light_color = s_col.lightened(0.15)
	_player_omni.light_energy = 0.68
	_player_omni.position = ship_pos + Vector3(cos(ui_time * 2.0) * 1.5, -0.8, 1.4)

	var dlv := profile.get_upgrade_level(GameData.UpgradeId.DRONES)
	var nd := (0 if dlv <= 1 else (1 if dlv <= 3 else 2)) if unlocked else 0
	for d_i in range(POOL_DRONES):
		var dmi := _drone_pool[d_i]
		if d_i < nd:
			dmi.visible = true
			var side := -1.0 if d_i == 0 else 1.0
			var dp_2d := ship_2d + Vector2(side * 82.0, 10.0 + sin(ui_time * 3.6 + side) * 5.0)
			var dw := screen_to_world(dp_2d, 3.2)
			var db := (Basis(Vector3.RIGHT, -0.40) * Basis(Vector3.UP, -bank_h * 0.5)).scaled(Vector3.ONE * (24.0 * _world_per_px))
			dmi.transform = Transform3D(db, dw)
		else:
			dmi.visible = false


func _sync_combat_fleet(arena: CombatArena, shake_offset: Vector2) -> void:
	_carrier_deck_mi.visible = false
	_hangar_target_mi.visible = false

	if arena == null or not arena.is_active:
		_player_mi.visible = false
		_player_omni.visible = false
		for dmi in _drone_pool:
			dmi.visible = false
		_hide_all_combat_pools()
		return

	var t := arena._anim_time

	# 1. Player 3D Striker Ship (Always visible with Real 3D Aileron Roll & 360° Phase-Dash Barrel-Roll!)
	_ensure_player_mesh(arena.ship_type)
	_player_mi.visible = true
	_player_mi.material_override = null
	_player_mi.set_instance_shader_parameter("impact", arena.shield_hit_flash)
	_update_exhaust(arena.ship_type, 1.65 if arena.dash_timer > 0.0 or arena.overdrive_timer > 0.0 else 1.0)

	var p_screen := arena.player_pos + shake_offset
	var p_world := screen_to_world(p_screen, 0.25)
	var p_scale := 46.0 * _world_per_px * _zoom

	var roll_y := -arena.bank_tilt * 0.68
	if arena.dash_timer > 0.0:
		var dash_prog := clampf(1.0 - (arena.dash_timer / 0.24), 0.0, 1.0)
		var roll_sign := -1.0 if arena.dash_dir.x >= 0.0 else 1.0
		roll_y += roll_sign * dash_prog * TAU
	var pitch_x := -0.16 + clampf(arena.player_vel.y / 950.0, -0.14, 0.14)
	var yaw_z := -arena.bank_tilt * 0.12

	var p_basis := (
		Basis(Vector3.BACK, yaw_z)
		* Basis(Vector3.RIGHT, pitch_x)
		* Basis(Vector3.UP, roll_y)
	).scaled(Vector3.ONE * p_scale)
	_player_mi.transform = Transform3D(p_basis, p_world)
	for i in _echoes.size():
		_echoes[i].visible = arena.systems.echo_time > 0
		if _echoes[i].visible:
			var ep := arena.systems.echo_pos(-1 if i == 0 else 1) + shake_offset
			_echoes[i].transform = Transform3D(p_basis.scaled(Vector3.ONE * 0.8), screen_to_world(ep, 0.2))
	_transport.visible = arena.systems.mission == FlightCatalog.Event.RESCUE
	if _transport.visible:
		var escort_at := screen_to_world(arena.systems.escort + shake_offset, 0.12)
		_transport.transform = Transform3D(Basis(Vector3.RIGHT, -0.25).scaled(Vector3.ONE * p_scale * 1.1), escort_at)

	var w_col: Color = GameData.WEAPONS[arena.weapon_type]["color"]
	_player_omni.visible = true
	_player_omni.position = p_world + Vector3(0.0, -0.55, 1.1)
	_player_omni.light_color = w_col
	_player_omni.light_energy = 0.58 + (0.65 if arena.overdrive_timer > 0.0 else 0.0)

	# 2. 3D Holo-Decoy Mirage Wingman
	if arena.holo_decoy_timer > 0.0:
		_holo_mi.visible = true
		var hw := screen_to_world(arena.holo_decoy_pos + shake_offset, 0.20)
		var hb := (
			Basis(Vector3.BACK, arena.bank_tilt * 0.12)
			* Basis(Vector3.RIGHT, -0.16)
			* Basis(Vector3.UP, arena.bank_tilt * 0.62)
		).scaled(Vector3.ONE * (p_scale * 0.96))
		_holo_mi.transform = Transform3D(hb, hw)
	else:
		_holo_mi.visible = false

	# 3. Autonomous 3D Wingman Drones
	var total_drones := arena.drone_count
	for d_i in range(POOL_DRONES):
		var dmi := _drone_pool[d_i]
		if d_i < total_drones:
			dmi.visible = true
			var dp := arena._get_drone_world_pos(d_i, total_drones) + shake_offset
			var dw := screen_to_world(dp, 0.22)
			var db := (
				Basis(Vector3.RIGHT, -0.16)
				* Basis(Vector3.UP, -arena.bank_tilt * 0.75 + sin(t * 4.0 + float(d_i)) * 0.18)
			).scaled(Vector3.ONE * (19.0 * _world_per_px))
			dmi.transform = Transform3D(db, dw)
		else:
			dmi.visible = false

	# 4. 3D Spinning Orbital Plasma Glaives
	var show_glaives := arena.glaive_timer > 0.0
	for g_i in range(POOL_GLAIVES):
		var gmi := _glaive_pool[g_i]
		if show_glaives:
			gmi.visible = true
			var gp := arena._get_glaive_pos(g_i) + shake_offset
			var gw := screen_to_world(gp, 0.30)
			var gb := (
				Basis(Vector3.RIGHT, -0.22)
				* Basis(Vector3.BACK, -t * 16.0 - float(g_i) * 2.094)
			).scaled(Vector3.ONE * (19.5 * _world_per_px))
			gmi.transform = Transform3D(gb, gw)
		else:
			gmi.visible = false

	# 5. Physical 3D Scrolling Stage Gantry Bridges (below flying fighters at z = -0.92!)
	var g_count := mini(arena._stage_gantries.size(), POOL_GANTRIES)
	for g_i in range(POOL_GANTRIES):
		var bmi := _gantry_pool[g_i]
		if g_i < g_count:
			bmi.visible = true
			var g: Dictionary = arena._stage_gantries[g_i]
			var gx := float(g["x"])
			var gy := float(g["y"])
			var gw_px := float(g["w"])
			var from_left := bool(g["from_left"])
			var bw := screen_to_world(Vector2(gx + gw_px * 0.5, gy) + shake_offset, -0.92)
			var sx := (gw_px * 0.5) * _world_per_px * ((CAM_Z + 0.92) / CAM_Z)
			var sy := 78.0 * _world_per_px
			var sz := 44.0 * _world_per_px
			var bb := Basis.IDENTITY if from_left else Basis(Vector3.BACK, PI)
			bmi.transform = Transform3D(bb.scaled(Vector3(sx, sy, sz)), bw)
		else:
			bmi.visible = false

	# 6. 3D Rotating Octahedral Power-Up Crystal Cores
	var pu_count := mini(arena.pickups.size(), POOL_PICKUPS)
	for p_i in range(POOL_PICKUPS):
		var pmi := _pickup_pool[p_i]
		if p_i < pu_count:
			pmi.visible = true
			var pu: Dictionary = arena.pickups[p_i]
			var pp: Vector2 = (pu["pos"] as Vector2) + shake_offset
			var page := float(pu["age"])
			var pw := screen_to_world(pp, 0.15)
			var pb := (
				Basis(Vector3.UP, page * 3.2)
				* Basis(Vector3.RIGHT, 0.45 + sin(page * 2.4) * 0.25)
			).scaled(Vector3.ONE * (17.5 * _world_per_px))
			pmi.transform = Transform3D(pb, pw)
		else:
			pmi.visible = false

	# 7. All Active 3D Enemy Combat Spacecraft, 3-Axis Crystal Asteroids & 3D Turrets/Rotors/Vaults
	var e_count := mini(arena.enemies.size(), POOL_ENEMIES)
	var engines := 0
	for e_i in range(POOL_ENEMIES):
		var emi := _enemy_pool[e_i]
		if e_i >= e_count:
			emi.visible = false
			continue

		var e: Dictionary = arena.enemies[e_i]
		var arch := int(e["arch"])
		var mkey := factory.enemy_keys[14 if e.get("objective", -1) == FlightCatalog.Event.ACE else arch]
		if arch == 0:
			var slot := posmod(int(e["slot"]), 5)
			if slot == 2:
				mkey = "viper_lead"
			elif slot == 0 or slot == 4:
				mkey = "viper_flank"
		if _enemy_key_cache[e_i] != mkey:
			var em := factory.get_mesh(mkey)
			if em != null:
				emi.mesh = em
				_enemy_key_cache[e_i] = mkey

		emi.visible = true
		var flash := float(e["flash"])
		emi.set_instance_shader_parameter("impact", flash)

		var ep: Vector2 = (e["pos"] as Vector2) + shake_offset
		var erot := float(e["rot"])
		var eage := float(e["age"])
		var eslot := float(e["slot"])
		var erad := float(e["radius"])

		var ez := 0.12
		var escale_px := erad * 1.58
		var eb := Basis.IDENTITY

		if arch == 7 or arch == 8:
			# Full 3-axis 3D tumbling crystal-studded asteroid!
			var spin_ax := Vector3(0.58, 0.66, 0.47).normalized()
			eb = Basis(spin_ax, erot * 1.35) * Basis(Vector3.UP, eage * 1.15 + eslot)
			escale_px = erad * 1.26
		elif arch == 20:
			# Surface 360° Rotary Turret bolted onto 3D Gantry Bridge!
			ez = -0.38
			eb = Basis(Vector3.RIGHT, 0.14) * Basis(Vector3.BACK, -erot)
			escale_px = 32.0
		elif arch == 21:
			# Rotating 3D Laser Windmill Reactor Hub
			ez = -0.10
			eb = Basis(Vector3.RIGHT, 0.18) * Basis(Vector3.BACK, -erot)
			escale_px = 38.0
		elif arch == 22:
			# Armored Supply Vault Pod
			ez = -0.35 if int(e["pair_id"]) > 0 else 0.08
			eb = Basis(Vector3.RIGHT, 0.24) * Basis(Vector3.UP, sin(eage * 2.2 + eslot) * 0.35)
			escale_px = 29.0
		elif arch == 6 or arch == 9 or arch == 11:
			# 3D Crystalline Seraph, Sonar Depth Mine & Xeno-Spore Pod
			eb = Basis(Vector3.RIGHT, 0.26) * Basis(Vector3.UP, eage * 1.4 + eslot) * Basis(Vector3.BACK, -erot)
			escale_px = erad * 1.32
		else:
			# 3D Banking & Pitching Enemy Combat Fighter / Corvette / Frigate / Carrier!
			var bank_e := clampf(cos(eage * 2.2 + eslot) * 0.46 - erot * 1.4, -0.68, 0.68)
			if arch == 3 or arch == 15:
				bank_e *= 0.45
				escale_px = erad * 1.46
			eb = (
				Basis(Vector3.BACK, -erot * 0.85)
				* Basis(Vector3.RIGHT, 0.18)
				* Basis(Vector3.UP, bank_e)
			)

		if arch == 0 or arch == 1 or arch == 14 or arch == 18:
			escale_px *= _zoom
		var ew := screen_to_world(ep, ez)
		emi.transform = Transform3D(eb.scaled(Vector3.ONE * (escale_px * _world_per_px)), ew)
		if arch == 0 or arch == 1 or arch == 3 or arch == 14 or arch == 18:
			var pair := arch != 0 and arch != 18
			var reach := .98 if arch == 18 else (1.09 if arch == 3 else .79)
			var length := .92 + .13 * sin(eage * 29.0 + eslot)
			var plume := Basis(Vector3.BACK, PI).scaled(Vector3(.64, length, 1))
			for nozzle in (2 if pair else 1):
				var x := (nozzle * .48 - .24) if pair else 0.0
				var offset := Vector3(x, reach + length * .5, -.03)
				_contrails.set_instance_transform(engines, emi.transform * Transform3D(plume, offset))
				engines += 1
	_contrails.visible_instance_count = engines

	# 8. Monumental Multi-Part 3D Colossal Sector Boss + Articulated 3D Wings + Dual 3D Gyro Rings!
	if arena.boss_active:
		t = arena.threat_time
		var bvar := arena.boss_variant
		if _boss_cached_var != bvar:
			_boss_cached_var = bvar
			_boss_mi.mesh = factory.get_mesh("boss_%d" % bvar)
			var wm := factory.get_mesh("wing_%d" % bvar)
			_boss_wing_l.mesh = wm
			_boss_wing_r.mesh = wm

		_boss_mi.visible = true
		_boss_mi.set_instance_shader_parameter("impact", arena.boss_hit_flash)

		var bw_pos := screen_to_world(arena.boss_pos + shake_offset, 0.42)
		var b_scale := 128.0 * _world_per_px
		var b_roll := sin(t * 1.25) * 0.16
		var b_pitch := 0.24 + sin(t * 1.7) * 0.06
		var b_yaw := sin(t * 0.9) * 0.05
		var b_basis := (
			Basis(Vector3.BACK, b_yaw)
			* Basis(Vector3.RIGHT, b_pitch)
			* Basis(Vector3.UP, b_roll)
		).scaled(Vector3.ONE * b_scale)
		_boss_mi.transform = Transform3D(b_basis, bw_pos)

		# Dual Counter-Rotating 3D PBR Gyroscope / Dyson Rings around Boss Core!
		var ring_spd := 1.0 + float(arena.boss_phase - 1) * 0.65
		_boss_ring_inner.visible = bvar == 3 or bvar == 8 or bvar == 9
		var ri_b := (
			Basis(Vector3.RIGHT, 0.55 + sin(t * 1.4) * 0.28)
			* Basis(Vector3.UP, t * 1.5 * ring_spd)
			* Basis(Vector3.BACK, t * 1.9 * ring_spd)
		).scaled(Vector3.ONE * (86.0 * _world_per_px))
		_boss_ring_inner.transform = Transform3D(ri_b, bw_pos + Vector3(0.0, 0.0, -0.15))

		_boss_ring_outer.visible = bvar == 8 or (bvar == 9 and arena.boss_phase >= 3)
		if _boss_ring_outer.visible:
			var ro_b := (
				Basis(Vector3.UP, 0.62 + cos(t * 1.1) * 0.30)
				* Basis(Vector3.RIGHT, -t * 1.2 * ring_spd)
				* Basis(Vector3.BACK, -t * 1.6 * ring_spd)
			).scaled(Vector3.ONE * (116.0 * _world_per_px))
			_boss_ring_outer.transform = Transform3D(ro_b, bw_pos + Vector3(0.0, 0.0, -0.28))

		# Left & Right Destructible 3D Sub-Modules
		var w_scale := 48.0 * _world_per_px
		if arena.boss_left_hp > 0.0:
			_boss_wing_l.visible = true
			_boss_wing_l.set_instance_shader_parameter("impact", arena.boss_left_flash)
			var lp := arena._get_boss_wing_pos(-1.0) + shake_offset
			var lw := screen_to_world(lp, 0.34)
			var lb := (
				Basis(Vector3.RIGHT, 0.22)
				* Basis(Vector3.UP, -0.22 + sin(t * 2.2) * 0.14)
				* Basis(Vector3.BACK, sin(t * 2.0) * 0.10)
			).scaled(Vector3.ONE * w_scale)
			_boss_wing_l.transform = Transform3D(lb, lw)
		else:
			_boss_wing_l.visible = false

		if arena.boss_right_hp > 0.0:
			_boss_wing_r.visible = true
			_boss_wing_r.set_instance_shader_parameter("impact", arena.boss_right_flash)
			var rp := arena._get_boss_wing_pos(1.0) + shake_offset
			var rw := screen_to_world(rp, 0.34)
			var rb := (
				Basis(Vector3.RIGHT, 0.22)
				* Basis(Vector3.UP, 0.22 - sin(t * 2.2) * 0.14)
				* Basis(Vector3.BACK, -sin(t * 2.0) * 0.10)
			).scaled(Vector3.ONE * w_scale)
			_boss_wing_r.transform = Transform3D(rb, rw)
		else:
			_boss_wing_r.visible = false

		var b_acc: Color = GameData.SECTORS[bvar]["accent"]
		_boss_omni.visible = true
		_boss_omni.position = bw_pos + Vector3(0.0, -0.1, 2.4)
		_boss_omni.light_color = b_acc
		_boss_omni.light_energy = 0.72 + float(arena.boss_phase - 1) * 0.22
	else:
		_boss_mi.visible = false
		_boss_wing_l.visible = false
		_boss_wing_r.visible = false
		_boss_ring_inner.visible = false
		_boss_ring_outer.visible = false
		_boss_omni.visible = false
