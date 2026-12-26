class_name CarModels3D
extends RefCounted

## High-Polygon Smooth-Shaded 3D Car Architecture Factory & Dealership Showroom Builder
## Sculpts 8 completely distinct 3D automotive silhouettes (~2,600-3,400 smooth-normal triangles each,
## zero shared body shells):
## 0: #86 HACHIROKU GT-APEX  — Boxy 80s JDM FR Fastback Liftback with Open Pop-Up Headlights & Ducktail
## 1: #14 STRATOS DELTA HF   — Pugnacious Group-B AWD Box-Flare Rally Hatch with Quad Round Lamps & Roof Wing
## 2: #76 KAMATA SOLIS GT    — Sleek Mid-Engine 80s Ridge-Racer Wedge with Louvered Deck & Curved GT Wing
## 3: #55 THUNDER V8 DAYTONA — Long-Hood American Trans-Am Muscle with Supercharger Blower Dome & Side Pipes
## 4: #32 SKYLINE APEX GT-X  — 3-Box JDM AWD Twin-Turbo Coupe with Open Intercooler & 4 Stove-Burner Lamps
## 5: #84 SYNTH RAGGIO V12   — Ultra-Wide Miami Flat-12 Exotic with Flying Buttresses, Side Strakes & Delta Wing
## 6: #40 ROSSO CORSA F88    — NACA-Duct Homologation Supercar with Integrated Hoop Wing & Center Triple Pipes
## 7: #01 SOLSTICE 787XLM    — Group-C Le Mans Prototype with Narrow Bubble Canopy & Pontoon Ground-Effect Hull

static var _brake_mat: StandardMaterial3D


static func _get_brake_material() -> StandardMaterial3D:
	if _brake_mat == null:
		_brake_mat = StandardMaterial3D.new()
		_brake_mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		_brake_mat.vertex_color_use_as_albedo = true
		_brake_mat.cull_mode = BaseMaterial3D.CULL_DISABLED
	return _brake_mat


static func build_car_mesh(art: PixelArt3D, car_id: int, body_mat: StandardMaterial3D) -> ArrayMesh:
	var cid := posmod(car_id, CarCatalog.CAR_COUNT)
	var spec := CarCatalog.get_car(cid)

	var st_body := SurfaceTool.new()
	st_body.begin(Mesh.PRIMITIVE_TRIANGLES)

	# 1. Loft Smooth Watertight 27-Station Clearcoat Body Hull tailored to `cid`
	_loft_unique_hull(st_body, cid, spec)
	# 2. Add Bespoke 3D Bodywork Sub-Assemblies (Pop-up pods, Blower dome, Hoop wing, Buttresses, etc.)
	_add_bespoke_body_parts(st_body, cid, spec)

	st_body.generate_normals()
	var car_am := st_body.commit()
	car_am.surface_set_material(0, body_mat)

	# 3. Sculpt Bespoke Smoked-Mirror Greenhouse / Bubble Canopy Glass (`Surface 1`)
	var st_glass := SurfaceTool.new()
	st_glass.begin(Mesh.PRIMITIVE_TRIANGLES)
	_build_bespoke_canopy_glass(st_glass, cid)
	st_glass.generate_normals()
	st_glass.commit(car_am)
	car_am.surface_set_material(1, art.mat_car_glass)

	# 4. Sculpt Bespoke Grilles, Headlights, Exhaust Arrays, Strakes & HDR Taillights (`Surface 2`)
	var st_trim := SurfaceTool.new()
	st_trim.begin(Mesh.PRIMITIVE_TRIANGLES)
	_build_bespoke_trim_and_lamps(st_trim, cid, spec)
	st_trim.commit(car_am)
	car_am.surface_set_material(2, art.mat_car_trim_glow)

	return car_am


# ==============================================================================
# 1. Bespoke 27-Station Longitudinal & Transverse 3D Body Lofting per Archetype
# ==============================================================================

