class_name WorldView3D
extends Node3D

## Direct Native-HD 3D ACES + HDR Bloom + 4x MSAA Arcade Racing Renderer
## Dynamically builds and renders all 12 World-Tour 3D circuits & environments with
## one-time baked biome sky/clearcoat reflection cubemaps, 8-sector spatial road/cliff
## culling, 4-quadrant instanced biome flora/lamps, Ridge-Racer HDR taillight ribbons,
## tire drift smoke, quad afterburner cones, and live helicopter circuit flyovers.

const MAX_SKID_SEGMENTS: int = 220
const MAX_RIBBON_NODES: int = 38
const MAX_SPARKS: int = 44
const MAX_SMOKE_PUFFS: int = 40
const PROP_QUADRANTS: int = 4

const SCALE_BY_TIER: Array[float] = [1.0, 0.82, 0.68, 0.45]

var art: PixelArt3D
var root_3d: Node3D
var circuit_root: Node3D
var world_env: WorldEnvironment
var _env: Environment
var _sky_shader: Shader
var _ambient_col: Color = Color(0.46, 0.42, 0.66)
var _current_biome: String = "riviera"

var sun_light: DirectionalLight3D
var fill_light: DirectionalLight3D
var tunnel_lights: Array[OmniLight3D] = []
var camera: Camera3D
var ocean_mi: MeshInstance3D
var searchlight_mi: MeshInstance3D

var pine_mmi: MultiMeshInstance3D
var palm_mmi: MultiMeshInstance3D
var lamp_mmi: MultiMeshInstance3D
var pine_mmis: Array[MultiMeshInstance3D] = []
var palm_mmis: Array[MultiMeshInstance3D] = []
var lamp_mmis: Array[MultiMeshInstance3D] = []
var _pine_totals: Array[int] = []
var _palm_totals: Array[int] = []
var _lamp_totals: Array[int] = []
var _pine_total: int = 0
var _palm_total: int = 0
var _lamp_total: int = 0

var car_rigs: Array[Dictionary] = []
var ghost_mi: MeshInstance3D

# Persistent Tarmac Tire Skidmarks
var _skid_mesh: ImmediateMesh
var _skid_mi: MeshInstance3D
var _skid_l0: PackedVector3Array = PackedVector3Array()
var _skid_l1: PackedVector3Array = PackedVector3Array()
var _skid_r0: PackedVector3Array = PackedVector3Array()
var _skid_r1: PackedVector3Array = PackedVector3Array()
var _skid_count: int = 0
var _skid_cursor: int = 0
var _has_prev_skid: bool = false
var _prev_skid_l: Vector3 = Vector3.ZERO
var _prev_skid_r: Vector3 = Vector3.ZERO

# Signature Ridge-Racer HDR Taillight Light-Ribbon Trails!
var _ribbon_mesh: ImmediateMesh
var _ribbon_mi: MeshInstance3D
var _rib_l: PackedVector3Array = PackedVector3Array()
var _rib_r: PackedVector3Array = PackedVector3Array()
var _rib_up: PackedVector3Array = PackedVector3Array()
var _rib_col: Array[Color] = []
var _rib_count: int = 0
var _rib_accum: float = 0.0

# HDR Friction Sparks & Volumetric-Look Tire Drift Smoke Puffs
var _spark_pool: Array[MeshInstance3D] = []
var _spark_mats: Array[StandardMaterial3D] = []
var _spark_vel: PackedVector3Array = PackedVector3Array()
var _spark_age: PackedFloat32Array = PackedFloat32Array()
var _spark_dur: PackedFloat32Array = PackedFloat32Array()
var _spark_cursor: int = 0
var _spark_emit_cd: float = 0.0

var _smoke_pool: Array[MeshInstance3D] = []
var _smoke_mats: Array[StandardMaterial3D] = []
var _smoke_vel: PackedVector3Array = PackedVector3Array()
var _smoke_age: PackedFloat32Array = PackedFloat32Array()
var _smoke_dur: PackedFloat32Array = PackedFloat32Array()
var _smoke_tint: Array[Color] = []
var _smoke_cursor: int = 0
var _smoke_emit_cd: float = 0.0

var _rng: RandomNumberGenerator = RandomNumberGenerator.new()

# Camera State (0 = Dynamic Chase Cam, 1 = Low Hood / Bumper Cam, preview_orbit = Helicopter Flyover, garage_mode / dealership_mode = 3D Showrooms)
var camera_mode: int = 0
var preview_orbit: bool = false
var garage_mode: bool = false
var dealership_mode: bool = false
var garage_yaw: float = 0.55
var dealership_yaw: float = 0.58
var _garage_rev_timer: float = 0.0
var _dealership_rev_timer: float = 0.0
var _garage_root: Node3D
var _garage_turntable: Node3D
var _garage_rig: Dictionary = {}
var _garage_sig: String = ""
var _dealership_root: Node3D
var _dealership_turntable: Node3D
var _dealership_rig: Dictionary = {}
var _dealership_sig: String = ""
var _brake_lamp_meshes: Array[ArrayMesh] = []
var _afterburner_cone_mesh: ArrayMesh

var quality_tier: int = FrameBudget.Tier.HD_960P
var debug_disable_msaa: bool = false
var internal_size: Vector2i = Vector2i(1280, 960)
var _cam_initialized: bool = false
var _cam_pos: Vector3 = Vector3.ZERO
var _cam_look: Vector3 = Vector3.ZERO
var _cam_travel_yaw: float = 0.0
var _cam_shake: float = 0.0


func setup(track: TrackData, shared_art: PixelArt3D, window_size: Vector2) -> void:
	_rng.seed = 4772026
	art = shared_art

	root_3d = Node3D.new()
	add_child(root_3d)

	_setup_sky_and_lights()
	_setup_trails_smoke_and_sparks()
	_setup_garage_showroom()
	_setup_dealership_showroom()
	load_track(track)

	apply_viewport_and_quality(window_size, quality_tier, window_size)


func apply_viewport_and_quality(canvas_size: Vector2, new_tier: int, physical_size: Vector2 = Vector2.ZERO) -> void:
	quality_tier = clampi(new_tier, FrameBudget.Tier.HD_960P, FrameBudget.Tier.SW_PLAYTEST)
	var phys := physical_size if (physical_size.x >= 320.0 and physical_size.y >= 240.0) else canvas_size
	var scale_3d := SCALE_BY_TIER[quality_tier]
	var is_sw_fast := (quality_tier == FrameBudget.Tier.SW_PLAYTEST)

	var vp := get_viewport()
	if vp != null:
		if absf(vp.scaling_3d_scale - scale_3d) > 0.005:
			vp.scaling_3d_scale = scale_3d
		# Keep fixed 4x 3D MSAA across all hardware tiers (0..2); disable MSAA in desktop debug/software playtest
		var desired_msaa := Viewport.MSAA_DISABLED if (is_sw_fast or debug_disable_msaa) else Viewport.MSAA_4X
		if vp.msaa_3d != desired_msaa:
			vp.msaa_3d = desired_msaa

	internal_size = Vector2i(
		maxi(320, roundi(phys.x * scale_3d)),
		maxi(240, roundi(phys.y * scale_3d))
	)

	_apply_tier_scene_flags()


func _apply_tier_scene_flags() -> void:
	var is_sw_fast := (quality_tier == FrameBudget.Tier.SW_PLAYTEST)
	var is_saver := (quality_tier == FrameBudget.Tier.SAVER_480P) or is_sw_fast

	if art != null:
		art.set_software_fast_mode(is_sw_fast)
	if sun_light != null:
		sun_light.shadow_enabled = not is_saver
	if _env != null:
		_env.glow_enabled = not is_saver
		_env.fog_enabled = not is_sw_fast
		_env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR if is_sw_fast else Environment.AMBIENT_SOURCE_SKY
		_env.ambient_light_color = _ambient_col
		_env.reflected_light_source = Environment.REFLECTION_SOURCE_DISABLED if is_sw_fast else Environment.REFLECTION_SOURCE_SKY
	if camera != null:
		camera.far = 560.0 if is_sw_fast else 1050.0
	if searchlight_mi != null:
		searchlight_mi.visible = (not is_saver) or (_current_biome == "desert" or _current_biome == "eclipse")
	for tl in tunnel_lights:
		tl.visible = not is_saver
	for q in range(pine_mmis.size()):
		var mm := pine_mmis[q].multimesh
		if mm != null:
			mm.visible_instance_count = ((_pine_totals[q] + 1) >> 1) if is_saver else _pine_totals[q]
	for q in range(palm_mmis.size()):
		var mm := palm_mmis[q].multimesh
		if mm != null:
			mm.visible_instance_count = ((_palm_totals[q] + 1) >> 1) if is_saver else _palm_totals[q]
	for q in range(lamp_mmis.size()):
		var mm := lamp_mmis[q].multimesh
		if mm != null:
			mm.visible_instance_count = ((_lamp_totals[q] + 1) >> 1) if is_saver else _lamp_totals[q]


