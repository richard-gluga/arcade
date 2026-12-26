extends RefCounted
# World-specific illustrations draw on the live camera's canvas. Only the
# active world's set is retained, including during a chapter scene.
const ink = Color("131936")
const white = Color("fff9db")
const gold = Color("ffca24")
const red = Color("ff492e")
const mint = Color("5affec")
const blue = Color("1273a4")
var v
var r
var s
var t: float
var origin: Vector2
var bank: Texture2D
var theme := false
var metal := blue
var grass := false
var shade := Color.WHITE
var accent := gold
var dust := white


func setup(view):
	v = view
	r = v.r
	s = r.course.stage
	bank = v.BANK
	style()


func style():
	pass


func background():
	t = r.time
	origin = v.origin
	var h: float = maxf(v.size.y + 302, v.size.x / 2)
	var a: float = clampf(r.cam.x / r.course.finish, 0, 1)
	var pos := Vector2(
		v.size.x / 2 + (2 * h - v.size.x) * (0.49 - a * 0.98), 480 - clampf((r.cam.y - 480) * 0.105, -112, 112)
	)
	v.sprite(v.backdrop, pos, Vector2(2 * h, h), shade)
	horizon(pos, h)
	for j in 2:
		var f := 0.24 + 0.21 * j
		var dx := 1600.0 if j else 1100.0
		var offset: float = r.cam.x * f - v.size.x / 2
		for i in range(floori((offset - 500) / dx), ceili((offset + v.size.x + 500) / dx)):
			var p := Vector2(
				(i + 0.39) * dx - offset, 398 + 153 * j + 104 * sin(7 * i + 5 * j) - (r.cam.y - 480) * f
			)
			if p.x > -460 and p.x < v.size.x + 460 and not (r.arena and j == 1):
				distant(p, i, j)
				reset()


func horizon(_p: Vector2, _height: float):
	pass


func distant(_p: Vector2, _i: int, _j: int):
	pass


func drift():
	for i in 16:
		var p := Vector2(
			fposmod(i * 327 - origin.x * 0.79 - t * 52, v.size.x + 32) - 16,
			fposmod(i * 223 + t * 33 - origin.y * 0.48, 860)
		)
		v.glint(p, maxf(0, 7 * sin(2.7 * t + i * 1.75)), dust, t * 0.27)


func at(p: Vector2, turn := 0.0, z := 1.0, flip := 1.0):
	v.draw_set_transform(p, turn, Vector2(z * flip, z))


func reset():
	v.draw_set_transform(Vector2.ZERO)


func disc(x: float, y: float, rad: float, col: Color, edge := 0.0):
	if edge > 0:
		v.dot(Vector2(x, y), rad + edge, ink)
	v.dot(Vector2(x, y), rad, col)


func rect(x: float, y: float, w: float, h: float, col: Color, edge := 0.0):
	var box := Rect2(x, y, w, h)
	if edge > 0:
		v.draw_rect(box.grow(edge), ink)
	v.draw_rect(box, col)


func bar(x: float, y: float, u: float, w: float, col: Color, size := 4.0, edge := 0.0):
	var a := Vector2(x, y)
	var b := Vector2(u, w)
	if edge > 0:
		v.draw_line(a, b, ink, size + edge * 2, v.aa)
	v.draw_line(a, b, col, size, v.aa)


func poly(coords: Array, color: Color, edge := 0.0):
	var pts := PackedVector2Array()
	for n in range(0, coords.size(), 2):
		pts.append(Vector2(coords[n], coords[n + 1]))
	v.draw_colored_polygon(pts, color)
	if edge > 0:
		pts.append(pts[0])
		v.line(pts, ink, edge)


func hoop(x: float, y: float, rad: float, col: Color, width: float, start := 0.0, end := TAU):
	v.draw_arc(Vector2(x, y), rad, start, end, maxi(12, int(rad * (0.26 if v.debug_fast else 0.48))), col, width, v.aa)


func spark(x: float, y: float, k: float, col: Color):
	v.halo(Vector2(x, y), k * 1.8, Color(col, 0.65))
	v.glint(Vector2(x, y), k, col, -0.1)
	v.glint(Vector2(x, y), k * 0.53, white)


func stud(x: float, y: float, z := 1.0):
	disc(x, y, z * 9, gold, z * 3)
	disc(x - 2 * z, y - 2 * z, z * 6, white)
	bar(x - 4 * z, y + 4 * z, x + 4 * z, y - 4 * z, ink, 2 * z)


