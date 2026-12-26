class_name PixelArt3D
extends RefCounted

## Vibrant 80s-Retro "Ridge Racer" High-Detail 3D Asset, Supercar & Seaside Circuit Factory
## Replaces pixel-art blocks with smooth high-polygon 3D supercar hulls (metallic clearcoat PBR,
## wrap-around smoked glass canopies, 3D multi-spoke alloy wheels, HDR quad-ring LED taillights),
## anisotropic mipmapped road/normal maps, neon 80s highway gantries, cylindrical lighthouse &
## suspension cables, Miami/Riviera art-deco resort hotels, and a neon-arched coastal tunnel.

const CAR_LIVERIES: Array[Dictionary] = CarCatalog.CARS

const TRACK_CHUNKS: int = 8

var mat_road: StandardMaterial3D
var mat_barrier: StandardMaterial3D
var mat_cliff: StandardMaterial3D
var mat_ocean: ShaderMaterial
var mat_arch: StandardMaterial3D
var mat_bridge: StandardMaterial3D
var mat_foliage: StandardMaterial3D
var mat_pine: StandardMaterial3D
var mat_start_line: StandardMaterial3D
var mat_shadow_blob: StandardMaterial3D
var mat_ghost: StandardMaterial3D
var mat_wheel: StandardMaterial3D
var mat_wheel_alloy: StandardMaterial3D
var mat_car_glass: StandardMaterial3D
var mat_car_trim_glow: StandardMaterial3D
var mat_skid: StandardMaterial3D
var mat_ribbon_trail: StandardMaterial3D
var mat_smoke: StandardMaterial3D
var mat_flame: StandardMaterial3D
var mat_tunnel_lamp: StandardMaterial3D
var mat_searchlight: StandardMaterial3D

var mat_sign_150: StandardMaterial3D
var mat_sign_100: StandardMaterial3D
var mat_sign_50: StandardMaterial3D

var car_body_mats: Array[StandardMaterial3D] = []
var car_meshes: Array[ArrayMesh] = []
var car_wing_meshes: Array[ArrayMesh] = []
var wheel_mesh: ArrayMesh
var wheel_mesh_lod: ArrayMesh
var shadow_quad_mesh: QuadMesh
var sign_mesh: ArrayMesh
var tree_pine_mesh: ArrayMesh
var tree_palm_mesh: ArrayMesh
var streetlamp_mesh: ArrayMesh
var searchlight_mesh: ArrayMesh

var _theme_tex_cache: Dictionary = {}


func build_shared_assets() -> void:
	_build_pbr_textures_and_materials()
	wheel_mesh = _build_wheel_mesh()
	wheel_mesh_lod = _build_wheel_mesh_lod()
	shadow_quad_mesh = QuadMesh.new()
	shadow_quad_mesh.size = Vector2(2.48, 4.96)
	shadow_quad_mesh.orientation = PlaneMesh.FACE_Y

	sign_mesh = _build_brake_board_mesh()
	tree_pine_mesh = _build_pine_tree_mesh()
	tree_palm_mesh = _build_palm_tree_mesh()
	streetlamp_mesh = _build_streetlamp_mesh()
	searchlight_mesh = _build_searchlight_cone_mesh()

	car_body_mats.clear()
	car_meshes.clear()
	car_wing_meshes.clear()
	for i in range(CarCatalog.CAR_COUNT):
		var cmat := _build_car_livery_material(i)
		car_body_mats.append(cmat)
		car_meshes.append(CarModels3D.build_car_mesh(self, i, cmat))
		car_wing_meshes.append(CarModels3D.build_car_factory_wing_mesh(i, cmat))


func set_software_fast_mode(sw_fast: bool) -> void:
	# Toggles CPU-expensive shader lobes (16x anisotropic filter, normal perturbation & dual-lobe clearcoat)
	# ONLY on desktop CPU software rasterizers (llvmpipe); physical RG477V & hardware GPUs keep 100% PBR!
	var filt := BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS if sw_fast else BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS_ANISOTROPIC
	for m in [mat_road, mat_barrier, mat_cliff, mat_arch, mat_bridge, mat_foliage, mat_pine, mat_start_line, mat_wheel, mat_sign_150, mat_sign_100, mat_sign_50]:
		if m != null:
			m.texture_filter = filt
	if mat_road != null:
		mat_road.normal_enabled = not sw_fast
	if mat_cliff != null:
		mat_cliff.normal_enabled = not sw_fast
	if mat_car_glass != null:
		mat_car_glass.clearcoat_enabled = not sw_fast
		mat_car_glass.rim_enabled = not sw_fast
	if mat_wheel_alloy != null:
		mat_wheel_alloy.clearcoat_enabled = not sw_fast
	for cm in car_body_mats:
		if cm != null:
			cm.texture_filter = filt
			cm.clearcoat_enabled = not sw_fast
			cm.rim_enabled = not sw_fast
	if mat_ocean != null:
		mat_ocean.set_shader_parameter("u_fast_mode", sw_fast)


func apply_track_theme(theme: Dictionary) -> void:
	if theme.is_empty() or mat_road == null:
		return
	var tid := int(theme.get("id", 0))
	var pack: Dictionary
	if _theme_tex_cache.has(tid):
		pack = _theme_tex_cache[tid]
	else:
		pack = _bake_theme_textures(theme)
		_theme_tex_cache[tid] = pack

	mat_road.albedo_texture = pack["road_tex"]
	mat_road.roughness = float(theme.get("asphalt_rough", 0.56))
	mat_barrier.albedo_texture = pack["bar_tex"]
	mat_barrier.emission_texture = pack["bar_emit"]
	mat_cliff.albedo_texture = pack["cliff_tex"]
	mat_arch.albedo_texture = pack["arch_tex"]
	mat_arch.emission_texture = pack["arch_emit"]

	if mat_ocean != null:
		mat_ocean.set_shader_parameter("u_surface_kind", int(theme.get("surface_kind", 0)))
		mat_ocean.set_shader_parameter("u_deep_col", theme.get("water_deep", Color(0.02, 0.14, 0.36)))
		mat_ocean.set_shader_parameter("u_shallow_col", theme.get("water_shallow", Color(0.04, 0.52, 0.68)))
		mat_ocean.set_shader_parameter("u_horizon_col", theme.get("sky_horizon", Color(1.0, 0.56, 0.24)))
		mat_ocean.set_shader_parameter("u_sky_reflect_col", theme.get("sky_reflect", Color(0.72, 0.22, 0.52)))


func _bake_theme_textures(theme: Dictionary) -> Dictionary:
	var c_asph: Color = theme.get("asphalt", Color(0.145, 0.165, 0.235))
	var c_lane: Color = theme.get("lane_col", Color(1.0, 0.76, 0.16))
	var c_ka: Color = theme.get("kerb_a", Color(0.95, 0.16, 0.22))
	var c_kb: Color = theme.get("kerb_b", Color(0.97, 0.96, 0.93))
	var c_apron: Color = theme.get("apron", Color(0.14, 0.52, 0.30))
	var c_paver: Color = theme.get("paver", Color(0.76, 0.68, 0.58))
	var c_stud: Color = theme.get("accent", Color(0.30, 0.96, 1.0))

	# 1. Biome Road, Kerb & Shoulder Apron (512x128)
	var rw := 512; var rh := 128
	var r_buf := PackedByteArray()
	r_buf.resize(rw * rh * 4)
	for y in range(rh):
		var v := (float(y) + 0.5) / float(rh)
		var kerb_phase := fposmod(v * 4.0, 1.0)
		var block_a := kerb_phase < 0.5
		var kerb_seam := minf(minf(kerb_phase, 1.0 - kerb_phase), absf(kerb_phase - 0.5))
		var dash_t := fposmod(v * 2.0, 1.0)
		var dash_alpha := clampf((0.46 - dash_t) * 28.0, 0.0, 1.0) * clampf(dash_t * 28.0, 0.0, 1.0)
		var stud_alpha := clampf(1.0 - absf(dash_t - 0.53) * 42.0, 0.0, 1.0)
		for x in range(rw):
			var u := (float(x) + 0.5) / float(rw)
			var grain := (float(((x * 61 + y * 137) ^ (x * 17 + y * 29)) & 63) / 63.0 - 0.5) * 0.045
			var c: Color
			if u < 0.15 or u > 0.85:
				var dist_k := (0.15 - u) if u < 0.15 else (u - 0.85)
				if dist_k < 0.034:
					var paver := sin(v * TAU * 16.0) * 0.5 + 0.5
					c = (c_paver + Color(grain, grain, grain)).darkened((1.0 - smoothstep(0.06, 0.22, paver)) * 0.18)
				else:
					var mow := sin(v * TAU * 2.0) * 0.025
					c = Color(clampf(c_apron.r + grain * 0.8 + mow, 0.0, 1.0), clampf(c_apron.g + grain * 0.8 + mow, 0.0, 1.0), clampf(c_apron.b + grain * 0.8 + mow, 0.0, 1.0))
			elif u < 0.22 or u > 0.78:
				var k_u := ((u - 0.15) / 0.07) if u < 0.5 else ((0.85 - u) / 0.07)
				var base_k := c_ka if block_a else c_kb
				var bevel := sin(k_u * PI) * 0.08
				var mortar := smoothstep(0.0, 0.025, kerb_seam)
				var scuff := (1.0 - k_u) * 0.10
				c = (base_k + Color(bevel + grain * 0.5, bevel + grain * 0.5, bevel + grain * 0.5)).darkened(scuff).lerp(Color(0.10, 0.11, 0.16), 1.0 - mortar)
			else:
				var groove := exp(-pow((u - 0.36) * 10.0, 2.0)) + exp(-pow((u - 0.64) * 10.0, 2.0))
				var asph := (c_asph + Color(grain, grain, grain)).darkened(groove * 0.14)
				var side_d := minf(absf(u - 0.238), absf(u - 0.762))
				asph = asph.lerp(Color(0.95, 0.96, 0.96), clampf((0.0085 - side_d) * 240.0, 0.0, 1.0))
				var center_d := absf(u - 0.5)
				asph = asph.lerp(c_lane, clampf((0.0085 - center_d) * 240.0, 0.0, 1.0) * dash_alpha)
				c = asph.lerp(c_stud, clampf((0.0055 - center_d) * 320.0, 0.0, 1.0) * stud_alpha)
			_put_px(r_buf, rw, x, y, Color(c.r, c.g, c.b, 1.0))

	# 2. Biome Guardrail & Neon >>> Corner Chevron Wall (256x128)
	var bw := 256; var bh := 128
	var b_buf := PackedByteArray(); b_buf.resize(bw * bh * 4)
	var b_emit := PackedByteArray(); b_emit.resize(bw * bh * 4)
	var bar_neon: Color = theme.get("bar_neon", Color(0.22, 0.92, 1.0))
	var chev_bg: Color = theme.get("chev_bg", Color(0.06, 0.07, 0.16))
	var chev_arrow: Color = theme.get("chev_arrow", Color(1.0, 0.80, 0.18))
	var chev_neon: Color = theme.get("chev_neon", Color(1.0, 0.18, 0.68))
	for y in range(bh):
		for x in range(bw):
			var u := float(x) / float(bw)
			var c: Color
			var em := Color.BLACK
			if y < 64:
				var lv := float(y) / 64.0
				if lv < 0.16:
					var stripe := smoothstep(-0.04, 0.04, sin(u * TAU * 4.0))
					c = c_ka.lerp(c_kb, stripe)
					em = c_ka * (0.24 * (1.0 - stripe))
				else:
					var shade := 0.66 + sin((lv - 0.16) * PI * 4.0) * 0.22
					c = Color(shade * 0.88, shade * 0.92, shade)
					if absf(lv - 0.56) < 0.045:
						c = bar_neon
						em = bar_neon * 0.95
			else:
				var lv2 := float(y - 64) / 64.0
				if lv2 < 0.08 or lv2 > 0.92:
					c = Color(0.75, 0.80, 0.88)
				else:
					var dy_mid := absf(lv2 - 0.5) * 1.9
					var chev_phase := fposmod(u * 4.0 + dy_mid * 0.95, 1.0)
					var chev_mask := smoothstep(0.46, 0.50, chev_phase) * (1.0 - smoothstep(0.92, 0.96, chev_phase))
					var edge_n := smoothstep(0.43, 0.48, chev_phase) - smoothstep(0.50, 0.55, chev_phase)
					var arr_c := chev_arrow.lerp(Color.WHITE, (1.0 - dy_mid) * 0.35)
					c = chev_bg.lerp(arr_c, chev_mask)
					em = chev_arrow * (0.95 * chev_mask) + chev_neon * maxf(0.0, edge_n)
			_put_px(b_buf, bw, x, y, Color(c.r, c.g, c.b, 1.0))
			_put_px(b_emit, bw, x, y, Color(clampf(em.r, 0.0, 1.0), clampf(em.g, 0.0, 1.0), clampf(em.b, 0.0, 1.0), 1.0))

	# 3. Biome Cliff / Canyon / Glacier / Masonry Strata (128x128)
	var cw := 128; var ch_h := 128
	var c_buf := PackedByteArray(); c_buf.resize(cw * ch_h * 4)
	var cl_a: Color = theme.get("cliff_a", Color(0.66, 0.42, 0.30))
	var cl_b: Color = theme.get("cliff_b", Color(0.80, 0.56, 0.38))
	for y in range(ch_h):
		var v := float(y) / float(ch_h)
		for x in range(cw):
			var u := float(x) / float(cw)
			var strata := sin(v * PI * 14.0 + sin(u * TAU * 3.0) * 0.8) * 0.5 + 0.5
			var joint_y := smoothstep(0.0, 0.07, fposmod(v * 8.0, 1.0))
			var joint_x := smoothstep(0.0, 0.06, fposmod(u * 4.0 + floorf(v * 8.0) * 0.5, 1.0))
			var grain := (float(((x * 47 + y * 109) ^ (x * 23)) & 63) / 63.0 - 0.5) * 0.06
			var rock := cl_a.lerp(cl_b, strata) + Color(grain, grain, grain)
			var c := rock.darkened((1.0 - joint_y * joint_x) * 0.32)
			_put_px(c_buf, cw, x, y, Color(clampf(c.r, 0.0, 1.0), clampf(c.g, 0.0, 1.0), clampf(c.b, 0.0, 1.0), 1.0))

	# 4. Biome Architecture, Building Facades & Route-Number Gantry Shield (256x256)
	var aw := 256; var ah := 256
	var a_buf := PackedByteArray(); a_buf.resize(aw * ah * 4)
	var a_emit := PackedByteArray(); a_emit.resize(aw * ah * 4)
	var wall_c: Color = theme.get("arch_wall", Color(0.96, 0.91, 0.86))
	var neon_a: Color = theme.get("arch_neon_a", Color(1.0, 0.22, 0.68))
	var neon_b: Color = theme.get("arch_neon_b", Color(0.24, 0.94, 1.0))
	var route_str := str(theme.get("route_num", "86"))
	var crowd_cols: Array[Color] = [
		Color(0.96, 0.20, 0.34), Color(0.18, 0.84, 1.0), Color(1.0, 0.80, 0.20),
		Color(0.96, 0.96, 0.95), neon_a, neon_b,
	]

	for y in range(128):
		for x in range(128):
			var c := Color(0.14, 0.17, 0.28)
			var em := Color.BLACK
			if y >= 106:
				var ny := float(y - 106) / 22.0
				if ny < 0.16 or ny > 0.84:
					c = Color(0.88, 0.90, 0.96)
				elif absf(ny - 0.50) < 0.10:
					c = neon_b; em = neon_b
				else:
					c = Color(0.10, 0.16, 0.38).lerp(neon_a.darkened(0.45), sin((float(x) / 128.0) * PI))
			else:
				var row := y / 9
				var ry := y % 9
				var seat := (x / 5) + row * 31
				if ry >= 7:
					c = Color(0.30, 0.34, 0.46)
				elif (((seat * 43 + 17) ^ (seat * 11)) & 15) < 13:
					c = crowd_cols[seat % crowd_cols.size()].darkened(float(ry) * 0.03)
			_put_px(a_buf, aw, x, y, c)
			_put_px(a_emit, aw, x, y, Color(em.r, em.g, em.b, 1.0))

	for y in range(128):
		for x in range(128, 256):
			var lx := x - 128
			var c := wall_c
			var em := Color.BLACK
			if y < 8:
				c = Color(0.16, 0.18, 0.28)
				if y >= 3 and y <= 6:
					c = neon_a; em = neon_a
			elif y < 12:
				c = neon_b; em = neon_b
			else:
				var fy := (y - 12) % 29
				var fx := lx % 32
				if fy >= 25:
					c = wall_c.darkened(0.14)
				elif fx >= 4 and fx <= 27 and fy >= 4 and fy <= 22:
					var lit := (((lx / 32) + (y / 29)) % 3) != 1
					if fx == 4 or fx == 27 or fy == 4 or fy == 22 or fx == 15:
						c = Color(0.18, 0.22, 0.32)
					elif lit:
						c = Color(1.0, 0.84, 0.46).lerp(neon_b.lightened(0.35), 0.25)
						em = c * 0.62
					else:
						c = Color(0.12, 0.22, 0.42)
			_put_px(a_buf, aw, x, y, c)
			_put_px(a_emit, aw, x, y, Color(em.r, em.g, em.b, 1.0))

	for y in range(128, 256):
		var ly := y - 128
		for x in range(128):
			var c := wall_c.lerp(Color(0.84, 0.88, 0.94), 0.5)
			var em := Color.BLACK
			if ly < 48:
				if ly < 5 or ly > 44 or (x % 32 < 3):
					c = Color(0.14, 0.17, 0.26)
				else:
					c = Color(0.12, 0.30, 0.56).lerp(neon_a.lightened(0.25), float(ly) / 48.0 * 0.65)
					em = c * 0.42
			elif ly < 55:
				c = c_ka if ((x / 8) % 2 == 0) else c_kb
			else:
				var gx := x % 64
				if gx >= 7 and gx <= 56 and ly >= 62:
					var slat := 0.48 + 0.08 * sin(float(ly) * 1.4)
					c = Color(slat * 0.92, slat * 0.96, slat * 1.04)
			_put_px(a_buf, aw, x, y, c)
			_put_px(a_emit, aw, x, y, Color(em.r, em.g, em.b, 1.0))

	for y in range(128, 192):
		var ly := y - 128
		var v := float(ly) / 64.0
		for x in range(128, 256):
			var u := float(x - 128) / 128.0
			var c := Color(0.05, 0.07, 0.18)
			var em := Color.BLACK
			if ly < 4 or ly >= 60:
				c = neon_b; em = neon_b
			elif (ly >= 5 and ly < 8) or (ly >= 56 and ly < 59):
				c = neon_a; em = neon_a
			elif absf(u - 0.5) > 0.21:
				for s_k in range(4):
					var sy := 0.26 + float(s_k) * 0.16
					if absf(v - sy) < 0.04:
						var sc := neon_b if s_k == 0 else (Color(1.0, 0.82, 0.24) if s_k <= 2 else neon_a)
						c = sc; em = sc * 0.95
			_put_px(a_buf, aw, x, y, c)
			_put_px(a_emit, aw, x, y, Color(em.r, em.g, em.b, 1.0))

	_paint_italic_sdf_number(a_buf, aw, ah, Vector2(192.0, 160.0), route_str, 36.0, 2.9, 0.22, Color(1.0, 0.94, 0.40), Color(neon_a.r, neon_a.g, neon_a.b, 1.0))
	_paint_italic_sdf_number(a_emit, aw, ah, Vector2(192.0, 160.0), route_str, 36.0, 2.7, 0.22, Color(1.0, 0.86, 0.30), Color(neon_a.r, neon_a.g, neon_a.b, 1.0))

	for y in range(192, 256):
		var ly := y - 192
		for x in range(128, 256):
			var lx := x - 128
			var j_y := smoothstep(0.0, 2.0, float(ly % 16))
			var j_x := smoothstep(0.0, 2.0, float((lx + (ly / 16) * 16) % 32))
			var sh := 0.82 + 0.16 * j_x * j_y
			_put_px(a_buf, aw, x, y, Color(sh, sh, sh, 1.0))
			_put_px(a_emit, aw, x, y, Color(0.0, 0.0, 0.0, 1.0))

	return {
		"road_tex": _tex_from_buf_mip(rw, rh, r_buf),
		"bar_tex": _tex_from_buf_mip(bw, bh, b_buf),
		"bar_emit": _tex_from_buf_mip(bw, bh, b_emit),
		"cliff_tex": _tex_from_buf_mip(cw, ch_h, c_buf),
		"arch_tex": _tex_from_buf_mip(aw, ah, a_buf),
		"arch_emit": _tex_from_buf_mip(aw, ah, a_emit),
	}


