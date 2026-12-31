extends SceneTree

var last = 0
var samples = []
var missed = 0
var streak = 0
var longest = 0
var game
var duration = 450

func _initialize():
	game = load("res://scripts/game.gd").new()
	if "--tour" in OS.get_cmdline_user_args():
		duration = game.TOUR.size()*120
	if "--flint" in OS.get_cmdline_user_args():
		duration = 1200
		game.profile_path = "user://flint-profile.json"
		game.ready.connect(spar)
	root.add_child.call_deferred(game)

func spar():
	assert(game.artist.flint!=null and game.battle.practice)
	if "--original" in OS.get_cmdline_user_args():
		game.artist.flint = null
	# Drive both sides with normal CPU inputs after Practice is initialized.
	game.demo = true
	game.dummy = 3

func _process(_delta):
	var now = Time.get_ticks_usec()
	if Engine.get_process_frames()>90 and last>0:
		var ms = (now-last)*0.001
		samples.append(ms)
		if ms>1000.0/30:
			var tick = game.showcase_tick if game.showcase_tick>=0 else game.battle.ticks
			print("Slow interval %.2f ms on %s at tick %d"%[ms,game.Stages.MAPS[game.stage.index].title,tick])
		if ms>1000.0/60:
			streak += 1
			missed += 1
			longest = maxi(streak,longest)
		else:
			streak = 0
	last = now
	if samples.size()==duration:
		samples.sort()
		var mean = samples.reduce(func(s,n):return s+n,0.0)/samples.size()
		print("Full ",game.full,"  FPS %.2f median %.2f p99 %.2f worst %.2f misses %d longest %d"%[
			1000/mean,samples[duration/2],samples[ceili(duration*0.99)-1],samples.back(),missed,longest])
		game.sound.music.stop()
		game.set_physics_process(false)
		create_timer(0.4).timeout.connect(quit)
	return false