func eye(x: float, y: float, z := 1.0, col := mint):
	disc(x, y, z * 15, ink, 2 * z)
	disc(x, y, z * 13, col)
	disc(x + 2 * z, y + 3 * z, z * 8, ink)
	disc(x - 5 * z, y - 5 * z, z * 5, white)
	v.halo(Vector2(x, y), 27 * z, Color(col, 0.35))


func cog(x: float, y: float, rad: float, angle: float, col: Color):
	hoop(x, y, rad - 3, ink, 22)
	hoop(x, y, rad - 2, col, 14)
	for i in 12:
		var d := Vector2.from_angle(angle + TAU * i / 12)
		var a := Vector2(x, y) + d * (rad - 5)
		v.draw_line(a, a + d * 15, col, 14)
		if i % 3 == 0:
			v.draw_line(Vector2(x, y), a, col, 9)
	stud(x, y, 1.5)


func plant(_p: Vector2, _i: int, _k: float, _x: float):
	pass


func arch(p: Vector2, ring: Vector2, _i: int):
	at(p, 0, ring.y / 250)
	hoop(0, 0, 305, ink, 124)
	hoop(0, 0, 305, accent, 103)
	hoop(0, 0, 321, ink, 40)
	for j in 24:
		var q := Vector2.from_angle(j * PI / 12) * 320
		stud(q.x, q.y)
	v.draw_mesh(v.turf, bank, Transform2D.IDENTITY, shade)
	reset()


func device(_i: int):
	pass


func extra():
	pass


func water(_p: Vector2, _w: float) -> bool:
	return false


func beam(p: Vector2, w: float, col: Color, detail := true):
	at(p)
	rect(0, 0, w, 34, metal, 5)
	rect(0, 0, w, 12, col)
	rect(2, -2, w - 4, 5, white)
	for a in range(15, int(w) - 12, 74):
		bar(a, 26, a + 41, 26, ink, 5)
		if detail:
			stud(a, 21, 0.78)
	for a in [24, w - 24]:
		poly([a - 17, 35, a + 19, 35, a + 10, 52, a - 11, 52], col, 4)
	reset()


func platform(i: int) -> bool:
	if not theme:
		return false
	var l: Vector3 = r.deck(i)
	var p := Vector2(l.x, l.y) - origin
	var broken: bool = r.course.bridges[i]
	if r.collapse.has(i):
		var f: float = t - r.collapse[i]
		if f > 1.23:
			return true
		p += Vector2(sin(54 * f) * 5, 6 * sin(39 * f) + 2000 * pow(maxf(f - 0.78, 0), 2))
	beam(p, l.z, red if broken else accent)
	if broken:
		at(p)
		for x in range(58, int(l.z) - 36, 131):
			poly([x, 0, x + 17, 0, x + 7, 15, x + 19, 14, x, 36, x + 6, 19, x - 6, 19], ink)
		reset()
	return true


func gate(p: Vector2) -> bool:
	if not theme:
		return false
	var lamp := mint if r.rolling and absf(r.pos.x - origin.x - p.x) < 295 else gold
	at(p)
	for side in [-1, 1]:
		var x: int = 105 * side
		rect(x - 15, -370, 30, 370, metal, 5)
		rect(x - 13, -365, 9, 365, accent)
		rect(x - 25, -43, 50, 48, accent, 5)
	poly([-126, -405, -93, -440, 93, -440, 126, -405, 126, -104, -126, -104], metal, 7)
	for n in 6:
		rect(-120, n * 51 - 406, 240, 32, Color(ink, 0.44))
		rect(-120, n * 51 - 417, 239, 9, accent)
	rect(-126, -321, 252, 97, ink, 4)
	v.label("ROLL", 0, -247, 61, white, v.F, true)
	for x in [-94, 94]:
		disc(x, -149, 18, lamp, 6)
		spark(x, -149, 12, lamp)
	rect(-140, -447, 280, 32, accent, 5)
	rect(-140, -446, 280, 7, white)
	reset()
	plant(p - Vector2(90, 442), 8, 0.52, p.x + origin.x)
	arrow(p - Vector2(0, 161), PI * 0.5, lamp)
	return true


func arrow(p: Vector2, dir: float, col := gold):
	at(p, dir)
	poly([-22, -24, 1, -24, 24, 0, 1, 24, -22, 24, 0, 0], col, 4)
	reset()


func foe(_p: Vector2, _i: int):
	pass


func boss():
	pass
