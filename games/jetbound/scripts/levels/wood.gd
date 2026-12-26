extends "res://scripts/trail.gd"


func layout():
	if second:
		root()
	else:
		dew()


func grove(k: int, power: int):
	var n := 5930 + k * 117
	fork(n)
	device(x + 134, y - 165, 602, "cap")
	if k == 2 or k == 3:
		device(x + 884, y - 268, 614, "cap")
		road([V(1764, 226, 750), V(2830, 190, -736), V(3875, 171, 923)])
		road([V(1720, 629, 1649), V(3980, 547, 1023)], 0, power)
	else:
		road([V(905, 219, 1151), V(2390, 204, -811), V(3591, 202, 1230)])
		road([V(1058, 544, 1525), V(3057, 546, 1338 + k * 290)], 0, power)
	crawl(862)
	c.spikes.append(x + 1390)
	gap(x + 2272 + 101 * k, 570)
	c.vents.append(x + 3524)
	fly(4240, 365)
	c.spikes.append(x + 4650)
	end_road(n)


func dew():
	start(Pull)
	hill(908)
	tunnel(1530)
	grove(0, Sail)
	tunnel(1740, Dash)
	flag()
	pool(602)
	wheel(263)
	hill(520, 1340)
	prize(Tide)
	sound([V(440, 92, -539), V(1400, 81, -459)], 2150)
	teeth()
	flag()
	tunnel(1540, Arc)
	hill(850, 1370)
	grove(1, Sun)
	tunnel()
	wheel(222)
	flag()
	hill(630, 1110)
	pool(535)
	teeth()
	hill(936)
	prize(Dash)
	wheel(278)
	grove(2, Pull)
	tunnel(1440, Arc)
	hill(480, 1500)
	flag()
	sound([V(539, 86, -520)], 1700)
	teeth()
	goal()


func root():
	start(Arc)
	hill(902)
	wheel(253)
	pool(535)
	flag()
	tunnel(1550, Sun)
	teeth()
	grove(2, Sail)
	tunnel(1560)
	flag()
	hill(538, 1280)
	sound([V(505, 44, -456), V(1444, 65, -472)], 2190)
	prize(Tide)
	teeth()
	pool(519)
	flag()
	hill(942, 1410)
	wheel(272)
	tunnel(1390, Dash)
	straight(580)
	grove(0, Arc)
	tunnel(1650)
	hill(607)
	flag()
	teeth()
	sound([V(484, 69, -534)], 1710)
	tunnel(1530, Sun)
	hill(897)
	wheel(247)
	grove(3, Pull)
	tunnel(1720, Dash)
	flag()
	hill(520, 1210)
	pool(610)
	teeth()
	hill(928, 1420)
	wheel(281)
	tunnel(1620, Sail)
	goal(2410)
	device(c.finish - 1078, 602, 516, "drum")


func surface(r, i: int, time: float) -> Vector3:
	var l: Vector3 = r.course.ledges[i]
	if devices[i].kind == "drum" and not r.arena:
		l.z = 0
	if r.local.has(i):
		l.y += 26 * sin(PI * clampf((time - r.local[i]) / 0.17, 0, 1))
	return l


func tick(r, _jump: bool, _held: bool, _down: bool):
	var i: int = r.dock
	if not devices.has(i):
		r.local.erase("prime")
		return
	if not r.local.has(i) or r.time - r.local[i] > 0.21:
		r.local[i] = r.time
	if r.jump_buf > 0:
		r.local.prime = true
	r.jump_buf = 0
	if r.time - r.local[i] >= 0.092:
		var high: bool = r.local.has("prime")
		r.leave_ground(false)
		r.vel.y = -1555 if high else -912
		r.local["launch"] = r.time
		r.local["height"] = high
		r.cue.emit("lift")


func enemy_position(course, i: int, time: float) -> Vector2:
	var a: Vector3 = course.bots[i]
	var phase := fposmod(time + i * 0.74, 2.68)
	var f := smoothstep(0.77, 1.09, phase) * (1 - smoothstep(1.22, 2.65, phase))
	if a.z == 0:
		var u := a.x + 72 - 144 * f
		return Vector2(
			u,
			(
				course.floor_y(u)
				- 44
				- 145 * (1 - smoothstep(0.36, 0.91, phase)) * (1 - smoothstep(2, 2.55, phase))
				- 145 * smoothstep(2.25, 2.68, phase)
			)
		)
	return Vector2(a.x + 43 * cos(4 * time), course.floor_y(a.x) - a.z - 189 * (1 - f))


func high(r) -> bool:
	return r.boss_hp != 2


func bell(r) -> Vector2:
	return Vector2(center(r) + 37 * sin(3 * r.boss_time), 218 if high(r) and not r.local.has("pair") else 448)


func hint(r) -> String:
	if r.local.has("pair"):
		return "Catch the second bell!"
	return "Press Jump on the cap" if high(r) else "Let the cap bounce low"


func encounter(r):
	var p := bell(r)
	var height: bool = r.local.get("height", false)
	if (
		not r.grounded
		and r.boss_flash <= 0
		and r.time - r.local.get("launch", -4) < 1.45
		and height == high(r)
		and r.pos.distance_to(p) < 92
	):
		if r.boss_hp == 1 and not r.local.has("pair"):
			r.local.pair = true
			r.cue.emit("star")
		else:
			r.strike(p, false)
			r.local.erase("launch")
			r.local.erase("pair")
			r.boss_flash = 0.57
	elif (
		r.grounded
		and r.dock < 0
		and r.boss_time > 2
		and absf(r.pos.x - center(r)) > 279
		and cos(3 * r.boss_time) > 0.45
		and not r.rolling
	):
		r.hurt(center(r))
