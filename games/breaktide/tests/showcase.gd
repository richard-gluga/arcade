extends "res://tests/review.gd"
## A standing heavy in live combat for every fighter, including a reflected
## fireball and two guard switches. Record at one rendered frame per tick.
const R = Game.R
const STAGE = Game.Stages
const VENUES = [STAGE.FORGE,STAGE.QUAY,STAGE.SANDS,STAGE.NEON,STAGE.FLEET,
	STAGE.GROVE,STAGE.FLEET,STAGE.ABYSS,STAGE.BLOSSOM,STAGE.NEON,STAGE.QUAY,
	STAGE.FROST,STAGE.KEEP,STAGE.FLEET,STAGE.CARNIVAL,STAGE.FORGE,
	STAGE.KEEP,STAGE.GROVE,STAGE.NEON]
const GAPS = [267,340,238,306,294,219,302,351,313,219,632,166,263,327,239,302,350,310,250]

func run():
	game = Game.new()
	game.demo = true
	game.profile_path = "user://signature-reel.json"
	root.add_child(game)
	game.set_physics_process(false)
	game.sound.music.stop()
	game.shake_on = false
	game.mode = 2
	for id in R.COUNT:
		setup(id,R.FLINT if id==R.SUMI else (id+4)%R.COUNT)
		game.stage.select(VENUES[id])
		var d = game.battle
		d.fighters[0].x = -GAPS[id]/2.0
		d.fighters[1].x = GAPS[id]/2.0
		if id==R.VEX: d.fighters[0].hp = 800
		if id==R.REGENT: d.fighters[1].meter = 58
		for age in 88:
			var a = Duel.STILL.duplicate()
			var b = Duel.STILL.duplicate()
			if id==R.SUMI and age==1: b.button = "cast"
			if age==(21 if id==R.SUMI else 14):
				a.button = "hp"
				a.strength = 2
			if id in [R.HEX,R.NYX]:
				b.anchor = true
				b.x = 1
				b.down = id==R.HEX
			if not d.freeze:
				game.clock += 1.0/60
			d.step([a,b])
			game.record_motion()
			game.queue_redraw()
			await RenderingServer.frame_post_draw
		print(R.DATA[id].name," / ",Duel.Styles.BOOK[id].name," / ",d.fighters[0].total," hits")
	quit()
