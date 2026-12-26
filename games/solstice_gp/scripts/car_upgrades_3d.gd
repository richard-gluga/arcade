class_name CarUpgrades3D
extends RefCounted

## Procedural 3D Visual Supercar Bodykit, Forged Wheels, Custom Metallic Clearcoat Paint,
## Asphalt Neon Underglow & 3D Rotating Showroom Turntable Builder for SOLSTICE GP.
## Every upgrade level visibly transforms the 3D supercar in both the Garage and live races.

static var _wheel_cache: Dictionary = {}
static var _paint_mat_cache: Dictionary = {}
static var _underglow_tex: ImageTexture
static var _underglow_quad: QuadMesh


static func resolve_underglow_color(nitro_lv: int, underglow_id: int) -> Color:
	if underglow_id > 0 and underglow_id < CareerData.UNDERGLOW_PRESETS.size():
		return CareerData.UNDERGLOW_PRESETS[underglow_id]["col"]
	match nitro_lv:
		1: return Color(0.16, 0.96, 1.00)
		2: return Color(1.00, 0.20, 0.78)
		3: return Color(0.68, 0.26, 1.00)
		4: return Color(1.00, 0.80, 0.22)
		_: return Color(0.0, 0.0, 0.0, 0.0)


static func has_visible_underglow(nitro_lv: int, underglow_id: int) -> bool:
	return nitro_lv >= 1 or underglow_id >= 1


static func get_underglow_quad() -> QuadMesh:
	if _underglow_quad == null:
		_underglow_quad = QuadMesh.new()
		_underglow_quad.size = Vector2(2.68, 5.05)
		_underglow_quad.orientation = PlaneMesh.FACE_Y
	return _underglow_quad


static func make_underglow_material(col: Color, intensity: float = 1.0) -> StandardMaterial3D:
	if _underglow_tex == null:
		var w := 64; var h := 128
		var buf := PackedByteArray()
		buf.resize(w * h * 4)
		for y in range(h):
			var ny := (float(y) / float(h - 1)) * 2.0 - 1.0
			for x in range(w):
				var nx := (float(x) / float(w - 1)) * 2.0 - 1.0
				# Rounded stadium footprint matching supercar rocker sills & bumpers
				var dx := maxf(0.0, absf(nx) - 0.36) / 0.64
				var dy := maxf(0.0, absf(ny) - 0.44) / 0.56
				var d := sqrt(dx * dx + dy * dy)
				var a := pow(clampf(1.0 - d, 0.0, 1.0), 1.75)
				# Stronger neon tube core along left/right side skirts & front/rear lips
				var edge_ring := exp(-pow((d - 0.22) / 0.24, 2.0)) * 0.45
				var alpha := clampf(a * 0.78 + edge_ring * clampf(1.0 - d, 0.0, 1.0), 0.0, 1.0)
				var idx := (y * w + x) * 4
				buf[idx + 0] = 255
				buf[idx + 1] = 255
				buf[idx + 2] = 255
				buf[idx + 3] = clampi(roundi(alpha * 255.0), 0, 255)
		var img := Image.create_from_data(w, h, false, Image.FORMAT_RGBA8, buf)
		_underglow_tex = ImageTexture.create_from_image(img)

	var mat := StandardMaterial3D.new()
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
	mat.albedo_texture = _underglow_tex
	mat.albedo_color = Color(col.r * 2.1 * intensity, col.g * 2.1 * intensity, col.b * 2.1 * intensity, 0.88)
	mat.cull_mode = BaseMaterial3D.CULL_BACK
	return mat


# ==============================================================================
# Custom Metallic Clearcoat Paint Shop Material Generator (Cached by Livery+Paint)
# ==============================================================================

static func get_body_material(art: PixelArt3D, livery_id: int, paint_id: int) -> StandardMaterial3D:
	var lid := posmod(livery_id, PixelArt3D.CAR_LIVERIES.size())
	if paint_id <= 0 or paint_id >= CareerData.PAINT_FINISHES.size():
		return art.car_body_mats[lid]

	var cache_key := "%d_%d" % [lid, paint_id]
	if _paint_mat_cache.has(cache_key):
		return _paint_mat_cache[cache_key]

	var pf: Dictionary = CareerData.PAINT_FINISHES[paint_id]
	var base_liv: Dictionary = PixelArt3D.CAR_LIVERIES[lid]
	var custom_liv := {
		"name": str(base_liv["name"]),
		"num": str(base_liv["num"]),
		"tag": str(base_liv["tag"]),
		"livery_style": int(base_liv.get("livery_style", 2)),
		"body": pf["body"],
		"stripe": pf["stripe"],
		"accent": pf["accent"],
		"rim": pf["stripe"],
	}
	var mat: StandardMaterial3D = art.build_custom_car_livery_material(custom_liv)
	mat.metallic = float(pf.get("metallic", 0.68))
	mat.roughness = float(pf.get("roughness", 0.12))
	mat.clearcoat_enabled = true
	mat.clearcoat = 1.0
	mat.clearcoat_roughness = 0.04
	_paint_mat_cache[cache_key] = mat
	return mat


static func resolve_car_colors(livery_id: int, paint_id: int) -> Dictionary:
	var lid := posmod(livery_id, PixelArt3D.CAR_LIVERIES.size())
	if paint_id > 0 and paint_id < CareerData.PAINT_FINISHES.size():
		var pf: Dictionary = CareerData.PAINT_FINISHES[paint_id]
		return {"body": pf["body"], "stripe": pf["stripe"], "accent": pf["accent"]}
	var liv: Dictionary = PixelArt3D.CAR_LIVERIES[lid]
	return {"body": liv["body"], "stripe": liv["stripe"], "accent": liv["accent"]}


