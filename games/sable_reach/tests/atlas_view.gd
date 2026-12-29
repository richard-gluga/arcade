extends "res://tests/review.gd"

func run():
	game=Game.new()
	game.sandbox=true
	game.mode="flight"
	root.add_child(game)
	game.set_physics_process(false)
	game.film=true # Ignore window focus changes during automated captures.
	size_tag=str(root.size.x)
	var f:=game.sim
	f.galaxy.jump(f,1)
	for i in 26: await process_frame
	game.set_process(false)
	print("Review ",size_tag," ",game.quality," scale ",root.scaling_3d_scale," MSAA ",root.msaa_3d)
	for i in 356: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
	await snap("ilex")
	f.plot(0)
	for i in 694: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
	await snap("harbour")
	var a:=f.galaxy
	game.enter("atlas",1)
	await snap("atlas")
	game.enter("journal")
	await snap("log")
	game.enter("chart",2)
	await snap("local")
	game.enter("flight")
	f.interact()
	game.enter("dock",1)
	game.page=2
	await snap("cargo")
	game.enter("workshop",4)
	await snap("lab")
	game.enter("workshop",10)
	await snap("threat")
	game.enter("ending",0)
	await snap("ending")
	f.launch()
	game.enter("flight")
	a.d.flags[1]=14
	game.enter("chart",6)
	await snap("open")
	game.enter("flight")
	f.air_time=0.
	f.remaining=0.
	for i in [1,2,3,4,5,6]:
		f.waypoint=i
		f.pos=a.points[i]+Vector3.BACK*(170 if i==1 else 128)
		f.basis=Basis.IDENTITY
		if i==1: f.basis=Basis.looking_at(a.veins[0]-f.pos)
		else: f.interact()
		if i==3: f.basis=Basis.looking_at(a.PORT-f.pos)
		f.cockpit=i==5
		for j in 42: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,i==4,false)
		await snap("field%d"%i)
		f.cockpit=false
		a.clean(f)
	a.d.flags.fill(126)
	a.d.notice=3
	game.enter("chapter")
	await snap("chapter")
	a.d.notice=-1
	game.enter("flight")
	for i in [8,9,17,25,33,41]:
		a.jump(f,i)
		a.d.ports[i]=i in [9,25,41]
		for tick in 344: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
		await snap("sun%d"%i)
		a.seek(f)
		f.pos=a.secret+Vector3(19.,41.,156.)
		f.basis=Basis.looking_at(a.secret-f.pos)
		await snap("wonder%d"%i)
		a.recover_echo(f)
		game.enter("echo")
		await snap("echo%d"%i)
		game.enter("flight")
	game.enter("atlas",7)
	game.area=5
	await snap("atlas2")
	game.enter("journal",1)
	await snap("log2")
	game.enter("flight")
	a.jump(f,2)
	f.pos=a.points[6]+Vector3.BACK*172
	f.waypoint=6
	f.basis=Basis.IDENTITY
	f.interact()
	for j in 245: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,true,false)
	await snap("warden")
	game.sound.stop_all()
	await create_timer(.51).timeout
	game.queue_free()
	await process_frame
	quit()

func snap(tag: String):
	if "--matched" in OS.get_cmdline_user_args() and tag not in ["ilex","field3","field5","field6","warden","wonder33","atlas"]: return
	await super.snap(tag)
