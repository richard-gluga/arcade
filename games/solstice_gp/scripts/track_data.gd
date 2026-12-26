class_name TrackData
extends RefCounted

## Closed 3D Catmull-Rom Circuit Builder & Frenet-Ribbon Sampler for SOLSTICE GP
## Supports all 12 World-Tour Circuits defined in `TrackCatalog`, computing smooth
## arc-length tables, elevation, banking, horizontal curvature, tunnels, braking zones,
## normalized 2D radar polylines, and strict geometric non-intersection validation.

const SAMPLE_COUNT: int = 720
const KERB_WIDTH: float = 1.45
const APRON_EXTRA: float = 5.40

var track_id: int = 0
var definition: Dictionary = {}
var track_name: String = "SOLIS HARBOR ROUTE 86"
var short_name: String = "ROUTE 86"
var subtitle: String = ""
var route_num: String = "86"
var biome: String = "riviera"
var control_nodes: Array = []

var total_length: float = 0.0
var start_s: float = 0.0
var sector_splits_s: Array[float] = []
var brake_apex_s: Array[float] = []
var min_elevation: float = 0.0
var max_elevation: float = 0.0
var elevation_span: float = 0.0
var peak_curvature: float = 0.06
var center_xz: Vector2 = Vector2.ZERO

var pts: PackedVector3Array = PackedVector3Array()
var tangents: PackedVector3Array = PackedVector3Array()
var rights: PackedVector3Array = PackedVector3Array()
var normals: PackedVector3Array = PackedVector3Array()
var s_table: PackedFloat32Array = PackedFloat32Array()
var half_widths: PackedFloat32Array = PackedFloat32Array()
var banks: PackedFloat32Array = PackedFloat32Array()
var curvatures: PackedFloat32Array = PackedFloat32Array()
var slopes: PackedFloat32Array = PackedFloat32Array()
var tunnels: PackedFloat32Array = PackedFloat32Array()

var minimap_pts: PackedVector2Array = PackedVector2Array()
var _map_center: Vector2 = Vector2.ZERO
var _map_inv_span: float = 0.002


func _init(p_track_id: int = 0) -> void:
	definition = TrackCatalog.get_track_def(p_track_id)
	track_id = int(definition["id"])
	track_name = str(definition["name"])
	short_name = str(definition["short_name"])
	subtitle = str(definition["subtitle"])
	route_num = str(definition["route_num"])
	biome = str(definition["biome"])
	control_nodes = definition["nodes"]
	_build_tables()


