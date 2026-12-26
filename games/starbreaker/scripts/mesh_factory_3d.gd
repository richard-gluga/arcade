class_name MeshFactory3D
extends RefCounted

## Builds the fleet, bosses, structures, panel maps and effects in parallel.
## A single indexed surface carries four finishes in the vertex alpha channel.

const SURF_ARMOR: int = 0
const SURF_FRAME: int = 1
const SURF_GLASS: int = 2
const SURF_GLOW: int = 3
const SURF_COUNT: int = 4

var meshes: Dictionary = {}
var enemy_keys: Array[String] = []
var mat_airframe: ShaderMaterial
var mat_holo: StandardMaterial3D

var tex_panel_albedo: ImageTexture
var tex_panel_normal: ImageTexture
var tex_flare_soft: ImageTexture
var tex_plasma_orb: ImageTexture
var tex_beam_core: ImageTexture

var _jobs: Array[String] = []
var _job_results: Array = []
var _ico_template_verts: PackedVector3Array = PackedVector3Array()
var _ico_template_tris: PackedInt32Array = PackedInt32Array()


class _SurfBuf extends RefCounted:
	var verts: PackedVector3Array = PackedVector3Array()
	var norms: PackedVector3Array = PackedVector3Array()
	var uvs: PackedVector2Array = PackedVector2Array()
	var cols: PackedColorArray = PackedColorArray()
	var indices: PackedInt32Array = PackedInt32Array()


func build_all() -> void:
	_build_geodesic_template(3) # 1,280-triangle smooth sphere template
	_synthesize_pbr_and_vfx_textures()
	_setup_shared_pbr_materials()

	enemy_keys.clear()
	for i in 23:
		enemy_keys.append("enemy_%d" % i)
	_jobs = [
		"player_0", "player_1", "player_2", "drone",
		"enemy_0", "viper_lead", "viper_flank", "enemy_1", "enemy_2", "enemy_3", "enemy_4", "enemy_5", "enemy_6",
		"enemy_7", "enemy_8", "enemy_9", "enemy_10", "enemy_11",
		"enemy_12", "enemy_13", "enemy_14", "enemy_15", "enemy_16", "enemy_17", "enemy_18", "enemy_19",
		"enemy_20", "enemy_21", "enemy_22",
		"prop_gantry", "pickup_crystal", "glaive_blade", "carrier_deck",
		"boss_0", "boss_1", "boss_2", "boss_3", "boss_4", "boss_5", "boss_6", "boss_7", "boss_8", "boss_9",
		"wing_0", "wing_1", "wing_2", "wing_3", "wing_4", "wing_5", "wing_6", "wing_7", "wing_8", "wing_9",
		"boss_ring",
		"canyon_0", "canyon_1", "canyon_2", "canyon_3", "canyon_4",
		"canyon_5", "canyon_6", "canyon_7", "canyon_8", "canyon_9",
	]
	_job_results.resize(_jobs.size())

	var gid := WorkerThreadPool.add_group_task(_build_mesh_worker, _jobs.size(), -1, true, "Starbreaker3DMeshBake")
	WorkerThreadPool.wait_for_group_task_completion(gid)

	meshes.clear()
	for i in range(_jobs.size()):
		var surfs: Array = _job_results[i]
		var st := SurfaceTool.new()
		st.begin(Mesh.PRIMITIVE_TRIANGLES)
		var offset := 0
		for finish in range(SURF_COUNT):
			var sb: _SurfBuf = surfs[finish]
			for vertex in sb.verts.size():
				var c := sb.cols[vertex]
				# Pack the finish into the unused alpha channel. Preserve the
				# hue of emissive colors when encoding to normalized bytes.
				if finish == SURF_GLOW:
					c /= maxf(1.0, maxf(c.r, maxf(c.g, c.b)))
				c.a = float(finish) / 3.0
				st.set_color(c)
				st.set_normal(sb.norms[vertex])
				st.set_uv(sb.uvs[vertex])
				st.add_vertex(sb.verts[vertex])
			for index in sb.indices:
				st.add_index(offset + index)
			offset += sb.verts.size()
		st.generate_tangents()
		st.set_material(mat_airframe)
		meshes[_jobs[i]] = st.commit()
	_job_results.clear()


func get_mesh(key: String) -> ArrayMesh:
	return meshes.get(key, null)


# ==============================================================================
# High-Resolution 512x512 Aerospace Micro-Normal Map & 256x256 HDR VFX Textures
# ==============================================================================

func _synthesize_pbr_and_vfx_textures() -> void:
	# 1. 512x512 Tileable Aerospace Micro-Plating Albedo & Normal Map (rivets, hull seams, brushed grain)
	var sz := 512
	var alb_img := Image.create(sz, sz, true, Image.FORMAT_RGBA8)
	var nrm_img := Image.create(sz, sz, true, Image.FORMAT_RGBA8)
	var hmap := PackedFloat32Array()
	hmap.resize(sz * sz)

	var inv := 1.0 / float(sz)
	for y in range(sz):
		var v := float(y) * inv
		for x in range(sz):
			var u := float(x) * inv
			# Ultra-fine hairline aerospace panel seams + micro-rivets + silky brushed titanium sheen (zero blocky checkerboard!)
			var g1x := absf(fposmod(u * 6.0, 1.0) - 0.5)
			var g1y := absf(fposmod(v * 6.0, 1.0) - 0.5)
			var seam_major := 1.0 - smoothstep(0.464, 0.496, maxf(g1x, g1y))

			var g2x := absf(fposmod(u * 12.0 + 0.25, 1.0) - 0.5)
			var g2y := absf(fposmod(v * 12.0, 1.0) - 0.5)
			var seam_minor := (1.0 - smoothstep(0.485, 0.498, maxf(g2x, g2y))) * 0.45

			var riv_u := fposmod(u * 48.0, 1.0) - 0.5
			var riv_v := fposmod(v * 48.0, 1.0) - 0.5
			var near_edge := (1.0 - smoothstep(0.025, 0.06, absf(g1x - 0.44))) + (1.0 - smoothstep(0.025, 0.06, absf(g1y - 0.44)))
			var rivet := (1.0 - smoothstep(0.08, 0.18, sqrt(riv_u * riv_u + riv_v * riv_v))) * clampf(near_edge, 0.0, 1.0) * 0.12

			var brush := sin(v * 420.0) * 0.012
			var h := 0.55 - (1.0 - seam_major) * 0.28 - (1.0 - seam_minor) * 0.12 + rivet + brush
			hmap[y * sz + x] = h

			var shade := clampf(0.99 - (1.0 - seam_major) * 0.29 - (1.0 - seam_minor) * 0.12 + rivet * 0.12 + brush, 0.46, 1.0)
			alb_img.set_pixel(x, y, Color(shade, shade, minf(1.0, shade * 1.01), 1.0))

	var strength := 2.4
	for y in range(sz):
		var ym := (y - 1 + sz) % sz
		var yp := (y + 1) % sz
		for x in range(sz):
			var xm := (x - 1 + sz) % sz
			var xp := (x + 1) % sz
			var dx := (hmap[y * sz + xm] - hmap[y * sz + xp]) * strength
			var dy := (hmap[ym * sz + x] - hmap[yp * sz + x]) * strength
			var n := Vector3(dx, dy, 1.0).normalized()
			nrm_img.set_pixel(x, y, Color(n.x * 0.5 + 0.5, n.y * 0.5 + 0.5, n.z * 0.5 + 0.5, 1.0))

	alb_img.generate_mipmaps()
	nrm_img.generate_mipmaps()
	tex_panel_albedo = ImageTexture.create_from_image(alb_img)
	tex_panel_normal = ImageTexture.create_from_image(nrm_img)

	# 2. 256x256 Supersampled Volumetric HDR Plasma Orb & Soft Radial Flare Textures
	var fsz := 256
	var flare_img := Image.create(fsz, fsz, true, Image.FORMAT_RGBA8)
	var orb_img := Image.create(fsz, fsz, true, Image.FORMAT_RGBA8)
	var c := Vector2(128.0, 128.0)
	for y in range(fsz):
		for x in range(fsz):
			var p := (Vector2(float(x) + 0.5, float(y) + 0.5) - c) / 128.0
			var r := p.length()
			var soft := pow(clampf(1.0 - r, 0.0, 1.0), 2.4)
			var cross := exp(-absf(p.x) * 16.0) * exp(-r * 2.4) * 0.45 + exp(-absf(p.y) * 16.0) * exp(-r * 2.4) * 0.45
			var fa := clampf(soft + cross, 0.0, 1.0)
			flare_img.set_pixel(x, y, Color(1.0, 1.0, 1.0, fa))

			# High-contrast volumetric danmaku/plasma sphere: crisp hot white core + glowing energy rim + soft halo
			var core := smoothstep(0.42, 0.06, r)
			var body := smoothstep(0.68, 0.34, r)
			var rim := exp(-absf(r - 0.52) * 18.0) * 0.55
			var halo := pow(clampf(1.0 - r, 0.0, 1.0), 3.2) * 0.55
			var lum := clampf(0.45 + core * 0.55 + rim * 0.35, 0.0, 1.0)
			var oa := clampf(body * 0.92 + halo + rim * 0.4, 0.0, 1.0)
			orb_img.set_pixel(x, y, Color(lum, lum, lum, oa))

	flare_img.generate_mipmaps()
	orb_img.generate_mipmaps()
	tex_flare_soft = ImageTexture.create_from_image(flare_img)
	tex_plasma_orb = ImageTexture.create_from_image(orb_img)

	# 3. 256x64 Smooth Volumetric Energy Beam / Bolt Texture
	var b_img := Image.create(256, 64, true, Image.FORMAT_RGBA8)
	for y in range(64):
		var ny := absf((float(y) + 0.5) / 32.0 - 1.0)
		var profile_y := exp(-ny * ny * 5.2)
		var core_y := smoothstep(0.32, 0.0, ny)
		for x in range(256):
			var nx := (float(x) + 0.5) / 256.0
			var tip_fade := smoothstep(0.0, 0.14, nx) * smoothstep(1.0, 0.78, nx)
			var a := clampf(profile_y * tip_fade, 0.0, 1.0)
			var br := clampf(0.55 + core_y * 0.45, 0.0, 1.0)
			b_img.set_pixel(x, y, Color(br, br, br, a))
	b_img.generate_mipmaps()
	tex_beam_core = ImageTexture.create_from_image(b_img)


func _setup_shared_pbr_materials() -> void:
	mat_airframe = ShaderMaterial.new()
	mat_airframe.shader = preload("res://shaders/airframe.gdshader")
	mat_airframe.set_shader_parameter("panels", tex_panel_albedo)
	mat_airframe.set_shader_parameter("relief", tex_panel_normal)

	mat_holo = StandardMaterial3D.new()
	mat_holo.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat_holo.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat_holo.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
	mat_holo.albedo_color = Color(1.35, 0.55, 2.15, 0.52)
	mat_holo.cull_mode = BaseMaterial3D.CULL_DISABLED


# ==============================================================================
# High-Polygon Parametric 3D Geometry Primitives (Lofted Fuselages, NACA Airfoils,
# Multi-Stage Jet Nozzles, Smooth Torus Rings & Subdivided Geodesic Spheres)
# ==============================================================================

func _build_geodesic_template(subdivisions: int) -> void:
	var t := (1.0 + sqrt(5.0)) * 0.5
	var v: Array[Vector3] = [
		Vector3(-1,  t,  0).normalized(), Vector3( 1,  t,  0).normalized(),
		Vector3(-1, -t,  0).normalized(), Vector3( 1, -t,  0).normalized(),
		Vector3( 0, -1,  t).normalized(), Vector3( 0,  1,  t).normalized(),
		Vector3( 0, -1, -t).normalized(), Vector3( 0,  1, -t).normalized(),
		Vector3( t,  0, -1).normalized(), Vector3( t,  0,  1).normalized(),
		Vector3(-t,  0, -1).normalized(), Vector3(-t,  0,  1).normalized(),
	]
	var tris: Array[int] = [
		0,11,5, 0,5,1, 0,1,7, 0,7,10, 0,10,11,
		1,5,9, 5,11,4, 11,10,2, 10,7,6, 7,1,8,
		3,9,4, 3,4,2, 3,2,6, 3,6,8, 3,8,9,
		4,9,5, 2,4,11, 6,2,10, 8,6,7, 9,8,1,
	]

	for _sub in range(subdivisions):
		var mid_cache: Dictionary = {}
		var new_tris: Array[int] = []
		var tri_count := tris.size() / 3
		for ti in range(tri_count):
			var i0 := tris[ti * 3]
			var i1 := tris[ti * 3 + 1]
			var i2 := tris[ti * 3 + 2]
			var a := _get_ico_mid(i0, i1, v, mid_cache)
			var b := _get_ico_mid(i1, i2, v, mid_cache)
			var c_m := _get_ico_mid(i2, i0, v, mid_cache)
			new_tris.append_array([i0, a, c_m, i1, b, a, i2, c_m, b, a, b, c_m])
		tris = new_tris

	_ico_template_verts.resize(v.size())
	for i in range(v.size()):
		_ico_template_verts[i] = v[i]
	_ico_template_tris.resize(tris.size())
	for i in range(tris.size()):
		_ico_template_tris[i] = tris[i]


func _get_ico_mid(a: int, b: int, verts: Array[Vector3], cache: Dictionary) -> int:
	var lo := mini(a, b)
	var hi := maxi(a, b)
	var key := (lo << 16) | hi
	if cache.has(key):
		return int(cache[key])
	var mid := ((verts[a] + verts[b]) * 0.5).normalized()
	var idx := verts.size()
	verts.append(mid)
	cache[key] = idx
	return idx


static func _spow(val: float, p: float) -> float:
	return signf(val) * pow(absf(val), p)