static func _loft_unique_hull(st: SurfaceTool, cid: int, spec: Dictionary) -> void:
	var n_z := 27
	var n_p := 13
	var z_front := float(spec["nose_z"])
	var z_rear := float(spec["tail_z"])
	var wf_z := float(spec["wb_front_z"])
	var wr_z := float(spec["wb_rear_z"])
	var base_hw := float(spec["half_w"])
	var w_sc := float(spec["wheel_scale"])
	var arch_r_f := 0.405 * w_sc
	var arch_r_r := 0.418 * w_sc

	var grid_pts: Array = []

	for iz in range(n_z):
		var tz := float(iz) / float(n_z - 1)
		var z := lerpf(z_front, z_rear, tz)

		var f_arch := exp(-pow((z - wf_z) / 0.36, 2.0))
		var r_arch := exp(-pow((z - wr_z) / 0.39, 2.0))
		var nose_taper := smoothstep(z_front, z_front + 0.58, z)
		var tail_taper := 1.0 - 0.09 * smoothstep(z_rear - 0.45, z_rear, z)

		var half_w := base_hw
		var y_crown := 0.72
		var y_shoulder := 0.70
		var side_pinch := 0.0
		var crease_pow := 2.0
		var pontoon_dip := 0.0

		match cid:
			0: # #86 HACHIROKU GT-APEX: Crisp Boxy 80s JDM Fastback Coupe
				half_w = (base_hw + 0.042 * f_arch + 0.048 * r_arch) * (0.86 + 0.14 * nose_taper) * (1.0 - 0.05 * smoothstep(1.60, z_rear, z))
				y_crown = 0.38 + 0.35 * pow(clampf((z - z_front) / 1.24, 0.0, 1.0), 0.75)
				if z > -0.80:
					y_crown = 0.73 + 0.08 * smoothstep(-0.80, 1.45, z) - 0.02 * smoothstep(1.75, z_rear, z)
				y_shoulder = y_crown - 0.020 + 0.022 * f_arch + 0.026 * r_arch
				crease_pow = 3.2 # Angular 80s origami shoulder crease!
			1: # #14 STRATOS DELTA HF: Upright Group-B Box-Flared Rally Hatchback
				var box_flare := 0.095 * exp(-pow((z - wf_z) / 0.44, 4.0)) + 0.105 * exp(-pow((z - wr_z) / 0.46, 4.0))
				half_w = (base_hw - 0.03 + box_flare) * (0.90 + 0.10 * nose_taper)
				y_crown = 0.46 + 0.32 * pow(clampf((z - z_front) / 1.12, 0.0, 1.0), 0.72)
				if z > -0.82:
					y_crown = 0.78 + 0.06 * smoothstep(-0.82, 1.30, z)
				y_shoulder = y_crown - 0.018 + box_flare * 0.35
				crease_pow = 3.6
			2: # #76 KAMATA SOLIS GT: Classic 80s Mid-Engine Ridge-Racer Wedge
				half_w = (0.91 + 0.085 * f_arch + 0.115 * r_arch - 0.03 * exp(-pow(z / 0.55, 2.0))) * (0.80 + 0.20 * nose_taper) * tail_taper
				y_crown = 0.34 + 0.39 * pow(clampf((z - z_front) / 1.45, 0.0, 1.0), 0.68)
				if z > -0.77:
					y_crown = 0.73 + 0.11 * smoothstep(-0.77, 1.35, z) - 0.03 * smoothstep(1.75, z_rear, z)
				y_shoulder = y_crown - 0.035 + 0.045 * f_arch + 0.055 * r_arch
				side_pinch = exp(-pow((z - 0.05) / 0.62, 2.0)) * 0.065
			3: # #55 THUNDER V8 DAYTONA: Mile-Long Hood American Trans-Am Muscle Bruiser
				var coke_pinch := exp(-pow((z - 0.05) / 0.55, 2.0)) * 0.048
				half_w = (base_hw + 0.065 * f_arch + 0.095 * r_arch - coke_pinch) * (0.87 + 0.13 * nose_taper) * (1.0 - 0.06 * smoothstep(1.75, z_rear, z))
				# Long muscular front hood stretching from -2.28 all the way to -0.38!
				y_crown = 0.43 + 0.36 * pow(clampf((z - z_front) / 1.85, 0.0, 1.0), 0.62)
				if z > -0.38:
					y_crown = 0.79 + 0.07 * smoothstep(-0.38, 1.35, z) - 0.02 * smoothstep(1.85, z_rear, z)
				y_shoulder = y_crown - 0.032 + 0.038 * f_arch + 0.055 * r_arch
				side_pinch = coke_pinch * 0.5
			4: # #32 SKYLINE APEX GT-X: Muscular 3-Box JDM AWD GT-R Coupe
				var gtr_blister := 0.072 * exp(-pow((z - wf_z) / 0.42, 2.0)) + 0.088 * exp(-pow((z - wr_z) / 0.45, 2.0))
				half_w = (base_hw - 0.02 + gtr_blister) * (0.86 + 0.14 * nose_taper) * (1.0 - 0.06 * smoothstep(1.72, z_rear, z))
				y_crown = 0.42 + 0.36 * pow(clampf((z - z_front) / 1.38, 0.0, 1.0), 0.70)
				if z > -0.78:
					# Defined horizontal 3-box beltline & flat stepped rear trunk deck!
					y_crown = 0.78 + 0.065 * smoothstep(-0.78, 1.15, z) - 0.025 * smoothstep(1.78, z_rear, z)
				y_shoulder = y_crown - 0.024 + gtr_blister * 0.38
				crease_pow = 2.6
			5: # #84 SYNTH RAGGIO V12: Ultra-Wide Low-Slung Miami Flat-12 Exotic
				# Dramatic narrow nose fanning out into wide 2.04m Testarossa rear radiator haunches!
				var rear_fan := smoothstep(-1.10, 0.85, z) * 0.11
				half_w = (0.89 + rear_fan + 0.055 * f_arch + 0.075 * r_arch) * (0.76 + 0.24 * nose_taper) * (1.0 - 0.05 * smoothstep(1.80, z_rear, z))
				y_crown = 0.28 + 0.40 * pow(clampf((z - z_front) / 1.35, 0.0, 1.0), 0.74)
				if z > -0.88:
					y_crown = 0.68 + 0.11 * smoothstep(-0.88, 1.25, z)
				y_shoulder = y_crown - 0.022 + 0.042 * f_arch + 0.052 * r_arch
				side_pinch = exp(-pow((z - 0.15) / 0.65, 2.0)) * 0.085
			6: # #40 ROSSO CORSA F88: Low-Nose NACA Homologation Twin-Turbo V8 Weapon
				half_w = (base_hw + 0.055 * f_arch + 0.078 * r_arch) * (0.78 + 0.22 * nose_taper) * (1.0 - 0.04 * smoothstep(1.85, z_rear, z))
				# Razor-low plunging aero nose diving to y=0.25!
				y_crown = 0.25 + 0.45 * pow(clampf((z - z_front) / 1.40, 0.0, 1.0), 0.78)
				if z > -0.84:
					y_crown = 0.70 + 0.12 * smoothstep(-0.84, 1.35, z)
				y_shoulder = y_crown - 0.020 + 0.045 * f_arch + 0.050 * r_arch
				side_pinch = exp(-pow((z - 0.22) / 0.52, 2.0)) * 0.075
				crease_pow = 2.5
			7: # #01 SOLSTICE 787XLM: Le Mans Group-C Closed-Cockpit Catamaran Prototype!
				half_w = (base_hw + 0.045 * f_arch + 0.055 * r_arch) * (0.84 + 0.16 * nose_taper) * (1.0 - 0.05 * smoothstep(1.90, z_rear, z))
				y_crown = 0.26 + 0.34 * pow(clampf((z - z_front) / 1.32, 0.0, 1.0), 0.70)
				if z > -0.95:
					y_crown = 0.60 + 0.10 * smoothstep(-0.95, 0.85, z) - 0.03 * smoothstep(1.60, z_rear, z)
				# Towering Le Mans outer pontoon fenders cresting ABOVE the low central nose channel!
				y_shoulder = y_crown + 0.095 * f_arch + 0.085 * r_arch + 0.035 * (1.0 - smoothstep(-0.6, 0.6, absf(z)))
				pontoon_dip = 0.11 * (1.0 - smoothstep(0.65, 1.75, z))

		# Wheel-arch cutouts centered on each car's exact `wb_front_z` and `wb_rear_z`!
		var y_bottom := 0.155 + 0.065 * smoothstep(z_rear - 0.48, z_rear, z) + 0.030 * (1.0 - smoothstep(z_front, z_front + 0.32, z))
		if cid == 7:
			y_bottom -= 0.022 # Ground-effect prototype sits ultra-low!
		var df := absf(z - wf_z)
		if df < arch_r_f:
			y_bottom = maxf(y_bottom, 0.335 * w_sc + sqrt(maxf(0.0, arch_r_f * arch_r_f - df * df)) * 0.73)
		var dr := absf(z - wr_z)
		if dr < arch_r_r:
			y_bottom = maxf(y_bottom, 0.335 * w_sc + sqrt(maxf(0.0, arch_r_r * arch_r_r - dr * dr)) * 0.75)

		var arch_shroud := clampf(f_arch + r_arch, 0.0, 1.0)
		var shoulder_ratio := 0.94 + 0.055 * arch_shroud
		var row: Array[Vector3] = []
		for ip in range(-(n_p - 1), n_p):
			var sgn := -1.0 if ip < 0 else (1.0 if ip > 0 else 0.0)
			var f := float(absi(ip)) / float(n_p - 1)
			var px: float
			var py: float
			if f <= 0.55:
				var u_top := f / 0.55
				px = sgn * half_w * (shoulder_ratio * sin(u_top * PI * 0.5))
				var base_top_y := lerpf(y_crown, y_shoulder, pow(u_top, crease_pow))
				if pontoon_dip > 0.0:
					# Group-C catamaran valley between central nose and outer fender pontoons!
					var valley := sin(u_top * PI) * pontoon_dip
					base_top_y -= valley * 0.55
				py = base_top_y
			else:
				var u_side := (f - 0.55) / 0.45
				var bulge := sin(u_side * PI) * 0.042 - sin(u_side * PI) * side_pinch
				px = sgn * (half_w * lerpf(shoulder_ratio, 0.995, sin(u_side * PI * 0.65)) + bulge)
				py = lerpf(y_shoulder, y_bottom, smoothstep(0.0, 1.0, u_side))
			row.append(Vector3(px, py, z))
		grid_pts.append(row)

	var cols_total := 2 * n_p - 1
	var mid_col := n_p - 1
	var uv_x_span := base_hw * 2.32
	for iz in range(n_z - 1):
		var row0: Array = grid_pts[iz]
		var row1: Array = grid_pts[iz + 1]
		var vz0 := float(iz) / float(n_z - 1)
		var vz1 := float(iz + 1) / float(n_z - 1)

		for ic in range(cols_total - 1):
			var p00: Vector3 = row0[ic]
			var p01: Vector3 = row0[ic + 1]
			var p11: Vector3 = row1[ic + 1]
			var p10: Vector3 = row1[ic]

			var dist_mid := absf(float(ic) + 0.5 - float(mid_col)) / float(mid_col)
			var uva: Vector2; var uvb: Vector2; var uvc: Vector2; var uvd: Vector2
			var hint: Vector3

			if dist_mid <= 0.58:
				var u0 := clampf(0.5 + p00.x / uv_x_span, 0.02, 0.98)
				var u1 := clampf(0.5 + p01.x / uv_x_span, 0.02, 0.98)
				var u2 := clampf(0.5 + p11.x / uv_x_span, 0.02, 0.98)
				var u3 := clampf(0.5 + p10.x / uv_x_span, 0.02, 0.98)
				uva = Vector2(u0, lerpf(0.02, 0.48, vz0))
				uvb = Vector2(u1, lerpf(0.02, 0.48, vz0))
				uvc = Vector2(u2, lerpf(0.02, 0.48, vz1))
				uvd = Vector2(u3, lerpf(0.02, 0.48, vz1))
				hint = Vector3(p00.x * 0.25, 1.0, 0.0)
			else:
				var f0 := (absf(float(ic - mid_col)) / float(mid_col) - 0.55) / 0.45
				var f1 := (absf(float(ic + 1 - mid_col)) / float(mid_col) - 0.55) / 0.45
				var vy0 := clampf(lerpf(0.53, 0.97, f0), 0.53, 0.97)
				var vy1 := clampf(lerpf(0.53, 0.97, f1), 0.53, 0.97)
				var ux0 := lerpf(0.02, 0.98, vz0)
				var ux1 := lerpf(0.02, 0.98, vz1)
				if (p00.x + p01.x) > 0.0:
					# Mirror horizontal UV on right (+X) flank so motorsport door numbers read forwards on BOTH sides!
					ux0 = 1.0 - ux0
					ux1 = 1.0 - ux1
				uva = Vector2(ux0, vy0); uvb = Vector2(ux0, vy1)
				uvc = Vector2(ux1, vy1); uvd = Vector2(ux1, vy0)
				hint = Vector3(-1.0 if ic < mid_col else 1.0, 0.18, 0.0)

			PixelArt3D._add_quad(st, p00, p01, p11, p10, uva, uvb, uvc, uvd, hint)

		var s_l0: Vector3 = row0[0]
		var s_r0: Vector3 = row0[cols_total - 1]
		var s_r1: Vector3 = row1[cols_total - 1]
		var s_l1: Vector3 = row1[0]
		PixelArt3D._add_quad(st, s_l0, s_r0, s_r1, s_l1, Vector2(0.05, 0.94), Vector2(0.95, 0.94), Vector2(0.95, 0.96), Vector2(0.05, 0.96), Vector3.DOWN)

	var nose_row: Array = grid_pts[0]
	var nose_hub := Vector3(0.0, 0.25, z_front)
	var tail_row: Array = grid_pts[n_z - 1]
	var tail_hub := Vector3(0.0, 0.45, z_rear)
	for ic in range(cols_total - 1):
		var np0: Vector3 = nose_row[ic]; var np1: Vector3 = nose_row[ic + 1]
		PixelArt3D._add_tri_checked(st, nose_hub, np0, np1, Vector3.FORWARD, Vector3.FORWARD, Vector3.FORWARD, Vector2(0.5, 0.04), Vector2(0.5, 0.04), Vector2(0.5, 0.04), Vector3.FORWARD)
		var tp0: Vector3 = tail_row[ic]; var tp1: Vector3 = tail_row[ic + 1]
		PixelArt3D._add_tri_checked(st, tail_hub, tp1, tp0, Vector3.BACK, Vector3.BACK, Vector3.BACK, Vector2(0.5, 0.46), Vector2(0.5, 0.46), Vector2(0.5, 0.46), Vector3.BACK)