static func _tex_from_buf_mip(w: int, h: int, buf: PackedByteArray) -> ImageTexture:
	var img := Image.create_from_data(w, h, false, Image.FORMAT_RGBA8, buf)
	img.generate_mipmaps()
	return ImageTexture.create_from_image(img)


static func _make_pbr_mat(tex: Texture2D, rough: float = 0.65, metal: float = 0.08) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.texture_filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS_ANISOTROPIC
	m.albedo_texture = tex
	m.roughness = rough
	m.metallic = metal
	m.specular_mode = BaseMaterial3D.SPECULAR_SCHLICK_GGX
	m.cull_mode = BaseMaterial3D.CULL_BACK
	return m


static func _put_px(buf: PackedByteArray, w: int, x: int, y: int, c: Color) -> void:
	var idx := (y * w + x) * 4
	buf[idx] = clampi(roundi(c.r * 255.0), 0, 255)
	buf[idx + 1] = clampi(roundi(c.g * 255.0), 0, 255)
	buf[idx + 2] = clampi(roundi(c.b * 255.0), 0, 255)
	buf[idx + 3] = clampi(roundi(c.a * 255.0), 0, 255)


static func _build_micrograin_normal_tex(w: int, h: int, strength: float = 0.35) -> ImageTexture:
	var buf := PackedByteArray()
	buf.resize(w * h * 4)
	for y in range(h):
		for x in range(w):
			var h0 := float(((x * 73 + y * 151) ^ (x * 19 + y * 37)) & 255) / 255.0
			var hx := float((((x + 1) * 73 + y * 151) ^ ((x + 1) * 19 + y * 37)) & 255) / 255.0
			var hy := float(((x * 73 + (y + 1) * 151) ^ (x * 19 + (y + 1) * 37)) & 255) / 255.0
			var nx := (h0 - hx) * strength
			var ny := (h0 - hy) * strength
			var n := Vector3(nx, ny, 1.0).normalized()
			_put_px(buf, w, x, y, Color(n.x * 0.5 + 0.5, n.y * 0.5 + 0.5, n.z * 0.5 + 0.5, 1.0))
	return _tex_from_buf_mip(w, h, buf)


# Smooth anti-aliased SDF 7-segment motorsport digit painter for high-res 512px textures!
static func _sdf_segment(p: Vector2, a: Vector2, b: Vector2) -> float:
	var pa := p - a
	var ba := b - a
	var h := clampf(pa.dot(ba) / maxf(ba.length_squared(), 0.0001), 0.0, 1.0)
	return (pa - ba * h).length()


const DIGIT_SEGS: Dictionary = {
	"0": [true, true, true, false, true, true, true],
	"1": [false, false, true, false, false, true, false],
	"2": [true, false, true, true, true, false, true],
	"3": [true, false, true, true, false, true, true],
	"4": [false, true, true, true, false, true, false],
	"5": [true, true, false, true, false, true, true],
	"6": [true, true, false, true, true, true, true],
	"7": [true, false, true, false, false, true, false],
	"8": [true, true, true, true, true, true, true],
	"9": [true, true, true, true, false, true, true],
	"M": [true, true, true, false, true, true, false],
}


static func _paint_italic_sdf_number(
	buf: PackedByteArray,
	tex_w: int,
	tex_h: int,
	center: Vector2,
	digits: String,
	char_h: float,
	stroke_r: float,
	slant: float,
	fg: Color,
	outline: Color
) -> void:
	var char_w := char_h * 0.56
	var gap := char_h * 0.22
	var total_w := float(digits.length()) * char_w + float(maxi(0, digits.length() - 1)) * gap
	var start_x := center.x - total_w * 0.5

	var pad := ceili(stroke_r + 6.0)
	var x_min := maxi(0, floori(start_x - absf(slant) * char_h - float(pad)))
	var x_max := mini(tex_w - 1, ceili(start_x + total_w + absf(slant) * char_h + float(pad)))
	var y_min := maxi(0, floori(center.y - char_h * 0.5 - float(pad)))
	var y_max := mini(tex_h - 1, ceili(center.y + char_h * 0.5 + float(pad)))

	for y in range(y_min, y_max + 1):
		var py := float(y) + 0.5
		var rel_y := (center.y - py) / (char_h * 0.5) # +1 top, -1 bottom
		for x in range(x_min, x_max + 1):
			var px := float(x) + 0.5 - rel_y * slant * (char_h * 0.5)
			var best_d := 999.0
			for d_i in range(digits.length()):
				var ch := digits.substr(d_i, 1)
				var mask: Array = DIGIT_SEGS.get(ch, DIGIT_SEGS["0"])
				var cx0 := start_x + float(d_i) * (char_w + gap)
				var cx1 := cx0 + char_w
				var cy_t := center.y - char_h * 0.5
				var cy_m := center.y
				var cy_b := center.y + char_h * 0.5
				var pt := Vector2(px, py)
				if bool(mask[0]): best_d = minf(best_d, _sdf_segment(pt, Vector2(cx0, cy_t), Vector2(cx1, cy_t)))
				if bool(mask[1]): best_d = minf(best_d, _sdf_segment(pt, Vector2(cx0, cy_t), Vector2(cx0, cy_m)))
				if bool(mask[2]): best_d = minf(best_d, _sdf_segment(pt, Vector2(cx1, cy_t), Vector2(cx1, cy_m)))
				if bool(mask[3]): best_d = minf(best_d, _sdf_segment(pt, Vector2(cx0, cy_m), Vector2(cx1, cy_m)))
				if bool(mask[4]): best_d = minf(best_d, _sdf_segment(pt, Vector2(cx0, cy_m), Vector2(cx0, cy_b)))
				if bool(mask[5]): best_d = minf(best_d, _sdf_segment(pt, Vector2(cx1, cy_m), Vector2(cx1, cy_b)))
				if bool(mask[6]): best_d = minf(best_d, _sdf_segment(pt, Vector2(cx0, cy_b), Vector2(cx1, cy_b)))
				if ch == "M":
					best_d = minf(best_d, _sdf_segment(pt, Vector2((cx0 + cx1) * 0.5, cy_t + char_h * 0.08), Vector2((cx0 + cx1) * 0.5, cy_m + char_h * 0.12)))

			var out_r := stroke_r + 2.2
			if best_d < out_r + 1.0:
				var idx := (y * tex_w + x) * 4
				var bg := Color(float(buf[idx]) / 255.0, float(buf[idx + 1]) / 255.0, float(buf[idx + 2]) / 255.0, 1.0)
				var out_a := clampf(out_r + 0.8 - best_d, 0.0, 1.0) * outline.a
				var fg_a := clampf(stroke_r + 0.7 - best_d, 0.0, 1.0)
				var mixed := bg.lerp(outline, out_a).lerp(fg, fg_a)
				_put_px(buf, tex_w, x, y, Color(mixed.r, mixed.g, mixed.b, 1.0))