func _build_tables() -> void:
	var n_ctrl := control_nodes.size()
	pts.resize(SAMPLE_COUNT)
	tangents.resize(SAMPLE_COUNT)
	rights.resize(SAMPLE_COUNT)
	normals.resize(SAMPLE_COUNT)
	s_table.resize(SAMPLE_COUNT)
	half_widths.resize(SAMPLE_COUNT)
	banks.resize(SAMPLE_COUNT)
	curvatures.resize(SAMPLE_COUNT)
	slopes.resize(SAMPLE_COUNT)
	tunnels.resize(SAMPLE_COUNT)

	min_elevation = 1e9
	max_elevation = -1e9

	for i in range(SAMPLE_COUNT):
		var u := (float(i) / float(SAMPLE_COUNT)) * float(n_ctrl)
		var seg := int(floorf(u)) % n_ctrl
		var t := u - floorf(u)

		var n0: Array = control_nodes[(seg - 1 + n_ctrl) % n_ctrl]
		var n1: Array = control_nodes[seg]
		var n2: Array = control_nodes[(seg + 1) % n_ctrl]
		var n3: Array = control_nodes[(seg + 2) % n_ctrl]

		var p0 := Vector3(float(n0[0]), float(n0[1]), float(n0[2]))
		var p1 := Vector3(float(n1[0]), float(n1[1]), float(n1[2]))
		var p2 := Vector3(float(n2[0]), float(n2[1]), float(n2[2]))
		var p3 := Vector3(float(n3[0]), float(n3[1]), float(n3[2]))

		var pt := _catmull_rom_v3(p0, p1, p2, p3, t)
		pts[i] = pt
		min_elevation = minf(min_elevation, pt.y)
		max_elevation = maxf(max_elevation, pt.y)

		var bank_deg := _catmull_rom_f(float(n0[3]), float(n1[3]), float(n2[3]), float(n3[3]), t)
		banks[i] = deg_to_rad(bank_deg)
		half_widths[i] = _catmull_rom_f(float(n0[4]), float(n1[4]), float(n2[4]), float(n3[4]), t)
		var sm := t * t * (3.0 - 2.0 * t)
		tunnels[i] = clampf(lerpf(float(n1[5]), float(n2[5]), sm), 0.0, 1.0)

	elevation_span = max_elevation - min_elevation

	var acc_s := 0.0
	for i in range(SAMPLE_COUNT):
		s_table[i] = acc_s
		var nxt := (i + 1) % SAMPLE_COUNT
		var prv := (i - 1 + SAMPLE_COUNT) % SAMPLE_COUNT
		acc_s += pts[i].distance_to(pts[nxt])

		var fwd := (pts[nxt] - pts[prv]).normalized()
		tangents[i] = fwd
		slopes[i] = fwd.y

		var r_flat := fwd.cross(Vector3.UP)
		if r_flat.length_squared() < 1e-6:
			r_flat = Vector3.RIGHT
		else:
			r_flat = r_flat.normalized()
		var u_flat := r_flat.cross(fwd).normalized()

		var b := banks[i]
		var cb := cos(b)
		var sb := sin(b)
		rights[i] = (r_flat * cb - u_flat * sb).normalized()
		normals[i] = (u_flat * cb + r_flat * sb).normalized()

	total_length = acc_s

	peak_curvature = 0.0
	for i in range(SAMPLE_COUNT):
		var prv := (i - 3 + SAMPLE_COUNT) % SAMPLE_COUNT
		var nxt := (i + 3) % SAMPLE_COUNT
		var ds := maxf(0.5, _wrapped_ds(s_table[prv], s_table[nxt]))
		var f0 := Vector2(tangents[prv].x, tangents[prv].z).normalized()
		var f1 := Vector2(tangents[nxt].x, tangents[nxt].z).normalized()
		var d_ang := atan2(f0.x * f1.y - f0.y * f1.x, f0.x * f1.x + f0.y * f1.y)
		curvatures[i] = d_ang / ds
		peak_curvature = maxf(peak_curvature, absf(curvatures[i]))

	var target_grid: Vector3 = definition.get("start_hint", Vector3(0.0, 2.0, 35.0))
	var best_d := 1e9
	var best_idx := 0
	for i in range(SAMPLE_COUNT):
		var d := pts[i].distance_squared_to(target_grid)
		if d < best_d:
			best_d = d
			best_idx = i
	start_s = s_table[best_idx]

	sector_splits_s = [
		wrap_s(start_s + total_length * 0.333),
		wrap_s(start_s + total_length * 0.666),
	]

	brake_apex_s.clear()
	var b_nodes: Array = definition.get("brake_nodes", [3, 9])
	for bn_v in b_nodes:
		var bn_idx := posmod(int(bn_v), n_ctrl)
		var bn_arr: Array = control_nodes[bn_idx]
		var target_apex := Vector3(float(bn_arr[0]), float(bn_arr[1]), float(bn_arr[2]))
		var best_ad := 1e9
		var best_ai := 0
		for i in range(SAMPLE_COUNT):
			var d := pts[i].distance_squared_to(target_apex)
			if d < best_ad:
				best_ad = d
				best_ai = i
		brake_apex_s.append(s_table[best_ai])

	var min_x := 1e9
	var max_x := -1e9
	var min_z := 1e9
	var max_z := -1e9
	for i in range(SAMPLE_COUNT):
		var p := pts[i]
		min_x = minf(min_x, p.x)
		max_x = maxf(max_x, p.x)
		min_z = minf(min_z, p.z)
		max_z = maxf(max_z, p.z)
	_map_center = Vector2((min_x + max_x) * 0.5, (min_z + max_z) * 0.5)
	center_xz = _map_center
	var span := maxf(max_x - min_x, max_z - min_z) * 0.54
	_map_inv_span = 1.0 / maxf(span, 1.0)

	var map_samples := 90
	minimap_pts.resize(map_samples + 1)
	var stride := SAMPLE_COUNT / map_samples
	for m_i in range(map_samples):
		var wp := pts[(m_i * stride) % SAMPLE_COUNT]
		minimap_pts[m_i] = world_to_minimap(wp)
	minimap_pts[map_samples] = minimap_pts[0]


