extends "res://scripts/coast.gd"

const Race = preload("res://scripts/race.gd")
const Power = preload("res://scripts/powers.gd")
const CRATE = preload("res://art/crate.svg")
var r: Race
var origin: Vector2
var size: Vector2
var wake_indices := make_wake_indices()


func power_boxes():
	for box in r.course.boxes:
		var base := box.base - origin
		if base.x < -110 or base.x > size.x + 110 or r.opened.has(box.base.x):
			continue
		var p := box.center(r.time) - origin
		var tint: Color = Power.TINT[box.kind]
		draw_set_transform(base, r.course.slope(box.base.x), Vector2(1, 0.19))
		dot(Vector2.ZERO, 48, Color("091e4d68"))
		draw_set_transform(p)
		halo(Vector2.ZERO, 110, Color(tint, 0.65))
		for side in [-1, 1]:
			var jet := Vector2(side * 30, 44)
			var end := jet + Vector2(0, 24 + 5 * sin(15 * r.time + side))
			polygon([jet + Vector2(-10, 0), end, jet + Vector2(10, 0)], tint)
			polygon([jet + Vector2(-5, 0), end - Vector2(0, 5), jet + Vector2(5, 0)], WHITE)
		sprite(CRATE, Vector2.ZERO, Vector2(112, 102))
		draw_rect(Rect2(-19, -44, 38, 4), tint)
		for x in [-52, 47]:
			draw_rect(Rect2(x, -15, 5, 25), tint)
		emblem(box.kind, Vector2(0, -2), 72)
		var shine := maxf(0, sin(r.time * 5 + box.base.x))
		glint(Vector2(-39, -37), 21 * shine, Color.WHITE, 0.23)
		draw_set_transform(Vector2.ZERO)


func sun_guard(p: Vector2):
	var phase := r.time * 3.7
	var radius := 77 + 4 * sin(phase * 2)
	halo(p, 131, Color("ffc521aa"))
	dot(p, radius, Color("ffce382c"))
	draw_arc(p, radius, 0, TAU, 60, Color("f8780c"), 7, true)
	draw_arc(p, radius, 0, TAU, 60, WHITE, 3, true)
	for j in 3:
		var a := phase + j * TAU / 3
		draw_arc(p, radius - 7, a - 1.28, a, 17, GOLD, 6, true)
		var star := p + Vector2.from_angle(a) * radius
		halo(star, 36, Color("ffbc00"))
		glint(star, 23, Color("e76f0d"), -0.14)
		glint(star, 19, WHITE, -0.14)


func glider(p: Vector2):
	# Three staggered feathers per side fold up in the slipstream.
	for side in [-1, 1]:
		for i in 3:
			var tilt: float = side * (0.06 * sin(r.time * 6 + i * 0.5) - 0.12)
			draw_set_transform(p, tilt, Vector2(side, 1))
			var root := Vector2(24, 18 - i * 16)
			var tip := Vector2(89 + i * 24, 6 - i * 32)
			var mid := Vector2(74 + i * 19, 18 - i * 24)
			var edge: PackedVector2Array = [root, mid, tip, root - Vector2(0, 26), root]
			polygon(edge.slice(0, 4), [Color("09c296"), Color("5bf799"), WHITE][i])
			line(edge, INK, 4)
			line([root - Vector2(0, 6), tip.lerp(root, 0.27) - Vector2(0, 3)], Color("25bc8e"), 4)
			glint(tip, 12 + 4 * sin(i + r.time * 7), WHITE)
	draw_set_transform(Vector2.ZERO)


func spray(p: Vector2):
	for i in 16:
		var f := fposmod(i * 0.62 + r.time * 3.3, 1.0)
		var at := p + Vector2(-r.facing * f * (125 + i * 5), -sin(f * PI) * (22 + (i % 4) * 14))
		halo(at, 23, Color("00eafaab"))
		dot(at, (1 - f) * 10 + 1, Color.WHITE)


