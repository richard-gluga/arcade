class_name VfxManager
extends Node2D

## One bounded pool shared by rotations, hard drops, clears and celebrations.
const MAX_PARTICLES := 360
const LIMITS := [MAX_PARTICLES, 240, 152, 80]
const SPARKS := preload("res://art/sparks.svg")
const FONT := preload("res://art/fonts/display.tres")
var reduced_motion := false
var _detail := 0
var _limit := MAX_PARTICLES
const KIND_SHARD: int = 0
const KIND_WISP: int = 1
const KIND_STAR: int = 2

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


var _drop_trails: Array[Dictionary] = []
var _laser_beams: Array[Dictionary] = []
var _shock_rings: Array[Dictionary] = []
var _rail_surges: Array[Dictionary] = []
var _banners: Array[Dictionary] = []
const FINALE_SECONDS := 2.0
var finale_age := FINALE_SECONDS
var on_results := false
var _rim := PackedVector2Array([Vector2(-161, -48), Vector2(-138, -72), Vector2(138, -72),
		Vector2(161, -48), Vector2(161, 48), Vector2(138, 72), Vector2(-138, 72),
		Vector2(-161, 48), Vector2(-161, -48)])
var _glint := PackedVector2Array([Vector2(0, -1.6), Vector2(.6, 0), Vector2(0, 1.6), Vector2(-.6, 0)])
var _headline := ""
var _caption := ""
var _payout := ""
var _rng: RandomNumberGenerator = RandomNumberGenerator.new()

var _poly8_pts: PackedVector2Array = PackedVector2Array()
var _poly12_pts: PackedVector2Array = PackedVector2Array()


func _ready() -> void:
	_rng.randomize()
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

	_poly8_pts.resize(9)
	_poly12_pts.resize(13)


func set_detail(tier: int) -> void:
	_detail = tier
	_limit = LIMITS[tier]
	_p_count = mini(_p_count, _limit)
	queue_redraw()


func clear_all() -> void:
	_p_count = 0
	_drop_trails.clear()
	_laser_beams.clear()
	_shock_rings.clear()
	_rail_surges.clear()
	_banners.clear()
	finale_age = FINALE_SECONDS
	queue_redraw()


func spawn_rotation_sparks(center: Vector2, radius: float, clockwise: bool, is_wall_kick: bool, color: Color) -> void:
	if reduced_motion:
		return
	var count := 12 if is_wall_kick else 6
	var dir_sign := 1.0 if clockwise else -1.0
	for i in range(count):
		var ang := (float(i) / float(count)) * TAU + _rng.randf_range(-0.2, 0.2)
		var radial := Vector2.RIGHT.rotated(ang)
		var tangent := Vector2(-radial.y, radial.x) * dir_sign
		var pos := center + radial * (radius * _rng.randf_range(0.55, 1.05))
		var vel := tangent * _rng.randf_range(85.0, 185.0) + radial * _rng.randf_range(25.0, 75.0)
		var kind := KIND_STAR if (i % 2 == 0 or is_wall_kick) else KIND_WISP
		_add_particle(pos, vel, color, _rng.randf_range(2.6, 5.2), _rng.randf_range(0.24, 0.46), -35.0, kind)


func spawn_rail_surge(board_origin: Vector2, board_size: Vector2, start_y: float, color: Color, strength: float = 1.0) -> void:
	if reduced_motion:
		return
	var clamped_y := clampf(start_y, board_origin.y + 40.0, board_origin.y + board_size.y)
	_rail_surges.append({
		"left_x": board_origin.x,
		"right_x": board_origin.x + board_size.x,
		"top_y": board_origin.y,
		"start_y": clamped_y,
		"color": color,
		"strength": strength,
		"age": 0.0,
		"dur": 0.42,
	})