# ==============================================================================
# 4 Custom 3D Forged Racing Wheel & Brake Rotor Styles (Chassis Levels 1..4)
# ==============================================================================

static func get_wheel_mesh(art: PixelArt3D, chassis_lv: int) -> ArrayMesh:
	var lv := clampi(chassis_lv, 0, 4)
	if lv == 0:
		return art.wheel_mesh
	if _wheel_cache.has(lv):
		return _wheel_cache[lv]

	# Clone Surface 0 (24-segment rounded racing slick tire) from art.wheel_mesh,
	# then sculpt bespoke 3D forged rim spokes, anodized lips & carbon-ceramic brake rings!
	var am := ArrayMesh.new()
	var tire_arrays := art.wheel_mesh.surface_get_arrays(0)
	am.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, tire_arrays)
	am.surface_set_material(0, art.mat_wheel)

	var st_rim := SurfaceTool.new()
	st_rim.begin(Mesh.PRIMITIVE_TRIANGLES)

	var rim_rad := 0.238
	var hw := 0.168 + float(lv) * 0.005 # Progressively wider deep-dish barrel!
	var dish_x := 0.104

	var lip_col := Color(0.96, 0.97, 1.0)
	var spoke_col := Color(0.96, 0.78, 0.26)
	var hub_col := Color(0.95, 0.18, 0.24)
	var rotor_glow := Color(0.35, 0.38, 0.44)
	var spoke_count := 8

	match lv:
		1: # Gold BBS-Style 10-Spoke Mesh Rim + Red Brembo Brake Ring
			lip_col = Color(0.94, 0.96, 1.0)
			spoke_col = Color(0.98, 0.78, 0.24)
			hub_col = Color(0.92, 0.16, 0.20)
			rotor_glow = Color(0.88, 0.18, 0.20)
			spoke_count = 10
		2: # 80s Group-C White Aero Turbofan Disc Wheel + Radial Vanes!
			lip_col = Color(0.97, 0.98, 1.0)
			spoke_col = Color(0.95, 0.96, 0.99)
			hub_col = Color(0.16, 0.78, 0.98)
			rotor_glow = Color(0.20, 0.86, 1.0)
			spoke_count = 12
		3: # Gunmetal GT3 6-Twin-Spoke + Hot Carbon-Ceramic Rotor Ring!
			lip_col = Color(0.86, 0.90, 0.96)
			spoke_col = Color(0.26, 0.30, 0.38)
			hub_col = Color(1.00, 0.56, 0.12)
			rotor_glow = Color(1.00, 0.46, 0.10)
			spoke_count = 6
		4: # Works Anodized Cyan-Lip & Gold-Core Center-Lock Aero-Ring Wheel!
			lip_col = Color(0.18, 0.96, 1.00)
			spoke_col = Color(1.00, 0.82, 0.26)
			hub_col = Color(1.00, 0.20, 0.72)
			rotor_glow = Color(1.00, 0.62, 0.16)
			spoke_count = 7

	var segs := 24
	for side_s: float in [-1.0, 1.0]:
		var x_out := side_s * hw
		var x_in := side_s * dish_x
		var n_out := Vector3(side_s, 0, 0)

		# Deep-dish stepped anodized barrel lip + inner brake caliper/rotor accent ring
		for i in range(segs):
			var a0 := (float(i) / float(segs)) * TAU
			var a1 := (float(i + 1) / float(segs)) * TAU
			var d0 := Vector3(0.0, sin(a0), cos(a0))
			var d1 := Vector3(0.0, sin(a1), cos(a1))
			var p_o0 := d0 * rim_rad + Vector3(x_out, 0, 0)
			var p_o1 := d1 * rim_rad + Vector3(x_out, 0, 0)
			var p_i0 := d0 * (rim_rad * 0.84) + Vector3(x_in, 0, 0)
			var p_i1 := d1 * (rim_rad * 0.84) + Vector3(x_in, 0, 0)
			var n_dish := (-d0 * 0.65 + n_out * 0.75).normalized()
			var n_dish1 := (-d1 * 0.65 + n_out * 0.75).normalized()
			PixelArt3D._add_smooth_quad(st_rim, p_o0, p_o1, p_i1, p_i0, n_dish, n_dish1, n_dish1, n_dish, Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector2.DOWN, n_dish, lip_col)

			# Slotted brake disc / turbofan aero ring
			var r_hi := rim_rad * (0.76 if lv == 2 else 0.66)
			var r_lo := rim_rad * (0.42 if lv == 2 else 0.50)
			var b0 := d0 * r_hi + Vector3(x_in + side_s * 0.008, 0, 0)
			var b1 := d1 * r_hi + Vector3(x_in + side_s * 0.008, 0, 0)
			var b2 := d1 * r_lo + Vector3(x_in + side_s * 0.008, 0, 0)
			var b3 := d0 * r_lo + Vector3(x_in + side_s * 0.008, 0, 0)
			var r_col := spoke_col if lv == 2 else rotor_glow
			PixelArt3D._add_smooth_quad(st_rim, b0, b1, b2, b3, n_out, n_out, n_out, n_out, Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector2.DOWN, n_out, r_col)

		# Center-lock anodized hub nut
		PixelArt3D._add_smooth_frustum(st_rim, Vector3(x_in, 0, 0), Vector3(x_out + side_s * 0.012, 0, 0), 0.068, 0.044, 10, hub_col, Rect2(0, 0, 1, 1), true)

		# Sculpted 3D Spokes / Turbofan Vanes
		for sp in range(spoke_count):
			var base_a := (float(sp) / float(spoke_count)) * TAU
			var offsets: Array[float] = [0.0]
			if lv >= 3:
				offsets = [-0.055, 0.055]
			for off in offsets:
				var ang := base_a + off
				var radial := Vector3(0.0, sin(ang), cos(ang))
				var tang := Vector3(0.0, cos(ang), -sin(ang))
				var sp_b := Basis(n_out, radial, tang * side_s).orthonormalized()
				var sp_mid := radial * (rim_rad * 0.46) + Vector3(lerpf(x_in, x_out, 0.62), 0, 0)
				var sp_w := 0.013 if lv >= 3 else (0.020 if lv == 2 else 0.016)
				PixelArt3D._add_box(st_rim, Transform3D(sp_b, sp_mid), Vector3(0.016, rim_rad * 0.38, sp_w), spoke_col, spoke_col.darkened(0.14))

	st_rim.commit(am)
	am.surface_set_material(1, art.mat_wheel_alloy)
	_wheel_cache[lv] = am
	return am


