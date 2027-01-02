extends SceneTree

# Wall-clock desktop smoke test, with real input actions and the interactive
# quality default. Frame readbacks here are only for visual review.
func _initialize():
	call_deferred("run")

func run():
	if not OS.get_cmdline_user_args().has("--no-save"):
		push_error("Pass -- --no-save")
		quit(1)
		return
	var game = preload("res://mission.tscn").instantiate()
	game.handheld = true
	root.add_child(game)
	var out := OS.get_environment("CAPTURE_DIR")
	if out.is_empty(): out="/tmp"
	DirAccess.make_dir_recursive_absolute(out)
	var index := 0
	var loudest := -100.0
	var step := 0
	var cursor := 0.0
	var button := InputEventJoypadButton.new()
	button.button_index = JOY_BUTTON_X
	var frames := 0
	while game.sim.time < 7.2 and game.sim.outcome=="" and frames<1800:
		await process_frame
		frames += 1
		if game.paused:
			push_warning("Motion test lost focus")
			break
		loudest = maxf(loudest,AudioServer.get_bus_peak_volume_left_db(0,0))
		if game.sim.time>=cursor and frames>1:
			await RenderingServer.frame_post_draw
			root.get_texture().get_image().save_png(out+"/auto-%02d.png"%index)
			index+=1
			cursor += 0.85
		if step==0 and game.sim.time>0.32:
			Input.action_press("quiet")
			Input.action_press("left")
			step=1
		if step==1 and game.sim.time>1.35:
			Input.action_release("left")
			button.pressed = true
			game._input(button)
			step=2
		if step==2 and game.sim.time>1.53:
			button.pressed = false
			game._input(button)
			Input.action_release("quiet")
			step=3
		if step==3 and game.sim.time>3.05:
			Input.action_press("up")
			Input.action_press("left")
			step=4
		if step==4 and game.sim.time>4.7:
			Input.action_release("up")
			Input.action_release("left")
			step=5
	print("Real-time smoke / ",game.active_quality," / frames ",frames," / mission seconds ",game.sim.time,
		" / throws ",game.sim.throws," / outcome ",game.sim.outcome," / peak dB ",loudest)
	game.mix.stop_all()
	for voice in game.mix.voices: voice.stop()
	await create_timer(0.2).timeout
	quit(0 if step==5 and game.sim.time>=7.2 and game.sim.throws==1 and loudest>-70 else 1)