## Smooth-shaded lofted 3D fuselage / nacelle / hull along local Y axis (or transformed by `xf`).
## `stations`: Array of [y_pos, half_width_x, half_depth_z, z_center_offset, chine_power]
static func _add_lofted_hull(sb: _SurfBuf, xf: Transform3D, stations: Array, radial_segs: int, col_top: Color, col_belly: Color) -> void:
	var rings := stations.size()
	if rings < 2:
		return
	var base_v := sb.verts.size()
	var ring_stride := radial_segs + 1

	# Build vertices across all rings
	var local_pts: Array[Vector3] = []
	local_pts.resize(rings * ring_stride)

	for r_i in range(rings):
		var st: Array = stations[r_i]
		var py: float = float(st[0])
		var rx: float = maxf(0.002, float(st[1]))
		var rz: float = maxf(0.002, float(st[2]))
		var cz: float = float(st[3])
		var p_exp: float = float(st[4])
		for s_i in range(ring_stride):
			var ang := (float(s_i) / float(radial_segs)) * TAU
			var cx := _spow(cos(ang), p_exp) * rx
			var sz_v := _spow(sin(ang), p_exp)
			# Slightly flatter belly & sculpted dorsal deck for authentic fighter aerodynamics
			var zz := cz + sz_v * (rz if sz_v >= 0.0 else rz * 0.76)
			local_pts[r_i * ring_stride + s_i] = xf * Vector3(cx, py, zz)

	# Compute smooth area-weighted vertex normals across the lofted grid
	var smooth_n: Array[Vector3] = []
	smooth_n.resize(rings * ring_stride)
	for k in range(smooth_n.size()):
		smooth_n[k] = Vector3.ZERO

	var flip_winding := (float(stations[rings - 1][0]) < float(stations[0][0]))
	if xf.basis.determinant() < 0.0:
		flip_winding = not flip_winding

	for r_i in range(rings - 1):
		for s_i in range(radial_segs):
			var i00 := r_i * ring_stride + s_i
			var i10 := r_i * ring_stride + s_i + 1
			var i01 := (r_i + 1) * ring_stride + s_i
			var i11 := (r_i + 1) * ring_stride + s_i + 1
			var p00 := local_pts[i00]
			var p10 := local_pts[i10]
			var p01 := local_pts[i01]
			var p11 := local_pts[i11]
			var n1 := (p01 - p00).cross(p10 - p00)
			var n2 := (p01 - p10).cross(p11 - p10)
			if flip_winding:
				n1 = -n1
				n2 = -n2
			smooth_n[i00] += n1
			smooth_n[i10] += n1 + n2
			smooth_n[i01] += n1 + n2
			smooth_n[i11] += n2

	# Weld seam normal between s_i == 0 and s_i == radial_segs
	for r_i in range(rings):
		var i_first := r_i * ring_stride
		var i_last := r_i * ring_stride + radial_segs
		var merged := smooth_n[i_first] + smooth_n[i_last]
		smooth_n[i_first] = merged
		smooth_n[i_last] = merged

	for r_i in range(rings):
		var v_uv := float(r_i) / float(rings - 1)
		for s_i in range(ring_stride):
			var idx := r_i * ring_stride + s_i
			var u_uv := float(s_i) / float(radial_segs)
			var ang := u_uv * TAU
			var dorsal_blend := clampf(sin(ang) * 0.5 + 0.5, 0.0, 1.0)
			var nrm := smooth_n[idx]
			if nrm.length_squared() < 1e-8:
				nrm = Vector3.BACK
			else:
				nrm = nrm.normalized()
			sb.verts.append(local_pts[idx])
			sb.norms.append(nrm)
			sb.uvs.append(Vector2(u_uv * 2.0, v_uv * 2.5))
			sb.cols.append(col_belly.lerp(col_top, dorsal_blend))

	for r_i in range(rings - 1):
		for s_i in range(radial_segs):
			var a := base_v + r_i * ring_stride + s_i
			var b := a + 1
			var c_i := base_v + (r_i + 1) * ring_stride + s_i
			var d := c_i + 1
			# Godot treats clockwise triangles as front faces.
			if flip_winding:
				sb.indices.append_array([a, c_i, b, b, c_i, d])
			else:
				sb.indices.append_array([a, b, c_i, b, d, c_i])


## Smooth NACA-Airfoil Swept 3D Wing (mirrored automatically when `mirror_x = true`)
static func _add_swept_wing(
	sb: _SurfBuf,
	root_pos: Vector3,
	tip_pos: Vector3,
	root_chord: float,
	tip_chord: float,
	root_thick: float,
	tip_thick: float,
	col_root: Color,
	col_tip: Color,
	mirror_x: bool = true,
	span_segs: int = 12,
	profile_segs: int = 16
) -> void:
	var sides: Array[float] = [1.0]
	if mirror_x:
		sides.append(-1.0)
	for side: float in sides:
		var r_p := Vector3(root_pos.x * side, root_pos.y, root_pos.z)
		var t_p := Vector3(tip_pos.x * side, tip_pos.y, tip_pos.z)
		var rings := span_segs + 1
		var stride := profile_segs + 1
		var base_v := sb.verts.size()
		var pts: Array[Vector3] = []
		pts.resize(rings * stride)

		for sp_i in range(rings):
			var f := float(sp_i) / float(span_segs)
			var orig := r_p.lerp(t_p, f)
			var chord := lerpf(root_chord, tip_chord, f)
			var thick := lerpf(root_thick, tip_thick, f) * (0.18 if sp_i == span_segs else 1.0)
			for pr_i in range(stride):
				var th := (float(pr_i) / float(profile_segs)) * TAU
				# Teardrop NACA airfoil: rounded nose (+Y forward for player, -Y for enemy via chord sign), sharp trailing edge
				var u_c := 0.5 * (1.0 - cos(th)) # 0 at leading edge, 1 at trailing edge
				var naca_t := 5.0 * (0.2969 * sqrt(maxf(u_c, 0.0001)) - 0.1260 * u_c - 0.3516 * u_c * u_c + 0.2843 * u_c * u_c * u_c - 0.1015 * u_c * u_c * u_c * u_c)
				var z_sign := 1.0 if th <= PI else -1.0
				var local_y := (0.42 - u_c) * chord
				var local_z := z_sign * naca_t * thick
				pts[sp_i * stride + pr_i] = orig + Vector3(0.0, local_y, local_z)

		var sn: Array[Vector3] = []
		sn.resize(pts.size())
		for k in range(sn.size()):
			sn[k] = Vector3.ZERO

		var flip_wing := ((t_p.x - r_p.x) * root_chord > 0.0)

		for sp_i in range(span_segs):
			for pr_i in range(profile_segs):
				var i00 := sp_i * stride + pr_i
				var i10 := i00 + 1
				var i01 := (sp_i + 1) * stride + pr_i
				var i11 := i01 + 1
				var n1 := (pts[i01] - pts[i00]).cross(pts[i10] - pts[i00])
				var n2 := (pts[i01] - pts[i10]).cross(pts[i11] - pts[i10])
				if flip_wing:
					n1 = -n1
					n2 = -n2
				sn[i00] += n1
				sn[i10] += n1 + n2
				sn[i01] += n1 + n2
				sn[i11] += n2

		for sp_i in range(rings):
			var merged_w := sn[sp_i * stride] + sn[sp_i * stride + profile_segs]
			sn[sp_i * stride] = merged_w
			sn[sp_i * stride + profile_segs] = merged_w

		for sp_i in range(rings):
			var f := float(sp_i) / float(span_segs)
			var c_span := col_root.lerp(col_tip, f)
			# Squadron stripes are part of the paint, following wing camber and roll.
			if span_segs >= 10:
				if sp_i == span_segs - 2:
					c_span = Color("eef4ff")
				elif sp_i == span_segs - 3:
					c_span = Color("202e49")
				elif sp_i == span_segs - 1:
					c_span = col_tip.lerp(col_root, 0.55)
			for pr_i in range(stride):
				var idx := sp_i * stride + pr_i
				var nrm := sn[idx].normalized() if sn[idx].length_squared() > 1e-8 else Vector3.BACK
				sb.verts.append(pts[idx])
				sb.norms.append(nrm)
				sb.uvs.append(Vector2(f * 1.6, float(pr_i) / float(profile_segs) * 1.4))
				sb.cols.append(c_span)

		for sp_i in range(span_segs):
			for pr_i in range(profile_segs):
				var a := base_v + sp_i * stride + pr_i
				var b := a + 1
				var c_i := base_v + (sp_i + 1) * stride + pr_i
				var d := c_i + 1
				if flip_wing:
					sb.indices.append_array([a, c_i, b, b, c_i, d])
				else:
					sb.indices.append_array([a, b, c_i, b, d, c_i])


## Multi-Stage 3D Jet Engine Nozzle (Outer Armor Shroud + Dark Carbon Petals + Inner HDR Plasma Turbine!)
static func _add_jet_engine(
	surfs: Array,
	pos: Vector3,
	dir_sign_y: float,
	radius: float,
	length: float,
	shroud_col: Color,
	glow_col: Color,
	mirror_x: bool = true
) -> void:
	var sides: Array[float] = [1.0]
	if mirror_x and absf(pos.x) > 0.001:
		sides.append(-1.0)
	var sb_armor: _SurfBuf = surfs[SURF_ARMOR]
	var sb_frame: _SurfBuf = surfs[SURF_FRAME]
	var sb_glow: _SurfBuf = surfs[SURF_GLOW]
	var hdr_glow := glow_col

	for side: float in sides:
		var p := Vector3(pos.x * side, pos.y, pos.z)
		var xf := Transform3D(Basis.IDENTITY, p)
		var axis := Basis(Vector3.RIGHT, PI * 0.5)
		for j in 3:
			var at := p + Vector3.UP * dir_sign_y * length * (0.55 + 0.18 * j)
			_add_torus_ring(sb_glow if j == 2 else sb_frame, Transform3D(axis, at), radius * (0.99 - 0.12 * j), radius * 0.074, glow_col if j == 2 else Color("33445a"), 16, 6)
		var s := dir_sign_y # -1.0 for aft-pointing player engine, +1.0 for enemy engine
		_add_lofted_hull(sb_armor, xf, [
			[0.0, radius * 0.88, radius * 0.88, 0.0, 1.0],
			[s * length * 0.35, radius * 1.04, radius * 1.04, 0.0, 1.0],
			[s * length * 0.75, radius * 0.96, radius * 0.96, 0.0, 1.0],
			[s * length * 0.82, radius * 0.82, radius * 0.82, 0.0, 1.0],
		], 24, shroud_col, shroud_col.darkened(0.22))

		_add_lofted_hull(sb_frame, xf, [
			[s * length * 0.76, radius * 0.88, radius * 0.88, 0.0, 1.0],
			[s * length * 1.02, radius * 0.74, radius * 0.74, 0.0, 1.0],
			[s * length * 1.05, radius * 0.62, radius * 0.62, 0.0, 1.0],
		], 24, Color(0.20, 0.22, 0.27), Color(0.14, 0.15, 0.19))

		_add_lofted_hull(sb_glow, xf, [
			[s * length * 0.68, radius * 0.66, radius * 0.66, 0.0, 1.0],
			[s * length * 0.98, radius * 0.56, radius * 0.56, 0.0, 1.0],
			[s * length * 1.04, 0.02, 0.02, 0.0, 1.0],
		], 20, hdr_glow, hdr_glow)


## Smooth High-Poly 3D Torus / Gyroscope / Dyson Ring
static func _add_torus_ring(
	sb: _SurfBuf,
	xf: Transform3D,
	major_r: float,
	minor_r: float,
	col: Color,
	major_segs: int = 40,
	minor_segs: int = 16
) -> void:
	var base_v := sb.verts.size()
	var m_stride := minor_segs + 1
	for i in range(major_segs + 1):
		var u := float(i) / float(major_segs)
		var phi := u * TAU
		var c_phi := cos(phi)
		var s_phi := sin(phi)
		var center := Vector3(c_phi * major_r, s_phi * major_r, 0.0)
		var radial := Vector3(c_phi, s_phi, 0.0)
		for j in range(m_stride):
			var v := float(j) / float(minor_segs)
			var th := v * TAU
			var n_local := radial * cos(th) + Vector3(0.0, 0.0, sin(th))
			var pt := center + n_local * minor_r
			sb.verts.append(xf * pt)
			sb.norms.append((xf.basis * n_local).normalized())
			sb.uvs.append(Vector2(u * 4.0, v))
			sb.cols.append(col)

	for i in range(major_segs):
		for j in range(minor_segs):
			var a := base_v + i * m_stride + j
			var b := a + 1
			var c_i := base_v + (i + 1) * m_stride + j
			var d := c_i + 1
			sb.indices.append_array([a, b, c_i, b, d, c_i])


## Faceted Beveled 3D Hexagonal / Octagonal Prism or Crystal Spire (with crisp face normals!)
static func _add_faceted_prism(
	sb: _SurfBuf,
	xf: Transform3D,
	sides: int,
	r_bot: float,
	r_mid: float,
	len_body: float,
	len_tip: float,
	col_base: Color,
	col_tip: Color
) -> void:
	var rings_y: Array[float] = [-len_body * 0.5, len_body * 0.35, len_body * 0.35 + len_tip]
	var rings_r: Array[float] = [r_bot, r_mid, 0.005]
	var rings_c: Array[Color] = [col_base.darkened(0.2), col_base, col_tip]

	for r_i in range(2):
		var y0 := rings_y[r_i]
		var y1 := rings_y[r_i + 1]
		var rad0 := rings_r[r_i]
		var rad1 := rings_r[r_i + 1]
		var c0 := rings_c[r_i]
		var c1 := rings_c[r_i + 1]
		for s_i in range(sides):
			var a0 := (float(s_i) / float(sides)) * TAU
			var a1 := (float(s_i + 1) / float(sides)) * TAU
			var p00 := xf * Vector3(cos(a0) * rad0, y0, sin(a0) * rad0)
			var p10 := xf * Vector3(cos(a1) * rad0, y0, sin(a1) * rad0)
			var p01 := xf * Vector3(cos(a0) * rad1, y1, sin(a0) * rad1)
			var p11 := xf * Vector3(cos(a1) * rad1, y1, sin(a1) * rad1)
			var fn := (p01 - p00).cross(p10 - p00).normalized()
			var bv := sb.verts.size()
			sb.verts.append_array([p00, p10, p01, p11])
			sb.norms.append_array([fn, fn, fn, fn])
			sb.uvs.append_array([Vector2(0, 0), Vector2(1, 0), Vector2(0, 1), Vector2(1, 1)])
			sb.cols.append_array([c0, c0, c1, c1])
			sb.indices.append_array([bv, bv + 1, bv + 2, bv + 1, bv + 3, bv + 2])


## Beveled 3D Sci-Fi Structural Box / Armor Module (18-quad chamfered solid with crisp bevel normals!)
static func _add_beveled_box(sb: _SurfBuf, xf: Transform3D, half_ext: Vector3, bevel: float, col: Color) -> void:
	var hx := maxf(0.01, half_ext.x)
	var hy := maxf(0.01, half_ext.y)
	var hz := maxf(0.01, half_ext.z)
	var b := minf(bevel, minf(hx, minf(hy, hz)) * 0.45)
	_add_lofted_hull(sb, xf, [
		[-hy, hx - b, hz - b, 0.0, 0.35],
		[-hy + b, hx, hz, 0.0, 0.28],
		[hy - b, hx, hz, 0.0, 0.28],
		[hy, hx - b, hz - b, 0.0, 0.35],
	], 16, col.lightened(0.08), col.darkened(0.18))