func spawn_hard_drop_trail(board_origin: Vector2, board_size: Vector2, cell_size: float, buffer_rows: int, from_y: int, to_y: int, color: Color, cells: Array) -> void:
	if reduced_motion:
		return
	var dist_rows := maxi(to_y - from_y, 1)
	var max_bot_py := board_origin.y
	for wc in cells:
		var c: Vector2i = wc
		var vis_to_y := float(c.y - buffer_rows)
		var vis_from_y := float(c.y - dist_rows - buffer_rows)
		if vis_to_y < -0.5:
			continue
		var px := board_origin.x + float(c.x) * cell_size
		var top_py := board_origin.y + maxf(0.0, vis_from_y) * cell_size
		var bot_py := board_origin.y + (vis_to_y + 1.0) * cell_size
		max_bot_py = maxf(max_bot_py, bot_py)
		if bot_py > top_py:
			_drop_trails.append({
				"rect": Rect2(px + 2.5, top_py, cell_size - 5.0, bot_py - top_py),
				"color": color,
				"age": 0.0,
				"dur": 0.26,
			})
		var spark_pos := Vector2(px + cell_size * 0.5, bot_py - 4.0)
		for i in range(3):
			_add_particle(
				spark_pos,
				Vector2(_rng.randf_range(-175.0, 175.0), _rng.randf_range(-220.0, -45.0)),
				color,
				_rng.randf_range(2.6, 5.2),
				_rng.randf_range(0.24, 0.45),
				360.0,
				KIND_SHARD
			)
		_add_particle(
			spark_pos + Vector2(_rng.randf_range(-10.0, 10.0), -6.0),
			Vector2(_rng.randf_range(-35.0, 35.0), _rng.randf_range(-95.0, -40.0)),
			color,
			_rng.randf_range(3.0, 5.4),
			_rng.randf_range(0.50, 0.85),
			-55.0,
			KIND_WISP
		)
	spawn_rail_surge(board_origin, board_size, max_bot_py, color, 0.65)


func spawn_lock_sparks(board_origin: Vector2, cell_size: float, buffer_rows: int, color: Color, cells: Array) -> void:
	if reduced_motion:
		return
	for wc in cells:
		var c: Vector2i = wc
		var vr := c.y - buffer_rows
		if vr < 0:
			continue
		var center := board_origin + Vector2((float(c.x) + 0.5) * cell_size, (float(vr) + 0.5) * cell_size)
		for i in range(2):
			var ang := _rng.randf() * TAU
			_add_particle(
				center + Vector2.RIGHT.rotated(ang) * (cell_size * 0.36),
				Vector2.RIGHT.rotated(ang) * _rng.randf_range(30.0, 88.0),
				color,
				_rng.randf_range(2.2, 4.2),
				_rng.randf_range(0.22, 0.40),
				-30.0,
				KIND_STAR if i == 0 else KIND_WISP
			)


