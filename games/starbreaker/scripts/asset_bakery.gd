class_name AssetBakery
extends RefCounted

## Multi-Threaded Procedural 2.5D Normal-Mapped & Specular-Mapped Asset Bakery
## Optimized for MediaTek Dimensity 8300 (8-core WorkerThreadPool) + ARM Mali-G615 MC6.
##
## Synthesizes crisp 3D heightfield-derived `CanvasTexture` triples
## (`diffuse_texture` + `normal_texture` + `specular_texture`) for:
## - 3 Upgradable Striker Ships (`player_0..2`) & Wingman Drone (`drone`)
## - 9 Distinct Enemy Hulls & Crystalline Asteroids (`enemy_0..8`)
## - 6 Colossal Sector Titan Cores (`boss_0..5`) & 6 Destructible Wing/Turret Modules (`wing_0..5`)

var textures: Dictionary = {}
var radial_light_tex: Texture2D

var _specs: Array[Dictionary] = []
var _raw_results: Array = []


func bake_all() -> void:
	_build_spec_list()
	_raw_results.resize(_specs.size())

	# Dispatch procedural SDF heightfield + normal/specular synthesis across all 8 CPU cores!
	var group_id := WorkerThreadPool.add_group_task(_bake_worker_item, _specs.size(), -1, true, "StarbreakerAssetBake")
	WorkerThreadPool.wait_for_group_task_completion(group_id)

	textures.clear()
	for i in range(_specs.size()):
		var key := str(_specs[i]["key"])
		var triple: Array = _raw_results[i]
		var diff_img: Image = triple[0]
		var norm_img: Image = triple[1]
		var spec_img: Image = triple[2]
		var shininess: float = float(_specs[i].get("shininess", 0.65))

		var ct := CanvasTexture.new()
		ct.diffuse_texture = ImageTexture.create_from_image(diff_img)
		ct.normal_texture = ImageTexture.create_from_image(norm_img)
		ct.specular_texture = ImageTexture.create_from_image(spec_img)
		ct.specular_color = Color(1.0, 1.0, 1.0, 0.95)
		ct.specular_shininess = shininess
		textures[key] = ct

	_raw_results.clear()
	radial_light_tex = _create_radial_light_texture(128)


func get_tex(key: String) -> CanvasTexture:
	return textures.get(key, null)


func _build_spec_list() -> void:
	_specs = [
		# Player Striker Ships (HD 140x148 baked resolution -> display_scale tuned cleanly, zero pixelation!)
		{"key": "player_0", "kind": "player", "variant": 0, "w": 138, "h": 144, "sym": true, "shininess": 0.74},
		{"key": "player_1", "kind": "player", "variant": 1, "w": 132, "h": 144, "sym": true, "shininess": 0.84},
		{"key": "player_2", "kind": "player", "variant": 2, "w": 148, "h": 146, "sym": true, "shininess": 0.66},
		{"key": "drone", "kind": "drone", "variant": 0, "w": 64, "h": 68, "sym": true, "shininess": 0.80},

		# Enemy Squadron & Asteroid Archetypes (enemies face DOWN: nose at +Y)
		{"key": "enemy_0", "kind": "enemy", "variant": 0, "w": 84, "h": 88, "sym": true, "shininess": 0.64}, # Scout Viper
		{"key": "enemy_1", "kind": "enemy", "variant": 1, "w": 80, "h": 92, "sym": true, "shininess": 0.80}, # Stealth Dart
		{"key": "enemy_2", "kind": "enemy", "variant": 2, "w": 108, "h": 94, "sym": true, "shininess": 0.60}, # Twin-Rotor Gunship
		{"key": "enemy_3", "kind": "enemy", "variant": 3, "w": 128, "h": 134, "sym": true, "shininess": 0.62}, # Heavy Frigate
		{"key": "enemy_4", "kind": "enemy", "variant": 4, "w": 112, "h": 108, "sym": true, "shininess": 0.78}, # Aegis Shield Cruiser
		{"key": "enemy_5", "kind": "enemy", "variant": 5, "w": 110, "h": 104, "sym": true, "shininess": 0.54}, # Siege Rail Barge
		{"key": "enemy_6", "kind": "enemy", "variant": 6, "w": 102, "h": 102, "sym": true, "shininess": 0.90}, # Cryo-Seraph Node
		{"key": "enemy_7", "kind": "asteroid", "variant": 0, "w": 112, "h": 112, "sym": false, "shininess": 0.72}, # Large Crystal Asteroid
		{"key": "enemy_8", "kind": "asteroid", "variant": 1, "w": 74, "h": 74, "sym": false, "shininess": 0.72}, # Medium Crystal Asteroid
		{"key": "enemy_12", "kind": "enemy", "variant": 12, "w": 92, "h": 108, "sym": true, "shininess": 0.82}, # Phantom Sniper Corvette
		{"key": "enemy_13", "kind": "enemy", "variant": 13, "w": 118, "h": 106, "sym": true, "shininess": 0.76}, # Aegis Bulwark Vanguard
		{"key": "enemy_14", "kind": "enemy", "variant": 14, "w": 98, "h": 98, "sym": true, "shininess": 0.86}, # Quantum Blink Stalker
		{"key": "enemy_15", "kind": "enemy", "variant": 15, "w": 136, "h": 118, "sym": true, "shininess": 0.66}, # Swarm Carrier Mother
		{"key": "enemy_16", "kind": "enemy", "variant": 16, "w": 104, "h": 112, "sym": true, "shininess": 0.84}, # Pyro-Lance Beamer
		{"key": "enemy_17", "kind": "enemy", "variant": 17, "w": 106, "h": 106, "sym": true, "shininess": 0.78}, # Bio-Splitter Mitosis Wyrm
		{"key": "enemy_18", "kind": "enemy", "variant": 18, "w": 64, "h": 68, "sym": true, "shininess": 0.75}, # Micro-Swarmer Interceptor
		{"key": "enemy_19", "kind": "enemy", "variant": 19, "w": 96, "h": 92, "sym": true, "shininess": 0.96}, # Golden Aether Courier

		# 10 Colossal Sector Titans & 10 Destructible Sub-Modules (Wings / Pincers / Tentacles / Prisms / Sponsons)
		{"key": "boss_0", "kind": "boss", "variant": 0, "w": 232, "h": 180, "sym": true, "shininess": 0.70},
		{"key": "boss_1", "kind": "boss", "variant": 1, "w": 228, "h": 190, "sym": true, "shininess": 0.78},
		{"key": "boss_2", "kind": "boss", "variant": 2, "w": 224, "h": 198, "sym": true, "shininess": 0.84},
		{"key": "boss_3", "kind": "boss", "variant": 3, "w": 224, "h": 196, "sym": true, "shininess": 0.88},
		{"key": "boss_4", "kind": "boss", "variant": 4, "w": 244, "h": 194, "sym": true, "shininess": 0.68},
		{"key": "boss_5", "kind": "boss", "variant": 5, "w": 240, "h": 190, "sym": true, "shininess": 0.60},
		{"key": "boss_6", "kind": "boss", "variant": 6, "w": 232, "h": 196, "sym": true, "shininess": 0.76},
		{"key": "boss_7", "kind": "boss", "variant": 7, "w": 232, "h": 200, "sym": true, "shininess": 0.90},
		{"key": "boss_8", "kind": "boss", "variant": 8, "w": 236, "h": 200, "sym": true, "shininess": 0.88},
		{"key": "boss_9", "kind": "boss", "variant": 9, "w": 252, "h": 208, "sym": true, "shininess": 0.86},

		{"key": "wing_0", "kind": "wing", "variant": 0, "w": 116, "h": 112, "sym": true, "shininess": 0.70},
		{"key": "wing_1", "kind": "wing", "variant": 1, "w": 112, "h": 128, "sym": true, "shininess": 0.80},
		{"key": "wing_2", "kind": "wing", "variant": 2, "w": 106, "h": 126, "sym": true, "shininess": 0.84},
		{"key": "wing_3", "kind": "wing", "variant": 3, "w": 102, "h": 102, "sym": true, "shininess": 0.90},
		{"key": "wing_4", "kind": "wing", "variant": 4, "w": 116, "h": 128, "sym": true, "shininess": 0.68},
		{"key": "wing_5", "kind": "wing", "variant": 5, "w": 116, "h": 116, "sym": true, "shininess": 0.60},
		{"key": "wing_6", "kind": "wing", "variant": 6, "w": 108, "h": 114, "sym": true, "shininess": 0.76},
		{"key": "wing_7", "kind": "wing", "variant": 7, "w": 114, "h": 126, "sym": true, "shininess": 0.90},
		{"key": "wing_8", "kind": "wing", "variant": 8, "w": 108, "h": 108, "sym": true, "shininess": 0.88},
		{"key": "wing_9", "kind": "wing", "variant": 9, "w": 120, "h": 124, "sym": true, "shininess": 0.86},

		# Physical 3D Stage Structures, Mounted Rotary Turrets, Laser Windmill Hubs & Convoy Vault Pods
		{"key": "prop_gantry", "kind": "prop", "variant": 0, "w": 256, "h": 76, "sym": true, "shininess": 0.64},
		{"key": "prop_turret", "kind": "prop", "variant": 1, "w": 76, "h": 84, "sym": true, "shininess": 0.78},
		{"key": "prop_rotor", "kind": "prop", "variant": 2, "w": 102, "h": 102, "sym": true, "shininess": 0.84},
		{"key": "prop_crate", "kind": "prop", "variant": 3, "w": 74, "h": 74, "sym": true, "shininess": 0.90},
	]