func _build_pbr_textures_and_materials() -> void:
	var asphalt_normal := _build_micrograin_normal_tex(128, 128, 0.34)

	# 1. Smooth High-Res 512x256 Racing Asphalt, Rounded Kerb, Promenade & Coastal Lawn Texture
	var rw := 512; var rh := 256
	var r_buf := PackedByteArray()
	r_buf.resize(rw * rh * 4)
	for y in range(rh):
		var v := (float(y) + 0.5) / float(rh)
		var kerb_phase := fposmod(v * 4.0, 1.0)
		var red_block := kerb_phase < 0.5
		var kerb_seam := minf(minf(kerb_phase, 1.0 - kerb_phase), absf(kerb_phase - 0.5))
		var dash_t := fposmod(v * 2.0, 1.0)
		var dash_alpha := clampf((0.46 - dash_t) * 28.0, 0.0, 1.0) * clampf(dash_t * 28.0, 0.0, 1.0)
		var stud_alpha := clampf(1.0 - absf(dash_t - 0.53) * 42.0, 0.0, 1.0)

		for x in range(rw):
			var u := (float(x) + 0.5) / float(rw)
			var grain := (float(((x * 61 + y * 137) ^ (x * 17 + y * 29)) & 63) / 63.0 - 0.5) * 0.045
			var c: Color
			if u < 0.15 or u > 0.85:
				# Smooth architectural sandstone promenade border + lush vibrant Riviera lawn
				var dist_k := (0.15 - u) if u < 0.15 else (u - 0.85)
				if dist_k < 0.034:
					var paver := sin(v * TAU * 16.0) * 0.5 + 0.5
					c = Color(0.76 + grain, 0.68 + grain, 0.58 + grain).darkened((1.0 - smoothstep(0.06, 0.22, paver)) * 0.18)
				else:
					var mow := sin(v * TAU * 2.0) * 0.03
					c = Color(0.14 + grain * 0.7 + mow, 0.52 + grain + mow, 0.30 + grain * 0.6)
			elif u < 0.22 or u > 0.78:
				# Smooth Painted Motorsport Rumble Kerbs (Vibrant Rosso & Warm Ivory + subtle tire rubber polish)
				var k_u := ((u - 0.15) / 0.07) if u < 0.5 else ((0.85 - u) / 0.07)
				var base_k := Color(0.95, 0.16, 0.22) if red_block else Color(0.97, 0.96, 0.93)
				var bevel := sin(k_u * PI) * 0.08
				var mortar := smoothstep(0.0, 0.025, kerb_seam)
				var scuff := (1.0 - k_u) * 0.10
				c = (base_k + Color(bevel + grain * 0.5, bevel + grain * 0.5, bevel + grain * 0.5)).darkened(scuff).lerp(Color(0.14, 0.15, 0.20), 1.0 - mortar)
			else:
				# Velvety Deep-Slate GP Asphalt + Anti-Aliased Sidelines + Glowing Cat's-Eye Reflectors
				var groove := exp(-pow((u - 0.36) * 10.0, 2.0)) + exp(-pow((u - 0.64) * 10.0, 2.0))
				var asph := Color(0.145 + grain, 0.165 + grain, 0.235 + grain).darkened(groove * 0.14)

				var side_d := minf(absf(u - 0.238), absf(u - 0.762))
				var side_line := clampf((0.0085 - side_d) * 240.0, 0.0, 1.0)
				asph = asph.lerp(Color(0.96, 0.96, 0.94), side_line)

				var center_d := absf(u - 0.5)
				var center_line := clampf((0.0085 - center_d) * 240.0, 0.0, 1.0) * dash_alpha
				asph = asph.lerp(Color(1.0, 0.76, 0.16), center_line)

				var stud := clampf((0.0055 - center_d) * 320.0, 0.0, 1.0) * stud_alpha
				c = asph.lerp(Color(0.30, 0.96, 1.0), stud)
			_put_px(r_buf, rw, x, y, Color(c.r, c.g, c.b, 1.0))

	mat_road = _make_pbr_mat(_tex_from_buf_mip(rw, rh, r_buf), 0.58, 0.08)
	mat_road.normal_enabled = true
	mat_road.normal_texture = asphalt_normal
	mat_road.normal_scale = 0.42

	# 2. High-Res 256x256 Metallic W-Beam Guardrail & HDR Neon >>> Laser-Chevron Barrier Atlas!
	var bw := 256; var bh := 256
	var b_buf := PackedByteArray()
	b_buf.resize(bw * bh * 4)
	var b_emit_buf := PackedByteArray()
	b_emit_buf.resize(bw * bh * 4)
	for y in range(bh):
		var v := float(y) / float(bh)
		for x in range(bw):
			var u := float(x) / float(bw)
			var c: Color
			var em := Color(0.0, 0.0, 0.0, 1.0)
			if y < 128:
				var lv := float(y) / 128.0
				if lv < 0.16:
					var stripe := smoothstep(-0.04, 0.04, sin(u * TAU * 4.0))
					c = Color(0.95, 0.16, 0.24).lerp(Color(0.96, 0.96, 0.95), stripe)
					em = Color(0.22, 0.03, 0.06) * (1.0 - stripe)
				else:
					var corr := sin((lv - 0.16) * PI * 4.0)
					var shade := 0.66 + corr * 0.22
					c = Color(shade * 0.88, shade * 0.92, shade)
					# Smooth cyan neon accent strip embedded in guardrail channel!
					if absf(lv - 0.56) < 0.035:
						c = Color(0.25, 0.94, 1.0)
						em = Color(0.18, 0.85, 1.15)
			else:
				# Vibrant 80s Ridge-Racer Laser-Gold & Hot-Magenta >>> Corner Chevron Wall!
				var lv2 := float(y - 128) / 128.0
				if lv2 < 0.08 or lv2 > 0.92:
					c = Color(0.75, 0.80, 0.88)
				else:
					var dy_mid := absf(lv2 - 0.5) * 1.9
					var chev_phase := fposmod(u * 4.0 + dy_mid * 0.95, 1.0)
					var chev_mask := smoothstep(0.46, 0.50, chev_phase) * (1.0 - smoothstep(0.92, 0.96, chev_phase))
					var edge_neon := smoothstep(0.43, 0.48, chev_phase) - smoothstep(0.50, 0.55, chev_phase)
					var bg_panel := Color(0.06, 0.07, 0.16)
					var gold_arrow := Color(1.0, 0.80, 0.18).lerp(Color(1.0, 0.96, 0.72), 1.0 - dy_mid * 0.6)
					c = bg_panel.lerp(gold_arrow, chev_mask)
					em = Color(1.15, 0.68, 0.10) * chev_mask + Color(1.30, 0.16, 0.68) * maxf(0.0, edge_neon)
			_put_px(b_buf, bw, x, y, Color(c.r, c.g, c.b, 1.0))
			_put_px(b_emit_buf, bw, x, y, Color(clampf(em.r, 0.0, 1.0), clampf(em.g, 0.0, 1.0), clampf(em.b, 0.0, 1.0), 1.0))

	mat_barrier = _make_pbr_mat(_tex_from_buf_mip(bw, bh, b_buf), 0.34, 0.45)
	mat_barrier.emission_enabled = true
	mat_barrier.emission_texture = _tex_from_buf_mip(bw, bh, b_emit_buf)
	mat_barrier.emission_energy_multiplier = 1.45
	mat_barrier.cull_mode = BaseMaterial3D.CULL_DISABLED

	# 3. High-Res 256x256 Sculpted Mediterranean Cliff & Smooth Tunnel Concrete/Tile Texture
	var cw := 256; var ch_h := 256
	var c_buf := PackedByteArray()
	c_buf.resize(cw * ch_h * 4)
	for y in range(ch_h):
		var v := float(y) / float(ch_h)
		for x in range(cw):
			var u := float(x) / float(cw)
			var strata := sin(v * PI * 14.0 + sin(u * TAU * 3.0) * 0.8) * 0.5 + 0.5
			var joint_y := smoothstep(0.0, 0.06, fposmod(v * 8.0, 1.0))
			var joint_x := smoothstep(0.0, 0.05, fposmod(u * 4.0 + floorf(v * 8.0) * 0.5, 1.0))
			var grain := (float(((x * 47 + y * 109) ^ (x * 23)) & 63) / 63.0 - 0.5) * 0.06
			var warm_rock := Color(0.66, 0.42, 0.30).lerp(Color(0.80, 0.56, 0.38), strata) + Color(grain, grain, grain)
			var c := warm_rock.darkened((1.0 - joint_y * joint_x) * 0.34)
			_put_px(c_buf, cw, x, y, Color(c.r, c.g, c.b, 1.0))
	mat_cliff = _make_pbr_mat(_tex_from_buf_mip(cw, ch_h, c_buf), 0.76, 0.04)
	mat_cliff.normal_enabled = true
	mat_cliff.normal_texture = asphalt_normal
	mat_cliff.normal_scale = 0.55
	mat_cliff.cull_mode = BaseMaterial3D.CULL_BACK

	# 4. Smooth Specular Fresnel Ocean Shader Material
	var ocean_sh: Shader = load("res://shaders/retro_ocean.gdshader")
	mat_ocean = ShaderMaterial.new()
	mat_ocean.shader = ocean_sh

	# 5. High-Res 512x512 Riviera Resort Hotel, Stadium Crowd, Glass VIP Pit & Neon Gantry Atlas!
	mat_arch = _build_architecture_atlas_material()

	# Glossy Painted Architectural Steel / Yacht / Canopy Material
	var w_buf := PackedByteArray()
	w_buf.resize(32 * 32 * 4)
	for y in range(32):
		for x in range(32):
			_put_px(w_buf, 32, x, y, Color.WHITE)
	mat_bridge = _make_pbr_mat(_tex_from_buf_mip(32, 32, w_buf), 0.32, 0.28)
	mat_bridge.vertex_color_use_as_albedo = true
	mat_bridge.cull_mode = BaseMaterial3D.CULL_BACK

	# 6. Smooth Anti-Aliased Tropical Palm & Mediterranean Pine Foliage Materials (256x256)
	mat_foliage = _build_foliage_atlas_material()
	mat_pine = _make_pbr_mat(mat_foliage.albedo_texture, 0.56, 0.04)
	mat_pine.vertex_color_use_as_albedo = true
	mat_pine.cull_mode = BaseMaterial3D.CULL_BACK

	# 7. Crisp Checkered Start/Finish Line Material (128x32)
	var sfw := 128; var sfh := 32
	var sf_buf := PackedByteArray()
	sf_buf.resize(sfw * sfh * 4)
	for y in range(sfh):
		for x in range(sfw):
			var border := (y < 4 or y >= sfh - 4)
			var chk := ((x / 8) + (y / 8)) % 2 == 0
			var c := Color(1.0, 0.78, 0.18) if border else (Color(0.98, 0.98, 0.96) if chk else Color(0.08, 0.10, 0.16))
			_put_px(sf_buf, sfw, x, y, c)
	mat_start_line = _make_pbr_mat(_tex_from_buf_mip(sfw, sfh, sf_buf), 0.45, 0.05)

	# 8. Smooth Gaussian Car Contact Ambient-Occlusion Shadow (128x256)
	var shw := 128; var shh := 256
	var sh_buf := PackedByteArray()
	sh_buf.resize(shw * shh * 4)
	for y in range(shh):
		var ny := (float(y) - 127.5) / 118.0
		for x in range(shw):
			var nx := (float(x) - 63.5) / 56.0
			var r2 := nx * nx + ny * ny
			var a := clampf(exp(-r2 * 2.6) * 0.78 * (1.0 - smoothstep(0.75, 1.0, sqrt(r2))), 0.0, 0.74)
			_put_px(sh_buf, shw, x, y, Color(0.01, 0.02, 0.06, a))
	mat_shadow_blob = StandardMaterial3D.new()
	mat_shadow_blob.texture_filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
	mat_shadow_blob.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat_shadow_blob.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat_shadow_blob.albedo_texture = _tex_from_buf_mip(shw, shh, sh_buf)
	mat_shadow_blob.cull_mode = BaseMaterial3D.CULL_DISABLED

	# 9. Supercar Smoked Translucent Mirror Canopy Glass & HDR Trim Materials
	mat_car_glass = StandardMaterial3D.new()
	mat_car_glass.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat_car_glass.depth_draw_mode = BaseMaterial3D.DEPTH_DRAW_ALWAYS
	mat_car_glass.albedo_color = Color(0.045, 0.075, 0.145, 0.78)
	mat_car_glass.metallic = 0.55
	mat_car_glass.roughness = 0.05
	mat_car_glass.clearcoat_enabled = true
	mat_car_glass.clearcoat = 1.0
	mat_car_glass.clearcoat_roughness = 0.03
	mat_car_glass.rim_enabled = true
	mat_car_glass.rim = 0.45
	mat_car_glass.cull_mode = BaseMaterial3D.CULL_BACK

	mat_car_trim_glow = StandardMaterial3D.new()
	mat_car_trim_glow.vertex_color_use_as_albedo = true
	mat_car_trim_glow.roughness = 0.42
	mat_car_trim_glow.metallic = 0.35
	mat_car_trim_glow.cull_mode = BaseMaterial3D.CULL_BACK

	# 10. Time-Trial Ghost Car Fresnel-Style Hologram Material
	mat_ghost = StandardMaterial3D.new()
	mat_ghost.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat_ghost.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat_ghost.albedo_color = Color(0.28, 0.94, 1.0, 0.40)
	mat_ghost.cull_mode = BaseMaterial3D.CULL_DISABLED

	# 11. High-Res Tire Rubber & Sculpted 3D Metallic Alloy Wheel Materials (256x256)
	var ww := 256; var wh := 256
	var w_img_buf := PackedByteArray()
	w_img_buf.resize(ww * wh * 4)
	for y in range(wh):
		for x in range(ww):
			if x < 128:
				var u_t := float(x) / 128.0
				var v_t := float(y) / 256.0
				var groove := smoothstep(0.015, 0.03, absf(u_t - 0.28)) * smoothstep(0.015, 0.03, absf(u_t - 0.72))
				var sipes := smoothstep(0.08, 0.20, absf(sin((v_t * 14.0 + absf(u_t - 0.5) * 1.6) * PI)))
				var sh := 0.14 * (0.45 + 0.55 * groove * sipes)
				_put_px(w_img_buf, ww, x, y, Color(sh, sh * 1.04, sh * 1.18, 1.0))
			else:
				var dx := float(x - 192) + 0.5
				var dy := float(y - 128) + 0.5
				var rr := sqrt(dx * dx + dy * dy)
				var ang := atan2(dy, dx)
				var c_r := Color(0.11, 0.12, 0.16)
				# White motorsport tire sidewall stencil bands ("SOLIS RADIAL")
				if rr >= 51.0 and rr <= 56.5 and absf(sin(ang * 2.0)) > 0.48:
					var seg := smoothstep(0.1, 0.3, sin(ang * 44.0))
					c_r = c_r.lerp(Color(0.95, 0.95, 0.92), seg * 0.88)
				elif rr < 44.0:
					# Drilled metallic steel brake rotor + crimson racing brake caliper!
					var in_cal := (rr >= 20.0 and rr <= 40.0) and (ang > -0.52 and ang < 0.52)
					if in_cal:
						c_r = Color(0.94, 0.14, 0.20)
					elif rr >= 17.0 and rr <= 39.0:
						var sheen := 0.52 + 0.16 * sin(ang * 4.0)
						var hole := smoothstep(0.75, 0.92, sin(rr * 1.4) * cos(ang * 18.0))
						c_r = Color(sheen, sheen * 1.02, sheen * 1.08).darkened(hole * 0.65)
					else:
						c_r = Color(0.16, 0.18, 0.24)
				_put_px(w_img_buf, ww, x, y, Color(c_r.r, c_r.g, c_r.b, 1.0))

	mat_wheel = _make_pbr_mat(_tex_from_buf_mip(ww, wh, w_img_buf), 0.62, 0.15)
	mat_wheel.cull_mode = BaseMaterial3D.CULL_BACK

	mat_wheel_alloy = StandardMaterial3D.new()
	mat_wheel_alloy.vertex_color_use_as_albedo = true
	mat_wheel_alloy.metallic = 0.86
	mat_wheel_alloy.roughness = 0.18
	mat_wheel_alloy.clearcoat_enabled = true
	mat_wheel_alloy.clearcoat = 0.85
	mat_wheel_alloy.clearcoat_roughness = 0.08
	mat_wheel_alloy.cull_mode = BaseMaterial3D.CULL_BACK

	# 12. Skidmarks, HDR Taillight Ribbon Trails, Soft Tire Smoke, Afterburner Flames & Searchlight
	mat_skid = StandardMaterial3D.new()
	mat_skid.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat_skid.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat_skid.vertex_color_use_as_albedo = true
	mat_skid.cull_mode = BaseMaterial3D.CULL_DISABLED

	mat_ribbon_trail = StandardMaterial3D.new()
	mat_ribbon_trail.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat_ribbon_trail.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat_ribbon_trail.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
	mat_ribbon_trail.vertex_color_use_as_albedo = true
	mat_ribbon_trail.cull_mode = BaseMaterial3D.CULL_DISABLED

	# Soft Radial Tire Drift Smoke Puff Texture (64x64)
	var sm_buf := PackedByteArray()
	sm_buf.resize(64 * 64 * 4)
	for y in range(64):
		for x in range(64):
			var d := Vector2(float(x) - 31.5, float(y) - 31.5).length() / 31.0
			var a := pow(clampf(1.0 - d, 0.0, 1.0), 2.0) * 0.52
			_put_px(sm_buf, 64, x, y, Color(0.96, 0.88, 0.86, a))
	mat_smoke = StandardMaterial3D.new()
	mat_smoke.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat_smoke.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat_smoke.billboard_mode = BaseMaterial3D.BILLBOARD_ENABLED
	mat_smoke.albedo_texture = _tex_from_buf_mip(64, 64, sm_buf)
	mat_smoke.vertex_color_use_as_albedo = true

	mat_flame = StandardMaterial3D.new()
	mat_flame.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat_flame.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat_flame.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
	mat_flame.vertex_color_use_as_albedo = true
	mat_flame.cull_mode = BaseMaterial3D.CULL_DISABLED

	mat_tunnel_lamp = StandardMaterial3D.new()
	mat_tunnel_lamp.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat_tunnel_lamp.vertex_color_use_as_albedo = true
	mat_tunnel_lamp.cull_mode = BaseMaterial3D.CULL_DISABLED

	mat_searchlight = StandardMaterial3D.new()
	mat_searchlight.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat_searchlight.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat_searchlight.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
	mat_searchlight.vertex_color_use_as_albedo = true
	mat_searchlight.cull_mode = BaseMaterial3D.CULL_DISABLED

	# 13. High-Res Anti-Aliased Neon-Rim Braking Distance Signs (256x160)
	mat_sign_150 = _build_sign_material("150M", Color(0.06, 0.48, 0.30), Color(0.32, 1.0, 0.68))
	mat_sign_100 = _build_sign_material("100M", Color(0.76, 0.42, 0.05), Color(1.0, 0.88, 0.30))
	mat_sign_50 = _build_sign_material("50M", Color(0.78, 0.10, 0.22), Color(1.0, 0.46, 0.62))


func _build_architecture_atlas_material() -> StandardMaterial3D:
	# 512x512 High-Res Smooth 80s Riviera Architecture & Neon Signage Sheet (Albedo + Emissive Map!):
	# TL (0..255, 0..255): Modern Stadium Spectator Seating + Neon Sponsor Parapet
	# TR (256..511, 0..255): 80s Miami / Riviera Art-Deco Resort Hotel (Pastel Stucco, Glass Balconies & Neon Roof Trim!)
	# BL (0..255, 256..511): Glass VIP Pit Complex & Glowing Telemetry Lounges
	# BR Top (256..511, 256..383): Vibrant 80s Synth-Neon Highway Gantry Marquee
	# BR Bot (256..511, 384..511): Smooth Cut-Stone Masonry & Brushed Steel Cladding
	var aw := 512; var ah := 512
	var buf := PackedByteArray()
	buf.resize(aw * ah * 4)
	var em_buf := PackedByteArray()
	em_buf.resize(aw * ah * 4)

	var crowd_cols: Array[Color] = [
		Color(0.96, 0.20, 0.34), Color(0.18, 0.84, 1.0), Color(1.0, 0.80, 0.20),
		Color(0.96, 0.96, 0.95), Color(0.96, 0.26, 0.76), Color(0.20, 0.92, 0.56),
	]

	# 1. TL: Stadium Grandstand Crowd + Neon Cyan/Magenta Front Sponsor Strip
	for y in range(256):
		for x in range(256):
			var c := Color(0.14, 0.17, 0.28)
			var em := Color.BLACK
			if y >= 212:
				var ny := float(y - 212) / 44.0
				if ny < 0.14 or ny > 0.86:
					c = Color(0.88, 0.90, 0.96)
				elif absf(ny - 0.50) < 0.08:
					c = Color(0.20, 0.94, 1.0)
					em = Color(0.22, 0.95, 1.0)
				else:
					var grad := float(x) / 256.0
					c = Color(0.10, 0.16, 0.42).lerp(Color(0.48, 0.12, 0.46), sin(grad * PI))
			else:
				var row := y / 18
				var ry := y % 18
				var seat := (x / 9) + row * 31
				var rnd := ((seat * 43 + 17) ^ (seat * 11)) & 15
				if ry >= 14:
					c = Color(0.30, 0.34, 0.46)
				elif rnd < 13:
					var sx := (float(x % 9) - 4.0) / 3.8
					var sy := (float(ry) - 8.0) / 6.0
					var shirt := crowd_cols[seat % crowd_cols.size()]
					if ry >= 2 and ry <= 5 and absf(sx) < 0.45:
						c = Color(0.94, 0.75, 0.58)
					elif ry >= 6 and absf(sx) < 0.85:
						c = shirt.darkened(sy * 0.15)
				if ry == 4 and ((x + row * 19) % 97 == 0):
					c = Color.WHITE
					em = Color(1.0, 0.96, 0.85)
			_put_px(buf, aw, x, y, c)
			_put_px(em_buf, aw, x, y, Color(em.r, em.g, em.b, 1.0))

	# 2. TR: 80s Miami / Riviera Art-Deco Resort Hotel Facade with Glowing Neon Cornice & Glass Balconies!
	for y in range(256):
		for x in range(256, 512):
			var lx := x - 256
			var c := Color(0.96, 0.91, 0.86)
			var em := Color.BLACK
			if y < 16:
				c = Color(0.18, 0.20, 0.30)
				if y >= 6 and y <= 11:
					c = Color(1.0, 0.22, 0.68) # Hot-pink 80s art-deco neon hotel roofline!
					em = Color(1.0, 0.18, 0.64)
			elif y >= 16 and y < 22:
				c = Color(0.24, 0.94, 1.0) # Twin neon-cyan art-deco cornice tube!
				em = Color(0.18, 0.88, 1.0)
			else:
				var fy := (y - 22) % 58
				var fx := lx % 64
				if fy >= 50:
					c = Color(0.84, 0.80, 0.78)
				elif fx >= 8 and fx <= 55 and fy >= 8 and fy <= 44:
					# Curved sunset-reflecting hotel suite glass + illuminated warm rooms
					var suite_lit := (((lx / 64) + (y / 58)) % 3) != 1
					var sky_ref := float(fy - 8) / 36.0
					if fx == 8 or fx == 55 or fy == 8 or fy == 44 or fx == 31:
						c = Color(0.22, 0.26, 0.36)
					elif suite_lit:
						c = Color(1.0, 0.84, 0.46).lerp(Color(1.0, 0.56, 0.32), sky_ref)
						em = c * 0.55
					else:
						c = Color(0.14, 0.28, 0.52).lerp(Color(0.66, 0.26, 0.52), sky_ref * 0.7)
					# Frosted glass cyan-lit balcony railing along lower window half
					if fy >= 34 and fy <= 43:
						c = c.lerp(Color(0.42, 0.92, 1.0), 0.48)
						if fy == 34:
							em = Color(0.16, 0.65, 0.85)
			_put_px(buf, aw, x, y, c)
			_put_px(em_buf, aw, x, y, Color(em.r, em.g, em.b, 1.0))

	# 3. BL: Sleek Glass VIP Pit Complex & Brushed Aluminum Roll-Up Bays
	for y in range(256, 512):
		var ly := y - 256
		for x in range(256):
			var c := Color(0.86, 0.89, 0.94)
			var em := Color.BLACK
			if ly < 96:
				# Panoramic tinted VIP race-control glass lounge
				if ly < 10 or ly > 88 or (x % 64 < 5):
					c = Color(0.14, 0.17, 0.26)
				else:
					var t_v := float(ly - 10) / 78.0
					var diag := sin((float(x) + float(ly) * 1.4) * 0.06)
					c = Color(0.12, 0.32, 0.58).lerp(Color(1.0, 0.68, 0.32), t_v * 0.75)
					if diag > 0.75:
						c = c.lightened(0.28)
					em = c * 0.38
			elif ly < 110:
				c = Color(0.96, 0.16, 0.28) if ((x / 16) % 2 == 0) else Color(0.98, 0.98, 0.96)
				if ly >= 102 and ly <= 105:
					c = Color(1.0, 0.78, 0.18)
					em = Color(0.95, 0.65, 0.12)
			else:
				var gx := x % 128
				if gx >= 14 and gx <= 113 and ly >= 124:
					var slat := 0.52 + 0.08 * sin(float(ly) * 0.9)
					c = Color(slat * 0.92, slat * 0.96, slat * 1.05)
					if ly >= 240:
						var haz := ((gx / 8) % 2) == 0
						c = Color(1.0, 0.78, 0.14) if haz else Color(0.10, 0.12, 0.18)
			_put_px(buf, aw, x, y, c)
			_put_px(em_buf, aw, x, y, Color(em.r, em.g, em.b, 1.0))

	# 4. BR Top (256..511, 256..383): Vibrant 80s Synth-Neon Highway Gantry Board ("86" + Synth Sunset Stripes!)
	for y in range(256, 384):
		var ly := y - 256
		for x in range(256, 512):
			var lx := x - 256
			var u := float(lx) / 256.0
			var v := float(ly) / 128.0
			var c := Color(0.05, 0.07, 0.18)
			var em := Color.BLACK
			if ly < 8 or ly >= 120:
				c = Color(0.24, 0.94, 1.0)
				em = Color(0.20, 0.92, 1.0)
			elif ly >= 10 and ly < 16 or (ly >= 112 and ly < 118):
				c = Color(1.0, 0.18, 0.66)
				em = Color(1.0, 0.16, 0.62)
			else:
				# 80s OutRun/Ridge Racer horizontal neon speed bars across gantry wings!
				var stripe_zone := absf(u - 0.5) > 0.20
				if stripe_zone:
					for s_k in range(4):
						var sy := 0.28 + float(s_k) * 0.15
						if absf(v - sy) < 0.032:
							var sc := Color(0.22, 0.94, 1.0) if s_k == 0 else (Color(1.0, 0.80, 0.20) if s_k <= 2 else Color(1.0, 0.20, 0.64))
							c = sc
							em = sc * 0.95
			_put_px(buf, aw, x, y, c)
			_put_px(em_buf, aw, x, y, Color(em.r, em.g, em.b, 1.0))

	# Stamp crisp glowing anti-aliased italic "86" Route Shield in center of neon gantry!
	_paint_italic_sdf_number(buf, aw, ah, Vector2(384.0, 320.0), "86", 68.0, 5.2, 0.24, Color(1.0, 0.92, 0.36), Color(1.0, 0.18, 0.64, 1.0))
	_paint_italic_sdf_number(em_buf, aw, ah, Vector2(384.0, 320.0), "86", 68.0, 5.0, 0.24, Color(1.0, 0.84, 0.28), Color(0.95, 0.14, 0.58, 1.0))

	# 5. BR Bot (256..511, 384..511): Smooth Architectural Cut-Stone & Brushed Steel Cladding
	for y in range(384, 512):
		var ly := y - 384
		for x in range(256, 512):
			var lx := x - 256
			var j_y := smoothstep(0.0, 3.0, float(ly % 32))
			var j_x := smoothstep(0.0, 3.0, float((lx + (ly / 32) * 32) % 64))
			var sh := 0.84 + 0.14 * j_x * j_y
			_put_px(buf, aw, x, y, Color(sh, sh, sh, 1.0))
			_put_px(em_buf, aw, x, y, Color(0.0, 0.0, 0.0, 1.0))

	var m := _make_pbr_mat(_tex_from_buf_mip(aw, ah, buf), 0.42, 0.16)
	m.vertex_color_use_as_albedo = true
	m.emission_enabled = true
	m.emission_texture = _tex_from_buf_mip(aw, ah, em_buf)
	m.emission_energy_multiplier = 1.35
	m.cull_mode = BaseMaterial3D.CULL_BACK
	return m