## Subdivided 1,280-Triangle Geodesic Sphere / Displaced 3D Asteroid
func _add_geodesic_body(sb: _SurfBuf, xf: Transform3D, radii: Vector3, col_a: Color, col_b: Color, rock_seed: float = 0.0, displacement: float = 0.0) -> void:
	var base_v := sb.verts.size()
	var n_v := _ico_template_verts.size()
	var pts: Array[Vector3] = []
	pts.resize(n_v)

	for i in range(n_v):
		var u := _ico_template_verts[i]
		var disp := 1.0
		if displacement > 0.001:
			var n1 := sin(u.x * 4.3 + rock_seed) * cos(u.y * 4.7 - rock_seed * 0.8) * sin(u.z * 4.1 + rock_seed * 1.3)
			var n2 := absf(sin(u.x * 9.2 - u.y * 8.4 + rock_seed * 2.1) * cos(u.z * 9.7))
			var crater := smoothstep(0.45, 0.08, u.distance_to(Vector3(0.45, 0.35, 0.82).normalized())) * 0.28
			disp = 1.0 + n1 * displacement + (0.5 - n2) * (displacement * 0.55) - crater
		pts[i] = xf * Vector3(u.x * radii.x * disp, u.y * radii.y * disp, u.z * radii.z * disp)

	var sn: Array[Vector3] = []
	sn.resize(n_v)
	for i in range(n_v):
		sn[i] = Vector3.ZERO

	var tri_n := _ico_template_tris.size() / 3
	for ti in range(tri_n):
		var i0 := _ico_template_tris[ti * 3]
		var i1 := _ico_template_tris[ti * 3 + 1]
		var i2 := _ico_template_tris[ti * 3 + 2]
		var fn := (pts[i1] - pts[i0]).cross(pts[i2] - pts[i0])
		sn[i0] += fn
		sn[i1] += fn
		sn[i2] += fn

	for i in range(n_v):
		var u := _ico_template_verts[i]
		var nrm := sn[i].normalized() if sn[i].length_squared() > 1e-8 else (xf.basis * u).normalized()
		var blend := clampf(u.z * 0.5 + 0.5, 0.0, 1.0)
		sb.verts.append(pts[i])
		sb.norms.append(nrm)
		sb.uvs.append(Vector2(atan2(u.z, u.x) / TAU + 0.5, acos(clampf(u.y, -1.0, 1.0)) / PI) * 2.0)
		sb.cols.append(col_b.lerp(col_a, blend))

	for i in range(0, _ico_template_tris.size(), 3):
		sb.indices.append(base_v + _ico_template_tris[i])
		sb.indices.append(base_v + _ico_template_tris[i+2])
		sb.indices.append(base_v + _ico_template_tris[i+1])


# ==============================================================================
# Worker Dispatcher & High-Detail 3D Spacecraft, Boss & Megastructure Catalog
# ==============================================================================

func _build_mesh_worker(idx: int) -> void:
	var key := _jobs[idx]
	var surfs: Array = [_SurfBuf.new(), _SurfBuf.new(), _SurfBuf.new(), _SurfBuf.new()]

	if key.begins_with("player_"):
		_sculpt_player_striker(surfs, int(key.trim_prefix("player_")))
	elif key == "drone":
		_sculpt_wingman_drone(surfs)
	elif key == "viper_lead" or key == "viper_flank":
		_sculpt_viper(surfs, 1 if key == "viper_lead" else 2)
	elif key.begins_with("enemy_"):
		var e_id := int(key.trim_prefix("enemy_"))
		if e_id == 7 or e_id == 8:
			_sculpt_crystal_asteroid(surfs, e_id == 7)
		else:
			_sculpt_enemy_hull(surfs, e_id)
	elif key.begins_with("boss_") and key != "boss_ring":
		_sculpt_colossal_boss(surfs, int(key.trim_prefix("boss_")))
	elif key.begins_with("wing_"):
		_sculpt_boss_submodule(surfs, int(key.trim_prefix("wing_")))
	elif key == "boss_ring":
		_sculpt_gyro_ring(surfs)
	elif key.begins_with("canyon_"):
		_sculpt_canyon_megastructure(surfs, int(key.trim_prefix("canyon_")))
	else:
		_sculpt_stage_prop(surfs, key)

	_job_results[idx] = surfs


static func _hdr(c: Color, mult: float = 3.2) -> Color:
	return Color(c.r * mult, c.g * mult, c.b * mult, 1.0)


# Convex, mirrored armour with hard edges. Duplicate only the corner normals
# at bevels so a painted wing can catch a bright, narrow highlight in a bank.
static func _plate(sb: _SurfBuf, outline: PackedVector2Array, z: float, depth: float, paint: Color, inset := 0.1) -> void:
	var center := Vector2.ZERO
	for v in outline:
		center += v
	center /= float(outline.size())
	var n := outline.size()
	for side: float in [-1.0, 1.0]:
		var base := sb.verts.size()
		var flip := side * (outline[1] - outline[0]).cross(outline[2] - outline[1]) > 0.0
		for i in n:
			var a := outline[i]
			var b := outline[(i + 1) % n]
			var va := Vector3(side * a.x, a.y, z - depth)
			var vb := Vector3(side * b.x, b.y, z - depth)
			var vc := va.lerp(Vector3(side * center.x, center.y, z - depth), inset) + Vector3.BACK * depth
			var vd := vb.lerp(Vector3(side * center.x, center.y, z - depth), inset) + Vector3.BACK * depth
			var normal := (vb - va).cross(vc - va).normalized() * (1.0 if flip else -1.0)
			var k := sb.verts.size()
			sb.verts.append_array([va, vb, vc, vd, vc, va])
			sb.norms.append_array([normal, normal, normal, normal, Vector3.BACK, Vector3.FORWARD])
			var dark := paint.darkened(0.52)
			sb.cols.append_array([dark, dark, paint, paint, paint, dark])
			for point in [va, vb, vc, vd, vc, va]:
				sb.uvs.append(Vector2(point.x, point.y))
			if flip:
				sb.indices.append_array([k, k+2, k+1, k+1, k+2, k+3])
			else:
				sb.indices.append_array([k, k+1, k+2, k+1, k+3, k+2])
			if i > 1:
				var a0 := base + 4
				var a1 := k - 2
				var a2 := k + 4
				if flip:
					sb.indices.append_array([a0,a2,a1, a0+1,a1+1,a2+1])
				else:
					sb.indices.append_array([a0,a1,a2, a0+1,a2+1,a1+1])