func _bake_worker_item(idx: int) -> void:
	var spec: Dictionary = _specs[idx]
	var w := int(spec["w"])
	var h := int(spec["h"])
	var sym := bool(spec["sym"])
	var kind := str(spec["kind"])
	var variant := int(spec["variant"])

	var diff_img := Image.create(w, h, false, Image.FORMAT_RGBA8)
	var norm_img := Image.create(w, h, false, Image.FORMAT_RGBA8)
	var spec_img := Image.create(w, h, false, Image.FORMAT_RGBA8)

	var hmap := PackedFloat32Array()
	hmap.resize(w * h)
	hmap.fill(0.0)

	var max_x := ((w + 1) >> 1) if sym else w
	var inv_hw := 2.0 / float(w)
	var inv_hh := 2.0 / float(h)

	for py in range(h):
		var ny := (float(py) + 0.5) * inv_hh - 1.0
		for px in range(max_x):
			var nx := (float(px) + 0.5) * inv_hw - 1.0
			var sample := _evaluate_hull(kind, variant, nx, ny)
			var alpha: float = sample[0]
			if alpha <= 0.002:
				continue
			var height_val: float = sample[1]
			var col: Color = sample[2]
			var sp_val: float = sample[3]

			col.a = alpha
			var sp_col := Color(sp_val, sp_val, sp_val, alpha)

			diff_img.set_pixel(px, py, col)
			spec_img.set_pixel(px, py, sp_col)
			hmap[py * w + px] = height_val * alpha

			if sym:
				var mx := w - 1 - px
				if mx != px:
					diff_img.set_pixel(mx, py, col)
					spec_img.set_pixel(mx, py, sp_col)
					hmap[py * w + mx] = height_val * alpha

	# Compute analytical finite-difference 3D surface normals from heightfield
	var bump_strength := 5.2
	for py in range(h):
		var y0 := maxi(py - 1, 0)
		var y1 := mini(py + 1, h - 1)
		for px in range(w):
			var a := diff_img.get_pixel(px, py).a
			if a <= 0.002:
				norm_img.set_pixel(px, py, Color(0.5, 0.5, 1.0, 0.0))
				continue
			var x0 := maxi(px - 1, 0)
			var x1 := mini(px + 1, w - 1)
			var hl := hmap[py * w + x0]
			var hr := hmap[py * w + x1]
			var hu := hmap[y0 * w + px]
			var hd := hmap[y1 * w + px]
			var nvec := Vector3((hl - hr) * bump_strength, (hu - hd) * bump_strength, 1.0).normalized()
			norm_img.set_pixel(px, py, Color(nvec.x * 0.5 + 0.5, nvec.y * 0.5 + 0.5, nvec.z * 0.5 + 0.5, a))

	_raw_results[idx] = [diff_img, norm_img, spec_img]


# --- SDF Primitives (all in normalized [-1, 1] x [-1, 1] hull space) ---

static func _sd_segment(p: Vector2, a: Vector2, b: Vector2) -> float:
	var pa := p - a
	var ba := b - a
	var h := clampf(pa.dot(ba) / maxf(ba.length_squared(), 0.00001), 0.0, 1.0)
	return (pa - ba * h).length()


static func _sd_box(p: Vector2, b: Vector2) -> float:
	var d := p.abs() - b
	return Vector2(maxf(d.x, 0.0), maxf(d.y, 0.0)).length() + minf(maxf(d.x, d.y), 0.0)


static func _bevel_height(sd: float, max_depth: float) -> float:
	if sd >= 0.0:
		return 0.0
	return sqrt(clampf(-sd / maxf(max_depth, 0.001), 0.0, 1.0))


static func _panel_seams(ax: float, y: float, freq_x: float, freq_y: float) -> float:
	var gx := absf(fposmod(ax * freq_x, 1.0) - 0.5)
	var gy := absf(fposmod((y + 1.0) * freq_y, 1.0) - 0.5)
	var sx := smoothstep(0.045, 0.01, gx)
	var sy := smoothstep(0.045, 0.01, gy)
	return maxf(sx, sy)