func _setup_sky_and_lights() -> void:
	_sky_shader = load("res://shaders/retro_sky.gdshader")
	world_env = WorldEnvironment.new()
	_env = Environment.new()

	_env.background_mode = Environment.BG_SKY
	_env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	_env.ambient_light_sky_contribution = 0.72
	_env.ambient_light_energy = 0.88
	_env.reflected_light_source = Environment.REFLECTION_SOURCE_SKY

	_env.tonemap_mode = Environment.TONE_MAPPER_ACES
	_env.tonemap_exposure = 1.02
	_env.tonemap_white = 5.5

	_env.glow_enabled = true
	_env.glow_normalized = false
	_env.glow_intensity = 0.56
	_env.glow_strength = 0.90
	_env.glow_bloom = 0.04
	_env.glow_blend_mode = Environment.GLOW_BLEND_MODE_ADDITIVE
	_env.glow_hdr_threshold = 1.18
	_env.glow_hdr_scale = 1.85

	_env.fog_enabled = true
	_env.fog_light_color = Color(0.98, 0.52, 0.34)
	_env.fog_light_energy = 0.82
	_env.fog_density = 0.00058
	_env.fog_sky_affect = 0.0
	world_env.environment = _env
	root_3d.add_child(world_env)

	sun_light = DirectionalLight3D.new()
	sun_light.light_color = Color(1.0, 0.86, 0.68)
	sun_light.light_energy = 1.45
	sun_light.shadow_enabled = true
	sun_light.shadow_blur = 0.85
	sun_light.shadow_bias = 0.04
	sun_light.shadow_normal_bias = 1.4
	sun_light.shadow_opacity = 0.64
	sun_light.directional_shadow_mode = DirectionalLight3D.SHADOW_ORTHOGONAL
	sun_light.directional_shadow_max_distance = 135.0
	sun_light.rotation_degrees = Vector3(-24.0, -36.0, 0.0)
	root_3d.add_child(sun_light)

	fill_light = DirectionalLight3D.new()
	fill_light.light_color = Color(0.54, 0.52, 1.0)
	fill_light.light_energy = 0.46
	fill_light.shadow_enabled = false
	fill_light.rotation_degrees = Vector3(-38.0, 144.0, 0.0)
	root_3d.add_child(fill_light)

	camera = Camera3D.new()
	camera.keep_aspect = Camera3D.KEEP_HEIGHT
	camera.fov = 52.0
	camera.near = 0.35
	camera.far = 1050.0
	camera.current = true
	root_3d.add_child(camera)

	ghost_mi = MeshInstance3D.new()
	ghost_mi.mesh = art.car_meshes[0]
	ghost_mi.material_override = art.mat_ghost
	ghost_mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	ghost_mi.visible = false
	root_3d.add_child(ghost_mi)


func load_track(track: TrackData) -> void:
	if circuit_root != null:
		root_3d.remove_child(circuit_root)
		circuit_root.free()
		circuit_root = null

	tunnel_lights.clear()
	pine_mmis.clear()
	palm_mmis.clear()
	lamp_mmis.clear()
	_pine_totals.clear()
	_palm_totals.clear()
	_lamp_totals.clear()
	pine_mmi = null
	palm_mmi = null
	lamp_mmi = null
	ocean_mi = null
	searchlight_mi = null

	circuit_root = Node3D.new()
	circuit_root.visible = not garage_mode
	root_3d.add_child(circuit_root)
	# Place opaque circuit geometry first in scene order for optimal Early-Z occlusion!
	root_3d.move_child(circuit_root, 0)

	var def := track.definition
	_current_biome = track.biome
	_ambient_col = def.get("ambient_col", Color(0.46, 0.42, 0.66))

	# 1. Configure Biome Sky Panorama + One-Time 128px GGX Clearcoat Reflection Bake (0 ms/frame runtime!)
	var sky_mat := ShaderMaterial.new()
	sky_mat.shader = _sky_shader
	sky_mat.set_shader_parameter("u_sky_mode", int(def.get("sky_mode", 0)))
	sky_mat.set_shader_parameter("u_zenith_col", def.get("sky_zenith", Color(0.04, 0.09, 0.30)))
	sky_mat.set_shader_parameter("u_upper_col", def.get("sky_upper", Color(0.24, 0.10, 0.44)))
	sky_mat.set_shader_parameter("u_magenta_col", def.get("sky_magenta", Color(0.84, 0.18, 0.44)))
	sky_mat.set_shader_parameter("u_horizon_col", def.get("sky_horizon", Color(1.00, 0.60, 0.20)))
	sky_mat.set_shader_parameter("u_sun_disc_top", def.get("sun_disc_top", Color(2.15, 1.35, 0.24)))
	sky_mat.set_shader_parameter("u_sun_disc_bot", def.get("sun_disc_bot", Color(1.75, 0.12, 0.48)))
	sky_mat.set_shader_parameter("u_city_density", float(def.get("city_density", 1.0)))
	sky_mat.set_shader_parameter("u_mountain_scale", float(def.get("mountain_scale", 1.0)))
	sky_mat.set_shader_parameter("u_star_amount", float(def.get("star_amount", 1.0)))

	var sky := Sky.new()
	sky.sky_material = sky_mat
	sky.process_mode = Sky.PROCESS_MODE_AUTOMATIC
	sky.radiance_size = Sky.RADIANCE_SIZE_128
	_env.sky = sky

	sun_light.light_color = def.get("sun_color", Color(1.0, 0.86, 0.68))
	sun_light.light_energy = float(def.get("sun_energy", 1.45))
	sun_light.rotation_degrees = def.get("sun_rot", Vector3(-24.0, -36.0, 0.0))

	fill_light.light_color = def.get("fill_color", Color(0.54, 0.52, 1.0))
	fill_light.light_energy = float(def.get("fill_energy", 0.46))

	_env.fog_light_color = def.get("fog_color", Color(0.98, 0.52, 0.34))
	_env.fog_density = float(def.get("fog_density", 0.00058))
	_env.ambient_light_color = _ambient_col

	# 2. Build 8-Sector Spatial Road/Barrier/Cliff Chunks + Biome Landmarks & Textures
	var built := art.build_track_meshes(track)
	if art.mat_ocean != null:
		art.mat_ocean.set_shader_parameter("u_sun_dir", sun_light.transform.basis.z.normalized())

	for chunk_key in ["road_chunks", "barrier_chunks", "cliff_chunks"]:
		var chunks: Array = built.get(chunk_key, [])
		for cm_v in chunks:
			var cmi := MeshInstance3D.new()
			cmi.mesh = cm_v as ArrayMesh
			if chunk_key == "road_chunks":
				cmi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
			circuit_root.add_child(cmi)

	for key in ["start_decal", "landmarks", "arch", "lamps"]:
		var m_v: Variant = built.get(key, null)
		if m_v == null:
			continue
		var am := m_v as ArrayMesh
		if am == null or am.get_surface_count() == 0:
			continue
		var mi := MeshInstance3D.new()
		mi.mesh = am
		if key == "start_decal" or key == "lamps":
			mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		circuit_root.add_child(mi)

	# 3. Biome Ground/Water/Sand/Magma/Ice/Cloud-Sea Plane (after opaque road/cliffs for Early-Z!)
	var surface_y := float(def.get("surface_y", -1.65))
	var ocean_plane := PlaneMesh.new()
	ocean_plane.size = Vector2(3200.0, 3200.0)
	ocean_mi = MeshInstance3D.new()
	ocean_mi.mesh = ocean_plane
	ocean_mi.material_override = art.mat_ocean
	ocean_mi.position = Vector3(track.center_xz.x, surface_y, track.center_xz.y)
	ocean_mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	circuit_root.add_child(ocean_mi)

	# Animated Biome Landmark Beacon (Searchlight Beam / Wind Turbine Rotor / Celestial Armillary Rings)
	var b_mesh: ArrayMesh = built.get("beacon_mesh", null)
	if b_mesh != null:
		searchlight_mi = MeshInstance3D.new()
		searchlight_mi.mesh = b_mesh
		searchlight_mi.position = built.get("beacon_pos", Vector3.ZERO)
		searchlight_mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		circuit_root.add_child(searchlight_mi)

	# 4. Biome-Tinted OmniLights inside the Tunnel / Gallery / Lava-Tube / Ice-Cavern!
	var tun_indices: Array[int] = []
	for i in range(TrackData.SAMPLE_COUNT):
		if track.tunnels[i] > 0.72:
			tun_indices.append(i)
	if tun_indices.size() >= 6:
		var col_a := Color(1.0, 0.76, 0.38) if _current_biome == "riviera" else (def.get("accent", Color(0.38, 0.90, 1.0)) as Color).lightened(0.25)
		var col_b := Color(0.38, 0.90, 1.0) if _current_biome == "riviera" else (def.get("secondary", Color(1.0, 0.68, 0.32)) as Color).lightened(0.20)
		for k in range(3):
			var idx_t := tun_indices[clampi(((k * 2 + 1) * tun_indices.size()) / 6, 0, tun_indices.size() - 1)]
			var ol := OmniLight3D.new()
			ol.light_color = col_a if (k != 1) else col_b
			ol.light_energy = 1.85
			ol.omni_range = 32.0
			ol.omni_attenuation = 1.15
			ol.shadow_enabled = false
			ol.position = track.pts[idx_t] + track.normals[idx_t] * 6.5
			circuit_root.add_child(ol)
			tunnel_lights.append(ol)

	# 5. High-Res Neon-Rimmed Braking Distance Boards (150M / 100M / 50M)
	var dists: Array[float] = [150.0, 100.0, 50.0]
	var sign_mats: Array[StandardMaterial3D] = [art.mat_sign_150, art.mat_sign_100, art.mat_sign_50]
	for apex_s in track.brake_apex_s:
		var apex_smp := track.sample_at_s(apex_s)
		var outside_side := -1.0 if float(apex_smp["curvature"]) >= 0.0 else 1.0
		for d_i in range(3):
			var bs := track.sample_at_s(apex_s - dists[d_i])
			if float(bs["tunnel"]) > 0.25:
				continue
			var bp: Vector3 = bs["pos"]
			var br: Vector3 = bs["right"]
			var bf: Vector3 = bs["forward"]
			var lat_sign := outside_side * (float(bs["half_width"]) + TrackData.APRON_EXTRA + 1.48)
			var smi := MeshInstance3D.new()
			smi.mesh = art.sign_mesh
			smi.material_override = sign_mats[d_i]
			var s_basis := Basis(br, Vector3.UP, -bf).orthonormalized()
			smi.transform = Transform3D(s_basis, bp + br * lat_sign)
			circuit_root.add_child(smi)

	# 6. 4-Quadrant Interleaved Hardware-Instanced `MultiMesh` Biome Flora & Lamps!
	var prop_a_mesh: ArrayMesh = built.get("prop_a_mesh", art.tree_pine_mesh)
	var prop_b_mesh: ArrayMesh = built.get("prop_b_mesh", art.tree_palm_mesh)
	var lamp_asset: ArrayMesh = built.get("lamp_mesh", art.streetlamp_mesh)

	var pine_xfs: Array[Transform3D] = []
	var palm_xfs: Array[Transform3D] = []
	var lamp_xfs: Array[Transform3D] = []
	var tree_rng := RandomNumberGenerator.new()
	tree_rng.seed = 90125 + track.track_id * 1337

	var tree_steps := 140
	var is_viaduct_pylon_biome := (_current_biome == "cyber" or _current_biome == "spaceport")
	for t_i in range(tree_steps):
		var ts := (float(t_i) / float(tree_steps)) * track.total_length
		var smp := track.sample_at_s(ts)
		if float(smp["tunnel"]) > 0.12:
			continue
		var tp: Vector3 = smp["pos"]
		var tr: Vector3 = smp["right"]
		var ds_start := absf(fposmod(ts - track.start_s + track.total_length * 0.5, track.total_length) - track.total_length * 0.5)

		# Trackside Boulevard Streetlamps / Lanterns / Tiki Torches
		var allow_lamp := (t_i % 2 == 0) and ((tp.y < 11.5) if _current_biome == "riviera" else true)
		if allow_lamp:
			var lamp_sides: Array[float] = [1.0]
			if is_viaduct_pylon_biome and (t_i % 4 == 0):
				lamp_sides.append(-1.0)
			for lamp_side in lamp_sides:
				var lamp_off := float(smp["half_width"]) + TrackData.APRON_EXTRA + 0.35
				var arm_dir := -tr * lamp_side
				var z_dir := arm_dir.cross(Vector3.UP).normalized()
				var lb := Basis(arm_dir, Vector3.UP, z_dir).orthonormalized()
				lamp_xfs.append(Transform3D(lb, tp + tr * (lamp_side * lamp_off)))

		for side: float in [-1.0, 1.0]:
			if _current_biome == "riviera":
				if side > 0.0 and tp.y <= 7.2:
					continue
				if tp.x < 18.0 and side < 0.0 and tp.z > -85.0 and tp.z < 120.0:
					continue
			else:
				# Keep start-straight grandstands, villas, chalets & pit paddocks clear of trees!
				if side < 0.0 and ds_start < 118.0:
					continue
				# Keep low coastal/lagoon/caldera/lake/cloud-sea outer sightlines unobstructed & grounded
				if side > 0.0 and tp.y <= 7.2 and not is_viaduct_pylon_biome and _current_biome != "desert" and _current_biome != "arctic":
					continue

			var skip_prob := 0.28 if (_current_biome == "redwood" or _current_biome == "kyoto") else 0.34
			if tree_rng.randf() < skip_prob:
				continue

			var min_terrace := 2.4
			var max_terrace := 8.0 if side < 0.0 else 6.8
			if is_viaduct_pylon_biome:
				min_terrace = 1.15
				max_terrace = 1.85
			elif side > 0.0 and tp.y <= 7.2:
				min_terrace = 0.95
				max_terrace = 1.85

			var offset := float(smp["half_width"]) + TrackData.APRON_EXTRA + tree_rng.randf_range(min_terrace, max_terrace)
			var pos_t := tp + tr * (side * offset) - Vector3(0.0, 0.16, 0.0)
			if pos_t.y < surface_y + 0.35 and _current_biome != "eclipse":
				continue

			var sc := tree_rng.randf_range(0.90, 1.32)
			var tb := Basis(Vector3.UP, tree_rng.randf() * TAU).scaled(Vector3.ONE * sc)
			if _current_biome == "riviera":
				if pos_t.y > 7.5:
					pine_xfs.append(Transform3D(tb, pos_t))
				else:
					palm_xfs.append(Transform3D(tb, pos_t))
			else:
				if tree_rng.randf() < 0.54:
					pine_xfs.append(Transform3D(tb, pos_t))
				else:
					palm_xfs.append(Transform3D(tb, pos_t))

	_pine_total = pine_xfs.size()
	_palm_total = palm_xfs.size()
	_lamp_total = lamp_xfs.size()
	var prop_casts_shadow := not is_viaduct_pylon_biome
	pine_mmis = _spawn_quadrant_multimeshes(pine_xfs, prop_a_mesh, prop_casts_shadow, track.center_xz, _pine_totals)
	palm_mmis = _spawn_quadrant_multimeshes(palm_xfs, prop_b_mesh, prop_casts_shadow, track.center_xz, _palm_totals)
	lamp_mmis = _spawn_quadrant_multimeshes(lamp_xfs, lamp_asset, false, track.center_xz, _lamp_totals)
	if not pine_mmis.is_empty():
		pine_mmi = pine_mmis[0]
	if not palm_mmis.is_empty():
		palm_mmi = palm_mmis[0]
	if not lamp_mmis.is_empty():
		lamp_mmi = lamp_mmis[0]

	clear_transient_fx()
	_apply_tier_scene_flags()