func lightning(a: Vector2, b: Vector2, age: float):
	var path := PackedVector2Array([a])
	var side := (b - a).normalized().orthogonal()
	for i in range(1, 12):
		var wobble := sin(i * 36.3 + floorf(age * 28) * 7.5)
		path.append(a.lerp(b, i / 12.0) + side * wobble * (17 + i % 3 * 6))
	path.append(b)
	var fade := 1 - smoothstep(0.09, 0.25, age)
	line(path, Color(0.35, 0.04, 0.85, fade * 0.74), 18)
	line(path, Color(0.91, 0.44, 1, fade), 10)
	line(path, Color(1, 1, 1, fade), 5)


func box_pop(p: Vector2, f: float, kind: int):
	var tint: Color = Power.TINT[kind]
	var fade := 1.0 - f
	var radius := 44 + 111 * (1 - fade * fade)
	halo(p, 157 * fade, Color(tint, fade))
	draw_arc(p, radius, 0, TAU, 48, Color(tint, fade * fade), 9, true)
	for i in 12:
		var a := Vector2.from_angle(i * TAU / 12 + 0.2)
		var q := p + a * radius * (0.8 + 0.15 * (i % 3)) + Vector2(0, 192 * f * f - 138 * f)
		glint(q, 26 * fade, tint, 4 * f + i)
		glint(q, 15 * fade, WHITE, 4 * f + i)
	var k := 1 - smoothstep(0.54, 1, f)
	if k > 0.06:
		var badge := p - Vector2(0, 180 * (1 - fade * fade))
		dot(badge, 39 * k, tint)
		dot(badge, 35 * k, INK)
		emblem(kind, badge, 63 * k)


# Only the length changes between frames. Build each strip's indices once.
func make_wake_indices() -> Array[PackedInt32Array]:
	var strips: Array[PackedInt32Array] = [PackedInt32Array()]
	for i in Race.TRAIL_STEPS:
		var faces := strips[i].duplicate()
		for j in 4:
			var b := i * 5 + j
			faces.append_array([b, b + 1, b + 5, b + 1, b + 6, b + 5])
		strips.append(faces)
	return strips


func sunstone(p: Vector2, i: int):
	var phase := r.time * 4 - i * 0.58
	p.y += sin(phase) * 4
	var shine := pow(maxf(0, cos(phase * 1.5)), 5.0)
	halo(p, 53 + shine * 19, Color(1, 0.74, 0.07, 0.55 + 0.31 * shine))
	sprite(STAR, p, Vector2(41 + cos(phase) * 5, 49))
	if shine > 0.02:
		var tip := p + Vector2(-8 + sin(phase * 1.5) * 12, -13)
		halo(tip, 30, Color(1, 1, 0.73, shine))
		glint(tip, 26 * shine, Color.WHITE, -0.21)
		glint(p + Vector2(18, 8), 9 * shine, WHITE, -0.21)