func _sculpt_player_striker(surfs: Array, variant: int) -> void:
	var sa: _SurfBuf = surfs[SURF_ARMOR]
	var sf: _SurfBuf = surfs[SURF_FRAME]
	var sg: _SurfBuf = surfs[SURF_GLASS]
	var se: _SurfBuf = surfs[SURF_GLOW]

	if variant == 0:
		# VX-01 VALKYRIE: Forward-Swept Aerospace Superiority Interceptor (~5,800 tris)
		var c_white := Color("f2f5ff")
		var c_blue := Color("163e96")
		var c_gold := Color("ff541c")
		var c_cyan := _hdr(Color(0.20, 0.92, 1.0), 3.0)

		# 1. Sculpted chined stealth fuselage (high-contrast pearl-titanium dorsal + deep cobalt-navy chines)
		_add_lofted_hull(sa, Transform3D.IDENTITY, [
			[ 1.18, 0.006, 0.006, -0.02, 1.0],
			[ 0.96, 0.065, 0.052, -0.01, 0.78],
			[ 0.68, 0.135, 0.105,  0.01, 0.72],
			[ 0.36, 0.205, 0.155,  0.03, 0.68],
			[ 0.05, 0.235, 0.175,  0.04, 0.65],
			[-0.28, 0.245, 0.165,  0.03, 0.65],
			[-0.58, 0.215, 0.145,  0.02, 0.72],
			[-0.82, 0.155, 0.110,  0.01, 0.80],
			[-0.90, 0.040, 0.035,  0.00, 1.0],
		], 28, c_white, Color(0.16, 0.26, 0.44))

		# 2. Prominent Jewel-Sapphire Compound-Curved Bubble Canopy + Gunmetal Cockpit Tub + Glowing HUD!
		_add_lofted_hull(sf, Transform3D.IDENTITY, [
			[ 0.66, 0.025, 0.020, 0.09, 0.85],
			[ 0.44, 0.122, 0.095, 0.13, 0.82],
			[ 0.14, 0.142, 0.105, 0.14, 0.82],
			[-0.24, 0.068, 0.055, 0.11, 0.88],
		], 22, Color(0.14, 0.17, 0.24), Color(0.10, 0.12, 0.18))
		_add_lofted_hull(sg, Transform3D.IDENTITY, [
			[ 0.62, 0.018, 0.015, 0.12, 1.0],
			[ 0.44, 0.106, 0.112, 0.18, 0.95],
			[ 0.20, 0.130, 0.145, 0.21, 0.95],
			[-0.04, 0.110, 0.122, 0.19, 0.95],
			[-0.22, 0.045, 0.048, 0.14, 1.0],
		], 24, Color(0.06, 0.42, 0.86), Color(0.02, 0.10, 0.28))
		_add_beveled_box(sf, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.26, 0.30)), Vector3(0.115, 0.020, 0.045), 0.008, c_gold)
		_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.44, 0.26)), Vector3(0.055, 0.030, 0.025), 0.005, c_cyan)

		# Dorsal Spine Ridge + Twin Shoulder Air-Intake Scoops
		_add_beveled_box(sa, Transform3D(Basis.IDENTITY, Vector3(0.0, -0.46, 0.19)), Vector3(0.055, 0.28, 0.055), 0.018, c_blue)
		for s_in: float in [1.0, -1.0]:
			_add_beveled_box(sf, Transform3D(Basis.IDENTITY, Vector3(s_in * 0.23, 0.24, 0.07)), Vector3(0.065, 0.20, 0.065), 0.016, Color(0.18, 0.22, 0.30))
			_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(s_in * 0.23, 0.44, 0.07)), Vector3(0.045, 0.015, 0.042), 0.004, c_cyan)

		# Swept two-piece wings, exposed titanium hinge, rescue markings,
		# and a stepped air duct above each of the two outboard engines.
		var navy := Color("101d36")
		_plate(sf, [Vector2(.13,-.64), Vector2(.13,.06), Vector2(1.04,.48), Vector2(.99,.02), Vector2(.53,-.51)], .035, .105, navy)
		_plate(sa, [Vector2(.32,-.27), Vector2(.32,.13), Vector2(1.02,.49), Vector2(.96,.19)], .085, .054, c_white)
		_plate(sa, [Vector2(.32,-.51), Vector2(.32,-.29), Vector2(.93,.14), Vector2(.57,-.36)], .065, .04, c_blue)
		_plate(sa, [Vector2(.76,.028), Vector2(.72,.33), Vector2(.83,.39), Vector2(.87,.09)], .096, .015, c_gold)
		_plate(sa, [Vector2(.94,.03), Vector2(.94,.44), Vector2(1.047,.56), Vector2(1.035,.17)], .115, .11, c_blue, .32)
		_plate(se, [Vector2(.97,.19), Vector2(.97,.37), Vector2(.995,.39), Vector2(.995,.2)], .119, .008, c_cyan)
		_plate(sa, [Vector2(.105,.52), Vector2(.125,.28), Vector2(.49,.13), Vector2(.46,.27)], .075, .042, c_white)
		_plate(sa, [Vector2(.17,-.04), Vector2(.38,.23), Vector2(.45,.02), Vector2(.4,-.61), Vector2(.20,-.7)], .158, .114, c_white, .22)
		_plate(sf, [Vector2(.23,.005), Vector2(.36,.125), Vector2(.39,.012), Vector2(.34,-.22), Vector2(.25,-.16)], .17, .035, navy)
		_plate(sa, [Vector2(.25,-.44), Vector2(.39,-.30), Vector2(.38,-.54), Vector2(.24,-.6)], .17, .024, c_gold)
		_plate(sf, [Vector2(.03,-.22), Vector2(.16,-.04), Vector2(.21,-.61), Vector2(.075,-.78)], .185, .072, navy)
		_add_swept_wing(sa, Vector3(0.26, -0.42, 0.12), Vector3(0.53, -0.86, 0.42), 0.38, 0.16, 0.038, 0.016, c_blue, c_gold, true, 8, 14)
		for side: float in [1.0, -1.0]:
			for j in 4:
				_add_beveled_box(sf, Transform3D(Basis(Vector3.BACK, side * .38), Vector3(side * .31, -.23 - .045 * j, .16)), Vector3(.066, .014, .014), .008, navy)
			# Twin outboard engine pods + forward intake cowls + underwing Vulcan gun barrels
			_add_lofted_hull(sa, Transform3D(Basis.IDENTITY, Vector3(side * 0.29, -0.26, -0.02)), [
				[ 0.42, 0.085, 0.085, 0.0, 0.80],
				[ 0.36, 0.118, 0.112, 0.0, 0.82],
				[-0.36, 0.126, 0.120, 0.0, 0.88],
				[-0.50, 0.105, 0.105, 0.0, 0.95],
			], 22, c_white, c_blue.darkened(0.2))
			_add_lofted_hull(sf, Transform3D(Basis.IDENTITY, Vector3(side * 0.44, 0.12, -0.04)), [
				[ 0.38, 0.024, 0.024, 0.0, 1.0],
				[-0.18, 0.038, 0.038, 0.0, 1.0],
			], 14, Color(0.22, 0.25, 0.32), Color(0.15, 0.17, 0.22))
		_add_jet_engine(surfs, Vector3(0.29, -0.72, -0.02), -1.0, 0.115, 0.26, c_white, Color(0.20, 0.90, 1.0), true)

	elif variant == 1:
		# VX-02 PHANTOM: Cranked-Arrow Obsidian Stealth Delta-Striker (~5,200 tris)
		var c_obs := Color(0.18, 0.17, 0.27)
		var c_violet := Color("a865ed")
		var c_mag := _hdr(Color(1.0, 0.24, 0.84), 3.6)

		_add_lofted_hull(sa, Transform3D.IDENTITY, [
			[ 1.24, 0.005, 0.005, -0.01, 1.0],
			[ 0.92, 0.075, 0.042,  0.00, 0.52],
			[ 0.52, 0.165, 0.095,  0.02, 0.48],
			[ 0.08, 0.220, 0.135,  0.03, 0.48],
			[-0.42, 0.235, 0.130,  0.02, 0.52],
			[-0.84, 0.160, 0.090,  0.01, 0.65],
			[-0.92, 0.030, 0.025,  0.00, 1.0],
		], 28, c_obs.lightened(0.10), Color(0.10, 0.09, 0.16))

		# Prominent Faceted Amethyst Stealth Canopy + Dorsal Spine + Intake Vents
		_add_lofted_hull(sf, Transform3D.IDENTITY, [
			[ 0.66, 0.020, 0.016, 0.07, 0.6],
			[ 0.36, 0.112, 0.085, 0.12, 0.55],
			[-0.22, 0.055, 0.045, 0.10, 0.6],
		], 18, Color(0.10, 0.08, 0.16), Color(0.08, 0.06, 0.12))
		_add_lofted_hull(sg, Transform3D.IDENTITY, [
			[ 0.62, 0.015, 0.015, 0.10, 0.6],
			[ 0.36, 0.102, 0.115, 0.17, 0.55],
			[ 0.08, 0.116, 0.128, 0.19, 0.55],
			[-0.18, 0.046, 0.050, 0.13, 0.6],
		], 18, Color(0.52, 0.10, 0.72), Color(0.14, 0.02, 0.24))
		_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(0.0, -0.44, 0.16)), Vector3(0.022, 0.26, 0.04), 0.005, c_mag)

		# Cranked-arrow stealth delta wings + inverted downward razor winglets + forward phase-blades!
		_add_swept_wing(sa, Vector3(0.14, 0.28, 0.01), Vector3(0.68, -0.26, 0.05), 0.74, 0.36, 0.056, 0.032, c_obs, c_violet, true, 12, 16)
		_add_swept_wing(sa, Vector3(0.66, -0.26, 0.05), Vector3(1.04, -0.58, -0.04), 0.36, 0.11, 0.032, 0.014, c_violet, c_obs, true, 10, 14)
		_add_swept_wing(sa, Vector3(1.02, -0.56, -0.04), Vector3(1.08, -0.68, -0.24), 0.14, 0.06, 0.018, 0.010, c_violet, c_violet, true, 5, 10)
		_add_swept_wing(sa, Vector3(0.16, 0.52, 0.0), Vector3(0.32, 0.96, 0.02), 0.24, 0.06, 0.028, 0.012, c_violet, c_obs, true, 8, 12)

		for side: float in [1.0, -1.0]:
			var blade_b := Basis.looking_at(Vector3(side * 0.65, -0.55, 0.02).normalized(), Vector3.BACK)
			_add_beveled_box(se, Transform3D(blade_b, Vector3(side * 0.52, -0.10, 0.055)), Vector3(0.016, 0.016, 0.44), 0.004, c_mag)
		_add_jet_engine(surfs, Vector3(0.22, -0.78, 0.0), -1.0, 0.105, 0.24, c_obs.lightened(0.12), Color(1.0, 0.24, 0.85), true)

	else:
		# VX-03 HYPERION TITAN: Heavy Twin-Boom Assault Dreadnought-Gunship (~6,500 tris)
		var c_titan := Color("b6c8dc")
		var c_slate := Color(0.20, 0.26, 0.36)
		var c_amber := Color(0.92, 0.52, 0.12)
		var c_em := _hdr(Color(1.0, 0.64, 0.16), 3.0)

		# Heavy central command fuselage + armored emerald cockpit dome
		_add_lofted_hull(sa, Transform3D.IDENTITY, [
			[ 1.02, 0.020, 0.020, 0.00, 0.7],
			[ 0.82, 0.150, 0.115, 0.02, 0.55],
			[ 0.42, 0.240, 0.180, 0.04, 0.50],
			[-0.18, 0.265, 0.195, 0.04, 0.48],
			[-0.68, 0.230, 0.165, 0.02, 0.55],
			[-0.86, 0.060, 0.050, 0.00, 0.9],
		], 26, c_titan, c_slate)

		# Prominent Armored Emerald Command Canopy + Dorsal Gatling Turret + Reactor Core Vents!
		_add_lofted_hull(sf, Transform3D.IDENTITY, [
			[ 0.60, 0.030, 0.025, 0.12, 0.75],
			[ 0.30, 0.155, 0.110, 0.17, 0.72],
			[-0.24, 0.070, 0.055, 0.14, 0.78],
		], 20, Color(0.16, 0.20, 0.26), Color(0.12, 0.15, 0.20))
		_add_lofted_hull(sg, Transform3D.IDENTITY, [
			[ 0.56, 0.024, 0.020, 0.16, 0.82],
			[ 0.32, 0.138, 0.135, 0.23, 0.78],
			[ 0.04, 0.146, 0.142, 0.24, 0.78],
			[-0.20, 0.052, 0.048, 0.17, 0.82],
		], 22, Color(0.05, 0.56, 0.38), Color(0.02, 0.15, 0.12))
		_add_beveled_box(sf, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.20, 0.33)), Vector3(0.135, 0.024, 0.05), 0.01, c_amber)
		_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(0.0, -0.42, 0.22)), Vector3(0.08, 0.20, 0.05), 0.01, c_em)

		# Twin Heavy Forward Weapon Booms + Shoulder 6-Cell Missile Pods + Broad Gunship Wings!
		_add_swept_wing(sa, Vector3(0.22, 0.05, 0.02), Vector3(1.06, -0.32, 0.06), 0.64, 0.28, 0.082, 0.040, c_slate, c_titan, true, 14, 16)
		for side: float in [1.0, -1.0]:
			_add_lofted_hull(sa, Transform3D(Basis.IDENTITY, Vector3(side * 0.46, 0.08, 0.01)), [
				[ 0.82, 0.045, 0.045, 0.0, 0.65],
				[ 0.64, 0.105, 0.100, 0.0, 0.55],
				[-0.64, 0.122, 0.115, 0.0, 0.55],
				[-0.78, 0.095, 0.095, 0.0, 0.80],
			], 20, c_titan, c_slate.darkened(0.15))
			# Shoulder missile pod block + glowing amber reactor vents + twin rotary autocannon barrels
			_add_beveled_box(sa, Transform3D(Basis.IDENTITY, Vector3(side * 0.46, 0.28, 0.14)), Vector3(0.11, 0.18, 0.08), 0.025, c_amber)
			_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(side * 0.46, 0.46, 0.14)), Vector3(0.075, 0.018, 0.045), 0.005, c_em)
			_add_lofted_hull(sf, Transform3D(Basis.IDENTITY, Vector3(side * 0.46, 0.88, -0.02)), [
				[ 0.26, 0.030, 0.030, 0.0, 1.0],
				[-0.12, 0.042, 0.042, 0.0, 1.0],
			], 14, Color(0.20, 0.22, 0.28), Color(0.14, 0.16, 0.20))

		_add_jet_engine(surfs, Vector3(0.46, -0.68, 0.01), -1.0, 0.112, 0.25, c_titan, c_amber, true)
		_add_jet_engine(surfs, Vector3(0.18, -0.76, 0.00), -1.0, 0.098, 0.22, c_slate, c_amber, true)


	# Recessed service channels, cooling vanes and position lights.
	var pod := 0.29 if variant == 0 else (0.21 if variant == 1 else 0.46)
	var deck := 0.105 if variant == 0 else (0.113 if variant == 1 else 0.13)
	var trim: Color = GameData.SHIPS[variant]["color_primary"]
	for side: float in [-1.0, 1.0]:
		var x := side * pod
		_add_beveled_box(sf, Transform3D(Basis.IDENTITY, Vector3(x, -0.26, deck)), Vector3(0.067, 0.27, 0.021), 0.01, Color("17233a"))
		for i in 5:
			var slot := Vector3(x, -0.41 + 0.068 * i, deck + 0.03)
			_add_beveled_box(sa, Transform3D(Basis(Vector3.RIGHT, -0.25), slot), Vector3(0.052, 0.018, 0.012), 0.004, Color("8095af"))
		_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(x, -0.039, deck + 0.027)), Vector3(0.043, 0.012, 0.01), 0.003, trim)
		_add_beveled_box(sa, Transform3D(Basis.IDENTITY, Vector3(x, -0.56, deck - 0.022)), Vector3(0.096, 0.029, 0.028), 0.01, Color("ec5024") if variant == 0 else trim)
		# Raised fairings cap the twin cannons on the interceptor.
		if variant == 0:
			_add_lofted_hull(sa, Transform3D(Basis.IDENTITY, Vector3(side * 0.44, 0.03, 0.0)), [
				[0.23, 0.026, 0.027, 0.0, 1.0], [0.18, 0.062, 0.062, 0.0, 0.64],
				[-0.13, 0.068, 0.065, 0.0, 0.55], [-0.22, 0.018, 0.016, 0.0, 0.8],
			], 14, Color("becde4"), Color("23467d"))
			_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(side * 0.44, 0.15, 0.061)), Vector3(0.025, 0.03, 0.01), 0.004, trim)


func _sculpt_wingman_drone(surfs: Array) -> void:
	var sa: _SurfBuf = surfs[SURF_ARMOR]
	var sg: _SurfBuf = surfs[SURF_GLASS]
	var se: _SurfBuf = surfs[SURF_GLOW]
	_add_lofted_hull(sa, Transform3D.IDENTITY, [
		[ 0.85, 0.015, 0.015, 0.0, 0.9],
		[ 0.35, 0.24,  0.18,  0.02, 0.75],
		[-0.35, 0.26,  0.19,  0.02, 0.75],
		[-0.78, 0.12,  0.10,  0.0, 0.9],
	], 20, Color(0.84, 0.92, 1.0), Color(0.32, 0.52, 0.76))
	_add_swept_wing(sa, Vector3(0.18, 0.10, 0.0), Vector3(0.88, -0.36, 0.06), 0.44, 0.16, 0.055, 0.022, Color(0.26, 0.58, 0.88), Color(0.98, 0.78, 0.24), true, 8, 12)
	_add_geodesic_body(sg, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.12, 0.14)), Vector3(0.16, 0.24, 0.12), Color(0.20, 0.92, 1.0), Color(0.08, 0.40, 0.75))
	_add_jet_engine(surfs, Vector3(0.0, -0.72, 0.0), -1.0, 0.14, 0.24, Color(0.75, 0.85, 0.95), Color(1.0, 0.80, 0.25), false)
	_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.12, 0.22)), Vector3(0.06, 0.08, 0.04), 0.01, _hdr(Color(0.28, 0.95, 1.0), 3.2))


func _sculpt_viper(surfs: Array, design: int) -> void:
	var sa: _SurfBuf = surfs[SURF_ARMOR]
	var sf: _SurfBuf = surfs[SURF_FRAME]
	var se: _SurfBuf = surfs[SURF_GLOW]
	var lacquer := [Color("fb3520"), Color("ff6817"), Color("df153b")][design] as Color
	var graphite := Color("22243a")
	var edge := Color("ffe7bf")
	var span := 1.02 if design == 2 else .92
	var sweep := .49 if design != 1 else -.19
	_plate(sf, [Vector2(.05,-.53), Vector2(.08,.39), Vector2(span,.31+sweep), Vector2(span,.02+sweep), Vector2(.56,-.29)], .04, .15, graphite)
	_plate(sa, [Vector2(.31,-.33), Vector2(.32,.1), Vector2(span,.22+sweep), Vector2(span,.04+sweep)], .095, .064, lacquer)
	_plate(sa, [Vector2(.56,.02), Vector2(.56,.22), Vector2(span,.29+sweep), Vector2(span,.22+sweep)], .102, .036, edge)
	_plate(sa, [Vector2(.1,-.46), Vector2(.19,.44), Vector2(.40,.55), Vector2(.53,.04), Vector2(.39,-.64)], .193, .153, lacquer, .28)
	_plate(sf, [Vector2(.21,-.16), Vector2(.23,.28), Vector2(.365,.38), Vector2(.41,.12)], .211, .047, graphite)
	_plate(se, [Vector2(.25,-.026), Vector2(.26,.186), Vector2(.335,.21), Vector2(.355,.115)], .215, .012, Color("ffa325"))
	_add_lofted_hull(sa, Transform3D.IDENTITY, [
		[-.94,.02,.02,.02,.65], [-.45,.19,.15,.08,.6],
		[.15,.21,.165,.08,.52], [.64,.145,.14,.02,.58]
	], 12, lacquer, graphite)
	_add_lofted_hull(surfs[SURF_GLASS], Transform3D.IDENTITY, [
		[-.60,.02,.04,.19,.52], [-.32,.133,.115,.21,.63], [.12,.086,.06,.22,.56]
	], 12, Color("ffb633"), graphite)
	_add_jet_engine(surfs, Vector3(.0,.61,.03), 1.0, .146, .21, graphite, Color("ff6341"), false)
	if design == 1:
		_plate(sa, [Vector2(.28,.28),Vector2(.45,.34),Vector2(.67,.95),Vector2(.42,.79)],.146,.072,edge)