func _spawn_quadrant_multimeshes(
	all_xfs: Array[Transform3D],
	mesh_asset: Mesh,
	casts_shadow: bool,
	center_xz: Vector2,
	out_totals: Array[int]
) -> Array[MultiMeshInstance3D]:
	out_totals.clear()
	var result: Array[MultiMeshInstance3D] = []
	if mesh_asset == null:
		return result

	var buckets: Array = [[], [], [], []]
	for xf in all_xfs:
		var qx := 1 if xf.origin.x >= center_xz.x else 0
		var qz := 2 if xf.origin.z >= center_xz.y else 0
		(buckets[qx + qz] as Array).append(xf)

	for q in range(PROP_QUADRANTS):
		var b: Array = buckets[q]
		if b.is_empty():
			continue
		var cnt := b.size()
		var mm := MultiMesh.new()
		mm.transform_format = MultiMesh.TRANSFORM_3D
		mm.instance_count = cnt
		mm.mesh = mesh_asset
		# Interleave even indices first (0, 2, 4...) then odd indices (1, 3, 5...) so halving
		# visible_instance_count in TURBO SAVER / SW_PLAYTEST thins props uniformly around the circuit!
		var write_idx := 0
		for step_pass in range(2):
			for i in range(step_pass, cnt, 2):
				mm.set_instance_transform(write_idx, b[i] as Transform3D)
				write_idx += 1
		var mmi := MultiMeshInstance3D.new()
		mmi.multimesh = mm
		if not casts_shadow:
			mmi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		circuit_root.add_child(mmi)
		result.append(mmi)
		out_totals.append(cnt)
	return result


func _setup_trails_smoke_and_sparks() -> void:
	_skid_l0.resize(MAX_SKID_SEGMENTS)
	_skid_l1.resize(MAX_SKID_SEGMENTS)
	_skid_r0.resize(MAX_SKID_SEGMENTS)
	_skid_r1.resize(MAX_SKID_SEGMENTS)

	_skid_mesh = ImmediateMesh.new()
	_skid_mi = MeshInstance3D.new()
	_skid_mi.mesh = _skid_mesh
	_skid_mi.material_override = art.mat_skid
	_skid_mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	root_3d.add_child(_skid_mi)

	_ribbon_mesh = ImmediateMesh.new()
	_ribbon_mi = MeshInstance3D.new()
	_ribbon_mi.mesh = _ribbon_mesh
	_ribbon_mi.material_override = art.mat_ribbon_trail
	_ribbon_mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	root_3d.add_child(_ribbon_mi)

	var spark_mesh := BoxMesh.new()
	spark_mesh.size = Vector3(0.055, 0.055, 0.24)
	_spark_vel.resize(MAX_SPARKS)
	_spark_age.resize(MAX_SPARKS)
	_spark_dur.resize(MAX_SPARKS)
	for i in range(MAX_SPARKS):
		var sm := StandardMaterial3D.new()
		sm.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		sm.albedo_color = Color(2.2, 1.6, 0.4)
		_spark_mats.append(sm)

		var mi := MeshInstance3D.new()
		mi.mesh = spark_mesh
		mi.material_override = sm
		mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		mi.visible = false
		root_3d.add_child(mi)
		_spark_pool.append(mi)
		_spark_age[i] = 1.0
		_spark_dur[i] = 0.2

	var smoke_quad := QuadMesh.new()
	smoke_quad.size = Vector2(0.85, 0.85)
	_smoke_vel.resize(MAX_SMOKE_PUFFS)
	_smoke_age.resize(MAX_SMOKE_PUFFS)
	_smoke_dur.resize(MAX_SMOKE_PUFFS)
	for i in range(MAX_SMOKE_PUFFS):
		var sm_m: StandardMaterial3D = art.mat_smoke.duplicate()
		_smoke_mats.append(sm_m)
		var smi := MeshInstance3D.new()
		smi.mesh = smoke_quad
		smi.material_override = sm_m
		smi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		smi.visible = false
		root_3d.add_child(smi)
		_smoke_pool.append(smi)
		_smoke_tint.append(Color(0.98, 0.84, 0.86))
		_smoke_age[i] = 1.0
		_smoke_dur[i] = 0.45


