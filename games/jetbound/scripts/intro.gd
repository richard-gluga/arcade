extends "res://scripts/performers.gd"

const WORDMARK := preload("res://art/wordmark.svg")
const SPLASH_END := 1.6
const CHASE := 5.9
const REVEAL := 9.0
const TITLE := 9.78
const EXIT_TIME := 0.5
signal cue(key: String)

# One-shot sounds use the same local clips as play. A skip jumps past cues.
const CUES := {
	0.44: "star",
	1.38: "burst",
	2.67: "rush",
	3.69: "lift",
	4.16: "hit",
	4.74: "star",
	5.52: "rush",
	6.41: "star",
	7.03: "star",
	7.75: "hop",
	8.57: "rush",
	9.48: "burst"
}
var night := false
var exiting := false
var done := false
var exit_clock := 0.0
var suspended := false


func advance(delta: float, accept: bool):
	if suspended or done:
		return
	if exiting:
		exit_clock += delta
		done = exit_clock >= EXIT_TIME
	elif accept:
		if clock < TITLE:
			clock = TITLE
			cue.emit("burst")
		else:
			exiting = true
			cue.emit("rush")
	else:
		if clock < TITLE:
			for when: float in CUES:
				if clock < when and clock + delta >= when:
					cue.emit(CUES[when])
		clock += delta
	queue_redraw()


var width := 1280.0
var mid := 640.0


func _draw():
	width = get_viewport_rect().size.x
	mid = width * 0.5
	if clock < SPLASH_END:
		splash()
	elif clock < CHASE:
		theft(clock - SPLASH_END)
	elif clock < REVEAL:
		chase(clock - CHASE)
	else:
		if exit_clock < EXIT_TIME * 0.5:
			title(clock - REVEAL)
		if exiting:
			wipe(exit_clock / EXIT_TIME)


func wash(color: Color):
	draw_rect(Rect2(0, 0, width, 960), color)


func splash():
	var p := Vector2(mid, 480)
	wash(NAVY)
	halo(p, 610, Color("0b538abf"))
	var arrival := 1 - pow(1 - smoothstep(0, 0.54, clock), 1.8)
	for i in 28:
		var dir := Vector2.from_angle(i * 2.4)
		var phase := fposmod(i * 0.48 + clock * 0.46, 1.0)
		glint(p + dir * (200 + phase * 510), (4 + 10 * sin(i)) * sin(phase * PI), WHITE, clock * 0.3)
	var spread := smoothstep(0.31, 0.72, clock)
	if spread > 0.01:
		wing_pair(p, spread * 1.78)
		var fade := 1 - smoothstep(0.72, 1.36, clock)
		if fade > 0:
			draw_arc(p, 107 + 208 * (1 - fade), 0, TAU, 64, Color(0.43, 1, 1, 0.38 * fade), 3, true)
	var star := p + Vector2(-mid - 155, 177) * (1 - arrival)
	var scale := 174 + 22 * sin(PI * spread) + 310 * smoothstep(1.31, 1.6, clock)
	if spread < 0.999:
		var tail := star + Vector2(-740, 148) * (1 - spread)
		polygon([star + Vector2(0, -26), tail, star + Vector2(0, 26)], ICE)
		line([star, tail], WHITE, 8)
	gem(star, scale)
	glint(star, pow(maxf(0, 1 - absf(clock - 0.5) * 4), 2) * 159, Color.WHITE, -0.14, 2.34)
	wash(Color(1, 0.99, 0.87, smoothstep(1.32, 1.6, clock)))


func sea(travel: float, y: float):
	var at := Vector2(mid + 100 - 172 * sin(travel * 0.00075), y)
	sprite(Art.SKY, at, Vector2(2470, 1235))
	for i in 62:
		var x := fposmod(81 + i * 183.7 - travel * 0.07, 2048) - 92
		var f := sin(clock * 2.6 + i * 7.84)
		if f > 0.36 and x < width + 22:
			var p := Vector2(x, y + 157 + fmod(i * 81.8, 299))
			glint(p, 16 * (f - 0.36), WHITE, 0.0, 2.5)
	for i in 6:
		var x := fposmod(i * 62 + clock * 53 - travel * 0.18 + 50, 2210) - 196
		var p := Vector2(x, y - 246 + 35 * sin(i * 0.7 + clock * 0.77))
		var dy := sin(clock * 5.1 + i) * 10
		line(
			[p + Vector2(-20, dy), p + Vector2(-9, -4), p, p + Vector2(9, -4), p + Vector2(20, dy)], Color.WHITE, 3
		)


