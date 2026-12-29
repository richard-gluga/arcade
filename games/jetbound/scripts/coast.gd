extends "res://scripts/ink.gd"

const HEADLAND = preload("res://art/headland.svg")
const BANK = preload("res://art/bank.svg")
const FLOWER = preload("res://art/flower.svg")
const FAN = preload("res://art/fan.svg")
const ARCH_RADIUS = 250.0
var turf := make_turf()


# Wrap a shallow crop of the actual bank round the wheel path. A narrow seam
# of turf survives under the overhang, thickening into soil at the foot.
func make_turf() -> ArrayMesh:
	var vertices := PackedVector2Array()
	var uv := PackedVector2Array()
	const STEPS := 160
	for i in STEPS + 1:
		var f := float(i) / STEPS
		var normal := Vector2.DOWN.rotated(TAU * f)
		var width := 24 + 36 * smoothstep(-0.65, 0.97, normal.y) + 4 * sin(f * TAU * 9)
		for depth: float in [0.0, width]:
			vertices.append(normal * (ARCH_RADIUS + depth))
			uv.append(Vector2(f * 1.56, (depth + 0.6) / 1024.0))
	var channels := []
	channels.resize(Mesh.ARRAY_MAX)
	channels[Mesh.ARRAY_VERTEX] = vertices
	channels[Mesh.ARRAY_TEX_UV] = uv
	var mesh := ArrayMesh.new()
	mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLE_STRIP, channels)
	return mesh


const PALM = preload("res://art/palm.svg")
const CREEPER = preload("res://art/creeper.svg")
const SPRIG = preload("res://art/sprig.svg")
const SUNSET = Color("ffb2c4")
var tide_time := 0.0
var evening := false
var sunlight := Color.WHITE


func breeze(x: float) -> float:
	return sin(x * 0.012 - tide_time * 2.7) * 0.057 + sin(x * 0.036 - tide_time * 4.1) * 0.024


# Root all foliage at the soil line. Short wind waves travel across the stage.
func plant(
	tex: Texture2D,
	root: Vector2,
	dimensions: Vector2,
	phase: float,
	lean := 0.0,
	weight := 1.0,
	shade := Color.WHITE
):
	draw_set_transform(root, lean + breeze(phase) * weight, dimensions.sign())
	sprite(tex, Vector2(0, -absf(dimensions.y) * 0.46), dimensions.abs(), shade * sunlight)
	draw_set_transform(Vector2.ZERO)


func garden(root: Vector2, scale: float, seed_id: int, lean := 0.0):
	var variant := posmod(seed_id, 5)
	var phase := seed_id * 167.0
	if variant != 1:
		plant(FAN, root, Vector2(196, 107) * scale, phase, lean, 0.64)
	if variant == 1 or variant == 2:
		plant(SPRIG, root + Vector2(-13, -6) * scale, Vector2(138, 104) * scale, phase + 43, lean - 0.12, 1.6)
	if variant == 0 or variant == 3:
		var tint := Color("ffdaff") if evening else Color.WHITE
		plant(FLOWER, root + Vector2(-25, -44) * scale, Vector2(66, 76) * scale, phase + 9, lean, 1.45, tint)
		if variant == 0:
			plant(FLOWER, root + Vector2(29, -31) * scale, Vector2(50, 58) * scale, phase + 84, 0.34, 1.8, tint)


func ivy(root: Vector2, scale: float, seed_id: int):
	draw_set_transform(root, breeze(seed_id * 181.0) * 0.48)
	sprite(CREEPER, Vector2(0, 72) * scale, Vector2(112, 158) * scale, sunlight)
	draw_set_transform(Vector2.ZERO)