func _sculpt_enemy_hull(surfs: Array, arch: int) -> void:
	# Enemies face -Y (forward nose at -Y, engines at +Y, dorsal bridge toward +Z)
	var sa: _SurfBuf = surfs[SURF_ARMOR]
	var sf: _SurfBuf = surfs[SURF_FRAME]
	var sg: _SurfBuf = surfs[SURF_GLASS]
	var se: _SurfBuf = surfs[SURF_GLOW]

	match arch:
		0:
			_sculpt_viper(surfs, 0)
		18: # Micro-Swarmer Interceptor
			var c_main := Color(0.88, 0.36, 0.18)
			var c_wing := Color(0.20, 0.62, 0.70)
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[-1.02, 0.01, 0.01, 0.0, 1.0],
				[-0.55, 0.17, 0.13, 0.02, 0.72],
				[ 0.15, 0.25, 0.18, 0.03, 0.68],
				[ 0.72, 0.19, 0.14, 0.01, 0.82],
				[ 0.86, 0.04, 0.04, 0.0, 1.0],
			], 22, c_main, c_wing.darkened(0.25))
			_add_swept_wing(sa, Vector3(0.18, 0.05, 0.01), Vector3(0.95, 0.56, 0.08), -0.50, -0.18, 0.06, 0.024, c_wing, c_main, true, 10, 14)
			_add_geodesic_body(sg, Transform3D(Basis.IDENTITY, Vector3(0.0, -0.18, 0.14)), Vector3(0.12, 0.24, 0.10), Color(1.0, 0.72, 0.18), Color(0.45, 0.12, 0.08))
			_add_jet_engine(surfs, Vector3(0.0, 0.76, 0.0), 1.0, 0.15, 0.24, c_wing, Color(1.0, 0.55, 0.16), false)

		1, 14: # Stealth Cyber-Dart (1) & Quantum Blink X-Scythe Stalker (14)
			var c_dark := Color(0.22, 0.16, 0.38)
			var c_trim := Color(0.56, 0.20, 0.78)
			var glow1 := Color(1.0, 0.22, 0.84) if arch == 1 else Color(0.22, 0.98, 0.96)
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[-0.85, 0.03, 0.03, 0.0, 0.6],
				[-0.25, 0.22, 0.16, 0.03, 0.55],
				[ 0.45, 0.24, 0.16, 0.02, 0.55],
				[ 0.88, 0.05, 0.04, 0.0, 0.8],
			], 22, c_dark.lightened(0.08), c_dark.darkened(0.3))
			# Twin forward predator prongs!
			for side: float in [1.0, -1.0]:
				_add_lofted_hull(sa, Transform3D(Basis.IDENTITY, Vector3(side * 0.30, -0.32, 0.0)), [
					[-0.75, 0.015, 0.015, 0.0, 0.6],
					[-0.10, 0.10,  0.085, 0.0, 0.55],
					[ 0.58, 0.11,  0.09,  0.0, 0.6],
				], 16, c_trim, c_dark)
			_add_swept_wing(sa, Vector3(0.24, 0.0, 0.02), Vector3(0.96, -0.58 if arch == 14 else -0.22, 0.08), -0.42, -0.14, 0.05, 0.02, c_trim, c_dark, true, 10, 14)
			if arch == 14:
				_add_swept_wing(sa, Vector3(0.22, 0.24, 0.04), Vector3(0.94, 0.84, 0.14), -0.36, -0.12, 0.045, 0.018, c_trim, c_dark, true, 9, 12)
			_add_geodesic_body(se, Transform3D(Basis.IDENTITY, Vector3(0.0, -0.06, 0.15)), Vector3(0.13, 0.18, 0.10), _hdr(glow1, 3.5), _hdr(glow1, 3.2))
			_add_jet_engine(surfs, Vector3(0.24, 0.72, 0.0), 1.0, 0.11, 0.22, c_dark, glow1, true)

		2: # Twin-Rotor Tilt-Duct Gunship (3D armored fuselage + twin circular 3D ducted turbofan rings!)
			var c_gun := Color(0.48, 0.58, 0.68)
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[-0.92, 0.06, 0.05, 0.0, 0.6],
				[-0.55, 0.24, 0.18, 0.03, 0.52],
				[ 0.48, 0.26, 0.19, 0.03, 0.52],
				[ 0.86, 0.12, 0.10, 0.0, 0.75],
			], 22, c_gun, c_gun.darkened(0.28))
			_add_geodesic_body(sg, Transform3D(Basis.IDENTITY, Vector3(0.0, -0.34, 0.15)), Vector3(0.15, 0.25, 0.12), Color(0.20, 0.92, 1.0), Color(0.08, 0.30, 0.50))
			for side: float in [1.0, -1.0]:
				_add_beveled_box(sf, Transform3D(Basis.IDENTITY, Vector3(side * 0.38, 0.04, 0.02)), Vector3(0.20, 0.11, 0.06), 0.02, Color(0.28, 0.34, 0.42))
				_add_torus_ring(sa, Transform3D(Basis.IDENTITY, Vector3(side * 0.68, 0.04, 0.02)), 0.27, 0.075, c_gun.darkened(0.12), 28, 12)
				_add_geodesic_body(se, Transform3D(Basis.IDENTITY, Vector3(side * 0.68, 0.04, 0.02)), Vector3(0.14, 0.14, 0.06), _hdr(Color(0.20, 0.92, 1.0), 3.0), _hdr(Color(0.20, 0.92, 1.0), 2.8))

		3: # Heavy Battle Frigate (Multi-deck 3D capital corvette with bridge tower, broadside sponsons & quad cannons!)
			var c_frig := Color(0.56, 0.50, 0.62)
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[-1.06, 0.10, 0.08, 0.0, 0.5],
				[-0.75, 0.30, 0.22, 0.03, 0.42],
				[ 0.55, 0.36, 0.26, 0.04, 0.40],
				[ 0.96, 0.24, 0.18, 0.02, 0.55],
			], 24, c_frig, c_frig.darkened(0.30))
			_add_beveled_box(sa, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.10, 0.24)), Vector3(0.18, 0.34, 0.12), 0.04, c_frig.lightened(0.12))
			_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(0.0, -0.18, 0.26)), Vector3(0.13, 0.06, 0.05), 0.01, _hdr(Color(1.0, 0.34, 0.28), 3.5))
			_add_swept_wing(sa, Vector3(0.30, 0.06, 0.0), Vector3(0.96, 0.42, -0.04), -0.68, -0.34, 0.10, 0.05, c_frig.darkened(0.15), c_frig, true, 10, 14)
			for side: float in [1.0, -1.0]:
				_add_lofted_hull(sf, Transform3D(Basis.IDENTITY, Vector3(side * 0.54, -0.58, 0.04)), [
					[-0.42, 0.035, 0.035, 0.0, 1.0],
					[ 0.25, 0.055, 0.055, 0.0, 1.0],
				], 14, Color(0.22, 0.24, 0.30), Color(0.15, 0.16, 0.20))
			_add_jet_engine(surfs, Vector3(0.24, 0.90, 0.02), 1.0, 0.14, 0.26, c_frig, Color(1.0, 0.42, 0.24), true)

		4, 13: # Aegis Shield Cruiser (4) & Aegis Bulwark Riot-Shield Vanguard (13)
			var c_aeg := Color(0.30, 0.58, 0.80) if arch == 4 else Color(0.36, 0.50, 0.72)
			var c_prow := Color(0.22, 0.82, 0.92) if arch == 4 else Color(0.86, 0.64, 0.24)
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[-0.65, 0.18, 0.15, 0.02, 0.55],
				[ 0.05, 0.32, 0.24, 0.04, 0.48],
				[ 0.75, 0.26, 0.18, 0.02, 0.58],
				[ 0.92, 0.08, 0.06, 0.0, 0.9],
			], 22, c_aeg, c_aeg.darkened(0.25))
			# Heavy 3D Curved Crescent Armor Ring / Bulwark Prow!
			_add_torus_ring(sa, Transform3D(Basis.IDENTITY, Vector3(0.0, -0.06, 0.02)), 0.68, 0.13, c_prow, 34, 14)
			_add_geodesic_body(se, Transform3D(Basis.IDENTITY, Vector3(0.0, -0.08, 0.14)), Vector3(0.22, 0.22, 0.16), _hdr(Color(0.26, 0.98, 0.92), 3.4), _hdr(Color(0.18, 0.72, 1.0), 3.0))

		5, 12, 16: # Siege Rail Barge (5), Phantom Sniper Corvette (12), Pyro-Lance Thermal Beamer (16)
			var c_h := Color(0.56, 0.44, 0.34) if arch == 5 else (Color(0.26, 0.36, 0.58) if arch == 12 else Color(0.36, 0.22, 0.28))
			var c_g := Color(1.0, 0.52, 0.14) if arch == 5 else (Color(1.0, 0.20, 0.38) if arch == 12 else Color(1.0, 0.62, 0.12))
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[-0.45, 0.22, 0.18, 0.02, 0.5],
				[ 0.25, 0.32, 0.22, 0.03, 0.48],
				[ 0.85, 0.22, 0.16, 0.01, 0.65],
			], 20, c_h, c_h.darkened(0.28))
			# Twin Long 3D Forward Railgun / Focusing Prongs framing a glowing muzzle reactor!
			var prong_x := 0.34 if arch == 5 else 0.24
			for side: float in [1.0, -1.0]:
				_add_lofted_hull(sf if arch == 5 else sa, Transform3D(Basis.IDENTITY, Vector3(side * prong_x, -0.36, 0.0)), [
					[-0.74, 0.045, 0.045, 0.0, 0.7],
					[-0.10, 0.105, 0.105, 0.0, 0.6],
					[ 0.55, 0.130, 0.120, 0.0, 0.6],
				], 18, c_h.lightened(0.14), Color(0.18, 0.20, 0.26))
				_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(side * (prong_x - 0.06), -0.45, 0.04)), Vector3(0.022, 0.42, 0.025), 0.005, _hdr(c_g, 3.3))
			_add_swept_wing(sa, Vector3(0.28, 0.32, 0.02), Vector3(0.88, 0.68, 0.10), -0.38, -0.15, 0.055, 0.022, c_h, c_h.lightened(0.15), true, 8, 12)
			_add_geodesic_body(se, Transform3D(Basis.IDENTITY, Vector3(0.0, -0.22, 0.12)), Vector3(0.18, 0.20, 0.14), _hdr(c_g, 3.6), _hdr(c_g, 3.2))

		6: # Cryo-Seraph 3D Crystalline Star-Prism Construct (6 intersecting 3D crystal spikes + glowing violet core!)
			for k in range(6):
				var ang := (float(k) / 6.0) * TAU
				var basis_c := Basis(Vector3.BACK, ang)
				_add_faceted_prism(sg, Transform3D(basis_c, Vector3.ZERO), 6, 0.20, 0.16, 0.55, 0.48, Color(0.38, 0.80, 1.0), Color(0.82, 0.96, 1.0))
			_add_torus_ring(sa, Transform3D.IDENTITY, 0.44, 0.06, Color(0.55, 0.78, 0.98), 32, 12)
			_add_geodesic_body(se, Transform3D.IDENTITY, Vector3(0.24, 0.24, 0.24), _hdr(Color(0.82, 0.46, 1.0), 3.6), _hdr(Color(0.38, 0.96, 1.0), 3.4))

		9: # Abyssal Sonar Depth Mine (3D spherical naval pressure hull + 12 protruding glowing sonar horns!)
			_add_geodesic_body(sa, Transform3D.IDENTITY, Vector3(0.56, 0.56, 0.56), Color(0.16, 0.48, 0.58), Color(0.08, 0.24, 0.34))
			_add_torus_ring(se, Transform3D.IDENTITY, 0.58, 0.045, _hdr(Color(0.16, 0.98, 0.88), 3.5), 28, 10)
			for h_i in range(8):
				var ha := (float(h_i) / 8.0) * TAU
				var hb := Basis(Vector3.BACK, ha)
				_add_faceted_prism(sf, Transform3D(hb, Vector3.ZERO), 6, 0.08, 0.06, 0.62, 0.34, Color(0.28, 0.36, 0.44), Color(0.18, 0.96, 0.88))

		10: # Paired EMP Tesla Barrier Pylon (3D vertical coil tower + twin copper torus rings + plasma sphere!)
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[-0.78, 0.22, 0.22, 0.0, 0.8],
				[ 0.78, 0.22, 0.22, 0.0, 0.8],
			], 20, Color(0.36, 0.44, 0.58), Color(0.20, 0.26, 0.36))
			for r_y: float in [-0.36, 0.0, 0.36]:
				_add_torus_ring(sf, Transform3D(Basis(Vector3.RIGHT, PI * 0.5), Vector3(0.0, r_y, 0.0)), 0.34, 0.055, Color(0.82, 0.56, 0.24), 24, 10)
			_add_geodesic_body(se, Transform3D.IDENTITY, Vector3(0.30, 0.30, 0.30), _hdr(Color(0.40, 0.85, 1.0), 3.8), _hdr(Color(0.75, 0.95, 1.0), 3.6))

		11: # Volatile Xeno-Spore Pod (3D organic pulsing bio-sac + glowing lime acid pustules!)
			_add_geodesic_body(sa, Transform3D.IDENTITY, Vector3(0.62, 0.68, 0.62), Color(0.26, 0.52, 0.20), Color(0.52, 0.16, 0.38), 2.4, 0.18)
			for p_i in range(6):
				var pa := (float(p_i) / 6.0) * TAU
				var pp := Vector3(cos(pa) * 0.46, sin(pa) * 0.46, 0.22)
				_add_geodesic_body(se, Transform3D(Basis.IDENTITY, pp), Vector3(0.18, 0.18, 0.16), _hdr(Color(0.62, 1.0, 0.18), 3.5), _hdr(Color(0.38, 0.95, 0.25), 3.2))

		15: # Swarm Carrier Drone-Mother (Massive 3D Twin-Hull Catamaran Carrier + Central Flight Command Bridge!)
			var c_car := Color(0.64, 0.54, 0.36)
			for side: float in [1.0, -1.0]:
				_add_lofted_hull(sa, Transform3D(Basis.IDENTITY, Vector3(side * 0.56, 0.0, 0.0)), [
					[-0.96, 0.16, 0.14, 0.0, 0.45],
					[-0.65, 0.26, 0.22, 0.02, 0.38],
					[ 0.68, 0.28, 0.22, 0.02, 0.38],
					[ 0.95, 0.18, 0.15, 0.0, 0.55],
				], 20, c_car, c_car.darkened(0.28))
				# Glowing Teal Hangar Launch Bay Doors at front of each catamaran hull!
				_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(side * 0.56, -0.82, 0.04)), Vector3(0.14, 0.14, 0.10), 0.02, _hdr(Color(0.20, 0.98, 0.80), 3.5))
			_add_beveled_box(sa, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.06, 0.08)), Vector3(0.46, 0.38, 0.16), 0.05, Color(0.36, 0.42, 0.52))
			_add_geodesic_body(sg, Transform3D(Basis.IDENTITY, Vector3(0.0, -0.05, 0.24)), Vector3(0.20, 0.24, 0.12), Color(0.24, 0.96, 0.88), Color(0.08, 0.34, 0.38))
			_add_jet_engine(surfs, Vector3(0.56, 0.88, 0.0), 1.0, 0.16, 0.26, c_car, Color(0.22, 0.96, 0.78), true)

		17: # Bio-Splitter Mitosis Wyrm (3D Segmented Multi-Lobe Alien Carapace + Curved Mandibles + Twin Nuclei!)
			var c_xeno := Color(0.20, 0.58, 0.28)
			var c_rib := Color(0.62, 0.18, 0.48)
			_add_geodesic_body(sa, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.36, 0.0)), Vector3(0.42, 0.40, 0.34), c_xeno, c_rib, 1.1, 0.10)
			for side: float in [1.0, -1.0]:
				_add_geodesic_body(sa, Transform3D(Basis.IDENTITY, Vector3(side * 0.28, -0.10, 0.02)), Vector3(0.36, 0.38, 0.30), c_xeno.lightened(0.08), c_rib, 2.3, 0.08)
				_add_geodesic_body(se, Transform3D(Basis.IDENTITY, Vector3(side * 0.26, -0.12, 0.24)), Vector3(0.15, 0.16, 0.12), _hdr(Color(0.64, 1.0, 0.18), 3.6), _hdr(Color(0.42, 0.96, 0.24), 3.2))
				_add_swept_wing(sa, Vector3(side * 0.28, -0.34, 0.0), Vector3(side * 0.16, -0.96, 0.04), -0.26, -0.06, 0.05, 0.02, c_rib, c_xeno, false, 7, 10)

		19: # Golden Aether Courier (Mirror-Polished Royal Gold & Platinum Winged Treasure Scarab + Radiant Vault Gem!)
			var c_gold19 := Color(1.0, 0.80, 0.22)
			var c_plat := Color(0.92, 0.96, 1.0)
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[-0.86, 0.06, 0.05, 0.0, 0.8],
				[-0.36, 0.40, 0.28, 0.04, 0.72],
				[ 0.36, 0.42, 0.28, 0.04, 0.72],
				[ 0.84, 0.10, 0.08, 0.0, 0.85],
			], 24, c_gold19, c_gold19.darkened(0.22))
			_add_swept_wing(sa, Vector3(0.28, -0.08, 0.04), Vector3(1.02, 0.48, 0.16), -0.44, -0.16, 0.055, 0.022, c_plat, c_gold19, true, 10, 14)
			_add_swept_wing(sa, Vector3(0.26, -0.24, 0.02), Vector3(0.86, -0.66, 0.10), -0.30, -0.10, 0.042, 0.018, c_gold19, c_plat, true, 8, 12)
			_add_geodesic_body(se, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.0, 0.20)), Vector3(0.24, 0.28, 0.18), _hdr(Color(0.28, 0.98, 1.0), 3.8), _hdr(Color(1.0, 0.92, 0.42), 3.5))

		20: # Surface 360-Degree Rotary Twin-Barrel Turret (`prop_turret`)
			_add_geodesic_body(sa, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.14, 0.0)), Vector3(0.56, 0.56, 0.42), Color(0.46, 0.52, 0.64), Color(0.24, 0.28, 0.36))
			for side: float in [1.0, -1.0]:
				_add_lofted_hull(sf, Transform3D(Basis.IDENTITY, Vector3(side * 0.20, -0.46, 0.08)), [
					[-0.52, 0.065, 0.065, 0.0, 1.0],
					[ 0.42, 0.090, 0.090, 0.0, 1.0],
				], 16, Color(0.26, 0.30, 0.38), Color(0.16, 0.18, 0.24))
			_add_geodesic_body(se, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.06, 0.36)), Vector3(0.18, 0.18, 0.12), _hdr(Color(1.0, 0.40, 0.22), 3.5), _hdr(Color(1.0, 0.65, 0.20), 3.2))

		21: # Rotating Laser Windmill Octagonal Reactor Hub (`prop_rotor`)
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[-0.35, 0.72, 0.72, 0.0, 0.6],
				[ 0.35, 0.72, 0.72, 0.0, 0.6],
			], 16, Color(0.36, 0.42, 0.56), Color(0.20, 0.24, 0.34))
			_add_torus_ring(sa, Transform3D.IDENTITY, 0.64, 0.11, Color(0.95, 0.58, 0.18), 28, 12)
			_add_geodesic_body(se, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.0, 0.18)), Vector3(0.34, 0.34, 0.26), _hdr(Color(0.30, 0.96, 1.0), 3.8), _hdr(Color(1.0, 0.75, 0.28), 3.4))

		_: # 22: High-Specular Armored Supply Convoy Vault Pod (`prop_crate`)
			_add_beveled_box(sa, Transform3D.IDENTITY, Vector3(0.64, 0.64, 0.48), 0.14, Color(0.84, 0.70, 0.26))
			_add_beveled_box(se, Transform3D.IDENTITY, Vector3(0.67, 0.11, 0.50), 0.02, _hdr(Color(0.24, 0.98, 0.92), 3.4))
			_add_beveled_box(se, Transform3D.IDENTITY, Vector3(0.11, 0.67, 0.50), 0.02, _hdr(Color(0.24, 0.98, 0.92), 3.4))


