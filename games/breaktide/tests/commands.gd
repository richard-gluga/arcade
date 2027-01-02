extends "res://tests/review.gd"
## HUD, keyboard and controller reference screens from the real move viewer.
func run():
	game = Game.new()
	game.demo = true
	game.profile_path = "user://command-list-review.json"
	root.add_child(game)
	game.set_physics_process(false)
	game.input.pad = false
	await snap("01-select")
	game.mode = Game.COMMAND_LIST
	await snap("02-mode")
	game.open_commands()
	var book = game.commands
	await snap("03-keyboard")
	book.navigate(1,0,false)
	await snap("04-standing")
	book.open(Game.R.KITE,false)
	game.input.pad = true
	await snap("05-rg")
	book.navigate(0,0,true)
	for i in 32:
		book.advance()
		game.record_motion(book.preview,book.artist,book.time)
	await snap("06-demo")
	book.open(Game.R.REGENT,false)
	game.input.xbox = true
	await snap("07-xbox")
	book.open(Game.R.PEONY,false)
	book.watch_ultimate()
	for i in 83:
		book.advance()
		game.record_motion(book.preview,book.artist,book.time)
	await snap("12-ultimate")
	game.input.pad = false
	book.open(Game.R.CORAL,true)
	await snap("08-keypad")
	game.back()
	game.mode = 2
	game.pick = [Game.R.MAKO,Game.R.BRASS]
	game.start()
	act("cast",23)
	await snap("09-hud")
	game.pause_game()
	game.cursor = 1
	await snap("10-pause")
	game.option(0)
	book.open(Game.R.HEX,false)
	book.navigate(0,0,true)
	for i in 40:
		book.advance()
		game.record_motion(book.preview,book.artist,book.time)
	await snap("11-echo")
	game.quit_game()