func arch(center: Vector2, ring: Vector2, index: int):
	var k := ring.y / ARCH_RADIUS
	var side := -1.0 if index % 2 else 1.0
	var dims := Vector2(side * k, k)
	var seed_id := index + (3 if evening else 0)
	if index == 2 or (index == 1 and evening):
		# Windswept trees on the far shoulder of the taller arches.
		plant(
			PALM,
			center + Vector2(-221, -211) * dims,
			Vector2(-201 * side, 211) * k,
			ring.x,
			side * -0.32,
			0.3,
			Color("9db7cf")
		)
	if index == 1 and not evening:
		beacon(center + Vector2(-334, -106) * dims, 0.86 * k)
	draw_set_transform(center, 0, dims)
	sprite(HEADLAND, Vector2(0, -70), Vector2(1080, 700), sunlight)
	draw_mesh(turf, BANK, Transform2D.IDENTITY, sunlight)
	draw_set_transform(Vector2.ZERO)
	# The lip of the falls sits on the outcrop, outside the running surface.
	if index % 2 == 0 or (evening and index == 3):
		falls(center + Vector2(-338, -103) * dims, Vector2(-76, 357) * dims, 64 * k, seed_id)
	else:
		falls(center + Vector2(331, -94) * dims, Vector2(90, 346) * dims, 43 * k, seed_id)
	for ledge in [
		Vector2(-237, -257), Vector2(196, -299), Vector2(343, -107), Vector2(363, 32), Vector2(-323, -102)
	]:
		var width := 0.54 + 0.14 * sin(ledge.x + index)
		ivy(center + ledge * dims, width * k, seed_id)
	if evening and index in [0, 2]:
		beacon(center + Vector2(-317, -112) * dims, 0.84 * k)
	elif seed_id % 2 == 0:
		plant(PALM, center + Vector2(-326, -122) * dims, Vector2(-218 * side, 226) * k, ring.x, -side * 0.05, 0.32)
	else:
		plant(PALM, center + Vector2(369, 20) * dims, Vector2(216 * side, 224) * k, ring.x, side * 0.12, 0.4)
	garden(center + Vector2(-211, -286) * dims, 0.61 * k, seed_id + 3)
	garden(center + Vector2(-312, -108) * dims, 0.66 * k, seed_id + 4)
	garden(center + Vector2(327, -101) * dims, 0.67 * k, seed_id + 2)
	garden(center + Vector2(106, -365) * dims, 0.65 * k, seed_id + 6)
	garden(center + Vector2(-48, -344) * dims, 0.45 * k, seed_id + 9)
	garden(center + Vector2(354, 31) * dims, 0.81 * k, seed_id + 1)
	garden(center + Vector2(-288, 258) * dims, 1.16 * k, seed_id)
	garden(center + Vector2(350, 261) * dims, 1.32 * k, seed_id + 1)
	ivy(center + Vector2(-367, 61) * dims, 0.67 * k, seed_id + 11)
	ivy(center + Vector2(84, -342) * dims, 0.37 * k, seed_id + 4)


func falls(lip: Vector2, flow: Vector2, width: float, seed_id: int):
	var tint := Color("ffbdcf") if evening else Color.WHITE
	var outline := PackedVector2Array()
	var left := PackedVector2Array()
	var middle := PackedVector2Array()
	var right := PackedVector2Array()
	var x := Vector2.RIGHT * width
	for i in 17:
		var f := i / 16.0
		var p := lip + Vector2(flow.x * (1 - (1 - f) * (1 - f) * (1 - f)), flow.y * f)
		var half_width := x * (0.43 + f * f * 0.34)
		left.append(p - half_width)
		right.append(p + half_width)
		middle.append(p)
	outline.append_array(left)
	right.reverse()
	outline.append_array(right)
	right.reverse()
	polygon(outline, Color("1b93bc") * tint)
	line(middle, Color("39e0ed") * tint, width * 0.59)
	var thread := PackedVector2Array()
	for i in middle.size():
		thread.append(middle[i].lerp(left[i], 0.37 + 0.12 * sin(i * 0.75 - tide_time * 6)))
	line(thread, Color("c4ffff") * tint, width * 0.11)
	line(left, Color("86faff") * tint, width * 0.16)
	line(right, Color("7ac9ee") * tint, width * 0.11)
	for i in 15:
		var f := fposmod(i * 0.073 + tide_time * 0.71 + seed_id * 0.31, 1)
		var lane := 0.5 + 0.36 * sin(i * 13.71)
		var a := floori(f * 14)
		var b := a + 1
		var p := left[a].lerp(right[a], lane)
		var q := left[b].lerp(right[b], lane)
		var shift := f * 14 - a
		var end := left[b + 1].lerp(right[b + 1], lane)
		var start := p.lerp(q, shift)
		line(
			[start, start.lerp(q.lerp(end, shift), 0.92)], Color("ecffff") * tint, width * (0.036 + 0.021 * (i % 3))
		)
	for i in 6:
		var phase := fposmod(i * 0.397 + tide_time * 0.55, 1)
		var p := middle[int(phase * 15)].lerp(middle[int(phase * 15) + 1], fmod(phase * 15, 1))
		glint(p + x * sin(i * 9.7) * 0.57, 12 * sin(phase * PI), Color.WHITE, -0.21)
	for i in 12:
		var f := fposmod(tide_time * 1.1 + i * 0.319, 1)
		var base := lip + flow + Vector2(cos(i * 5.4) * width * 0.86, -f * width * 0.64)
		dot(base, (1.0 - f) * 0.44 * width, Color(0.78, 1, 1, 0.75) * tint)
		dot(base + Vector2(sin(i * 3.7) * width * 0.72, -width * 0.29), 3.5 * (1 - f), WHITE)


