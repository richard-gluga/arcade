extends "res://scripts/intro.gd"

var part
var ending := false
var duration := 8.0
var backdrop: Texture2D
var chapter: int


func setup(race, exit_scene: bool, sky: Texture2D):
	chapter = race.Journey.level(race.act)
	ending = exit_scene
	backdrop = sky
	duration = (12.0 if chapter == race.Journey.ACTS.size() and chapter == 10 else 4.0) if ending else 8.0
	part = load("res://scripts/sets/%s.gd" % race.Journey.info(race.act)[3]).new()
	part.v = self
	part.r = race
	part.s = race.course.stage


func advance_scene(dt: float, skip: bool):
	if suspended or done:
		return
	if skip or clock + dt >= duration:
		done = true
		return
	clock += dt
	part.t = clock
	for when in [0.36, 2.05, 5.12]:
		if clock >= when and clock - dt < when:
			cue.emit("rush" if when < 1 else "star")
	queue_redraw()


func _draw():
	width = get_viewport_rect().size.x
	mid = width * 0.5
	wash(NAVY)
	var h := maxf(1000, width * 0.5 + 62)
	sprite(backdrop, Vector2(mid + 44 - 88 * clock / duration, 480), Vector2(2 * h, h))
	mended = chapter > 6 or chapter == 6 and (ending or clock > 5.77)
	part.scene(self, clock, ending)
	draw_set_transform(Vector2.ZERO)
	var matte := maxf(0, 1 - minf(duration - clock, clock) * 3.3)
	if matte > 0:
		wash(Color(NAVY, matte))


func pulse(p: Vector2, age: float, reply := false):
	var f := sin(PI * clampf(age / (1.54 if reply else 0.39), 0, 1))
	if not reply:
		f += sin(PI * clampf((age - 0.63) / 0.39, 0, 1))
	var col := GOLD if reply else Color("ff74da")
	if f > 0.001:
		halo(p, f * 275, Color(col, 0.77))
		glint(p, 124 * f, col, 0.15, 1.65)
		glint(p, 82 * f, WHITE)


func locket(p: Vector2, z: float):
	draw_set_transform(p, 0, Vector2.ONE * z)
	dot(Vector2(0, -51), 18, INK)
	dot(Vector2(0, -51), 14, GOLD)
	dot(Vector2(0, -51), 8, NAVY)
	dot(Vector2.ZERO, 59, INK)
	dot(Vector2.ZERO, 54, GOLD)
	dot(Vector2.ZERO, 47, Color("cc5538"))
	dot(Vector2.ZERO, 41, NAVY)
	sprite(Art.RAY, Vector2(10, -8), Vector2(54, 36))
	sprite(Art.RAY, Vector2(-11, 17), Vector2(33, 20), Color("ffff73"))
	glint(Vector2(-31, -38), 18, WHITE)
	draw_set_transform(Vector2.ZERO)


func dot_ray(p: Vector2, k: float = 1.0):
	var a := 0.08 * sin(clock * 7)
	draw_set_transform(p, a, Vector2.ONE * k)
	sprite(Art.RAY, Vector2.ZERO, Vector2(149, 91), Color("ffcf70"))
	polygon([Vector2(-58, 2), Vector2(4, -51), Vector2(28, -20), Vector2(48, 2), Vector2(4, 27)], INK)
	polygon([Vector2(-50, 2), Vector2(2, -42), Vector2(17, -13), Vector2(41, 2), Vector2(4, 21)], GOLD)
	dot(Vector2(-13, -8), 11, INK)
	dot(Vector2(-16, -11), 4, WHITE)
	dot(Vector2(35, -12), 14, GOLD)
	glint(Vector2(35, -12), 17, WHITE)
	draw_set_transform(Vector2.ZERO)


func kite(p: Vector2, k: float):
	draw_set_transform(p, 0, Vector2.ONE * k)
	polygon([Vector2(0, -57), Vector2(56, -12), Vector2(0, 63), Vector2(-56, -12)], WHITE)
	polygon([Vector2(0, 45), Vector2(7, -4), Vector2(40, -9)], NAVY)
	line([Vector2(0, 61), Vector2(6, 86), Vector2(-14, 102)], WHITE, 6)
	draw_set_transform(Vector2.ZERO)


func airship(p: Vector2, k: float, hatch: float):
	draw_set_transform(p, 0, Vector2.ONE * k)
	polygon([Vector2(-449, 26), Vector2(-563, -190), Vector2(-282, -99), Vector2(-39, 46)], INK)
	polygon([Vector2(-429, 8), Vector2(-534, -159), Vector2(-292, -78), Vector2(-289, 12)], CORAL)
	for j in range(-3, 4):
		var q := Vector2(j * 99, 0)
		dot(q, 154 - j * j * 8, INK)
	for j in range(-3, 4):
		var q := Vector2(j * 99, -9)
		dot(q, 129 - j * j * 8, Color("187294"))
		dot(q + Vector2(0, -18), 98 - j * j * 7, Color("6fd3d0"))
	draw_rect(Rect2(-278, 25, 552, 171), INK)
	draw_rect(Rect2(-262, 36, 520, 146), Color("63416b"))
	draw_rect(Rect2(-206, 75, 410, 101), Color("ffc361"))
	draw_rect(Rect2(-208, 66, 414, 114 * (1 - hatch)), NAVY)
	draw_rect(Rect2(-223, 54 + 114 * (1 - hatch), 446, 18), CORAL)
	draw_set_transform(Vector2.ZERO)
	kite(p - Vector2(0, 51) * k, 1.07 * k)


func lantern(p: Vector2, k: float):
	draw_set_transform(p, 0, Vector2.ONE * k)
	draw_rect(Rect2(-32, -79, 64, 158), INK)
	dot(Vector2.ZERO, 66, INK)
	dot(Vector2.ZERO, 59, CORAL)
	dot(Vector2.ZERO, 46, GOLD)
	for j in [-2, -1, 0, 1, 2]:
		draw_line(Vector2(-47, j * 21), Vector2(47, j * 21), CORAL, 4)
	draw_line(Vector2(0, 74), Vector2(0, 124), GOLD, 7)
	halo(Vector2.ZERO, 96, Color("ffb85a8c"))
	draw_set_transform(Vector2.ZERO)


func mirror(p: Vector2, k: float):
	draw_set_transform(p, 0.26 * sin(clock * 2), Vector2.ONE * k)
	draw_line(Vector2.ZERO, Vector2(0, 107), INK, 24)
	draw_line(Vector2.ZERO, Vector2(0, 102), GOLD, 15)
	dot(Vector2.ZERO, 65, INK)
	dot(Vector2.ZERO, 59, GOLD)
	dot(Vector2.ZERO, 50, Color("0a67ae"))
	dot(Vector2(-5, -5), 42, ICE)
	draw_line(Vector2(-31, 8), Vector2(9, -32), WHITE, 9, true)
	glint(Vector2(-34, -40), 21, WHITE)
	draw_set_transform(Vector2.ZERO)
