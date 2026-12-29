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
	a.d.flags[2]=14
	a.jump(f,2)
	f.pos=a.points[6]+Vector3.BACK*a.stop(6)
	f.waypoint=6
	a.fold=0.
	f.interact()
	for i in 24: await process_frame
	game.set_process(false)
	game.set_process_input(false)
	game.pad=game.quality!="debug"
	print("Review ",size_tag," ",game.quality," scale ",root.scaling_3d_scale," MSAA ",root.msaa_3d)
	for i in 252: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
	f.target=0
	f.lock=1.
	await snap("countdown")
	for i in 80: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
	f.target=0
	await snap("furnace")
	f.pos=f.enemies[0].p+Vector3(-38,42,85)
	f.basis=Basis.looking_at(f.enemies[0].p-f.pos)
	await snap("approach")
	f.enemies[0].v=Vector3(28,0,50)
	f.enemies[1].p=f.pos+f.basis*Vector3(40,6,-112)
	f.enemies[2].p=f.pos+f.basis*Vector3(-52,-11,-146)
	f.wound(1,1000)
	await snap("salvo")
	a.abandon(f,"")
	a.d.echoes[46]=true
	a.d.flags[94]=14
	a.jump(f,94)
	f.waypoint=6
	f.pos=a.points[6]+Vector3.BACK*a.stop(6)
	a.fold=0.
	f.interact()
	f.pos=f.enemies[0].p+Vector3(12,21,191)
	f.basis=Basis.looking_at(f.enemies[0].p-f.pos)
	f.enemies[1].p=f.pos+f.basis*Vector3(55,14,-139)
	f.enemies[2].p=f.pos+f.basis*Vector3(-70,-19,-121)
	f.remaining=0.
	f.air_time=0.
	await snap("shield")
	f.wound(1,5000.)
	f.wound(2,5000.)
	f.target=0
	await snap("exposed")
	game.enter("pause")
	await snap("pause")
	for id in f.galaxy.Contacts.NAMES.size():
		if "--all" not in OS.get_cmdline_user_args() and id not in [2,7,12,14,19,20]: continue
		game.enter("intel",id)
		game.world.preview_time=0.
		await snap("ship%d"%id)
	game.sound.stop_all()
	await create_timer(.4).timeout
	game.queue_free()
	await process_frame
	await create_timer(.2).timeout
	quit()