func clear_transient_fx() -> void:
	_skid_count = 0
	_skid_cursor = 0
	_has_prev_skid = false
	if _skid_mesh != null:
		_skid_mesh.clear_surfaces()

	_rib_l.clear()
	_rib_r.clear()
	_rib_up.clear()
	_rib_col.clear()
	_rib_count = 0
	if _ribbon_mesh != null:
		_ribbon_mesh.clear_surfaces()
	for rig in car_rigs:
		if rig.has("rib_l"):
			(rig["rib_l"] as PackedVector3Array).clear()
			(rig["rib_r"] as PackedVector3Array).clear()
			(rig["rib_up"] as PackedVector3Array).clear()
			(rig["rib_col"] as Array).clear()
			rig["has_prev_skid"] = false

	for sp in _spark_pool:
		sp.visible = false
	for sm in _smoke_pool:
		sm.visible = false
	_cam_initialized = false


func _build_afterburner_cone_mesh() -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var segs := 10
	var c_base := Color(1.0, 1.0, 1.0, 0.92)
	var c_tip := Color(1.0, 1.0, 1.0, 0.0)
	for i in range(segs):
		var a0 := (float(i) / float(segs)) * TAU
		var a1 := (float(i + 1) / float(segs)) * TAU
		var p0 := Vector3(cos(a0) * 0.055, sin(a0) * 0.055, 0.0)
		var p1 := Vector3(cos(a1) * 0.055, sin(a1) * 0.055, 0.0)
		var tip := Vector3(0.0, 0.0, 0.82)
		st.set_normal(Vector3.UP); st.set_color(c_base); st.add_vertex(p0)
		st.set_normal(Vector3.UP); st.set_color(c_base); st.add_vertex(p1)
		st.set_normal(Vector3.UP); st.set_color(c_tip); st.add_vertex(tip)
	return st.commit()


func _ensure_car_fx_meshes() -> void:
	if _brake_lamp_meshes.is_empty():
		for cid in range(CarCatalog.CAR_COUNT):
			_brake_lamp_meshes.append(CarModels3D.build_car_brake_lamp_mesh(cid))
	if _afterburner_cone_mesh == null:
		_afterburner_cone_mesh = _build_afterburner_cone_mesh()


func _create_single_car_rig(
	parent_node: Node3D,
	livery_id: int,
	eng_lv: int,
	aero_lv: int,
	chassis_lv: int,
	nitro_lv: int,
	paint_id: int,
	underglow_id: int
) -> Dictionary:
	_ensure_car_fx_meshes()

	var c_root := Node3D.new()
	parent_node.add_child(c_root)

	var sh_mi := MeshInstance3D.new()
	sh_mi.mesh = art.shadow_quad_mesh
	sh_mi.material_override = art.mat_shadow_blob
	sh_mi.position = Vector3(0.0, 0.04, 0.0)
	sh_mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	c_root.add_child(sh_mi)

	# Optional 3D Asphalt Neon Underglow Projection Decal
	var ug_mi := MeshInstance3D.new()
	ug_mi.mesh = CarUpgrades3D.get_underglow_quad()
	ug_mi.position = Vector3(0.0, 0.048, 0.0)
	ug_mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	var show_ug := CarUpgrades3D.has_visible_underglow(nitro_lv, underglow_id)
	ug_mi.visible = show_ug
	if show_ug:
		var ug_col := CarUpgrades3D.resolve_underglow_color(nitro_lv, underglow_id)
		ug_mi.material_override = CarUpgrades3D.make_underglow_material(ug_col, 0.90 + float(nitro_lv) * 0.14)
	c_root.add_child(ug_mi)

	# Coilover Stance Drop: lowers body up to -4.0cm as chassis_lv increases!
	var ride_drop := float(chassis_lv) * 0.010
	var body_pivot := Node3D.new()
	body_pivot.position = Vector3(0.0, 0.32 - ride_drop, 0.0)
	c_root.add_child(body_pivot)

	var lid := posmod(livery_id, art.car_meshes.size())
	var cspec := CarCatalog.get_car(lid)
	var body_mi := MeshInstance3D.new()
	body_mi.mesh = art.car_meshes[lid]
	body_mi.position = Vector3(0.0, -0.32, 0.0)
	if paint_id > 0:
		body_mi.set_surface_override_material(0, CarUpgrades3D.get_body_material(art, lid, paint_id))
	body_pivot.add_child(body_mi)

	# Removable Factory Rear Wing (automatically unbolted when Aero Stage-4 Bi-Wing is equipped -> zero double wings!)
	var wing_mi := MeshInstance3D.new()
	wing_mi.mesh = art.car_wing_meshes[lid]
	wing_mi.position = Vector3(0.0, -0.32, 0.0)
	if paint_id > 0:
		wing_mi.set_surface_override_material(0, CarUpgrades3D.get_body_material(art, lid, paint_id))
	wing_mi.visible = (aero_lv < 4)
	body_pivot.add_child(wing_mi)

	# Dynamic 3D Upgrade Bodykit fitted to `lid`'s exact 3D chassis anchors!
	var car_cols := CarUpgrades3D.resolve_car_colors(lid, paint_id)
	var kit_mesh := CarUpgrades3D.build_upgrade_kit_mesh(art, eng_lv, aero_lv, chassis_lv, nitro_lv, underglow_id, car_cols, lid)
	var kit_mi := MeshInstance3D.new()
	kit_mi.position = Vector3(0.0, -0.32, 0.0)
	kit_mi.mesh = kit_mesh
	kit_mi.visible = (kit_mesh != null)
	body_pivot.add_child(kit_mi)

	var brake_mi := MeshInstance3D.new()
	brake_mi.mesh = _brake_lamp_meshes[lid % _brake_lamp_meshes.size()]
	brake_mi.position = Vector3(0.0, -0.32, 0.0)
	brake_mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	brake_mi.visible = false
	body_pivot.add_child(brake_mi)

	var flames: Array[MeshInstance3D] = []
	var f_mat := StandardMaterial3D.new()
	f_mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	f_mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	f_mat.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
	f_mat.vertex_color_use_as_albedo = true
	f_mat.cull_mode = BaseMaterial3D.CULL_DISABLED
	f_mat.albedo_color = Color(2.6, 1.35, 0.32)

	var pipe_positions: Array[Vector3] = []
	var z_ext := 0.075 if eng_lv >= 2 else 0.0
	for pv in (cspec["exhaust_pipes"] as Array):
		var p_ex: Vector3 = pv
		pipe_positions.append(Vector3(p_ex.x, p_ex.y, p_ex.z + z_ext))
	if nitro_lv >= 4:
		var tz_r := float(cspec["tail_z"]) + 0.16
		var boost_x := 0.48 if lid == 6 else 0.11
		pipe_positions.append(Vector3(-boost_x, -0.03, tz_r))
		pipe_positions.append(Vector3( boost_x, -0.03, tz_r))
	for ppos in pipe_positions:
		var fmi := MeshInstance3D.new()
		fmi.mesh = _afterburner_cone_mesh
		fmi.material_override = f_mat
		fmi.position = ppos
		fmi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		fmi.visible = false
		body_pivot.add_child(fmi)
		flames.append(fmi)

	# Forged Racing Wheels anchored to each car's exact `wb_front_z`, `wb_rear_z`, `track_front_x`, `track_rear_x` & `wheel_scale`!
	var track_widen := float(chassis_lv) * 0.013 + (0.032 if aero_lv >= 3 else 0.0)
	var camber_rad := deg_to_rad(float(chassis_lv) * 0.72)
	var custom_wm := CarUpgrades3D.get_wheel_mesh(art, chassis_lv)
	var w_sc := float(cspec["wheel_scale"])
	var wy := 0.34 * w_sc
	var wfx := float(cspec["track_front_x"]) + track_widen
	var wrx := float(cspec["track_rear_x"]) + track_widen
	var wfz := float(cspec["wb_front_z"])
	var wrz := float(cspec["wb_rear_z"])
	var wheel_coords: Array[Vector3] = [
		Vector3(-wfx, wy, wfz),
		Vector3( wfx, wy, wfz),
		Vector3(-wrx, wy, wrz),
		Vector3( wrx, wy, wrz),
	]
	var wheels: Array[MeshInstance3D] = []
	for wp in wheel_coords:
		var wmi := MeshInstance3D.new()
		wmi.mesh = custom_wm
		wmi.position = wp
		wmi.scale = Vector3.ONE * w_sc
		c_root.add_child(wmi)
		wheels.append(wmi)

	return {
		"root": c_root,
		"pivot": body_pivot,
		"body": body_mi,
		"wing": wing_mi,
		"kit": kit_mi,
		"underglow": ug_mi,
		"brake": brake_mi,
		"flames": flames,
		"flame_mat": f_mat,
		"wheels": wheels,
		"wheel_mesh_hi": custom_wm,
		"wheel_scale": w_sc,
		"wheel_lod": false,
		"camber": camber_rad,
		"nitro_lv": nitro_lv,
		"ride_drop": ride_drop,
		"taillight_pos": cspec.get("taillight_pos", Vector3(0.56, 0.62, 2.18)),
		"rear_tire_x": wrx,
		"rear_tire_z": wrz,
		"rib_l": PackedVector3Array(),
		"rib_r": PackedVector3Array(),
		"rib_up": PackedVector3Array(),
		"rib_col": [],
		"has_prev_skid": false,
		"prev_skid_l": Vector3.ZERO,
		"prev_skid_r": Vector3.ZERO,
	}