# A strip of vertex colours follows the last quarter-second of motion. Use
# indexed triangles so sharp corners at a spring or a rebound can fold over.
func wake():
	var power := smoothstep(320, 1020, r.vel.length())
	if r.trail.size() < 4 or power < 0.02 or r.recover > 0:
		return
	var rush := maxf(smoothstep(0.0, 0.3, r.boosting), smoothstep(1050, 1500, absf(r.vel.x)))
	var steps := mini(r.trail.size() - 1, int(15 + power * 11 + rush * 6))
	var points := PackedVector2Array()
	var colors := PackedColorArray()
	var edges := PackedVector2Array()
	var gold := PackedVector2Array()
	var mint := PackedVector2Array()
	var bright := PackedColorArray()
	var hot := PackedColorArray()
	var flare: Color = preload("res://scripts/deluxe/couriers.gd").TRAIL[r.run.trail] if r.run else Color("00efff")
	for i in steps + 1:
		var f := float(i) / steps
		var fade := 1 - f
		var p := r.trail[i] - origin
		var normal := (r.trail[maxi(i - 1, 0)] - r.trail[mini(i + 1, steps)]).normalized().orthogonal()
		var alpha := power * (1 - f * f)
		var w := (21 + rush * 13) * alpha
		var wave := sin(f * 6 - r.time * 12)
		p += normal * wave * w * 0.13
		for j in 5:
			points.append(p + normal * w * (j * 0.5 - 1))
		colors.append(Color(0.13, 0.22, 1, 0))
		colors.append(Color(flare.darkened(0.27), alpha * 0.88))
		colors.append(Color(0.5, 1, 1, alpha))
		colors.append(Color(flare, alpha * 0.93))
		colors.append(Color(0.07, 0.5, 1, 0))
		edges.append(p)
		gold.append(p + normal * (w * 0.96 + 12 * f + wave * 4))
		mint.append(p - normal * (w * 0.64 + 7 * f))
		bright.append(Color(0.93, 1, 1, alpha))
		hot.append(Color(1, 0.56 + 0.43 * fade, 0.12, alpha))
	RenderingServer.canvas_item_add_triangle_array(get_canvas_item(), wake_indices[steps], points, colors)
	draw_polyline_colors(edges, bright, 4 + rush * 4, true)
	draw_polyline_colors(gold, hot, 5 + rush * 2, true)
	draw_polyline_colors(mint, bright, 2.5, true)
	for i in 7:
		var phase := fposmod(r.time * 3.2 + i * 0.381, 1.0)
		var slot := phase * steps
		var j := mini(int(slot), steps - 1)
		var lane := gold if i % 2 else mint
		var at := lane[j].lerp(lane[j + 1], slot - j) + Vector2(0, sin(i * 11.6) * phase * 39)
		var k := power * sin(phase * PI)
		halo(at, k * 22, Color("70fffacf"))
		glint(at, k * (7 + 3 * (i % 3)), Color.WHITE, phase * 1.3)


# A narrow streak on the grass follows the wheels, on the same radius
# as the physical track. Stop at the entry point until Pip passes it.
func wheel_light():
	if r.ring_id < 0:
		return
	var ring := r.course.loops[r.ring_id]
	var center := r.course.loop_center(ring) - origin
	var tail := minf(r.phase, 1.2)
	var contact := r.pos - origin
	var start := r.angle + PI * 0.5
	for i in 8:
		var fade := (8 - i) / 8.0
		var a := start + r.facing * tail * i / 8.0
		var b := a + r.facing * tail / 8.0
		draw_arc(center, ring.y, a, b, 5, Color(1, 0.82, 0.05, fade * 0.72), 15 * fade, true)
		draw_arc(center, ring.y, a, b, 5, Color(1, 1, 0.97, fade), 5, true)
	halo(contact, 65, Color("fff08ec2"))
	glint(contact, 18 + 3 * sin(r.time * 28), Color.WHITE, r.angle, 1.57)


func spin_light(p: Vector2, spin: float):
	if r.charge > 0:
		for i in 11:
			var f := fposmod(0.619 * i + r.time * 2, 1.0)
			var dir := Vector2.from_angle(-0.15 - fmod(i * 2.31 + f * 0.53, 2.84))
			var at := p + dir * (51 + 97 * (1 - f))
			var k := sin(PI * f) * r.charge
			line([at, at + dir * 29 * k], Color(0.44, 1, 1, k), 3)
			glint(at, 14 * k, WHITE, f)
	halo(p, 91 + r.charge * 48, Color("00eaffb0"))
	var phase := spin * 0.54
	for i in 2:
		var angle := phase + i * PI
		var radius := 49.0 + 3 * sin(phase * 1.6 + i) + r.charge * 13
		var color := Color("ffb419") if i == 0 else Color("16eaff")
		draw_arc(p, radius, angle, angle + 1.82, 20, color, 7.0, true)
		draw_arc(p, radius, angle + 1.2, angle + 2.27, 15, WHITE, 3.5, true)
		var tip := p + Vector2.from_angle(angle + 1.76) * radius
		glint(tip, 10 + r.charge * 6, Color.WHITE, 0.3)


