extends "res://tests/showcase.gd"
## Capture real hit confirms, with a fixed input timeline for stills and movies.
func run():
	var args = OS.get_cmdline_user_args()
	var stills = "--stills" in args
	game = Game.new()
	game.demo = true
	game.profile_path = "user://ultimates-review.json"
	root.add_child(game)
	game.set_physics_process(false)
	game.sound.music.stop()
	game.mode = 0 if "--duel" in args else 2
	for id in R.COUNT:
		game.pick = [id,(id+4)%R.COUNT]
		game.start()
		game.stage.select(VENUES[id])
		var d = game.battle
		d.fighters[0].meter = 100
		d.fighters[0].x = -119
		d.fighters[1].x = 119
		if "--mirror" in args:
			d.fighters[0].x = 119
			d.fighters[1].x = -119
		for tick in 148:
			var a = Duel.STILL.duplicate()
			if tick==12:
				a.button = "ultimate"
			if not d.freeze:
				game.clock += 1.0/60
			d.step([a,Duel.STILL])
			game.record_motion()
			if stills:
				if id==0 and tick in [9,24]:
					await snap("hud-%02d"%tick)
				if d.final_scene and d.final_scene.age in [42,57,64]:
					await snap("%02d-%02d"%[id,d.final_scene.age])
			else:
				game.sound.consume(d.sounds)
				game.queue_redraw()
				await RenderingServer.frame_post_draw
		print(R.DATA[id].name," / ",d.fighters[1].hp," HP")
		if "--one" in args: break
	game.quit_game()