func _setup_garage_showroom() -> void:
	var built := CarUpgrades3D.build_garage_showroom(art)
	_garage_root = built["root"]
	_garage_turntable = built["turntable"]
	root_3d.add_child(_garage_root)
	update_garage_preview(0, {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0}, 0, 0)


func _setup_dealership_showroom() -> void:
	var built := CarModels3D.build_dealership_showroom(art)
	_dealership_root = built["root"]
	_dealership_turntable = built["turntable"]
	root_3d.add_child(_dealership_root)
	update_dealership_preview(0, {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0}, 0, 0)


func set_garage_mode(open: bool) -> void:
	garage_mode = open
	if open:
		garage_yaw = 2.48
		dealership_mode = false
		if _dealership_root != null:
			_dealership_root.visible = false
	var in_showroom := garage_mode or dealership_mode
	if _garage_root != null:
		_garage_root.visible = garage_mode
	if circuit_root != null:
		circuit_root.visible = not in_showroom
	for rig in car_rigs:
		(rig["root"] as Node3D).visible = not in_showroom
	if ghost_mi != null and in_showroom:
		ghost_mi.visible = false
	if _skid_mi != null:
		_skid_mi.visible = not in_showroom
	if _ribbon_mi != null:
		_ribbon_mi.visible = not in_showroom


func set_dealership_mode(open: bool) -> void:
	dealership_mode = open
	if open:
		dealership_yaw = 2.48
		garage_mode = false
		if _garage_root != null:
			_garage_root.visible = false
	var in_showroom := garage_mode or dealership_mode
	if _dealership_root != null:
		_dealership_root.visible = dealership_mode
	if circuit_root != null:
		circuit_root.visible = not in_showroom
	for rig in car_rigs:
		(rig["root"] as Node3D).visible = not in_showroom
	if ghost_mi != null and in_showroom:
		ghost_mi.visible = false
	if _skid_mi != null:
		_skid_mi.visible = not in_showroom
	if _ribbon_mi != null:
		_ribbon_mi.visible = not in_showroom


func trigger_garage_rev_burst() -> void:
	_garage_rev_timer = 0.68


func trigger_dealership_rev_burst() -> void:
	_dealership_rev_timer = 0.78


func update_dealership_preview(car_id: int, levels: Dictionary, paint_id: int, underglow_id: int) -> void:
	if _dealership_turntable == null:
		return
	var cid := posmod(car_id, CarCatalog.CAR_COUNT)
	var eng := clampi(int(levels.get("engine", 0)), 0, 4)
	var aer := clampi(int(levels.get("aero", 0)), 0, 4)
	var cha := clampi(int(levels.get("chassis", 0)), 0, 4)
	var nit := clampi(int(levels.get("nitro", 0)), 0, 4)
	var sig := "%d_%d_%d_%d_%d_%d_%d" % [cid, eng, aer, cha, nit, paint_id, underglow_id]
	if sig == _dealership_sig and not _dealership_rig.is_empty():
		return
	_dealership_sig = sig

	if not _dealership_rig.is_empty():
		var old_n: Node3D = _dealership_rig["root"]
		_dealership_turntable.remove_child(old_n)
		old_n.free()
		_dealership_rig.clear()

	_dealership_rig = _create_single_car_rig(_dealership_turntable, cid, eng, aer, cha, nit, paint_id, underglow_id)
	var c_root: Node3D = _dealership_rig["root"]
	c_root.position = Vector3(0.0, 0.085, 0.0)
	var camber := float(_dealership_rig["camber"])
	var w_sc := float(_dealership_rig.get("wheel_scale", 1.0))
	var wheels: Array = _dealership_rig["wheels"]
	(wheels[0] as MeshInstance3D).basis = (Basis(Vector3.UP, -0.22) * Basis(Vector3.FORWARD, camber)).scaled(Vector3.ONE * w_sc)
	(wheels[1] as MeshInstance3D).basis = (Basis(Vector3.UP, -0.22) * Basis(Vector3.FORWARD, -camber)).scaled(Vector3.ONE * w_sc)
	(wheels[2] as MeshInstance3D).basis = Basis(Vector3.FORWARD, camber).scaled(Vector3.ONE * w_sc)
	(wheels[3] as MeshInstance3D).basis = Basis(Vector3.FORWARD, -camber).scaled(Vector3.ONE * w_sc)
	(_dealership_rig["brake"] as MeshInstance3D).visible = true


func update_garage_preview(livery_id: int, levels: Dictionary, paint_id: int, underglow_id: int) -> void:
	if _garage_turntable == null:
		return
	var eng := clampi(int(levels.get("engine", 0)), 0, 4)
	var aer := clampi(int(levels.get("aero", 0)), 0, 4)
	var cha := clampi(int(levels.get("chassis", 0)), 0, 4)
	var nit := clampi(int(levels.get("nitro", 0)), 0, 4)
	var sig := "%d_%d_%d_%d_%d_%d_%d" % [livery_id, eng, aer, cha, nit, paint_id, underglow_id]
	if sig == _garage_sig and not _garage_rig.is_empty():
		return
	_garage_sig = sig

	if not _garage_rig.is_empty():
		var old_n: Node3D = _garage_rig["root"]
		_garage_turntable.remove_child(old_n)
		old_n.free()
		_garage_rig.clear()

	_garage_rig = _create_single_car_rig(_garage_turntable, livery_id, eng, aer, cha, nit, paint_id, underglow_id)
	var c_root: Node3D = _garage_rig["root"]
	c_root.position = Vector3(0.0, 0.075, 0.0)
	var camber := float(_garage_rig["camber"])
	var w_sc := float(_garage_rig.get("wheel_scale", 1.0))
	var wheels: Array = _garage_rig["wheels"]
	(wheels[0] as MeshInstance3D).basis = (Basis(Vector3.UP, -0.22) * Basis(Vector3.FORWARD, camber)).scaled(Vector3.ONE * w_sc)
	(wheels[1] as MeshInstance3D).basis = (Basis(Vector3.UP, -0.22) * Basis(Vector3.FORWARD, -camber)).scaled(Vector3.ONE * w_sc)
	(wheels[2] as MeshInstance3D).basis = Basis(Vector3.FORWARD, camber).scaled(Vector3.ONE * w_sc)
	(wheels[3] as MeshInstance3D).basis = Basis(Vector3.FORWARD, -camber).scaled(Vector3.ONE * w_sc)
	(_garage_rig["brake"] as MeshInstance3D).visible = true


func rebuild_car_rigs(cars: Array[CarPhysics]) -> void:
	for rig in car_rigs:
		var n: Node3D = rig["root"]
		n.queue_free()
	car_rigs.clear()

	for c in cars:
		var rig := _create_single_car_rig(
			root_3d,
			c.livery_id,
			c.upg_engine,
			c.upg_aero,
			c.upg_chassis,
			c.upg_nitro,
			c.paint_id,
			c.underglow_id
		)
		(rig["root"] as Node3D).visible = not (garage_mode or dealership_mode)
		car_rigs.append(rig)

	if ghost_mi != null and sim_player_livery_valid(cars):
		for c in cars:
			if c.is_player:
				ghost_mi.mesh = art.car_meshes[c.livery_id % art.car_meshes.size()]
				break


static func sim_player_livery_valid(cars: Array[CarPhysics]) -> bool:
	return not cars.is_empty()


