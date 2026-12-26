# Short cuts from live races. Fast-forward between cuts with the same
# pilot used for both full-course regression tests, then vary player input.
extends "res://tests/showcase.gd"

const CUTS := {
	0: [1, 0],
	432: [1, 566],
	840: [1, 1730],
	1060: [1, 2100],
	1212: [1, 2970],
	1632: [1, 3260],
	2040: [2, 0],
	2460: [2, 7800],
}
const LENGTH := 2880
const SHOTS := {
	126: "dash-box",
	180: "pickup",
	223: "jump",
	255: "dash",
	449: "guard-box",
	541: "guard",
	684: "magnet-box",
	808: "magnet",
	866: "tide-box",
	760: "stack",
	1206: "surf",
	1162: "crossing",
	1240: "sail-box",
	1472: "glide",
	1662: "arc-box",
	1729: "zap",
	1931: "chain",
	2072: "dusk-box",
	2122: "pull",
	2348: "sunset",
	2574: "boss-box",
	2782: "boss"
}
var folder := OS.get_environment("CAPTURE_DIR")


func setup():
	super()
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
		if ticks == 760:
			game.hud.paused = true
			await snap("pause")
			game.hud.paused = false
	quit()


func snap(title: String):
	game.queue_scene()
	await process_frame
	await RenderingServer.frame_post_draw
	root.get_texture().get_image().save_png(folder.path_join(title + ".png"))


func advance():
	if CUTS.has(ticks):
		var cut: Array = CUTS[ticks]
		var track := Game.Race.new(cut[0])
		for i in cut[1]:
			Pilot.advance(track, 2)
		game.install(track)
	var r := game.race
	if ticks >= 204 and ticks < 258:
		r.step(1, ticks in [204, 239], ticks < 232 or ticks >= 239, false)
	elif ticks >= 1060 and ticks < 1212:
		r.step(1, false, false, false)
	elif ticks >= 1348 and ticks < 1632:
		r.step(1, false, false, false, ticks < 1570)
	elif ticks >= 2170 and ticks < 2460:
		r.step(1, false, false, false, ticks > 2300)
	else:
		Pilot.advance(r, 2)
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