func _build_foliage_atlas_material() -> StandardMaterial3D:
	var fw := 256; var fh := 256
	var buf := PackedByteArray()
	buf.resize(fw * fh * 4)
	for y in range(fh):
		var v := float(y) / float(fh)
		for x in range(fw):
			var u := float(x) / float(fw)
			var c: Color
			if x < 128:
				# Rich smooth Mediterranean pine & cypress canopy shading
				var wave := sin(u * 38.0) * cos(v * 34.0) * 0.5 + 0.5
				c = Color(0.10, 0.36, 0.22).lerp(Color(0.28, 0.68, 0.36), wave)
			elif y < 128:
				# Smooth glossy tropical Canary palm frond gradient + sunlit midrib
				var du := absf((float(x - 128) / 128.0) - 0.5) * 2.0
				var rib := sin((v * 28.0 - du * 6.0) * PI) * 0.5 + 0.5
				c = Color(0.12, 0.46, 0.24).lerp(Color(0.36, 0.78, 0.34), (1.0 - du * 0.65) * (0.72 + 0.28 * rib))
				if du < 0.07:
					c = Color(0.56, 0.84, 0.36)
			else:
				# Smooth sculpted palm trunk rings
				var ring := sin(v * PI * 28.0) * 0.5 + 0.5
				c = Color(0.32, 0.21, 0.14).lerp(Color(0.56, 0.40, 0.26), ring)
			_put_px(buf, fw, x, y, Color(c.r, c.g, c.b, 1.0))

	var m := _make_pbr_mat(_tex_from_buf_mip(fw, fh, buf), 0.56, 0.04)
	m.vertex_color_use_as_albedo = true
	m.cull_mode = BaseMaterial3D.CULL_DISABLED
	return m


func _build_sign_material(label: String, bg_col: Color, neon_col: Color) -> StandardMaterial3D:
	var sw := 256; var sh := 160
	var buf := PackedByteArray()
	buf.resize(sw * sh * 4)
	for y in range(sh):
		var v := float(y) / float(sh)
		for x in range(sw):
			var u := float(x) / float(sw)
			var dx := minf(float(x), float(sw - 1 - x))
			var dy := minf(float(y), float(sh - 1 - y))
			var edge_d := minf(dx, dy)
			var c := bg_col.darkened(v * 0.25)
			if edge_d < 4.0:
				c = Color(0.08, 0.10, 0.16)
			elif edge_d >= 7.0 and edge_d <= 12.0:
				c = neon_col
			_put_px(buf, sw, x, y, Color(c.r, c.g, c.b, 1.0))

	_paint_italic_sdf_number(buf, sw, sh, Vector2(float(sw) * 0.5, float(sh) * 0.5), label, 78.0, 6.2, 0.20, Color.WHITE, Color(0.04, 0.06, 0.14, 0.95))

	var tex := _tex_from_buf_mip(sw, sh, buf)
	var m := _make_pbr_mat(tex, 0.35, 0.20)
	m.cull_mode = BaseMaterial3D.CULL_DISABLED
	m.emission_enabled = true
	m.emission_texture = tex
	m.emission_energy_multiplier = 0.65
	return m


# ==============================================================================
# Outward-Normal Verified 3D Quad, Box & Smooth Cylinder/Tube Helpers
# ==============================================================================

static func _add_tri_checked(
	st: SurfaceTool,
	a: Vector3, b: Vector3, c: Vector3,
	na: Vector3, nb: Vector3, nc: Vector3,
	uva: Vector2, uvb: Vector2, uvc: Vector2,
	outward_hint: Vector3,
	col: Color = Color.WHITE
) -> void:
	var plane_n := (c - a).cross(b - a)
	if plane_n.length_squared() < 1e-10:
		return
	var flip := plane_n.dot(outward_hint) < 0.0
	st.set_color(col)
	if not flip:
		st.set_normal(na); st.set_uv(uva); st.add_vertex(a)
		st.set_normal(nb); st.set_uv(uvb); st.add_vertex(b)
		st.set_normal(nc); st.set_uv(uvc); st.add_vertex(c)
	else:
		st.set_normal(na); st.set_uv(uva); st.add_vertex(a)
		st.set_normal(nc); st.set_uv(uvc); st.add_vertex(c)
		st.set_normal(nb); st.set_uv(uvb); st.add_vertex(b)


static func _add_quad(
	st: SurfaceTool,
	a: Vector3,
	b: Vector3,
	c: Vector3,
	d: Vector3,
	uv_a: Vector2,
	uv_b: Vector2,
	uv_c: Vector2,
	uv_d: Vector2,
	outward_hint: Vector3,
	col: Color = Color.WHITE
) -> void:
	var plane_n := (c - a).cross(b - a)
	if plane_n.length_squared() < 1e-10:
		return
	var flip := plane_n.dot(outward_hint) < 0.0
	var nrm := (-plane_n if flip else plane_n).normalized()

	st.set_normal(nrm)
	st.set_color(col)
	if not flip:
		st.set_uv(uv_a); st.add_vertex(a)
		st.set_uv(uv_b); st.add_vertex(b)
		st.set_uv(uv_c); st.add_vertex(c)
		st.set_uv(uv_a); st.add_vertex(a)
		st.set_uv(uv_c); st.add_vertex(c)
		st.set_uv(uv_d); st.add_vertex(d)
	else:
		st.set_uv(uv_a); st.add_vertex(a)
		st.set_uv(uv_c); st.add_vertex(c)
		st.set_uv(uv_b); st.add_vertex(b)
		st.set_uv(uv_a); st.add_vertex(a)
		st.set_uv(uv_d); st.add_vertex(d)
		st.set_uv(uv_c); st.add_vertex(c)


static func _add_smooth_quad(
	st: SurfaceTool,
	a: Vector3, b: Vector3, c: Vector3, d: Vector3,
	na: Vector3, nb: Vector3, nc: Vector3, nd: Vector3,
	uva: Vector2, uvb: Vector2, uvc: Vector2, uvd: Vector2,
	outward_hint: Vector3,
	col: Color = Color.WHITE
) -> void:
	var plane_n := (c - a).cross(b - a)
	if plane_n.length_squared() < 1e-10:
		return
	var flip := plane_n.dot(outward_hint) < 0.0
	st.set_color(col)
	if not flip:
		st.set_normal(na); st.set_uv(uva); st.add_vertex(a)
		st.set_normal(nb); st.set_uv(uvb); st.add_vertex(b)
		st.set_normal(nc); st.set_uv(uvc); st.add_vertex(c)
		st.set_normal(na); st.set_uv(uva); st.add_vertex(a)
		st.set_normal(nc); st.set_uv(uvc); st.add_vertex(c)
		st.set_normal(nd); st.set_uv(uvd); st.add_vertex(d)
	else:
		st.set_normal(na); st.set_uv(uva); st.add_vertex(a)
		st.set_normal(nc); st.set_uv(uvc); st.add_vertex(c)
		st.set_normal(nb); st.set_uv(uvb); st.add_vertex(b)
		st.set_normal(na); st.set_uv(uva); st.add_vertex(a)
		st.set_normal(nd); st.set_uv(uvd); st.add_vertex(d)
		st.set_normal(nc); st.set_uv(uvc); st.add_vertex(c)


static func _add_smooth_frustum(
	st: SurfaceTool,
	p0: Vector3,
	p1: Vector3,
	r0: float,
	r1: float,
	segs: int,
	col: Color,
	uv_rect: Rect2 = Rect2(0.52, 0.76, 0.46, 0.22),
	cap_top: bool = false
) -> void:
	var axis := p1 - p0
	var len_a := axis.length()
	if len_a < 1e-5:
		return
	var up := axis / len_a
	var ref := Vector3.FORWARD if absf(up.dot(Vector3.FORWARD)) < 0.9 else Vector3.RIGHT
	var side_x := up.cross(ref).normalized()
	var side_z := side_x.cross(up).normalized()

	for i in range(segs):
		var a0 := (float(i) / float(segs)) * TAU
		var a1 := (float(i + 1) / float(segs)) * TAU
		var n0 := (side_x * cos(a0) + side_z * sin(a0)).normalized()
		var n1 := (side_x * cos(a1) + side_z * sin(a1)).normalized()

		var v00 := p0 + n0 * r0
		var v01 := p0 + n1 * r0
		var v11 := p1 + n1 * r1
		var v10 := p1 + n0 * r1

		var u0 := lerpf(uv_rect.position.x, uv_rect.end.x, float(i) / float(segs))
		var u1 := lerpf(uv_rect.position.x, uv_rect.end.x, float(i + 1) / float(segs))
		_add_smooth_quad(
			st, v00, v01, v11, v10,
			n0, n1, n1, n0,
			Vector2(u0, uv_rect.end.y), Vector2(u1, uv_rect.end.y),
			Vector2(u1, uv_rect.position.y), Vector2(u0, uv_rect.position.y),
			(n0 + n1) * 0.5, col
		)
		if cap_top and r1 > 0.001:
			_add_tri_checked(
				st, p1, v11, v10,
				up, up, up,
				uv_rect.get_center(), Vector2(u1, uv_rect.position.y), Vector2(u0, uv_rect.position.y),
				up, col
			)


static func _add_box(
	st: SurfaceTool,
	xf: Transform3D,
	half_ext: Vector3,
	col_top: Color,
	col_side: Color,
	uv_rect: Rect2 = Rect2(0.0, 0.0, 1.0, 1.0)
) -> void:
	var hx := half_ext.x
	var hy := half_ext.y
	var hz := half_ext.z
	var p000 := xf * Vector3(-hx, -hy, -hz)
	var p100 := xf * Vector3( hx, -hy, -hz)
	var p110 := xf * Vector3( hx,  hy, -hz)
	var p010 := xf * Vector3(-hx,  hy, -hz)
	var p001 := xf * Vector3(-hx, -hy,  hz)
	var p101 := xf * Vector3( hx, -hy,  hz)
	var p111 := xf * Vector3( hx,  hy,  hz)
	var p011 := xf * Vector3(-hx,  hy,  hz)

	var ua := uv_rect.position
	var ub := Vector2(uv_rect.end.x, uv_rect.position.y)
	var uc := uv_rect.end
	var ud := Vector2(uv_rect.position.x, uv_rect.end.y)

	_add_quad(st, p010, p110, p111, p011, ua, ub, uc, ud, xf.basis.y, col_top)
	_add_quad(st, p001, p101, p100, p000, ua, ub, uc, ud, -xf.basis.y, col_side.darkened(0.2))
	_add_quad(st, p011, p111, p101, p001, ua, ub, uc, ud, xf.basis.z, col_side)
	_add_quad(st, p110, p010, p000, p100, ua, ub, uc, ud, -xf.basis.z, col_side)
	_add_quad(st, p111, p110, p100, p101, ua, ub, uc, ud, xf.basis.x, col_side.darkened(0.08))
	_add_quad(st, p010, p011, p001, p000, ua, ub, uc, ud, -xf.basis.x, col_side.darkened(0.08))


# ==============================================================================
# 6 High-Polygon Smooth-Shaded 80s/90s Ridge-Racer Supercars + 512px PBR Clearcoat Liveries
# ==============================================================================

func _build_car_livery_material(livery_idx: int) -> StandardMaterial3D:
	return build_custom_car_livery_material(CAR_LIVERIES[livery_idx % CAR_LIVERIES.size()])


