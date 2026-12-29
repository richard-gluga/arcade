extends "res://tests/review.gd"

func run():
	game=Game.new()
	game.sandbox=true
	game.mode="flight"
	root.add_child(game)
	game.set_physics_process(false)
	size_tag=str(root.size.x)
	var f:=game.sim
	f.pilot.rep=12
	f.op.record.wins[0]=1
	f.op.begin(f,7)
	for i in 24: await process_frame
	game.set_process(false)
	print("Review ", size_tag," ",game.quality," scale ",root.scaling_3d_scale," MSAA ",root.msaa_3d)
	await snap("fleet")
	for i in 260: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,false,true,false,false)
	await snap("pass")
	f.op.phase(f,"guns","Silence both deck guns")
	f.op.hardpoints(f,0,2)
	f.pos=f.op.ARENA+Vector3(337,206,324)
	f.basis=Basis.looking_at(f.enemies[1].p-f.pos)
	f.target=1
	await snap("battery")
	f.op.phase(f,"relays","Hit both relays inside the trench")
	f.op.hardpoints(f,2,4)
	f.pos=f.op.ARENA+Vector3(-231,3,141)
	f.basis=Basis.looking_at(f.enemies[2].p-f.pos)
	await snap("trench")
	f.op.phase(f,"bombers","Cover the bombing run",23.)
	f.op.deploy(f,4,3,true)
	f.pos=f.op.ARENA+Vector3(-50,218,827)
	f.basis=Basis.looking_at(f.op.ARENA-f.pos)
	f.op.m.friend=f.op.ARENA+Vector3(0,168,576)
	f.cockpit=true
	f.pilot.trim=true
	await snap("wing")
	f.cockpit=false
	f.op.phase(f,"core","Destroy the exposed reactor")
	f.op.hardpoints(f,4,5)
	f.pos=f.op.ARENA+Vector3(-56,17,344)
	f.basis=Basis.looking_at(f.enemies[4].p-f.pos)
	await snap("core")
	f.op.phase(f,"escape","Boost beyond the shockwave",16.)
	f.op.reset_targets(f)
	f.pos=f.op.ARENA+Vector3(490,230,874)
	f.basis=Basis.looking_at(f.op.ARENA-f.pos)
	for i in 400: f.step(f.STEP,Vector2.ZERO,Vector2.ZERO,true,false,false,false)
	await snap("breakup")
	f.op.m.clock=96.2
	f.op.finish(f,true,"Dreadnought destroyed")
	game.enter("report")
	await snap("report")
	f.op.record.report=[]
	game.enter("dispatch",1)
	await snap("dispatch")
	game.enter("dispatch",7)
	await snap("orders")
	f.op.record.offer=1
	f.pilot.freight=2
	game.enter("signal")
	await snap("signal")
	game.enter("flight")
	f.op.begin(f,2)
	f.op.record.best[2]=29.3
	f.op.record.ghost=[f.pos+Vector3(-17,5,-43),f.pos+Vector3(-14,4,-55)]
	f.pilot.ship=4
	f.pilot.jets=true
	f.service()
	await snap("race")
	f.op.finish(f,false,"Withdraw")
	f.op.begin(f,1)
	f.pos=f.enemies[0].p+Vector3(14,4,114)
	f.basis=Basis.looking_at(f.enemies[0].p-f.pos)
	f.drive.activate(f,Vector2.ZERO)
	await snap("ace")
	f.op.phase(f,"stake","Bank or challenge Vex")
	f.op.m.bank=1120
	game.enter("stake")
	await snap("stake")
	f.op.finish(f,false,"Withdraw")
	f.pilot.ship=0
	f.dock(false)
	game.enter("dock",1)
	game.page=3
	for k in 3:
		game.cursor=k+1
		await snap("hull%d"%k)
	game.page=4
	game.cursor=1
	await snap("custom")
	f.pilot.mod=3
	f.op.record.drop[2]=true
	await snap("tech")
	game.enter("pause")
	await snap("manual")
	game.sound.stop_all()
	await create_timer(.5).timeout
	game.queue_free()
	await process_frame
	await create_timer(.12).timeout
	quit()