const SKERRY = preload("res://art/skerry.svg")
const BEACON = preload("res://art/beacon.svg")


func beacon(root: Vector2, k: float):
	sprite(BEACON, root - Vector2(0, 88) * k, Vector2(129, 218) * k, sunlight)
	var glow := root - Vector2(5, 155) * k
	var flash := pow(maxf(cos(tide_time * 2), 0.0), 12)
	halo(glow, (53 + 71 * flash) * k, Color(1, 0.69, 0.18, 0.86))
	glint(glow, (7 + 13 * flash) * k, Color.WHITE, 0.0, 3.1)
	dot(glow, (5 + 4 * flash) * k, Color(1, 1, 0.74, 0.97))


# A pair of telltales at the ends of each floating shelf marks its solid span.
func streamer(at: Vector2, facing: float, phase: float):
	draw_set_transform(at, 0, Vector2(facing, 1))
	line([Vector2.ZERO, Vector2(0, -60)], Color("713842"), 8)
	line([Vector2(-2, -6), Vector2(-2, -61)], Color("ffb65b"), 3)
	dot(Vector2(0, -60), 6, Color("ffe687"))
	var tip := Vector2(41, -44 + 7 * sin(tide_time * 5 + phase))
	polygon([Vector2(0, -56), tip, Vector2(0, -31)], Color("ec3937"))
	polygon([Vector2(7, -54), tip.lerp(Vector2(0, -44), 0.4), Vector2(7, -35)], Color("fff5d8"))
	draw_set_transform(Vector2.ZERO)


func shelf(p: Vector2, width: float, seed_id: int):
	var depth := 102.0 + seed_id % 3 * 13
	garden(p + Vector2(width * 0.28, 7), 0.43, seed_id + 1)
	garden(p + Vector2(width * 0.87, 3), 0.39, seed_id + 2)
	streamer(p + Vector2(10, 0), -1, seed_id)
	streamer(p + Vector2(width - 10, 0), 1, seed_id)
	sprite(SKERRY, p + Vector2(width / 2, 36 + depth / 2), Vector2(width, depth), sunlight)
	draw_set_transform(p)
	var u := width / 1024
	draw_polygon(
		[Vector2.ZERO, Vector2(width, 0), Vector2(width - 12, 44), Vector2(12, 44)],
		[sunlight],
		[Vector2(0, 0.0006), Vector2(u, 0.0006), Vector2(u, 0.056), Vector2(0, 0.056)],
		BANK
	)
	draw_set_transform(Vector2.ZERO)
	for f: float in [0.08, 0.37, 0.73, 0.91]:
		ivy(p + Vector2(width * f, 30), 0.46 + 0.18 * sin(f * 28 + seed_id), seed_id * 3 + int(f * 10))
	# Small fragments suspended in the same updraft as the islet.
	for i in 3:
		var x := width * (0.20 + 0.33 * i + sin(seed_id + i * 4) * 0.075)
		var q := p + Vector2(x, depth + 46 + cos(seed_id + i * 3.3) * 24 + sin(tide_time * 1.7 + seed_id + i) * 9)
		var point := q + Vector2(5, 17 + 5 * i)
		polygon([q - Vector2(10, 2), q + Vector2(15, 4), point], Color("203957") * sunlight)
		polygon([q - Vector2(10, 2), q + Vector2(1, 3), point], Color("6086a4") * sunlight)


func butterfly(p: Vector2, seed_id: int, distance: float):
	var t := tide_time + seed_id * 8.1
	p += Vector2(36 * cos(t * 1.75) + 13 * sin(t * 4.3), 18 * sin(t * 2.0) - 11 * cos(t * 3.6))
	var lift := 1.0 - smoothstep(0, 295, distance)
	p += Vector2(67, -83) * lift
	var span := 0.23 + 0.77 * absf(sin(t * 13))
	draw_set_transform(p, 0.42 * cos(t * 3), Vector2(span, 1))
	var ink := Color("353553")
	for i in [-1.0, 1.0]:
		var wing := Vector2(7 * i, -5)
		dot(wing, 7, ink)
		dot(wing, 5, Color("5affff") if evening else Color("ff8048"))
		dot(Vector2(4 * i, 3), 4, Color("fff9bf"))
	draw_set_transform(Vector2.ZERO)