# Evaluates [alpha, height, diffuse_color, specular_intensity]
func _evaluate_hull(kind: String, variant: int, nx: float, ny: float) -> Array:
	match kind:
		"player":
			return _eval_player_ship(variant, absf(nx), ny)
		"drone":
			return _eval_drone(absf(nx), ny)
		"enemy":
			return _eval_enemy(variant, absf(nx), ny)
		"asteroid":
			return _eval_asteroid(variant, nx, ny)
		"boss":
			return _eval_boss(variant, absf(nx), ny)
		"wing":
			return _eval_wing(variant, absf(nx), ny)
		"prop":
			return _eval_prop(variant, absf(nx), ny)
	return [0.0, 0.0, Color.BLACK, 0.0]


func _eval_player_ship(variant: int, ax: float, ny: float) -> Array:
	var p := Vector2(ax, ny)
	var d_hull := 1.0
	var d_wing := 1.0
	var d_canopy := 1.0
	var d_trim := 1.0
	var d_nacelle := 1.0

	var col_base := Color(0.76, 0.84, 0.94)
	var col_wing := Color(0.28, 0.52, 0.76)
	var col_trim := Color(0.18, 0.88, 0.98)
	var col_canopy := Color(0.10, 0.78, 0.98)

	if variant == 0:
		# VX-01 VALKYRIE: Forward-swept interceptor with twin canards & sapphire canopy
		d_hull = _sd_segment(p, Vector2(0.0, -0.88), Vector2(0.0, 0.72)) - lerpf(0.055, 0.21, clampf((ny + 0.88) * 0.65, 0.0, 1.0))
		d_wing = minf(
			_sd_segment(p, Vector2(0.14, 0.14), Vector2(0.84, -0.22)) - lerpf(0.20, 0.055, clampf(ax / 0.85, 0.0, 1.0)),
			_sd_segment(p, Vector2(0.08, -0.34), Vector2(0.42, -0.16)) - 0.075
		)
		var tail_fin := _sd_segment(p, Vector2(0.16, 0.35), Vector2(0.46, 0.76)) - 0.075
		d_wing = minf(d_wing, tail_fin)
		d_nacelle = _sd_box(p - Vector2(0.26, 0.32), Vector2(0.075, 0.36)) - 0.025
		d_canopy = (Vector2(ax * 1.65, (ny + 0.16) * 0.95)).length() - 0.23
		d_trim = _sd_segment(p, Vector2(0.24, 0.08), Vector2(0.78, -0.19)) - 0.032
		col_base = Color(0.84, 0.90, 0.97)
		col_wing = Color(0.22, 0.44, 0.72)
		col_trim = Color(0.98, 0.74, 0.20)
		col_canopy = Color(0.14, 0.86, 1.00)
	elif variant == 1:
		# VX-02 PHANTOM: Sleek obsidian stealth delta-arrow with magenta plasma veins
		d_hull = _sd_segment(p, Vector2(0.0, -0.92), Vector2(0.0, 0.70)) - lerpf(0.04, 0.18, clampf((ny + 0.92) * 0.62, 0.0, 1.0))
		d_wing = minf(
			_sd_segment(p, Vector2(0.06, -0.45), Vector2(0.82, 0.48)) - lerpf(0.18, 0.05, clampf(ax / 0.82, 0.0, 1.0)),
			_sd_segment(p, Vector2(0.54, 0.18), Vector2(0.86, -0.10)) - 0.048
		)
		d_nacelle = _sd_segment(p, Vector2(0.22, -0.05), Vector2(0.28, 0.76)) - 0.075
		d_canopy = (Vector2(ax * 2.0, (ny + 0.20) * 0.92)).length() - 0.22
		d_trim = minf(
			_sd_segment(p, Vector2(0.14, -0.32), Vector2(0.74, 0.42)) - 0.028,
			_sd_segment(p, Vector2(0.25, 0.0), Vector2(0.27, 0.66)) - 0.024
		)
		col_base = Color(0.24, 0.22, 0.34)
		col_wing = Color(0.15, 0.14, 0.24)
		col_trim = Color(1.00, 0.24, 0.78)
		col_canopy = Color(0.86, 0.26, 1.00)
	else:
		# VX-03 HYPERION TITAN: Heavy twin-boom gunship with shoulder missile pods
		d_hull = _sd_segment(p, Vector2(0.0, -0.80), Vector2(0.0, 0.74)) - 0.22
		d_wing = minf(
			_sd_box(p - Vector2(0.42, 0.12), Vector2(0.38, 0.22)) - 0.05,
			_sd_segment(p, Vector2(0.25, -0.12), Vector2(0.86, 0.28)) - 0.13
		)
		# Twin heavy forward booms
		d_nacelle = _sd_box(p - Vector2(0.40, -0.08), Vector2(0.10, 0.56)) - 0.035
		d_canopy = (Vector2(ax * 1.55, (ny + 0.12) * 1.05)).length() - 0.22
		d_trim = minf(
			_sd_box(p - Vector2(0.40, -0.32), Vector2(0.055, 0.18)),
			_sd_segment(p, Vector2(0.20, 0.16), Vector2(0.80, 0.26)) - 0.036
		)
		col_base = Color(0.66, 0.72, 0.78)
		col_wing = Color(0.34, 0.40, 0.48)
		col_trim = Color(1.00, 0.58, 0.14)
		col_canopy = Color(0.20, 0.96, 0.68)

	var d_total := minf(minf(d_hull, d_wing), d_nacelle)
	var alpha := clampf((0.035 - d_total) / 0.035, 0.0, 1.0)
	if alpha <= 0.001:
		return [0.0, 0.0, Color.BLACK, 0.0]

	var h_wing := _bevel_height(d_wing, 0.24) * 0.48
	var h_nac := _bevel_height(d_nacelle, 0.16) * 0.72
	var h_hull := _bevel_height(d_hull, 0.24) * 0.88
	var height_val := maxf(maxf(h_wing, h_nac), h_hull)

	var seams := _panel_seams(ax, ny, 5.5, 4.5)
	height_val -= seams * 0.08

	var col := col_wing
	var spec := 0.48
	if h_nac >= h_wing and d_nacelle < 0.0:
		col = col_base.darkened(0.22)
		spec = 0.62
	if h_hull >= h_nac and d_hull < 0.0:
		col = col_base
		spec = 0.68

	if d_trim < 0.02:
		var tm := clampf((0.02 - d_trim) / 0.02, 0.0, 1.0)
		col = col.lerp(col_trim, tm * 0.9)
		spec = lerpf(spec, 0.85, tm)
		height_val += tm * 0.05

	col = col.darkened(seams * 0.22)
	# Ambient 3D curvature shading baked lightly into diffuse for crisp depth even without lights
	col = col.lightened(height_val * 0.16)

	if d_canopy < 0.02:
		var cm := clampf((0.02 - d_canopy) / 0.02, 0.0, 1.0)
		var dome := _bevel_height(d_canopy, 0.22)
		var glint := smoothstep(0.55, 0.95, dome)
		var glass := col_canopy.darkened(0.25).lerp(Color(0.95, 0.98, 1.0), glint * 0.55)
		col = col.lerp(glass, cm)
		height_val = lerpf(height_val, 0.78 + dome * 0.35, cm)
		spec = lerpf(spec, 1.0, cm)

	return [alpha, clampf(height_val, 0.0, 1.2), col, clampf(spec, 0.0, 1.0)]


