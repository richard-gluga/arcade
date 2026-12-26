class_name VfxEngine
extends Node2D

## Anbernic RG477V (Mali-G615 MC6) High-Resolution Volumetric HDR VFX Engine:
## - Unshaded (`LIGHT_MODE_UNSHADED`) HDR colors (`RGB > 1.3..2.4`) driving selective additive bloom
## - 256x256 supersampled volumetric plasma orbs, cross-starburst lens flares & Gaussian energy streaks
## - 6-emitter hardware `GPUParticles2D` curl-turbulence fireball pool (`768` GPU fluid sparks)
## - Zero-GC Struct-of-Arrays (`MAX_PARTICLES = 1,350`) spark, plasma ember & starburst flare pool
## - Smooth 64-segment chromatic shockwave arcs, core flashes, and pop-animated tactical callout banners

const MAX_PARTICLES: int = 1350
const GPU_POOL_SIZE: int = 6

const KIND_SHARD: int = 0
const KIND_EMBER: int = 1
const KIND_STAR: int = 2

var flare_tex: Texture2D
var orb_tex: Texture2D
var beam_tex: Texture2D

var _p_pos: PackedVector2Array = PackedVector2Array()
var _p_vel: PackedVector2Array = PackedVector2Array()
var _p_col: PackedColorArray = PackedColorArray()
var _p_rad: PackedFloat32Array = PackedFloat32Array()
var _p_rot: PackedFloat32Array = PackedFloat32Array()
var _p_spin: PackedFloat32Array = PackedFloat32Array()
var _p_age: PackedFloat32Array = PackedFloat32Array()
var _p_dur: PackedFloat32Array = PackedFloat32Array()
var _p_grav: PackedFloat32Array = PackedFloat32Array()
var _p_kind: PackedInt32Array = PackedInt32Array()
var _p_count: int = 0

var _gpu_pool: Array[GPUParticles2D] = []
var _gpu_cursor: int = 0
var _unshaded_mat: CanvasItemMaterial
var _blast_layer := Node2D.new()
var _noise: ImageTexture

var _shock_rings: Array[Dictionary] = []
var _core_flashes: Array[Dictionary] = []
var _banners: Array[Dictionary] = []
var _rng: RandomNumberGenerator = RandomNumberGenerator.new()


func _ready() -> void:
	_rng.randomize()
	_unshaded_mat = CanvasItemMaterial.new()
	_unshaded_mat.light_mode = CanvasItemMaterial.LIGHT_MODE_UNSHADED
	material = _unshaded_mat

	_p_pos.resize(MAX_PARTICLES)
	_p_vel.resize(MAX_PARTICLES)
	_p_col.resize(MAX_PARTICLES)
	_p_rad.resize(MAX_PARTICLES)
	_p_rot.resize(MAX_PARTICLES)
	_p_spin.resize(MAX_PARTICLES)
	_p_age.resize(MAX_PARTICLES)
	_p_dur.resize(MAX_PARTICLES)
	_p_grav.resize(MAX_PARTICLES)
	_p_kind.resize(MAX_PARTICLES)

	var noise := FastNoiseLite.new()
	noise.frequency = 0.046
	noise.fractal_octaves = 4
	_noise = ImageTexture.create_from_image(noise.get_seamless_image(256, 256))
	var blast := ShaderMaterial.new()
	blast.shader = preload("res://shaders/blast.gdshader")
	_blast_layer.material = blast
	_blast_layer.show_behind_parent = true
	_blast_layer.draw.connect(_draw_blasts)
	add_child(_blast_layer)
	_init_gpu_fireball_pool()


func setup_textures(flare: Texture2D, orb: Texture2D, beam: Texture2D) -> void:
	flare_tex = flare
	orb_tex = orb
	beam_tex = beam
	if flare_tex != null:
		for gp in _gpu_pool:
			gp.texture = flare_tex


func _init_gpu_fireball_pool() -> void:
	var grad := Gradient.new()
	grad.set_color(0, Color(1.75, 1.75, 1.9, 0.92))
	grad.set_color(1, Color(1.0, 1.0, 1.0, 0.0))
	var tex := GradientTexture2D.new()
	tex.gradient = grad
	tex.fill = GradientTexture2D.FILL_RADIAL
	tex.fill_from = Vector2(0.5, 0.5)
	tex.fill_to = Vector2(0.5, 0.0)
	tex.width = 64
	tex.height = 64

	for _i in range(GPU_POOL_SIZE):
		var gp := GPUParticles2D.new()
		gp.material = _unshaded_mat
		gp.amount = 128
		gp.lifetime = 1.05
		gp.one_shot = true
		gp.explosiveness = 0.95
		gp.emitting = false
		gp.texture = flare_tex if flare_tex != null else tex
		gp.visibility_rect = Rect2(-1000.0, -1000.0, 2000.0, 2000.0)

		var pmat := ParticleProcessMaterial.new()
		pmat.emission_shape = ParticleProcessMaterial.EMISSION_SHAPE_SPHERE
		pmat.emission_sphere_radius = 18.0
		pmat.spread = 180.0
		pmat.initial_velocity_min = 95.0
		pmat.initial_velocity_max = 420.0
		pmat.gravity = Vector3(0.0, 20.0, 0.0)
		pmat.damping_min = 140.0
		pmat.damping_max = 260.0
		pmat.scale_min = 0.06
		pmat.scale_max = 0.135
		pmat.turbulence_enabled = true
		pmat.turbulence_noise_strength = 38.0
		pmat.turbulence_noise_scale = 3.8
		gp.process_material = pmat

		add_child(gp)
		_gpu_pool.append(gp)


