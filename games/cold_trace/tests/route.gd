extends RefCounted
const Mission = preload("res://scripts/mission.gd")
const DT := 1.0/60
var sim

func walk(x: float,z: float,delay:=0.0):
	var target := Vector2(x,z)
	for i in 360:
		if sim.player.distance_to(target) < 0.048: break
		var direction: Vector2 = sim.player.direction_to(target) if delay<=0 else Vector2.ZERO
		delay -= DT
		sim.tick(DT,direction,false)
		if sim.outcome!="": break
	if sim.in_reach(): sim.use()
	assert(sim.player.distance_to(target)<0.048,"Blocked crossing to %s"%target)

# Full input path with normal movement, timed distraction and three interactions.
func trace():
	sim = Mission.new()
	walk(1.7,17.97)
	walk(1.5,11.1)
	walk(5.5,10.7)
	walk(6.6,8.5)
	walk(4.4,7.99)
	walk(4.4,5)
	walk(10.4,5)
	sim.begin_aim()
	sim.aim = Vector2(2.12,6.65)
	sim.toss()
	walk(10.5,5.87,0.9)
	walk(13.4,5.87)
	walk(14.65,5.85)
	walk(14.65,6.8)
	walk(18,7.3)
	walk(21,7.3)
	walk(21,3.3)
	walk(21,7.2)
	walk(25.24,8.1)
	walk(25.24,19.85)
	walk(20.15,20.98)
	return sim