func _eval_drone(ax: float, ny: float) -> Array:
	var p := Vector2(ax, ny)
	var d_body := _sd_segment(p, Vector2(0.0, -0.78), Vector2(0.0, 0.68)) - 0.24
	var d_blade := _sd_segment(p, Vector2(0.12, -0.10), Vector2(0.76, 0.36)) - 0.14
	var d_total := minf(d_body, d_blade)
	var alpha := clampf((0.06 - d_total) / 0.06, 0.0, 1.0)
	if alpha <= 0.001:
		return [0.0, 0.0, Color.BLACK, 0.0]

	var h := maxf(_bevel_height(d_body, 0.26) * 0.85, _bevel_height(d_blade, 0.16) * 0.55)
	var col := Color(0.72, 0.84, 0.96) if d_body < d_blade else Color(0.26, 0.54, 0.78)
	var core := p.length() - 0.24
	var spec := 0.65
	if core < 0.04:
		var cm := clampf((0.04 - core) / 0.04, 0.0, 1.0)
		col = col.lerp(Color(1.0, 0.82, 0.28), cm)
		h += cm * 0.25
		spec = 1.0
	return [alpha, h, col, spec]


func _eval_enemy(variant: int, ax: float, ny: float) -> Array:
	# Enemies face DOWN (+Y is forward nose, -Y is rear engines)
	var p := Vector2(ax, ny)
	var d_hull := 1.0
	var d_wing := 1.0
	var d_core := 1.0

	var col_hull := Color(0.68, 0.24, 0.30)
	var col_wing := Color(0.32, 0.34, 0.44)
	var col_core := Color(1.00, 0.42, 0.20)

	match variant:
		0: # Scout Viper (swept crimson fighter)
			d_hull = _sd_segment(p, Vector2(0.0, -0.72), Vector2(0.0, 0.84)) - lerpf(0.22, 0.06, clampf((ny + 0.72) * 0.65, 0.0, 1.0))
			d_wing = _sd_segment(p, Vector2(0.12, 0.15), Vector2(0.84, -0.46)) - 0.13
			d_core = (p - Vector2(0.0, 0.08)).length() - 0.18
			col_hull = Color(0.76, 0.22, 0.28)
			col_wing = Color(0.30, 0.32, 0.42)
			col_core = Color(1.0, 0.68, 0.20)
		1: # Stealth Cyber-Dart (twin forward prongs)
			d_hull = _sd_segment(p, Vector2(0.0, -0.78), Vector2(0.0, 0.56)) - 0.18
			d_wing = minf(
				_sd_segment(p, Vector2(0.22, -0.35), Vector2(0.34, 0.88)) - 0.10,
				_sd_segment(p, Vector2(0.18, -0.25), Vector2(0.82, 0.10)) - 0.10
			)
			d_core = (p - Vector2(0.0, -0.05)).length() - 0.17
			col_hull = Color(0.26, 0.20, 0.44)
			col_wing = Color(0.46, 0.18, 0.62)
			col_core = Color(1.0, 0.22, 0.82)
		2: # Twin-Rotor Gunship (armored fuselage + circular lateral rotor nacelles)
			d_hull = _sd_box(p - Vector2(0.0, 0.05), Vector2(0.22, 0.66)) - 0.06
			var rotor_ring := absf((p - Vector2(0.56, -0.04)).length() - 0.25) - 0.075
			var strut := _sd_box(p - Vector2(0.34, -0.04), Vector2(0.22, 0.10))
			d_wing = minf(rotor_ring, strut)
			d_core = (p - Vector2(0.0, 0.22)).length() - 0.18
			col_hull = Color(0.46, 0.54, 0.62)
			col_wing = Color(0.28, 0.36, 0.46)
			col_core = Color(0.22, 0.92, 1.0)
		3: # Heavy Battle Frigate (multi-tier armored warship)
			d_hull = minf(
				_sd_box(p, Vector2(0.28, 0.78)) - 0.06,
				_sd_segment(p, Vector2(0.22, -0.45), Vector2(0.26, 0.86)) - 0.11
			)
			d_wing = minf(
				_sd_box(p - Vector2(0.52, -0.08), Vector2(0.28, 0.42)) - 0.05,
				_sd_segment(p, Vector2(0.35, 0.20), Vector2(0.84, -0.35)) - 0.13
			)
			d_core = _sd_box(p - Vector2(0.0, 0.05), Vector2(0.14, 0.26)) - 0.04
			col_hull = Color(0.54, 0.48, 0.58)
			col_wing = Color(0.36, 0.30, 0.40)
			col_core = Color(1.0, 0.35, 0.28)
		4: # Aegis Shield Cruiser (crescent arc + floating energy core)
			var ring := absf((p - Vector2(0.0, 0.08)).length() - 0.62) - 0.14
			if ny > 0.42 and ax < 0.38:
				ring = 0.5
			d_wing = ring
			d_hull = _sd_box(p - Vector2(0.0, -0.22), Vector2(0.24, 0.38)) - 0.06
			d_core = (p - Vector2(0.0, 0.08)).length() - 0.24
			col_hull = Color(0.30, 0.56, 0.74)
			col_wing = Color(0.22, 0.76, 0.86)
			col_core = Color(0.35, 1.0, 0.85)
		5: # Siege Rail Barge (heavy industrial gun-platform)
			d_hull = _sd_box(p - Vector2(0.0, -0.10), Vector2(0.36, 0.56)) - 0.06
			var barrel := _sd_box(p - Vector2(0.26, 0.35), Vector2(0.08, 0.50)) - 0.02
			var sponson := _sd_box(p - Vector2(0.60, -0.12), Vector2(0.20, 0.44)) - 0.05
			d_wing = minf(barrel, sponson)
			d_core = (p - Vector2(0.0, -0.05)).length() - 0.22
			col_hull = Color(0.52, 0.42, 0.34)
			col_wing = Color(0.34, 0.28, 0.26)
			col_core = Color(1.0, 0.52, 0.14)
		12: # Phantom Sniper Corvette (twin long rail-rifle prongs + crimson optic core)
			d_hull = _sd_box(p - Vector2(0.0, -0.28), Vector2(0.18, 0.44)) - 0.05
			var rail_prong := _sd_segment(p, Vector2(0.22, -0.52), Vector2(0.18, 0.88)) - 0.085
			var fin12 := _sd_segment(p, Vector2(0.24, -0.35), Vector2(0.76, -0.62)) - 0.09
			d_wing = minf(rail_prong, fin12)
			d_core = (p - Vector2(0.0, 0.04)).length() - 0.17
			col_hull = Color(0.24, 0.32, 0.52)
			col_wing = Color(0.38, 0.46, 0.66)
			col_core = Color(1.0, 0.18, 0.36)
		13: # Aegis Bulwark Vanguard (heavy armored prow ram + directional shield emitters)
			d_hull = _sd_box(p - Vector2(0.0, -0.12), Vector2(0.32, 0.52)) - 0.07
			var prow_arc := absf((p - Vector2(0.0, 0.04)).length() - 0.68) - 0.13
			if ny < 0.08:
				prow_arc = 0.6
			var sh_strut := _sd_segment(p, Vector2(0.26, -0.05), Vector2(0.68, 0.26)) - 0.10
			d_wing = minf(prow_arc, sh_strut)
			d_core = _sd_box(p - Vector2(0.0, 0.12), Vector2(0.18, 0.16)) - 0.04
			col_hull = Color(0.34, 0.48, 0.68)
			col_wing = Color(0.76, 0.58, 0.26)
			col_core = Color(0.22, 0.94, 1.0)
		14: # Quantum Blink Stalker (4-bladed X-Scythe cyber assassin)
			d_hull = (Vector2(ax * 1.25, ny)).length() - 0.30
			var scythe_fwd := _sd_segment(p, Vector2(0.14, 0.06), Vector2(0.80, 0.76)) - 0.09
			var scythe_aft := _sd_segment(p, Vector2(0.14, -0.08), Vector2(0.82, -0.72)) - 0.085
			d_wing = minf(scythe_fwd, scythe_aft)
			d_core = p.length() - 0.19
			col_hull = Color(0.26, 0.16, 0.42)
			col_wing = Color(0.56, 0.22, 0.78)
			col_core = Color(0.24, 0.98, 0.96)
		15: # Swarm Carrier Drone-Mother (twin-catamaran launch hulls + central command bridge)
			var bridge := _sd_box(p - Vector2(0.0, -0.06), Vector2(0.32, 0.30)) - 0.06
			var pod_hull := _sd_box(p - Vector2(0.54, 0.04), Vector2(0.20, 0.68)) - 0.06
			d_hull = pod_hull
			d_wing = bridge
			d_core = minf((p - Vector2(0.0, -0.04)).length() - 0.18, _sd_box(p - Vector2(0.54, 0.36), Vector2(0.09, 0.18)))
			col_hull = Color(0.58, 0.50, 0.34)
			col_wing = Color(0.34, 0.40, 0.48)
			col_core = Color(0.22, 0.98, 0.78)
		16: # Pyro-Lance Beamer (converging thermal focusing forks + molten lens core)
			d_hull = _sd_segment(p, Vector2(0.0, -0.78), Vector2(0.0, 0.24)) - 0.22
			var fork := _sd_segment(p, Vector2(0.42, -0.20), Vector2(0.18, 0.84)) - 0.10
			var stabilizer := _sd_segment(p, Vector2(0.20, -0.40), Vector2(0.82, -0.18)) - 0.09
			d_wing = minf(fork, stabilizer)
			d_core = (p - Vector2(0.0, 0.28)).length() - 0.21
			col_hull = Color(0.30, 0.22, 0.28)
			col_wing = Color(0.68, 0.28, 0.16)
			col_core = Color(1.0, 0.58, 0.12)
		17: # Bio-Splitter Mitosis Wyrm (3-lobed organic xeno-carapace + twin mitosis nuclei)
			var lobe_a := (p - Vector2(0.0, -0.34)).length() - 0.34
			var lobe_b := (p - Vector2(0.22, 0.08)).length() - 0.32
			var mandible := _sd_segment(p, Vector2(0.26, 0.22), Vector2(0.14, 0.84)) - 0.085
			d_hull = minf(lobe_a, lobe_b)
			d_wing = mandible
			d_core = (p - Vector2(0.20, 0.04)).length() - 0.15
			col_hull = Color(0.18, 0.54, 0.26)
			col_wing = Color(0.56, 0.18, 0.44)
			col_core = Color(0.62, 1.0, 0.18)
		18: # Micro-Swarmer Interceptor (agile forward-barbed delta-mite)
			d_hull = _sd_segment(p, Vector2(0.0, -0.68), Vector2(0.0, 0.80)) - lerpf(0.24, 0.07, clampf((ny + 0.68) * 0.68, 0.0, 1.0))
			d_wing = _sd_segment(p, Vector2(0.12, -0.15), Vector2(0.78, 0.42)) - 0.11
			d_core = (p - Vector2(0.0, 0.06)).length() - 0.18
			col_hull = Color(0.78, 0.32, 0.22)
			col_wing = Color(0.24, 0.62, 0.68)
			col_core = Color(1.0, 0.86, 0.24)
		19: # Golden Aether Courier (high-specular royal gold & platinum treasure runner!)
			d_hull = (Vector2(ax * 1.15, ny * 0.92)).length() - 0.42
			var wing_gold := minf(
				_sd_segment(p, Vector2(0.24, -0.12), Vector2(0.86, -0.48)) - 0.13,
				_sd_segment(p, Vector2(0.28, 0.14), Vector2(0.76, 0.52)) - 0.11
			)
			d_wing = wing_gold
			d_core = p.length() - 0.23
			col_hull = Color(0.98, 0.78, 0.22)
			col_wing = Color(0.88, 0.92, 0.98)
			col_core = Color(0.28, 0.98, 1.0)
		_: # 6: Cryo-Seraph Geometric Construct (6-pointed alien star-prism)
			var r := p.length()
			var ang := atan2(p.y, p.x)
			var star_r := 0.56 + 0.26 * cos(ang * 6.0)
			d_wing = r - star_r
			d_hull = r - 0.40
			d_core = r - 0.20
			col_hull = Color(0.46, 0.82, 0.96)
			col_wing = Color(0.28, 0.58, 0.86)
			col_core = Color(0.82, 0.48, 1.0)

	var d_total := minf(minf(d_hull, d_wing), d_core)
	var alpha := clampf((0.045 - d_total) / 0.045, 0.0, 1.0)
	if alpha <= 0.001:
		return [0.0, 0.0, Color.BLACK, 0.0]

	var h_w := _bevel_height(d_wing, 0.22) * 0.55
	var h_h := _bevel_height(d_hull, 0.28) * 0.88
	var height_val := maxf(h_w, h_h)
	var seams := _panel_seams(ax, ny, 4.5, 4.5)
	height_val -= seams * 0.08

	var col := col_wing if h_w > h_h else col_hull
	col = col.darkened(seams * 0.24).lightened(height_val * 0.15)
	var spec := 0.96 if variant == 19 else (0.92 if variant == 6 else 0.62)

	if d_core < 0.03:
		var cm := clampf((0.03 - d_core) / 0.03, 0.0, 1.0)
		var dome := _bevel_height(d_core, 0.22)
		col = col.lerp(col_core.lightened(dome * 0.3), cm)
		height_val = lerpf(height_val, 0.80 + dome * 0.35, cm)
		spec = lerpf(spec, 0.98, cm)

	return [alpha, clampf(height_val, 0.0, 1.2), col, spec]