func island(p: Vector2, k: float, lighthouse: bool):
	if lighthouse:
		var head := p + Vector2(0, -201) * k
		sprite(Art.BEACON, head + Vector2(0, 11) * k, Vector2(153, 260) * k)
		halo(head - Vector2(6, 67) * k, k * 94, Color("ffefaea6"))
		glint(head - Vector2(6, 67) * k, (17 + sin(clock * 3) * 12) * k, WHITE, 0, 2.3)
	sprite(Art.ISLET, p, Vector2(434, 330) * k)


func title(t: float):
	sea(390 + clock * 38, 467)
	if night:
		wash(Color("121041b9"))
		for i in 48:
			var at := Vector2(fposmod(317 * i, width), 42 + fposmod(211 * i, 422))
			glint(at, 6 + 5 * sin(i + t * 4), ICE, t * 0.4)
		dot(Vector2(mid + 337, 146), 90, WHITE)
		dot(Vector2(mid + 298, 113), 83, Color("253870"))
	island(Vector2(mid - 540 + 22 * sin(t * 0.52), 543 + 12 * cos(t * 0.8)), 1.01, true)
	island(Vector2(mid + 590 + 22 * sin(t * 0.44), 522 + 11 * sin(t * 0.83)), 0.73, false)
	sprite(Art.BALLOON, Vector2(mid + 433 + 38 * cos(t * 0.64), 199 + 19 * sin(t * 1.2)), Vector2(132, 171))
	sprite(Art.BALLOON, Vector2(mid + 559 + 20 * cos(t * 0.51), 138 + 18 * cos(t)), Vector2(69, 90))
	var sun := Vector2(mid, 333)
	halo(sun, 579, Color("fff9dbe7"))
	for i in 24:
		var d := Vector2.from_angle(i * TAU / 24 + t * 0.09)
		var tip := sun + d * (594 + 105 * cos(i * 3.31))
		var b := d.orthogonal() * 32
		draw_polygon([sun, tip + b, tip - b], [Color("ffffd3ca"), Color("ffffd300"), Color("ffffd300")])
	for i in 14:
		var phase := fposmod(i * 0.643 + t * 0.16, 1.0)
		var v := Vector2.from_angle(i * 2.39) * (329 + 214 * phase)
		var p := sun + v * Vector2(1.22, 0.79)
		if i % 3:
			glint(p, 22 * sin(phase * PI), WHITE, -0.17)
		else:
			gem(p, 58 * sin(phase * PI))
	for side in [-1, 1]:
		var foot := Vector2(mid + side * (mid - 42), 1030)
		draw_set_transform(foot, side * (-0.32 + sin(t * 1.1) * 0.035), Vector2(-side, 1))
		sprite(Art.PALM, Vector2(0, -214), Vector2(456, 471))
		draw_set_transform(foot, 0, Vector2(-side, 1))
		sprite(Art.FAN, Vector2(135, -91), Vector2(419, 224))
		sprite(Art.SPRIG, Vector2(276, -62), Vector2(213, 166))
		sprite(Art.FLOWER, Vector2(99, -147), Vector2(139, 154))
		sprite(Art.FLOWER, Vector2(204, -104), Vector2(96, 104))
	draw_set_transform(Vector2.ZERO)
	var enter := smoothstep(0, 0.38, t)
	pip(
		Vector2(mid - 21 - 281 * (1 - enter), 366 + 7 * sin(t * 3.4) + 126 * (1 - enter)),
		0.84 + 0.98 * enter,
		-0.06 + 0.05 * sin(t * 2.7),
		1
	)
	var u := smoothstep(0.18, 0.62, t)
	var logo := Vector2(mid, 587 + 563 * (1 - u) - 24 * sin(u * PI))
	draw_set_transform(logo, -0.058)
	# Red and gold racing stripes sweep under the enamel letters.
	for i in 3:
		var a := Vector2(-555 + i * 62, 75 + 18 * i)
		var b := Vector2(538 - i * 30, a.y)
		polygon([a, b, b - Vector2(31, -23), a + Vector2(64, 25)], [NAVY, CORAL, GOLD][i])
	sprite(WORDMARK, Vector2.ZERO, Vector2(1150, 259))
	glint(Vector2(-421, -78), 27 + 17 * sin(t * 4.8), Color.WHITE, 0.2)
	glint(Vector2(466, 61), 27 - 17 * sin(t * 4.8), Color.WHITE, 0.2)
	draw_set_transform(Vector2.ZERO)
	var settle := smoothstep(0.42, 0.77, t)
	if settle > 0.01:
		var start := Vector2(mid, 835 + (1 - settle) * 255 + 6 * sin(t * 3.4))
		wing_pair(start, 0.93)
		dot(start, 61, WHITE)
		dot(start, 56, NAVY)
		dot(start, 46, Color("fa6922"))
		dot(start + Vector2(0, -4), 42, GOLD)
		var nose := start + Vector2(3 + sin(t * 4) * 3, -4)
		polygon([nose + Vector2(-12, -22), nose + Vector2(22, 0), nose + Vector2(-12, 22)], NAVY)
		glint(start + Vector2(-32, -36), 10 + 7 * sin(t * 4), Color.WHITE, 0.33)
	wash(Color(1, 0.99, 0.87, 1 - smoothstep(0, 0.19, t)))