func bursts():
	for burst in r.bursts:
		var p := burst.point - origin
		if p.x < -320 or p.x > size.x + 320:
			continue
		var age := r.time - burst.start
		match burst.kind:
			Race.Effect.BOX:
				box_pop(p, age / 0.65, burst.skill)
			Race.Effect.STONE:
				if age < 0.36:
					star_pop(p, age / 0.36, burst.start)
			Race.Effect.IMPACT, Race.Effect.BOSS, Race.Effect.FINALE:
				if burst.arc_from != Vector2.ZERO and age < 0.25:
					lightning(burst.arc_from - origin, p, age)
				var k := 0.72 if burst.kind == Race.Effect.IMPACT else 1.0
				if burst.kind == Race.Effect.FINALE:
					k = 1.46
				shock(p, age / 0.65, k)
				if burst.kind == Race.Effect.FINALE and age < 0.46:
					final_flare(p, age / 0.46)
			Race.Effect.CHECK:
				salute(p, age / 0.65)
			_:
				if age < 0.43:
					draw_set_transform(p, burst.angle)
					kick(age / 0.43, burst.kind)
					draw_set_transform(Vector2.ZERO)


func star_pop(p: Vector2, f: float, seed_time: float):
	var fade := 1 - f
	var radius := (1 - fade * fade) * 55
	if f < 0.48:
		halo(p, 90 * fade, Color(1, 0.83, 0.18, 0.85 * fade))
		glint(p, 39 * (1 - f * 2), Color.WHITE, f, 1.45)
		draw_arc(p, 12 + radius, 0, TAU, 24, Color(1, 0.98, 0.6, 0.95 - f * 1.9), 3, true)
	for i in 5:
		var offset := Vector2.from_angle(seed_time * 14 + i * TAU / 5) * radius * (0.77 + i * 0.14)
		var at := p + offset - Vector2(0, f * 44)
		var length := (16 + 4 * (i % 3)) * fade
		glint(at, length, Color("ff9811"), f * 2)
		glint(at, length * 0.7, WHITE, f * 2)


func shock(p: Vector2, f: float, k: float):
	# Short, pointed rays behind both characters, then a slower arc of embers.
	var fade := 1 - f
	var heat := maxf(0, 1.0 - f * 2.6)
	halo(p, 222 * k, Color(1.0, 0.34, 0.03, 0.96 * fade * fade))
	if heat > 0:
		halo(p, 150 * k * heat, Color("fff58d"))
		var radius := (190 - heat * heat * 129) * k
		draw_arc(p, radius, 0, TAU, 64, Color(1, 0.85, 0.22, heat), heat * 8, true)
		draw_arc(p, radius + 7, 0, TAU, 64, Color(1, 1, 1, heat), 3, true)
		for i in 16:
			var dir := Vector2.from_angle(i * TAU / 16 + sin(i * 3.6) * 0.1) * k
			var side := dir.orthogonal() * (5 + 19 * heat)
			var end := p + dir * (149 + (1 - heat) * 101 + sin(i * 15) * 47 + 16 * cos(7 * i))
			var base := p + dir * (28 + (1 - heat) * 153)
			polygon([base - side, end, base + side], Color(1, 0.39, 0.05, heat))
			polygon([base - side * 0.52, end, base + side * 0.52], Color(1, 1, 0.78, heat))
	for i in 19:
		var dir := Vector2.from_angle(i * 2.4) * k
		var at := p + dir * (52 + (1 - fade * fade) * (143 + sin(i * 4.3) * 76))
		at.y += 225 * f * f - 55 * f
		var tint := Color("ff8435") if i % 2 == 0 else GOLD
		glint(at, 21 * fade, tint, f * 4 + i)
		glint(at, 14 * fade, Color.WHITE, f * 4 + i)


