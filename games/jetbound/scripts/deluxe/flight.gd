extends RefCounted

const J = preload("res://scripts/journey.gd")
const TITLES = [
	"Sea Spiral",
	"Wind Rider",
	"Coral Surf",
	"Gear Shift",
	"Sky Clock",
	"Fern Canyon",
	"Dune Twist",
	"Ice Sail",
	"Storm Dial",
	"Sun Maze"
]
const TYPES = [0, 1, 2, 3, 4, 1, 0, 2, 4, 3]
const WHITE = Color("fffbea")
const GOLD = Color("ffcd29")
const NAVY = Color("0e1b42")
const ICE = Color("4cffe6")
var n := 1
var length := 30
var goal := 17
var kind := 0
var gap := 1.2
var points := 0
var pos := Vector2.ZERO
var angle := 0.0
var now := 0.0
var marker := 0
var done := false
var won := false
var boost := 0.0
var flash := 0.0
var touched := false
var sky: Texture2D
var stamps := PackedVector2Array()
var messages := [
	"Steer through the rings",
	"Hold Jump to climb",
	"Steer and jump the crests",
	"Steer as the tunnel turns",
	"Turn left or right on the clock"
]
var strike: Callable


func title():
	return TITLES[n - 1]


func reset(id: int):
	n = id
	kind = TYPES[id - 1]
	gap = 1.47 - n * 0.038
	length = 21 + n
	goal = ceili(length * (0.53 + n * 0.013))
	now = -1.4
	pos = Vector2.ZERO
	angle = PI * 0.5
	marker = 0
	points = 0
	done = false
	won = false
	flash = 0
	boost = 0
	touched = false
	sky = J.sky(id * 2) if id > 1 else preload("res://art/lagoon.png")
	stamps.clear()
	for i in length:
		var a := sin(i * 1.39 + n) * 0.78
		var b := cos(0.74 * i + n) * 0.7
		if kind == 2:
			b = 0.39 if (i + n) % 3 else -0.34
		if kind == 4:
			var w := Vector2.from_angle(PI / 2 + sin(i * 0.86) * 2.05)
			a = w.x * 0.79
			b = w.y * 0.79
		stamps.append(Vector2(a, b))


func at(i: int) -> Vector2:
	if kind == 3:
		return stamps[i].rotated((now - i * 0.4) * 0.99)
	return stamps[i]


func advance(dt: float, x: float, y: float, jump: bool):
	if done:
		return
	now += dt
	flash = maxf(0, flash - dt)
	if kind == 4:
		angle += x * dt * 3.96
		pos = Vector2.from_angle(angle) * 0.79
	else:
		pos.x = clampf(pos.x + x * dt * 1.96, -1, 1)
		if kind == 2:
			if jump and boost <= 0:
				boost = 0.99
			pos.y = 0.39 - sin(boost * PI) * 0.9
			boost = maxf(0, boost - dt)
		elif kind == 1:
			pos.y = clampf(pos.y + dt * (1.0 + y * 1.92 - (3.24 if jump else 0.0)), -1, 1)
		else:
			pos.y = clampf(pos.y + y * dt * 2.41, -1, 1)
	var dist := gap * (marker + 1) - now
	if not touched and absf(dist) < 0.17 and pos.distance_to(at(marker)) < 0.37:
		points += 1
		flash = 0.37
		touched = true
		if strike.is_valid():
			strike.call("gem")
	if dist < -0.18:
		marker += 1
		touched = false
		if marker >= length:
			done = true
			won = points >= goal


func draw_scene(v):
	v.cover(sky, Color("7986b6") if kind in [0, 3, 4] else Color("b6cdee"))
	var mid := Vector2(640, 477)
	var span := Vector2(385, 309)
	if kind == 4:
		span.x = 309
	if kind in [3, 4, 0]:
		for i in range(15, 0, -1):
			var p := fposmod(now * 0.49 + i / 15.0, 1.0)
			var rad := p * p * 1040
			var tint := Color(ICE, p * 0.73)
			if kind == 3:
				var a := now + i * 0.26
				for j in 4:
					var u := Vector2.from_angle(a + j * PI / 2)
					var w := Vector2.from_angle(a + (j + 1) * PI / 2)
					v.draw_line(mid + u * rad, mid + w * rad, tint, 4, true)
			else:
				v.draw_arc(mid, rad, 0, TAU, 54, tint, 5, true)
		if kind == 4:
			v.draw_arc(mid, 244, 0, TAU, 74, NAVY, 14, true)
			for i in 12:
				var d := Vector2.from_angle(i * TAU / 12)
				v.draw_line(mid + d * 229, mid + d * 266, GOLD, 8, true)
			v.draw_line(mid, mid + pos * span, WHITE, 10, true)
	elif kind == 2:
		for j in 10:
			var lift := fposmod(now * 3 + j, 10)
			var y := 610 + lift * lift * 4
			v.draw_line(Vector2(-v.edge, y), Vector2(1280 + v.edge, y), ICE, 1 + lift * 0.7, true)
	for j in 22:
		var d := Vector2.from_angle(j * 2.4 + 0.1 * now)
		var f := fposmod(now * 0.47 + j * 0.38, 1)
		v.draw_line(mid + d * (256 + f * 744), mid + d * (260 + f * 816), Color(WHITE, f * 0.86), 5, true)
	for i in range(mini(marker + 4, length - 1), marker - 1, -1):
		if i == marker and touched:
			continue
		var age := gap * (i + 1) - now
		var scale := 0.34 / (0.34 + maxf(0, age) * 0.49)
		var hsv := GOLD if marker == i else ICE
		var l: Vector2 = at(i)
		var target := mid + l * span
		var q := mid + l * span * scale
		if i == marker:
			v.draw_arc(target, 102, 0, TAU, 54, Color(NAVY, 0.76), 11, true)
			v.draw_arc(target, 102, 0, TAU, 54, WHITE, 4, true)
			v.draw_arc(target, 101, -PI / 2, -PI / 2 + TAU * clampf(1.0 - age / gap, 0.01, 1), 54, GOLD, 12, true)
			v.draw_line(q, target, Color(WHITE, 0.67), 4, true)
		v.draw_arc(q, 88 * scale, 0, TAU, 48, NAVY, 21 * scale, true)
		v.draw_arc(q, 88 * scale, 0, TAU, 48, hsv, 14 * scale, true)
		v.gem(q, 71 * scale)
	var who := mid + pos * span
	if flash > 0:
		v.halo(who, flash * 580, Color("ffdb8899"))
	v.pip(who, 0.52, 0, 0.91)
	if done:
		return
	v.slate(45, 33, 521, 79, NAVY)
	v.print_at(title().to_upper(), 79, 87, 37, GOLD)
	v.slate(833, 33, 415, 79, NAVY)
	v.print_at("%02d / %02d     •     %02d left" % [points, goal, length - marker], 1042, 86, 30, WHITE, true)
	v.slate(263, 852, 753, 74, NAVY)
	v.print_at(messages[kind], 640, 901, 32, ICE, true)
