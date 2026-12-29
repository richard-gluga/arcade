extends "res://tests/review.gd"

func run():
	game = Game.new()
	game.sandbox = true
	root.add_child(game)
	game.set_physics_process(false)
	game.film = true
	size_tag = str(root.size.x)
	var f := game.sim
	var g := f.lesson
	game.mode = "flight"
	for i in 24: await process_frame
	game.set_process(false)
	print("Review ",size_tag," ",game.quality," scale ",root.scaling_3d_scale," MSAA ",root.msaa_3d)
	game.set_process_input(false)
	game.pad = game.quality!="debug"
	game.enter("title")
	await snap("title")
	for phase in [g.WRECK,g.VESPER,g.SIGNAL]:
		game.open_transmission(phase)
		g.elapsed = 1.07
		await snap("call%d"%phase)
	g.begin(f)
	game.enter("flight")
	await snap("aim")
	f.focus = true
	for i in 96: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,i>20,false)
	await snap("guns")
	for i in 150:
		f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,true,false)
		if g.phase==g.BUOY: break
	await snap("bounty")
	f.focus = false
	f.plot(2)
	for i in 560: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
	await snap("approach")
	f.interact()
	await snap("survey")
	for i in 12: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,true,false)
	await snap("tracking")
	for i in 240:
		f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,true,false)
		if f.trace>=.38: break
	await snap("beam")
	for i in 450:
		f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,false,true,false)
		if g.phase==g.REPLY: break
	game.open_transmission(g.REPLY)
	g.elapsed=1.23
	await snap("reply")
	g.change(g.HOME)
	game.enter("chart",2)
	await snap("chart")
	f.plot(0)
	f.dock(false)
	g.change(g.REFIT)
	game.enter("dock")
	await snap("payday")
	game.enter("dock",1)
	game.page=1
	await snap("refit")
	f.receipt=f.pilot.trade(3)
	f.service()
	await snap("fitted")
	game.enter("heading",g.DISPATCH)
	await snap("heading")
	game.enter("dispatch",2)
	await snap("jobs")
	game.cursor=7
	await snap("locked")
	var launched := f.op.begin(f,2)
	assert(launched)
	game.enter("flight")
	await snap("sprint")
	for i in 120*115:
		if not f.op.active(): break
		preload("res://tests/sortie_pilot.gd").fly(f)
	game.enter("report")
	await snap("report")
	game.sound.stop_all()
	game.queue_free()
	await process_frame
	await create_timer(.2).timeout
	quit()