func spawn_line_clear_explosion(board_origin: Vector2, board_size: Vector2, cell_size: float, buffer_rows: int, event: Dictionary, accent_color: Color, payout: String) -> void:
	var rows: Array = event.get("rows", [])
	var cells: Array = event.get("cells", [])
	var count: int = int(event.get("count", 0))
	var is_tspin: bool = int(event.get("tspin", 0)) > 0

	var sum_y := 0.0
	var vis_row_count := 0
	for r_val in rows:
		var vr := int(r_val) - buffer_rows
		if vr < 0:
			continue
		var py := board_origin.y + (float(vr) + 0.5) * cell_size
		sum_y += py
		vis_row_count += 1
		_laser_beams.append({
			"y": py,
			"x": board_origin.x,
			"w": board_size.x,
			"h": cell_size,
			"color": Color(1.0, 0.92, 0.45) if (count >= 4 or is_tspin) else accent_color,
			"age": 0.0,
			"dur": 0.32 + float(count) * 0.045,
		})

	var shards_per_cell: int = [5, 3, 2, 1][_detail]
	for entry in cells:
		if reduced_motion:
			break
		var d: Dictionary = entry
		var g: Vector2i = d["grid"]
		var p_type: int = int(d["type"])
		var vr2 := g.y - buffer_rows
		if vr2 < 0:
			continue
		var col := TetrominoData.get_color(p_type, 0.55)
		var cell_center := board_origin + Vector2((float(g.x) + 0.5) * cell_size, (float(vr2) + 0.5) * cell_size)
		var horiz_bias := ((float(g.x) - 4.5) / 4.5) * 220.0

		for i in range(shards_per_cell):
			var ang := _rng.randf() * TAU
			var spd := _rng.randf_range(95.0, 410.0 + float(count) * 55.0)
			var vel := Vector2(cos(ang) * spd + horiz_bias, sin(ang) * spd - _rng.randf_range(40.0, 165.0))
			_add_particle(
				cell_center + Vector2(_rng.randf_range(-12.0, 12.0), _rng.randf_range(-12.0, 12.0)),
				vel,
				col,
				_rng.randf_range(3.2, 7.8),
				_rng.randf_range(0.45, 0.95),
				310.0,
				KIND_SHARD
			)

		for w_i in (2 if _detail == 0 else 1):
			_add_particle(
				cell_center + Vector2(_rng.randf_range(-14.0, 14.0), _rng.randf_range(-10.0, 10.0)),
				Vector2(_rng.randf_range(-65.0, 65.0) + horiz_bias * 0.2, _rng.randf_range(-165.0, -55.0)),
				col.lerp(accent_color, 0.35),
				_rng.randf_range(3.5, 7.2),
				_rng.randf_range(0.85, 1.55),
				-68.0,
				KIND_WISP
			)

		for s_i in (1 if _detail < 2 else 0):
			_add_particle(
				cell_center + Vector2(_rng.randf_range(-15.0, 15.0), _rng.randf_range(-8.0, 8.0)),
				Vector2(horiz_bias * 0.45 + _rng.randf_range(-80.0, 80.0), _rng.randf_range(-90.0, 60.0)),
				Color(1.0, 0.97, 0.90).lerp(col, 0.4),
				_rng.randf_range(5.0, 9.5),
				_rng.randf_range(0.32, 0.68),
				0.0,
				KIND_STAR
			)

	var epic_center := Vector2(
		board_origin.x + board_size.x * 0.5,
		(sum_y / float(vis_row_count)) if vis_row_count > 0 else (board_origin.y + board_size.y * 0.5)
	)

	var burst_col := Color(1.0, 0.88, 0.35) if (count >= 4 or is_tspin) else accent_color

	spawn_rail_surge(board_origin, board_size, epic_center.y, burst_col, 1.0 + float(count) * 0.2)

	var ring_count := 0 if reduced_motion else mini(2,clampi(count, 1, 4 - _detail))
	for r_i in range(ring_count):
		_shock_rings.append({
			"pos": epic_center,
			"max_r": 255.0 + float(count) * 90.0 + float(r_i) * 58.0,
			"color": burst_col,
			"age": -float(r_i) * 0.055,
			"dur": 0.62 + float(r_i) * 0.08,
			"chromatic": (count >= 2 or is_tspin),
			"sides": (12 if (count >= 4 or is_tspin) else (8 if count >= 2 else 0)) if r_i == 0 else 0,
		})

	var main_label: String = str(event.get("label", ""))
	var b2b: bool = bool(event.get("b2b", false))
	var pc: bool = bool(event.get("perfect_clear", false))

	if count >= 4 or pc:
		# Give the big clear a dedicated space above rank and unlock notices.
		finale_age = 0.
		_headline = main_label if count >= 4 else "PERFECT"
		_caption = "PERFECT CLEAR" if pc else "%d LINES" % count
		if count < 4:
			_caption = main_label
		if b2b:
			_caption += "   •   B2B ×1.5"
		_payout = payout
	elif not main_label.is_empty():
		var col_main := Color(1.0, 0.90, 0.30) if is_tspin else Color(0.42, 0.96, 1.0)
		spawn_banner("%s  %s" % [main_label, payout], col_main, 30 if is_tspin else 26, 1.28)
		if b2b:
			spawn_banner("BACK-TO-BACK ×1.5", Color(1.0, 0.45, 0.92), 20, 1.18)


