extends SceneTree
## Headless fixed-step race and item checks. Touches no player data.
const Race = preload("res://scripts/race.gd")
const DT := 1.0/120
var failures := 0

func check(test, reason):
	if not test:
		printerr("FAIL ",reason)
		failures += 1

func _initialize():
	for id in Race.Course.COUNT:
		var race = Race.new(id%8,id%6,id%6,id,1)
		var me = race.cars[0]
		var items := 0
		var max_bend := 0.0
		var drifted := false
		var previous := []
		for c in race.cars:
			previous.append(c.s)
		# Full boost plus Tongue Pull, allowing for the inside of a bend
		# or a shortcut's conversion from road metres to lap progress.
		var max_step := 57.0*DT*maxf(1.0/0.75,race.track.cut.scale)
		check(race.track.pose(0).is_equal_approx(race.track.pose(race.track.length)),"closed spline")
		for n in 20000:
			var bend: float = race.track.turn(me.s+5)
			var steer := clampf(bend*me.speed/1.29-me.angle-me.x*0.11,-1,1)
			max_bend = maxf(max_bend,absf(bend))
			if me.held>=0 and me.spin<=DT:
				items += 1
			race.tick(DT,steer,true,false,absf(bend)>0.012,true)
			var rank := 1
			for i in race.cars.size():
				var c = race.cars[i]
				var moved: float = c.s-previous[i]
				if moved<0 or moved>max_step+0.00001:
					check(false,"%s kart %d moved %.2f m in one tick at %.2f s"%[Race.TRACKS[id],i,moved,race.time])
					quit(1)
					return
				previous[i] = c.s
				if c.finish and me.finish:
					rank += int(c.finish<me.finish)
				else:
					rank += int(c.s>me.s)
			if race.position!=rank:
				check(false,"rank disagrees with distance or finish time")
				break
			if me.drift>=0.5:
				drifted = true
			if absf(me.x)>race.track.RAIL+0.001 or not is_finite(me.s):
				check(false,"out of bounds")
				break
			if race.done:
				break
		check(max_bend<0.057,"overlapping inner shoulder")
		check(items>0 and drifted,"no item or drift")
		check(race.done and race.lap_times.size()==3,"did not finish")
		check(is_equal_approx(me.finish,race.lap_times.reduce(func(a,b): return a+b)),"lap sum")
		check(race.order[race.position-1]==0,"position")
		print(Race.TRACKS[id],"  ",race.position,"/6   ",snappedf(me.finish,0.01)," s   ",items," pickups")
	for kind in Race.POWERS.size():
		var race = Race.new()
		race.countdown = 0.0
		var me = race.cars[0]
		var rival = race.cars[1]
		rival.x = me.x
		rival.s = me.s+5
		rival.speed = 30
		me.speed = 31
		me.held = kind
		race.activate(0)
		check(me.held==-1,"item not consumed")
		match kind:
			Race.SODA:
				check(me.boost>2,"soda")
			Race.GUARD:
				race.hit(0,1,Race.ICE)
				check(me.ice==0 and me.guard==0 and me.immune>0,"shield")
			Race.JAM,Race.BEE,Race.ICE:
				if kind==Race.JAM:
					rival.s = me.s-2
				for n in 14:
					race.advance_objects(DT)
				check(rival.hit>0,"hit "+Race.POWERS[kind])
			Race.BOOM:
				check(rival.spin>0,"pulse")
			Race.SPRING:
				race.hit(0,1,Race.BEE)
				check(me.jump>1 and me.spin==0,"jump")
				me.jump = DT
				race.tick(DT,0,true,false,false)
				check(me.pulse>0,"landing")
			Race.SIPHON:
				check(me.boost>0 and rival.speed<30,"siphon")
			Race.BIG:
				rival.s = me.s+1
				race.contacts()
				check(rival.hit>0,"big")
			Race.TRAIL:
				race.tick(DT,0,true,false,false)
				check(race.objects.size()==1,"trail")
	var trial = Race.new(4,3,2,1,0,true)
	for i in 800:
		trial.tick(DT,0,true,false,false)
	check(trial.cars.size()==1 and trial.cars[0].held==-1,"solo")
	var speed: float = trial.cars[0].speed
	for i in 220:
		trial.tick(DT,0,false,true,false)
	check(speed>10 and trial.cars[0].speed==0,"braking")
	var a = Race.new()
	for i in 950:
		a.tick(DT,0,true,false,false)
	var b = Race.new()
	b.restore(bytes_to_var(var_to_bytes(a.snapshot())))
	for i in 525:
		for r in [a,b]:
			r.tick(DT,0.5,true,false,true,true)
	check(a.snapshot()==b.snapshot(),"resuming changed the race")
	print("Items, controls, continuous progress and standings over ten races, resume checks. Failures ",failures)
	quit(1 if failures else 0)