# ==============================================================================
# 2. Bespoke 3D Clearcoat Bodywork Features (Wings, Pop-Ups, Blower Cowl, Buttresses)
# ==============================================================================

static func _add_bespoke_body_parts(st: SurfaceTool, cid: int, spec: Dictionary) -> void:
	var hw := float(spec["half_w"])
	var uv_body := Rect2(0.04, 0.04, 0.16, 0.16)
	var uv_stripe := Rect2(0.46, 0.12, 0.08, 0.16)

	# Side Mirrors + Connected Aerodynamic Door/A-Pillar Stalks (zero floating mirrors!)
	var mir_z := -0.34 if cid == 3 else (-0.42 if cid == 7 else -0.54)
	var mir_y := 0.76 if cid == 7 else (0.89 if cid == 1 else 0.84)
	var mir_x := 0.60 if cid == 7 else (hw - 0.04)
	var anchor_x := 0.44 if cid == 7 else (hw - 0.22)
	var anchor_y := mir_y - 0.09
	for sx: float in [-1.0, 1.0]:
		PixelArt3D._add_box(st, Transform3D(Basis(Vector3.UP, -sx * 0.16), Vector3(sx * mir_x, mir_y, mir_z)), Vector3(0.078, 0.040, 0.066), Color.WHITE, Color.WHITE, uv_body)
		PixelArt3D._add_smooth_frustum(st, Vector3(sx * anchor_x, anchor_y, mir_z + 0.03), Vector3(sx * (mir_x - 0.03), mir_y - 0.01, mir_z), 0.024, 0.018, 6, Color.WHITE, uv_body)

	match cid:
		0: # #86 HACHIROKU: Open Flip-Up Pop-Up Headlight Housings
			for sx: float in [-1.0, 1.0]:
				var pb := Basis(Vector3.RIGHT, -0.14)
				PixelArt3D._add_box(st, Transform3D(pb, Vector3(sx * 0.49, 0.54, -1.84)), Vector3(0.14, 0.078, 0.15), Color.WHITE, Color.WHITE, uv_body)
		1: # #14 STRATOS DELTA HF: Louvered Rally Power-Hood Bulge
			PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, 0.08), Vector3(0.0, 0.77, -1.24)), Vector3(0.38, 0.042, 0.40), Color.WHITE, Color.WHITE, uv_body)
		3: # #55 THUNDER V8 DAYTONA: Towering Supercharger Power-Dome Hood Cowl
			PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, 0.05), Vector3(0.0, 0.81, -1.12)), Vector3(0.34, 0.078, 0.62), Color.WHITE, Color.WHITE, uv_stripe)
		5: # #84 SYNTH RAGGIO V12: Twin Flying-Buttress C-Pillar Sail Panels
			for sx: float in [-1.0, 1.0]:
				var but_b := Basis(Vector3.RIGHT, -0.24) * Basis(Vector3.UP, sx * 0.08)
				PixelArt3D._add_box(st, Transform3D(but_b, Vector3(sx * 0.64, 0.94, 1.12)), Vector3(0.055, 0.085, 0.58), Color.WHITE, Color.WHITE, uv_body)
		7: # #01 SOLSTICE 787XLM: Tapered Le Mans Group-C Dorsal Fin + Aerodynamic Roof Airbox Snorkel
			var fin_pts: Array[Vector3] = [
				Vector3(-0.018, 1.05, 0.54), Vector3(0.018, 1.05, 0.54),
				Vector3(-0.016, 0.97, 2.02), Vector3(0.016, 0.97, 2.02),
				Vector3(-0.022, 0.66, 0.54), Vector3(0.022, 0.66, 0.54),
				Vector3(-0.018, 0.66, 2.02), Vector3(0.018, 0.66, 2.02),
			]
			PixelArt3D._add_quad(st, fin_pts[0], fin_pts[2], fin_pts[6], fin_pts[4], uv_stripe.position, uv_stripe.end, uv_stripe.end, uv_stripe.position, Vector3.LEFT)
			PixelArt3D._add_quad(st, fin_pts[3], fin_pts[1], fin_pts[5], fin_pts[7], uv_stripe.position, uv_stripe.end, uv_stripe.end, uv_stripe.position, Vector3.RIGHT)
			PixelArt3D._add_quad(st, fin_pts[0], fin_pts[1], fin_pts[3], fin_pts[2], uv_stripe.position, uv_stripe.end, uv_stripe.end, uv_stripe.position, Vector3.UP)
			PixelArt3D._add_smooth_frustum(st, Vector3(0.0, 1.03, -0.06), Vector3(0.0, 0.96, 0.56), 0.125, 0.072, 10, Color.WHITE, uv_stripe, true)


