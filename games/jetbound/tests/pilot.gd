extends RefCounted
const Race = preload("res://scripts/race.gd")


# Play using ordinary controls. 0 takes the coast, 1 the middle walk,
# 2 climbs to the express pads. No teleporting or protected test mode.
static func advance(r: Race, lane := 0):
	var x := r.pos.x
	var axis := 1.0
	var jump := false
	var roll := false
	var c := r.course
	for g in c.gates:
		if absf(g - x) < 245:
			roll = true
	for gap in c.gaps:
		var takeoff := 58 if lane == 0 and gap.y - gap.x < 800 else 146
		if gap.x - x < takeoff and x < gap.x and r.dock < 0:
			jump = r.grounded
		if r.dock >= 0 and gap.x - 350 <= x and x < gap.y:
			var pier := c.ledges[r.dock]
			if pier.x + pier.z - x <= 140:
				jump = true
	for s in c.spikes:
		if x > s - 365 and x < s - 110 and r.dock < 0:
			jump = r.grounded
	for b in c.bots:
		if b.z == 0 and absf(b.x - x) < b.y + 139 and absf(r.vel.x) > 340:
			roll = true
	if (
		r.dock >= 0
		and int(c.ledges[r.dock].x) in [25400, 46290, 57300]
		and c.ledges[r.dock].x + c.ledges[r.dock].z - x < 100
	):
		jump = true
	if lane == 2:
		if r.grounded and r.dock < 0 and r.ring_id < 0:
			if r.act == 2 and 51500 < x and x < 51640:
				jump = true
			if r.act == 1 and 4180 < x and x < 4260:
				jump = true
			if r.act == 2 and (4980 < x and x < 5060 or 61560 < x and x < 61735):
				jump = true
		if c.roofs.has(r.dock):
			jump = true
	if lane:
		for start in c.forks:
			if x < start - 270 or x > start + 4400:
				continue
			if r.dock < 0 and x < start:
				jump = r.grounded
			if r.dock >= 0:
				var p := c.ledges[r.dock]
				var step := p.x - start
				if step >= 0 and p.x + p.z - x < (64 if c.boosts.has(r.dock) else 178):
					jump = (lane == 2 or step != 828) and step < 3150
	if r.arena:
		var dx := r.course.finish - 820 - x
		axis = clampf(dx / 120 - r.vel.x * 0.001, -1, 1)
		var phase := fposmod(r.boss_time * 1.75, PI)
		jump = r.grounded and phase >= 0.21 and phase < 0.35
	var held := true
	if lane == 0 and r.jump_start >= 0:
		for start in c.forks:
			if start - 600 < x and x < start + 4800:
				held = r.time - r.jump_start < 0.162
	r.step(axis, jump, held, roll)
