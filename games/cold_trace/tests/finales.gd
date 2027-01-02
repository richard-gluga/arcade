extends "res://tests/gallery.gd"

func run():
	if not OS.get_cmdline_user_args().has("--no-save") or dest.is_empty():
		quit(1)
		return
	DirAccess.make_dir_recursive_absolute(dest)
	game=preload("res://mission.tscn").instantiate()
	game.handheld = true
	root.add_child(game)
	game.frozen=true
	game.hud.pad=true
	game.directory()
	game.prepare(true)
	await shot("story")
	game.toggle_directory()
	game.cursor=32
	await shot("list")
	game.prepare(false)
	game.equipment=2
	await shot("kit")
	game.select_mission(32)
	await shot("quay")
	var m=game.sim
	m.player=Vector2(14.7,19.45)
	m.time=4.0
	m.agents[3].pos=m.player+Vector2(2.5,-.45)
	m.agents[3].angle=2.97
	m.agents[3].sees=true
	m.watched=true
	m.detection=.55
	m.alarm=6.7
	await shot("express")
	m.deploy()
	m.probe=Vector2(24,12)
	await shot("scout")
	for id in [33,34,35,36]:
		game.select_mission(id)
		m=game.sim
		m.player=Vector2(21,m.band+1)
		m.time=3.26
		await shot("band%d"%id)
	for id in [2,7,12,25,31,36]:
		game.select_mission(id)
		m=game.sim
		m.phase=m.tasks.size()-1
		m.player=m.point(m.targets()[0])
		await shot("exit%d"%id)
	game.sim.use()
	game.finish_attempt()
	game.sim.departure=.75
	await shot("lift")
	game.end_delay=0
	await shot("ending")
	game.select_mission(22)
	m=game.sim
	m.player=Vector2(2.19,13)
	m.agents[2].angle=0.
	await shot("behind")
	game.select_mission(1)
	m=game.sim
	m.player=Vector2(11,12)
	for j in 66: m.tick(1./60,Vector2.ZERO,false)
	await shot("caught")
	game.mix.stop_all()
	for voice in game.mix.voices: voice.stop()
	await create_timer(.2).timeout
	game.free()
	await process_frame
	quit(int(failed))