func _eval_asteroid(variant: int, nx: float, ny: float) -> Array:
	var p := Vector2(nx, ny)
	var r := p.length()
	var ang := atan2(ny, nx)
	var seed_off := 1.7 if variant == 0 else 4.3
	var lump := 0.72 + 0.11 * sin(ang * 3.0 + seed_off) + 0.07 * cos(ang * 5.0 - seed_off * 1.4) + 0.04 * sin(ang * 8.0)
	var sd := r - lump
	var alpha := clampf((0.05 - sd) / 0.05, 0.0, 1.0)
	if alpha <= 0.001:
		return [0.0, 0.0, Color.BLACK, 0.0]

	# Faceted rocky height + glowing crystal veins
	var f1 := sin(nx * 5.5 + ny * 3.2 + seed_off) * cos(nx * 3.1 - ny * 6.0)
	var crater := smoothstep(0.32, 0.05, (p - Vector2(0.22, -0.18)).length()) * 0.28
	var height_val := _bevel_height(sd, 0.65) * 0.90 + f1 * 0.14 - crater

	var vein := exp(-absf(sin(nx * 4.4 - ny * 3.6 + seed_off) * 0.6 + cos(ny * 5.0) * 0.3) * 14.0)
	var rock_col := Color(0.26, 0.28, 0.36).lightened(clampf(height_val * 0.18, 0.0, 0.25)).darkened(crater * 0.5)
	var crystal_col := Color(0.22, 0.96, 0.68)
	var col := rock_col.lerp(crystal_col, clampf(vein * 0.85, 0.0, 0.85))
	var spec := lerpf(0.32, 0.96, clampf(vein, 0.0, 1.0))

	return [alpha, clampf(height_val, 0.05, 1.2), col, spec]


