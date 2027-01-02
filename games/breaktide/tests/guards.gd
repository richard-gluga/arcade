extends "res://tests/showcase.gd"
## Show both sides of the guard transition with the live HUD. Each attack
## gets the same gap and input schedule on both graphics settings.
func run():
	game = Game.new()
	game.demo = true
	game.profile_path = "user://guard-review.json"
	root.add_child(game)
	game.set_physics_process(false)
	game.sound.music.stop()
	game.mode = 2
	var args = OS.get_cmdline_user_args()
	var roster = range(R.COUNT) if "--roster" in args else [R.MAKO,R.FLINT,R.REGENT,R.HEX]
	for id in roster:
		var side = id%2
		for low in [false,true]:
			var attacker = R.RILL if low else R.ROOK
			game.pick = [id,attacker] if side==0 else [attacker,id]
			game.start()
			game.stage.select(VENUES[id])
			var d = game.battle
			d.fighters[0].x = -114
			d.fighters[1].x = 114
			for tick in 27:
				var a = Duel.STILL.duplicate()
				var b = Duel.STILL.duplicate()
				if tick==3: a.button = "hp"
				b.x = 2*side-1
				b.down = low
				if not d.freeze: game.clock += 1.0/60
				d.step([b,a] if side==0 else [a,b])
				game.record_motion()
				var f = d.fighters[side]
				var blocked = f.pose=="guard"
				if (tick==12 and not "--roster" in args) or blocked:
					await snap("%02d-%s-%s"%[id,"low" if low else "high","block" if blocked else "windup"])
				if blocked: break
			if d.fighters[side].pose!="guard":
				push_error("Missed guard "+R.DATA[id].name)
		if "--one" in args: break
	game.quit_game()
