extends SceneTree
var game
var out=OS.get_environment("CAPTURE_DIR")
var prefix=OS.get_environment("CUT")
func _initialize():
	review.call_deferred()
func shot(tag):
	for k in 3:await process_frame
	await RenderingServer.frame_post_draw
	var pic=root.get_texture().get_image()
	if pic.get_format() in [Image.FORMAT_RGBAF,Image.FORMAT_RGBAH]:
		pic.convert(Image.FORMAT_RGBA8)
		pic.linear_to_srgb()
	pic.save_png(out+"/"+prefix+tag+".png")
	print(tag," ",pic.get_size()," tier ",game.tier," scale ",root.scaling_3d_scale," msaa ",root.msaa_3d)
func review():
	game=load("res://scenes/main.tscn").instantiate()
	root.add_child(game)
	game.set_process(false)
	game.started=false
	var m=game.menu
	var bank=game.bank
	for page in ["home","map","sites","bay","research","settings","guide"]:
		m.show_page(page)
		await shot(page)
	bank.s.prefs.intro=false
	game.deploy(0,0,[])
	var input={"move":Vector2(.6,-.8),"aim":Vector2.ZERO,"tap":{},"fire":false,"alt":false,"hack":false}
	var sim=game.sim
	for t in 230:
		input.fire=t>=21
		input.alt=t>=42 and t<69
		if t>58:input.move=Vector2.ZERO
		sim.step(input,1./60)
		game.arena.update_world(sim,1./60)
		if t in [20,48,80,130,190]:
			game.hud.queue_redraw()
			await shot("gate"+str(t))
	game.pause_game()
	await shot("pause")
	m.go("guide")
	await shot("field")
	m.back()
	game.resume_game()
	sim.finish(false,"Emergency eject")
	game.result()
	await shot("result")
	for i in [17,19,22,24]:
		var hull=7+int((i-16)/3.)
		bank.s.bay[0]=hull
		if hull not in bank.s.owned:bank.s.owned.append(hull)
		game.deploy(i,0,[])
		sim=game.sim
		for j in 88:
			input.move=sim.p.pos.direction_to(sim.v.goal).rotated(.6435)
			sim.step(input,1./60)
		game.arena.update_world(sim,.016)
		game.hud.queue_redraw()
		await shot("site"+str(i))
	m.home()
	m.show_page("bay")
	await shot("carrier")
	game.queue_free()
	for k in 5:await process_frame
	quit()