func build_custom_car_livery_material(info: Dictionary) -> StandardMaterial3D:
	var c_body: Color = info["body"]
	var c_stripe: Color = info["stripe"]
	var c_acc: Color = info["accent"]
	var num_str: String = str(info["num"])
	var style: int = int(info.get("livery_style", 2))

	# 512x512 Smooth Anti-Aliased Metallic Clearcoat Livery Texture with 8 Bespoke Motorsport Graphic Styles!
	var cw := 512; var ch_h := 512
	var buf := PackedByteArray()
	buf.resize(cw * ch_h * 4)

	# 1. Top Half (y: 0..255): Plan-View Hood / Roof / Decklid tailored to `style`
	for y in range(256):
		var v := float(y) / 256.0
		for x in range(cw):
			var u := (float(x) + 0.5) / float(cw)
			var d_mid := absf(u - 0.5)
			var c := c_body
			match style:
				0: # Hachiroku Panda: Clean white hood/roof with crisp red/accent outer hood pin-line!
					var pin0 := smoothstep(0.32, 0.313, d_mid) * smoothstep(0.300, 0.307, d_mid)
					c = c.lerp(c_acc, pin0 * 0.85)
				1: # Stratos Delta Group-B: Asymmetric off-center rally stripe + red edge!
					var d_off := absf(u - 0.38)
					var ral_s := smoothstep(0.075, 0.068, d_off)
					var ral_a := smoothstep(0.098, 0.092, d_off) * smoothstep(0.078, 0.084, d_off)
					c = c.lerp(c_stripe, ral_s).lerp(c_acc, ral_a)
				3: # Thunder V8 Trans-Am: Bold wide Shelby/Daytona twin muscle stripes!
					var mus_s := smoothstep(0.145, 0.138, d_mid) * smoothstep(0.028, 0.035, d_mid)
					var mus_p := smoothstep(0.165, 0.160, d_mid) * smoothstep(0.150, 0.155, d_mid)
					c = c.lerp(c_stripe, mus_s).lerp(c_acc, mus_p)
				4: # Skyline GT-X: Center dark carbon NACA spear + twin Nismo accent lines
					var n_spear := smoothstep(0.065, 0.055, d_mid) * (1.0 - smoothstep(0.34, 0.42, v))
					var n_pin := smoothstep(0.19, 0.184, d_mid) * smoothstep(0.172, 0.178, d_mid)
					c = c.lerp(c_stripe, n_spear * 0.85).lerp(c_acc, n_pin * 0.75)
				5: # Synth Raggio Miami: Triple narrow synth centerline strobes
					var m_center := smoothstep(0.020, 0.015, d_mid)
					var m_side := smoothstep(0.062, 0.056, d_mid) * smoothstep(0.042, 0.048, d_mid)
					c = c.lerp(c_stripe, m_center).lerp(c_acc, m_side)
				6: # Rosso Corsa F88: Pure Italian Scuderia finish with razor center tri-spear on nose
					var f_spear := smoothstep(0.032, 0.026, d_mid) * (1.0 - smoothstep(0.28, 0.36, v))
					c = c.lerp(c_stripe, f_spear)
				7: # Solstice 787XLM Group-C: Geometric Le Mans V-chevron across nose & pontoons!
					var chev := absf(d_mid - (v * 0.55 - 0.04))
					var ch_s := smoothstep(0.055, 0.045, chev)
					var ch_a := smoothstep(0.078, 0.070, chev) * smoothstep(0.056, 0.064, chev)
					c = c.lerp(c_stripe, ch_s).lerp(c_acc, ch_a)
				_: # Classic Kamata Solis Twin Racing Stripes
					var main_s := smoothstep(0.095, 0.088, d_mid) * smoothstep(0.024, 0.031, d_mid)
					var pin_s := smoothstep(0.116, 0.111, d_mid) * smoothstep(0.102, 0.107, d_mid)
					c = c.lerp(c_stripe, main_s).lerp(c_acc, pin_s)

			var seam := smoothstep(0.004, 0.0, absf(d_mid - 0.28)) * (1.0 if v <= 0.36 else 0.0)
			c = c.darkened(seam * 0.45)
			_put_px(buf, cw, x, y, Color(c.r, c.g, c.b, 1.0))

	# 2. Bottom Half (y: 256..511): Bespoke Side-Profile Motorsport Graphics & Door Roundel!
	for y in range(256, 512):
		var ly := y - 256
		var v := float(ly) / 256.0
		for x in range(cw):
			var u := (float(x) + 0.5) / float(cw)
			var c := c_body

			match style:
				0: # Hachiroku Two-Tone Panda Lower Beltline + Twin Upper GT-APEX Pinstripe!
					var panda := smoothstep(0.56, 0.58, v)
					var red_pin := smoothstep(0.51, 0.52, v) * (1.0 - smoothstep(0.54, 0.55, v))
					c = c.lerp(c_stripe, panda).lerp(c_acc, red_pin)
				1: # Stratos Delta Group-B Diagonal Martini/Rally Block Slashes!
					var diag := u * 1.45 + v * 0.65
					var b1 := smoothstep(0.95, 0.97, diag) * (1.0 - smoothstep(1.14, 1.16, diag))
					var b2 := smoothstep(1.20, 1.22, diag) * (1.0 - smoothstep(1.32, 1.34, diag))
					var low_band := smoothstep(0.72, 0.74, v) * (1.0 - smoothstep(0.84, 0.86, v))
					c = c.lerp(c_stripe, maxf(b1, low_band)).lerp(c_acc, b2)
				3: # Thunder V8 Trans-Am Lower Rocker Spear & Rear Quarter Hash Marks!
					var rocker := smoothstep(0.68, 0.70, v) * (1.0 - smoothstep(0.83, 0.85, v))
					var hash_t := (u - 0.16) * 18.0 + v * 2.4
					var f_hash := 0.0
					if hash_t > 0.0 and hash_t < 2.0:
						f_hash = smoothstep(0.25, 0.35, fposmod(hash_t, 1.0)) * (1.0 - smoothstep(0.70, 0.80, fposmod(hash_t, 1.0)))
					c = c.lerp(c_stripe, rocker).lerp(c_acc, f_hash)
				4: # Skyline GT-X Nismo Sweeping Front-Arch-to-Rear-Deck Slash!
					var n_line := 0.92 - u * 0.68
					var n_band := smoothstep(n_line - 0.02, n_line, v) * (1.0 - smoothstep(n_line + 0.14, n_line + 0.16, v))
					var n_acc := smoothstep(n_line - 0.06, n_line - 0.045, v) * (1.0 - smoothstep(n_line - 0.025, n_line - 0.015, v))
					c = c.lerp(c_stripe, n_band).lerp(c_acc, n_acc)
				5: # Synth Raggio 80s Miami Horizontal Strobe Speed Lines!
					for st_i in range(4):
						var sy := 0.36 + float(st_i) * 0.10
						var sb := smoothstep(sy - 0.015, sy - 0.005, v) * (1.0 - smoothstep(sy + 0.022, sy + 0.032, v))
						c = c.lerp(c_stripe if (st_i % 2 == 0) else c_acc, sb * smoothstep(0.18, 0.35, u))
				6: # Rosso Corsa F88 Clean Scuderia Flank + Black Kevlar Waistline Pin & Lower Sill!
					var kev_pin := smoothstep(0.42, 0.43, v) * (1.0 - smoothstep(0.455, 0.465, v))
					var gold_sill := smoothstep(0.81, 0.82, v) * (1.0 - smoothstep(0.86, 0.87, v))
					c = c.lerp(c_acc, kev_pin).lerp(c_stripe, gold_sill)
				7: # Solstice 787XLM Group-C Diagonal Prototype Diamonds!
					var p_d1 := absf((u - 0.62) - (0.5 - v) * 0.55)
					var g_band := smoothstep(0.11, 0.095, p_d1)
					var g_edge := smoothstep(0.14, 0.13, p_d1) * smoothstep(0.11, 0.12, p_d1)
					c = c.lerp(c_stripe, g_band).lerp(c_acc, g_edge)
				_: # Classic Kamata Solis Wedge Speed Swoosh
					var swoosh_line := 0.78 - u * 0.34
					var s_mask := smoothstep(swoosh_line - 0.02, swoosh_line + 0.01, v) * (1.0 - smoothstep(swoosh_line + 0.13, swoosh_line + 0.15, v))
					var acc_mask := smoothstep(swoosh_line - 0.055, swoosh_line - 0.04, v) * (1.0 - smoothstep(swoosh_line - 0.025, swoosh_line - 0.012, v))
					c = c.lerp(c_stripe, s_mask).lerp(c_acc, acc_mask)

			if v > 0.88:
				c = Color(0.10, 0.11, 0.16)

			# Rounded Motorsport Door Number Plate
			var dx_box := maxf(0.0, absf(u - 0.45) - 0.095)
			var dy_box := maxf(0.0, absf(v - 0.46) - 0.23)
			var r_box := sqrt(dx_box * dx_box + dy_box * dy_box)
			if r_box < 0.024:
				var border_a := smoothstep(0.024, 0.019, r_box)
				var fill_a := smoothstep(0.015, 0.010, r_box)
				var plate_fill := c_stripe if (v < 0.30) else Color(0.98, 0.98, 0.96)
				c = c.lerp(Color(0.08, 0.10, 0.18), border_a).lerp(plate_fill, fill_a)

			_put_px(buf, cw, x, y, Color(c.r, c.g, c.b, 1.0))

	_paint_italic_sdf_number(buf, cw, ch_h, Vector2(0.45 * float(cw), 256.0 + 0.52 * 256.0), num_str.substr(0, 2), 68.0, 5.4, 0.22, Color(0.08, 0.10, 0.18), Color(0.82, 0.84, 0.90, 0.8))

	var mat := _make_pbr_mat(_tex_from_buf_mip(cw, ch_h, buf), 0.17, 0.68)
	mat.clearcoat_enabled = true
	mat.clearcoat = 1.0
	mat.clearcoat_roughness = 0.06
	mat.rim_enabled = true
	mat.rim = 0.32
	mat.rim_tint = 0.35
	mat.cull_mode = BaseMaterial3D.CULL_BACK
	return mat


func _build_wheel_mesh() -> ArrayMesh:
	# 24-Segment Smooth Rounded-Shoulder Racing Slick + True 3D Sculpted 5-Twin-Spoke Gold/Chrome Alloy Wheel!
	var st_tire := SurfaceTool.new()
	st_tire.begin(Mesh.PRIMITIVE_TRIANGLES)

	var segs := 24
	var rad := 0.342
	var sh_rad := 0.312
	var rim_rad := 0.236
	var hw := 0.162
	var tread_hw := 0.136
	var dish_hw := 0.112

	var rim_center := Vector2(0.75, 0.50)

	for i in range(segs):
		var a0 := (float(i) / float(segs)) * TAU
		var a1 := (float(i + 1) / float(segs)) * TAU
		var s0 := sin(a0); var c0 := cos(a0)
		var s1 := sin(a1); var c1 := cos(a1)

		var n0 := Vector3(0.0, s0, c0)
		var n1 := Vector3(0.0, s1, c1)

		var tl0 := n0 * rad + Vector3(-tread_hw, 0, 0)
		var tr0 := n0 * rad + Vector3( tread_hw, 0, 0)
		var tr1 := n1 * rad + Vector3( tread_hw, 0, 0)
		var tl1 := n1 * rad + Vector3(-tread_hw, 0, 0)

		var v0 := float(i) / float(segs) * 3.0
		var v1 := float(i + 1) / float(segs) * 3.0
		_add_smooth_quad(
			st_tire, tl0, tr0, tr1, tl1,
			n0, n0, n1, n1,
			Vector2(0.03, v0), Vector2(0.47, v0), Vector2(0.47, v1), Vector2(0.03, v1),
			(n0 + n1) * 0.5
		)

		# Rounded Tire Sidewall Shoulders (+X & -X)
		var sr0 := n0 * sh_rad + Vector3(hw, 0, 0)
		var sr1 := n1 * sh_rad + Vector3(hw, 0, 0)
		var sl0 := n0 * sh_rad + Vector3(-hw, 0, 0)
		var sl1 := n1 * sh_rad + Vector3(-hw, 0, 0)

		var nr0 := (n0 * 0.65 + Vector3.RIGHT * 0.75).normalized()
		var nr1 := (n1 * 0.65 + Vector3.RIGHT * 0.75).normalized()
		var nl0 := (n0 * 0.65 + Vector3.LEFT * 0.75).normalized()
		var nl1 := (n1 * 0.65 + Vector3.LEFT * 0.75).normalized()

		var uv_sw0 := rim_center + Vector2(c0, s0) * 0.238
		var uv_sw1 := rim_center + Vector2(c1, s1) * 0.238
		var uv_rm0 := rim_center + Vector2(c0, s0) * 0.178
		var uv_rm1 := rim_center + Vector2(c1, s1) * 0.178
		var uv_br0 := rim_center + Vector2(c0, s0) * 0.165
		var uv_br1 := rim_center + Vector2(c1, s1) * 0.165

		_add_smooth_quad(st_tire, tr0, sr0, sr1, tr1, n0, nr0, nr1, n1, uv_sw0, uv_sw0, uv_sw1, uv_sw1, nr0)
		_add_smooth_quad(st_tire, sl0, tl0, tl1, sl1, nl0, n0, n1, nl1, uv_sw0, uv_sw0, uv_sw1, uv_sw1, nl0)

		var rr0 := n0 * rim_rad + Vector3(hw, 0, 0)
		var rr1 := n1 * rim_rad + Vector3(hw, 0, 0)
		var rl0 := n0 * rim_rad + Vector3(-hw, 0, 0)
		var rl1 := n1 * rim_rad + Vector3(-hw, 0, 0)

		_add_smooth_quad(st_tire, sr0, rr0, rr1, sr1, Vector3.RIGHT, Vector3.RIGHT, Vector3.RIGHT, Vector3.RIGHT, uv_sw0, uv_rm0, uv_rm1, uv_sw1, Vector3.RIGHT)
		_add_smooth_quad(st_tire, rl0, sl0, sl1, rl1, Vector3.LEFT, Vector3.LEFT, Vector3.LEFT, Vector3.LEFT, uv_rm0, uv_sw0, uv_sw1, uv_rm1, Vector3.LEFT)

		# Recessed Brake Rotor Disc Plane behind 3D Spokes!
		var br_r := n0 * (rim_rad * 0.94) + Vector3(dish_hw - 0.015, 0, 0)
		var br_r1 := n1 * (rim_rad * 0.94) + Vector3(dish_hw - 0.015, 0, 0)
		_add_tri_checked(
			st_tire, Vector3(dish_hw - 0.015, 0, 0), br_r1, br_r,
			Vector3.RIGHT, Vector3.RIGHT, Vector3.RIGHT,
			rim_center, uv_br1, uv_br0, Vector3.RIGHT
		)

		var bl_r := n0 * (rim_rad * 0.94) + Vector3(-dish_hw + 0.015, 0, 0)
		var bl_r1 := n1 * (rim_rad * 0.94) + Vector3(-dish_hw + 0.015, 0, 0)
		_add_tri_checked(
			st_tire, Vector3(-dish_hw + 0.015, 0, 0), bl_r, bl_r1,
			Vector3.LEFT, Vector3.LEFT, Vector3.LEFT,
			rim_center, uv_br0, uv_br1, Vector3.LEFT
		)

	var am := st_tire.commit()
	am.surface_set_material(0, mat_wheel)

	# --- SURFACE 1: TRUE 3D SCULPTED METALLIC DEEP-DISH RIM BARREL & 5-TWIN-SPOKE ALLOY STAR ---
	var st_rim := SurfaceTool.new()
	st_rim.begin(Mesh.PRIMITIVE_TRIANGLES)
	var gold_rim := Color(0.98, 0.82, 0.38)
	var chrome_lip := Color(0.94, 0.96, 1.0)
	var red_nut := Color(0.92, 0.14, 0.22)

	for i in range(segs):
		var a0 := (float(i) / float(segs)) * TAU
		var a1 := (float(i + 1) / float(segs)) * TAU
		var n0 := Vector3(0.0, sin(a0), cos(a0))
		var n1 := Vector3(0.0, sin(a1), cos(a1))
		for side: float in [-1.0, 1.0]:
			var outer0 := n0 * rim_rad + Vector3(side * hw, 0, 0)
			var outer1 := n1 * rim_rad + Vector3(side * hw, 0, 0)
			var inner0 := n0 * (rim_rad * 0.91) + Vector3(side * dish_hw, 0, 0)
			var inner1 := n1 * (rim_rad * 0.91) + Vector3(side * dish_hw, 0, 0)
			_add_smooth_quad(st_rim, outer0, inner0, inner1, outer1, -n0, -n0, -n1, -n1, Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector2.DOWN, -n0 + Vector3(side * 0.3, 0, 0), chrome_lip)

	for side: float in [-1.0, 1.0]:
		# Center Hub & Anodized Centerlock Nut
		_add_smooth_frustum(st_rim, Vector3(side * (dish_hw - 0.01), 0, 0), Vector3(side * (dish_hw + 0.025), 0, 0), 0.064, 0.056, 12, gold_rim, Rect2(0, 0, 1, 1), true)
		_add_smooth_frustum(st_rim, Vector3(side * (dish_hw + 0.024), 0, 0), Vector3(side * (dish_hw + 0.040), 0, 0), 0.032, 0.026, 10, red_nut, Rect2(0, 0, 1, 1), true)
		# 5 Sculpted Twin-Split 3D Alloy Spokes!
		for sp_i in range(5):
			var base_a := (float(sp_i) / 5.0) * TAU
			for sub_a: float in [-0.12, 0.12]:
				var ang := base_a + sub_a
				var sp_b := Basis(Vector3.RIGHT, ang)
				var sp_mid := Vector3(side * (dish_hw + 0.016), 0, 0) + sp_b * Vector3(0, 0.125, 0)
				_add_box(st_rim, Transform3D(sp_b, sp_mid), Vector3(0.012, 0.092, 0.014), gold_rim, gold_rim.darkened(0.12))

	st_rim.commit(am)
	am.surface_set_material(1, mat_wheel_alloy)
	return am