func spawn_overdrive_burst(center: Vector2) -> void:
	for i in (0 if reduced_motion else maxi(1, 2 - _detail)):
		_shock_rings.append({
			"pos": center,
			"max_r": 480.0 + float(i) * 115.0,
			"color": Color(1.0, 0.84, 0.34),
			"age": -float(i) * 0.065,
			"dur": 0.82,
			"chromatic": true,
			"sides": 12 if i == 0 else (8 if i == 1 else 0),
		})
	var sparks := 84 - 20 * _detail
	for i in (0 if reduced_motion else sparks):
		var ang := (float(i) / sparks) * TAU + _rng.randf_range(-0.04, 0.04)
		var spd := _rng.randf_range(140.0, 540.0)
		var kind := KIND_STAR if (i % 3 == 0) else (KIND_WISP if (i % 3 == 1) else KIND_SHARD)
		var grav := -55.0 if kind == KIND_WISP else 65.0
		_add_particle(center, Vector2.RIGHT.rotated(ang) * spd, Color(1.0, 0.84, 0.36), _rng.randf_range(4.2, 8.8), _rng.randf_range(0.60, 1.25), grav, kind)
	spawn_banner("✦ FLOW OVERDRIVE ✦", Color(1.0, 0.88, 0.35), 34, 1.60)


func spawn_stage_sparks(center: Vector2, accent: Color) -> void:
	for i in (0 if reduced_motion else maxi(1, 2 - _detail)):
		_shock_rings.append({
			"pos": center,
			"max_r": 520.0 + float(i) * 120.0,
			"color": accent,
			"age": -float(i) * 0.06,
			"dur": 0.90,
			"chromatic": true,
			"sides": 12,
		})
	var sparks := 96 - 20 * _detail
	for i in (0 if reduced_motion else sparks):
		var ang := (float(i) / sparks) * TAU + _rng.randf_range(-0.05, 0.05)
		var spd := _rng.randf_range(130.0, 520.0)
		var kind := KIND_STAR if (i % 2 == 0) else KIND_WISP
		_add_particle(center, Vector2.RIGHT.rotated(ang) * spd, accent.lerp(Color(1.0, 0.90, 0.38), 0.45), _rng.randf_range(4.2, 9.0), _rng.randf_range(0.75, 1.45), -45.0, kind)


func spawn_zen_purify_wave(board_origin: Vector2, board_size: Vector2, cell_size: float, buffer_rows: int, purified_cells: Array, accent: Color) -> void:
	spawn_banner("✦ ZEN HARMONY WAVE ✦", accent, 28, 1.65)
	if reduced_motion:
		return
	var center := board_origin + Vector2(board_size.x * 0.5, board_size.y * 0.72)
	for entry in purified_cells:
		var d: Dictionary = entry
		var g: Vector2i = d["grid"]
		var p_type: int = int(d["type"])
		var vr := g.y - buffer_rows
		if vr < 0:
			continue
		var col := TetrominoData.get_color(p_type, 0.5).lerp(accent, 0.35)
		var pos := board_origin + Vector2((float(g.x) + 0.5) * cell_size, (float(vr) + 0.5) * cell_size)
		for i in (4 - _detail):
			_add_particle(
				pos + Vector2(_rng.randf_range(-12.0, 12.0), _rng.randf_range(-12.0, 12.0)),
				Vector2(_rng.randf_range(-75.0, 75.0), _rng.randf_range(-210.0, -70.0)),
				col,
				_rng.randf_range(3.8, 7.6),
				_rng.randf_range(0.9, 1.65),
				-70.0,
				KIND_WISP if i < 3 else KIND_STAR
			)
	_shock_rings.append({
		"pos": center,
		"max_r": 420.0,
		"color": accent,
		"age": 0.0,
		"dur": 0.85,
		"chromatic": true,
		"sides": 8,
	})


func spawn_banner(text: String, color: Color, font_size: int = 26, duration: float = 1.2) -> void:
	if _banners.size() >= 4:
		_banners.pop_front()
	font_size = clampi(font_size, 23, 30)
	var width := FONT.get_string_size(text, HORIZONTAL_ALIGNMENT_LEFT, -1, font_size).x
	_banners.append({
		"width": width,
		"scale": minf(1, 316.0 / maxf(1, width)),
		"text": text,
		"color": color,
		"size": font_size,
		"age": 0.0,
		"dur": duration,
	})