func sync_scene(sim: RaceSim, delta: float, time_sec: float) -> void:
	if dealership_mode:
		_sync_dealership_scene(delta, time_sec)
		return
	if garage_mode:
		_sync_garage_scene(delta, time_sec)
		return

	if car_rigs.size() != sim.cars.size():
		rebuild_car_rigs(sim.cars)

	if searchlight_mi != null and searchlight_mi.visible:
		if _current_biome == "desert":
			searchlight_mi.rotation = Vector3(0.0, 0.0, time_sec * 1.90)
		elif _current_biome == "eclipse":
			searchlight_mi.rotation = Vector3(time_sec * 0.34, time_sec * 0.56, 0.0)
		else:
			searchlight_mi.rotation = Vector3(-0.08, time_sec * 0.55, 0.0)

	var cam_ref := _cam_pos if _cam_initialized else (sim.player.world_pos if sim.player != null else Vector3.ZERO)
	var lod_d2 := 144.0 if (quality_tier == FrameBudget.Tier.SW_PLAYTEST) else 676.0

	for i in range(sim.cars.size()):
		var c := sim.cars[i]
		var rig: Dictionary = car_rigs[i]
		var c_root: Node3D = rig["root"]
		if c.eliminated and c.elim_fade >= 0.99 and not c.is_player:
			c_root.visible = false
			continue
		c_root.visible = not (garage_mode or dealership_mode)
		c_root.transform = Transform3D(c.world_basis, c.world_pos)

		var pivot: Node3D = rig["pivot"]
		pivot.basis = Basis(Vector3.FORWARD, -c.body_roll) * Basis(Vector3.RIGHT, -c.body_pitch)

		var brake_mi: MeshInstance3D = rig["brake"]
		brake_mi.visible = ((c.brake_env > 0.08) or (not sim.race_started)) and not c.eliminated
		if c.eliminated and (rig["underglow"] as MeshInstance3D).visible:
			(rig["underglow"] as MeshInstance3D).visible = false

		var show_flame := ((c.boost_timer > 0.0) or (c.shift_pop_timer > 0.0)) and not c.eliminated
		var flames: Array = rig["flames"]
		if show_flame:
			var f_mat: StandardMaterial3D = rig["flame_mat"]
			var n_lv := int(rig.get("nitro_lv", 0))
			var f_col := Color(2.65, 1.35, 0.30)
			if c.boost_power >= 0.95 or n_lv >= 3:
				f_col = Color(1.65, 0.38, 2.95) if n_lv == 3 else (Color(0.35, 2.45, 2.95) if n_lv >= 4 else Color(0.45, 2.15, 2.85))
			f_mat.albedo_color = f_col
			var nitro_scale := 1.0 + float(n_lv) * 0.13
			var f_len := ((1.15 + 0.35 * sin(time_sec * 58.0)) if c.boost_timer > 0.0 else 0.58) * nitro_scale
			for fmi_v in flames:
				var fmi: MeshInstance3D = fmi_v
				fmi.visible = true
				fmi.scale = Vector3(1.0, 1.0, f_len)
		else:
			for fmi_v in flames:
				(fmi_v as MeshInstance3D).visible = false

		var wheels: Array = rig["wheels"]
		var want_wheel_lod := (not c.is_player) and (c.world_pos.distance_squared_to(cam_ref) > lod_d2)
		if bool(rig["wheel_lod"]) != want_wheel_lod:
			rig["wheel_lod"] = want_wheel_lod
			var target_wm: ArrayMesh = art.wheel_mesh_lod if want_wheel_lod else (rig["wheel_mesh_hi"] as ArrayMesh)
			for w_v in wheels:
				(w_v as MeshInstance3D).mesh = target_wm
		var camber := float(rig.get("camber", 0.0))
		var w_sc := float(rig.get("wheel_scale", 1.0))
		var spin_b := Basis(Vector3.RIGHT, c.wheel_spin_angle)
		var steer_l := (Basis(Vector3.UP, c.front_wheel_steer) * Basis(Vector3.FORWARD, camber) * spin_b).scaled(Vector3.ONE * w_sc)
		var steer_r := (Basis(Vector3.UP, c.front_wheel_steer) * Basis(Vector3.FORWARD, -camber) * spin_b).scaled(Vector3.ONE * w_sc)
		(wheels[0] as MeshInstance3D).basis = steer_l
		(wheels[1] as MeshInstance3D).basis = steer_r
		(wheels[2] as MeshInstance3D).basis = (Basis(Vector3.FORWARD, camber) * spin_b).scaled(Vector3.ONE * w_sc)
		(wheels[3] as MeshInstance3D).basis = (Basis(Vector3.FORWARD, -camber) * spin_b).scaled(Vector3.ONE * w_sc)

	ghost_mi.visible = sim.ghost_active and not preview_orbit
	if sim.ghost_active and not preview_orbit:
		ghost_mi.transform = Transform3D(sim.ghost_basis, sim.ghost_pos + Vector3(0.0, 0.02, 0.0))

	if preview_orbit:
		_update_preview_orbit_camera(sim.track, time_sec)
		return

	var p := sim.player
	if p != null:
		_update_all_car_fx_and_ribbons(sim.cars, p, delta)
		_update_camera(p, sim.track, delta, time_sec)


func _sync_garage_scene(delta: float, time_sec: float) -> void:
	garage_yaw = fposmod(garage_yaw + delta * 0.42, TAU)
	if _garage_turntable != null:
		_garage_turntable.rotation.y = garage_yaw

	if _garage_rev_timer > 0.0:
		_garage_rev_timer = maxf(0.0, _garage_rev_timer - delta)
		if not _garage_rig.is_empty():
			var pivot: Node3D = _garage_rig["pivot"]
			pivot.basis = Basis(Vector3.RIGHT, 0.026 * sin(_garage_rev_timer * 18.0))
			var f_mat: StandardMaterial3D = _garage_rig["flame_mat"]
			var n_lv := int(_garage_rig.get("nitro_lv", 0))
			f_mat.albedo_color = Color(0.35, 2.35, 2.95) if n_lv >= 2 else Color(2.65, 1.45, 0.32)
			var fl_len := (0.95 + 0.35 * sin(time_sec * 64.0)) * (1.0 + float(n_lv) * 0.12)
			for fmi_v in (_garage_rig["flames"] as Array):
				var fmi: MeshInstance3D = fmi_v
				fmi.visible = true
				fmi.scale = Vector3(1.0, 1.0, fl_len)
	elif not _garage_rig.is_empty():
		(_garage_rig["pivot"] as Node3D).basis = Basis.IDENTITY
		for fmi_v in (_garage_rig["flames"] as Array):
			(fmi_v as MeshInstance3D).visible = false

	# Frame rotating Turntable & Supercar 100% unobstructed inside the left showcase stage!
	var bob := sin(time_sec * 0.9) * 0.04
	var cam_p := Vector3(2.64, 2.60 + bob, 10.55)
	var look_p := Vector3(2.64, 0.38, 0.0)
	camera.fov = 44.0
	camera.look_at_from_position(cam_p, look_p, Vector3.UP)
	_cam_initialized = false


func _sync_dealership_scene(delta: float, time_sec: float) -> void:
	dealership_yaw = fposmod(dealership_yaw + delta * 0.36, TAU)
	if _dealership_turntable != null:
		_dealership_turntable.rotation.y = dealership_yaw

	if _dealership_rev_timer > 0.0:
		_dealership_rev_timer = maxf(0.0, _dealership_rev_timer - delta)
		if not _dealership_rig.is_empty():
			var pivot: Node3D = _dealership_rig["pivot"]
			pivot.basis = Basis(Vector3.RIGHT, 0.030 * sin(_dealership_rev_timer * 20.0))
			var f_mat: StandardMaterial3D = _dealership_rig["flame_mat"]
			f_mat.albedo_color = Color(2.75, 1.55, 0.35)
			var fl_len := 1.05 + 0.38 * sin(time_sec * 64.0)
			for fmi_v in (_dealership_rig["flames"] as Array):
				var fmi: MeshInstance3D = fmi_v
				fmi.visible = true
				fmi.scale = Vector3(1.0, 1.0, fl_len)
	elif not _dealership_rig.is_empty():
		(_dealership_rig["pivot"] as Node3D).basis = Basis.IDENTITY
		for fmi_v in (_dealership_rig["flames"] as Array):
			(fmi_v as MeshInstance3D).visible = false

	var bob := sin(time_sec * 0.85) * 0.04
	var cam_p := Vector3(2.64, 2.56 + bob, 10.55)
	var look_p := Vector3(2.64, 0.38, 0.0)
	camera.fov = 44.0
	camera.look_at_from_position(cam_p, look_p, Vector3.UP)
	_cam_initialized = false


func _update_preview_orbit_camera(track: TrackData, time_sec: float) -> void:
	var ps := track.wrap_s(track.start_s - 28.0 + time_sec * 48.0)
	var smp := track.sample_at_s(ps)
	var ahead := track.sample_at_s(ps + 36.0)
	var open_f := 1.0 - clampf(float(smp["tunnel"]) * 3.8, 0.0, 1.0)
	var p_pos: Vector3 = smp["pos"]
	var p_right: Vector3 = smp["right"]
	var p_norm: Vector3 = smp["normal"]
	var sway := sin(time_sec * 0.42) * 4.2 * open_f
	var cam_p := p_pos + p_norm * lerpf(3.1, 7.6, open_f) + p_right * sway
	var look_p := (ahead["pos"] as Vector3) + (ahead["normal"] as Vector3) * lerpf(1.6, 2.5, open_f)
	camera.fov = 55.0
	camera.look_at_from_position(cam_p, look_p, Vector3.UP)
	_cam_pos = cam_p
	_cam_initialized = false


func _resolve_offtrack_dust_tint() -> Color:
	match _current_biome:
		"desert": return Color(0.92, 0.64, 0.38)
		"alpine", "arctic": return Color(0.92, 0.97, 1.00)
		"tropical": return Color(0.94, 0.86, 0.66)
		"volcanic": return Color(0.38, 0.32, 0.30)
		"amalfi": return Color(0.86, 0.78, 0.64)
		_: return Color(0.56, 0.68, 0.46)