# A sunstone powers the beacon above the village. Darken the lens and the
# coast together as the stone comes free of its cradle.
func beacon(p: Vector2, light: float):
	var glass := Color("414369").lerp(GOLD, light)
	draw_set_transform(p)
	var shell := PackedVector2Array([Vector2(-103, 252), Vector2(-58, 53), Vector2(58, 53), Vector2(103, 252)])
	polygon(shell, WHITE)
	polygon([Vector2(19, 55), Vector2(58, 55), Vector2(103, 252), Vector2(36, 252)], Color("a3b7c9"))
	polygon([Vector2(-70, 107), Vector2(-59, 65), Vector2(81, 160), Vector2(92, 211)], CORAL)
	line(shell, INK, 9)
	for i in 2:
		var window := Vector2(-16, 123 + 66 * i)
		draw_rect(Rect2(window, Vector2(29, 44)), NAVY)
		dot(window + Vector2(14, 1), 14, NAVY)
		draw_rect(Rect2(window + Vector2(6, 3), Vector2(17, 32)), glass)
	draw_rect(Rect2(-99, 44, 198, 42), INK)
	draw_rect(Rect2(-93, 50, 186, 16), Color("1a7f9e"))
	draw_rect(Rect2(-85, 61, 170, 7), glass)
	wing_pair(p + Vector2(0, 34), 0.96)
	draw_set_transform(p)
	polygon(
		[
			Vector2(-67, 19),
			Vector2(-39, 0),
			Vector2(0, 38),
			Vector2(39, 0),
			Vector2(67, 19),
			Vector2(31, 63),
			Vector2(-31, 63)
		],
		INK
	)
	polygon(
		[
			Vector2(-50, 19),
			Vector2(-37, 14),
			Vector2(0, 47),
			Vector2(37, 14),
			Vector2(50, 19),
			Vector2(26, 54),
			Vector2(-26, 54)
		],
		glass
	)
	draw_set_transform(Vector2.ZERO)
	sprite(Art.ISLET, p + Vector2(0, 364), Vector2(648, 492))
	if light < 0.01:
		return
	var at := p - Vector2(0, 26)
	for side in [-1, 1]:
		var far := at + Vector2(740 * side, 47 * cos(clock * 2))
		var dark := Color(1, 0.98, 0.72, 0)
		draw_polygon(
			[at, far - Vector2(0, 100), far + Vector2(0, 100)], [Color(1.0, 0.91, 0.39, 0.65 * light), dark, dark]
		)
	halo(at, 254, Color(1, 0.93, 0.27, 0.57 * light))


func runway(edge: Vector2, k: float):
	# The near grass tiles move as one plane with the two cliff plants.
	draw_set_transform(edge, 0, Vector2.ONE * k)
	var x := 0
	while edge.x + x * k > 0:
		sprite(Art.BANK, Vector2(x - 512, 512), Vector2(1024, 1024))
		x -= 1024
	sprite(Art.CREEPER, Vector2(-42, 147), Vector2(152, 220))
	draw_set_transform(Vector2.ZERO)


