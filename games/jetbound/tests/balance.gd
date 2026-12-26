extends SceneTree
const Tour = preload("res://tests/tour.gd")
const Race = Tour.Race
var failures := 0
var trace := OS.get_environment("TRACE") != ""


func _initialize():
	run.call_deferred()


func run():
	for act in range(3, Race.Journey.COUNT + 1):
		if OS.has_environment("ACT") and act != int(OS.get_environment("ACT")):
			continue
		if OS.has_environment("LEVEL") and Race.Journey.level(act) != int(OS.get_environment("LEVEL")):
			continue
		var times := []
		var all_boxes := {}
		var stages := {}
		var sample = Race.new(act)
		for lane in 3:
			if OS.has_environment("LANE") and lane != int(OS.get_environment("LANE")):
				continue
			var r := Race.new(act)
			var loops := {}
			var docks := {}
			var pads := {}
			var hits := []
			var jams := []
			var far := 0.0
			var stuck := 0
			var notes := []
			for tick in 120 * 135:
				var h := r.hearts
				var jam := r.jammed
				var last := r.dock
				var hp := r.boss_hp
				var prev := r.boosting
				Tour.advance(r, lane)
				if r.hearts < h or r.recover > 0:
					hits.append(int(r.pos.x))
				if r.jammed and not jam:
					jams.append(int(r.pos.x))
				if r.ring_id >= 0:
					loops[r.ring_id] = true
				if r.dock >= 0:
					docks[r.dock] = true
					if r.boosting > prev and r.course.boosts.has(r.dock):
						pads[r.dock] = true
				if r.pos.x > far + 1 or r.arena:
					far = r.pos.x
					stuck = 0
				else:
					stuck += 1
				if (
					trace
					and r.pos.x > float(OS.get_environment("FROM"))
					and (not OS.has_environment("TO") or r.pos.x < float(OS.get_environment("TO")))
					and (tick % 26 == 0 or last != r.dock or h != r.hearts or hp != r.boss_hp)
				):
					print(
						(
							"%6.2f  %5d %4d  v%5d %5d  d%2d  %s %s  hp%d "
							% [
								r.time,
								r.pos.x,
								r.pos.y,
								r.vel.x,
								r.vel.y,
								r.dock,
								"R" if r.rolling else "-",
								"G" if r.grounded else "-",
								r.boss_hp
							]
						),
						r.local if r.arena else ""
					)
				if r.finished or r.recover > 0 or stuck > 280 or r.boss_time > 35:
					break
				if lane == 2:
					if r.dock >= 0 and r.course.stage.devices.has(r.dock) and not stages.has("ride"):
						stages.ride = true
						resume_test(r)
					if r.arena and r.boss_hp == 2 and not stages.has("boss"):
						stages.boss = true
						resume_test(r)
			all_boxes.merge(r.opened)
			if lane == 2 and (loops.size() != r.course.loops.size() or pads.size() != r.course.boosts.size()):
				fail("Missed express pad or loop in %d" % act)
			times.append(r.elapsed)
			if not r.finished or (lane == 2 and (hits or jams)):
				failures += 1
			print(
				(
					"A%02d L%d  %5d %5.2fs  %s  hit%s jam%s  loops%d/%d pads%d/%d boxes%d/%d  boss%d docks"
					% [
						act,
						lane,
						r.pos.x,
						r.elapsed,
						"OK" if r.finished else "FAIL",
						hits,
						jams,
						loops.size(),
						r.course.loops.size(),
						pads.size(),
						r.course.boosts.size(),
						r.opened.size(),
						r.course.boxes.size(),
						r.boss_hp
					]
				),
				docks.keys()
			)
		if times.size() == 3 and times[2] + 2 >= minf(times[0], times[1]):
			print("No express advantage")
			failures += 1
		if times.size() == 3 and OS.has_environment("STRICT"):
			probe(sample)
			if all_boxes.size() != sample.course.boxes.size():
				for i in sample.course.boxes.size():
					if not all_boxes.has(sample.course.boxes[i].base.x):
						print("Box off replay line ", sample.course.boxes[i].base.x)
			for checkpoint in sample.course.checks:
				if sample.course.water(checkpoint):
					fail("wet flag %d" % checkpoint)
				var check = Race.new(act)
				check.last_check = checkpoint
				check.respawn()
				for tick in 1150:
					Tour.advance(check, 0)
					if check.pos.x > checkpoint + 3300 or check.finished or check.arena or check.recover > 0:
						break
				if check.recover > 0 or check.pos.x < checkpoint + 1700 and not (check.arena or check.finished):
					fail("retry %d stalled %d" % [checkpoint, check.pos.x])
			for period in [24, 36]:
				var mash = Race.new(act)
				for tick in 120 * 12:
					mash.step(1, tick % period == 0, tick % period < period * 0.64, false)
				if mash.pos.x > sample.course.gates[1]:
					fail("upright bypass")
				mash = Race.new(act)
				for tick in 120 * 85:
					var roll: bool = mash.near_gate(164)
					mash.step(1, tick % period == 0 and not roll, tick % period < period * 0.64, roll)
					if mash.finished or mash.arena or mash.restarts >= 3:
						break
				if mash.finished or mash.arena or mash.restarts == 0:
					fail("mash got to %d" % mash.pos.x)
				var rush := Race.new(act)
				for press in 6:
					rush.step(0, true, true, true)
					for gap in 6:
						rush.step(0, false, false, true)
				rush.step(1, false, false, false)
				for tick in 120 * 100:
					var roll := rush.near_gate(164)
					rush.step(1, tick % period == 0 and not roll, tick % period < period * 0.64, roll)
					if rush.finished or rush.arena or rush.restarts >= 3:
						break
				if rush.finished or rush.arena or rush.restarts == 0:
					fail("charged mash bypass %d at %d" % [act, period])
			print(
				(
					"A%02d retries %d, mash x2 (upright, rolling, six-tap), resume "
					% [act, sample.course.checks.size()]
				),
				stages.keys()
			)
	print("Issues: ", failures)
	quit(1 if failures else 0)