static func build_car_factory_wing_mesh(car_id: int, body_mat: StandardMaterial3D) -> ArrayMesh:
	# Separate removable Factory Rear Wing mesh per car so Aero Stage-4 Bi-Wing cleanly replaces it (zero double wings!)
	var cid := posmod(car_id, CarCatalog.CAR_COUNT)
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var uv_body := Rect2(0.04, 0.04, 0.16, 0.16)
	var uv_stripe := Rect2(0.46, 0.12, 0.08, 0.16)

	match cid:
		0: # #86 HACHIROKU: Sculpted JDM Hatch Ducktail Lip Spoiler
			PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, 0.42), Vector3(0.0, 0.88, 1.94)), Vector3(0.75, 0.026, 0.11), Color.WHITE, Color.WHITE, uv_stripe)
		1: # #14 STRATOS DELTA HF: High Roof-Edge Group-B Gurney Wing
			PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, 0.46), Vector3(0.0, 1.30, 1.66)), Vector3(0.76, 0.022, 0.16), Color.WHITE, Color.WHITE, uv_stripe)
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.76, 1.26, 1.64)), Vector3(0.022, 0.08, 0.15), Color.WHITE, Color.WHITE, uv_body)
		2: # #76 KAMATA SOLIS GT: Curved 6-Span 3D Aerofoil GT Rear Wing + Pylons
			_add_curved_gt_wing(st, 0.90, 1.08, 1.82, 0.27, 0.055)
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, -0.22), Vector3(sx * 0.44, 0.95, 1.88)), Vector3(0.022, 0.15, 0.09), Color.WHITE, Color.WHITE, uv_body)
		3: # #55 THUNDER V8 DAYTONA: Trans-Am Ducktail Blade
			PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, 0.54), Vector3(0.0, 0.94, 2.11)), Vector3(0.88, 0.024, 0.14), Color.WHITE, Color.WHITE, uv_stripe)
		4: # #32 SKYLINE APEX GT-X: Pedestal-Mounted JDM Nismo Trunk Wing
			PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, 0.10), Vector3(0.0, 1.09, 1.98)), Vector3(0.84, 0.022, 0.15), Color.WHITE, Color.WHITE, uv_body)
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, -0.14), Vector3(sx * 0.76, 0.96, 1.96)), Vector3(0.032, 0.13, 0.16), Color.WHITE, Color.WHITE, uv_body)
		5: # #84 SYNTH RAGGIO V12: V-Angled Countach Delta Wing + Pylons
			for sx: float in [-1.0, 1.0]:
				var vw_b := Basis(Vector3.UP, sx * 0.14) * Basis(Vector3.RIGHT, 0.14) * Basis(Vector3.FORWARD, -sx * 0.05)
				PixelArt3D._add_box(st, Transform3D(vw_b, Vector3(sx * 0.48, 1.14, 1.98)), Vector3(0.50, 0.020, 0.17), Color.WHITE, Color.WHITE, uv_body)
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.96, 1.14, 2.02)), Vector3(0.018, 0.11, 0.22), Color.WHITE, Color.WHITE, uv_stripe)
				PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, -0.20), Vector3(sx * 0.32, 0.97, 1.92)), Vector3(0.022, 0.18, 0.08), Color.WHITE, Color.WHITE, uv_body)
		6: # #40 ROSSO CORSA F88: Iconic Integrated F40 Fender-Pillar Rectangular Hoop Wing
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, -0.16), Vector3(sx * 0.94, 1.02, 1.96)), Vector3(0.028, 0.23, 0.20), Color.WHITE, Color.WHITE, uv_body)
			PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, 0.14), Vector3(0.0, 1.22, 2.02)), Vector3(0.95, 0.024, 0.18), Color.WHITE, Color.WHITE, uv_body)
		7: # #01 SOLSTICE 787XLM: Endplate-Hung Le Mans Prototype Wing
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.98, 0.90, 1.98)), Vector3(0.018, 0.22, 0.34), Color.WHITE, Color.WHITE, uv_body)
			_add_curved_gt_wing(st, 0.97, 1.04, 2.02, 0.26, 0.025)

	st.generate_normals()
	var am := st.commit()
	am.surface_set_material(0, body_mat)
	return am


static func _add_curved_gt_wing(st: SurfaceTool, half_span: float, base_y: float, z0: float, chord: float, dihedral: float) -> void:
	var spans: Array[float] = [-half_span, -half_span * 0.62, -half_span * 0.24, half_span * 0.24, half_span * 0.62, half_span]
	for ws_i in range(spans.size() - 1):
		var x0 := spans[ws_i]; var x1 := spans[ws_i + 1]
		var lift0 := pow(absf(x0) / half_span, 2.0) * dihedral
		var lift1 := pow(absf(x1) / half_span, 2.0) * dihedral
		var sweep0 := pow(absf(x0) / half_span, 1.6) * 0.07
		var sweep1 := pow(absf(x1) / half_span, 1.6) * 0.07
		var fl0 := Vector3(x0, base_y + lift0, z0 + sweep0)
		var fr0 := Vector3(x1, base_y + lift1, z0 + sweep1)
		var rr0 := Vector3(x1, base_y + 0.048 + lift1, z0 + chord + sweep1)
		var rl0 := Vector3(x0, base_y + 0.048 + lift0, z0 + chord + sweep0)
		var u0 := 0.5 + (x0 / half_span) * 0.45; var u1 := 0.5 + (x1 / half_span) * 0.45
		PixelArt3D._add_quad(st, fl0, fr0, rr0, rl0, Vector2(u0, 0.35), Vector2(u1, 0.35), Vector2(u1, 0.46), Vector2(u0, 0.46), Vector3.UP)
		PixelArt3D._add_quad(st, rl0 - Vector3(0, 0.024, 0), rr0 - Vector3(0, 0.024, 0), fr0 - Vector3(0, 0.02, 0), fl0 - Vector3(0, 0.02, 0), Vector2(u0, 0.46), Vector2(u1, 0.46), Vector2(u1, 0.35), Vector2(u0, 0.35), Vector3.DOWN)
	for s_x: float in [-1.0, 1.0]:
		PixelArt3D._add_box(st, Transform3D(Basis(Vector3.UP, -s_x * 0.04), Vector3(s_x * (half_span + 0.01), base_y + 0.03, z0 + chord * 0.55)), Vector3(0.018, 0.12, chord * 0.88), Color.WHITE, Color.WHITE, Rect2(0.05, 0.05, 0.18, 0.18))


# ==============================================================================
# 3. Bespoke Smoked-Mirror Greenhouse / Bubble Canopy Glass per Car Archetype
# ==============================================================================