func _sculpt_crystal_asteroid(surfs: Array, is_large: bool) -> void:
	var sa: _SurfBuf = surfs[SURF_ARMOR]
	var sg: _SurfBuf = surfs[SURF_GLASS]
	var se: _SurfBuf = surfs[SURF_GLOW]
	var seed_v := 1.7 if is_large else 4.9
	# 1,280-triangle displaced rocky asteroid body + 7 protruding 3D faceted emerald quartz crystal spires!
	_add_geodesic_body(sa, Transform3D.IDENTITY, Vector3(0.82, 0.76, 0.72), Color(0.34, 0.36, 0.46), Color(0.16, 0.18, 0.25), seed_v, 0.24)

	var dirs: Array[Vector3] = [
		Vector3(0.75, 0.45, 0.48), Vector3(-0.68, 0.52, 0.42), Vector3(0.22, -0.78, 0.52),
		Vector3(-0.55, -0.48, -0.45), Vector3(0.62, -0.25, -0.58), Vector3(0.0, 0.32, 0.88),
		Vector3(-0.24, 0.82, -0.32),
	]
	var n_cryst := 7 if is_large else 5
	for i in range(n_cryst):
		var d := dirs[i].normalized()
		var up_ref := Vector3.RIGHT if absf(d.y) > 0.9 else Vector3.UP
		var x_ax := up_ref.cross(d).normalized()
		var z_ax := x_ax.cross(d).normalized()
		var b := Basis(x_ax, d, z_ax)
		var xf := Transform3D(b, d * 0.58)
		_add_faceted_prism(sg, xf, 6, 0.20, 0.16, 0.44, 0.36, Color(0.06, 0.58, 0.38), Color(0.24, 0.88, 0.66))
		if i == 0:
			_add_faceted_prism(se, Transform3D(b, d * 0.64), 6, 0.08, 0.06, 0.32, 0.24, _hdr(Color(0.18, 0.96, 0.68), 2.6), _hdr(Color(0.45, 1.0, 0.82), 2.8))


# ==============================================================================
# 10 Monumental High-Polygon 3D Colossal Sector Bosses & Destructible 3D Sub-Units
# ==============================================================================

