extends SceneTree
# Production clock and scene drawing. Fast-forward each isolated run outside
# its sample. No fixed video step, VSync overrides, or screenshot readback.
const Game = preload("res://scripts/game.gd")
const Tour = preload("res://tests/tour.gd")
var g: Game
var ticks := 0
var act := 2
var ongoing := false
var ending := false
var frames := 0
var samples := 0
var failures := 0


func _initialize():
	setup.call_deferred()


func setup():
	g = Game.new()
	g.headless_test = true
	g.profile = "user://live-%d.save" % OS.get_process_id()
	root.add_child(g)
	g.set_physics_process(false)
	next()


func next():
	act += 1
	ticks = 0
	frames = 0
	if act > Game.Journey.COUNT:
		g.active = false
		print("Rendered ", samples, " clips. Faults ", failures)
		quit(failures)
		return
	var r := Tour.Race.new(act)
	g.install(r)
	for i in 120 * 127:
		if act % 2 and r.pos.x >= r.course.stage.forks[0].x - 410:
			break
		if not act % 2 and r.arena:
			break
		Tour.advance(r, 2)
	ongoing = true


func _process(_dt):
	if ongoing:
		frames += 1
	return false


func _physics_process(dt):
	if not ongoing:
		return false
	ticks += 1
	if ending:
		g.advance_story(dt, false)
		if not g.story or ticks > 1500:
			if g.story or not g.hud.visible:
				failures += 1
			print("Final shot ", ticks, " ticks, ", frames, " draws")
			ongoing = false
			next.call_deferred()
		return false
	Tour.advance(g.race, 2)
	g.queue_scene()
	if ticks >= 276:
		if frames < 1 or g.race.recover > 0:
			failures += 1
		samples += 1
		print("Act ", act, " ", frames, " draws, 276 ticks, x ", roundi(g.race.pos.x))
		if act == 20:
			for i in 1200:
				if g.race.finished:
					break
				Tour.advance(g.race, 2)
			if not g.race.finished:
				failures += 1
			g.show_story(true)
			ending = true
			ticks = 0
			frames = 0
		else:
			ongoing = false
			next.call_deferred()
	return false
