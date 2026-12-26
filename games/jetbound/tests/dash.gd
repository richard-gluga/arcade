# Six presses, a short hold at full charge and a hands-off rolling start.
extends "res://tests/showcase.gd"


func _physics_process(_delta):
	if not recording:
		return false
	ticks += 1
	if ticks < 364:
		var tap := ticks >= 67 and ticks < 259 and (ticks - 67) % 32 == 0
		var held := ticks >= 67 and ticks < 259 and (ticks - 67) % 32 < 10
		game.race.step(0, tap, held, ticks >= 39 and ticks < 281)
	else:
		Pilot.advance(game.race)
	game.queue_scene()
	if ticks == 816:
		game.headless_test = true
		game.update_music()
	return ticks > 840
