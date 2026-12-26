extends RefCounted
const PAINT = [Color("0099c9"), Color("fb2856"), Color("3cffa3"), Color("ffba15")]
const SKATE = [Color("ffffff"), Color("ff7969"), Color("78fbff"), Color("ffdb48")]
const TRAIL = [Color("00edff"), Color("ff458a"), Color("82ff4d"), Color("ffb721")]
const INK = Color("12173c")
const GLASS = Color("7ffffa")


# Gale's torn fin is splinted with Pip's scarf. Dot is a tiny sun lantern.
static func pilot(v, a: Dictionary, p: Vector2, turn: float, d: float, t: float, k: float, dive := false):
	var coat: Color = PAINT[a.paint]
	var jet: Color = TRAIL[a.trail]
	var fin: Color = SKATE[a.skates]
	var gale: bool = a.hero == 1
	var size := Vector2(-d, 1) * k
	v.draw_set_transform(p, turn, size)
	var beat := sin(t * 13)
	if gale:
		v.polygon([Vector2(83, 6), Vector2(193 + 15 * beat, 16), Vector2(77, 33)], jet)
		v.sprite(v.RAY, Vector2.ZERO, Vector2(300, 200))
		v.line([Vector2(-19, -44), Vector2(11, 8), Vector2(-4, 56)], INK, 21)
		v.line([Vector2(-19, -44), Vector2(11, 8), Vector2(-4, 56)], coat, 14)
		v.draw_set_transform(
			p + (Vector2(14, -11) * size).rotated(turn), turn + (0.73 if dive else 0.38 * beat) * d, size
		)
		v.sprite(v.FIN, Vector2(49, -18), Vector2(119, 61), fin)
		v.line([Vector2(63, -42), Vector2(55, -10)], Color("ff4356"), 10)
	else:
		v.halo(Vector2.ZERO, 138, Color("ffcd4261"))
		for side in [-1, 1]:
			var x: int = side * 63
			v.polygon(
				[
					Vector2(x, -2),
					Vector2(2 * x, -65 + 33 * beat),
					Vector2(x * 1.59, 19 + beat * 23),
					Vector2(x * 0.6, 28)
				],
				INK
			)
			v.polygon(
				[
					Vector2(x, -1),
					Vector2(1.84 * x, -50 + 32 * beat),
					Vector2(1.54 * x, 12 + beat * 23),
					Vector2(x * 0.6, 18)
				],
				fin
			)
		v.dot(Vector2.ZERO, 79, INK)
		v.dot(Vector2.ZERO, 70, Color("ffa516"))
		v.dot(Vector2(-9, -11), 60, Color("ffdf62"))
		v.dot(Vector2(-21, -2), 49, INK)
		for j in [-1, 1]:
			v.dot(Vector2(-28 + 19 * j, -7), 11, GLASS)
			v.dot(Vector2(-28 + 19 * j, -16), 11, GLASS)
		v.line([Vector2(-51, 46), Vector2(10, 49), Vector2(56, 27)], INK, 27)
		v.line([Vector2(-51, 46), Vector2(10, 49), Vector2(56, 27)], coat, 17)
		v.line([Vector2(9, -68), Vector2(16, -96)], INK, 10)
		v.dot(Vector2(16, -96), 17, INK)
		v.dot(Vector2(16, -96), 11, jet)
		v.glint(Vector2(16, -96), 21, Color.WHITE, t)
	v.draw_set_transform(Vector2.ZERO)


static func ghost(v, r, origin: Vector2):
	var f: float = maxf(0, r.elapsed * 20 - 1.0 / 6)
	var i := int(f)
	if i + 1 >= r.echo.size():
		return
	var a: Vector3 = r.echo[i]
	var b: Vector3 = r.echo[i + 1]
	var pos := Vector2(a.x, a.y)
	if pos.distance_to(Vector2(b.x, b.y)) < 300:
		pos = pos.lerp(Vector2(b.x, b.y), f - i)
	var p := pos - origin - Vector2(0, 52).rotated(a.z)
	if p.x < -100 or p.x > v.size.x + 100:
		return
	var d := 1 if b.x >= a.x else -1
	var c := Color("79ffffa1")
	for j in range(maxi(0, i - 8), i):
		var point: Vector3 = r.echo[j]
		v.dot(Vector2(point.x, point.y - 35) - origin, 7, Color(c, 0.69 - 0.075 * (i - j)))
	v.draw_set_transform(p, lerp_angle(a.z, b.z, f - i), Vector2(d, 1))
	if r.run.hero == 0:
		v.sprite(v.EAR, Vector2(-27, -51), Vector2(66, 26), c)
		v.sprite(v.FACE, Vector2(8, -22), Vector2(85, 72), c)
		v.sprite(v.BOOT, Vector2(12, 36), Vector2(41, 24), c)
		v.dot(Vector2(0, 10), 19, c)
	elif r.run.hero == 1:
		v.sprite(v.RAY, Vector2.ZERO, Vector2(-148, 99), c)
	else:
		v.dot(Vector2.ZERO, 36, c)
	v.draw_set_transform(Vector2.ZERO)
	v.draw_arc(p, 65, 0, TAU, 42, c, 4, true)
	v.label("PB", p.x, p.y - 79, 23, GLASS, v.F, true)
