extends SceneTree
const F = preload("res://scripts/flight.gd")
const Pilot = preload("res://tests/pilot.gd")
func _initialize():
	for variant in ["idle","old","guns","lead","sos","auto belt","buoy","wreck"]:
		var f := F.new()
		if variant=="sos": f.pos = f.SOS+Vector3(0,0,445)
		if variant=="auto belt": f.plot(1)
		if variant=="buoy": f.plot(2)
		if variant=="wreck": f.plot(3)
		for frame in 120*65:
			if variant in ["lead","sos"]: Pilot.combat(f,F.STEP)
			else:
				f.focus = variant in ["old","guns"] and frame>22
				f.step(F.STEP,Vector2.ZERO,Vector2.ZERO,false,false,variant in ["old","guns","auto belt"],variant=="old")
			if f.docked or f.pilot.kills==3 or f.pilot.convoy in ["saved","lost"]: break
			if f.auto and f.vel.length()<3 and f.pos.distance_to(f.site())<145: break
		print(variant," %.2fs, %d kills, %d ore, %d credits, hull %.0f, shield %.0f, docked %s, %d missiles left, convoy %s, at %s"%[f.time,f.pilot.kills,f.pilot.cargo,f.pilot.credits,f.hull,f.shield,f.docked,f.missiles,f.pilot.convoy,f.pos])
	quit()