func _add_particle(pos: Vector2, vel: Vector2, color: Color, radius: float, dur: float, gravity: float, kind: int = KIND_SHARD) -> void:
	var idx := _p_count
	if idx >= _limit:
		idx = _rng.randi_range(0, _limit - 1)
	else:
		_p_count += 1

	_p_pos[idx] = pos
	_p_vel[idx] = vel
	_p_col[idx] = color
	_p_rad[idx] = radius
	_p_rot[idx] = _rng.randf() * TAU
	_p_spin[idx] = _rng.randf_range(-9.5, 9.5)
	_p_age[idx] = 0.0
	_p_dur[idx] = dur
	_p_grav[idx] = gravity
	_p_kind[idx] = kind


func _process(delta: float) -> void:
	var dirty := (_p_count > 0)
	if finale_age < FINALE_SECONDS:
		finale_age = minf(FINALE_SECONDS, finale_age + delta)
		dirty = true
	var drag := pow(0.32, delta)
	var wisp_drag := pow(0.55, delta)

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
		var kind := _p_kind[i]
		var rot := _p_rot[i] + _p_spin[i] * delta
		_p_rot[i] = rot

		vel.y += _p_grav[i] * delta
		if kind == KIND_WISP:
			vel.x += sin(age * 7.5 + rot) * 125.0 * delta
			vel *= wisp_drag
		else:
			vel *= drag

		_p_vel[i] = vel
		_p_pos[i] = _p_pos[i] + vel * delta
		i += 1

	var k := _drop_trails.size() - 1
	while k >= 0:
		dirty = true
		var t: Dictionary = _drop_trails[k]
		var age_t: float = float(t["age"]) + delta
		if age_t >= float(t["dur"]):
			_drop_trails.remove_at(k)
		else:
			t["age"] = age_t
		k -= 1

	k = _laser_beams.size() - 1
	while k >= 0:
		dirty = true
		var b: Dictionary = _laser_beams[k]
		var age_b: float = float(b["age"]) + delta
		if age_b >= float(b["dur"]):
			_laser_beams.remove_at(k)
		else:
			b["age"] = age_b
		k -= 1

	k = _shock_rings.size() - 1
	while k >= 0:
		dirty = true
		var sr: Dictionary = _shock_rings[k]
		var age_r: float = float(sr["age"]) + delta
		if age_r >= float(sr["dur"]):
			_shock_rings.remove_at(k)
		else:
			sr["age"] = age_r
		k -= 1

	k = _rail_surges.size() - 1
	while k >= 0:
		dirty = true
		var rs: Dictionary = _rail_surges[k]
		var age_s: float = float(rs["age"]) + delta
		if age_s >= float(rs["dur"]):
			_rail_surges.remove_at(k)
		else:
			rs["age"] = age_s
		k -= 1

	k = _banners.size() - 1
	while k >= 0:
		dirty = true
		var bn: Dictionary = _banners[k]
		var age_bn: float = float(bn["age"]) + delta
		if age_bn >= float(bn["dur"]):
			_banners.remove_at(k)
		else:
			bn["age"] = age_bn
		k -= 1

	if dirty:
		queue_redraw()


