extends SceneTree
## Compare the same field against three repeatable player strategies.
const Race = preload("res://scripts/race.gd")

func _initialize():
	var sim := Race.new()
	for mode in ["All controls","Steering only","Throttle only"]:
		sim.reset()
		sim.countdown = 0
		var counts := {}
		for i in 12000:
			var car: Dictionary = sim.cars[0]
			var inputs := sim.pilot(car)
			if mode=="Throttle only": inputs.steer = 0
			if mode!="All controls":
				inputs.rocket = false
				inputs.boost = false
				inputs.mine = false
			sim.tick(inputs)
			for e in sim.events:
				if e.id==0: counts[e.kind] = counts.get(e.kind,0)+1
			if car.finish:
				print("%s  %.2f s  place %d  hits %d  rail contacts %d"%[
					mode,car.finish,sim.rank_of(car),sim.strikes,counts.get("wall",0)])
				break
		if counts.get("finish",0)!=1 or counts.get("jump",0)!=3:
			push_error("Expected three jumps and a finish for "+mode)
			quit(1)
			return
	quit()