# ==============================================================================
# 3D Supercar Bodykit, Roof Scoop, Widebody Arches, Bi-Wing & N2O Bottles Mesh
# ==============================================================================

static func build_upgrade_kit_mesh(
	art: PixelArt3D,
	eng_lv: int,
	aero_lv: int,
	_chassis_lv: int,
	nitro_lv: int,
	underglow_id: int,
	car_cols: Dictionary,
	car_id: int = 2
) -> ArrayMesh:
	var has_any := (eng_lv > 0) or (aero_lv > 0) or (nitro_lv > 0) or (underglow_id > 0)
	if not has_any:
		return null

	var cspec := CarCatalog.get_car(car_id)
	var z_front := float(cspec["nose_z"])
	var z_rear := float(cspec["tail_z"])
	var wf_z := float(cspec["wb_front_z"])
	var wr_z := float(cspec["wb_rear_z"])
	var hw := float(cspec["half_w"])
	var w_sc := float(cspec["wheel_scale"])
	var roof_y := float(cspec["roof_y"])
	var roof_z := float(cspec["roof_z"])
	var wing_y := float(cspec["wing_y"])
	var wing_z := float(cspec["wing_z"])

	var st_solid := SurfaceTool.new()
	st_solid.begin(Mesh.PRIMITIVE_TRIANGLES)
	var has_solid := false

	var st_glow := SurfaceTool.new()
	st_glow.begin(Mesh.PRIMITIVE_TRIANGLES)
	var has_glow := false

	var body_c: Color = car_cols["body"]
	var stripe_c: Color = car_cols["stripe"]
	var accent_c: Color = car_cols["accent"]
	var carbon := Color(0.09, 0.10, 0.14)
	var carbon_hi := Color(0.17, 0.19, 0.26)
	var gold_metal := Color(0.98, 0.78, 0.24)
	var chrome := Color(0.90, 0.94, 1.00)
	var titanium_blue := Color(0.32, 0.74, 0.98)

	# --------------------------------------------------------------------------
	# 1. ENGINE UPGRADES (Lv 1..4): Intake/Vents -> Tapered Airbox -> Flush FMIC -> Swept Dorsal Fin
	# --------------------------------------------------------------------------
	if eng_lv >= 1:
		has_solid = true
		var is_front_eng := (car_id == 0 or car_id == 1 or car_id == 3 or car_id == 4)
		if is_front_eng:
			# Flush sculpted carbon hood heat-extractor louvers (plus gold velocity trumpets on #55 V8!)
			var hood_y := 0.79 if car_id == 1 else (0.76 if car_id == 3 else (0.75 if car_id == 4 else 0.71))
			var hood_z := -1.36 if car_id == 3 else -1.24
			for sx: float in [-1.0, 1.0]:
				var vx := sx * (0.38 if car_id == 3 else 0.26)
				for lv_i in range(3):
					PixelArt3D._add_box(st_solid, Transform3D(Basis(Vector3.RIGHT, 0.22), Vector3(vx, hood_y - float(lv_i) * 0.016, hood_z - float(lv_i) * 0.11)), Vector3(0.11, 0.008, 0.032), carbon_hi, carbon)
				if car_id == 3:
					PixelArt3D._add_smooth_frustum(st_solid, Vector3(sx * 0.24, 0.86, -1.16), Vector3(sx * 0.27, 0.94, -1.20), 0.032, 0.042, 8, gold_metal, Rect2(0, 0, 1, 1), true)
		else:
			# Mid-engine bay visible under smoked translucent rear glass!
			var bay_y := 0.68 if car_id == 7 else 0.82
			var bay_z := 0.56 if car_id == 7 else 0.78
			PixelArt3D._add_box(st_solid, Transform3D(Basis(Vector3.RIGHT, 0.08), Vector3(0.0, bay_y, bay_z)), Vector3(0.18, 0.045, 0.22), gold_metal, gold_metal.darkened(0.15))
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_smooth_frustum(st_solid, Vector3(sx * 0.21, bay_y - 0.02, bay_z - 0.18), Vector3(sx * 0.16, bay_y + 0.03, bay_z + 0.20), 0.032, 0.028, 8, chrome)

	if eng_lv >= 2:
		has_solid = true
		if car_id != 7:
			# Smoothly Tapered Aerodynamic Roof Airbox Snorkel (blends flush into roofline — zero blocky brick!)
			var sc_r_front := 0.125 if eng_lv >= 3 else 0.098
			var sc_y0 := roof_y + 0.015
			var sc_z0 := roof_z - 0.08
			var sc_z1 := roof_z + 0.48
			PixelArt3D._add_smooth_frustum(st_solid, Vector3(0.0, sc_y0, sc_z0), Vector3(0.0, sc_y0 - 0.075, sc_z1), sc_r_front, 0.048, 10, body_c, Rect2(0, 0, 1, 1), true)
			PixelArt3D._add_smooth_frustum(st_solid, Vector3(0.0, sc_y0 + 0.004, sc_z0 - 0.02), Vector3(0.0, sc_y0 + 0.004, sc_z0 + 0.04), sc_r_front * 0.80, sc_r_front * 0.72, 10, carbon, Rect2(0, 0, 1, 1), true)
		else:
			# #01 Solstice 787XLM already has a factory Group-C snorkel: add twin titanium turbo wastegate trumpets!
			for sx_w: float in [-0.22, 0.22]:
				PixelArt3D._add_smooth_frustum(st_solid, Vector3(sx_w, 0.68, 1.55), Vector3(sx_w, 0.73, 1.82), 0.036, 0.044, 10, titanium_blue if eng_lv >= 3 else gold_metal)

		# Oversized Burnished Titanium Mega-Exhaust Tips matched to each car's exhaust pipes!
		for pv in (cspec["exhaust_pipes"] as Array):
			var p: Vector3 = pv
			var ey := 0.32 + p.y
			PixelArt3D._add_smooth_frustum(st_solid, Vector3(p.x, ey, z_rear - 0.02), Vector3(p.x, ey, p.z + 0.075), 0.054, 0.062, 12, titanium_blue if eng_lv >= 3 else gold_metal)

	if eng_lv >= 3:
		has_solid = true
		# Flush-Mounted Front Aluminum Intercooler (FMIC) Core tucked cleanly inside the lower bumper grille!
		var fmic_z := z_front + 0.032
		var fmic_w := hw * 0.48
		PixelArt3D._add_box(st_solid, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.255, fmic_z)), Vector3(fmic_w, 0.068, 0.024), chrome, Color(0.68, 0.74, 0.84))
		for bar_y: float in [0.225, 0.255, 0.285]:
			PixelArt3D._add_box(st_solid, Transform3D(Basis.IDENTITY, Vector3(0.0, bar_y, fmic_z - 0.022)), Vector3(fmic_w * 0.95, 0.006, 0.006), carbon_hi, carbon)
		for sx_c: float in [-1.0, 1.0]:
			PixelArt3D._add_smooth_frustum(st_solid, Vector3(sx_c * (fmic_w + 0.02), 0.25, fmic_z + 0.01), Vector3(sx_c * (fmic_w + 0.09), 0.25, fmic_z + 0.07), 0.030, 0.028, 8, Color(0.12, 0.52, 0.98))

	if eng_lv >= 4:
		has_solid = true
		has_glow = true
		var hdr_fin := Color(accent_c.r * 2.1 + 0.3, accent_c.g * 2.1 + 0.3, accent_c.b * 2.1 + 0.3)
		if car_id == 7:
			# Fit glowing Works laser-spine seamlessly onto #01 787XLM's existing Group-C dorsal fin (zero duplicate fin!)
			PixelArt3D._add_smooth_frustum(st_glow, Vector3(0.0, 1.06, 0.56), Vector3(0.0, 0.98, 2.00), 0.018, 0.016, 6, hdr_fin)
		else:
			# Sleek Swept Triangular LMP Dorsal Shark-Fin sloping downward from roof airbox onto rear deck!
			var fz0 := roof_z + 0.36
			var fz1 := maxf(fz0 + 0.54, wing_z - 0.14)
			var fy_top0 := roof_y - 0.025
			var fy_top1 := minf(roof_y - 0.16, 0.73)
			var fy_bot0 := roof_y - 0.20
			var fy_bot1 := 0.65
			var fin_col := body_c.darkened(0.16)
			var fp: Array[Vector3] = [
				Vector3(-0.014, fy_top0, fz0), Vector3(0.014, fy_top0, fz0),
				Vector3(-0.008, fy_top1, fz1), Vector3(0.008, fy_top1, fz1),
				Vector3(-0.020, fy_bot0, fz0), Vector3(0.020, fy_bot0, fz0),
				Vector3(-0.012, fy_bot1, fz1), Vector3(0.012, fy_bot1, fz1),
			]
			PixelArt3D._add_quad(st_solid, fp[0], fp[2], fp[6], fp[4], Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector2.DOWN, Vector3.LEFT, fin_col)
			PixelArt3D._add_quad(st_solid, fp[3], fp[1], fp[5], fp[7], Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector2.DOWN, Vector3.RIGHT, fin_col)
			PixelArt3D._add_quad(st_solid, fp[0], fp[1], fp[3], fp[2], Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector2.DOWN, Vector3.UP, stripe_c)
			PixelArt3D._add_quad(st_solid, fp[2], fp[3], fp[7], fp[6], Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector2.DOWN, Vector3.BACK, carbon)
			PixelArt3D._add_smooth_frustum(st_glow, Vector3(0.0, fy_top0 + 0.007, fz0 + 0.02), Vector3(0.0, fy_top1 + 0.007, fz1 - 0.02), 0.013, 0.010, 6, hdr_fin)

	# --------------------------------------------------------------------------
	# 2. AERO & WIDEBODY UPGRADES (Lv 1..4): Contoured Splitter -> Canards -> Continuous Widebody -> Bi-Wing
	# --------------------------------------------------------------------------
	if aero_lv >= 1:
		has_solid = true
		var split_w := hw * (0.98 if aero_lv < 3 else 1.08)
		var split_z := z_front + 0.04
		PixelArt3D._add_box(st_solid, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.142, split_z)), Vector3(split_w, 0.014, 0.12), carbon_hi, stripe_c)
		for sx_ep: float in [-1.0, 1.0]:
			PixelArt3D._add_box(st_solid, Transform3D(Basis(Vector3.UP, -sx_ep * 0.10), Vector3(sx_ep * split_w, 0.18, split_z + 0.02)), Vector3(0.014, 0.045, 0.11), stripe_c, carbon_hi)
		for sx_r: float in [-hw * 0.38, hw * 0.38]:
			PixelArt3D._add_smooth_frustum(st_solid, Vector3(sx_r, 0.148, split_z - 0.08), Vector3(sx_r, 0.25, split_z + 0.02), 0.009, 0.009, 6, chrome)
		var skirt_hz := (wr_z - wf_z) * 0.33
		var skirt_cz := (wf_z + wr_z) * 0.5
		for sx_s: float in [-1.0, 1.0]:
			PixelArt3D._add_box(st_solid, Transform3D(Basis.IDENTITY, Vector3(sx_s * (hw + 0.045), 0.150, skirt_cz)), Vector3(0.055, 0.014, skirt_hz), carbon_hi, carbon)
			PixelArt3D._add_box(st_solid, Transform3D(Basis.IDENTITY, Vector3(sx_s * (hw + 0.092), 0.21, wr_z - 0.44)), Vector3(0.012, 0.075, 0.11), stripe_c, carbon_hi)

	if aero_lv >= 2:
		has_solid = true
		for sx: float in [-1.0, 1.0]:
			var cb1 := Basis(Vector3.UP, -sx * 0.28) * Basis(Vector3.FORWARD, -sx * 0.20)
			PixelArt3D._add_box(st_solid, Transform3D(cb1, Vector3(sx * (hw - 0.02), 0.28, z_front + 0.26)), Vector3(0.085, 0.010, 0.13), carbon_hi, stripe_c)
			PixelArt3D._add_box(st_solid, Transform3D(cb1, Vector3(sx * (hw - 0.04), 0.37, z_front + 0.34)), Vector3(0.074, 0.010, 0.11), stripe_c, carbon_hi)
			PixelArt3D._add_box(st_solid, Transform3D(Basis(Vector3.UP, sx * 0.14), Vector3(sx * (hw - 0.01), 0.24, z_rear - 0.18)), Vector3(0.052, 0.072, 0.15), carbon_hi, carbon)

	if aero_lv >= 3:
		has_solid = true
		# Continuous Smoothly-Lofted Widebody Overfender Arches tucked seamlessly into the hull (zero floating LEGO gaps!)
		var arch_specs: Array[Array] = [
			[wf_z, float(cspec["track_front_x"]) + 0.175, 0.425 * w_sc, 0.24],
			[wr_z, float(cspec["track_rear_x"]) + 0.188, 0.445 * w_sc, 0.26],
		]
		var arch_segs := 14
		var hub_y := 0.34 * w_sc
		for a_sp in arch_specs:
			var az := float(a_sp[0])
			var out_x := float(a_sp[1])
			var ar := float(a_sp[2])
			var tuck_w := float(a_sp[3])
			var in_x := maxf(0.45, out_x - tuck_w)
			for sx: float in [-1.0, 1.0]:
				for seg in range(arch_segs):
					var t0 := lerpf(-0.46 * PI, 0.46 * PI, float(seg) / float(arch_segs))
					var t1 := lerpf(-0.46 * PI, 0.46 * PI, float(seg + 1) / float(arch_segs))
					var r_dir0 := Vector3(0.0, cos(t0), sin(t0))
					var r_dir1 := Vector3(0.0, cos(t1), sin(t1))
					var o_lo0 := Vector3(sx * out_x, hub_y, az) + r_dir0 * (ar - 0.032)
					var o_lo1 := Vector3(sx * out_x, hub_y, az) + r_dir1 * (ar - 0.032)
					var o_hi0 := Vector3(sx * (out_x - 0.014), hub_y, az) + r_dir0 * (ar + 0.022)
					var o_hi1 := Vector3(sx * (out_x - 0.014), hub_y, az) + r_dir1 * (ar + 0.022)
					var h_in0 := Vector3(sx * in_x, hub_y + cos(t0) * (ar + 0.068), az + sin(t0) * (ar * 0.90))
					var h_in1 := Vector3(sx * in_x, hub_y + cos(t1) * (ar + 0.068), az + sin(t1) * (ar * 0.90))
					var w_in0 := Vector3(sx * in_x, hub_y, az) + r_dir0 * (ar - 0.035)
					var w_in1 := Vector3(sx * in_x, hub_y, az) + r_dir1 * (ar - 0.035)
					var n_lat := Vector3(sx, 0.15, 0.0).normalized()
					var n_top0 := (r_dir0 * 0.72 + Vector3(sx * 0.68, 0.0, 0.0)).normalized()
					var n_top1 := (r_dir1 * 0.72 + Vector3(sx * 0.68, 0.0, 0.0)).normalized()
					PixelArt3D._add_smooth_quad(st_solid, o_lo0, o_lo1, o_hi1, o_hi0, n_lat, n_lat, n_top1, n_top0, Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector2.DOWN, n_lat, body_c)
					PixelArt3D._add_smooth_quad(st_solid, o_hi0, o_hi1, h_in1, h_in0, n_top0, n_top1, n_top1, n_top0, Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector2.DOWN, (n_top0 + Vector3.UP * 0.4).normalized(), body_c)
					PixelArt3D._add_smooth_quad(st_solid, w_in0, w_in1, o_lo1, o_lo0, -r_dir0, -r_dir1, -r_dir1, -r_dir0, Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector2.DOWN, -r_dir0, carbon)

		# Low Under-Axle Rear Venturi Diffuser Floor & Pipe-Clearing Vertical Strakes (zero skewered exhausts!)
		var diff_z := z_rear + 0.03
		PixelArt3D._add_box(st_solid, Transform3D(Basis(Vector3.RIGHT, -0.08), Vector3(0.0, 0.172, diff_z)), Vector3(hw * 0.88, 0.012, 0.13), carbon_hi, carbon)
		var all_pipes: Array = (cspec["exhaust_pipes"] as Array).duplicate()
		if nitro_lv >= 4:
			var b_off := 0.48 if car_id == 6 else 0.11
			all_pipes.append(Vector3(-b_off, -0.02, z_rear))
			all_pipes.append(Vector3( b_off, -0.02, z_rear))
		for f_mul: float in [-0.82, -0.52, -0.24, 0.0, 0.24, 0.52, 0.82]:
			var fx := hw * f_mul
			var hits_pipe := false
			for pv_chk in all_pipes:
				if absf(fx - (pv_chk as Vector3).x) < 0.095:
					hits_pipe = true
					break
			if hits_pipe:
				continue
			PixelArt3D._add_box(st_solid, Transform3D(Basis.IDENTITY, Vector3(fx, 0.225, diff_z + 0.01)), Vector3(0.013, 0.072, 0.13), stripe_c if absf(f_mul) > 0.72 else carbon_hi, carbon)

	if aero_lv >= 4:
		has_solid = true
		has_glow = true
		# Replaces Factory Wing cleanly (`wing_mi.visible = false`) with Sculpted Swan-Neck Group-C Bi-Wing anchored to rear deck!
		var deck_y := 0.72 if car_id == 7 else (0.86 if car_id == 1 else 0.80)
		var bi_y := maxf(roof_y + 0.04, wing_y + 0.10)
		var bi_z := z_rear - 0.10
		var bi_span := hw * 1.12
		var pylon_h := maxf(0.14, (bi_y - deck_y) * 0.54)
		var pylon_cy := (deck_y + bi_y) * 0.5
		for sx_p: float in [-hw * 0.48, hw * 0.48]:
			PixelArt3D._add_box(st_solid, Transform3D(Basis(Vector3.RIGHT, -0.22), Vector3(sx_p, pylon_cy, bi_z - 0.04)), Vector3(0.020, pylon_h, 0.085), carbon_hi, carbon)
		var spans: Array[float] = [-bi_span, -bi_span * 0.61, -bi_span * 0.22, bi_span * 0.22, bi_span * 0.61, bi_span]
		for wi in range(spans.size() - 1):
			var xm := (spans[wi] + spans[wi + 1]) * 0.5
			var hw_s := (spans[wi + 1] - spans[wi]) * 0.51
			var lift := pow(absf(xm) / bi_span, 2.0) * 0.042
			var tilt := Basis(Vector3.RIGHT, 0.16) * Basis(Vector3.FORWARD, -xm * 0.05)
			PixelArt3D._add_box(st_solid, Transform3D(tilt, Vector3(xm, bi_y + lift, bi_z + absf(xm) * 0.05)), Vector3(hw_s, 0.016, 0.16), body_c, stripe_c)
			PixelArt3D._add_box(st_solid, Transform3D(Basis(Vector3.RIGHT, 0.08), Vector3(xm, bi_y - 0.075 + lift * 0.6, bi_z - 0.05 + absf(xm) * 0.04)), Vector3(hw_s * 0.96, 0.011, 0.095), carbon_hi, carbon)
		var hdr_wing := Color(stripe_c.r * 2.2 + 0.25, stripe_c.g * 2.2 + 0.25, stripe_c.b * 2.2 + 0.25)
		for sx_e: float in [-1.0, 1.0]:
			var ep_b := Basis(Vector3.UP, -sx_e * 0.04) * Basis(Vector3.RIGHT, -0.16)
			PixelArt3D._add_box(st_solid, Transform3D(ep_b, Vector3(sx_e * (bi_span + 0.01), bi_y - 0.04, bi_z + 0.02)), Vector3(0.015, 0.14, 0.21), stripe_c, carbon_hi)
			PixelArt3D._add_box(st_glow, Transform3D(ep_b, Vector3(sx_e * (bi_span + 0.015), bi_y - 0.04, bi_z + 0.22)), Vector3(0.013, 0.13, 0.013), hdr_wing, hdr_wing)

	# --------------------------------------------------------------------------
	# 3. NITRO & NEON UPGRADES (Lv 1..4): Side-Skirt LEDs -> Seated Cabin N2O Tanks -> Hyper-Reactor
	# --------------------------------------------------------------------------
	if has_visible_underglow(nitro_lv, underglow_id):
		has_glow = true
		var ug_c := resolve_underglow_color(nitro_lv, underglow_id)
		var hdr_ug := Color(ug_c.r * 2.4 + 0.15, ug_c.g * 2.4 + 0.15, ug_c.b * 2.4 + 0.15)
		var ug_hz := (wr_z - wf_z) * 0.34
		var ug_cz := (wf_z + wr_z) * 0.5
		for sx_u: float in [-1.0, 1.0]:
			PixelArt3D._add_box(st_glow, Transform3D(Basis.IDENTITY, Vector3(sx_u * (hw + 0.02), 0.15, ug_cz)), Vector3(0.025, 0.016, ug_hz), hdr_ug, hdr_ug)
		PixelArt3D._add_box(st_glow, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.15, z_front + 0.08)), Vector3(hw * 0.74, 0.015, 0.025), hdr_ug, hdr_ug)
		PixelArt3D._add_box(st_glow, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.22, z_rear)), Vector3(hw * 0.74, 0.015, 0.025), hdr_ug, hdr_ug)

	if nitro_lv >= 2:
		has_solid = true
		has_glow = true
		var tank_c := Color(0.08, 0.78, 0.98) if nitro_lv == 2 else (Color(0.66, 0.20, 0.98) if nitro_lv == 3 else gold_metal)
		var hdr_gauge := Color(0.35, 2.2, 2.6) if nitro_lv < 4 else Color(2.6, 1.9, 0.35)
		var tz0 := 0.26 if car_id == 7 else (roof_z + 0.36)
		var tz1 := tz0 + (0.38 if car_id == 7 else 0.46)
		var ty0 := 0.68 if car_id == 7 else minf(roof_y - 0.23, 0.86)
		var tx_sp := 0.12 if car_id == 7 else 0.17
		var t_rad := 0.056 if car_id == 7 else 0.068
		for sx_t: float in [-tx_sp, tx_sp]:
			PixelArt3D._add_smooth_frustum(st_solid, Vector3(sx_t, ty0, tz0), Vector3(sx_t, ty0 - 0.05, tz1), t_rad, t_rad, 12, tank_c, Rect2(0, 0, 1, 1), true)
			PixelArt3D._add_smooth_frustum(st_solid, Vector3(sx_t, ty0 - 0.05, tz1), Vector3(sx_t, ty0 - 0.06, tz1 + 0.06), t_rad, 0.022, 12, chrome, Rect2(0, 0, 1, 1), true)
			PixelArt3D._add_box(st_glow, Transform3D(Basis.IDENTITY, Vector3(sx_t, ty0 + 0.01, tz1 + 0.02)), Vector3(0.024, 0.024, 0.024), hdr_gauge, hdr_gauge)

	if nitro_lv >= 4:
		has_solid = true
		has_glow = true
		var boost_x := 0.48 if car_id == 6 else 0.11
		for cx_e: float in [-boost_x, boost_x]:
			PixelArt3D._add_smooth_frustum(st_solid, Vector3(cx_e, 0.29, z_rear - 0.06), Vector3(cx_e, 0.29, z_rear + 0.16), 0.056, 0.064, 12, gold_metal)
			PixelArt3D._add_smooth_frustum(st_glow, Vector3(cx_e, 0.29, z_rear + 0.11), Vector3(cx_e, 0.29, z_rear + 0.165), 0.042, 0.046, 10, Color(0.45, 2.3, 2.8), Rect2(0, 0, 1, 1), true)

	var am := ArrayMesh.new()
	if has_solid:
		st_solid.commit(am)
		am.surface_set_material(am.get_surface_count() - 1, art.mat_bridge)
	if has_glow:
		st_glow.commit(am)
		am.surface_set_material(am.get_surface_count() - 1, art.mat_car_trim_glow)
	return am if am.get_surface_count() > 0 else null