func beam(at: Vector2, stone: Vector2, energy: float):
	if energy < 0.015:
		return
	var side := Vector2(1, 0)
	var radius := 91 * energy
	var from := at - side * 19
	var to := stone - side * radius
	var tint := Color(0.93, 0.28, 1, 0.76 * energy)
	draw_polygon([from, at + side * 19, stone + side * radius, to], [Color("ffffff"), Color("ffb6fc"), tint, tint])
	for j in 2:
		var s := -1 if j == 0 else 1
		line([at + side * 19 * s, stone + side * radius * s], Color(1, 0.77, 1, energy), 4)
	for j in 5:
		var f := fposmod(j * 0.2 + clock * 1.23, 1)
		var ring := stone.lerp(at, f)
		var w := lerpf(radius, 19, f)
		draw_set_transform(ring, 0, Vector2(1, 0.24))
		draw_arc(Vector2.ZERO, w, 0, TAU, 31, Color(1, 1, 1, energy), 7, true)
	draw_set_transform(Vector2.ZERO)


func theft(t: float):
	var pull := smoothstep(2.51, 3.18, t)
	var departure := smoothstep(3.40, 4.24, t)
	var arrive := 1 - pow(1 - smoothstep(0.83, 2.14, t), 1.18)
	var energy := smoothstep(2.0, 2.35, t) * (1 - smoothstep(2.93, 3.18, t))
	var dark := smoothstep(2.5, 2.98, t)
	var eye := Vector2(mid + 104 + 66 * smoothstep(0, 1.95, t), 481)
	sea(45 * t, 462)
	island(Vector2(mid - 597 + 24 * sin(t), 468), 0.66, true)
	island(Vector2(mid + 649, 348 + 11 * sin(t)), 0.51, false)
	wash(Color(0.13, 0.06, 0.34, dark * 0.42))
	beacon(eye, 1 - dark)
	var villain := (
		eye
		+ Vector2(
			-1280 * (1 - arrive) + 1040 * departure, -277 + sin(t * 5) * 12 - 133 * departure + 50 * (1 - arrive)
		)
	)
	var home := eye + Vector2(0, -28 + sin(t * 4) * 6)
	var stone := home.lerp(villain + Vector2(0, 124), pull)
	beam(villain + Vector2(0, 93), home, energy)
	if t > 0.8:
		gale(villain, 1.16 + 0.33 * arrive, -0.09 * (1 - arrive) - 0.29 * departure)
	gem(stone, 126 - 37 * pull)
	if t > 2.5 and t < 3.15:
		var f := (t - 2.5) / 0.65
		draw_arc(home, 56 + f * 132, 0, TAU, 60, Color(1, 1, 0.72, 1 - f), 7, true)
		glint(home, 120 * (1 - f), WHITE, -0.2, 2)
	for j in 8:
		var f := (t - 3.35 - j * 0.081) / 1.1
		if f > 0 and f < 1:
			var q := eye + Vector2((j - 3) * 131, -141 + 425 * f * f - 26 * sin(f * PI))
			gem(q, 44 * sin(f * PI))
	var ledge := Vector2(mid - 97, 795)
	sprite(Art.PALM, ledge + Vector2(-614, -206), Vector2(457, 435))
	sprite(Art.FAN, ledge + Vector2(-63, -44), Vector2(211, 110))
	sprite(Art.FLOWER, ledge + Vector2(-52, -85), Vector2(70, 80))
	runway(ledge, 1.31)
	var bow := smoothstep(3.56, 3.96, t)
	var go := pow(smoothstep(3.92, 4.48, t), 1.6)
	var pip_at := Vector2(mid - 347 + go * 1480, 668 + 35 * bow - 354 * go)
	var tilt := -0.11 - 0.35 * arrive + 0.54 * bow
	pip(pip_at, 1.55, tilt, minf(1, go * 6.0), bow * (1 - go), t >= 1.62 and t < 3.55)
	if t > 2.32 and t < 3.03:
		var k := sin(PI * (t - 2.32) / 0.71)
		for i in 3:
			var a := Vector2.from_angle(-1.72 + i * 0.37)
			var base := pip_at + Vector2(0, -235) + a * 39
			line([base, base + a * 57 * k], INK, 16 * k)
			line([base, base + a * 57 * k], GOLD, 9 * k)
	wash(Color(1, 0.99, 0.87, 1 - smoothstep(0, 0.38, t)))
	if t > 4.05:
		wipe((t - 4.05) / 0.5)