func _eval_boss(variant: int, ax: float, ny: float) -> Array:
	var p := Vector2(ax, ny)
	var d_main := 1.0
	var d_armor := 1.0
	var d_core := (p - Vector2(0.0, 0.06)).length() - 0.23

	var c_base := Color(0.55, 0.64, 0.76)
	var c_armor := Color(0.28, 0.42, 0.62)
	var c_core := Color(0.22, 0.94, 1.0)

	match variant:
		0: # SKY SOVEREIGN: Flying-wing airborne dreadnought
			d_main = minf(_sd_box(p, Vector2(0.36, 0.74)) - 0.08, _sd_segment(p, Vector2(0.20, 0.25), Vector2(0.90, -0.25)) - 0.24)
			d_armor = minf(_sd_box(p - Vector2(0.0, -0.15), Vector2(0.22, 0.52)) - 0.05, _sd_segment(p, Vector2(0.32, -0.30), Vector2(0.76, 0.28)) - 0.11)
			c_base = Color(0.68, 0.76, 0.86)
			c_armor = Color(0.26, 0.48, 0.72)
			c_core = Color(0.24, 0.95, 1.0)
		1: # KURO-9 NEXUS OVERLORD: Arachnid cyber-mech with forward mandibles
			d_main = minf((p - Vector2(0.0, -0.10)).length() - 0.58, _sd_segment(p, Vector2(0.30, 0.15), Vector2(0.42, 0.86)) - 0.13)
			d_armor = minf(_sd_segment(p, Vector2(0.24, -0.45), Vector2(0.88, 0.15)) - 0.15, _sd_box(p - Vector2(0.0, -0.25), Vector2(0.32, 0.32)) - 0.06)
			c_base = Color(0.24, 0.22, 0.36)
			c_armor = Color(0.48, 0.16, 0.52)
			c_core = Color(1.0, 0.24, 0.80)
		2: # KRAKEN-VII ABYSSAL: Streamlined cephalopod hydro-mantle with forward beak prongs
			var mantle := _sd_segment(p, Vector2(0.0, -0.82), Vector2(0.0, 0.52)) - lerpf(0.18, 0.52, clampf((ny + 0.82) * 0.75, 0.0, 1.0))
			var fin := _sd_segment(p, Vector2(0.22, -0.58), Vector2(0.88, -0.05)) - 0.18
			var beak := _sd_segment(p, Vector2(0.22, 0.32), Vector2(0.34, 0.86)) - 0.10
			d_main = minf(mantle, minf(fin, beak))
			d_armor = _sd_segment(p, Vector2(0.0, -0.55), Vector2(0.48, 0.25)) - 0.14
			c_base = Color(0.12, 0.36, 0.54)
			c_armor = Color(0.10, 0.68, 0.66)
			c_core = Color(0.18, 1.0, 0.88)
		3: # LITHOS PRIME: Faceted Crystalline Geode Leviathan
			var r3 := p.length()
			var ang3 := atan2(p.y, p.x)
			d_main = r3 - (0.72 + 0.16 * cos(ang3 * 8.0))
			d_armor = r3 - (0.48 + 0.10 * sin(ang3 * 6.0))
			c_base = Color(0.18, 0.52, 0.46)
			c_armor = Color(0.24, 0.78, 0.58)
			c_core = Color(0.42, 1.0, 0.74)
		4: # IRONCLAD PROMETHEUS: Twin-prow salvaged super-battleship with armored bridge
			var twin_prow := _sd_box(p - Vector2(0.34, 0.06), Vector2(0.20, 0.78)) - 0.06
			var center_deck := _sd_box(p - Vector2(0.0, -0.14), Vector2(0.42, 0.56)) - 0.06
			var wing_strut := _sd_box(p - Vector2(0.68, -0.12), Vector2(0.20, 0.38)) - 0.05
			d_main = minf(twin_prow, minf(center_deck, wing_strut))
			d_armor = _sd_box(p - Vector2(0.34, 0.22), Vector2(0.11, 0.56)) - 0.03
			c_base = Color(0.32, 0.38, 0.48)
			c_armor = Color(0.54, 0.62, 0.74)
			c_core = Color(0.42, 0.82, 1.0)
		5: # VULCANUS FORGE TITAN: Brutalist ironclad slag-battleship
			d_main = minf(_sd_box(p, Vector2(0.52, 0.72)) - 0.08, _sd_box(p - Vector2(0.68, -0.05), Vector2(0.20, 0.54)) - 0.06)
			d_armor = minf(_sd_box(p - Vector2(0.28, 0.35), Vector2(0.12, 0.48)) - 0.03, _sd_box(p - Vector2(0.0, -0.22), Vector2(0.38, 0.36)) - 0.05)
			c_base = Color(0.34, 0.28, 0.28)
			c_armor = Color(0.56, 0.34, 0.22)
			c_core = Color(1.0, 0.48, 0.12)
		6: # XENO-QUEEN MYCELIA: Organic multi-lobed living bio-carapace with curved mandibles
			var r6 := (p - Vector2(0.0, -0.06)).length()
			var ang6 := atan2(p.y + 0.06, p.x)
			var bio_shell := r6 - (0.64 + 0.15 * sin(ang6 * 5.0) + 0.08 * cos(ang6 * 9.0))
			var claw6 := _sd_segment(p, Vector2(0.36, 0.18), Vector2(0.22, 0.86)) - 0.12
			d_main = minf(bio_shell, claw6)
			d_armor = absf(r6 - 0.42) - 0.10
			c_base = Color(0.22, 0.44, 0.18)
			c_armor = Color(0.66, 0.18, 0.46)
			c_core = Color(0.58, 1.0, 0.22)
		7: # BOREALIS SERAPH: 6-winged sacred crystalline archon
			var r7 := p.length()
			var ang7 := atan2(p.y, p.x)
			d_main = minf(r7 - (0.58 + 0.28 * cos(ang7 * 6.0)), _sd_segment(p, Vector2(0.15, -0.20), Vector2(0.90, 0.38)) - 0.14)
			d_armor = absf(r7 - 0.44) - 0.08
			c_base = Color(0.42, 0.74, 0.90)
			c_armor = Color(0.66, 0.54, 0.96)
			c_core = Color(0.40, 0.98, 0.96)
		8: # ARCHON OMEGA: Stepped octagonal diamond AI sentinel core
			var diamond := (ax + absf(ny)) * 0.7071 - 0.64
			var cross_box := _sd_box(p, Vector2(0.56, 0.56)) - 0.06
			d_main = minf(diamond, cross_box)
			d_armor = absf((ax + absf(ny)) * 0.7071 - 0.42) - 0.08
			d_core = (ax + absf(ny)) * 0.7071 - 0.22
			c_base = Color(0.14, 0.32, 0.24)
			c_armor = Color(0.76, 0.66, 0.20)
			c_core = Color(0.28, 1.0, 0.48)
		_: # 9: EMPEROR HYPERION: Golden-obsidian Dyson Singularity Throne
			var r9 := p.length()
			d_main = minf(
				absf(r9 - 0.72) - 0.14,
				minf(_sd_box(p, Vector2(0.38, 0.80)) - 0.07, _sd_segment(p, Vector2(0.25, -0.10), Vector2(0.90, -0.10)) - 0.14)
			)
			d_armor = minf(absf(r9 - 0.46) - 0.07, _sd_segment(p, Vector2(0.34, 0.25), Vector2(0.52, 0.86)) - 0.10)
			d_core = r9 - 0.27
			c_base = Color(0.26, 0.22, 0.34)
			c_armor = Color(0.86, 0.66, 0.22)
			c_core = Color(1.0, 0.82, 0.28)

	var d_total := minf(minf(d_main, d_armor), d_core)
	var alpha := clampf((0.032 - d_total) / 0.032, 0.0, 1.0)
	if alpha <= 0.001:
		return [0.0, 0.0, Color.BLACK, 0.0]

	var h_m := _bevel_height(d_main, 0.32) * 0.66
	var h_a := _bevel_height(d_armor, 0.22) * 0.94
	var height_val := maxf(h_m, h_a)
	var seams := _panel_seams(ax, ny, 7.0, 6.0)
	height_val -= seams * 0.09

	var col := c_armor if (d_armor < 0.0 and h_a >= h_m * 0.85) else c_base
	col = col.darkened(seams * 0.26).lightened(height_val * 0.16)
	var spec := 0.72

	if d_core < 0.03:
		var cm := clampf((0.03 - d_core) / 0.03, 0.0, 1.0)
		var dome := _bevel_height(d_core, 0.26)
		col = col.lerp(c_core.lightened(dome * 0.35), cm)
		height_val = lerpf(height_val, 0.88 + dome * 0.35, cm)
		spec = lerpf(spec, 1.0, cm)

	return [alpha, clampf(height_val, 0.0, 1.25), col, spec]


