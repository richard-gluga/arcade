extends "res://tests/review.gd"
const R = Game.R

func run():
	game = Game.new()
	game.demo = true
	game.profile_path = "user://styles-review.json"
	root.add_child(game)
	game.set_physics_process(false)
	game.sound.music.stop()
	game.mode = 2
	game.stage.select(Game.Stages.QUAY)
	game.shake_on = false
	var args = OS.get_cmdline_user_args()
	game.input.pad = "--pad" in args
	game.screen = "select"
	await snap("select")
	for id in ([R.RILL,R.ROOK] if "--pair" in args else range(R.COUNT)):
		setup(id,R.RILL if id==R.ROOK else R.ROOK)
		var d = game.battle
		d.fighters[0].x = -208
		d.fighters[1].x = 208
		var kit = Duel.Styles.BOOK[id]
		var name = "%02d"%id
		act("",6)
		await snap(name+"a")
		act("hp",1)
		act("",roundi(kit.stats[0]*0.6))
		await snap(name+"b")
		act("",kit.stats[0]-d.fighters[0].age)
		await snap(name+"c")
		act("",kit.stats[1]-1)
		await snap(name+"d")
		game.back_to = "fight"
		game.commands.open(game.pick[0],false)
		game.screen = "guide"
		await snap(name+"e")
		if id in Duel.Styles.PLANTED:
			setup(id,R.VOLT)
			act("rise",11)
			await snap(name+"f")
		if "--pair" in args:
			setup(id,R.VOLT)
			game.battle.fighters[0].meter = 100
			act("super",26)
			await snap(name+"g")
	game.sound.music.stop()
	for i in 4: await process_frame
	quit()
