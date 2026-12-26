extends "res://scripts/trail.gd"

var rods: Array[Vector2] = []


func layout():
	rods.append(Vector2(836, 378))
	if second:
		eye_wall()
	else:
		mast()


func wire(width: int, bonus: int, shift: int):
	var n := 5770 + width
	fork(n)
	device(x + 42, y - 158, 897, "spar", {"amp": shift})
	device(x + 1104, y - 341, 813, "spar", {"amp": -shift})
	device(x + 1550, y - 128, 836, "spar", {"amp": shift})
	road([V(2540, 178, 686), V(3460, 192, -662), V(4550, 139, 804 + width)])
	if width > 240:
		road([V(2061, 534, 966), V(3305, 504, 1428 + width)], 1, bonus)
	else:
		road([V(2017, 493, 1550), V(4324, 454, 822 + width)], 0, bonus)
	rods.append(Vector2(x + 1320, y))
	rods.append(Vector2(x + 2670, y - 178))
	rods.append(Vector2(x + (2214 if width <= 240 else 2780), y - (534 if width > 240 else 493)))
	rods.append(Vector2(x + 4760, y))
	crawl(523)
	c.spikes.append(x + 1974)
	gap(x + 2880, 514)
	fly(3690, 358)
	c.spikes.append(x + 4105)
	end_road(n)


func strike_zone(n: int):
	rods.append(Vector2(x + 741, y))
	fly(966, 325)
	c.row(x + 1154, 5)
	straight(n)


func mast():
	start(Arc)
	hill(938)
	tunnel(1570)
	straight(650)
	wire(0, Dash, 0)
	tunnel(1640, Sun)
	flag()
	pool(561)
	wheel(261)
	hill(517, 1520)
	strike_zone(1870)
	tunnel(1590, Pull)
	flag()
	sound([V(470, 44, -463), V(1307, 79, 551)], 2132)
	hill(898)
	wire(265, Sail, 52)
	tunnel(1780)
	wheel(231)
	flag()
	teeth()
	prize(Tide)
	hill(542, 1320)
	pool(620)
	strike_zone(1710)
	hill(932, 1380)
	wire(173, Arc, 84)
	tunnel(1760, Dash)
	flag()
	wheel(278)
	hill(536, 1400)
	teeth()
	sound([V(577, 62, -452)], 1650)
	flag()
	tunnel(1690, Pull)
	goal()


func eye_wall():
	start(Pull)
	tunnel()
	hill(943)
	wheel(235)
	flag()
	strike_zone(1770)
	pool(573)
	teeth()
	wire(317, Sun, 64)
	tunnel(1715, Arc)
	flag()
	hill(572, 1380)
	sound([V(490, 71, -423), V(1405, 63, -437)], 2150)
	tunnel(1640, Dash)
	hill(920)
	wheel(265)
	flag()
	teeth()
	strike_zone(1760)
	wire(175, Sail, 90)
	tunnel(1690)
	flag()
	hill(541, 1360)
	pool(621)
	teeth()
	hill(958)
	prize(Tide)
	wheel(265)
	sound([V(544, 86, -503)], 1712)
	tunnel(1720, Arc)
	straight(533)
	wire(430, Dash, 118)
	tunnel(1600, Pull)
	flag()
	wheel(258)
	hill(679, 1090)
	teeth()
	pool(491)
	goal(2570)
	device(c.finish - 1001, 541, 362, "safe", {"amp": 64})


func surface(r, i: int, time: float) -> Vector3:
	var l: Vector3 = r.course.ledges[i]
	if devices[i].kind == "safe":
		if not r.arena:
			l.z = 0
		l.y += 22 * cos(time * 2)
	l.x += devices[i].amp * sin(time * 1.75)
	return l


func phase(r, i: int) -> float:
	var key := 100 + i
	return fposmod(r.time - r.local[key], 2.57) if r.local.has(key) else -1


func delay(i: int) -> float:
	return 0.9 if i % 4 == 1 and not (i > 8 and second) else 1.24


func hazards(r):
	for i in rods.size():
		var p := rods[i]
		var dx: float = r.pos.x - p.x
		if absf(dx) > 1040:
			r.local.erase(100 + i)
			continue
		if dx > -802 and not r.local.has(100 + i):
			r.local[100 + i] = r.time
		var age := phase(r, i)
		if (
			i != 0
			and age >= delay(i)
			and age <= delay(i) + 0.47
			and absf(dx) < 134
			and r.pos.y >= p.y - 62
			and r.pos.y <= p.y + 8
		):
			r.hurt(p.x)
	for i in r.course.bots.size():
		var a: Vector3 = r.course.bots[i]
		if a.z > 0 or r.broken.has(i) or absf(r.pos.x - a.x) > 166:
			continue
		if fposmod(r.time + i, 2.8) > 2.24 and r.grounded and r.dock < 0 and not r.rolling:
			r.hurt(a.x)


func enemy_position(course, i: int, time: float) -> Vector2:
	var a: Vector3 = course.bots[i]
	if a.z == 0:
		return Vector2(a.x + 42 * sin(time * 3 + i), course.floor_y(a.x) - 36)
	var f := fposmod(time + i * 0.747, 3)
	return Vector2(a.x + 75 * cos(time * 3 + i), course.floor_y(a.x) - a.z - (1 - sin(PI * f / 3)) * 178)


func target(r) -> float:
	return center(r) + [-321, 327, -344][r.boss_hp - 1]


func hint(r) -> String:
	return "Jump onto the white bars!" if r.local.has("aim") else "Stand by the yellow mast"


func encounter(r):
	if r.boss_flash > 0:
		return
	var dx: float = r.pos.x - target(r)
	if not r.local.has("aim"):
		if absf(dx) < 106 and r.grounded and r.dock < 0:
			r.local.aim = r.time
			r.cue.emit("rev")
	elif r.time - r.local.aim > 1.29:
		r.local.erase("aim")
		r.local.bolt = r.time
		r.local.point = target(r)
		if r.dock >= 0 and devices.has(r.dock):
			r.strike(Vector2(target(r), 545), false)
		elif absf(dx) < 159:
			r.hurt(target(r))
