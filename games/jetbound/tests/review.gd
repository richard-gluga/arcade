extends SceneTree

const Game = preload("res://scripts/game.gd")
const Pilot = preload("res://tests/pilot.gd")
var game: Game
var path := OS.get_environment("CAPTURE_DIR")
var names := {}


func _initialize():
	if path == "":
		path = "/tmp/jetpreview"
	DirAccess.make_dir_recursive_absolute(path)
	game = Game.new()
	game.headless_test = true
	game.profile = "user://review-only.save"
	root.add_child.call_deferred(game)
	run.call_deferred()


func snap(name: String):
	if names.has(name):
		return
	names[name] = true
	game.queue_scene()
	await process_frame
	await RenderingServer.frame_post_draw
	root.get_texture().get_image().save_png(path + "/" + name + ".png")


func run():
	game.set_physics_process(false)
	game.active = false
	await snap("opening")
	for i in 115:
		game.race.step(0, i == 0, true, false)
		if i == 1:
			await snap("takeoff")
		if i == 54:
			await snap("apex")
		if i == 94:
			await snap("descent")
	await snap("landing")
	game.install(Game.Race.new(1))
	for i in 145:
		game.race.step(1, i == 84, i >= 84, false)
		if i == 65:
			await snap("run")
	await snap("jump")
	game.hud.paused = true
	await snap("pause")
	game.install(Game.Race.new(1))
	for tick in 260:
		game.race.step(0, false, false, false)
	await snap("controls")
	for tick in 170:
		var down := tick < 138
		var tap := tick >= 12 and tick % 21 == 12 and down
		game.race.step(0, tap, tap, down)
		if tick == 4:
			await snap("ready")
		if tick == 57:
			await snap("windup")
		if tick == 126:
			await snap("charge")
	await snap("release")
	for act in [1, 2]:
		var r := Game.Race.new(act)
		game.install(r)
		var final_hit := 0.0
		for tick in 120 * 110:
			Pilot.advance(r, 2)
			if r.ring_id >= 0 and r.phase >= 3.05:
				await snap("arch-%d-%d" % [act, r.ring_id + 1])
			if act == 1 and r.pos.x > 3650:
				await snap("approach")
			if act == 1 and r.pos.x > 4450:
				await snap("exit")
			if act == 1:
				if r.pos.x > 832:
					await snap("collect")
				if r.broken.size() > 0 and r.pos.x > 1200:
					await snap("drone")
				if r.boosting > 0.32:
					await snap("boost")
				if r.spring_lock > 0 and r.spring_lock < 0.34:
					await snap("launch")
				if r.last_check >= 17230 and r.checkpoint_flash > 1.1 and r.checkpoint_flash < 1.37:
					await snap("flag")
				if r.pos.x > 1650:
					await snap("pad")
				if r.phase > 3.05:
					await snap("loop")
				if r.pos.x > 5600:
					await snap("spring")
				if r.pos.x > 6540:
					await snap("high")
				if r.pos.x > 9100:
					await snap("gap")
				if r.pos.x > r.course.finish - 400:
					await snap("gate")
			else:
				if r.pos.x > 1020:
					await snap("dusk")
				if r.pos.x > 3610:
					await snap("double")
				if r.arena and r.boss_time > 0.14:
					await snap("boss")
				if r.boss_hp == 3 and r.boss_flash < 0.83:
					await snap("rebound")
				if r.boss_hp == 0 and final_hit == 0:
					final_hit = r.time
				if final_hit > 0 and r.time - final_hit >= 0.083:
					await snap("finale")
				if r.boss_hp <= 3:
					await snap("impact")
			if r.finished:
				game.hud.best[act - 1] = r.elapsed
				game.hud.set_process(false)
				game.hud.celebration = 0.35
				await snap("results%d" % act)
				game.hud.set_process(true)
				break
	quit()
