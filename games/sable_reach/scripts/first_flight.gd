extends RefCounted

# Only the phase needs saving. The actual targets, credits, flight computer,
# echo count and fittings live in the normal career snapshot.
enum { OFF, WRECK, VESPER, SIGNAL, INTERCEPT, BUOY, REPLY, HOME, REFIT }
const KNOCKS = [.24,.61,.98]
const DISPATCH = 4
const HEADINGS = [
	["The Kestrel","STORY","Cut the clamps and recover the route to the missing crew."],
	["Cinder Belt","MINING","Mine ore. Dock at Vesper to sell it automatically."],
	["Patrol Lane","BOUNTIES","Hunt two raiders. Each kill pays credits immediately."],
	["Ilex Exchange","EXPLORATION","Track the unknown signal at Ilex to find a hidden planet."],
	["Dispatch","PAID JOBS","Compare races, bounties and deliveries before you sign up."]]
var phase := OFF
var elapsed := 0.

func cinematic() -> bool:
	return phase in [WRECK,VESPER,SIGNAL,REPLY]

func change(next: int):
	phase = next
	elapsed = 0.

func begin(f):
	change(INTERCEPT)
	f.pos = f.SITES[2]+Vector3.BACK*490.
	f.vel = Vector3.ZERO
	f.waypoint = 2
	f.air_time = 0.
	f.target = 0
	# The raider is busy jamming the buoy. Other patrols stay at home.
	for i in [1,2]: f.enemies[i].hp = 0.
	var e: Dictionary = f.enemies[0]
	e.hp = 60.
	e.maximum = e.hp
	e.reload = 2.
	orbit(f)

func orbit(f):
	var e: Dictionary = f.enemies[0]
	e.hit -= f.STEP
	var t: float = f.time*.48
	e.p = f.SITES[2]+Vector3(52.*cos(t),21.+sin(t)*12.,208.)
	e.v = Vector3(-52.*sin(t),12.*cos(t),0.)*.48

func tick(f,dt: float):
	elapsed += dt
	match phase:
		INTERCEPT:
			if f.enemies[0].hp<=0:
				change(BUOY)
				f.lock = 0.
				f.dirty = true
		BUOY:
			if f.pilot.charted:
				change(REPLY)
				f.dirty = true

func aim(f) -> Vector3:
	if phase==INTERCEPT: return f.solution(0)
	if f.work==2: return f.work_point()-f.pos
	return f.site()-f.pos

func finish(f):
	for i in [1,2]: f.enemies[i] = f.raider(i)
	if phase==INTERCEPT:
		f.enemies[0] = f.raider(0)
		f.target = -1
		f.lock = 0.
		f.shots.clear()
	change(OFF)
	f.chatter = 12.
	f.air_time = 0.
	f.dirty = true

func valid(f) -> bool:
	if phase==OFF: return true
	if f.outer() or f.op.active() or f.docked!=(phase==REFIT): return false
	if phase in [WRECK,VESPER,SIGNAL]: return f.time==0. and not f.pilot.charted
	if phase==INTERCEPT: return f.enemies[0].hp>0 and f.waypoint==2 and f.work<0
	if phase==BUOY: return not f.pilot.charted and f.work in [-1,2] and f.waypoint==2
	return f.pilot.charted and f.work<0 and f.waypoint in [0,2]
