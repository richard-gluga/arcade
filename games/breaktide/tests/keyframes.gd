extends "res://tests/review.gd"
## Same player commands for both cuts. --original selects the released motion.
const R = Game.R
const COMMANDS = {86:"lp",115:"mp",153:"hp",206:"lk",240:"mk",285:"hk",369:"lp",379:"mp",392:"hp",440:"hk",556:"cast"}

func run():
	game = Game.new()
	game.demo = true
	game.profile_path = "user://keyframe-check.json"
	root.add_child(game)
	game.set_physics_process(false)
	game.mode = 2
	game.pick = [R.MAKO,R.ROOK]
	game.stage.select(Game.Stages.QUAY)
	game.mako_preview = "--original" not in OS.get_cmdline_user_args()
	game.start()
	var d = game.battle
	d.fighters[0].x = -305
	d.fighters[1].x = 305
	game.shake_on = false
	for age in 650:
		var a = Duel.STILL.duplicate()
		if age in range(50,70) or age in range(321,361):
			a.x = 1
		if age in range(492,541):
			a.x = -1
		a.button = COMMANDS.get(age,"")
		if a.button in ["lp","lk"]: a.strength = 0
		if a.button in ["hp","hk"]: a.strength = 2
		if not d.freeze:
			game.clock += 1.0/60
		d.step([a,Duel.STILL])
		game.record_motion()
		game.queue_redraw()
		await RenderingServer.frame_post_draw
	game.sound.music.stop()
	quit()