func clear_all() -> void:
	_p_count = 0
	_shock_rings.clear()
	_core_flashes.clear()
	_blast_layer.queue_redraw()
	_banners.clear()
	for gp in _gpu_pool:
		gp.emitting = false
	queue_redraw()


func trigger_gpu_burst(pos: Vector2, radius: float, color: Color) -> void:
	if _gpu_pool.is_empty():
		return
	var gp := _gpu_pool[_gpu_cursor]
	_gpu_cursor = (_gpu_cursor + 1) % _gpu_pool.size()
	gp.position = pos
	gp.modulate = Color(color.r * 1.55, color.g * 1.55, color.b * 1.65, 0.92)
	var pmat := gp.process_material as ParticleProcessMaterial
	if pmat != null:
		pmat.emission_sphere_radius = clampf(radius * 0.22, 10.0, 64.0)
	gp.restart()
	gp.emitting = true


func spawn_hit_sparks(pos: Vector2, color: Color, is_heavy: bool = false) -> void:
	var n := 9 if is_heavy else 4
	for i in range(n):
		var ang := _rng.randf() * TAU
		var spd := _rng.randf_range(95.0, 310.0)
		var kind := KIND_STAR if (i == 0 or is_heavy) else KIND_SHARD
		_add_particle(
			pos + Vector2(_rng.randf_range(-5.0, 5.0), _rng.randf_range(-5.0, 5.0)),
			Vector2(cos(ang) * spd, sin(ang) * spd),
			color,
			_rng.randf_range(3.0, 6.2),
			_rng.randf_range(0.18, 0.36),
			80.0,
			kind
		)


func spawn_explosion(pos: Vector2, max_radius: float, color: Color, is_major: bool = false) -> void:
	if is_major:
		trigger_gpu_burst(pos, max_radius, color)

	_core_flashes.append({
		"pos": pos,
		"rad": minf(max_radius, 185.0),
		"col": color,
		"age": 0.0,
		"dur": 0.50 if is_major else 0.34,
	})

	var ring_count := 1 if is_major else 0
	for r_i in range(ring_count):
		_shock_rings.append({
			"pos": pos,
			"max_r": max_radius + float(r_i) * 54.0,
			"col": color,
			"age": -float(r_i) * 0.045,
			"dur": (0.56 if is_major else 0.36) + float(r_i) * 0.07,
			"chromatic": is_major,
			"inner_halo": (is_major and r_i == 0),
		})

	var shard_n := 36 if is_major else 13
	for i in range(shard_n):
		var ang := (float(i) / float(shard_n)) * TAU + _rng.randf_range(-0.12, 0.12)
		var spd := _rng.randf_range(85.0, (540.0 if is_major else 310.0))
		var pcol := color.lerp(Color(1.0, 0.90, 0.45), _rng.randf_range(0.0, 0.55))
		var kind := KIND_STAR if (i % 5 == 0) else (KIND_EMBER if (i % 3 == 0) else KIND_SHARD)
		var dur := _rng.randf_range(0.45, 1.15) if is_major else _rng.randf_range(0.28, 0.65)
		_add_particle(
			pos + Vector2(_rng.randf_range(-8.0, 8.0), _rng.randf_range(-8.0, 8.0)),
			Vector2(cos(ang) * spd, sin(ang) * spd),
			pcol,
			_rng.randf_range(3.6, 9.0 if is_major else 6.4),
			dur,
			-40.0 if kind == KIND_EMBER else 140.0,
			kind
		)


func spawn_banner(pos: Vector2, text: String, color: Color, font_size: int = 22, duration: float = 1.25) -> void:
	var adj_pos := pos
	for b in _banners:
		var bp: Vector2 = b["pos"]
		if absf(bp.x - adj_pos.x) < 160.0 and absf(bp.y - adj_pos.y) < 26.0:
			adj_pos.y = bp.y - 28.0
	adj_pos.y = maxf(64.0, adj_pos.y)
	_banners.append({
		"pos": adj_pos,
		"text": text,
		"color": color,
		"size": font_size,
		"age": 0.0,
		"dur": duration,
	})


