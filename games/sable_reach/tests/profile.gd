extends SceneTree

const Game = preload("res://scripts/main.gd")

const Pilot = preload("res://tests/sortie_pilot.gd")
var fixture: Game
var frontier:=false

func fly_siege():
	if frontier: preload("res://tests/pilot.gd").combat(fixture.sim,fixture.sim.STEP)
	elif fixture and fixture.sim.op.active(): Pilot.fly(fixture.sim)

func _initialize(): call_deferred("run")

func run():
	var game := Game.new()
	game.sandbox = true
	root.add_child(game)
	game.film = true
	game.mode = "flight"
	frontier="--frontier" in OS.get_cmdline_user_args()
	if frontier:
		game.set_physics_process(false)
		fixture=game
		var f:=game.sim
		f.galaxy.jump(f,2)
		f.galaxy.d.flags[2]=14
		f.pilot.weapon=1
		f.pilot.ship=3
		f.service()
		f.pos=f.galaxy.points[6]+Vector3.BACK*180.
		f.galaxy.start(f,6)
		physics_frame.connect(fly_siege)
	elif "--siege" in OS.get_cmdline_user_args():
		game.set_physics_process(false)
		fixture=game
		game.sim.pilot.rep=12
		game.sim.op.record.wins[0]=1
		game.sim.pilot.ship=3
		game.sim.pilot.weapon=1
		game.sim.service()
		game.sim.op.begin(game.sim,7)
		physics_frame.connect(fly_siege)
	while game.sim.time<1.:
		await process_frame
	game.timers.clear()
	game.clock = 0
	var t := Time.get_ticks_usec()
	var frames := 0
	while Time.get_ticks_usec()-t<9200000:
		await process_frame
		frames += 1
	var elapsed := 0.
	for interval in game.timers:
		elapsed += interval
		if interval>25.: print("Long frame %.1f ms at %.2f s"%( [interval,1.+elapsed/1000.] ))
	print("Benchmark ",root.size," ",game.quality," ",root.scaling_3d_scale," draws ",RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_DRAW_CALLS_IN_FRAME))
	print("Measured ",frames," frames. ",game.timings()," kills ",game.sim.pilot.kills)
	game.set_physics_process(false)
	game.set_process(false)
	if fixture: physics_frame.disconnect(fly_siege)
	game.sound.stop_all()
	await create_timer(.55).timeout
	quit()
