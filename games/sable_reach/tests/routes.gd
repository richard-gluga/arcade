extends SceneTree
const F = preload("res://scripts/flight.gd")

func _initialize():
	var failed := 0
	var slowest := 0.
	for start in F.SITES.size():
		for end in F.SITES.size():
			if start==end: continue
			var f := F.new()
			f.pos = f.SITES[start]+Vector3(0,0,114)
			f.pilot.charted = true
			f.pilot.stripped = true
			f.pilot.convoy = "saved"
			for e in f.enemies: e.hp = 0
			f.plot(end)
			var reached := false
			for frame in 30*85:
				f.step(1./30.,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
				if f.docked: break
				if f.pos.distance_to(f.site())<f.REACH[end] and f.vel.length()<4:
					reached = true
					slowest = maxf(slowest,f.time)
					break
			if not reached:
				print("Route failed ",start," -> ",end," at ",f.pos," dist ",f.pos.distance_to(f.site()), " rescue ",f.docked)
				failed += 1
	print("Completed ",56-failed,"/56 routes, slowest %.1f s"%slowest)
	quit(int(failed>0))
