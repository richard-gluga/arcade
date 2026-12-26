extends "res://scripts/trail.gd"

var pawl := -1


func layout():
	if second:
		first_light()
	else:
		halo()


func gears(k: int, bonus: int):
	var n := 5840 + 113 * k
	fork(n)
	device(x + 665, y - 169, 746, "ring", {"trigger": x, "contact": y})
	device(x + 1553, y - 355, 811, "ring", {"trigger": x + 822, "contact": y - 169})
	if second:
		device(x + 1237, y - 114, 975, "fan")
	else:
		device(x + 1183, y - 109, 802, "lift")
		device(x + 2251, y - 180, 798, "lift")
	road(
		[
			V(2246 if second else 3140, 178, -669),
			V(3210 if second else 4124, 184, 796),
			V(4376 if second else 5088, 141, 612)
		]
	)
	if k % 2:
		road([V(2468, 528, 775), V(3487, 549, 1464 + k * 61)], 1, bonus)
	else:
		road([V(2441, 544, 1384), V(4182, 501, 880)], 0, bonus)
	c.spikes.append(x + 1446)
	crawl(1861)
	gap(x + 2400 + 132 * k, 590)
	crawl(3384)
	c.vents.append(x + 3915)
	fly(4237, 314)
	c.spikes.append(x + 4920 + k * 112)
	end_road(n)


func halo():
	start(Pull)
	tunnel(1630)
	hill(884)
	straight(668)
	gears(0, Dash)
	tunnel(1630, Sail)
	flag()
	wheel(257)
	hill(541, 1280)
	teeth()
	pool(584)
	tunnel(1570, Arc)
	flag()
	hill(950, 1570)
	wheel(283)
	sound([V(517, 89, -516)], 1720)
	gears(1, Sun)
	tunnel(1730, Pull)
	flag()
	hill(527, 1410)
	springboard(824, 767, 406)
	pool(565)
	tunnel(1530, Tide)
	hill(928)
	straight(561)
	gears(2, Dash)
	tunnel(1680)
	wheel(264)
	flag()
	prize(Pull)
	hill(579, 1340)
	sound([V(462, 44, -469), V(1394, 92, -461)], 2160)
	teeth()
	goal(1470)


func first_light():
	start(Sail)
	hill(941, 1340)
	wheel(256)
	tunnel(1650)
	flag()
	prize(Pull)
	pool(593)
	gears(1, Sun)
	tunnel(1650, Arc)
	flag()
	hill(505, 1570)
	sound([V(504, 41, -479), V(1414, 63, -528)], 2220)
	teeth()
	hill(886, 1380)
	wheel(280)
	tunnel(1720, Dash)
	flag()
	teeth()
	straight(668)
	gears(2, Pull)
	tunnel(1530)
	hill(484, 1460)
	flag()
	pool(605)
	springboard(747, 876, 419)
	tunnel(1420, Tide)
	hill(905)
	wheel(240)
	flag()
	sound([V(471, 54, -539)], 1698)
	gears(3, Sun)
	tunnel(1650, Dash)
	flag()
	hill(569, 1390)
	pool(602)
	teeth()
	hill(910)
	wheel(279)
	tunnel(1510, Arc)
	goal(2880)
	pawl = device(c.finish - 871, 353, 408, "catch")


func amount(r, i: int, time: float) -> float:
	if not r.local.has(i):
		return 0
	var age: float = time - r.local[i]
	if devices[i].kind == "lift":
		return 0.5 - 0.5 * cos(3.36 * age)
	return smoothstep(0, 0.29, age)


func surface(r, i: int, time: float) -> Vector3:
	var l: Vector3 = r.course.ledges[i]
	var d: Dictionary = devices[i]
	match d.kind:
		"catch":
			if r.boss_hp != 1 or not r.arena:
				l.z = 0
		"lift":
			l.y -= 118 * amount(r, i, time)
		_:
			if amount(r, i, time) < 1:
				l.z = 0
	return l


func tick(r, _jump: bool, _held: bool, down: bool):
	for i in devices:
		var d: Dictionary = devices[i]
		if r.local.has(i):
			continue
		var dx: float = r.pos.x - r.course.ledges[i].x
		var activate := false
		match d.kind:
			"ring":
				var a: float = r.pos.x - d.trigger
				activate = (
					r.grounded and absf(r.pos.y - d.contact) < 35 and a > -80 and a < 274 and (down or r.rolling)
				)
			"lift":
				activate = r.dock == i
			"fan":
				activate = dx > -492 and dx < 261 and not r.grounded and r.pos.y < r.course.ledges[i].y - 14
		if activate:
			r.local[i] = r.time
			r.cue.emit("lift")
	if (
		r.arena
		and r.boss_hp < 3
		and r.grounded
		and r.dock < 0
		and absf(r.pos.x - center(r) + 225) < 139
		and r.jump_buf > 0
	):
		r.leave_ground(false)
		r.vel.y = -1531
		r.cue.emit("lift")


func enemy_position(course, i: int, time: float) -> Vector2:
	var a: Vector3 = course.bots[i]
	if a.z == 0:
		var u := a.x + a.y * sin(2.6 * time + i)
		return Vector2(u, course.floor_y(u) - 43)
	var v := 0.5 + 0.5 * cos(time * 3.11 + i)
	return Vector2(a.x + 72 * sin(time * 2.5), course.floor_y(a.x) - a.z - v * 103)


func socket(r) -> Vector2:
	return Vector2(center(r) - 269, 207)


func pin(r) -> Vector2:
	return Vector2(center(r) + 152, 353)


func hint(r) -> String:
	if r.boss_hp == 3:
		return "Roll under the wings"
	if r.boss_hp == 2 or r.pos.y > 590:
		return "Jump on the bell • land on gold"
	return "Leap left with the stone!"


func encounter(r):
	var dx: float = r.pos.x - center(r)
	match r.boss_hp:
		3:
			if r.grounded and r.rolling and absf(dx + 225) < 109:
				r.strike(Vector2(center(r) - 225, 703), false)
				r.boss_flash = 0.37
			elif dx > -63 and r.pos.y > 562 and r.boss_time > 0.65:
				r.hurt(center(r) + 327)
		2:
			if not r.grounded and r.vel.y >= 0 and absf(dx - 152) < 201 and absf(r.pos.y - 353) < 27:
				r.strike(pin(r), false)
				r.pos.y = 353
				r.vel.y = 0
				r.grounded = true
				r.dock = pawl
				r.angle = 0
				r.boss_flash = 0.31
		1:
			if not r.grounded and (r.pos - Vector2(0, 45)).distance_to(socket(r)) < 113:
				r.strike(socket(r), false)