func _build_wheel_mesh_lod() -> ArrayMesh:
	# Streamlined 14-Segment Distance LOD Wheel (>26m on RG477V, >12m on SW_PLAYTEST) — 12x fewer triangles!
	var st_tire := SurfaceTool.new()
	st_tire.begin(Mesh.PRIMITIVE_TRIANGLES)
	var st_rim := SurfaceTool.new()
	st_rim.begin(Mesh.PRIMITIVE_TRIANGLES)

	var segs := 14
	var rad := 0.342
	var rim_rad := 0.232
	var hw := 0.158
	var rim_center := Vector2(0.75, 0.50)
	var gold_rim := Color(0.96, 0.80, 0.36)

	for i in range(segs):
		var a0 := (float(i) / float(segs)) * TAU
		var a1 := (float(i + 1) / float(segs)) * TAU
		var s0 := sin(a0); var c0 := cos(a0)
		var s1 := sin(a1); var c1 := cos(a1)
		var n0 := Vector3(0.0, s0, c0)
		var n1 := Vector3(0.0, s1, c1)

		var tl0 := n0 * rad + Vector3(-hw, 0, 0)
		var tr0 := n0 * rad + Vector3( hw, 0, 0)
		var tr1 := n1 * rad + Vector3( hw, 0, 0)
		var tl1 := n1 * rad + Vector3(-hw, 0, 0)
		var v0 := float(i) / float(segs) * 3.0
		var v1 := float(i + 1) / float(segs) * 3.0
		_add_smooth_quad(st_tire, tl0, tr0, tr1, tl1, n0, n0, n1, n1, Vector2(0.03, v0), Vector2(0.47, v0), Vector2(0.47, v1), Vector2(0.03, v1), (n0 + n1) * 0.5)

		var uv_sw0 := rim_center + Vector2(c0, s0) * 0.238
		var uv_sw1 := rim_center + Vector2(c1, s1) * 0.238
		var uv_rm0 := rim_center + Vector2(c0, s0) * 0.175
		var uv_rm1 := rim_center + Vector2(c1, s1) * 0.175

		var rr0 := n0 * rim_rad + Vector3(hw, 0, 0)
		var rr1 := n1 * rim_rad + Vector3(hw, 0, 0)
		var rl0 := n0 * rim_rad + Vector3(-hw, 0, 0)
		var rl1 := n1 * rim_rad + Vector3(-hw, 0, 0)
		_add_smooth_quad(st_tire, tr0, rr0, rr1, tr1, Vector3.RIGHT, Vector3.RIGHT, Vector3.RIGHT, Vector3.RIGHT, uv_sw0, uv_rm0, uv_rm1, uv_sw1, Vector3.RIGHT)
		_add_smooth_quad(st_tire, rl0, tl0, tl1, rl1, Vector3.LEFT, Vector3.LEFT, Vector3.LEFT, Vector3.LEFT, uv_rm0, uv_sw0, uv_sw1, uv_rm1, Vector3.LEFT)

		_add_tri_checked(st_rim, Vector3(hw, 0, 0), rr1, rr0, Vector3.RIGHT, Vector3.RIGHT, Vector3.RIGHT, Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector3.RIGHT, gold_rim)
		_add_tri_checked(st_rim, Vector3(-hw, 0, 0), rl0, rl1, Vector3.LEFT, Vector3.LEFT, Vector3.LEFT, Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector3.LEFT, gold_rim)

	var am := st_tire.commit()
	am.surface_set_material(0, mat_wheel)
	st_rim.commit(am)
	am.surface_set_material(1, mat_wheel_alloy)
	return am


func build_track_meshes(track: TrackData) -> Dictionary:
	apply_track_theme(track.definition)
	# Split circuit road, barriers & cliffs into 8 spatial sector ArrayMesh chunks so Godot's
	# frustum culler skips ~65-75% of off-camera geometry every frame on both RG477V & desktop!
	var st_lamps := SurfaceTool.new()
	st_lamps.begin(Mesh.PRIMITIVE_TRIANGLES)
	var has_lamps := false

	var road_chunks: Array[ArrayMesh] = []
	var bar_chunks: Array[ArrayMesh] = []
	var cliff_chunks: Array[ArrayMesh] = []

	var n := TrackData.SAMPLE_COUNT
	var chunk_span := ceili(float(n) / float(TRACK_CHUNKS))
	var v_road := 0.0
	var v_bar := 0.0

	for chunk_idx in range(TRACK_CHUNKS):
		var i_start := chunk_idx * chunk_span
		var i_end := mini(n, (chunk_idx + 1) * chunk_span)
		if i_start >= i_end:
			break

		var st_road := SurfaceTool.new()
		st_road.begin(Mesh.PRIMITIVE_TRIANGLES)
		var st_bar := SurfaceTool.new()
		st_bar.begin(Mesh.PRIMITIVE_TRIANGLES)
		var st_cliff := SurfaceTool.new()
		st_cliff.begin(Mesh.PRIMITIVE_TRIANGLES)

		for i in range(i_start, i_end):
			var prev_i := (i - 1 + n) % n
			var j := (i + 1) % n
			var p0 := track.pts[i]; var p1 := track.pts[j]
			var r0 := track.rights[i]; var r1 := track.rights[j]
			var u0 := track.normals[i]; var u1 := track.normals[j]
			var hw0 := track.half_widths[i]; var hw1 := track.half_widths[j]
			var seg_len := p0.distance_to(p1)

			var vr0 := v_road
			var vr1 := v_road + seg_len * 0.14
			v_road = vr1

			var kw := TrackData.KERB_WIDTH
			var aw := TrackData.APRON_EXTRA
			var kh := 0.085

			# Smooth 9-Vertex Rounded-Bevel Cross-Section Ribbon
			var xs0: Array[Vector3] = [
				p0 - r0 * (hw0 + aw) - u0 * 0.03,
				p0 - r0 * (hw0 + kw) + u0 * (kh * 0.35),
				p0 - r0 * (hw0 + kw * 0.55) + u0 * kh,
				p0 - r0 * hw0 + u0 * (kh * 0.45),
				p0 - r0 * (hw0 - 0.18),
				p0 + r0 * (hw0 - 0.18),
				p0 + r0 * hw0 + u0 * (kh * 0.45),
				p0 + r0 * (hw0 + kw * 0.55) + u0 * kh,
				p0 + r0 * (hw0 + kw) + u0 * (kh * 0.35),
				p0 + r0 * (hw0 + aw) - u0 * 0.03,
			]
			var xs1: Array[Vector3] = [
				p1 - r1 * (hw1 + aw) - u1 * 0.03,
				p1 - r1 * (hw1 + kw) + u1 * (kh * 0.35),
				p1 - r1 * (hw1 + kw * 0.55) + u1 * kh,
				p1 - r1 * hw1 + u1 * (kh * 0.45),
				p1 - r1 * (hw1 - 0.18),
				p1 + r1 * (hw1 - 0.18),
				p1 + r1 * hw1 + u1 * (kh * 0.45),
				p1 + r1 * (hw1 + kw * 0.55) + u1 * kh,
				p1 + r1 * (hw1 + kw) + u1 * (kh * 0.35),
				p1 + r1 * (hw1 + aw) - u1 * 0.03,
			]
			var u_coords: Array[float] = [0.01, 0.15, 0.185, 0.218, 0.225, 0.775, 0.782, 0.815, 0.85, 0.99]

			for k in range(xs0.size() - 1):
				_add_smooth_quad(
					st_road,
					xs0[k], xs0[k + 1], xs1[k + 1], xs1[k],
					u0, u0, u1, u1,
					Vector2(u_coords[k], vr0), Vector2(u_coords[k + 1], vr0),
					Vector2(u_coords[k + 1], vr1), Vector2(u_coords[k], vr1),
					u0
				)

			# 3D Metallic Guardrails + HDR Laser-Gold/Magenta >>> Corner Chevron Walls!
			var curv := (track.curvatures[i] + track.curvatures[j]) * 0.5
			var left_is_chevron := curv > 0.0068
			var right_is_chevron := curv < -0.0068

			var vb0 := v_bar
			var vb1 := v_bar + seg_len * 0.22
			v_bar = vb1

			var bar_h_l := 1.54 if left_is_chevron else 0.96
			var bar_h_r := 1.54 if right_is_chevron else 0.96
			var bar_t := 0.30

			var l_uv_y0 := 0.52 if left_is_chevron else 0.02
			var l_uv_y1 := 0.98 if left_is_chevron else 0.48
			var lb0 := xs0[0]; var lb1 := xs1[0]
			_add_smooth_quad(
				st_bar,
				lb0 + u0 * bar_h_l, lb1 + u1 * bar_h_l, lb1, lb0,
				r0, r1, r1, r0,
				Vector2(vb0, l_uv_y0), Vector2(vb1, l_uv_y0), Vector2(vb1, l_uv_y1), Vector2(vb0, l_uv_y1),
				r0
			)
			_add_quad(
				st_bar,
				lb0 - r0 * bar_t + u0 * bar_h_l, lb0 + u0 * bar_h_l, lb1 + u1 * bar_h_l, lb1 - r1 * bar_t + u1 * bar_h_l,
				Vector2(vb0, l_uv_y0), Vector2(vb0, l_uv_y0 + 0.04), Vector2(vb1, l_uv_y0 + 0.04), Vector2(vb1, l_uv_y0),
				u0
			)

			var r_uv_y0 := 0.52 if right_is_chevron else 0.02
			var r_uv_y1 := 0.98 if right_is_chevron else 0.48
			var rb0 := xs0[9]; var rb1 := xs1[9]
			_add_smooth_quad(
				st_bar,
				rb1 + u1 * bar_h_r, rb0 + u0 * bar_h_r, rb0, rb1,
				-r1, -r0, -r0, -r1,
				Vector2(vb1, r_uv_y0), Vector2(vb0, r_uv_y0), Vector2(vb0, r_uv_y1), Vector2(vb1, r_uv_y1),
				-r0
			)
			_add_quad(
				st_bar,
				rb0 + u0 * bar_h_r, rb0 + r0 * bar_t + u0 * bar_h_r, rb1 + r1 * bar_t + u1 * bar_h_r, rb1 + u1 * bar_h_r,
				Vector2(vb0, r_uv_y0 + 0.04), Vector2(vb0, r_uv_y0), Vector2(vb1, r_uv_y0), Vector2(vb1, r_uv_y0 + 0.04),
				u0
			)

			# Biome Bluff Terrace / Viaduct Skirt down below the Water/Sand/Lava/Ice/Cloud floor
			var floor_y := float(track.definition.get("surface_y", -1.65)) - 1.25
			var terr_l := 10.2
			var terr_r0 := 8.0 if p0.y > 7.2 else 2.2
			var terr_r1 := 8.0 if p1.y > 7.2 else 2.2

			var out_l0 := lb0 - r0 * terr_l - Vector3(0.0, 0.08, 0.0)
			var out_l1 := lb1 - r1 * terr_l - Vector3(0.0, 0.08, 0.0)
			var out_r0 := rb0 + r0 * terr_r0 - Vector3(0.0, 0.08, 0.0)
			var out_r1 := rb1 + r1 * terr_r1 - Vector3(0.0, 0.08, 0.0)

			_add_quad(st_cliff, out_l0, lb0, lb1, out_l1, Vector2(0.0, vb0 * 0.4), Vector2(0.8, vb0 * 0.4), Vector2(0.8, vb1 * 0.4), Vector2(0.0, vb1 * 0.4), Vector3.UP)
			_add_quad(st_cliff, rb0, out_r0, out_r1, rb1, Vector2(0.0, vb0 * 0.4), Vector2(0.6, vb0 * 0.4), Vector2(0.6, vb1 * 0.4), Vector2(0.0, vb1 * 0.4), Vector3.UP)
			_add_quad(st_cliff, out_l1, out_l0, Vector3(out_l0.x, floor_y, out_l0.z), Vector3(out_l1.x, floor_y, out_l1.z), Vector2(vb1 * 0.4, 0.0), Vector2(vb0 * 0.4, 0.0), Vector2(vb0 * 0.4, 1.8), Vector2(vb1 * 0.4, 1.8), -r0)
			_add_quad(st_cliff, out_r0, out_r1, Vector3(out_r1.x, floor_y, out_r1.z), Vector3(out_r0.x, floor_y, out_r0.z), Vector2(vb0 * 0.4, 0.0), Vector2(vb1 * 0.4, 0.0), Vector2(vb1 * 0.4, 1.8), Vector2(vb0 * 0.4, 1.8), r0)

			# Watertight Continuous 14-Segment Tunnel Vault (outside guardrails -> zero sky leaks & continuous barriers!)
			if track.tunnels[i] > 0.22:
				var is_portal_in := track.tunnels[prev_i] <= 0.22
				var is_portal_out := track.tunnels[j] <= 0.22
				var is_rib := (i % 4 == 0)
				var tw0 := hw0 + aw + 0.34
				var tw1 := hw1 + aw + 0.34
				var arch_segs := 14
				var arch_h := 8.2
				var base_tint := Color(0.84, 0.82, 0.88)
				var rib_tint := Color(0.56, 0.58, 0.68)
				if track.biome == "arctic":
					base_tint = Color(0.76, 0.94, 1.0)
					rib_tint = Color(0.42, 0.78, 0.96)
				elif track.biome == "volcanic":
					base_tint = Color(0.44, 0.34, 0.32)
					rib_tint = Color(0.26, 0.18, 0.18)
				elif track.biome == "eclipse":
					base_tint = Color(0.98, 0.96, 0.92)
					rib_tint = Color(0.86, 0.74, 0.50)

				var fwd_b := Basis(r0, u0, -track.tangents[i]).orthonormalized()
				var mid_p := (p0 + p1) * 0.5

				for a_i in range(arch_segs):
					var th0 := (float(a_i) / float(arch_segs)) * PI
					var th1 := (float(a_i + 1) / float(arch_segs)) * PI
					var c_th0 := cos(th0); var s_th0 := sin(th0)
					var c_th1 := cos(th1); var s_th1 := sin(th1)

					var a00 := p0 + r0 * (c_th0 * tw0) + u0 * (s_th0 * arch_h)
					var a01 := p0 + r0 * (c_th1 * tw0) + u0 * (s_th1 * arch_h)
					var a11 := p1 + r1 * (c_th1 * tw1) + u1 * (s_th1 * arch_h)
					var a10 := p1 + r1 * (c_th0 * tw1) + u1 * (s_th0 * arch_h)

					var n00 := (-r0 * c_th0 - u0 * s_th0).normalized()
					var n01 := (-r0 * c_th1 - u0 * s_th1).normalized()
					var n11 := (-r1 * c_th1 - u1 * s_th1).normalized()
					var n10 := (-r1 * c_th0 - u1 * s_th0).normalized()
					_add_smooth_quad(
						st_cliff, a00, a01, a11, a10,
						n00, n01, n11, n10,
						Vector2(float(a_i) * 0.25, vr0 * 0.5), Vector2(float(a_i + 1) * 0.25, vr0 * 0.5),
						Vector2(float(a_i + 1) * 0.25, vr1 * 0.5), Vector2(float(a_i) * 0.25, vr1 * 0.5),
						(n00 + n01) * 0.5, base_tint
					)
					var o00 := p0 + r0 * (c_th0 * (tw0 + 5.2)) + u0 * (s_th0 * (arch_h + 4.8))
					var o01 := p0 + r0 * (c_th1 * (tw0 + 5.2)) + u0 * (s_th1 * (arch_h + 4.8))
					var o11 := p1 + r1 * (c_th1 * (tw1 + 5.2)) + u1 * (s_th1 * (arch_h + 4.8))
					var o10 := p1 + r1 * (c_th0 * (tw1 + 5.2)) + u1 * (s_th0 * (arch_h + 4.8))
					_add_smooth_quad(
						st_cliff, o01, o00, o10, o11,
						-n01, -n00, -n10, -n11,
						Vector2(float(a_i + 1) * 0.25, vr0 * 0.5), Vector2(float(a_i) * 0.25, vr0 * 0.5),
						Vector2(float(a_i) * 0.25, vr1 * 0.5), Vector2(float(a_i + 1) * 0.25, vr1 * 0.5),
						-(n00 + n01) * 0.5
					)
					if is_portal_in:
						_add_quad(st_cliff, a00, a01, o01, o00, Vector2(0, 0), Vector2(0.5, 0), Vector2(0.5, 0.5), Vector2(0, 0.5), -track.tangents[i])
					if is_portal_out:
						_add_quad(st_cliff, a10, o10, o11, a11, Vector2(0, 0), Vector2(0.5, 0), Vector2(0.5, 0.5), Vector2(0, 0.5), track.tangents[j])

					# Continuous Flush 3D Structural Arch Ribs hugging the elliptical tunnel vault (zero protruding box spikes!)
					if is_rib:
						var rib_in := 0.28
						var r00 := a00 + n00 * rib_in
						var r01 := a01 + n01 * rib_in
						var r11 := a11 + n11 * rib_in
						var r10 := a10 + n10 * rib_in
						_add_smooth_quad(
							st_cliff, r00, r01, r11, r10,
							n00, n01, n11, n10,
							Vector2(0.0, 0.0), Vector2(0.25, 0.0), Vector2(0.25, 0.25), Vector2(0.0, 0.25),
							(n00 + n01) * 0.5, rib_tint
						)
						_add_quad(st_cliff, a00, a01, r01, r00, Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector2.DOWN, -track.tangents[i], rib_tint.darkened(0.16))
						_add_quad(st_cliff, r10, r11, a11, a10, Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector2.DOWN, track.tangents[j], rib_tint.darkened(0.16))

				# Continuous Wall-Mounted Biome-Tinted Neon Speed-Strips & Recessed Framed Ceiling Luminaires!
				has_lamps = true
				var acc_c: Color = track.definition.get("accent", Color(0.24, 0.92, 1.0))
				var sec_c: Color = track.definition.get("secondary", Color(1.0, 0.24, 0.68))
				var neon_a := Color(acc_c.r * 1.45 + 0.08, acc_c.g * 1.45 + 0.08, acc_c.b * 1.45 + 0.08)
				var neon_b := Color(sec_c.r * 1.45 + 0.08, sec_c.g * 1.45 + 0.08, sec_c.b * 1.45 + 0.08)
				var hdr_gold := Color(2.15, 1.65, 0.72)

				for strip_idx in range(2):
					var th_lo := 0.23 if strip_idx == 0 else 0.30
					var th_hi := th_lo + 0.018
					var sc_col := neon_a if strip_idx == 0 else neon_b
					for side_th: Array in [[th_lo, th_hi], [PI - th_hi, PI - th_lo]]:
						var ta := float(side_th[0])
						var tb := float(side_th[1])
						var inset := 0.992
						var s00 := p0 + r0 * (cos(ta) * tw0 * inset) + u0 * (sin(ta) * arch_h * inset)
						var s01 := p0 + r0 * (cos(tb) * tw0 * inset) + u0 * (sin(tb) * arch_h * inset)
						var s11 := p1 + r1 * (cos(tb) * tw1 * inset) + u1 * (sin(tb) * arch_h * inset)
						var s10 := p1 + r1 * (cos(ta) * tw1 * inset) + u1 * (sin(ta) * arch_h * inset)
						var sn := (-r0 * cos((ta + tb) * 0.5) - u0 * sin((ta + tb) * 0.5)).normalized()
						_add_quad(st_lamps, s00, s01, s11, s10, Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector2.DOWN, sn, sc_col)

				if (i % 3) == 1:
					for lx_th: float in [PI * 0.38, PI * 0.62]:
						var lp_n := (-r0 * cos(lx_th) - u0 * sin(lx_th)).normalized()
						var lp_tan := (-r0 * sin(lx_th) + u0 * cos(lx_th)).normalized()
						var lp_b := Basis(lp_tan, lp_n, -track.tangents[i]).orthonormalized()
						var lp_pos := mid_p + r0 * (cos(lx_th) * (tw0 - 0.16)) + u0 * (sin(lx_th) * (arch_h - 0.16))
						_add_box(st_cliff, Transform3D(lp_b, lp_pos), Vector3(0.54, 0.08, 1.10), Color(0.18, 0.20, 0.28), Color(0.14, 0.16, 0.24))
						_add_box(st_lamps, Transform3D(lp_b, lp_pos + lp_n * 0.06), Vector3(0.42, 0.03, 0.96), hdr_gold, hdr_gold)

		var rm := st_road.commit()
		rm.surface_set_material(0, mat_road)
		road_chunks.append(rm)

		var bm := st_bar.commit()
		bm.surface_set_material(0, mat_barrier)
		bar_chunks.append(bm)

		var cm := st_cliff.commit()
		cm.surface_set_material(0, mat_cliff)
		cliff_chunks.append(cm)

	var arch_built: Dictionary
	if track.biome == "riviera":
		arch_built = _build_solis_landmarks(track, st_lamps, has_lamps)
		arch_built["prop_a_mesh"] = tree_pine_mesh
		arch_built["prop_b_mesh"] = tree_palm_mesh
		arch_built["lamp_mesh"] = streetlamp_mesh
		arch_built["beacon_mesh"] = searchlight_mesh
		arch_built["beacon_pos"] = Vector3(318.0, 54.8, -266.0)
	else:
		arch_built = BiomeLandmarks3D.build_for_track(self, track, st_lamps, has_lamps)

	return {
		"road": road_chunks[0],
		"barrier": bar_chunks[0],
		"cliff": cliff_chunks[0],
		"road_chunks": road_chunks,
		"barrier_chunks": bar_chunks,
		"cliff_chunks": cliff_chunks,
		"start_decal": _build_start_finish_decal(track),
		"landmarks": arch_built["landmarks"],
		"arch": arch_built["arch"],
		"lamps": arch_built["lamps"],
		"prop_a_mesh": arch_built["prop_a_mesh"],
		"prop_b_mesh": arch_built["prop_b_mesh"],
		"lamp_mesh": arch_built["lamp_mesh"],
		"beacon_mesh": arch_built.get("beacon_mesh", null),
		"beacon_pos": arch_built.get("beacon_pos", Vector3.ZERO),
	}