# ==============================================================================
# 3D Neon Showroom & Rotating Turntable Stage (Garage Mode)
# ==============================================================================

static func build_garage_showroom(art: PixelArt3D) -> Dictionary:
	var root := Node3D.new()
	root.name = "GarageShowroom"
	root.visible = false

	# 1. Static Showroom Studio Floor, Dyno Backwall & 3 Overhead 80s Neon Light-Arch Portals
	var st_floor := SurfaceTool.new()
	st_floor.begin(Mesh.PRIMITIVE_TRIANGLES)
	var st_glow := SurfaceTool.new()
	st_glow.begin(Mesh.PRIMITIVE_TRIANGLES)

	var dark_slate := Color(0.055, 0.070, 0.135)
	var wall_indigo := Color(0.040, 0.052, 0.110)
	var pillar_metal := Color(0.16, 0.20, 0.32)

	# Showroom floor slab & curved studio cyc backdrop walls
	PixelArt3D._add_box(st_floor, Transform3D(Basis.IDENTITY, Vector3(1.2, -0.14, -1.0)), Vector3(18.0, 0.12, 16.0), dark_slate, dark_slate)
	PixelArt3D._add_box(st_floor, Transform3D(Basis.IDENTITY, Vector3(1.2, 4.5, -10.5)), Vector3(18.0, 5.0, 0.4), wall_indigo, wall_indigo)
	PixelArt3D._add_box(st_floor, Transform3D(Basis(Vector3.UP, 0.42), Vector3(-9.5, 4.5, -6.5)), Vector3(6.5, 5.0, 0.4), wall_indigo, wall_indigo)

	var hdr_cyan := Color(0.24, 1.95, 2.55)
	var hdr_pink := Color(2.45, 0.24, 1.55)
	var hdr_gold := Color(2.45, 1.75, 0.35)

	# 3 Dramatic Overhead Neon Showroom Arch Portals behind the Turntable!
	var arch_z_list: Array[float] = [-3.2, -6.2, -9.2]
	var arch_cols: Array[Color] = [hdr_cyan, hdr_pink, hdr_gold]
	for ai in range(3):
		var az := arch_z_list[ai]
		var ac := arch_cols[ai]
		var aw := 6.6 + float(ai) * 0.9
		var ah := 4.4 + float(ai) * 0.45
		for sx: float in [-1.0, 1.0]:
			PixelArt3D._add_box(st_floor, Transform3D(Basis.IDENTITY, Vector3(sx * aw + 0.6, ah * 0.5, az)), Vector3(0.28, ah * 0.5, 0.28), pillar_metal, pillar_metal)
			PixelArt3D._add_box(st_glow, Transform3D(Basis.IDENTITY, Vector3(sx * (aw - 0.18) + 0.6, ah * 0.5, az + 0.18)), Vector3(0.06, ah * 0.48, 0.06), ac, ac)
		PixelArt3D._add_box(st_floor, Transform3D(Basis.IDENTITY, Vector3(0.6, ah + 0.2, az)), Vector3(aw + 0.3, 0.24, 0.30), pillar_metal, pillar_metal)
		PixelArt3D._add_box(st_glow, Transform3D(Basis.IDENTITY, Vector3(0.6, ah + 0.02, az + 0.20)), Vector3(aw, 0.07, 0.07), ac, ac)

	# Overhead Studio Softbox Light Panel right above the Supercar Clearcoat!
	PixelArt3D._add_box(st_glow, Transform3D(Basis.IDENTITY, Vector3(0.0, 4.15, 0.2)), Vector3(2.4, 0.04, 3.2), Color(1.8, 1.9, 2.2), Color(1.8, 1.9, 2.2))

	var stage_am := st_floor.commit()
	stage_am.surface_set_material(0, art.mat_bridge)
	st_glow.commit(stage_am)
	stage_am.surface_set_material(1, art.mat_car_trim_glow)

	var stage_mi := MeshInstance3D.new()
	stage_mi.mesh = stage_am
	stage_mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	root.add_child(stage_mi)

	# 2. Rotating 3D Brushed-Titanium & Dual-Neon-Ring Turntable Plinth!
	var turntable_pivot := Node3D.new()
	root.add_child(turntable_pivot)

	var st_tt := SurfaceTool.new()
	st_tt.begin(Mesh.PRIMITIVE_TRIANGLES)
	var st_tt_glow := SurfaceTool.new()
	st_tt_glow.begin(Mesh.PRIMITIVE_TRIANGLES)

	PixelArt3D._add_smooth_frustum(st_tt, Vector3(0, -0.04, 0), Vector3(0, 0.05, 0), 3.35, 3.18, 36, Color(0.14, 0.18, 0.28), Rect2(0, 0, 1, 1), true)
	PixelArt3D._add_smooth_frustum(st_tt, Vector3(0, 0.05, 0), Vector3(0, 0.075, 0), 2.86, 2.82, 36, Color(0.09, 0.11, 0.18), Rect2(0, 0, 1, 1), true)

	# 12 Radial Index Spokes on the Turntable Deck so its rotation is unmistakable!
	for sp_i in range(12):
		var ang := (float(sp_i) / 12.0) * TAU
		var tb := Basis(Vector3.UP, ang)
		var c_spoke := hdr_cyan if (sp_i % 2 == 0) else hdr_pink
		PixelArt3D._add_box(st_tt_glow, Transform3D(tb, tb * Vector3(0.0, 0.078, 2.48)), Vector3(0.035, 0.006, 0.34), c_spoke, c_spoke)

	# Outer Glowing Cyan Perimeter Ring around Turntable Bevel!
	var ring_segs := 36
	for ri in range(ring_segs):
		var a0 := (float(ri) / float(ring_segs)) * TAU
		var a1 := (float(ri + 1) / float(ring_segs)) * TAU
		var p0 := Vector3(cos(a0) * 3.22, 0.048, sin(a0) * 3.22)
		var p1 := Vector3(cos(a1) * 3.22, 0.048, sin(a1) * 3.22)
		PixelArt3D._add_smooth_frustum(st_tt_glow, p0, p1, 0.032, 0.032, 6, hdr_cyan)

	var tt_am := st_tt.commit()
	tt_am.surface_set_material(0, art.mat_bridge)
	st_tt_glow.commit(tt_am)
	tt_am.surface_set_material(1, art.mat_car_trim_glow)

	var tt_mi := MeshInstance3D.new()
	tt_mi.mesh = tt_am
	tt_mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	turntable_pivot.add_child(tt_mi)

	# Dedicated Warm Key & Neon-Magenta Rim OmniLights inside the Showroom
	var spot_key := OmniLight3D.new()
	spot_key.light_color = Color(1.0, 0.94, 0.86)
	spot_key.light_energy = 2.15
	spot_key.omni_range = 14.0
	spot_key.position = Vector3(-2.4, 3.8, 3.2)
	root.add_child(spot_key)

	var spot_rim := OmniLight3D.new()
	spot_rim.light_color = Color(0.32, 0.88, 1.0)
	spot_rim.light_energy = 1.65
	spot_rim.omni_range = 13.0
	spot_rim.position = Vector3(3.2, 2.8, -3.4)
	root.add_child(spot_rim)

	return {
		"root": root,
		"turntable": turntable_pivot,
	}