func glints(horizon: float, offset: float, width: float):
	# A few brief reflections travel very slowly against the near islands.
	for i in 45:
		var y := fposmod(71.36 * i, 258.0)
		var x := fposmod(i * 167.23 - offset * 0.047 + tide_time * 11, 2050) - 150
		if x < -12 or x > width + 12:
			continue
		var intensity := sin(tide_time * 3.3 + i * 23)
		if intensity < 0.57:
			continue
		var p := Vector2(x, horizon + 7 + y)
		var ray := Vector2.RIGHT * (intensity - 0.56) * (12 + 0.17 * y)
		line([p - ray, p + ray], Color(1, 1, 0.91, 0.85), 2)
		if i % 3 != 0:
			halo(p, 41, Color(0.93, 1, 1, intensity * 0.47))
			glint(p, (intensity - 0.57) * 30, WHITE, 0.0, 1.53)


func inlet(p: Vector2, w: float, tide := false):
	# The cliff faces recede into two small cascades. The surface follows one
	# continuous wave contour so the foam and the deeper water cannot separate.
	var tint := Color("ffb5da") if evening else Color.WHITE
	for side: float in [0.0, w]:
		var sign_x := 1 if side == 0 else -1
		var lip := p + Vector2(side, 0)
		draw_set_transform(lip, 0, Vector2(sign_x, 1))
		polygon(
			[
				Vector2(-37, 34),
				Vector2(6, 48),
				Vector2(24, 91),
				Vector2(8, 171),
				Vector2(19, 257),
				Vector2(-32, 271)
			],
			Color("1f3550") * sunlight
		)
		polygon(
			[Vector2(-32, 82), Vector2(11, 96), Vector2(-8, 235), Vector2(-29, 191)], Color("375378") * sunlight
		)
		draw_set_transform(Vector2.ZERO)
		falls(lip + Vector2(-3 * sign_x, 10), Vector2(27 * sign_x, 192), 30, int(side))
		ivy(lip + Vector2(-25 * sign_x, 33), 0.69, sign_x)
	draw_set_transform(p)
	var foam := PackedVector2Array()
	var level := 6.0 if tide else 183.0
	for i in range(0, int(w) + 1, 8):
		var swell := sin(i * 0.051 + tide_time * 4.8) * 7 + sin(i * 0.087 - tide_time * 3) * 3
		foam.append(Vector2(i, level + swell * (0.5 if tide else 1.0)))
	var water := foam.duplicate()
	water.append(Vector2(w, 588))
	water.append(Vector2(0, 588))
	if tide:
		surf(water, w)
	else:
		polygon(water, Color("1463a5") * tint)
	line(foam, Color("11bdd8") * tint, 24)
	for j in 20:
		var x := 14 + fposmod(j * 53.13 + tide_time * 19, w - 37)
		var y := level + 14 + j * 2.76 + sin(j + tide_time * 4) * 4
		var l := 16 + sin(j * 8.0) * 11
		var color := Color("63ffff") if j % 3 == 0 else Color("219ad2")
		line([Vector2(x - l, y), Vector2(x + l, y)], color * tint, 4)
	line(foam, Color("7bfff2") * tint, 13)
	line(foam, WHITE, 6)
	if tide:
		for i in 5:
			var x := fposmod(tide_time * 115 + i * (w - 40) / 5, w - 40) + 20
			var a := Vector2(x, 39)
			line([a + Vector2(-11, -9), a, a + Vector2(-11, 9)], WHITE, 5)
			glint(Vector2(x, 0), 13 + 6 * sin(tide_time * 9 + i), Color.WHITE)
	draw_set_transform(Vector2.ZERO)