func _eval_wing(variant: int, ax: float, ny: float) -> Array:
	var p := Vector2(ax, ny)
	var d_body := _sd_box(p - Vector2(0.0, -0.04), Vector2(0.46, 0.56)) - 0.10
	var d_gun := _sd_box(p - Vector2(0.24, 0.36), Vector2(0.11, 0.46)) - 0.03
	var d_core := (p - Vector2(0.0, 0.05)).length() - 0.24

	match variant:
		1: # Cyber-Scissor Pincer Claw
			d_body = _sd_segment(p, Vector2(0.0, -0.62), Vector2(0.34, 0.20)) - 0.26
			d_gun = _sd_segment(p, Vector2(0.32, 0.12), Vector2(0.08, 0.88)) - 0.15
		2: # Kraken Articulated Tentacle Torpedo Pod
			d_body = _sd_segment(p, Vector2(0.0, -0.72), Vector2(0.18, 0.45)) - 0.26
			d_gun = _sd_segment(p, Vector2(0.18, 0.35), Vector2(0.0, 0.88)) - 0.14
		3, 7: # Crystal Prism Satellite (3) / Cryo-Wing Blade (7)
			var r := p.length()
			var ang := atan2(p.y, p.x)
			d_body = r - (0.62 + 0.20 * cos(ang * (6.0 if variant == 7 else 4.0)))
			d_gun = _sd_segment(p, Vector2(0.0, 0.1), Vector2(0.0, 0.86)) - 0.14
		4: # Long-Barrel Railgun Sniper Sponson
			d_body = _sd_box(p - Vector2(0.0, -0.18), Vector2(0.44, 0.44)) - 0.08
			d_gun = _sd_box(p - Vector2(0.18, 0.42), Vector2(0.09, 0.52)) - 0.02
		6: # Living Bio-Spore Sac Pod
			var rb := p.length()
			var ab := atan2(p.y, p.x)
			d_body = rb - (0.64 + 0.12 * sin(ab * 5.0))
			d_gun = (p - Vector2(0.0, 0.42)).length() - 0.24
		8: # Hexagonal Holo-Firewall Bit-Shield
			d_body = (ax + absf(ny)) * 0.7071 - 0.58
			d_gun = _sd_box(p, Vector2(0.44, 0.44)) - 0.06

	var c_base: Color = GameData.SECTORS[variant]["secondary"]
	var c_core: Color = GameData.SECTORS[variant]["accent"]
	var hull_c := Color(0.32, 0.36, 0.46).lerp(c_base, 0.32)

	var d_total := minf(minf(d_body, d_gun), d_core)
	var alpha := clampf((0.04 - d_total) / 0.04, 0.0, 1.0)
	if alpha <= 0.001:
		return [0.0, 0.0, Color.BLACK, 0.0]

	var h := maxf(_bevel_height(d_body, 0.30) * 0.78, _bevel_height(d_gun, 0.16) * 0.88)
	var seams := _panel_seams(ax, ny, 4.5, 4.5)
	h -= seams * 0.08
	var col := hull_c.darkened(seams * 0.24).lightened(h * 0.15)
	var spec := 0.70

	if d_core < 0.03:
		var cm := clampf((0.03 - d_core) / 0.03, 0.0, 1.0)
		var dome := _bevel_height(d_core, 0.24)
		col = col.lerp(c_core.lightened(dome * 0.25), cm)
		h = lerpf(h, 0.85 + dome * 0.3, cm)
		spec = 1.0

	return [alpha, clampf(h, 0.0, 1.2), col, spec]