func _add_particle(pos: Vector2, vel: Vector2, col: Color, rad: float, dur: float, grav: float, kind: int) -> void:
	var idx := _p_count
	if idx >= MAX_PARTICLES:
		idx = _rng.randi_range(0, MAX_PARTICLES - 1)
	else:
		_p_count += 1

	_p_pos[idx] = pos
	_p_vel[idx] = vel
	_p_col[idx] = col
	_p_rad[idx] = rad
	_p_rot[idx] = _rng.randf() * TAU
	_p_spin[idx] = _rng.randf_range(-10.0, 10.0)
	_p_age[idx] = 0.0
	_p_dur[idx] = dur
	_p_grav[idx] = grav
	_p_kind[idx] = kind


func _process(delta: float) -> void:
	var dirty := (_p_count > 0)
	var drag := pow(0.28, delta)
	var ember_drag := pow(0.50, delta)

	var i := 0
	while i < _p_count:
		var age := _p_age[i] + delta
		var dur := _p_dur[i]
		if age >= dur:
			var last := _p_count - 1
			if i != last:
				_p_pos[i] = _p_pos[last]
				_p_vel[i] = _p_vel[last]
				_p_col[i] = _p_col[last]
				_p_rad[i] = _p_rad[last]
				_p_rot[i] = _p_rot[last]
				_p_spin[i] = _p_spin[last]
				_p_age[i] = _p_age[last]
				_p_dur[i] = _p_dur[last]
				_p_grav[i] = _p_grav[last]
				_p_kind[i] = _p_kind[last]
			_p_count = last
			continue

		_p_age[i] = age
		var vel := _p_vel[i]
		var rot := _p_rot[i] + _p_spin[i] * delta
		_p_rot[i] = rot
		vel.y += _p_grav[i] * delta
		if _p_kind[i] == KIND_EMBER:
			vel.x += sin(age * 9.0 + rot) * 130.0 * delta
			vel *= ember_drag
		else:
			vel *= drag
		_p_vel[i] = vel
		_p_pos[i] = _p_pos[i] + vel * delta
		i += 1

	var k := _shock_rings.size() - 1
	while k >= 0:
		dirty = true
		var sr: Dictionary = _shock_rings[k]
		var age_r := float(sr["age"]) + delta
		if age_r >= float(sr["dur"]):
			_shock_rings.remove_at(k)
		else:
			sr["age"] = age_r
		k -= 1

	k = _core_flashes.size() - 1
	while k >= 0:
		dirty = true
		var cf: Dictionary = _core_flashes[k]
		var age_f := float(cf["age"]) + delta
		if age_f >= float(cf["dur"]):
			_core_flashes.remove_at(k)
		else:
			cf["age"] = age_f
		k -= 1

	k = _banners.size() - 1
	while k >= 0:
		dirty = true
		var bn: Dictionary = _banners[k]
		var age_b := float(bn["age"]) + delta
		if age_b >= float(bn["dur"]):
			_banners.remove_at(k)
		else:
			bn["age"] = age_b
			bn["pos"] = (bn["pos"] as Vector2) + Vector2(0.0, -38.0 * delta)
		k -= 1

	if dirty:
		queue_redraw()
		_blast_layer.queue_redraw()


func _draw_blasts() -> void:
	for flash in _core_flashes:
		var age := float(flash["age"]) / float(flash["dur"])
		var size := Vector2.ONE * float(flash["rad"]) * (0.54 + 1.82 * sqrt(age))
		var center: Vector2 = flash["pos"]
		_blast_layer.draw_texture_rect(_noise, Rect2(center - size * 0.5, size), false, Color(flash["col"], age))


func _draw() -> void:
	for sr in _shock_rings:
		var age_r := float(sr["age"])
		if age_r < 0.0:
			continue
		var norm_r := age_r / float(sr["dur"])
		var eased := 1.0 - pow(1.0 - norm_r, 3.0)
		var rad_r := lerpf(14.0, float(sr["max_r"]), eased)
		var alpha_r := pow(1.0 - norm_r, 1.65) * 0.82
		var cr: Color = sr["col"]
		var cpos: Vector2 = sr["pos"]
		var w_r := lerpf(5.6, 1.2, norm_r)

		if bool(sr["chromatic"]):
			draw_arc(cpos, rad_r * 1.03, 0.0, TAU, 72, Color(1.75, 0.32, 0.82, alpha_r * 0.55), w_r * 0.75, true)
			draw_arc(cpos, rad_r * 0.97, 0.0, TAU, 72, Color(0.26, 1.65, 1.85, alpha_r * 0.55), w_r * 0.75, true)
		draw_arc(cpos, rad_r, 0.0, TAU, 72, Color(cr.r * 1.8, cr.g * 1.8, cr.b * 1.9, alpha_r), w_r, true)

		if bool(sr.get("inner_halo", false)):
			var rot_p := norm_r * 1.8
			for seg_i in range(4):
				var a0 := rot_p + float(seg_i) * (PI * 0.5)
				draw_arc(cpos, rad_r * 0.82, a0, a0 + PI * 0.32, 18, Color(cr.r * 1.7, cr.g * 1.7, cr.b * 1.8, alpha_r * 0.62), 2.0, true)

	# Keep each texture contiguous so bursts stay batched even when the
	# simulation swap-removes expired sparks from the middle of the pool.
	for kind in 3:
		_draw_particles(kind)
	_draw_banners()