func _draw() -> void:
	if on_results:
		if finale_age < FINALE_SECONDS:
			_draw_finale(Vector2(get_viewport_rect().size.x * .5, 106.) - position)
		return
	for t in _drop_trails:
		var d: Dictionary = t
		var k := 1.0 - float(d["age"]) / float(d["dur"])
		var r: Rect2 = d["rect"]
		var c: Color = d["color"]
		var shrink_x := (1.0 - k) * r.size.x * 0.36
		var draw_r := Rect2(r.position.x + shrink_x, r.position.y, r.size.x - shrink_x * 2.0, r.size.y)
		draw_rect(draw_r, Color(c.r * 1.45, c.g * 1.45, c.b * 1.45, k * k * 0.23), true)
		var core_r := Rect2(draw_r.position.x + draw_r.size.x * 0.3, draw_r.position.y, draw_r.size.x * 0.4, draw_r.size.y)
		draw_rect(core_r, Color(1.5, 1.5, 1.6, k * k * 0.30), true)

	for rs in _rail_surges:
		var ds: Dictionary = rs
		var norm_s := float(ds["age"]) / float(ds["dur"])
		var fade_s := pow(1.0 - norm_s, 1.4) * float(ds["strength"])
		var cur_y := lerpf(float(ds["start_y"]), float(ds["top_y"]), 1.0 - pow(1.0 - norm_s, 2.2))
		var seg_h := 75.0 * (1.0 - norm_s * 0.4)
		var cs: Color = ds["color"]
		var pulse_col := Color(cs.r * 1.7, cs.g * 1.7, cs.b * 1.7, clampf(fade_s * 0.85, 0.0, 1.0))
		var lx := float(ds["left_x"])
		var rx := float(ds["right_x"])
		var bot_seg := minf(float(ds["start_y"]), cur_y + seg_h)
		if bot_seg > cur_y:
			draw_line(Vector2(lx, cur_y), Vector2(lx, bot_seg), pulse_col, 4.5, true)
			draw_line(Vector2(rx, cur_y), Vector2(rx, bot_seg), pulse_col, 4.5, true)

	for b in _laser_beams:
		var d2: Dictionary = b
		var norm := float(d2["age"]) / float(d2["dur"])
		var k2 := 1.0 - norm
		var c2: Color = d2["color"]
		var h := float(d2["h"]) * (0.24 + 1.12 * sin(norm * PI))
		var bx := float(d2["x"]) - 22.0 * norm
		var bw := float(d2["w"]) + 44.0 * norm
		var by := float(d2["y"])
		draw_rect(Rect2(bx, by - h * 0.5, bw, h), Color(c2.r * 1.55, c2.g * 1.55, c2.b * 1.55, k2 * 0.19), true)
		draw_rect(Rect2(bx, by - h * 0.08, bw, h * 0.16), Color(1.9, 1.9, 2.0, k2 * .42), true)

	for sr in _shock_rings:
		var d3: Dictionary = sr
		var age_r := float(d3["age"])
		if age_r < 0.0:
			continue
		var norm_r := age_r / float(d3["dur"])
		var eased := 1.0 - pow(1.0 - norm_r, 3.0)
		var radius := lerpf(18.0, float(d3["max_r"]), eased)
		var alpha_r := pow(1.0 - norm_r, 1.75) * 0.42
		var c3: Color = d3["color"]
		var center_r: Vector2 = d3["pos"]
		var width_r := lerpf(5.2, 1.2, norm_r)

		if _detail < 2 and bool(d3.get("chromatic", false)):
			draw_arc(center_r, radius * 1.025, 0.0, TAU, 64, Color(1.5, 0.35, 0.78, alpha_r * 0.52), width_r * 0.75, true)
			draw_arc(center_r, radius * 0.975, 0.0, TAU, 64, Color(0.28, 1.45, 1.55, alpha_r * 0.52), width_r * 0.75, true)

		draw_arc(center_r, radius, 0.0, TAU, 64, Color(c3.r * 1.55, c3.g * 1.55, c3.b * 1.55, alpha_r), width_r, true)

		var sides := int(d3.get("sides", 0))
		if _detail < 2 and (sides == 8 or sides == 12):
			var poly_r := radius * 0.86
			var rot_p := norm_r * 0.85
			var buf := _poly12_pts if sides == 12 else _poly8_pts
			for s_i in range(sides + 1):
				var a_p := rot_p + (float(s_i % sides) / float(sides)) * TAU
				buf[s_i] = center_r + Vector2(cos(a_p), sin(a_p)) * poly_r
			draw_polyline(buf, Color(c3.r * 1.45, c3.g * 1.45, c3.b * 1.55, alpha_r * 0.58), 1.6, true)

	for i in _p_count:
		var left := 1.0 - _p_age[i] / _p_dur[i]
		var size := _p_rad[i] * (2.0 + 2.0 * left)
		var rect := Rect2(_p_pos[i] - Vector2.ONE * size * .5, Vector2.ONE * size)
		var tint := _p_col[i].lerp(Color.WHITE, .20)
		draw_texture_rect_region(SPARKS, rect, Rect2(_p_kind[i] * 64, 0, 64, 64), Color(tint, left * .90))

	# Keep celebrations clear of the stack, spawn area and landing guide.
	var center_x := get_viewport_rect().size.x * .5 - 405 - position.x
	var finale := finale_age < FINALE_SECONDS
	if finale:
		_draw_finale(Vector2(center_x, 326 - position.y))
	var visible_count := mini(3 if finale else 4, _banners.size())
	for i in visible_count:
		var entry := _banners[_banners.size() - visible_count + i]
		var alpha := clampf((entry.dur - entry.age) * 4.0, 0.0, 1.0)
		var y: float = 539 - i * 52 - position.y + (0. if reduced_motion else 8 * maxf(0, 1 - entry.age * 10))
		var tint: Color = entry.color
		draw_rect(Rect2(center_x - 161, y - 23, 322, 46), Color(.02, .05, .12, .92 * alpha))
		draw_rect(Rect2(center_x - 161, y - 23, 3, 46), Color(tint, alpha))
		draw_set_transform(Vector2(center_x, y), 0, Vector2.ONE * entry.scale)
		draw_string(FONT, Vector2(-entry.width * .5, entry.size * .32), entry.text,
				HORIZONTAL_ALIGNMENT_LEFT, -1, entry.size, Color(tint.lerp(Color.WHITE, .22), alpha))
		draw_set_transform(Vector2.ZERO)