func _eval_prop(variant: int, ax: float, ny: float) -> Array:
	var p := Vector2(ax, ny)
	if variant == 0:
		# Armored Stage Gantry Span / Bridge Girder with recessed truss ribs & hazard trim
		var d_beam := _sd_box(p, Vector2(0.94, 0.74)) - 0.06
		var alpha := clampf((0.04 - d_beam) / 0.04, 0.0, 1.0)
		if alpha <= 0.001:
			return [0.0, 0.0, Color.BLACK, 0.0]
		var h := _bevel_height(d_beam, 0.42) * 0.82
		var rib := smoothstep(0.08, 0.02, absf(fposmod(ax * 4.5, 1.0) - 0.5))
		var rail := smoothstep(0.56, 0.70, absf(ny))
		h = h + rail * 0.16 - rib * 0.12
		var base_c := Color(0.28, 0.33, 0.42).lightened(h * 0.18).darkened(rib * 0.25)
		if absf(ny) > 0.54:
			var is_hazard_stripe := fposmod((ax + ny * 0.35) * 7.0, 1.0) > 0.5
			base_c = base_c.lerp(Color(0.88, 0.62, 0.16) if is_hazard_stripe else Color(0.16, 0.18, 0.24), 0.65)
		return [alpha, clampf(h, 0.05, 1.15), base_c, 0.62]
	elif variant == 1:
		# 360-Degree Surface Rotary Twin-Barrel Turret (+Y is forward gun muzzle)
		var d_dome := (p - Vector2(0.0, -0.14)).length() - 0.52
		var d_barrel := _sd_box(p - Vector2(0.17, 0.38), Vector2(0.085, 0.48)) - 0.02
		var d_tot := minf(d_dome, d_barrel)
		var alpha1 := clampf((0.05 - d_tot) / 0.05, 0.0, 1.0)
		if alpha1 <= 0.001:
			return [0.0, 0.0, Color.BLACK, 0.0]
		var h1 := maxf(_bevel_height(d_dome, 0.45) * 0.92, _bevel_height(d_barrel, 0.12) * 0.76)
		var col1 := Color(0.42, 0.48, 0.58) if d_dome < d_barrel else Color(0.26, 0.30, 0.38)
		var d_eye := (p - Vector2(0.0, -0.10)).length() - 0.20
		var spec1 := 0.68
		if d_eye < 0.03:
			var em := clampf((0.03 - d_eye) / 0.03, 0.0, 1.0)
			col1 = col1.lerp(Color(1.0, 0.38, 0.22), em)
			h1 += em * 0.22
			spec1 = 0.96
		return [alpha1, clampf(h1, 0.0, 1.2), col1, spec1]
	elif variant == 2:
		# Rotating Laser Windmill Octagonal Reactor Hub
		var oct := maxf(maxf(ax, absf(ny)), (ax + absf(ny)) * 0.7071) - 0.74
		var alpha2 := clampf((0.045 - oct) / 0.045, 0.0, 1.0)
		if alpha2 <= 0.001:
			return [0.0, 0.0, Color.BLACK, 0.0]
		var h2 := _bevel_height(oct, 0.48) * 0.90
		var ring2 := absf(p.length() - 0.48)
		var col2 := Color(0.30, 0.34, 0.46).lightened(h2 * 0.16)
		var spec2 := 0.72
		if ring2 < 0.08:
			col2 = col2.lerp(Color(0.96, 0.56, 0.18), 0.75)
			h2 += 0.12
		if p.length() < 0.28:
			var km := clampf((0.28 - p.length()) / 0.28, 0.0, 1.0)
			col2 = col2.lerp(Color(0.32, 0.96, 1.0), km)
			h2 += km * 0.28
			spec2 = 1.0
		return [alpha2, clampf(h2, 0.0, 1.25), col2, spec2]
	else:
		# High-Specular Armored Convoy Supply Vault Pod
		var d_pod := _sd_box(p, Vector2(0.66, 0.66)) - 0.12
		var alpha3 := clampf((0.05 - d_pod) / 0.05, 0.0, 1.0)
		if alpha3 <= 0.001:
			return [0.0, 0.0, Color.BLACK, 0.0]
		var h3 := _bevel_height(d_pod, 0.44) * 0.88
		var cross_seam := minf(ax, absf(ny))
		var col3 := Color(0.76, 0.64, 0.26).lightened(h3 * 0.18)
		var spec3 := 0.86
		if cross_seam < 0.11:
			col3 = col3.lerp(Color(0.24, 0.96, 0.92), 0.85)
			h3 += 0.10
			spec3 = 1.0
		return [alpha3, clampf(h3, 0.0, 1.2), col3, spec3]


func _create_radial_light_texture(size: int) -> Texture2D:
	var img := Image.create(size, size, false, Image.FORMAT_RGBA8)
	var center := Vector2(float(size) * 0.5, float(size) * 0.5)
	var max_r := float(size) * 0.5
	for y in range(size):
		for x in range(size):
			var d := clampf(Vector2(float(x) + 0.5, float(y) + 0.5).distance_to(center) / max_r, 0.0, 1.0)
			var falloff := pow(1.0 - d * d, 2.2)
			img.set_pixel(x, y, Color(falloff, falloff, falloff, 1.0))
	return ImageTexture.create_from_image(img)