func kick(f: float, kind: Race.Effect):
	var lift := kind == Race.Effect.LIFT
	var landing := kind == Race.Effect.LAND
	var fade := 1 - f
	var tint := Color("d7fa4b") if landing else Color("78fffe")
	if lift:
		var ellipse := PackedVector2Array()
		for j in 37:
			ellipse.append(
				Vector2.from_angle(j * TAU / 36) * Vector2(108, 19) * (1 - fade * fade) - Vector2(0, 57 + f * 75)
			)
		line(ellipse, Color(0.0, 0.85, 1, fade), 9)
		line(ellipse, Color(1, 1, 1, fade), 4)
	if not landing:
		halo(Vector2(0, -19), 140 * fade, Color("6efff9"))
	for i in 12:
		var sign_x := -1 if i % 2 else 1
		var dir := Vector2(sign_x * (49 + i * 10), -41 - (i % 5) * 18)
		if lift:
			dir *= Vector2(0.63, 2.0)
		var at := dir * (1 - fade * fade) + Vector2(0, f * f * 89)
		var side := dir.orthogonal().normalized() * (8 * fade)
		if i % 3 == 0:
			glint(at, fade * 17, WHITE, i + f)
		else:
			polygon([at - side, at + dir * 0.32 * fade, at + side, at - dir * 0.24 * fade], tint)
			polygon([at - side, at + dir * 0.32 * fade, at - dir * 0.24 * fade], WHITE)


func salute(p: Vector2, f: float):
	var fade := 1 - f
	var radius := 18 + 120 * (1 - fade * fade)
	halo(p, 155 * fade, Color("65ffef"))
	draw_arc(p, radius, 0, TAU, 48, Color(0.4, 1, 1, fade * fade), 4, true)
	for i in 14:
		var at := p + Vector2.from_angle(i * TAU / 14 - f * 0.29) * radius * (1 + 0.25 * (i % 2))
		glint(at, fade * 22, GOLD if i % 2 else Color("42ffe5"), f * 2)
		glint(at, fade * 15, Color.WHITE, f * 2)


# The last hit removes the boss silhouette. Spend the brightest flare here,
# with a second wave of small sparks moving up and out from the core.
func final_flare(p: Vector2, f: float):
	var fade := 1 - f
	var core := 0.83 + sin(f * PI) * 0.58 - f * 0.83
	for i in 9:
		var a := i * TAU / 9
		var q := p + Vector2.from_angle(a) * (37 + 128 * f + 18 * cos(i * 7)) - Vector2(0, 112 * f * f)
		var r0 := (54 + sin(i * 15) * 18) * fade
		halo(q, r0 * 1.6, Color("ff8b24"))
		draw_arc(q, r0 * 0.65, a - 0.95, a + 1.51, 21, Color(1, 0.93, 0.47, fade), r0 * 0.35, true)
		glint(q, r0 * 0.67, Color.WHITE, a + f)
	halo(p, 142 * core, Color("fff9a9"))
	glint(p, 149 * core, Color("ffdc35"), -0.61 + f, 0.88)
	glint(p, 126 * core, Color.WHITE, -0.08 - f * 0.18, 1.57)
	sprite(HALO, p, Vector2(498, 31) * core, Color.WHITE)


# Keep the six ticks close to Pip and clear of the route ahead.
func dash_meter(pivot: Vector2):
	var at := Vector2(clampf(pivot.x, 90, size.x - 90), pivot.y - 114)
	var full := r.revs == Race.MAX_REVS
	var pulse := maxf(0.0, 1 - (r.time - r.last_rev) / 0.15)
	draw_set_transform(at)
	for j in 2:
		var a := Vector2(81, -28) - Vector2(4, -3) * j
		var b := Vector2(71, 28) - Vector2(3, 3) * j
		polygon([-b, a, b, -a], (GOLD if full else WHITE) if j == 0 else Color("112245"))
	var text := "RELEASE" if full else "TAP JUMP"
	label(text, 0, -3, 21, GOLD if full else WHITE, F, true)
	for i in Race.MAX_REVS:
		var p := Vector2(-60 + i * 21, 4)
		var tint := Color("425577")
		if i < r.revs:
			tint = GOLD if full else Color("41ffe1")
			if i == r.revs - 1:
				tint = tint.lerp(Color.WHITE, pulse)
		polygon([p, p + Vector2(17, 0), p + Vector2(14, 14), p + Vector2(-3, 14)], tint)
	if r.revs > 0:
		glint(Vector2(-52 + (r.revs - 1) * 21, 9), 14 * pulse, Color.WHITE, -0.2)
	draw_set_transform(Vector2.ZERO)
