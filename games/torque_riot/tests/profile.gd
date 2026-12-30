extends SceneTree
## Standalone update timing. Do not capture or encode frames in this run.
const Game = preload("res://scripts/game.gd")
var game: Game
var samples := PackedInt64Array()
var previous := 0
var frames := 0
var misses := 0
var streak := 0
var worst_streak := 0
var total := 0
var count := 600

func _initialize():
	call_deferred("run")

func run():
	game = Game.new()
	game.can_save = false
	game.demo = true
	root.add_child(game)
	if OS.has_environment("PROFILE_CAR"):
		var model := Game.Vehicles.find_vehicle(OS.get_environment("PROFILE_CAR"))
		if model.is_empty():
			quit(1)
			return
		game.race.reset(Game.Drivers.JETT,model,{"tires":2,"armor":2,"engine":2,"nitro":2,"rockets":2},24)
		game.enter_track()
		game.race.countdown = 0
	if OS.has_environment("FRAME_COUNT"): count = int(OS.get_environment("FRAME_COUNT"))
	print("Preview ",root.size," ",game.quality," MSAA ",root.msaa_3d," shadows ",game.world.sun.shadow_enabled)
	for i in 20: await process_frame
	while samples.size()<count:
		await process_frame
		var now := Time.get_ticks_usec()
		var us := now-previous
		previous = now
		if us>1000000 or frames==0:
			frames += 1
			continue
		samples.append(us)
		total += us
		if us>16667:
			misses += 1
			streak += 1
			worst_streak = maxi(streak,worst_streak)
		else:
			streak = 0
	samples.sort()
	print("Updates: %d duration %.3fs fps %.2f median %.2f p99 %.2f worst %.2f ms over budget %d longest %d"%[
		count,total*1e-6,count*1e6/total,samples[count/2]*.001,samples[ceili(count*.99)-1]*.001,
		samples[-1]*.001,misses,worst_streak])
	game.queue_free()
	for i in 5: await process_frame
	quit()