func _build_start_finish_decal(track: TrackData) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var smp0 := track.sample_at_s(track.start_s - 1.9)
	var smp1 := track.sample_at_s(track.start_s + 1.9)
	var p0: Vector3 = smp0["pos"] + (smp0["normal"] as Vector3) * 0.032
	var p1: Vector3 = smp1["pos"] + (smp1["normal"] as Vector3) * 0.032
	var r0: Vector3 = smp0["right"]
	var r1: Vector3 = smp1["right"]
	var hw := float(smp0["half_width"]) * 0.96
	_add_quad(
		st,
		p0 - r0 * hw, p0 + r0 * hw, p1 + r1 * hw, p1 - r1 * hw,
		Vector2(0.0, 0.0), Vector2(1.0, 0.0), Vector2(1.0, 1.0), Vector2(0.0, 1.0),
		smp0["normal"]
	)
	var am := st.commit()
	am.surface_set_material(0, mat_start_line)
	return am


func _add_neon_highway_gantry(
	st_arch: SurfaceTool,
	st_steel: SurfaceTool,
	st_lamps: SurfaceTool,
	track: TrackData,
	at_s: float,
	neon_primary: Color,
	neon_secondary: Color
) -> void:
	var gs := track.sample_at_s(at_s)
	var gp: Vector3 = gs["pos"]
	var gr: Vector3 = gs["right"]
	var gf: Vector3 = gs["forward"]
	var g_basis := Basis(gr, Vector3.UP, -gf).orthonormalized()
	var span_w := float(gs["half_width"]) + TrackData.APRON_EXTRA + 0.85

	var uv_banner := Rect2(0.51, 0.51, 0.48, 0.23)
	var uv_masonry := Rect2(0.51, 0.76, 0.48, 0.23)

	# Sleek Twin Cylindrical Steel Arch Pylons on Each Side
	for side: float in [-1.0, 1.0]:
		for post_z: float in [-0.65, 0.65]:
			var base_p := gp + gr * (side * span_w) + gf * post_z
			_add_smooth_frustum(st_steel, base_p, base_p + Vector3(0, 9.2, 0), 0.30, 0.26, 12, Color(0.86, 0.90, 0.96))
		for rung_y: float in [2.2, 4.4, 6.6, 8.6]:
			_add_box(st_steel, Transform3D(g_basis, gp + gr * (side * span_w) + Vector3(0, rung_y, 0)), Vector3(0.18, 0.10, 0.68), Color(0.24, 0.28, 0.38), Color(0.20, 0.24, 0.34))

	# Overhead Aerodynamic Space-Frame Beam + Glowing 80s Neon Route-86 Marquee!
	_add_box(st_arch, Transform3D(g_basis, gp + Vector3(0, 8.6, 0)), Vector3(span_w + 0.7, 1.10, 0.72), Color(0.18, 0.22, 0.34), Color(0.15, 0.18, 0.30), uv_masonry)

	var marquee_hw := 5.8
	var ban_l := gp - gr * marquee_hw - gf * 0.80
	var ban_r := gp + gr * marquee_hw - gf * 0.80
	_add_quad(
		st_arch,
		ban_l + Vector3(0, 9.65, 0), ban_r + Vector3(0, 9.65, 0),
		ban_r + Vector3(0, 7.55, 0), ban_l + Vector3(0, 7.55, 0),
		uv_banner.position, Vector2(uv_banner.end.x, uv_banner.position.y),
		uv_banner.end, Vector2(uv_banner.position.x, uv_banner.end.y),
		-gf
	)
	var ban_lb := gp - gr * marquee_hw + gf * 0.80
	var ban_rb := gp + gr * marquee_hw + gf * 0.80
	_add_quad(
		st_arch,
		ban_rb + Vector3(0, 9.65, 0), ban_lb + Vector3(0, 9.65, 0),
		ban_lb + Vector3(0, 7.55, 0), ban_rb + Vector3(0, 7.55, 0),
		uv_banner.position, Vector2(uv_banner.end.x, uv_banner.position.y),
		uv_banner.end, Vector2(uv_banner.position.x, uv_banner.end.y),
		gf
	)
	# HDR Neon Light Tubes framing the entire gantry span!
	_add_box(st_lamps, Transform3D(g_basis, gp - gf * 0.78 + Vector3(0, 9.80, 0)), Vector3(span_w, 0.08, 0.08), neon_primary, neon_primary)
	_add_box(st_lamps, Transform3D(g_basis, gp - gf * 0.78 + Vector3(0, 7.42, 0)), Vector3(span_w, 0.07, 0.07), neon_secondary, neon_secondary)


func _build_solis_landmarks(track: TrackData, st_lamps: SurfaceTool, has_lamps_in: bool) -> Dictionary:
	var st_arch := SurfaceTool.new()
	st_arch.begin(Mesh.PRIMITIVE_TRIANGLES)

	var st_steel := SurfaceTool.new()
	st_steel.begin(Mesh.PRIMITIVE_TRIANGLES)

	var has_lamps := true if has_lamps_in else true

	var uv_crowd := Rect2(0.01, 0.01, 0.48, 0.48)
	var uv_hotel := Rect2(0.51, 0.01, 0.48, 0.48)
	var uv_pit := Rect2(0.01, 0.51, 0.48, 0.48)
	var uv_masonry := Rect2(0.51, 0.76, 0.48, 0.23)

	# 1. Three Vibrant 80s Neon Highway Gantries around Solis Harbor Circuit!
	_add_neon_highway_gantry(st_arch, st_steel, st_lamps, track, track.start_s, Color(0.28, 1.85, 2.40), Color(2.35, 0.24, 1.25))
	_add_neon_highway_gantry(st_arch, st_steel, st_lamps, track, track.start_s + 365.0, Color(2.35, 1.55, 0.28), Color(0.28, 1.85, 2.40))
	_add_neon_highway_gantry(st_arch, st_steel, st_lamps, track, track.start_s - 285.0, Color(2.35, 0.24, 1.25), Color(2.35, 1.65, 0.30))

	# 2. Curved-Canopy Seaside Grandstands, Glass VIP Pit Lounge & 80s Miami Art-Deco Resort Hotels!
	for b_i in range(-2, 3):
		var s_stand := track.start_s - 72.0 + float(b_i) * 42.0
		var ss := track.sample_at_s(s_stand)
		var sr: Vector3 = ss["right"]
		var sf_v: Vector3 = ss["forward"]
		var sb := Basis(sr, Vector3.UP, -sf_v).orthonormalized()
		var sp: Vector3 = (ss["pos"] as Vector3) - sr * 18.8

		if b_i >= -1 and b_i <= 1:
			# Modern Seaside Grandstand with Curved Tensile White Canopy & Neon Rim!
			_add_box(st_steel, Transform3D(sb, sp - sr * 3.1 + Vector3(0, 2.7, 0)), Vector3(1.8, 2.7, 16.5), Color(0.22, 0.26, 0.38), Color(0.18, 0.22, 0.32))
			var c_top_a := sp - sr * 4.4 + sf_v * 16.2 + Vector3(0, 5.6, 0)
			var c_top_b := sp - sr * 4.4 - sf_v * 16.2 + Vector3(0, 5.6, 0)
			var c_bot_b := sp + sr * 1.6 - sf_v * 16.2 + Vector3(0, 0.9, 0)
			var c_bot_a := sp + sr * 1.6 + sf_v * 16.2 + Vector3(0, 0.9, 0)
			_add_quad(
				st_arch, c_top_a, c_top_b, c_bot_b, c_bot_a,
				uv_crowd.position, Vector2(uv_crowd.end.x, uv_crowd.position.y),
				uv_crowd.end, Vector2(uv_crowd.position.x, uv_crowd.end.y),
				(sr + Vector3.UP * 0.75).normalized()
			)
			# Curved 4-Panel Cantilevered White Stadium Canopy Roof!
			for r_seg in range(4):
				var t0 := float(r_seg) / 4.0
				var t1 := float(r_seg + 1) / 4.0
				var rx0 := lerpf(-4.6, 2.4, t0); var rx1 := lerpf(-4.6, 2.4, t1)
				var ry0 := 6.5 + sin(t0 * PI * 0.85) * 1.35; var ry1 := 6.5 + sin(t1 * PI * 0.85) * 1.35
				var p_a := sp + sr * rx0 + sf_v * 17.0 + Vector3(0, ry0, 0)
				var p_b := sp + sr * rx1 + sf_v * 17.0 + Vector3(0, ry1, 0)
				var p_c := sp + sr * rx1 - sf_v * 17.0 + Vector3(0, ry1, 0)
				var p_d := sp + sr * rx0 - sf_v * 17.0 + Vector3(0, ry0, 0)
				_add_smooth_quad(st_steel, p_a, p_b, p_c, p_d, Vector3.UP, Vector3.UP, Vector3.UP, Vector3.UP, Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector2.DOWN, Vector3.UP, Color(0.96, 0.97, 1.0))
				_add_smooth_quad(st_steel, p_d - Vector3(0, 0.08, 0), p_c - Vector3(0, 0.08, 0), p_b - Vector3(0, 0.08, 0), p_a - Vector3(0, 0.08, 0), Vector3.DOWN, Vector3.DOWN, Vector3.DOWN, Vector3.DOWN, Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector2.DOWN, Vector3.DOWN, Color(0.82, 0.86, 0.94))
			var neon_c := Color(0.28, 1.75, 2.25) if (b_i % 2 == 0) else Color(2.25, 0.24, 1.25)
			_add_box(st_lamps, Transform3D(sb, sp + sr * 2.4 + Vector3(0, 7.12, 0)), Vector3(0.08, 0.08, 17.0), neon_c, neon_c)
			for pz: float in [-14.5, 0.0, 14.5]:
				var col_base := sp - sr * 4.2 + sf_v * pz
				_add_smooth_frustum(st_steel, col_base, col_base + Vector3(0, 6.7, 0), 0.22, 0.18, 10, Color(0.84, 0.88, 0.94))
		elif b_i == 2:
			# Glass VIP Pit Complex & Race Control Observation Tower!
			_add_box(st_arch, Transform3D(sb, sp - sr * 1.4 + Vector3(0, 4.4, 0)), Vector3(4.2, 4.4, 16.8), Color(0.88, 0.92, 0.96), Color.WHITE, uv_pit)
			_add_box(st_lamps, Transform3D(sb, sp + sr * 2.85 + Vector3(0, 8.85, 0)), Vector3(0.08, 0.08, 16.9), Color(0.28, 1.85, 2.40), Color(0.28, 1.85, 2.40))
		else:
			# 80s Miami / Riviera Art-Deco Resort Hotel Tower!
			var vh := 8.8
			_add_box(st_arch, Transform3D(sb, sp - sr * 2.4 - Vector3(0, 2.2, 0)), Vector3(5.4, 2.3, 16.0), Color(0.76, 0.68, 0.62), Color(0.68, 0.60, 0.54), uv_masonry)
			_add_box(st_arch, Transform3D(sb, sp - sr * 2.4 + Vector3(0, vh, 0)), Vector3(4.8, vh, 15.5), Color(0.95, 0.92, 0.90), Color.WHITE, uv_hotel)

	# Coastal Art-Deco Resort Hotels & Villas overlooking the Seawall Chicane (Sector 3)!
	for v_i in range(3):
		var sv := track.sample_at_s(track.start_s - 210.0 - float(v_i) * 56.0)
		var vr: Vector3 = sv["right"]
		var vf: Vector3 = sv["forward"]
		var vb := Basis(vr, Vector3.UP, -vf).orthonormalized()
		var vp: Vector3 = (sv["pos"] as Vector3) - vr * 21.5
		var vh2 := 7.2 + float(v_i % 2) * 2.4
		var base_drop := ((sv["pos"] as Vector3).y + 2.4) * 0.5
		_add_box(st_arch, Transform3D(vb, vp - Vector3(0, base_drop, 0)), Vector3(5.6, base_drop + 0.15, 14.2), Color(0.76, 0.68, 0.62), Color(0.68, 0.60, 0.54), uv_masonry)
		var tint_h := Color.WHITE if (v_i % 2 == 0) else Color(1.0, 0.88, 0.86)
		_add_box(st_arch, Transform3D(vb, vp + Vector3(0, vh2, 0)), Vector3(4.8, vh2, 13.5), Color(0.94, 0.90, 0.88), tint_h, uv_hotel)

	# 3. Monumental Golden-Crimson Suspension Bridge with Smooth 12-Sided Cylindrical Cables & HDR Necklace Lamps!
	var br_center := Vector3(62.0, -1.5, -338.0)
	var br_yaw := Basis(Vector3.UP, -0.06)
	var crimson := Color(0.94, 0.20, 0.24)
	var crimson_d := Color(0.76, 0.15, 0.20)

	_add_box(st_arch, Transform3D(br_yaw, br_center + Vector3(0, 18.0, 0)), Vector3(198.0, 1.2, 7.0), Color(0.34, 0.38, 0.50), Color(0.26, 0.30, 0.42), uv_masonry)
	for tx: float in [-68.0, 68.0]:
		_add_box(st_arch, Transform3D(br_yaw, br_center + br_yaw * Vector3(tx, 1.8, 0.0)), Vector3(4.8, 3.2, 9.0), Color(0.80, 0.78, 0.75), Color(0.68, 0.66, 0.64), uv_masonry)
		for tz: float in [-5.6, 5.6]:
			var p_bot := br_center + br_yaw * Vector3(tx, 2.0, tz)
			var p_top := br_center + br_yaw * Vector3(tx, 58.0, tz)
			_add_smooth_frustum(st_steel, p_bot, p_top, 2.15, 1.45, 12, crimson)
		for cy: float in [18.0, 31.0, 44.0, 55.5]:
			_add_box(st_arch, Transform3D(br_yaw, br_center + br_yaw * Vector3(tx, cy, 0.0)), Vector3(1.6, 1.35, 7.0), crimson, crimson_d, uv_masonry)
		for brace_y: float in [24.5, 37.5, 49.5]:
			for diag_s: float in [-1.0, 1.0]:
				_add_box(st_steel, Transform3D(br_yaw * Basis(Vector3.RIGHT, diag_s * 0.72), br_center + br_yaw * Vector3(tx, brace_y, 0.0)), Vector3(0.38, 0.38, 6.4), crimson_d, crimson_d)
		_add_box(st_lamps, Transform3D(br_yaw, br_center + br_yaw * Vector3(tx, 59.2, 0.0)), Vector3(0.85, 0.85, 0.85), Color(2.8, 0.28, 0.32), Color(2.8, 0.28, 0.32))

	for c_seg in range(-14, 14):
		var x0 := float(c_seg) * 12.4
		var x1 := float(c_seg + 1) * 12.4
		var sag0 := minf(56.5, 21.0 + 35.0 * pow(absf(absf(x0) - 68.0) / 68.0, 1.85))
		var sag1 := minf(56.5, 21.0 + 35.0 * pow(absf(absf(x1) - 68.0) / 68.0, 1.85))
		for tz: float in [-5.6, 5.6]:
			var c_p0 := br_center + br_yaw * Vector3(x0, sag0, tz)
			var c_p1 := br_center + br_yaw * Vector3(x1, sag1, tz)
			_add_smooth_frustum(st_steel, c_p0, c_p1, 0.40, 0.40, 10, Color(0.98, 0.88, 0.68))
			if c_seg % 2 == 0 and sag0 > 20.5:
				var h_bot := br_center + br_yaw * Vector3(x0, 18.8, tz)
				_add_smooth_frustum(st_steel, h_bot, c_p0, 0.14, 0.14, 6, Color(0.82, 0.86, 0.92))
				_add_box(st_lamps, Transform3D(br_yaw, c_p0 + Vector3(0, 0.55, 0)), Vector3(0.34, 0.34, 0.34), Color(2.3, 1.75, 0.65), Color(2.3, 1.75, 0.65))

	# 4. Smooth 24-Sided Cylindrical Striped Solis Point Lighthouse + HDR Fresnel Beacon!
	var lh_base := Vector3(318.0, 20.5, -266.0)
	_add_smooth_frustum(st_arch, lh_base - Vector3(0, 19.0, 0), lh_base + Vector3(0, 0.8, 0), 17.5, 13.5, 18, Color(0.70, 0.50, 0.36), uv_masonry, true)
	for tier in range(6):
		var y0 := 0.6 + float(tier) * 5.2
		var y1 := y0 + 5.2
		var rad0 := lerpf(4.1, 2.55, float(tier) / 6.0)
		var rad1 := lerpf(4.1, 2.55, float(tier + 1) / 6.0)
		var stripe_c := Color(0.98, 0.97, 0.94) if (tier % 2 == 0) else Color(0.94, 0.18, 0.22)
		_add_smooth_frustum(st_arch, lh_base + Vector3(0, y0, 0), lh_base + Vector3(0, y1, 0), rad0, rad1, 24, stripe_c, uv_masonry)

	_add_smooth_frustum(st_steel, lh_base + Vector3(0, 31.6, 0), lh_base + Vector3(0, 32.3, 0), 3.25, 3.35, 24, Color(0.18, 0.20, 0.30), Rect2(0, 0, 1, 1), true)
	_add_smooth_frustum(st_lamps, lh_base + Vector3(0, 32.3, 0), lh_base + Vector3(0, 36.2, 0), 2.25, 2.25, 20, Color(2.6, 2.05, 0.85), Rect2(0, 0, 1, 1), true)
	_add_smooth_frustum(st_steel, lh_base + Vector3(0, 36.2, 0), lh_base + Vector3(0, 39.2, 0), 2.45, 0.15, 20, Color(0.94, 0.18, 0.22), Rect2(0, 0, 1, 1), true)

	# 5. Sleek Luxury Motor Yachts & Racing Sailboats in Solis Bay!
	var boat_coords: Array[Vector3] = [
		Vector3(46.0, -1.35, 45.0),
		Vector3(66.0, -1.35, -42.0),
		Vector3(84.0, -1.35, -132.0),
		Vector3(142.0, -1.35, 68.0),
		Vector3(115.0, -1.35, -195.0),
	]
	for b_idx in range(boat_coords.size()):
		var bp := boat_coords[b_idx]
		var byaw := Basis(Vector3.UP, float(b_idx) * 0.92 + 0.35)
		_add_box(st_steel, Transform3D(byaw, bp + Vector3(0, 0.45, 0)), Vector3(2.1, 0.35, 6.2), Color(0.94, 0.18, 0.28), Color(0.10, 0.28, 0.64))
		_add_box(st_steel, Transform3D(byaw, bp + Vector3(0, 1.05, 0.2)), Vector3(2.35, 0.48, 6.8), Color(0.98, 0.98, 0.96), Color(0.96, 0.96, 0.94))
		_add_box(st_steel, Transform3D(byaw, bp + Vector3(0, 1.88, 0.8)), Vector3(1.50, 0.48, 2.6), Color(0.98, 0.98, 0.96), Color(0.14, 0.38, 0.72))
		_add_smooth_frustum(st_steel, bp + byaw * Vector3(0, 1.8, -0.2), bp + byaw * Vector3(0, 11.4, -0.2), 0.14, 0.08, 8, Color(0.92, 0.94, 0.98))
		var sail_main := Color(1.0, 0.76, 0.20) if (b_idx % 2 == 0) else Color(0.98, 0.22, 0.56)
		var mast_top := bp + byaw * Vector3(0.0, 11.2, -0.2)
		var mast_base := bp + byaw * Vector3(0.0, 2.2, -0.2)
		var boom_end := bp + byaw * Vector3(0.45, 2.2, 4.8)
		var bow_tip := bp + byaw * Vector3(-0.25, 1.8, -6.0)
		for sail_s: float in [-1.0, 1.0]:
			var s_n := byaw.x * sail_s
			_add_tri_checked(st_steel, mast_top, boom_end, mast_base, s_n, s_n, s_n, Vector2.ZERO, Vector2.ONE, Vector2.DOWN, s_n, sail_main)
			_add_tri_checked(st_steel, mast_top, mast_base, bow_tip, s_n, s_n, s_n, Vector2.ZERO, Vector2.ONE, Vector2.DOWN, s_n, Color(0.98, 0.98, 0.97))

	var steel_mesh := st_steel.commit()
	steel_mesh.surface_set_material(0, mat_bridge)

	var arch_mesh := st_arch.commit()
	arch_mesh.surface_set_material(0, mat_arch)

	var lamp_mesh: ArrayMesh = null
	if has_lamps:
		lamp_mesh = st_lamps.commit()
		lamp_mesh.surface_set_material(0, mat_tunnel_lamp)

	return {
		"landmarks": steel_mesh,
		"arch": arch_mesh,
		"lamps": lamp_mesh,
	}


