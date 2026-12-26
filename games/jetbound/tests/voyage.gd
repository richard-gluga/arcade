extends SceneTree
const Shell = preload("res://scripts/deluxe/console.gd")
const Pilot = preload("res://tests/deluxe.gd")
const J = Shell.Journey
var g: Shell
var failures := 0


func _initialize():
	begin.call_deferred()


func verify(ok: bool, caption: String):
	if not ok:
		failures += 1
		printerr("FAIL ", caption)


func begin():
	g = Shell.new()
	g.testing = true
	g.book.root = "user://story-%d-%d-" % [OS.get_process_id(), Time.get_ticks_usec()]
	root.add_child(g)
	g.set_physics_process(false)
	g.select()
	var seconds := 0.0
	var pairs := 0
	for id in J.ORDER:
		if g.page == "film":
			pairs += 1
			g.end_film(0, true)
		verify(g.race.act == id and g.page == "card", "load " + str(id))
		g.open_page("play")
		var r := g.race
		for t in 39000:
			Pilot.advance(r, 2)
			if r.finished or r.recover > 0:
				break
			if t == 437:
				g.save()
				var profile := g.book.read_slot(1)
				verify(profile.get("run") == r.snapshot(), "mid-act suspension " + str(id))
		verify(r.finished, "finish " + str(id))
		if not r.finished:
			break
		g.finish()
		if g.page == "film":
			pairs += 1
			g.end_film(0, true)
		verify(g.page == "results" and g.book.data.clears.has(id), "clear screen")
		var after := g.book.read_slot(1)
		verify(after.get("run") == r.snapshot(), "act clear suspension " + str(id))
		seconds += r.elapsed
		print(
			"Act ",
			id,
			" ",
			r.course.title,
			"  ",
			g.hud.stamp(r.elapsed),
			"   medal ",
			g.ui.RANKS[g.book.data.ranks[id]]
		)
		g.select()
	verify(g.page == "credits" and pairs == 18, "credits and interludes")
	verify(g.book.data.times.size() == 30 and g.book.data.clears.size() == 30, "campaign records")
	g.select()
	verify(g.page == "home", "end")
	print("Total ", g.hud.stamp(seconds), "   cutscenes ", pairs, "   Issues ", failures)
	g.active = false
	quit(int(failures > 0))