func surf(water: PackedVector2Array, w: float):
	# A translucent wave leaves the cliff edges visible. Refraction
	# bands travel below the crest, with slower bubbles at depth.
	var colors := PackedColorArray()
	for v in water:
		colors.append(Color("09d8e8dc") if v.y < 30 else Color("16215eff"))
	draw_polygon(water, colors)
	for i in 8:
		var x := (i + 0.35) * w / 8
		var start := Vector2(x, 12)
		var end := Vector2(x * 0.68 + 11 * sin(i + tide_time * 1.6), 195 + sin(i * 8) * 68)
		var a := Vector2(9 + 6 * sin(i * 3 + tide_time * 2), 0)
		draw_polygon(
			[start - a, start + a, end + a * 2, end - a],
			[Color("aeffff73"), Color("aeffff4a"), Color.TRANSPARENT, Color.TRANSPARENT]
		)
	for j in 5:
		var ridge := PackedVector2Array()
		for i in range(0, int(w) + 1, 8):
			var q := tide_time * (2.1 - 0.19 * j)
			var y := 60 + j * j * 13 + 15 * sin(q + 2 * j + i * 0.041) + 4 * cos(i * 0.11 - q)
			ridge.append(Vector2(i, y))
		line(ridge, Color(0.69, 1, 1, 0.26 - j * 0.04), 5)
	for i in 28:
		var f := fposmod(tide_time * (0.29 + 0.15 * sin(i)) + 0.619 * i, 1.0)
		var x := 15 + fmod(131.33 * i, w - 30) + 9 * cos(i + f * 17)
		var at := Vector2(x, 327 - 314 * f)
		var k := 1.8 + (i % 5) * 0.9
		dot(at, k, Color(0.53, 1, 1, 0.5 * f))
		dot(at - Vector2.ONE * (k * 0.28), k * 0.38, Color(1, 1, 1, 0.73 * f))


# Keep the rays in the sky layer. The sunset source sits on the sun in
# strait.png, so its corona and reflection follow the painted horizon.
func skylight(at: Vector2, h: float):
	if evening:
		var sun := at + Vector2(0.71, 0.014) * h
		var shine := sin(tide_time * 1.4) * 0.08 + 0.36
		halo(sun, 403, Color(1, 0.82, 0.35, shine))
		sprite(HALO, sun + Vector2(-52, -63), Vector2(875, 57), Color("ffed9f72"))
		for i in 10:
			var f := sin(tide_time * 1.7 + 32 * i)
			var face := sun + Vector2(sin(i * 34.3) * 57 + 29, h * 0.153 + i * 14)
			glint(face, 7 + f * 6, Color("ffe7a7ed"), 0.0, 3.3)
		return
	var source := Vector2(at.x * 0.3 + 140, -135)
	halo(source, 553, Color("ffffd699"))
	for i in 7:
		var dir := Vector2.from_angle(0.43 + i * 0.14 + 0.03 * sin(i + tide_time * 0.42))
		var edge := dir.orthogonal()
		var far := source + dir * (900 + cos(i * 8.3) * 142)
		var tint := Color(1, 1, 0.83, 0.20 + sin(i + tide_time * 0.73) * 0.07)
		var fade := Color(tint, 0)
		var w := 65 + 38 * cos(i * 2.41)
		draw_primitive(
			[source - edge * 11, source + edge * 11, far + edge * w, far - edge * w], [tint, tint, fade, fade], []
		)
		var ray := far + edge * (w + 19)
		draw_primitive([source + edge * 15, source + edge * 21, ray + edge * 8, ray], [tint, tint, fade, fade], [])


# Windborne petals pass behind the runner and the course markers. Their
# parallax sits between the distant islands and the grass.
func petals(width: float, camera: Vector2):
	for i in 22:
		var t := tide_time + i * 4.93
		var depth := 0.53 + 0.14 * (i % 4)
		var x := fposmod(i * 751 + t * 92 - camera.x * depth, 2048) - 85
		if x < -36 or x > width + 36:
			continue
		var y := 115 + fposmod(i * 241.3 + 29 * t - (camera.y - 480) * depth, 699)
		var alpha := smoothstep(115, 212, y) * (1.0 - smoothstep(588, 790, y))
		var p := Vector2(x + 24 * sin(t * 1.7), y + 42 * sin(t * 2.5))
		if i % 3 != 0:
			var f := (0.52 + 0.48 * cos(t * 3.5)) * alpha
			if f > 0.15:
				halo(p, 16 * f, Color(1, 0.95, 0.45, 0.76))
				glint(p, 8 * f, Color.WHITE, t)
		else:
			var a := Vector2.from_angle(sin(t * 4) * 0.59 + t * 1.89) * depth * 12
			var b := a.orthogonal() * (0.41 + 0.21 * sin(t * 6))
			var tint := Color("ffc64a") if evening else Color("ff7650")
			polygon([p - a, p + b, p + a, p - b], Color(tint, alpha * 0.91))
			polygon([p - a, p + b, p + a * 0.68], Color(1, 0.96, 0.65, alpha))
