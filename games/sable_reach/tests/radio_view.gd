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
	f.pilot.charted=true
	f.clamps=2
	f.decide(true)
	f.story.collect(f)
	f.pos=f.SITES[3]+Vector3.BACK*157.
	f.basis=Basis.looking_at(f.SITES[3]-f.pos)
	f.remaining=0.
	f.air_time=0.
	f.waypoint=3
	for i in 28: await process_frame
	game.set_process(false)
	game.set_process_input(false)
	game.pad=game.quality!="debug"
	print("Review ",size_tag," ",game.quality," scale ",root.scaling_3d_scale," MSAA ",root.msaa_3d)
	f.story.tick(f,3.)
	await snap("signal")
	f.story.tick(f,4.5)
	await snap("reply")
	f.enemies[0].p=f.pos+Vector3(23,6,-121)
	f.enemies[1].p=f.pos+Vector3(-42,21,-132)
	f.target=0
	f.wound(1,1000.)
	f.story.tick(f,.1)
	await snap("danger")
	f.pilot.evac="aboard"
	f.pilot.archive=true
	f.gate=3
	f.dock(false)
	game.enter("dock",2)
	f.story.collect(f)
	await snap("dock")
	game.open_radio()
	game.tune_radio(f.story.history.find("home"))
	await snap("home")
	game.tune_radio(f.story.history.find("ferry"))
	game.berth=1
	await snap("berth")
	game.radio_input(true,false,0,0)
	await snap("answer")
	game.close_radio()
	f.launch()
	game.enter("flight")
	f.effects.clear()
	f.remaining=0.
	f.air_time=0.
	f.pos=f.QUAY
	game.world.update_view(0.)
	f.pos=game.world.traffic.ferry.position+Vector3(-37,4,98)
	f.basis=Basis.looking_at(game.world.traffic.ferry.position-f.pos+Vector3(26,11,0))
	f.waypoint=5
	await snap("patrol")
	game.enter("pause")
	await snap("pause")
	var a:=f.galaxy
	for id in range(1,49): a.d.flags[id]=126
	a.d.notice=3
	f.story.collect(f)
	game.enter("chapter")
	await snap("chapter")
	a.d.notice=-1
	a.d.echoes[21]=true
	a.d.echoes[69]=true
	a.d.echoes[36]=true
	a.d.echoes[84]=true
	a.jump(f,84)
	f.story.collect(f)
	game.enter("echo")
	await snap("echo")
	game.open_radio()
	await snap("boots")
	game.tune_radio(f.story.history.find("chapter3"))
	await snap("archive")
	game.close_radio()
	f.dock(false)
	for ending in 2:
		game.enter("ending",ending)
		game.atlas_input(true,false,0,0)
		await snap("ending%d"%ending)
	game.sound.stop_all()
	await create_timer(.3).timeout
	game.queue_free()
	await process_frame
	await create_timer(.2).timeout
	quit()