static func _build_bespoke_canopy_glass(st: SurfaceTool, cid: int) -> void:
	var cz_n := 14
	var cp_n := 11

	# Default aerodynamic dome parameters overridden per archetype
	var z_start := -0.88
	var z_end := 1.32
	var y_front := 0.71
	var y_back := 0.81
	var max_h := 0.43
	var max_w := 0.76
	var box_power := 1.0 # 1.0 = smooth dome, <0.65 = squared trapezoid coupe/hatchback roof!
	var peak_shift := 0.76

	match cid:
		0: # #86 HACHIROKU: Angular 80s Fastback Liftback Greenhouse
			z_start = -0.78; z_end = 1.56
			y_front = 0.71; y_back = 0.80
			max_h = 0.43; max_w = 0.69; box_power = 0.56; peak_shift = 0.64
		1: # #14 STRATOS DELTA HF: Tall Upright 2-Box Rally Hatchback Cabin extending to rear roof!
			z_start = -0.80; z_end = 1.66
			y_front = 0.76; y_back = 0.82
			max_h = 0.47; max_w = 0.73; box_power = 0.48; peak_shift = 0.56
		2: # #76 KAMATA SOLIS GT: Wrap-around Mid-Engine Teardrop Canopy
			z_start = -0.88; z_end = 1.32
			y_front = 0.71; y_back = 0.81
			max_h = 0.43; max_w = 0.76; box_power = 0.92; peak_shift = 0.76
		3: # #55 THUNDER V8 DAYTONA: Rear-Set Muscle Coupe Fastback Cabin behind Long Hood!
			z_start = -0.40; z_end = 1.46
			y_front = 0.77; y_back = 0.83
			max_h = 0.39; max_w = 0.76; box_power = 0.62; peak_shift = 0.68
		4: # #32 SKYLINE APEX GT-X: Distinct 3-Box Notchback Coupe Cabin (drops onto flat trunk @ +1.18!)
			z_start = -0.78; z_end = 1.18
			y_front = 0.76; y_back = 0.82
			max_h = 0.43; max_w = 0.74; box_power = 0.54; peak_shift = 0.68
		5: # #84 SYNTH RAGGIO V12: Forward-Cab Low-Slung Panoramic Exotic Wedge Windshield
			z_start = -1.06; z_end = 0.86
			y_front = 0.66; y_back = 0.77
			max_h = 0.41; max_w = 0.78; box_power = 0.84; peak_shift = 0.72
		6: # #40 ROSSO CORSA F88: Forward Race Cockpit + Stepped Lexan Mid-Engine Showcase Window
			z_start = -0.92; z_end = 1.44
			y_front = 0.68; y_back = 0.80
			max_h = 0.41; max_w = 0.75; box_power = 0.74; peak_shift = 0.66
		7: # #01 SOLSTICE 787XLM: Narrow Fighter-Jet Teardrop Le Mans Group-C Bubble Canopy!
			z_start = -0.92; z_end = 0.82
			y_front = 0.58; y_back = 0.68
			max_h = 0.45; max_w = 0.51; box_power = 1.05; peak_shift = 0.74

	var glass_grid: Array = []
	for iz in range(cz_n):
		var t := float(iz) / float(cz_n - 1)
		var z := lerpf(z_start, z_end, t)
		var arch_z := sin(pow(t, peak_shift) * PI)
		if cid == 1 and t > 0.45:
			# Hatchback keeps roof high until steep C-pillar drop at t > 0.82!
			arch_z = sin(smoothstep(1.0, 0.78, t) * PI * 0.5)
		var base_y := lerpf(y_front, y_back, t)
		var dome_h := max_h * pow(maxf(0.0, arch_z), 0.70)
		var dome_w := max_w * pow(maxf(0.06, sin(pow(t, 0.80) * PI * 0.94 + 0.08)), 0.40)

		var grow: Array[Vector3] = []
		for ip in range(cp_n):
			var ang := lerpf(-PI * 0.5, PI * 0.5, float(ip) / float(cp_n - 1))
			var s_a := sin(ang)
			var c_a := cos(ang)
			var gx := signf(s_a) * pow(absf(s_a), box_power) * dome_w
			var gy := base_y + pow(maxf(0.0, c_a), box_power) * dome_h
			grow.append(Vector3(gx, gy, z))
		glass_grid.append(grow)

	for iz in range(cz_n - 1):
		var r0: Array = glass_grid[iz]
		var r1: Array = glass_grid[iz + 1]
		for ip in range(cp_n - 1):
			var a: Vector3 = r0[ip]; var b: Vector3 = r0[ip + 1]
			var c: Vector3 = r1[ip + 1]; var d: Vector3 = r1[ip]
			PixelArt3D._add_quad(st, a, b, c, d, Vector2.ZERO, Vector2.RIGHT, Vector2.ONE, Vector2.DOWN, Vector3(a.x * 0.5, 1.0, (a.z - 0.1) * 0.4))


# ==============================================================================
# 4. Bespoke Headlamps, Grilles, Exhausts, Diffusers & HDR Taillight Signatures
# ==============================================================================