func _sculpt_colossal_boss(surfs: Array, variant: int) -> void:
	var sa: _SurfBuf = surfs[SURF_ARMOR]
	var sf: _SurfBuf = surfs[SURF_FRAME]
	var sg: _SurfBuf = surfs[SURF_GLASS]
	var se: _SurfBuf = surfs[SURF_GLOW]
	var acc: Color = GameData.SECTORS[variant]["accent"]
	var sec: Color = GameData.SECTORS[variant]["secondary"]
	var glow_acc := _hdr(acc, 3.6)
	var glow_sec := _hdr(sec, 3.2)

	match variant:
		0: # SKY SOVEREIGN: VALKYRIE-0 — Twin-Deck Flying Carrier Dreadnought (~12,500 tris)
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[-1.02, 0.12, 0.10, 0.0, 0.78],
				[-0.65, 0.44, 0.30, 0.04, 0.72],
				[ 0.35, 0.54, 0.36, 0.06, 0.72],
				[ 0.88, 0.34, 0.24, 0.02, 0.78],
			], 28, Color(0.58, 0.68, 0.82), Color(0.16, 0.26, 0.44))
			_add_swept_wing(sa, Vector3(0.32, 0.05, 0.02), Vector3(1.20, 0.38, 0.12), -0.88, -0.40, 0.13, 0.05, Color(0.14, 0.38, 0.74), Color(0.88, 0.68, 0.18), true, 14, 18)
			for side: float in [1.0, -1.0]:
				_add_torus_ring(sf, Transform3D(Basis.IDENTITY, Vector3(side * 0.76, 0.10, 0.05)), 0.26, 0.068, Color(0.14, 0.17, 0.24), 28, 12)
				_add_geodesic_body(se, Transform3D(Basis.IDENTITY, Vector3(side * 0.76, 0.10, 0.07)), Vector3(0.14, 0.14, 0.08), glow_acc, glow_sec)
			_add_jet_engine(surfs, Vector3(0.32, 0.84, 0.02), 1.0, 0.18, 0.32, Color(0.45, 0.55, 0.70), acc, true)

		1: # KURO-9: NEXUS OVERLORD — Cybernetic Obsidian Scissor-Mech (~12,200 tris)
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[-0.88, 0.16, 0.14, 0.02, 0.75],
				[-0.15, 0.56, 0.38, 0.06, 0.72],
				[ 0.55, 0.48, 0.32, 0.04, 0.75],
				[ 0.92, 0.18, 0.14, 0.0, 0.82],
			], 28, Color(0.10, 0.09, 0.18), Color(0.05, 0.04, 0.10))
			_add_swept_wing(sa, Vector3(0.36, -0.05, 0.04), Vector3(1.18, -0.70, 0.16), -0.62, -0.20, 0.11, 0.04, Color(0.36, 0.10, 0.52), Color(0.12, 0.10, 0.22), true, 12, 16)
			_add_swept_wing(sa, Vector3(0.34, 0.28, 0.08), Vector3(1.10, 0.82, 0.26), -0.48, -0.16, 0.09, 0.03, Color(0.10, 0.42, 0.58), Color(0.36, 0.10, 0.52), true, 10, 14)
			for side: float in [1.0, -1.0]:
				_add_beveled_box(se, Transform3D(Basis(Vector3.BACK, side * 0.42), Vector3(side * 0.62, -0.26, 0.16)), Vector3(0.03, 0.42, 0.04), 0.008, glow_acc)

		2: # KRAKEN-VII: ABYSSAL LEVIATHAN — Sculpted Bio-Mechanical Manta Cephalopod (~12,600 tris)
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[-0.98, 0.08, 0.07, 0.0, 0.88],
				[-0.45, 0.54, 0.36, 0.05, 0.82],
				[ 0.15, 0.74, 0.44, 0.08, 0.80],
				[ 0.68, 0.40, 0.28, 0.04, 0.85],
				[ 0.96, 0.10, 0.08, 0.0, 0.95],
			], 30, Color(0.05, 0.26, 0.44), Color(0.02, 0.10, 0.20))
			_add_swept_wing(sa, Vector3(0.40, 0.08, 0.02), Vector3(1.22, 0.52, -0.06), -0.82, -0.24, 0.13, 0.04, Color(0.06, 0.46, 0.56), Color(0.08, 0.18, 0.42), true, 14, 18)
			for rib_i in range(4):
				var ry := -0.35 + float(rib_i) * 0.24
				_add_torus_ring(se, Transform3D(Basis(Vector3.RIGHT, PI * 0.45), Vector3(0.0, ry, 0.12)), 0.44 - float(rib_i) * 0.05, 0.028, glow_acc, 28, 10)

		3: # LITHOS PRIME: GEODE BEHEMOTH — Dark Slate Asteroid Core + 10 Protruding Deep Emerald Prisms
			_add_geodesic_body(sa, Transform3D.IDENTITY, Vector3(0.76, 0.68, 0.58), Color(0.18, 0.22, 0.30), Color(0.08, 0.10, 0.16), 3.1, 0.18)
			for k in range(10):
				var ang := (float(k) / 10.0) * TAU
				var tilt := 0.25 if (k % 2 == 0) else -0.20
				var d := Vector3(cos(ang), sin(ang), tilt).normalized()
				var x_ax := Vector3.BACK.cross(d).normalized()
				var b := Basis(x_ax, d, x_ax.cross(d).normalized())
				var rad_l := 0.62 if (k % 2 == 0) else 0.44
				_add_faceted_prism(sg, Transform3D(b, d * 0.52), 6, 0.24, 0.19, rad_l, 0.42, Color(0.06, 0.58, 0.38), Color(0.24, 0.88, 0.66))
			_add_torus_ring(se, Transform3D.IDENTITY, 0.72, 0.042, glow_acc, 36, 12)

		4: # IRONCLAD PROMETHEUS — Heavy Orbital Battleship Superstructure + Triple-Barrel Naval Turrets (~13,400 tris)
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[-0.96, 0.18, 0.16, 0.02, 0.76],
				[-0.45, 0.62, 0.38, 0.05, 0.72],
				[ 0.52, 0.66, 0.40, 0.05, 0.72],
				[ 0.94, 0.38, 0.26, 0.02, 0.78],
			], 28, Color(0.28, 0.34, 0.46), Color(0.12, 0.15, 0.22))
			for ty: float in [-0.44, 0.34]:
				_add_geodesic_body(sa, Transform3D(Basis.IDENTITY, Vector3(0.0, ty, 0.36)), Vector3(0.22, 0.22, 0.15), Color(0.42, 0.48, 0.60), Color(0.18, 0.22, 0.30))
				for bx_off: float in [-0.09, 0.0, 0.09]:
					_add_lofted_hull(sf, Transform3D(Basis.IDENTITY, Vector3(bx_off, ty - 0.34, 0.38)), [
						[-0.32, 0.026, 0.026, 0.0, 1.0],
						[ 0.18, 0.036, 0.036, 0.0, 1.0],
					], 12, Color(0.16, 0.18, 0.24), Color(0.10, 0.12, 0.16))
			for side: float in [1.0, -1.0]:
				_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(side * 0.50, -0.10, 0.24)), Vector3(0.05, 0.50, 0.05), 0.01, glow_sec)
			_add_jet_engine(surfs, Vector3(0.36, 0.88, 0.02), 1.0, 0.20, 0.34, Color(0.28, 0.34, 0.44), sec, true)

		5: # VULCANUS: FORGE TITAN — Dark Forged-Obsidian Slag Dreadnought + Glowing Magma Crucible Drums (~13,200 tris)
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[-0.94, 0.20, 0.18, 0.02, 0.78],
				[-0.35, 0.58, 0.38, 0.05, 0.74],
				[ 0.32, 0.64, 0.42, 0.06, 0.74],
				[ 0.90, 0.38, 0.26, 0.03, 0.80],
			], 28, Color(0.14, 0.10, 0.11), Color(0.06, 0.04, 0.05))
			_add_swept_wing(sa, Vector3(0.38, 0.02, 0.04), Vector3(1.16, 0.44, 0.18), -0.68, -0.26, 0.11, 0.04, Color(0.24, 0.14, 0.10), Color(0.82, 0.36, 0.08), true, 12, 16)
			for side: float in [1.0, -1.0]:
				_add_lofted_hull(sf, Transform3D(Basis.IDENTITY, Vector3(side * 0.66, -0.06, 0.12)), [
					[-0.64, 0.20, 0.20, 0.0, 0.92],
					[ 0.64, 0.22, 0.22, 0.0, 0.92],
				], 22, Color(0.24, 0.15, 0.11), Color(0.10, 0.07, 0.07))
				for ry: float in [-0.36, 0.0, 0.36]:
					_add_torus_ring(se, Transform3D(Basis(Vector3.RIGHT, PI * 0.5), Vector3(side * 0.66, ry - 0.06, 0.12)), 0.22, 0.036, glow_acc, 24, 10)
			_add_jet_engine(surfs, Vector3(0.34, 0.86, 0.02), 1.0, 0.19, 0.32, Color(0.18, 0.13, 0.12), acc, true)

		6: # XENO-QUEEN: MYCELIA — Organic Multi-Domed Alien Carapace + Curved Chitin Claws + Glowing Bio-Sacs (~13,400 tris)
			_add_geodesic_body(sa, Transform3D.IDENTITY, Vector3(0.74, 0.70, 0.48), Color(0.12, 0.34, 0.14), Color(0.38, 0.08, 0.26), 1.9, 0.16)
			_add_swept_wing(sa, Vector3(0.44, -0.15, 0.02), Vector3(1.18, -0.84, 0.14), -0.58, -0.14, 0.12, 0.04, Color(0.48, 0.10, 0.34), Color(0.14, 0.40, 0.16), true, 12, 16)
			_add_swept_wing(sa, Vector3(0.50, 0.18, 0.06), Vector3(1.20, 0.66, 0.20), -0.52, -0.16, 0.10, 0.03, Color(0.14, 0.38, 0.16), Color(0.48, 0.10, 0.34), true, 10, 14)
			for k in range(6):
				var ka := (float(k) / 6.0) * TAU
				var kp := Vector3(cos(ka) * 0.50, sin(ka) * 0.46, 0.28)
				_add_geodesic_body(se, Transform3D(Basis.IDENTITY, kp), Vector3(0.15, 0.15, 0.13), glow_acc, glow_sec)

		7: # BOREALIS SERAPH — 6-Winged Sacred Crystalline Archon + Tilted 3D Halo Ring (~13,600 tris)
			_add_geodesic_body(sg, Transform3D.IDENTITY, Vector3(0.46, 0.58, 0.42), Color(0.16, 0.56, 0.84), Color(0.28, 0.14, 0.62))
			for w_tier in range(3):
				var wy := -0.22 + float(w_tier) * 0.26
				var span_x := 1.24 - float(w_tier) * 0.14
				var sweep_y := -0.45 + float(w_tier) * 0.48
				_add_swept_wing(sg, Vector3(0.24, wy, 0.04 + float(w_tier) * 0.05), Vector3(span_x, sweep_y, 0.22 + float(w_tier) * 0.08), -0.44, -0.12, 0.065, 0.022, Color(0.14, 0.58, 0.86), Color(0.52, 0.26, 0.82), true, 10, 14)
			_add_torus_ring(se, Transform3D(Basis(Vector3.RIGHT, 0.35), Vector3(0.0, 0.18, 0.16)), 0.72, 0.042, glow_acc, 40, 12)

		8: # ARCHON OMEGA: LOGIC CORE — Octagonal Cathedral AI Sentinel + Intersecting 3D Golden Logic Halos (~13,200 tris)
			_add_faceted_prism(sa, Transform3D(Basis(Vector3.RIGHT, PI * 0.5), Vector3.ZERO), 8, 0.72, 0.56, 0.48, 0.28, Color(0.08, 0.22, 0.16), Color(0.68, 0.54, 0.16))
			_add_torus_ring(sa, Transform3D(Basis(Vector3.UP, 0.38), Vector3.ZERO), 0.88, 0.075, Color(0.82, 0.66, 0.18), 40, 14)
			_add_torus_ring(se, Transform3D(Basis(Vector3.RIGHT, 0.38), Vector3.ZERO), 0.78, 0.040, glow_acc, 36, 12)
			for k in range(4):
				var a8 := float(k) * (PI * 0.5) + PI * 0.25
				var p8 := Vector3(cos(a8) * 0.66, sin(a8) * 0.66, 0.06)
				_add_beveled_box(sa, Transform3D(Basis(Vector3.BACK, a8), p8), Vector3(0.16, 0.28, 0.14), 0.03, Color(0.12, 0.28, 0.22))

		_: # 9: EMPEROR HYPERION — Royal Obsidian-Amethyst Dyson Throne Dreadnought + Golden Swept Wings & Dyson Rings (~15,600 tris)
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[-1.06, 0.14, 0.12, 0.02, 0.80],
				[-0.48, 0.56, 0.38, 0.06, 0.76],
				[ 0.38, 0.62, 0.42, 0.08, 0.76],
				[ 0.98, 0.30, 0.22, 0.02, 0.82],
			], 30, Color(0.14, 0.11, 0.24), Color(0.06, 0.05, 0.12))
			_add_swept_wing(sa, Vector3(0.32, 0.04, 0.04), Vector3(1.28, -0.36, 0.18), -0.78, -0.26, 0.12, 0.04, Color(0.86, 0.66, 0.18), Color(0.22, 0.16, 0.36), true, 14, 18)
			_add_swept_wing(sa, Vector3(0.30, 0.28, 0.08), Vector3(1.18, 0.76, 0.28), -0.58, -0.18, 0.10, 0.03, Color(0.86, 0.66, 0.18), Color(0.56, 0.18, 0.78), true, 12, 16)
			_add_torus_ring(sa, Transform3D(Basis(Vector3.RIGHT, 0.28), Vector3(0.0, 0.0, 0.08)), 0.96, 0.085, Color(0.92, 0.72, 0.22), 44, 14)
			_add_torus_ring(se, Transform3D(Basis(Vector3.UP, -0.32), Vector3(0.0, 0.0, 0.12)), 0.80, 0.045, glow_acc, 40, 12)
			_add_jet_engine(surfs, Vector3(0.32, 0.88, 0.02), 1.0, 0.19, 0.34, Color(0.84, 0.64, 0.18), acc, true)

	# Keep the joint and reactor coordinates common. The shell around
	# them changes shape according to each command ship's role.
	if variant == 2 or variant == 6:
		# Overlapping iridescent gill covers on the two living bosses.
		var shell := Color("2863a3") if variant == 2 else Color("388052")
		for rib in 4:
			var y := .57 - rib * .26
			var reach := .84 + .37 * sin(.84 * rib + .29)
			_plate(sa, [Vector2(.14,y), Vector2(.36,y+.23), Vector2(reach,y+.38), Vector2(.67,y-.02), Vector2(.39,y-.18)], .31 + rib * .029,.20, shell.lerp(acc, .12 * rib), .38)
			_plate(se, [Vector2(.48,y+.044), Vector2(.6,y+.114), Vector2(reach-.14,y+.285)], .37+rib*.029,.04, acc)
		_plate(sg, [Vector2(.12,-.19), Vector2(.45,-.31), Vector2(.76,-1.09), Vector2(.31,-.76)], .21,.16, shell.lightened(.31),.42)
	elif variant == 7 or variant == 9:
		# Layered fins and gold inlay on the celestial fleet.
		var enamel := Color("5076b5") if variant == 7 else Color("622271")
		var gilding := Color("caecff") if variant == 7 else Color("ffb24a")
		for fin in 3:
			var y := .68 - fin * .48
			var reach := 1.38 - fin * .16
			_plate(sa, [Vector2(.20,y+.21),Vector2(reach,y+.38),Vector2(.62,y-.24),Vector2(.16,y-.22)], .22 + fin*.06, .15, enamel, .34)
			_plate(sf, [Vector2(.31,y+.124),Vector2(reach,y+.38),Vector2(.66,y+.07),Vector2(.35,y-.07)], .265 + fin*.06,.11,gilding,.17)
		_plate(sa, [Vector2(.05,-.37),Vector2(.42,-.11),Vector2(.43,-.46),Vector2(.19,-1.24)],.38,.21,gilding,.32)
		_plate(sg, [Vector2(.06,-.43),Vector2(.34,-.24),Vector2(.18,-1.02)],.395,.115,enamel)
		for k in 12:
			var spoke := Basis(Vector3.BACK, k * TAU / 12)
			_add_faceted_prism(sa, Transform3D(spoke, spoke * Vector3(0,.946,.15)), 5, .083,.11,.22,.21,gilding,Color.WHITE)
	elif variant != 3 and variant != 8:
		_plate(sa, [Vector2(.14,-.29),Vector2(.38,.69),Vector2(.59,.54),Vector2(.62,-.29),Vector2(.35,-.77)], .34,.15, sec.lightened(.12),.24)
		_plate(sf, [Vector2(.27,-.05),Vector2(.37,.52),Vector2(.53,.42),Vector2(.49,.04)], .375,.065, Color("233950"))
		for i in 4:
			var y := .08 + i * .08
			_plate(sa, [Vector2(.34,y),Vector2(.35,y+.038),Vector2(.49,y+.071),Vector2(.48,y+.04)],.395,.02,Color("a5b7c7"))
		for side_m: float in [1.0, -1.0]:
			_add_lofted_hull(sa, Transform3D(Basis.IDENTITY, Vector3(side_m * 0.32, -0.62, 0.02)), [
				[-0.56, 0.03, 0.03, 0.0, 0.75],
				[-0.10, 0.13, 0.12, 0.02, 0.72],
				[ 0.42, 0.16, 0.14, 0.02, 0.72],
			], 16, sec.darkened(0.25), Color(0.10, 0.13, 0.20))
			_add_geodesic_body(sf, Transform3D(Basis.IDENTITY, Vector3(side_m * 0.46, -0.24, 0.28)), Vector3(0.15, 0.15, 0.11), Color(0.24, 0.28, 0.38), Color(0.12, 0.14, 0.20))
			for b_off: float in [-0.045, 0.045]:
				_add_lofted_hull(sf, Transform3D(Basis.IDENTITY, Vector3(side_m * 0.46 + b_off, -0.46, 0.30)), [
					[-0.24, 0.022, 0.022, 0.0, 1.0],
					[ 0.14, 0.030, 0.030, 0.0, 1.0],
				], 10, Color(0.16, 0.20, 0.26), Color(0.10, 0.12, 0.16))
			_add_swept_wing(sa, Vector3(side_m * 0.28, 0.42, 0.16), Vector3(side_m * 0.68, 0.84, 0.44), -0.34, -0.14, 0.045, 0.018, sec.darkened(0.2), acc.darkened(0.15), false, 7, 10)

	# Indexed contact pads and recessed reactor sleeve surround the glowing core.
	var reactor := Vector3(0, -0.08, 0.47)
	_add_torus_ring(sf, Transform3D(Basis.IDENTITY, reactor), 0.22, 0.045, Color("30415b"), 36, 8)
	_add_torus_ring(se, Transform3D(Basis.IDENTITY, reactor + Vector3.BACK * 0.044), 0.23, 0.012, acc, 36, 6)
	for i in 12:
		var frame := Basis(Vector3.BACK, TAU * float(i) / 12.0)
		var pad := reactor + frame * Vector3(0.31, 0, 0)
		_add_beveled_box(sa, Transform3D(frame, pad), Vector3(0.052, 0.044, 0.052), 0.016, sec if i % 3 == 0 else Color("7d8b9b"))
	# Stepped Dark-Gunmetal Dorsal Command Citadel + Illuminated Bridge Visor
	_add_beveled_box(sf, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.38, 0.34)), Vector3(0.22, 0.20, 0.13), 0.05, Color(0.18, 0.22, 0.30))
	_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.22, 0.38)), Vector3(0.15, 0.032, 0.035), 0.008, glow_sec)

	_add_torus_ring(sf, Transform3D(Basis.IDENTITY, Vector3(0.0, -0.08, 0.34)), 0.30, 0.058, Color(0.16, 0.20, 0.28), 32, 12)
	_add_geodesic_body(se, Transform3D(Basis.IDENTITY, Vector3(0.0, -0.08, 0.35)), Vector3(0.20, 0.20, 0.16), glow_acc, _hdr(Color(1.0, 0.95, 0.88), 3.2))


func _sculpt_boss_submodule(surfs: Array, variant: int) -> void:
	var sa: _SurfBuf = surfs[SURF_ARMOR]
	var sf: _SurfBuf = surfs[SURF_FRAME]
	var sg: _SurfBuf = surfs[SURF_GLASS]
	var se: _SurfBuf = surfs[SURF_GLOW]
	var acc: Color = GameData.SECTORS[variant]["accent"]
	var sec: Color = GameData.SECTORS[variant]["secondary"]
	var c_hull := Color(0.36, 0.42, 0.54).lerp(sec, 0.38)

	match variant:
		1: # Articulated 3D Cyber-Scissor Pincer Claw
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[ 0.65, 0.26, 0.20, 0.0, 0.5],
				[ 0.00, 0.38, 0.26, 0.04, 0.45],
				[-0.55, 0.22, 0.16, 0.02, 0.6],
				[-0.96, 0.03, 0.03, 0.0, 0.9],
			], 22, c_hull, c_hull.darkened(0.3))
			_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(0.0, -0.35, 0.16)), Vector3(0.05, 0.45, 0.05), 0.01, _hdr(acc, 3.5))
		2: # Kraken-VII Bio-Hydro Tentacle Torpedo Pod
			_add_lofted_hull(sa, Transform3D.IDENTITY, [
				[ 0.75, 0.30, 0.26, 0.0, 0.85],
				[ 0.10, 0.36, 0.30, 0.04, 0.85],
				[-0.65, 0.18, 0.16, 0.02, 0.9],
				[-0.95, 0.04, 0.04, 0.0, 1.0],
			], 24, Color(0.10, 0.52, 0.66), Color(0.05, 0.22, 0.36))
		3, 7: # Orbiting 3D Multi-Crystal Satellite / Cryo-Wing Prism
			for k in range(4):
				var a := float(k) * (PI * 0.5)
				_add_faceted_prism(sg, Transform3D(Basis(Vector3.BACK, a), Vector3.ZERO), 6, 0.24, 0.18, 0.56, 0.38, sec.lightened(0.2), Color(0.88, 0.98, 1.0))
			_add_torus_ring(sa, Transform3D.IDENTITY, 0.46, 0.07, c_hull, 28, 12)
		6: # Pulsing 3D Xeno Bio-Spore Sac
			_add_geodesic_body(sa, Transform3D.IDENTITY, Vector3(0.58, 0.64, 0.48), Color(0.58, 0.16, 0.44), Color(0.22, 0.48, 0.20), 2.7, 0.16)
		8, 9: # Orbiting Hexagonal Bit-Shield (8) / Golden 3D Dyson Singularity Pylon (9)
			_add_faceted_prism(sa, Transform3D(Basis(Vector3.RIGHT, PI * 0.5), Vector3.ZERO), 6 if variant == 8 else 8, 0.58, 0.46, 0.38, 0.20, c_hull.lightened(0.12), Color(0.95, 0.78, 0.26))
			_add_torus_ring(se, Transform3D.IDENTITY, 0.58, 0.045, _hdr(acc, 3.4), 28, 10)
		_: # Armored Twin-Barrel Heavy Sponson Turret Pod
			_add_beveled_box(sa, Transform3D.IDENTITY, Vector3(0.46, 0.54, 0.32), 0.10, c_hull)
			for s_b: float in [-0.18, 0.18]:
				_add_lofted_hull(sf, Transform3D(Basis.IDENTITY, Vector3(s_b, -0.62, 0.04)), [
					[-0.36, 0.06, 0.06, 0.0, 1.0],
					[ 0.24, 0.085, 0.085, 0.0, 1.0],
				], 14, Color(0.22, 0.25, 0.32), Color(0.14, 0.16, 0.22))

	_add_geodesic_body(se, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.0, 0.24)), Vector3(0.22, 0.22, 0.18), _hdr(acc, 3.5), _hdr(sec, 3.2))