func _update_all_car_fx_and_ribbons(all_cars: Array[CarPhysics], p: CarPhysics, delta: float) -> void:
	# 1. Advance HDR Friction Sparks
	for i in range(MAX_SPARKS):
		var sp := _spark_pool[i]
		if not sp.visible:
			continue
		var age := _spark_age[i] + delta
		_spark_age[i] = age
		if age >= _spark_dur[i]:
			sp.visible = false
		else:
			var vel := _spark_vel[i]
			vel.y -= 15.0 * delta
			_spark_vel[i] = vel
			sp.position += vel * delta
			if vel.length_squared() > 0.2:
				sp.look_at(sp.position + vel, Vector3.UP)
			sp.scale = Vector3.ONE * (1.0 - (age / _spark_dur[i]) * 0.65)

	# 2. Advance Soft Tire Drift Smoke & Off-Track Biome Dust/Snow/Sand Puffs
	for i in range(MAX_SMOKE_PUFFS):
		var sm := _smoke_pool[i]
		if not sm.visible:
			continue
		var age := _smoke_age[i] + delta
		_smoke_age[i] = age
		if age >= _smoke_dur[i]:
			sm.visible = false
		else:
			var frac := age / _smoke_dur[i]
			sm.position += _smoke_vel[i] * delta
			sm.scale = Vector3.ONE * lerpf(0.55, 2.35, frac)
			var tc := _smoke_tint[i]
			_smoke_mats[i].albedo_color = Color(tc.r, tc.g, tc.b, (1.0 - frac) * 0.38)

	# 3. Multi-Car Ridge-Racer HDR Taillight Light-Ribbon Trails (Player + Nearby AI Rivals, anchored per car!)
	_rib_accum += delta
	var cam_ref := _cam_pos if _cam_initialized else p.world_pos
	if _rib_accum >= 0.016:
		_rib_accum = 0.0
		for ci in range(mini(all_cars.size(), car_rigs.size())):
			var c := all_cars[ci]
			var rig: Dictionary = car_rigs[ci]
			var rl_arr: PackedVector3Array = rig["rib_l"]
			var rr_arr: PackedVector3Array = rig["rib_r"]
			var rup_arr: PackedVector3Array = rig["rib_up"]
			var rcol_arr: Array = rig["rib_col"]
			var near_cam := c.is_player or (c.world_pos.distance_squared_to(cam_ref) < 12100.0)
			var ribbon_active := (not c.eliminated) and near_cam and (c.is_drifting or (c.boost_timer > 0.0) or (c.speed > (55.0 if c.is_player else 60.0)))
			if ribbon_active:
				var r_drop := float(rig.get("ride_drop", 0.0))
				var tpos: Vector3 = rig.get("taillight_pos", Vector3(0.56, 0.62, 2.18))
				var piv_origin := c.world_pos + c.world_basis * Vector3(0.0, 0.32 - r_drop, 0.0)
				var body_b := c.world_basis * Basis(Vector3.FORWARD, -c.body_roll) * Basis(Vector3.RIGHT, -c.body_pitch)
				var tl_l := piv_origin + body_b * Vector3(-tpos.x, tpos.y - 0.32, tpos.z)
				var tl_r := piv_origin + body_b * Vector3( tpos.x, tpos.y - 0.32, tpos.z)
				var r_col := Color(2.2, 0.16, 0.42, 0.62 if c.is_player else 0.50)
				var tier := c.get_drift_tier()
				if c.boost_timer > 0.0:
					if c.upg_nitro >= 3:
						r_col = Color(1.65, 0.32, 2.85, 0.84) if c.upg_nitro == 3 else Color(0.28, 2.35, 2.85, 0.88)
					else:
						r_col = Color(0.35, 1.95, 2.65, 0.78) if c.boost_power >= 0.95 else Color(2.55, 1.35, 0.25, 0.74)
				elif tier >= 3:
					r_col = Color(2.45, 0.22, 1.55, 0.72)
				elif tier == 2:
					r_col = Color(2.45, 1.45, 0.20, 0.68)
				elif tier == 1:
					r_col = Color(0.32, 1.85, 2.45, 0.66)

				rl_arr.append(tl_l)
				rr_arr.append(tl_r)
				rup_arr.append(c.track_normal)
				rcol_arr.append(r_col)
				var cap_nodes := MAX_RIBBON_NODES if c.is_player else 20
				if rl_arr.size() > cap_nodes:
					rl_arr.remove_at(0)
					rr_arr.remove_at(0)
					rup_arr.remove_at(0)
					rcol_arr.remove_at(0)
			elif rl_arr.size() > 0:
				rl_arr.remove_at(0)
				rr_arr.remove_at(0)
				rup_arr.remove_at(0)
				rcol_arr.remove_at(0)
			rig["rib_l"] = rl_arr
			rig["rib_r"] = rr_arr
			rig["rib_up"] = rup_arr
		_rebuild_multi_car_ribbon_mesh()

	# 4. Persistent Twin Rubber Tarmac Skidmarks (Player + Visible Drifting AI Rivals, anchored to real rear track & wheelbase!)
	var skid_dirty := false
	for ci in range(mini(all_cars.size(), car_rigs.size())):
		var c := all_cars[ci]
		var rig: Dictionary = car_rigs[ci]
		var near_skid := c.is_player or (c.world_pos.distance_squared_to(cam_ref) < 8100.0)
		var laying_skid := (not c.eliminated) and near_skid and (c.is_drifting or (c.brake_env > 0.72 and c.speed > 20.0)) and c.surface != CarPhysics.SURFACE_OFFTRACK
		if laying_skid:
			var skid_h := 0.095 if c.surface == CarPhysics.SURFACE_KERB else 0.048
			var rtx := float(rig.get("rear_tire_x", 0.82))
			var rtz := float(rig.get("rear_tire_z", 1.28))
			var rl := c.world_pos + c.world_basis * Vector3(-rtx, skid_h, rtz)
			var rr := c.world_pos + c.world_basis * Vector3( rtx, skid_h, rtz)
			if bool(rig.get("has_prev_skid", false)):
				var prev_l: Vector3 = rig["prev_skid_l"]
				var prev_r: Vector3 = rig["prev_skid_r"]
				var d := rl.distance_to(prev_l)
				if d >= 1.15 and d < 12.0:
					_skid_l0[_skid_cursor] = prev_l
					_skid_l1[_skid_cursor] = rl
					_skid_r0[_skid_cursor] = prev_r
					_skid_r1[_skid_cursor] = rr
					_skid_cursor = (_skid_cursor + 1) % MAX_SKID_SEGMENTS
					_skid_count = mini(_skid_count + 1, MAX_SKID_SEGMENTS)
					rig["prev_skid_l"] = rl
					rig["prev_skid_r"] = rr
					skid_dirty = true
			else:
				rig["prev_skid_l"] = rl
				rig["prev_skid_r"] = rr
				rig["has_prev_skid"] = true
		else:
			rig["has_prev_skid"] = false
	if skid_dirty:
		_rebuild_skid_mesh()

	if (quality_tier == FrameBudget.Tier.SAVER_480P or quality_tier == FrameBudget.Tier.SW_PLAYTEST) and p.wall_hit_impulse < 0.2:
		return

	# 5. Tire Drift Smoke + Biome Off-Track Turf/Sand/Snow Rooster-Tail Dust (Player + Drifting AI Rivals!)
	_smoke_emit_cd = maxf(0.0, _smoke_emit_cd - delta)
	if _smoke_emit_cd <= 0.0:
		var emitted_smoke := false
		var dust_col := _resolve_offtrack_dust_tint()
		for ci in range(mini(all_cars.size(), car_rigs.size())):
			var c := all_cars[ci]
			if c.eliminated or (not c.is_player and c.world_pos.distance_squared_to(cam_ref) > 6400.0):
				continue
			var rig: Dictionary = car_rigs[ci]
			var rtx := float(rig.get("rear_tire_x", 0.82))
			var rtz := float(rig.get("rear_tire_z", 1.28)) + 0.16
			if c.surface == CarPhysics.SURFACE_OFFTRACK and absf(c.speed) > 14.0:
				for sx_s: float in [-rtx, rtx]:
					_emit_smoke(
						c.world_pos + c.world_basis * Vector3(sx_s, 0.20, rtz),
						c.track_normal * _rng.randf_range(1.1, 2.4) + c.world_basis.x * _rng.randf_range(-1.3, 1.3),
						dust_col
					)
				emitted_smoke = true
			elif c.is_drifting and c.speed > 22.0 and c.surface != CarPhysics.SURFACE_OFFTRACK:
				for sx_s: float in [-rtx, rtx]:
					_emit_smoke(
						c.world_pos + c.world_basis * Vector3(sx_s, 0.22, rtz),
						c.track_normal * _rng.randf_range(0.8, 1.8) + c.world_basis.x * _rng.randf_range(-1.2, 1.2),
						Color(0.98, 0.86, 0.88)
					)
				emitted_smoke = true
		if emitted_smoke:
			_smoke_emit_cd = 0.036

	_spark_emit_cd = maxf(0.0, _spark_emit_cd - delta)
	if _spark_emit_cd > 0.0:
		return

	for ci in range(mini(all_cars.size(), car_rigs.size())):
		var c := all_cars[ci]
		if c.eliminated or (not c.is_player and c.world_pos.distance_squared_to(cam_ref) > 5625.0):
			continue
		var rig: Dictionary = car_rigs[ci]
		var rtx := float(rig.get("rear_tire_x", 0.82))
		var rtz := float(rig.get("rear_tire_z", 1.28)) + 0.14
		var tier_sp := c.get_drift_tier()
		if c.wall_hit_impulse > 0.25:
			_spark_emit_cd = 0.020
			var side_w := 1.0 if c.lateral >= 0.0 else -1.0
			_emit_spark(
				c.world_pos + c.world_basis * Vector3(side_w * (rtx + 0.10), 0.46, 0.2),
				c.track_normal * 4.8 - c.track_forward * (c.speed * 0.25),
				Color(2.6, 1.9, 0.45), 0.22
			)
		elif c.is_drifting and c.speed > 20.0:
			_spark_emit_cd = 0.024
			var sp_col := Color(2.2, 1.5, 0.45)
			if tier_sp == 1:
				sp_col = Color(0.35, 1.95, 2.55)
			elif tier_sp == 2:
				sp_col = Color(2.55, 1.55, 0.22)
			elif tier_sp >= 3:
				sp_col = Color(2.55, 0.28, 1.65)
			for sx: float in [-rtx, rtx]:
				_emit_spark(
					c.world_pos + c.world_basis * Vector3(sx, 0.14, rtz),
					c.track_normal * _rng.randf_range(1.5, 3.6) + c.world_basis.x * _rng.randf_range(-2.4, 2.4),
					sp_col, 0.20
				)


func _emit_spark(pos: Vector3, vel: Vector3, col: Color, dur: float) -> void:
	var idx := _spark_cursor
	_spark_cursor = (_spark_cursor + 1) % MAX_SPARKS
	var mi := _spark_pool[idx]
	mi.position = pos
	mi.scale = Vector3.ONE
	mi.visible = true
	_spark_mats[idx].albedo_color = col
	_spark_vel[idx] = vel
	_spark_age[idx] = 0.0
	_spark_dur[idx] = dur


