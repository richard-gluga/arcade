extends SceneTree
## Drive every event with Pip. Retry missed circuit medals with Miso and a shortcut line.
const Tour = preload("res://scripts/tour.gd")
const Race = preload("res://scripts/race.gd")
const DT := 1.0/120
var failed := 0

func _initialize():
	var medals := {}
	for id in Tour.EVENTS.size():
		var e := Tour.event(id)
		var r := Race.new(0,0,0,e.track,e.level,e.mode==Race.TRIAL,4340+id*71,e)
		var c = r.cars[0]
		while not r.done and r.time<180:
			if r.arena:
				# Arena steering follows the nearest live target or ready pickup
				var pos := Vector2(c.x,c.s)
				var v := Vector2(0,-1)
				if c.held<0:
					var best := INF
					for n in r.track.gates.size():
						var d: Vector2 = r.track.gates[n]-pos
						var cost: float = d.length()+r.cooldowns[n]*18
						if cost<best:
							v = d
							best = cost
				else:
					v = r.vector(c,r.cars[r.ahead(0)])
				for p in r.track.pillars:
					if pos.distance_to(p)<8 and v.dot(p-pos)>0:
						v = v.rotated(0.92)
				var delta := angle_difference(c.angle,atan2(v.x,v.y))
				r.tick(DT,clampf(delta*2,-1,1),absf(delta)<1.2,false,true,absf(delta)<0.27 or v.length()<7)
			else:
				var bend: float = r.track.turn(c.s+5)
				var line := 0.0
				var cut = r.track.cut
				if e.key=="tricks":
					for ramp in r.track.ramps:
						if r.gap(c.s,ramp.x)>0 and r.gap(c.s,ramp.x)<49:
							line = ramp.y
				if c.branch:
					line = cut.lane+cut.prize_x(r.time+0.29)
					bend = cut.bend(c.s)
				elif e.key=="medals" and r.gap(c.s,cut.start)<61 and r.gap(c.s,cut.start)>0:
					line = cut.lane
				var steer := clampf(bend*c.speed/1.29-c.angle-(c.x-line)*0.16,-1,1)
				var drift: bool = (c.jump<c.air-0.11 if c.jump else absf(bend)>0.012 and not c.branch)
				r.tick(DT,steer,r.countdown<0.85,e.key=="hits" and c.held>=0 and r.position<=2,drift,true)
			r.events.clear()
		if not r.done:
			failed += 1
			printerr("FAIL timeout ",id)
		var grade := Tour.grade(r)
		if grade:
			medals[id] = grade
		print("%02d  %-20s  %-12s %6.2f   %-9s   %.1fs   rank %d"%[id+1,e.title,e.key,Tour.value(r),Tour.METALS[grade],r.time,r.position])
	for n in 6:
		print(Tour.CHAPTERS[n],"   ",Tour.cleared(medals,n),"/10")
	print("Completed ",60-failed,"/60. Earned ",medals.size()," medals. Gold ",medals.values().count(3))
	print("Retry missed circuit medals with Miso in the Firefly")
	for id in Tour.EVENTS.size():
		if medals.has(id):
			continue
		var e := Tour.event(id)
		if e.mode==Race.BATTLE:
			continue
		var r := Race.new(4,4,0,e.track,e.level,e.mode==Race.TRIAL,4340+id*71,e)
		while not r.done and r.time<180:
			preload("res://tests/pilot.gd").drive(r)
			r.events.clear()
		var grade := Tour.grade(r)
		if grade:
			medals[id] = grade
		print("%02d  %-20s  %-9s %.2fs   rank %d"%[id+1,e.title,Tour.METALS[grade],r.time,r.position])
	if medals.size()!=Tour.EVENTS.size():
		printerr("FAIL missing medals ",60-medals.size())
		failed += 1
	print("After retries ",medals.size(),"/60 medals, ",medals.values().count(3)," gold")
	quit(1 if failed else 0)
