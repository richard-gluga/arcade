extends "res://tests/showcase.gd"
## Capture the real sound queue at 60 Hz with the music muted for listening.
const ACTIONS = [
	["super",577], ["rise",168], ["super",237], ["rush",295], ["rise",187],
	["super",233], ["cast",432], ["cast",526], ["cast",554], ["rush",330],
	["rush",146], ["cast",514], ["super",284], ["rush",294], ["hp",199],
	["super",244], ["cast",490], ["rush",319], ["super",255]
]

func run():
	game = Game.new()
	game.demo = true
	game.profile_path = "user://soundstage.json"
	root.add_child(game)
	game.set_physics_process(false)
	game.sound.music.stop()
	game.shake_on = false
	game.mode = 2
	for id in R.COUNT:
		game.pick = [id,(id+4)%R.COUNT]
		game.start()
		game.stage.select(VENUES[id])
		var d = game.battle
		var action = ACTIONS[id]
		d.fighters[0].x = -action[1]/2.0
		d.fighters[1].x = action[1]/2.0
		for age in (130 if action[0]=="super" else 91):
			var a = Duel.STILL.duplicate()
			var b = Duel.STILL.duplicate()
			if age==10:
				a.button = action[0]
			if id==R.SUMI and age==9:
				b.button = "mp"
			if not d.freeze:
				game.clock += 1.0/60
			d.step([a,b])
			game.sound.consume(d.sounds)
			game.record_motion()
			game.queue_redraw()
			await RenderingServer.frame_post_draw
		print(R.DATA[id].name," / ",d.fighters[0].callout," / ",d.fighters[0].total," hits")
	game.quit_game()