func _emit_smoke(pos: Vector3, vel: Vector3, tint: Color = Color(0.98, 0.84, 0.86)) -> void:
	var idx := _smoke_cursor
	_smoke_cursor = (_smoke_cursor + 1) % MAX_SMOKE_PUFFS
	var mi := _smoke_pool[idx]
	mi.position = pos
	mi.scale = Vector3.ONE * 0.55
	mi.visible = true
	_smoke_vel[idx] = vel
	_smoke_tint[idx] = tint
	_smoke_age[idx] = 0.0
	_smoke_dur[idx] = _rng.randf_range(0.36, 0.52)


func _rebuild_multi_car_ribbon_mesh() -> void:
	_ribbon_mesh.clear_surfaces()
	var started := false
	for rig in car_rigs:
		var rl_arr: PackedVector3Array = rig.get("rib_l", PackedVector3Array())
		var n := rl_arr.size()
		if n < 2:
			continue
		var rr_arr: PackedVector3Array = rig["rib_r"]
		var rup_arr: PackedVector3Array = rig["rib_up"]
		var rcol_arr: Array = rig["rib_col"]
		for i in range(n - 1):
			var f0 := float(i) / float(n - 1)
			var f1 := float(i + 1) / float(n - 1)
			var hw0 := 0.015 + f0 * 0.055
			var hw1 := 0.015 + f1 * 0.055
			var c0: Color = rcol_arr[i]; c0.a *= f0 * f0
			var c1: Color = rcol_arr[i + 1]; c1.a *= f1 * f1
			var u0 := rup_arr[i] * hw0
			var u1 := rup_arr[i + 1] * hw1

			for strip_arr in [rl_arr, rr_arr]:
				var p0: Vector3 = strip_arr[i]
				var p1: Vector3 = strip_arr[i + 1]
				if p0.distance_squared_to(p1) > 36.0 or p0.distance_squared_to(p1) < 0.0001:
					continue
				if not started:
					_ribbon_mesh.surface_begin(Mesh.PRIMITIVE_TRIANGLES)
					started = true
				var a := p0 - u0; var b := p0 + u0
				var c := p1 + u1; var d := p1 - u1
				_ribbon_mesh.surface_set_color(c0); _ribbon_mesh.surface_add_vertex(a)
				_ribbon_mesh.surface_set_color(c0); _ribbon_mesh.surface_add_vertex(b)
				_ribbon_mesh.surface_set_color(c1); _ribbon_mesh.surface_add_vertex(c)
				_ribbon_mesh.surface_set_color(c0); _ribbon_mesh.surface_add_vertex(a)
				_ribbon_mesh.surface_set_color(c1); _ribbon_mesh.surface_add_vertex(c)
				_ribbon_mesh.surface_set_color(c1); _ribbon_mesh.surface_add_vertex(d)
	if started:
		_ribbon_mesh.surface_end()


func _rebuild_ribbon_mesh() -> void:
	_ribbon_mesh.clear_surfaces()
	var n := _rib_l.size()
	if n < 2:
		return
	var started := false
	for i in range(n - 1):
		var f0 := float(i) / float(n - 1)
		var f1 := float(i + 1) / float(n - 1)
		var hw0 := 0.015 + f0 * 0.055
		var hw1 := 0.015 + f1 * 0.055
		var c0 := _rib_col[i]; c0.a *= f0 * f0
		var c1 := _rib_col[i + 1]; c1.a *= f1 * f1
		var u0 := _rib_up[i] * hw0
		var u1 := _rib_up[i + 1] * hw1

		for strip_arr in [_rib_l, _rib_r]:
			var p0: Vector3 = strip_arr[i]
			var p1: Vector3 = strip_arr[i + 1]
			if p0.distance_squared_to(p1) > 36.0 or p0.distance_squared_to(p1) < 0.0001:
				continue
			if not started:
				_ribbon_mesh.surface_begin(Mesh.PRIMITIVE_TRIANGLES)
				started = true
			var a := p0 - u0; var b := p0 + u0
			var c := p1 + u1; var d := p1 - u1
			_ribbon_mesh.surface_set_color(c0); _ribbon_mesh.surface_add_vertex(a)
			_ribbon_mesh.surface_set_color(c0); _ribbon_mesh.surface_add_vertex(b)
			_ribbon_mesh.surface_set_color(c1); _ribbon_mesh.surface_add_vertex(c)
			_ribbon_mesh.surface_set_color(c0); _ribbon_mesh.surface_add_vertex(a)
			_ribbon_mesh.surface_set_color(c1); _ribbon_mesh.surface_add_vertex(c)
			_ribbon_mesh.surface_set_color(c1); _ribbon_mesh.surface_add_vertex(d)
	if started:
		_ribbon_mesh.surface_end()


func _rebuild_skid_mesh() -> void:
	_skid_mesh.clear_surfaces()
	if _skid_count <= 0:
		return
	var started := false
	var half_w := 0.15
	for k in range(_skid_count):
		var slot := (_skid_cursor - 1 - k + MAX_SKID_SEGMENTS) % MAX_SKID_SEGMENTS
		var age_fade := 1.0 - (float(k) / float(MAX_SKID_SEGMENTS))
		var sc := Color(0.04, 0.05, 0.09, 0.76 * age_fade)
		started = _add_skid_strip(_skid_l0[slot], _skid_l1[slot], half_w, sc, started)
		started = _add_skid_strip(_skid_r0[slot], _skid_r1[slot], half_w, sc, started)
	if started:
		_skid_mesh.surface_end()


func _add_skid_strip(p0: Vector3, p1: Vector3, hw: float, col: Color, started: bool) -> bool:
	var dir := p1 - p0
	if dir.length_squared() < 0.001:
		return started
	if not started:
		_skid_mesh.surface_begin(Mesh.PRIMITIVE_TRIANGLES)
		started = true
	var side := dir.cross(Vector3.UP).normalized() * hw
	var a := p0 - side; var b := p0 + side
	var c := p1 + side; var d := p1 - side
	_skid_mesh.surface_set_color(col)
	_skid_mesh.surface_add_vertex(a); _skid_mesh.surface_add_vertex(b); _skid_mesh.surface_add_vertex(c)
	_skid_mesh.surface_add_vertex(a); _skid_mesh.surface_add_vertex(c); _skid_mesh.surface_add_vertex(d)
	return started


func _update_camera(p: CarPhysics, track: TrackData, delta: float, time_sec: float) -> void:
	_cam_shake = maxf(_cam_shake, maxf(p.wall_hit_impulse * 0.22, p.bump_impulse * 0.16))
	_cam_shake = move_toward(_cam_shake, 0.0, delta * 0.85)
	var jitter := Vector3(
		sin(time_sec * 59.0) * _cam_shake,
		cos(time_sec * 67.0) * _cam_shake * 0.7 + p.kerb_bounce * 0.35,
		0.0
	)

	var spd_norm := clampf(p.speed / 70.0, 0.0, 1.15)
	var target_fov := 51.0 + spd_norm * 8.0 + (4.8 if p.boost_timer > 0.0 else 0.0)
	camera.fov = lerpf(camera.fov, target_fov, clampf(delta * 7.5, 0.0, 1.0))

	if camera_mode == 1:
		var hc: Vector3 = CarCatalog.get_car(p.livery_id).get("hood_cam", Vector3(0.0, 0.88, -1.22))
		var hood_pos := p.world_pos + p.world_basis * hc + jitter * 0.5
		var hood_look := p.world_pos + p.world_basis * Vector3(0.0, hc.y - 0.10, -28.0)
		camera.look_at_from_position(hood_pos, hood_look, p.track_normal)
		_cam_initialized = false
		return

	var ribbon_basis := Basis(p.track_right, p.track_normal, -p.track_forward).orthonormalized()
	var desired_cam_yaw := -(p.rel_yaw + p.drift_slip * 0.26)
	if not _cam_initialized:
		_cam_travel_yaw = desired_cam_yaw
	else:
		_cam_travel_yaw = lerp_angle(_cam_travel_yaw, desired_cam_yaw, clampf(delta * 8.5, 0.0, 1.0))

	var travel_basis := ribbon_basis * Basis(Vector3.UP, _cam_travel_yaw)
	var rev_pull := clampf((-p.speed - 1.5) / 8.0, 0.0, 1.0)
	var cam_dist := 6.30 - p.brake_env * 0.36 + (0.65 if p.boost_timer > 0.0 else 0.0) + rev_pull * 0.85
	var cam_height := 2.20 + rev_pull * 0.68
	var desired_pos := p.world_pos - (-travel_basis.z) * cam_dist + p.track_normal * cam_height

	var ahead_smp := track.sample_at_s(p.s + 16.0)
	var ahead_road_y: float = (ahead_smp["pos"] as Vector3).y
	var look_target := p.world_pos + (-travel_basis.z) * 14.5 + p.track_normal * 1.14
	look_target.y = lerpf(look_target.y, ahead_road_y + 1.18, 0.45)

	if not _cam_initialized:
		_cam_pos = desired_pos
		_cam_look = look_target
		_cam_initialized = true
	else:
		_cam_pos = _cam_pos.lerp(desired_pos, clampf(delta * 14.5, 0.0, 1.0))
		_cam_look = _cam_look.lerp(look_target, clampf(delta * 16.0, 0.0, 1.0))

	var up_hint := p.track_normal.lerp(Vector3.UP, 0.55).normalized()
	camera.look_at_from_position(_cam_pos + jitter, _cam_look, up_hint)