static func _build_bespoke_trim_and_lamps(st: SurfaceTool, cid: int, spec: Dictionary) -> void:
	var carbon := Color(0.08, 0.09, 0.13)
	var carbon_hi := Color(0.14, 0.16, 0.22)
	var chrome := Color(0.88, 0.92, 0.98)
	var silver_mesh := Color(0.68, 0.74, 0.84)
	var xenon := Color(2.25, 2.08, 1.72)
	var warm_halogen := Color(2.35, 1.95, 1.25)
	var rally_yellow := Color(2.40, 1.95, 0.22)
	var drl_cyan := Color(0.45, 1.65, 2.10)
	var hdr_ruby := Color(2.45, 0.14, 0.30)
	var hdr_core := Color(2.90, 0.55, 0.52)
	var hdr_amber := Color(2.15, 1.05, 0.14)

	var z_front := float(spec["nose_z"])
	var z_rear := float(spec["tail_z"])
	var wf_z := float(spec["wb_front_z"])
	var wr_z := float(spec["wb_rear_z"])
	var hw := float(spec["half_w"])

	# Watertight Underbody Pan, Cockpit Interior Tub/Bucket-Seat Silhouette (for smoked translucent glass!) & Wheel Liners
	var pan_len := (z_rear - z_front) * 0.46
	PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.23, (z_front + z_rear) * 0.5)), Vector3(hw * 0.68, 0.07, pan_len), carbon, carbon)
	var cab_w := 0.38 if cid == 7 else (hw * 0.66)
	var cab_z := 0.22 if cid == 3 else (-0.12 if cid == 7 else -0.04)
	PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.62, cab_z)), Vector3(cab_w, 0.08, 0.68), carbon, carbon)
	for seat_x: float in ([0.0] if cid == 7 else [-0.24, 0.24]):
		PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, -0.22), Vector3(seat_x, 0.80, cab_z + 0.18)), Vector3(0.13, 0.16, 0.05), carbon_hi, carbon)
	PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, 0.35), Vector3(0.0, 0.72, cab_z - 0.38)), Vector3(cab_w * 0.92, 0.07, 0.14), carbon_hi, carbon)
	var f_liner_y := 0.24 if (cid >= 5) else 0.30
	var f_liner_hy := 0.08 if (cid >= 5) else 0.10
	PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, f_liner_y, wf_z)), Vector3(hw * 0.65, f_liner_hy, 0.36), carbon, carbon)
	PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.38, wr_z)), Vector3(hw * 0.65, 0.18, 0.39), carbon, carbon)

	# Front Chin Lip & Lower Radiator Grille
	PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.155, z_front + 0.10)), Vector3(hw * 0.92, 0.022, 0.15), carbon_hi, carbon)
	PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.265, z_front + 0.03)), Vector3(hw * 0.72, 0.082, 0.045), carbon, carbon)

	# Bespoke Exhaust Pipes from `CarCatalog` (matches WorldView3D afterburner flame emitters 1:1!)
	var pipes: Array = spec["exhaust_pipes"]
	for pv in pipes:
		var p: Vector3 = pv
		var ex_y := 0.32 + p.y
		var ex_r := 0.058 if (cid == 4 and p.x > 0.5) else 0.048
		PixelArt3D._add_smooth_frustum(st, Vector3(p.x, ex_y, z_rear - 0.10), Vector3(p.x, ex_y, p.z), ex_r * 0.94, ex_r, 12, chrome)

	# Recessed Dark Rear Fascia Backdrop & Venturi Diffuser Fins
	PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.52, z_rear - 0.03)), Vector3(hw * 0.86, 0.21, 0.04), carbon, carbon)
	for fin_x: float in [-hw * 0.66, -hw * 0.33, 0.0, hw * 0.33, hw * 0.66]:
		PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(fin_x, 0.26, z_rear - 0.02)), Vector3(0.015, 0.08, 0.11), carbon_hi, carbon)

	match cid:
		0: # #86 HACHIROKU: Pop-Up Sealed-Beam Halogen Lenses, Panda Rub-Strips & Sprinter Grid Taillights!
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.49, 0.545, -1.995)), Vector3(0.115, 0.056, 0.018), warm_halogen, warm_halogen)
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.54, 0.32, z_front + 0.015)), Vector3(0.14, 0.032, 0.025), hdr_amber, hdr_amber)
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * (hw + 0.01), 0.34, 0.0)), Vector3(0.022, 0.035, 1.55), carbon_hi, carbon)
				# Rectangular 80s Sprinter Red + Amber Horizontal Taillights
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.52, 0.58, z_rear + 0.012)), Vector3(0.22, 0.055, 0.016), hdr_ruby, hdr_ruby)
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.52, 0.65, z_rear + 0.012)), Vector3(0.22, 0.024, 0.016), hdr_amber, hdr_amber)
			PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.60, z_rear + 0.008)), Vector3(0.26, 0.065, 0.014), carbon_hi, carbon)

		1: # #14 STRATOS DELTA HF: Quad Round Rally Headlights + Yellow Fogs + Rally Mudflaps + Vertical Hatch Lamps!
			PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.52, z_front + 0.02)), Vector3(0.74, 0.11, 0.04), carbon, carbon)
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_smooth_frustum(st, Vector3(sx * 0.60, 0.53, z_front + 0.03), Vector3(sx * 0.60, 0.53, z_front - 0.02), 0.088, 0.084, 14, warm_halogen, Rect2(0, 0, 1, 1), true)
				PixelArt3D._add_smooth_frustum(st, Vector3(sx * 0.39, 0.53, z_front + 0.03), Vector3(sx * 0.39, 0.53, z_front - 0.02), 0.074, 0.070, 14, xenon, Rect2(0, 0, 1, 1), true)
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.52, 0.30, z_front + 0.01)), Vector3(0.11, 0.055, 0.02), rally_yellow, rally_yellow)
				# Red Group-B Rally Mudflaps behind all 4 arches
				for mz: float in [wf_z + 0.39, wr_z + 0.41]:
					PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.84, 0.21, mz)), Vector3(0.13, 0.095, 0.012), Color(0.88, 0.12, 0.16), Color(0.72, 0.08, 0.12))
				# Vertical Rally Corner Block Taillights
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.72, 0.66, z_rear + 0.012)), Vector3(0.088, 0.14, 0.018), hdr_ruby, hdr_ruby)
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.72, 0.82, z_rear + 0.012)), Vector3(0.088, 0.045, 0.018), hdr_amber, hdr_amber)

		2: # #76 KAMATA SOLIS GT: Xenon Projectors, Fastback Louvers, Side Strakes & Quad-Ring Ruby Taillights!
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, 0.32), Vector3(sx * 0.56, 0.43, z_front + 0.16)), Vector3(0.18, 0.045, 0.10), xenon, xenon)
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.56, 0.36, z_front + 0.05)), Vector3(0.19, 0.016, 0.03), drl_cyan, drl_cyan)
				for strake_y: float in [0.42, 0.50, 0.58]:
					PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.91, strake_y, 0.12)), Vector3(0.035, 0.010, 0.58), carbon_hi, carbon)
			for louv_i in range(5):
				var lz := 0.52 + float(louv_i) * 0.16
				var ly := lerpf(1.06, 0.86, float(louv_i) / 4.0)
				PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, 0.25), Vector3(0.0, ly, lz)), Vector3(0.36 - float(louv_i) * 0.02, 0.012, 0.045), carbon_hi, carbon)
			PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.65, z_rear + 0.012)), Vector3(0.76, 0.016, 0.015), hdr_ruby, hdr_ruby)
			for ring_x: float in [-0.60, -0.42, 0.42, 0.60]:
				PixelArt3D._add_smooth_frustum(st, Vector3(ring_x, 0.64, z_rear - 0.01), Vector3(ring_x, 0.64, z_rear + 0.025), 0.064, 0.058, 14, hdr_ruby, Rect2(0, 0, 1, 1), true)
				PixelArt3D._add_smooth_frustum(st, Vector3(ring_x, 0.64, z_rear), Vector3(ring_x, 0.64, z_rear + 0.030), 0.030, 0.028, 10, hdr_core, Rect2(0, 0, 1, 1), true)

		3: # #55 THUNDER V8 DAYTONA: Chrome 3-Barrel Blower Scoop, Side-Exit Boom Tubes & 6 Vertical Tri-Bar Muscle Lamps!
			# Exposed Chrome Supercharger Butterfly Scoop rising out of the hood cowl!
			PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.90, -1.26)), Vector3(0.22, 0.058, 0.26), chrome, silver_mesh)
			for brl_x: float in [-0.12, 0.0, 0.12]:
				PixelArt3D._add_smooth_frustum(st, Vector3(brl_x, 0.91, -1.50), Vector3(brl_x, 0.91, -1.54), 0.044, 0.048, 10, hdr_ruby, Rect2(0, 0, 1, 1), true)
			for sx: float in [-1.0, 1.0]:
				# Quad Recessed Trans-Am Rectangular Headlights
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.64, 0.45, z_front + 0.02)), Vector3(0.11, 0.048, 0.025), warm_halogen, warm_halogen)
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.40, 0.45, z_front + 0.02)), Vector3(0.10, 0.048, 0.025), warm_halogen, warm_halogen)
				# Chrome Side-Exit Trans-Am Rocker Boom-Tube Exhausts!
				PixelArt3D._add_smooth_frustum(st, Vector3(sx * 0.97, 0.18, -0.45), Vector3(sx * 0.98, 0.18, 0.72), 0.044, 0.048, 10, chrome)
				# 3 Vertical Sequential Tri-Bar Muscle Taillights per side!
				for bar_i in range(3):
					var bx := sx * (0.38 + float(bar_i) * 0.15)
					PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(bx, 0.63, z_rear + 0.014)), Vector3(0.044, 0.115, 0.018), hdr_ruby, hdr_core)

		4: # #32 SKYLINE APEX GT-X: Exposed Silver Intercooler Mouth, Angry JDM Xenons & Iconic 4-Round Stove-Burner Lamps!
			PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.26, z_front + 0.012)), Vector3(0.46, 0.075, 0.03), silver_mesh, chrome)
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_box(st, Transform3D(Basis(Vector3.FORWARD, -sx * 0.08), Vector3(sx * 0.56, 0.50, z_front + 0.04)), Vector3(0.20, 0.048, 0.05), xenon, xenon)
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.79, 0.50, z_front + 0.06)), Vector3(0.045, 0.048, 0.06), hdr_amber, hdr_amber)
				# Iconic Asymmetric-Size GT-R Dual Round Stove-Burner Taillights!
				PixelArt3D._add_smooth_frustum(st, Vector3(sx * 0.64, 0.66, z_rear - 0.01), Vector3(sx * 0.64, 0.66, z_rear + 0.026), 0.078, 0.072, 16, hdr_ruby, Rect2(0, 0, 1, 1), true)
				PixelArt3D._add_smooth_frustum(st, Vector3(sx * 0.64, 0.66, z_rear + 0.005), Vector3(sx * 0.64, 0.66, z_rear + 0.030), 0.036, 0.032, 10, hdr_core, Rect2(0, 0, 1, 1), true)
				PixelArt3D._add_smooth_frustum(st, Vector3(sx * 0.43, 0.65, z_rear - 0.01), Vector3(sx * 0.43, 0.65, z_rear + 0.024), 0.058, 0.054, 14, hdr_ruby, Rect2(0, 0, 1, 1), true)
				PixelArt3D._add_smooth_frustum(st, Vector3(sx * 0.43, 0.65, z_rear + 0.005), Vector3(sx * 0.43, 0.65, z_rear + 0.028), 0.024, 0.022, 10, hdr_amber, Rect2(0, 0, 1, 1), true)

		5: # #84 SYNTH RAGGIO V12: 5-Blade Deep Testarossa Side Strakes, Flat-12 Velocity Stacks & Louvered Miami Lightbar!
			for st_i in range(6):
				var vz := 0.82 + float(st_i) * 0.14
				for vx: float in [-0.18, 0.18]:
					PixelArt3D._add_smooth_frustum(st, Vector3(vx, 0.80, vz), Vector3(vx, 0.90, vz), 0.032, 0.042, 8, chrome, Rect2(0, 0, 1, 1), true)
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, 0.34), Vector3(sx * 0.58, 0.38, z_front + 0.14)), Vector3(0.21, 0.036, 0.09), xenon, drl_cyan)
				for strake_y: float in [0.36, 0.43, 0.50, 0.57, 0.64]:
					PixelArt3D._add_box(st, Transform3D(Basis(Vector3.UP, sx * 0.06), Vector3(sx * 0.98, strake_y, 0.24)), Vector3(0.055, 0.011, 0.72), carbon_hi, carbon)
			# Full-Width 80s Louvered Neon-Crimson Miami Slatted Taillight Visor!
			for slat_y: float in [0.56, 0.60, 0.64, 0.68]:
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, slat_y, z_rear + 0.015)), Vector3(0.88, 0.012, 0.018), hdr_ruby, hdr_core)

		6: # #40 ROSSO CORSA F88: Flush Endurance Headlamps, Hood NACA Ducts, Red V8 Intake & Twin Round Corsa Lamps!
			# Visible Red V8 Twin-Turbo Intake Manifolds under the stepped Lexan window!
			for sx_m: float in [-0.16, 0.16]:
				PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, 0.12), Vector3(sx_m, 0.84, 0.96)), Vector3(0.09, 0.055, 0.34), Color(0.92, 0.12, 0.16), chrome)
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, 0.38), Vector3(sx * 0.60, 0.36, z_front + 0.18)), Vector3(0.19, 0.035, 0.14), xenon, warm_halogen)
				# Iconic Black NACA Ducts on Front Hood & Rear Engine Quarter Haunches (clear of #40 door roundel)!
				PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, 0.28), Vector3(sx * 0.34, 0.50, -1.42)), Vector3(0.075, 0.012, 0.16), carbon, carbon)
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.97, 0.59, 0.92)), Vector3(0.018, 0.062, 0.20), carbon, carbon)
				# Classic Twin Round Italian Red + Amber Corsa Taillights
				PixelArt3D._add_smooth_frustum(st, Vector3(sx * 0.72, 0.62, z_rear - 0.01), Vector3(sx * 0.72, 0.62, z_rear + 0.025), 0.068, 0.064, 14, hdr_amber, Rect2(0, 0, 1, 1), true)
				PixelArt3D._add_smooth_frustum(st, Vector3(sx * 0.53, 0.62, z_rear - 0.01), Vector3(sx * 0.53, 0.62, z_rear + 0.025), 0.068, 0.064, 14, hdr_ruby, Rect2(0, 0, 1, 1), true)

		7: # #01 SOLSTICE 787XLM: Pontoon Endurance Twin Projectors + Yellow Le Mans Lamps & Cyber-Blade FIA Taillights!
			for sx: float in [-1.0, 1.0]:
				# Twin Projector Pods mounted inside the raised Le Mans front fender pontoons!
				PixelArt3D._add_box(st, Transform3D(Basis(Vector3.RIGHT, 0.30), Vector3(sx * 0.68, 0.44, z_front + 0.20)), Vector3(0.18, 0.052, 0.16), carbon, carbon)
				PixelArt3D._add_smooth_frustum(st, Vector3(sx * 0.74, 0.45, z_front + 0.10), Vector3(sx * 0.74, 0.45, z_front + 0.04), 0.055, 0.052, 12, xenon, Rect2(0, 0, 1, 1), true)
				PixelArt3D._add_smooth_frustum(st, Vector3(sx * 0.60, 0.44, z_front + 0.10), Vector3(sx * 0.60, 0.44, z_front + 0.04), 0.050, 0.048, 12, rally_yellow, Rect2(0, 0, 1, 1), true)
				# Sleek Group-C Cyber-Blade LED Taillight Bars
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.62, 0.58, z_rear + 0.014)), Vector3(0.24, 0.028, 0.018), hdr_ruby, hdr_core)
			# Central FIA Le Mans Rain-Light Strobe Block
			PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.36, z_rear + 0.016)), Vector3(0.065, 0.052, 0.018), hdr_core, hdr_ruby)


