extends SceneTree

# Recorded at 60 physics ticks per second. Sneak out from the pier, escape
# the patrol, cut power during the search and get spotted on the way back.
func _initialize():
	call_deferred("run")

func move(actions:Array):
	for action in ["up","down","left","right","quiet"]:
		if action in actions: Input.action_press(action)
		else: Input.action_release(action)

func run():
	if not OS.get_cmdline_user_args().has("--no-save") or DisplayServer.get_name()=="headless":
		push_error("Use a desktop display and -- --no-save")
		quit(1)
		return
	var game=preload("res://mission.tscn").instantiate()
	game.handheld=true
	root.add_child(game)
	var mix=game.mix
	var ok:=true
	var peak:=-100.
	for tick in 1140:
		await physics_frame
		peak=maxf(peak,AudioServer.get_bus_peak_volume_left_db(0,0))
		match tick:
			105: move(["right","down","quiet"])
			147: move(["right","up","quiet"])
			180: ok=ok and game.sim.watched and not mix.chase.playing
			188: move(["left","down"])
			190: move(["left","up"])
			260: ok=ok and mix.chase.playing and not game.sim.watched
			308: move(["right","up"])
			400: move([])
			421: move(["right","down","quiet"])
			500: ok=ok and mix.search.playing and not mix.chase.playing
			526: move(["right","up","quiet"])
			600: move(["right","down","quiet"])
			628:
				move([])
				var use:=InputEventJoypadButton.new()
				use.button_index=JOY_BUTTON_A
				use.pressed=true
				game._input(use)
			800:
				ok=ok and game.sim.phase==1 and mix.score.playing and not mix.search.playing
				move(["left","down","quiet"])
			892: move([])
	ok=ok and game.sim.outcome=="caught" and not mix.chase.playing and not mix.search.playing
	print("Pier audio review / ",game.active_quality," / alerts ",game.sim.alerts," / ",game.sim.outcome,
		" / peak dB ",peak," / transitions ",ok)
	mix.stop_all()
	quit(0 if ok and peak>-60 else 1)