func validate_geometry() -> Dictionary:
	var max_k := 0.0
	var min_seg := 1e9
	var max_tun := 0.0
	for i in range(SAMPLE_COUNT):
		max_k = maxf(max_k, absf(curvatures[i]))
		max_tun = maxf(max_tun, tunnels[i])
		var seg_d := pts[i].distance_to(pts[(i + 1) % SAMPLE_COUNT])
		min_seg = minf(min_seg, seg_d)

	var overlaps := 0
	for i in range(0, SAMPLE_COUNT, 3):
		var pi := pts[i]
		var hwi := half_widths[i]
		for j in range(i + 48, SAMPLE_COUNT, 3):
			if (SAMPLE_COUNT - j + i) < 48:
				continue
			var pj := pts[j]
			var dx := pi.x - pj.x
			var dz := pi.z - pj.z
			var min_clear := hwi + half_widths[j] + APRON_EXTRA * 1.4
			if (dx * dx + dz * dz) < (min_clear * min_clear) and absf(pi.y - pj.y) < 9.5:
				overlaps += 1

	return {
		"ok": (total_length >= 1450.0 and total_length <= 2450.0 and max_k < 0.115 and min_seg > 0.5 and overlaps == 0 and elevation_span >= 12.0 and max_tun > 0.85),
		"length": total_length,
		"max_curv": max_k,
		"min_seg": min_seg,
		"overlaps": overlaps,
		"elev_span": elevation_span,
		"max_tunnel": max_tun,
	}


func world_to_minimap(wp: Vector3) -> Vector2:
	return Vector2((wp.x - _map_center.x) * _map_inv_span, (wp.z - _map_center.y) * _map_inv_span)


func wrap_s(s: float) -> float:
	return fposmod(s, total_length)


func progress_from_start(s: float) -> float:
	return fposmod(s - start_s, total_length)


func _wrapped_ds(s0: float, s1: float) -> float:
	var d := s1 - s0
	if d < 0.0:
		d += total_length
	return d


func sample_at_s(s: float) -> Dictionary:
	var ws := wrap_s(s)
	var approx := clampi(int(floorf((ws / total_length) * float(SAMPLE_COUNT))), 0, SAMPLE_COUNT - 1)
	while approx > 0 and s_table[approx] > ws:
		approx -= 1
	while approx < SAMPLE_COUNT - 1 and s_table[approx + 1] <= ws:
		approx += 1

	var nxt := (approx + 1) % SAMPLE_COUNT
	var s0 := s_table[approx]
	var s1 := s_table[nxt] if nxt > 0 else total_length
	var seg_len := maxf(0.001, s1 - s0)
	var f := clampf((ws - s0) / seg_len, 0.0, 1.0)

	return {
		"pos": pts[approx].lerp(pts[nxt], f),
		"forward": tangents[approx].lerp(tangents[nxt], f).normalized(),
		"right": rights[approx].lerp(rights[nxt], f).normalized(),
		"normal": normals[approx].lerp(normals[nxt], f).normalized(),
		"half_width": lerpf(half_widths[approx], half_widths[nxt], f),
		"bank": lerpf(banks[approx], banks[nxt], f),
		"curvature": lerpf(curvatures[approx], curvatures[nxt], f),
		"slope": lerpf(slopes[approx], slopes[nxt], f),
		"tunnel": lerpf(tunnels[approx], tunnels[nxt], f),
	}


func transform_track_to_world(s: float, lateral: float, height_offset: float = 0.0) -> Vector3:
	var smp := sample_at_s(s)
	var p: Vector3 = smp["pos"]
	var r: Vector3 = smp["right"]
	var n: Vector3 = smp["normal"]
	return p + r * lateral + n * height_offset


static func _catmull_rom_v3(p0: Vector3, p1: Vector3, p2: Vector3, p3: Vector3, t: float) -> Vector3:
	var t2 := t * t
	var t3 := t2 * t
	return 0.5 * (
		(2.0 * p1)
		+ (-p0 + p2) * t
		+ (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * t2
		+ (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * t3
	)


static func _catmull_rom_f(v0: float, v1: float, v2: float, v3: float, t: float) -> float:
	var t2 := t * t
	var t3 := t2 * t
	return 0.5 * (
		(2.0 * v1)
		+ (-v0 + v2) * t
		+ (2.0 * v0 - 5.0 * v1 + 4.0 * v2 - v3) * t2
		+ (-v0 + 3.0 * v1 - 3.0 * v2 + v3) * t3
	)