# ==============================================================================
# 5. Per-Car Tailored Brake-Lamp Glow Mesh (Matches Each Car's Exact Taillights!)
# ==============================================================================

static func build_car_brake_lamp_mesh(car_id: int) -> ArrayMesh:
	var cid := posmod(car_id, CarCatalog.CAR_COUNT)
	var spec := CarCatalog.get_car(cid)
	var z_rear := float(spec["tail_z"])
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var hdr_brake := Color(2.45, 0.06, 0.16)
	var hdr_hot := Color(2.95, 0.32, 0.26)

	match cid:
		0: # Hachiroku horizontal bars
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.52, 0.58, z_rear + 0.024)), Vector3(0.23, 0.062, 0.012), hdr_hot, hdr_brake)
		1: # Stratos Delta vertical corner blocks + high hatch brake bar
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.72, 0.66, z_rear + 0.024)), Vector3(0.095, 0.145, 0.012), hdr_hot, hdr_brake)
			PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 1.18, 1.69)), Vector3(0.24, 0.020, 0.012), hdr_hot, hdr_hot)
		3: # Thunder V8 6 vertical tri-bars
			for sx: float in [-1.0, 1.0]:
				for bar_i in range(3):
					PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * (0.38 + float(bar_i) * 0.15), 0.63, z_rear + 0.026)), Vector3(0.050, 0.12, 0.012), hdr_hot, hdr_brake)
		4: # Skyline 4 stove-burner rings
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_smooth_frustum(st, Vector3(sx * 0.64, 0.66, z_rear + 0.020), Vector3(sx * 0.64, 0.66, z_rear + 0.036), 0.084, 0.078, 14, hdr_hot, Rect2(0, 0, 1, 1), true)
				PixelArt3D._add_smooth_frustum(st, Vector3(sx * 0.43, 0.65, z_rear + 0.020), Vector3(sx * 0.43, 0.65, z_rear + 0.034), 0.064, 0.058, 12, hdr_brake, Rect2(0, 0, 1, 1), true)
		5: # Synth Raggio full-width louvered Miami slats
			PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.62, z_rear + 0.026)), Vector3(0.89, 0.082, 0.012), hdr_hot, hdr_brake)
		6: # Rosso Corsa F88 twin outer round lamps
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_smooth_frustum(st, Vector3(sx * 0.53, 0.62, z_rear + 0.020), Vector3(sx * 0.53, 0.62, z_rear + 0.036), 0.074, 0.068, 14, hdr_hot, Rect2(0, 0, 1, 1), true)
		7: # Solstice 787XLM cyber-blades + FIA center rain strobe
			for sx: float in [-1.0, 1.0]:
				PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(sx * 0.62, 0.58, z_rear + 0.026)), Vector3(0.25, 0.034, 0.012), hdr_hot, hdr_brake)
			PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.36, z_rear + 0.028)), Vector3(0.072, 0.058, 0.012), hdr_hot, hdr_hot)
		_: # Kamata Solis quad-ring
			for ring_x: float in [-0.60, -0.42, 0.42, 0.60]:
				PixelArt3D._add_smooth_frustum(st, Vector3(ring_x, 0.64, z_rear + 0.020), Vector3(ring_x, 0.64, z_rear + 0.036), 0.072, 0.066, 14, hdr_brake, Rect2(0, 0, 1, 1), true)
			PixelArt3D._add_box(st, Transform3D(Basis.IDENTITY, Vector3(0.0, 0.65, z_rear + 0.024)), Vector3(0.24, 0.022, 0.012), hdr_hot, hdr_hot)

	var am := st.commit()
	am.surface_set_material(0, _get_brake_material())
	return am