func _sculpt_gyro_ring(surfs: Array) -> void:
	var sa: _SurfBuf = surfs[SURF_ARMOR]
	var se: _SurfBuf = surfs[SURF_GLOW]
	_add_torus_ring(sa, Transform3D.IDENTITY, 1.0, 0.055, Color(0.86, 0.74, 0.32), 48, 14)
	_add_torus_ring(se, Transform3D.IDENTITY, 0.92, 0.024, _hdr(Color(0.38, 0.95, 1.0), 3.2), 44, 10)


# ==============================================================================
# Stage Props, Pickups, Orbital Glaives, Carrier Flight Deck & 10 Canyon Props!
# ==============================================================================

func _sculpt_stage_prop(surfs: Array, key: String) -> void:
	var sa: _SurfBuf = surfs[SURF_ARMOR]
	var sf: _SurfBuf = surfs[SURF_FRAME]
	var sg: _SurfBuf = surfs[SURF_GLASS]
	var se: _SurfBuf = surfs[SURF_GLOW]

	match key:
		"prop_gantry":
			# Heavy 3D Steel Truss Span (`normalized [-1..+1]` along X, `[-0.5..+0.5]` along Y)
			_add_beveled_box(sa, Transform3D.IDENTITY, Vector3(1.0, 0.38, 0.22), 0.05, Color(0.34, 0.40, 0.50))
			for r_y: float in [-0.36, 0.36]:
				_add_beveled_box(sa, Transform3D(Basis.IDENTITY, Vector3(0.0, r_y, 0.14)), Vector3(1.0, 0.08, 0.14), 0.02, Color(0.88, 0.64, 0.18))
			for rib_i in range(-3, 4):
				var rx := float(rib_i) * 0.28
				for edge: float in [-1.0, 1.0]:
					var plate := Vector3(rx + 0.08, edge * 0.36, 0.284)
					_add_beveled_box(sf, Transform3D(Basis(Vector3.BACK, -0.48), plate), Vector3(0.037, 0.078, 0.014), 0.005, Color("253043"))
					_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(rx, edge * 0.2, 0.277)), Vector3(0.021, 0.019, 0.01), 0.004, Color("ffa14c"))
				_add_beveled_box(sf, Transform3D(Basis.IDENTITY, Vector3(rx, 0.0, 0.16)), Vector3(0.055, 0.36, 0.12), 0.015, Color(0.20, 0.24, 0.30))
			_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(0.94, 0.0, 0.24)), Vector3(0.04, 0.32, 0.06), 0.01, _hdr(Color(1.0, 0.68, 0.18), 3.4))

		"pickup_crystal":
			# 3D Rotating Octahedral Power-Up Crystal Core + Golden Gyro Ring!
			_add_faceted_prism(sg, Transform3D.IDENTITY, 6, 0.42, 0.42, 0.36, 0.42, Color(0.35, 0.92, 1.0), Color(0.95, 1.0, 1.0))
			_add_faceted_prism(sg, Transform3D(Basis(Vector3.RIGHT, PI), Vector3.ZERO), 6, 0.42, 0.42, 0.36, 0.42, Color(0.35, 0.92, 1.0), Color(0.95, 1.0, 1.0))
			_add_torus_ring(se, Transform3D.IDENTITY, 0.66, 0.055, _hdr(Color(1.0, 0.84, 0.30), 3.2), 28, 10)

		"glaive_blade":
			# 3D Spinning Tri-Scythe Plasma Buzzsaw Glaive!
			_add_torus_ring(se, Transform3D.IDENTITY, 0.42, 0.06, _hdr(Color(1.0, 0.62, 0.16), 3.6), 24, 10)
			for b_i in range(3):
				var ba := float(b_i) * (TAU / 3.0)
				var bb := Basis(Vector3.BACK, ba)
				_add_faceted_prism(sa, Transform3D(bb * Basis(Vector3.BACK, -PI * 0.35), bb * Vector3(0.42, 0.12, 0.0)), 4, 0.16, 0.10, 0.42, 0.36, Color(0.95, 0.82, 0.42), Color(1.0, 0.96, 0.85))
			_add_geodesic_body(se, Transform3D.IDENTITY, Vector3(0.22, 0.22, 0.14), _hdr(Color(0.35, 0.96, 1.0), 3.8), _hdr(Color(1.0, 0.75, 0.25), 3.5))

		"carrier_deck":
			# High-Contrast Dark Gunmetal 3D PBR Carrier Catapult Launch Runway Deck!
			_add_beveled_box(sa, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.0, -0.35)), Vector3(2.8, 5.2, 0.22), 0.06, Color(0.11, 0.14, 0.21))
			for rail_s: float in [-1.0, 1.0]:
				_add_beveled_box(sf, Transform3D(Basis.IDENTITY, Vector3(rail_s * 2.55, 0.0, -0.02)), Vector3(0.22, 5.2, 0.18), 0.04, Color(0.22, 0.27, 0.36))
				for l_i in range(-4, 5):
					var ly := float(l_i) * 1.05
					_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(rail_s * 2.32, ly, 0.08)), Vector3(0.05, 0.22, 0.06), 0.01, _hdr(Color(0.20, 0.90, 1.0), 2.8))
			_add_beveled_box(sf, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.0, -0.12)), Vector3(0.36, 5.0, 0.05), 0.01, Color(0.06, 0.08, 0.13))
			for ch_i in range(-3, 4):
				_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(0.0, float(ch_i) * 1.25, -0.08)), Vector3(0.10, 0.30, 0.03), 0.005, _hdr(Color(1.0, 0.76, 0.24), 2.6))


func _sculpt_canyon_megastructure(surfs: Array, sec_idx: int) -> void:
	# Sleek Architectural 3D Flanking Canyon Megastructures (deep slate/obsidian silhouettes + glowing sector accents!)
	var sa: _SurfBuf = surfs[SURF_ARMOR]
	var sf: _SurfBuf = surfs[SURF_FRAME]
	var sg: _SurfBuf = surfs[SURF_GLASS]
	var se: _SurfBuf = surfs[SURF_GLOW]
	var acc: Color = GameData.SECTORS[sec_idx]["accent"]
	var sec: Color = GameData.SECTORS[sec_idx]["secondary"]
	var dark_hull := Color(0.11, 0.14, 0.22)

	match sec_idx:
		0: # Stratosphere Dawn: Sleek Hexagonal Orbital Sky-Spire & Halo Ring
			_add_faceted_prism(sa, Transform3D(Basis(Vector3.RIGHT, PI * 0.5), Vector3.ZERO), 6, 0.52, 0.36, 2.2, 0.6, Color(0.28, 0.38, 0.54), Color(0.55, 0.68, 0.86))
			_add_torus_ring(sf, Transform3D.IDENTITY, 0.72, 0.08, dark_hull, 24, 6)
			_add_torus_ring(se, Transform3D(Basis.IDENTITY, Vector3.BACK * 0.073), 0.73, 0.014, acc, 24, 6)
			for i in 5:
				var spoke := Basis(Vector3.BACK, TAU * float(i) / 5.0)
				_add_beveled_box(sa, Transform3D(spoke, spoke * Vector3(0.73, 0, 0.03)), Vector3(0.48, 0.13, 0.14), 0.06, Color("8fabc7"))
				_add_beveled_box(sf, Transform3D(spoke, spoke * Vector3(1.09, 0, 0.17)), Vector3(0.14, 0.17, 0.08), 0.04, dark_hull)
		1: # Neon Kowloon Abyss: Tiered Cyberpunk Arcology Skyscraper + Neon Holo-Trim!
			_add_beveled_box(sa, Transform3D.IDENTITY, Vector3(0.75, 1.15, 1.65), 0.07, Color(0.08, 0.10, 0.18))
			_add_beveled_box(sf, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.0, 1.75)), Vector3(0.46, 0.72, 0.24), 0.04, Color(0.14, 0.18, 0.28))
			for b_z: float in [-0.6, 0.3, 1.2]:
				var c_neon := _hdr(acc if int(roundf(b_z * 10.0)) % 2 == 0 else sec, 2.8)
				_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.0, b_z)), Vector3(0.78, 1.18, 0.035), 0.008, c_neon)
			for floor_idx in 5:
				var level := float(floor_idx) * .43 - .42
				_add_beveled_box(sg, Transform3D(Basis.IDENTITY, Vector3(0,-1.15,level)), Vector3(.55,.045,.11),.028,sec)
				_add_beveled_box(se, Transform3D(Basis.IDENTITY, Vector3(.75,0,level)), Vector3(.02,.7,.02),.01,acc)
		2: # Jellyfish bell, radial markings and tapering tentacles
			_add_lofted_hull(sg, Transform3D.IDENTITY, [
				[.86,.06,.045,0,.85], [.7,.47,.27,.05,.9], [.36,.73,.43,0,1.0], [.09,.72,.35,0,.9], [.03,.46,.08,0,.86]
			], 18, Color("ffa28e"), Color("694887"))
			for strand in 8:
				var dx := (strand - 3.5) * .14
				_add_lofted_hull(se, Transform3D(Basis(Vector3.BACK, dx * .42), Vector3(dx,.11,.1)), [
					[0,.04,.025,0,.66],[-.43,.025,.025,.03,.72],[-1.53 + .38 * sin(strand * 2.0),.004,.004,-.05,.75]
				], 5, Color("ffb6aa"), Color("9856aa"))
		3: # Shattered Kuiper Ring: Faceted Asteroid & Emerald Quartz Cluster
			_sculpt_crystal_asteroid(surfs, true)
		4: # Dreadnought Graveyard: Angular Shattered Warship Bulkhead Girder + Glowing Conduit
			_add_beveled_box(sa, Transform3D(Basis(Vector3.BACK, 0.32), Vector3.ZERO), Vector3(0.55, 1.45, 0.32), 0.06, dark_hull)
			_add_beveled_box(sf, Transform3D(Basis(Vector3.BACK, -0.45), Vector3(0.15, 0.0, 0.28)), Vector3(0.95, 0.24, 0.22), 0.04, Color(0.16, 0.20, 0.28))
			_add_beveled_box(se, Transform3D(Basis(Vector3.BACK, 0.32), Vector3(0.0, 0.0, 0.34)), Vector3(0.06, 1.10, 0.04), 0.01, _hdr(sec, 2.8))
		5: # Magma Foundry Core: Angular Obsidian Basalt Obelisk & Molten Refinery Conduit!
			_add_faceted_prism(sa, Transform3D(Basis(Vector3.RIGHT, 0.25), Vector3.ZERO), 5, 0.68, 0.48, 1.85, 0.75, Color(0.09, 0.07, 0.09), Color(0.18, 0.12, 0.12))
			_add_beveled_box(sf, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.0, 0.55)), Vector3(0.32, 1.35, 0.24), 0.04, Color(0.16, 0.13, 0.14))
			_add_torus_ring(se, Transform3D(Basis(Vector3.RIGHT, PI * 0.5), Vector3(0.0, 0.0, 0.55)), 0.34, 0.045, _hdr(acc, 3.0), 22, 10)
		6: # Floating heliotropic orchids
			for petal in 7:
				var fan := Basis(Vector3.BACK, petal * TAU / 7)
				_add_lofted_hull(sg, Transform3D(fan,Vector3.ZERO), [
					[0,.06,.09,.04,.65],[.54,.28,.16,.12,.75],[.82,.21,.13,.30,.72],[1.14,.008,.01,.28,.9]
				], 8, Color("d56b83"), Color("477454"))
			_add_faceted_prism(se, Transform3D(Basis(Vector3.RIGHT, PI / 2),Vector3.ZERO),8,.24,.26,.42,.20,sec,acc)
		7: # Cryo-Aurora Citadel: Translucent Glacial Crystal Obelisk Spire!
			_add_faceted_prism(sg, Transform3D(Basis(Vector3.RIGHT, 0.32), Vector3.ZERO), 6, 0.58, 0.42, 1.55, 1.05, Color(0.24, 0.62, 0.88), Color(0.78, 0.94, 1.0))
			_add_faceted_prism(se, Transform3D(Basis(Vector3.RIGHT, 0.32), Vector3(0.22, 0.15, 0.2)), 6, 0.18, 0.14, 0.95, 0.65, _hdr(acc, 2.4), _hdr(sec, 2.4))
		8: # Chrono-Matrix Core: Hexagonal AI Server Monolith + Golden Logic Rings!
			_add_faceted_prism(sa, Transform3D(Basis(Vector3.RIGHT, PI * 0.5), Vector3.ZERO), 6, 0.68, 0.68, 2.1, 0.2, Color(0.08, 0.18, 0.14), Color(0.45, 0.38, 0.14))
			for rz: float in [-0.5, 0.5]:
				_add_torus_ring(se, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.0, rz)), 0.72, 0.035, _hdr(acc, 2.6), 18, 8)
		_: # Broken arcs of the Dyson collector with exposed supports.
			for segment in 6:
				var rot := Basis(Vector3.BACK, (segment - 2.5) * .217)
				var pos := rot * Vector3(2.5, 0, 0) - Vector3(2.5,0,0)
				_add_beveled_box(sa, Transform3D(rot, pos), Vector3(.29,.265,.11),.032,Color("d59a57"))
				_add_beveled_box(sf, Transform3D(rot, pos + Vector3.BACK * .106), Vector3(.164,.23,.042),.01,Color("714664"))
				_add_beveled_box(se, Transform3D(rot, pos + Vector3.BACK * .146), Vector3(.019,.19,.012),.008,Color("ffb056"))
