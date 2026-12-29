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
	a.d.echoes[1]=true
	a.jump(f,49)
	for i in 26: await process_frame
	game.set_process(false)
	game.set_process_input(false)
	game.pad=game.quality!="debug"
	print("Review ",size_tag," ",game.quality," scale ",root.scaling_3d_scale," MSAA ",root.msaa_3d)
	for i in 380: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
	await snap("arrival")
	game.open_atlas()
	await snap("veil")
	game.cursor=2
	await snap("hidden")
	a.jump(f,1)
	game.enter("echo")
	await snap("passage")
	a.jump(f,49)
	game.enter("chart",2)
	await snap("clue")
	game.enter("flight")
	a.d.flags[49]=4
	a.seek(f)
	f.pos=a.secret+Vector3(79,41,176)
	f.basis=Basis.looking_at(a.secret-f.pos)
	await snap("relic")
	a.recover_echo(f)
	for i in 95: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
	await snap("tune")
	for i in 2500:
		if not a.busy(): break
		f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,a.aligned(),false)
	game.enter("echo")
	await snap("find")
	a.d.reveal=false
	game.enter("chart",a.hunt())
	await snap("hunt")
	for i in range(1,49): a.d.echoes[i]=true
	for i in range(49,61):
		a.d.flags[i]=126
		a.d.echoes[i]=true
		a.d.mythic[i-49]=i<52
	a.recount()
	a.d.prisms=7
	a.d.tech[0]=6
	f.dock(false)
	game.enter("forge",3)
	await snap("forge")
	game.enter("dock",1)
	game.page=4
	game.refit(21)
	await snap("blueprint")
	for id in [13,14]:
		game.enter("dock",id-9)
		game.page=3
		await snap("hull%d"%id)
		f.pilot.trade(id)
	f.launch()
	game.enter("flight")
	for id in [57,65,73,81,89]:
		a.jump(f,id)
		for i in 380: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
		await snap("world%d"%id)
	a.d.flags[89]=126
	f.pos=a.points[4]+Vector3.BACK*154.
	f.waypoint=4
	f.basis=Basis.IDENTITY
	f.interact()
	f.drive.activate(f,Vector2.ZERO)
	for i in 153: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,true,false)
	await snap("patrol")
	game.sound.stop_all()
	await create_timer(.4).timeout
	game.queue_free()
	await process_frame
	await create_timer(.2).timeout
	quit()