func _draw_finale(center: Vector2) -> void:
	var fade := minf(1., (FINALE_SECONDS - finale_age) * 3.)
	var gold := Color(1., .81, .36, fade)
	var pearl := Color(1., .99, .92, fade)
	var blue := Color(.33, .96, 1., fade)
	var pop := 1.0 if reduced_motion else 1. + .09 * sin(finale_age * 21.) * exp(-finale_age * 9.)
	draw_set_transform(center, 0., Vector2.ONE * pop)
	# A faceted medal with four glints that light in sequence.
	draw_colored_polygon(_rim, Color(.018, .032, .105, .96 * fade))
	draw_polyline(_rim, Color(gold, .24 * fade), 8., true)
	draw_polyline(_rim, gold, 2., true)
	for side: int in [-1, 1]:
		draw_line(Vector2(58 * side, 22), Vector2(137 * side, 22), Color(blue, .5 * fade), 1.)
		for i in 2:
			var t := finale_age - (side + 1 + i) * .065
			var flash := 0. if reduced_motion else exp(-absf(t - .12) * 12.)
			var x := (101 + 31 * i) * side
			var r := (14. - i * 5.) * (1. + .65 * flash)
			var tint := blue if i else gold
			draw_set_transform(center + Vector2(x, -5) * pop, 0., Vector2.ONE * (pop * r))
			draw_colored_polygon(_glint, tint.lerp(pearl, flash))
		draw_set_transform(center, 0., Vector2.ONE * pop)
	draw_string(FONT, Vector2(-150, -41), _caption, HORIZONTAL_ALIGNMENT_CENTER, 300, 21, blue)
	var size := 61 if _headline.length() <= 4 else 44
	draw_string(FONT, Vector2(-150, 16), _headline, HORIZONTAL_ALIGNMENT_CENTER, 300, size, Color(.77, .31, .07, fade))
	draw_string(FONT, Vector2(-150, 13), _headline, HORIZONTAL_ALIGNMENT_CENTER, 300, size, gold)
	draw_string(FONT, Vector2(-150, 60), _payout, HORIZONTAL_ALIGNMENT_CENTER, 300, 40, pearl)
	draw_set_transform(Vector2.ZERO)
