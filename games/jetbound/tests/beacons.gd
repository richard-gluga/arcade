extends SceneTree
const Race = preload("res://scripts/race.gd")
const Pilot = preload("res://tests/deluxe.gd")
var issues := 0


func _initialize():
	run.call_deferred()


# Isolate a fork. Start from its flat approach and drive the runner using
# ordinary directional and jump inputs, without adding powers or moving decks.
func pickup(id: int, index: int, distance: int, second: int, hold: int) -> bool:
	var r := Race.new(id, true)
	var c := r.course
	var start: float = c.forks[mini(index, c.forks.size() - 1)]
	var x := start - 474
	r.pos = Vector2(x, c.floor_y(x))
	var dest: Vector2 = c.treasure[index]
	var leaps := 0
	var timer := 0
	for tick in 1200:
		var offset: float = r.pos.x - start
		var jump := (
			r.grounded
			and ((leaps == 0 and offset >= distance) or (leaps > 0 and offset >= second + 810 * (leaps - 1)))
		)
		if second < 0 and leaps > 0:
			jump = r.grounded and r.dock >= 0 and r.deck(r.dock).x + r.deck(r.dock).z - r.pos.x < -second
		if jump:
			leaps += 1
			timer = hold
		r.step(1, jump, timer > 0, false)
		timer -= 1
		if r.run.shards & (1 << index):
			return true
		if r.pos.x > dest.x + 147 or r.recover > 0:
			break
	return false


func run():
	var count := 0
	for id in 30:
		if OS.has_environment("IDS") and not str(id + 1) in OS.get_environment("IDS").split(","):
			continue
		var r := Race.new(id + 1, true)
		var c := r.course
		var hit := {}
		if id < 20:
			for path in [0, 2]:
				var q := Race.new(id + 1, true)
				for j in 16000:
					Pilot.advance(q, path)
					if q.pos.x > c.treasure[2].x + 300 or q.finished:
						break
				for k in 3:
					if q.run.shards & (1 << k):
						hit[k] = true
		for k in 3:
			if hit.has(k):
				count += 1
				continue
			var dest: Vector2 = c.treasure[k]
			var start: float = c.forks[mini(k, c.forks.size() - 1)]
			var offsets := [20000, -148, 52, -325, 232, 466]
			if k == 2:
				offsets = [-156, 30, 282, -356, 470]
			for first in offsets:
				for second in [-135, -75, -189, 554, 856, 1187, 1446, 1912, 2140, 20000]:
					if first == 20000 and second != 554:
						continue
					if pickup(id + 1, k, first, second, 112):
						hit[k] = true
						break
				if hit.has(k):
					break
			if not hit.has(k):
				print(
					"FAIL ",
					id + 1,
					" fragment ",
					k + 1,
					" origin ",
					start,
					" delta ",
					dest - Vector2(start, c.floor_y(start))
				)
				issues += 1
			else:
				count += 1
		if id >= 20:
			var x := c.portal.x
			r.pos = Vector2(x - 503, c.floor_y(x - 503))
			for i in 186:
				r.step(1, false, false, false, true)
				if r.run.gate:
					break
			if not r.run.gate:
				issues += 1
				print("FAIL gate ", id + 1)
		print("Act ", id + 1, "  ", hit.size(), "/3   drones ", c.bots.size())
	print("Local pickups ", count, "   Issues ", issues)
	quit(int(issues > 0))
