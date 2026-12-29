extends "res://tests/review.gd"

func run():
	game=Game.new()
	game.sandbox=true
	game.mode="flight"
	root.add_child(game)
	game.set_physics_process(false)
	game.film=true
	size_tag=str(root.size.x)
	var f:=game.sim
	var a:=f.galaxy
	a.d.echoes[46]=true
	a.d.flags[94]=14
	a.jump(f,94)
	f.pos=a.points[6]+Vector3.BACK*a.stop(6)
	f.waypoint=6
	a.fold=0.
	f.air_time=0.
	f.remaining=0.
	for i in 26: await process_frame
	game.set_process(false)
	game.set_process_input(false)
	game.pad=game.quality!="debug"
	print("Review ",size_tag," ",game.quality," scale ",root.scaling_3d_scale," MSAA ",root.msaa_3d)
	await snap("warning")
	game.enter("chart",6)
	await snap("challenge")
	game.open_atlas()
	await snap("atlas")
	f.pilot.ship=7
	f.pilot.owned.append(14)
	f.pilot.weapon=1
	f.pilot.mod=5
	f.pilot.fitted=[3,6]
	a.d.research.fill(6)
	a.d.standing.fill(20)
	for id in range(49,97):
		a.d.echoes[id]=true
		if id!=94:
			a.d.flags[id]=126
			a.d.mythic[id-49]=true
	a.recount()
	f.service()
	game.enter("chart",6)
	await snap("ready")
	game.enter("flight")
	f.interact()
	for i in 180: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
	await snap("sentries")
	f.wound(1,5000.)
	f.wound(2,5000.)
	f.cycle()
	for i in 114: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
	await snap("outage")
	for i in 331: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
	f.wound(0,f.enemies[0].maximum*.57)
	for i in 26: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
	await snap("salvo")
	a.abandon(f,"")
	f.dock(false)
	game.enter("dock",4)
	game.page=3
	await snap("rating")
	game.sound.stop_all()
	await create_timer(.4).timeout
	game.queue_free()
	await process_frame
	await create_timer(.2).timeout
	quit()
