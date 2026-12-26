extends SceneTree
const Pilot = preload("res://tests/deluxe.gd")
const Race = Pilot.Race


func _initialize():
	check.call_deferred()


func check():
	var failures := 0
	var count := 0
	for id in range(21, 41):
		if OS.has_environment("IDS") and str(id) not in OS.get_environment("IDS").split(","):
			continue
		var r := Race.new(id, true)
		var flags := r.course.checks
		for i in flags.size():
			count += 1
			var passed := false
			for path in [0, 2]:
				r = Race.new(id, true)
				r.last_check = flags[i]
				r.respawn()
				for tick in 10900:
					Pilot.advance(r, path)
					if r.finished or r.last_check > flags[i]:
						passed = true
						break
					if r.recover > 0:
						break
				if passed:
					break
			if not passed:
				print("FAIL ", id, " flag ", i, " x ", flags[i], " to ", r.pos)
				failures += 1
		print("Act ", id, " checked ", flags.size())
	print("Cold starts ", count, "   Issues ", failures)
	quit(int(failures > 0))
