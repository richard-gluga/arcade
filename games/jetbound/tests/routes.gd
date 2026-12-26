# Every segment is reached by playing from the starting flag. Precompute
# the pickups and enemy state so a cut doesn't stall playback.
extends "res://tests/showcase.gd"

const CUTS := {
	0: [1, 0, 1520],
	480: [1, 0, 12100],
	930: [1, 1, 10900],
	1410: [1, 2, 10600],
	2190: [1, 0, 17620],
	2670: [1, 0, 17620],
	3090: [2, 2, 51000],
	3750: [2, 2, 45250],
}
const LENGTH := 4320
const SHOTS := {
	65: "approach",
	149: "stop",
	237: "rolling",
	545: "reef",
	623: "hop",
	720: "low",
	852: "geyser",
	947: "sign",
	1076: "step",
	1300: "middle",
	1588: "climb",
	1772: "top",
	1878: "pad",
	2010: "shortcut",
	2265: "causeway",
	2369: "crack",
	2425: "buckling",
	2505: "fall",
	2905: "escape",
	3165: "vent",
	3305: "inlet",
	3388: "planks",
	3596: "spikes",
	3850: "upper",
	4008: "express",
	4160: "clear"
}
var starts := {}
var lane := 0
var folder := OS.get_environment("CAPTURE_DIR")


func setup():
	super()
	for tick in CUTS:
		var cut: Array = CUTS[tick]
		var run := Game.Race.new(cut[0])
		for i in 120 * 100:
			if run.pos.x >= cut[2]:
				break
			Pilot.advance(run, cut[1])
		assert(run.pos.x >= cut[2])
		starts[tick] = run
	if folder.is_empty():
		return
	recording = false
	game.headless_test = true
	game.update_music()
	DirAccess.make_dir_recursive_absolute(folder)
	for i in LENGTH:
		advance()
		if SHOTS.has(ticks):
			await snap(SHOTS[ticks])
		if ticks == 1588:
			game.hud.paused = true
			await snap("pause")
			game.hud.paused = false
	quit()


func snap(title: String):
	var r := game.race
	print(
		title,
		" x",
		roundi(r.pos.x),
		" y",
		roundi(r.pos.y),
		" dock",
		r.dock,
		" jammed ",
		r.jammed,
		" roll ",
		r.rolling
	)
	game.queue_scene()
	await process_frame
	await RenderingServer.frame_post_draw
	root.get_texture().get_image().save_png(folder.path_join(title + ".png"))


func advance():
	if starts.has(ticks):
		lane = CUTS[ticks][1]
		game.install(starts[ticks])
	if ticks < 195:
		game.race.step(1, false, false, false)
	elif ticks >= 2356 and ticks < 2670:
		# Stop on the cracked span to show the consequence and retry.
		game.race.step(0, false, false, false)
	else:
		Pilot.advance(game.race, lane)
	ticks += 1


func _physics_process(_delta):
	if not recording:
		return false
	advance()
	game.queue_scene()
	if ticks == LENGTH - 30:
		game.headless_test = true
		game.update_music()
	return ticks > LENGTH