func wipe(f: float):
	var edge := lerpf(-20, 2 * width + 980, f)
	var c := Color("1aeafc")
	for j in 3:
		var a := Vector2(edge - 92 * j, 0)
		var b := a + Vector2(-300, 960)
		polygon([a, b, b - Vector2(width + 490, 0), a - Vector2(width + 490, 0)], [WHITE, c, NAVY][j])


func chase(t: float):
	var pan := 1320 * t + 94 * t * t
	sea(pan, 503)
	for i in 4:
		var island_at := Vector2(mid + 192 + i * 863 - pan * 0.47, 545 + sin(i * 4.7) * 106)
		if island_at.x > -280 and island_at.x < width + 288:
			island(island_at, 0.71 + 0.26 * cos(i * 2), i % 2 == 0)
	var escape := smoothstep(1.45, 2.39, t)
	var villain := Vector2(mid + 356 + 129 * cos(t * 3) + escape * 820, 206 + 78 * sin(t * 4) - 140 * escape)
	gale(villain, 1.06, 0.08 * cos(t * 5))
	gem(villain + Vector2(0, 89), 67)
	var dive := sin(t / 2.3 * PI)
	var p := Vector2(mid - 365 + 170 * t, 469 + 173 * dive + 32 * sin(t * 4))
	for i in 22:
		var x := fposmod(i * 73.7 - pan, 2060) - 118
		var y := 90 + fposmod(i * 413.3, 820)
		line([Vector2(x, y), Vector2(x + 97 + i % 4 * 32, y)], Color(1, 1, 1, 0.45), 1.2 + i % 4)
	for i in 9:
		var dx := 410 + i * 192 - pan * 0.6
		if dx > 72:
			gem(p + Vector2(dx, -0.00058 * dx * dx + 22 * sin(i)), 45)
		elif dx > -94:
			var a := (72 - dx) / 166
			for j in 5:
				var spot := p + Vector2(dx, 0) + Vector2.from_angle(j * TAU / 5) * (30 + 62 * a)
				glint(spot, 24 * (1 - a), WHITE, a * 1.5)
	var leap := smoothstep(1.6, 1.91, t)
	var close := smoothstep(2.31, 3.11, t)
	p = p.lerp(Vector2(mid - 244, 410), close)
	for j in 3:
		var path := PackedVector2Array()
		for i in 26:
			var u := i / 25.0
			path.append(p + Vector2(-1384 * u, 42 + j * 22 - sin(u * 4 - t * 3) * u * 316))
		line(path, [GOLD, Color("16cfff"), WHITE][j], 13 if j != 1 else 31)
	if leap < 1.0:
		pip(p, 1.47 - 0.48 * leap, -0.14 - 0.15 * sin(t * 4), 1, leap, false, leap)
	else:
		var spin := 1.84 + (t - 1.91) * 18
		var scale := 1.73 + 2.54 * close
		halo(p, 147 * scale, Color("59ffffba"))
		draw_set_transform(p, spin, Vector2.ONE * scale)
		dot(Vector2.ZERO, 47, NAVY)
		dot(Vector2.ZERO, 41, CORAL)
		sprite(Art.FACE, Vector2.ZERO, Vector2(86, 71))
		for i in 3:
			draw_arc(Vector2.ZERO, 48, 2.094 * i, 2.094 * i + 1.57, 21, WHITE, 5, true)
		draw_set_transform(Vector2.ZERO)
		for i in 2:
			var a := spin * 0.51 + i * PI
			draw_arc(p, 59 * scale, a, a + 2.3, 28, GOLD if i else ICE, 11, true)
			glint(p + Vector2.from_angle(a) * 59 * scale, 30, WHITE, a)
	if absf(t - 1.91) < 0.16:
		var spark := 1.0 - absf(t - 1.91) / 0.16
		halo(p, 196 * spark, WHITE)
		glint(p, 142 * spark, Color.WHITE, -0.21, 1.52)
	if t < 0.25:
		wipe(0.5 + t / 0.5)
	wash(Color(1, 0.99, 0.87, smoothstep(2.94, 3.1, t)))