func fail(reason: String):
	failures += 1
	print("Problem ", reason)


func resume_test(r: Race):
	var bytes := var_to_bytes(r.snapshot())
	var a = Race.restore(bytes_to_var(bytes))
	var b = Race.new(r.act)
	var fields := r.snapshot()
	for key in Race.STATE:
		b.set(key, fields[key])
	if not a or not b or a.snapshot() != r.snapshot():
		fail("resume mismatch %d" % r.pos.x)
		return
	for i in 80:
		Tour.advance(a, 2)
		Tour.advance(b, 2)
	if a.snapshot() != b.snapshot():
		fail("replay mismatch")


# Isolated contact tests, separate from the full input-only runs above.
func probe(r: Race):
	var c := r.course
	if r.act % 2 == 0:
		# Lose all carried powers and launch from the last flag at rest.
		# Vary the game clock so lifts are at different phases on entry.
		for delay in [0.0, 0.47, 1.31]:
			var retry := Race.new(r.act)
			retry.last_check = c.checks.back()
			retry.respawn()
			for tick in roundi(120 * delay):
				retry.step(0, false, false, false)
			for tick in 120 * 42:
				Tour.advance(retry, 2)
				if retry.finished or retry.recover > 0 or retry.powers:
					break
			if not retry.finished or retry.boss_hp != 0 or retry.powers:
				fail("unpowered boss %d at %.2f s, hp %d, pos %s" % [r.act, delay, retry.boss_hp, retry.pos])
		print("A%02d unpowered encounter x3" % r.act)
	var skills := {}
	for box in c.boxes:
		r.pos = box.base
		r.collect_boxes()
		skills[box.kind] = true
		if not r.opened.has(box.base.x) or not r.powers.has(box.kind):
			fail("box %d" % box.base.x)
	if skills.size() < 6:
		fail("missing skill")
	for pos in c.spikes:
		r.respawn()
		r.invulnerable = 0
		r.pos = Vector2(pos, c.floor_y(pos))
		r.interact()
		if r.hearts == 3:
			fail("no spike contact %d" % pos)
	for taps in [1, 6]:
		r = Race.new(r.act)
		for j in taps:
			r.step(0, true, true, true)
			for k in 6:
				r.step(0, false, false, true)
		r.step(0, false, false, false)
		if not r.rolling or r.vel.x < 978 + 150 * (taps - 1):
			fail("launch")
	if r.act in [7, 8]:
		for i in c.stage.devices:
			if c.stage.devices[i].kind != "car":
				continue
			for speed in [270, 900, 1700, -650]:
				r = Race.new(r.act)
				var deck := r.deck(i)
				r.pos = Vector2(deck.x + deck.z * 0.5, deck.y)
				r.dock = i
				r.vel.x = speed
				r.step(signf(speed), false, false, false)
				if r.dock != i or absf(r.pos.x - r.deck(i).x - deck.z * 0.5 - r.vel.x * Race.DT) > 0.1:
					fail("car carry")
				r.step(signf(speed), true, true, false)
				if r.grounded or absf(r.vel.x - speed) > 161:
					fail("car takeoff")
				resume_test(r)

	if r.act in [11, 12]:
		for press in [-1, 0, 6, 10]:
			r = Race.new(r.act)
			var i: int = c.stage.devices.keys()[0]
			var cap := r.deck(i)
			r.pos = Vector2(cap.x + 202, cap.y)
			r.dock = i
			r.grounded = true
			if press == 0:
				r.jump_buf = 0.08
			for j in 14:
				r.step(0, press > 0 and j == press, true, false)
			if r.grounded or r.local.get("height") != (press >= 0):
				fail("rebound %d" % press)

	if r.act in [13, 14]:
		for speed in [719, 720, 721, 1730]:
			r = Race.new(r.act)
			var a: Vector3 = c.ledges[0]
			r.pos = Vector2(a.x, a.y)
			r.vel.x = speed
			r.step(1, false, false, false)
			for tick in 22:
				r.step(-1, false, false, false)
			if (r.dock == 0) != (speed >= 720):
				fail("crust %d" % speed)

	if r.act in [17, 18]:
		r = Race.new(r.act)
		var rod: Vector2 = c.stage.rods[1]
		r.pos = rod
		r.vel = Vector2.ZERO
		r.started = true
		r.time = 3.0
		r.local[101] = r.time - c.stage.delay(1) + Race.DT * 2
		var restored = Race.restore(r.snapshot())
		for i in 4:
			restored.step(0, false, false, false)
		if restored.hearts != 2:
			fail("live rail after restore")
		r.local[101] = r.time
		for i in c.bots.size():
			r.broken[i] = true
		for i in 132:
			r.step(1, i == 8, true, false)
		if r.hearts != 3 or r.pos.x < rod.x + 177:
			fail("rail escape")