func _draw_particles(kind: int) -> void:
	for i in range(_p_count):
		if _p_kind[i] != kind:
			continue
		var norm_p := _p_age[i] / _p_dur[i]
		var alpha_p := pow(1.0 - norm_p, 1.38)
		var pos := _p_pos[i]
		var cp := _p_col[i]
		var rad := _p_rad[i] * (1.0 - norm_p * 0.45)

		if kind == KIND_EMBER:
			if orb_tex != null:
				var d := rad * 3.8
				draw_texture_rect(orb_tex, Rect2(pos - Vector2(d, d) * 0.5, Vector2(d, d)), false, Color(cp.r * 1.75, cp.g * 1.75, cp.b * 1.85, alpha_p * 0.88))
			else:
				draw_circle(pos, rad, Color(cp.r * 1.7, cp.g * 1.7, cp.b * 1.8, alpha_p * 0.75))
		elif kind == KIND_STAR:
			if flare_tex != null:
				var fs := rad * 4.6
				draw_set_transform(pos, _p_rot[i] * 0.35, Vector2.ONE)
				draw_texture_rect(flare_tex, Rect2(Vector2(-fs, -fs) * 0.5, Vector2(fs, fs)), false, Color(cp.r * 1.9, cp.g * 1.9, cp.b * 2.05, alpha_p * 0.95))
				draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
			else:
				draw_circle(pos, rad * 1.2, Color(cp.r * 1.85, cp.g * 1.85, cp.b * 1.95, alpha_p))
		else:
			var vel := _p_vel[i]
			var spd_sq := vel.length_squared()
			if beam_tex != null and spd_sq > 120.0:
				var dir := vel.normalized()
				var slen := clampf(sqrt(spd_sq) * 0.055 + rad * 1.6, rad * 2.0, 38.0)
				var sw := maxf(3.5, rad * 1.65)
				var mid := pos - dir * (slen * 0.38)
				draw_set_transform(mid, dir.angle(), Vector2.ONE)
				draw_texture_rect(beam_tex, Rect2(Vector2(-slen * 0.5, -sw * 0.5), Vector2(slen, sw)), false, Color(cp.r * 1.85, cp.g * 1.85, cp.b * 1.95, alpha_p))
				draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
			elif flare_tex != null:
				var ss := rad * 2.8
				draw_texture_rect(flare_tex, Rect2(pos - Vector2(ss, ss) * 0.5, Vector2(ss, ss)), false, Color(cp.r * 1.8, cp.g * 1.8, cp.b * 1.9, alpha_p))
			else:
				draw_circle(pos, rad, Color(cp.r * 1.75, cp.g * 1.75, cp.b * 1.85, alpha_p))


func _draw_banners() -> void:
	var font := preload("res://art/fonts/display.tres")
	for bn in _banners:
		var norm_b := float(bn["age"]) / float(bn["dur"])
		var fade := clampf(minf(norm_b * 7.0, pow(1.0 - norm_b, 1.45) * 1.4), 0.0, 1.0)
		var pop := 1.0 + 0.22 * exp(-norm_b * 11.0) * cos(norm_b * 20.0)
		var fsize := int(bn["size"])
		var txt: String = bn["text"]
		var pos_b: Vector2 = bn["pos"]
		var cb: Color = bn["color"]

		var tsz := font.get_string_size(txt, HORIZONTAL_ALIGNMENT_LEFT, -1, fsize)
		draw_set_transform(pos_b, 0.0, Vector2.ONE * pop)
		var dp := Vector2(-tsz.x * 0.5, 0.0)
		draw_string(font, dp + Vector2(2.0, 2.5), txt, HORIZONTAL_ALIGNMENT_LEFT, -1, fsize, Color(0.0, 0.0, 0.05, fade * 0.92))
		draw_string(font, dp, txt, HORIZONTAL_ALIGNMENT_LEFT, -1, fsize, Color(minf(cb.r * 1.35, 1.25), minf(cb.g * 1.35, 1.25), minf(cb.b * 1.4, 1.3), fade))
