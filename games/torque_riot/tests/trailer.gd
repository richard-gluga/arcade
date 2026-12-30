extends SceneTree
## Use temporary results and spending money to showcase all five garage pages.
const Game = preload("res://scripts/game.gd")

func _initialize():
	call_deferred("record")

func record():
	var game := Game.new()
	game.can_save = false
	game.sound.speech = false
	root.add_child(game)
	game.controls.pad = true
	game.controls.layout = "RG477V"
	for group in range(1,6):
		for id in range((group-1)*5,group*5): game.tour.record(id,1,86.2)
		game.shop.cash += 3950
		game.travel()
		game.route = group*5-1
		game.choose_driver()
		game.cursor = [0,2,1,3,0][group-1]
		game.car_cursor = Game.Vehicles.first(group)+1
		game.choose_car()
		for tick in 49: await physics_frame
		game.shop.buy_car(game.car_cursor,game.tour)
		var bed := game.sound.music.get_playback_position()
		game.begin_race(Game.Drivers.ALL[game.cursor],Game.Vehicles.ALL[game.car_cursor])
		game.sound.menu()
		game.sound.music.play(bed)
		game.race.countdown = 0
		game.set_physics_process(false)
		for tick in 210:
			var control := game.race.pilot(game.race.cars[0])
			control.rocket = tick==56
			game.advance(control)
			if tick<44: continue
			game.world.sync()
			game.sound.mix(true,true,game.race.cars[0],true)
			game.hud.queue_redraw()
			await physics_frame
		game.set_physics_process(true)
