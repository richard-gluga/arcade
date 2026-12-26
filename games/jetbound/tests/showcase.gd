# Record a compact replay at the real simulation rate. See README for --write-movie.
extends SceneTree

const Game = preload("res://scripts/game.gd")
const Pilot = preload("res://tests/pilot.gd")
var game: Game
var ticks := 0
var recording := false


func _initialize():
	game = Game.new()
	game.profile = "user://showcase-%d.save" % OS.get_process_id()
	root.add_child.call_deferred(game)
	setup.call_deferred()


func setup():
	game.set_physics_process(false)
	# Allow offscreen recording without delivering desktop focus events to the player.
	game.active = false
	recording = true
	game.install(Game.Race.new(1))


func _physics_process(_delta):
	if not recording:
		return false
	ticks += 1
	if ticks == 120 * 12:
		game.install(Game.Race.new(2))
	elif ticks == 120 * 20:
		game.headless_test = true
		while game.race.elapsed < 67:
			Pilot.advance(game.race, 2)
		game.headless_test = false
	if ticks < 90:
		game.race.step(0, false, false, false)
	else:
		Pilot.advance(game.race, 2)
	if game.race.finished:
		game.hud.best[1] = game.race.elapsed
	game.queue_scene()
	if ticks == 120 * 29 + 96:
		game.music.stop()
	return ticks > 120 * 30
