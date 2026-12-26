extends SceneTree
const Race = preload("res://scripts/race.gd")
const P = Race.Power
var fail := 0
var n := 0


func verify(ok: bool, what: String):
	n += 1
	if not ok:
		printerr("FAIL ", what)
		fail += 1


func floor_run() -> Race:
	var r := Race.new(1, true)
	r.course.gates.clear()
	r.course.boxes.clear()
	r.course.bots.clear()
	r.course.pads.clear()
	r.course.hills = [Vector2(-100, 680), Vector2(52001, 680)]
	return r


func leap(power: int, hero := 0) -> Race:
	var r := floor_run()
	r.run.hero = hero
	if power >= 0:
		r.powers[power] = 9.0
	r.step(0, true, true, false)
	for i in 72:
		r.step(0, false, true, false)
	return r


func _initialize():
	for item in range(6, 10):
		var r := floor_run()
		r.course.box(item, r.pos.x)
		r.step(0, false, false, false)
		verify(r.powers.has(item), "power " + str(item))
		var copy = Race.restore(bytes_to_var(var_to_bytes(r.snapshot())))
		verify(copy and copy.powers == r.powers, "power restore")
	var r := leap(P.WING)
	r.step(0, true, true, false)
	verify(r.vel.y < -910 and r.run.hop, "updraft")
	r.step(0, true, true, false)
	verify(r.vel.y > -955, "no third jump")
	r = leap(-1, 2)
	r.step(0, true, true, false)
	verify(r.vel.y < -900 and r.run.hop, "Dot")
	r = leap(-1, 1)
	r.step(0, false, true, false, true)
	verify(r.gliding, "Gale sail")
	r.step(0, true, true, true)
	verify(r.vel.y > 1000 and r.vel.x > 1100, "Gale dive")
	r = leap(P.DASH)
	r.step(0, true, true, false, true)
	verify(r.air_spent and r.vel.y < -1000 and r.vel.x > 1000, "angled dash")
	r = leap(-1)
	r.tricks_held = true
	for i in 65:
		r.step(0, false, true, true)
		if r.grounded:
			break
	verify(r.grounded and r.dash_rolling and r.vel.x > 1200, "drop dash")
	r = leap(-1)
	r.course.walls.append(Vector2(r.pos.x + 33, 680))
	r.trick = true
	r.step(0, false, true, false)
	verify(r.vel.x < -700 and r.vel.y < -1100, "wall kick")
	r = floor_run()
	r.powers[P.BUBBLE] = 3.0
	r.hurt(0)
	verify(not r.powers.has(P.BUBBLE) and r.hearts == 3, "bubble")
	r = floor_run()
	r.course.gates.append(820)
	r.powers[P.PHASE] = 3.0
	for i in 120:
		r.step(1, false, false, false)
	verify(r.pos.x > 1000 and not r.rolling, "phase")
	r = floor_run()
	r.course.bots.append(Vector3(r.pos.x + 183, 0, 0))
	r.powers[P.COMET] = 3.0
	r.vel.x = 607
	r.step(1, false, false, true)
	verify(r.broken.has(0), "comet")
	r = floor_run()
	r.course.rails.append(Vector3(255, 680, 2000))
	r.dock = r.course.pier(255, 680, 2000)
	r.step(1, false, false, false)
	verify(r.run.rail and r.vel.x >= 1240, "grind")
	r = floor_run()
	r.course.gates.append(2500)
	r.run.hard = true
	for i in 300:
		r.step(1, false, false, false)
		if r.hearts < 3:
			break
	verify(r.hearts == 2, "hard saw")
	for id in range(21, 41):
		var c := Race.new(id, true)
		for period in [24, 36]:
			c = Race.new(id, true)
			for i in 120 * 120:
				c.step(1, i % period == 0, true, c.near_gate(194))
				if c.recover > 0 or c.jammed or c.finished or c.arena:
					break
			verify(c.recover > 0 or c.jammed, "mash stopped " + str(id) + " period " + str(period))
	print("Movement and hazards ", n, " checks, Issues ", fail)
	quit(int(fail > 0))
