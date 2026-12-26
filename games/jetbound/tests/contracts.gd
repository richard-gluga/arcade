extends SceneTree
# Try each contract on the two ordinary Pip routes. For chains, add one early
# Trick per airborne stretch until the target is reached. No starting bonuses.
const Shell = preload("res://scripts/deluxe/console.gd")
const Pilot = preload("res://tests/deluxe.gd")
var g: Shell


func _initialize():
	run.call_deferred()


func attempt(id: int, lane: int) -> bool:
	g.launch(id, false)
	g.open_page("play")
	var r := g.race
	var airborne := 0
	for tick in 120 * 320:
		airborne = 0 if r.grounded else airborne + 1
		r.trick = id % 5 == 2 and r.run.best < 4 and airborne == 8 and r.ring_id < 0
		Pilot.advance(r, lane)
		if r.finished or r.recover > 0:
			break
	if not r.finished or not g.book.passed(r):
		return false
	g.finish()
	print("Act %02d   L%d   %s   best chain %d   hits %d" % [id, lane, g.book.goal(id), r.run.best, r.run.damage])
	return g.record and g.book.data.tasks.has(id) and g.book.read_slot(1).tasks.has(id)


func run():
	g = Shell.new()
	g.testing = true
	g.headless_test = true
	g.book.root = "user://contracts-%d-%d-" % [OS.get_process_id(), Time.get_ticks_usec()]
	root.add_child(g)
	g.set_physics_process(false)
	g.mode = "Challenge"
	var issues := 0
	for id in range(1, Shell.Journey.TOTAL + 1):
		if OS.has_environment("IDS") and not str(id) in OS.get_environment("IDS").split(","):
			continue
		if not attempt(id, 2) and not attempt(id, 0):
			printerr("FAIL contract ", id)
			issues += 1
	print("Contracts ", g.book.data.tasks.size(), "   Issues ", issues)
	g.active = false
	quit(int(issues > 0))
