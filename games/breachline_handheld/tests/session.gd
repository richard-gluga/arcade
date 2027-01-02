extends SceneTree

# Exercise the actual scene, menu stack, device notifications and resume path.
const Game=preload("res://scenes/main.tscn")
var game
var failed=0

func verify(condition,what):
	if not condition:
		failed+=1
		printerr("FAILED ",what)

func start():
	game=Game.instantiate()
	game.bank.filename="user://scene-test.json"
	root.add_child(game)
	game.set_process(false)

func button(code):
	var key=InputEventJoypadButton.new()
	key.device=2
	key.button_index=code
	for down in [true,false]:
		key.pressed=down
		game._input(key)
		game._process(1./60)

func _initialize():
	run.call_deferred()

func run():
	for suffix in ["",".bak"]:
		var path="user://scene-test.json"+suffix
		if FileAccess.file_exists(path):DirAccess.remove_absolute(path)
	start()
	button(JOY_BUTTON_DPAD_RIGHT)
	verify(game.pad.layout==1,"label switch")
	button(JOY_BUTTON_DPAD_LEFT)
	button(JOY_BUTTON_A)
	verify(game.menu.page=="map","campaign")
	button(JOY_BUTTON_RIGHT_SHOULDER)
	button(JOY_BUTTON_A)
	verify(game.menu.page=="map" and game.menu.tab==1,"locked theater")
	button(JOY_BUTTON_LEFT_SHOULDER)
	button(JOY_BUTTON_A)
	verify(game.menu.page=="play","deploy")
	button(JOY_BUTTON_START)
	verify(game.menu.page=="pause","pause")
	button(JOY_BUTTON_DPAD_DOWN)
	button(JOY_BUTTON_A)
	verify(game.menu.page=="settings","options during pause")
	button(JOY_BUTTON_B)
	button(JOY_BUTTON_START)
	for i in 180:game._process(1./60)
	var axis=InputEventJoypadMotion.new()
	axis.device=2
	axis.axis=JOY_AXIS_LEFT_Y
	axis.axis_value=-.85
	game._input(axis)
	for i in 33:game._process(1./60)
	var pos=game.sim.p.pos
	var elapsed=game.sim.v.time
	verify(pos!=game.sim.v.start,"analog travel")
	game.notification(MainLoop.NOTIFICATION_APPLICATION_PAUSED)
	verify(game.menu.page=="pause" and game.sleeping,"system sleep")
	game._process(1.)
	verify(game.sim.v.time==elapsed,"frozen during sleep")
	game.notification(MainLoop.NOTIFICATION_APPLICATION_RESUMED)
	game.queue_free()
	await process_frame
	start()
	verify(game.menu.rows.front().action=="continue","fresh launch")
	button(JOY_BUTTON_A)
	verify(game.menu.page=="play" and game.sim.p.pos.distance_to(pos)<.5,"restored position")
	game._input(axis)
	game._connected(2,false)
	verify(game.menu.page=="pause","disconnect")
	for i in 3:button(JOY_BUTTON_DPAD_DOWN)
	button(JOY_BUTTON_A)
	verify(game.menu.page=="home" and game.bank.suspended,"suspend")
	game.queue_free()
	for i in 8:await process_frame
	print("Scene and lifecycle failures ",failed)
	quit(1 if failed else 0)