# ==============================================================================
# 6. Dedicated 3D Luxury Car Dealership Showroom & Champagne-Gold Pedestal Stage
# ==============================================================================

static func build_dealership_showroom(art: PixelArt3D) -> Dictionary:
	var root := Node3D.new()
	root.name = "DealershipShowroom"
	root.visible = false

	var st_floor := SurfaceTool.new()
	st_floor.begin(Mesh.PRIMITIVE_TRIANGLES)
	var st_glow := SurfaceTool.new()
	st_glow.begin(Mesh.PRIMITIVE_TRIANGLES)

	var marble_dark := Color(0.038, 0.044, 0.088)
	var marble_wall := Color(0.028, 0.034, 0.072)
	var brass_col := Color(0.42, 0.34, 0.20)
	var hdr_gold := Color(2.65, 1.88, 0.48)
	var hdr_warm := Color(2.35, 2.20, 1.85)
	var hdr_magenta := Color(2.40, 0.30, 1.35)

	# Polished Luxury Auto-Plaza Floor & Panoramic Showroom Colonnade Backdrop!
	PixelArt3D._add_box(st_floor, Transform3D(Basis.IDENTITY, Vector3(1.2, -0.14, -1.0)), Vector3(19.0, 0.12, 17.0), marble_dark, marble_dark)
	PixelArt3D._add_box(st_floor, Transform3D(Basis.IDENTITY, Vector3(1.2, 4.8, -10.2)), Vector3(19.0, 5.2, 0.4), marble_wall, marble_wall)

	# 7 Illuminated Architectural Showroom Fins & Warm Gold Horizon Ribbons behind Pedestal
	for col_i in range(-3, 4):
		var cx := float(col_i) * 2.4 + 0.5
		var cz := -9.6 + absf(float(col_i)) * 0.45
		var fin_b := Basis(Vector3.UP, -float(col_i) * 0.08)
		PixelArt3D._add_box(st_floor, Transform3D(fin_b, Vector3(cx, 2.6, cz)), Vector3(0.24, 2.7, 0.38), brass_col, marble_wall)
		var g_col := hdr_gold if (absi(col_i) % 2 == 0) else hdr_magenta
		PixelArt3D._add_box(st_glow, Transform3D(fin_b, Vector3(cx, 2.6, cz + 0.39)), Vector3(0.06, 2.55, 0.04), g_col, g_col)

	# Floating Circular Luxury Halo Chandelier Ring directly above the Dealership Car!
	var halo_segs := 32
	for hi in range(halo_segs):
		var a0 := (float(hi) / float(halo_segs)) * TAU
		var a1 := (float(hi + 1) / float(halo_segs)) * TAU
		var hp0 := Vector3(cos(a0) * 2.95, 3.85, sin(a0) * 2.95)
		var hp1 := Vector3(cos(a1) * 2.95, 3.85, sin(a1) * 2.95)
		PixelArt3D._add_smooth_frustum(st_floor, hp0 + Vector3(0, 0.08, 0), hp1 + Vector3(0, 0.08, 0), 0.11, 0.11, 8, brass_col)
		PixelArt3D._add_smooth_frustum(st_glow, hp0, hp1, 0.065, 0.065, 6, hdr_warm)

	# Warm Horizon Showroom Baseband Light Strip
	PixelArt3D._add_box(st_glow, Transform3D(Basis.IDENTITY, Vector3(0.8, 0.18, -9.75)), Vector3(12.5, 0.05, 0.05), hdr_gold, hdr_gold)

	var stage_am := st_floor.commit()
	stage_am.surface_set_material(0, art.mat_bridge)
	st_glow.commit(stage_am)
	stage_am.surface_set_material(1, art.mat_car_trim_glow)

	var stage_mi := MeshInstance3D.new()
	stage_mi.mesh = stage_am
	stage_mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	root.add_child(stage_mi)

	# 2. Rotating 2-Tier Champagne-Gold & Obsidian Luxury Dealership Pedestal!
	var turntable_pivot := Node3D.new()
	root.add_child(turntable_pivot)

	var st_tt := SurfaceTool.new()
	st_tt.begin(Mesh.PRIMITIVE_TRIANGLES)
	var st_tt_glow := SurfaceTool.new()
	st_tt_glow.begin(Mesh.PRIMITIVE_TRIANGLES)

	PixelArt3D._add_smooth_frustum(st_tt, Vector3(0, -0.04, 0), Vector3(0, 0.055, 0), 3.45, 3.25, 36, Color(0.30, 0.24, 0.14), Rect2(0, 0, 1, 1), true)
	PixelArt3D._add_smooth_frustum(st_tt, Vector3(0, 0.055, 0), Vector3(0, 0.085, 0), 2.95, 2.90, 36, Color(0.07, 0.08, 0.13), Rect2(0, 0, 1, 1), true)

	# 16 Champagne-Gold Radial Showroom Sunburst Ticks + Dual Gold/Warm-White Perimeter Rings!
	for sp_i in range(16):
		var ang := (float(sp_i) / 16.0) * TAU
		var tb := Basis(Vector3.UP, ang)
		var sc := hdr_gold if (sp_i % 2 == 0) else hdr_warm
		PixelArt3D._add_box(st_tt_glow, Transform3D(tb, tb * Vector3(0.0, 0.088, 2.62)), Vector3(0.028, 0.006, 0.24), sc, sc)

	var ring_segs := 36
	for ri in range(ring_segs):
		var a0 := (float(ri) / float(ring_segs)) * TAU
		var a1 := (float(ri + 1) / float(ring_segs)) * TAU
		var p0 := Vector3(cos(a0) * 3.30, 0.050, sin(a0) * 3.30)
		var p1 := Vector3(cos(a1) * 3.30, 0.050, sin(a1) * 3.30)
		PixelArt3D._add_smooth_frustum(st_tt_glow, p0, p1, 0.034, 0.034, 6, hdr_gold)

	var tt_am := st_tt.commit()
	tt_am.surface_set_material(0, art.mat_bridge)
	st_tt_glow.commit(tt_am)
	tt_am.surface_set_material(1, art.mat_car_trim_glow)

	var tt_mi := MeshInstance3D.new()
	tt_mi.mesh = tt_am
	tt_mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	turntable_pivot.add_child(tt_mi)

	var spot_key := OmniLight3D.new()
	spot_key.light_color = Color(1.0, 0.95, 0.86)
	spot_key.light_energy = 2.30
	spot_key.omni_range = 15.0
	spot_key.position = Vector3(-2.2, 4.0, 3.4)
	root.add_child(spot_key)

	var spot_rim := OmniLight3D.new()
	spot_rim.light_color = Color(1.0, 0.72, 0.36)
	spot_rim.light_energy = 1.75
	spot_rim.omni_range = 14.0
	spot_rim.position = Vector3(3.4, 3.0, -3.2)
	root.add_child(spot_rim)

	return {
		"root": root,
		"turntable": turntable_pivot,
	}
