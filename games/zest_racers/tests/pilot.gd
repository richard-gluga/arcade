extends RefCounted
## Steer toward the shortcut and anticipate the moving star. No direct state changes.
const Race = preload("res://scripts/race.gd")

static func drive(r):
	var c = r.cars[0]
	var cut = r.track.cut
	var bend: float = r.track.turn(c.s+5)
	var line := 0.0
	if c.branch:
		line = cut.lane+cut.prize_x(r.time+0.32)
		bend = cut.bend(c.s)
	elif r.gap(c.s,cut.start)<56 and r.gap(c.s,cut.start)>0:
		line = cut.lane
	var steer := clampf(bend*c.speed/Race.STATS[c.kart][2]-c.angle-(c.x-line)*0.16,-1,1)
	var drift: bool = c.jump<c.air-0.11 if c.jump else absf(bend)>0.009 and not c.branch
	r.tick(1./120,steer,r.countdown<0.85,false,drift,true,c.driver!=0 and r.time>1.1)