func _build_searchlight_cone_mesh() -> ArrayMesh:
	# Translucent Volumetric-Look Rotating Lighthouse Searchlight Cone!
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var segs := 16
	var len_beam := 95.0
	var r0 := 1.4
	var r1 := 11.5
	var c0 := Color(1.0, 0.86, 0.42, 0.26)
	var c1 := Color(1.0, 0.65, 0.24, 0.0)

	for dir_s: float in [-1.0, 1.0]:
		for i in range(segs):
			var a0 := (float(i) / float(segs)) * TAU
			var a1 := (float(i + 1) / float(segs)) * TAU
			var n0 := Vector3(cos(a0), sin(a0), 0.0)
			var n1 := Vector3(cos(a1), sin(a1), 0.0)
			var p00 := n0 * r0 + Vector3(0, 0, dir_s * 1.2)
			var p01 := n1 * r0 + Vector3(0, 0, dir_s * 1.2)
			var p11 := n1 * r1 + Vector3(0, 0, dir_s * len_beam)
			var p10 := n0 * r1 + Vector3(0, 0, dir_s * len_beam)
			st.set_normal(n0); st.set_color(c0); st.add_vertex(p00)
			st.set_normal(n1); st.set_color(c0); st.add_vertex(p01)
			st.set_normal(n1); st.set_color(c1); st.add_vertex(p11)
			st.set_normal(n0); st.set_color(c0); st.add_vertex(p00)
			st.set_normal(n1); st.set_color(c1); st.add_vertex(p11)
			st.set_normal(n0); st.set_color(c1); st.add_vertex(p10)

	var am := st.commit()
	am.surface_set_material(0, mat_searchlight)
	return am


func _build_streetlamp_mesh() -> ArrayMesh:
	# Sleek Curved 80s Bayside Boulevard Streetlamp (Metallic Pole + Glowing HDR Luminaire!)
	var st_pole := SurfaceTool.new()
	st_pole.begin(Mesh.PRIMITIVE_TRIANGLES)
	var silver := Color(0.76, 0.80, 0.88)
	_add_smooth_frustum(st_pole, Vector3(0, -0.2, 0), Vector3(0, 5.6, 0), 0.14, 0.09, 8, silver)
	_add_smooth_frustum(st_pole, Vector3(0, 5.55, 0), Vector3(1.45, 6.45, 0), 0.09, 0.07, 8, silver)
	_add_box(st_pole, Transform3D(Basis.IDENTITY, Vector3(1.65, 6.46, 0)), Vector3(0.36, 0.08, 0.18), silver, silver.darkened(0.15))
	var am := st_pole.commit()
	am.surface_set_material(0, mat_bridge)

	var st_glow := SurfaceTool.new()
	st_glow.begin(Mesh.PRIMITIVE_TRIANGLES)
	var lamp_hdr := Color(2.2, 1.55, 0.72)
	_add_box(st_glow, Transform3D(Basis.IDENTITY, Vector3(1.65, 6.36, 0)), Vector3(0.30, 0.05, 0.14), lamp_hdr, lamp_hdr)
	st_glow.commit(am)
	am.surface_set_material(1, mat_tunnel_lamp)
	return am


func _build_brake_board_mesh() -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var uv_bark := Rect2(0.55, 0.55, 0.40, 0.40)
	_add_quad(
		st,
		Vector3(-1.48, 3.00, 0.0), Vector3(1.48, 3.00, 0.0),
		Vector3(1.48, 1.15, 0.0), Vector3(-1.48, 1.15, 0.0),
		Vector2(0.0, 0.0), Vector2(1.0, 0.0), Vector2(1.0, 1.0), Vector2(0.0, 1.0),
		Vector3.BACK
	)
	_add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 2.075, -0.06)), Vector3(1.52, 0.96, 0.04), Color(0.20, 0.24, 0.34), Color(0.16, 0.20, 0.28), uv_bark)
	_add_smooth_frustum(st, Vector3(-1.02, -0.1, -0.08), Vector3(-1.02, 1.2, -0.08), 0.08, 0.08, 8, Color(0.78, 0.82, 0.90), uv_bark)
	_add_smooth_frustum(st, Vector3( 1.02, -0.1, -0.08), Vector3( 1.02, 1.2, -0.08), 0.08, 0.08, 8, Color(0.78, 0.82, 0.90), uv_bark)
	return st.commit()


func _build_pine_tree_mesh() -> ArrayMesh:
	# Smooth Sculpted Mediterranean Umbrella Pine with Cylindrical Trunk & Rounded Canopy Domes!
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var uv_needles := Rect2(0.02, 0.02, 0.46, 0.96)
	var uv_bark := Rect2(0.52, 0.52, 0.46, 0.46)

	_add_smooth_frustum(st, Vector3(0, -0.2, 0), Vector3(0, 4.3, 0), 0.40, 0.26, 10, Color(0.95, 0.90, 0.86), uv_bark)
	for b_ang: float in [0.4, 2.5, 4.6]:
		var b_end := Vector3(cos(b_ang) * 1.1, 4.9, sin(b_ang) * 1.1)
		_add_smooth_frustum(st, Vector3(0, 3.3, 0), b_end, 0.16, 0.10, 6, Color(0.90, 0.85, 0.80), uv_bark)

	# Smooth multi-lobed 12-sided Mediterranean Umbrella Pine Canopy!
	var lobes: Array[Array] = [
		[Vector3( 0.0, 4.4,  0.0), 2.55, 1.35],
		[Vector3(-0.9, 5.2,  0.6), 1.95, 1.20],
		[Vector3( 0.9, 5.3, -0.5), 1.85, 1.15],
		[Vector3( 0.1, 5.8,  0.7), 1.70, 1.10],
		[Vector3( 0.0, 6.4,  0.0), 1.45, 0.95],
	]
	for lobe in lobes:
		var center: Vector3 = lobe[0]
		var rx := float(lobe[1])
		var ry := float(lobe[2])
		var rings := 4
		var segs := 10
		for r_i in range(rings):
			var ph0 := lerpf(-PI * 0.38, PI * 0.5, float(r_i) / float(rings))
			var ph1 := lerpf(-PI * 0.38, PI * 0.5, float(r_i + 1) / float(rings))
			for s_i in range(segs):
				var th0 := (float(s_i) / float(segs)) * TAU
				var th1 := (float(s_i + 1) / float(segs)) * TAU
				var n00 := Vector3(cos(ph0) * cos(th0), sin(ph0), cos(ph0) * sin(th0))
				var n01 := Vector3(cos(ph0) * cos(th1), sin(ph0), cos(ph0) * sin(th1))
				var n11 := Vector3(cos(ph1) * cos(th1), sin(ph1), cos(ph1) * sin(th1))
				var n10 := Vector3(cos(ph1) * cos(th0), sin(ph1), cos(ph1) * sin(th0))
				var p00 := center + Vector3(n00.x * rx, n00.y * ry, n00.z * rx)
				var p01 := center + Vector3(n01.x * rx, n01.y * ry, n01.z * rx)
				var p11 := center + Vector3(n11.x * rx, n11.y * ry, n11.z * rx)
				var p10 := center + Vector3(n10.x * rx, n10.y * ry, n10.z * rx)
				var u0 := lerpf(uv_needles.position.x, uv_needles.end.x, float(s_i) / float(segs))
				var u1 := lerpf(uv_needles.position.x, uv_needles.end.x, float(s_i + 1) / float(segs))
				var v0 := lerpf(uv_needles.end.y, uv_needles.position.y, float(r_i) / float(rings))
				var v1 := lerpf(uv_needles.end.y, uv_needles.position.y, float(r_i + 1) / float(rings))
				_add_smooth_quad(st, p00, p01, p11, p10, n00, n01, n11, n10, Vector2(u0, v0), Vector2(u1, v0), Vector2(u1, v1), Vector2(u0, v1), (n00 + n11) * 0.5)

	var am := st.commit()
	am.surface_set_material(0, mat_pine)
	return am


func _build_palm_tree_mesh() -> ArrayMesh:
	# Smooth 10-Sided Curved Canary Date Palm with 11 Smoothly Arched 4-Segment Frond Ribbons!
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var uv_bark := Rect2(0.52, 0.52, 0.46, 0.46)

	var cur_p := Vector3(0.0, -0.25, 0.0)
	for seg in range(7):
		var t0 := float(seg) / 7.0
		var t1 := float(seg + 1) / 7.0
		var nxt_p := cur_p + Vector3(0.05 + t0 * 0.16, 1.04, 0.0)
		_add_smooth_frustum(st, cur_p, nxt_p, lerpf(0.38, 0.20, t0), lerpf(0.38, 0.20, t1), 10, Color.WHITE, uv_bark)
		cur_p = nxt_p

	_add_smooth_frustum(st, cur_p - Vector3(0, 0.1, 0), cur_p + Vector3(0, 0.45, 0), 0.34, 0.24, 10, Color(0.66, 0.46, 0.28), uv_bark, true)

	var pitches_up: Array[float] = [-0.30, 0.04, 0.42, 0.82]
	var pitches_lo: Array[float] = [-0.08, 0.24, 0.60, 0.98]
	var widths: Array[float] = [0.28, 0.48, 0.42, 0.16]
	var lens: Array[float] = [0.80, 0.88, 0.82, 0.72]

	for f_i in range(11):
		var tier_up := (f_i % 2 == 0)
		var ang := (float(f_i) / 11.0) * TAU + (0.14 if tier_up else 0.0)
		var yaw_b := Basis(Vector3.UP, ang)
		var tip := cur_p + Vector3(0.0, 0.34 if tier_up else 0.20, 0.0)
		var pitches: Array[float] = pitches_up if tier_up else pitches_lo

		for s_k in range(4):
			var fb := yaw_b * Basis(Vector3.RIGHT, pitches[s_k])
			var nxt := tip + fb * Vector3(0.0, 0.0, lens[s_k])
			var w0 := widths[s_k]
			var w1 := widths[s_k + 1] if s_k < 3 else 0.03
			for wing_s: float in [-1.0, 1.0]:
				var droop0 := Vector3(0.0, -0.09 * float(s_k > 0), 0.0)
				var droop1 := Vector3(0.0, -0.11, 0.0)
				var a := tip
				var b := tip + fb * Vector3(wing_s * w0, 0.0, 0.0) + droop0
				var c := nxt + fb * Vector3(wing_s * w1, 0.0, 0.0) + droop1
				var d := nxt
				var u_mid := 0.75
				var u_edg := 0.53 if wing_s < 0.0 else 0.97
				var v0 := lerpf(0.03, 0.47, float(s_k) / 4.0)
				var v1 := lerpf(0.03, 0.47, float(s_k + 1) / 4.0)
				var fn := (fb.y + fb.x * (wing_s * 0.25)).normalized()
				_add_smooth_quad(st, a, b, c, d, fb.y, fn, fn, fb.y, Vector2(u_mid, v0), Vector2(u_edg, v0), Vector2(u_edg, v1), Vector2(u_mid, v1), fb.y, Color(1.0, 1.0, 0.95) if tier_up else Color(0.90, 0.96, 0.88))
			tip = nxt

	var am := st.commit()
	am.surface_set_material(0, mat_foliage)
	return am
