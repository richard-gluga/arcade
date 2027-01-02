extends RefCounted
## Shared grip coordinates keep both actors on the same clock. The opponent
## pivots around the belt, with an independent tuck and release for the legs.
const R = preload("roster.gd")
# Grip time, horizontal release, lift, trailing speed, vertical velocity, twist.
const ARC = [
	[11,172,61,15,-9,0.56],[13,142,41,13,-6,0.91],[19,149,162,5,13,1.49],
	[12,-152,111,12,-7,1.26],[15,176,130,9,-15,0.88],[13,130,81,17,-8,0.75],
	[11,197,47,21,-5,0.54],[18,169,100,7,9,1.42],[16,-154,155,9,-13,1.12],
	[10,163,66,18,-10,0.74],[14,-135,89,10,-6,1.32],[18,-161,198,12,7,1.51],
	[16,171,168,8,12,1.53],[14,161,132,8,-17,0.76],[12,166,79,13,-13,0.58],
	[19,151,117,6,14,1.28],[16,158,139,10,-14,1.04],[15,143,80,14,-7,1.15],
	[12,-143,114,14,-9,1.15]]
var side
var start
var age = 0
var arc
var dir

func _init(d,i):
	side = i
	var f = d.fighters[i]
	dir = f.dir
	arc = ARC[f.id]
	start = (d.fighters[1-i].x-f.x)*dir
	d.freeze = 3
	for actor in d.fighters:
		actor.vx = 0
		actor.vy = 0
		actor.queued = {}
		actor.delay = 0

func step(d):
	age += 1
	for e in d.effects.duplicate():
		e.life -= 1
		if e.life<=0: d.effects.erase(e)
	var f = d.fighters[side]
	var o = d.fighters[1-side]
	var u = age/float(arc[0])
	var lift = smoothstep(0.13,0.68,u)
	var pitch = smoothstep(0.6,1.0,u)
	var reverse = arc[1]<0
	var slam = arc[4]>0
	var x = lerpf(start,88,smoothstep(0,0.32,u))
	x = lerpf(x,arc[1],smoothstep(0.23 if reverse else 0.47,1,u))
	f.x = clampf(f.x,maxf(-840,-840-x*dir),minf(840,840-x*dir))
	o.x = f.x+x*dir
	o.y = -arc[2]*(lift-pitch*(0.56 if slam else 0.22))
	f.grip = u
	o.carried = u
	o.turn = arc[5]
	o.hit = 0
	o.age = age
	f.age = f.action.start+roundi(6*u)
	o.dir = -dir
	d.camera = lerpf(d.camera,clampf((f.x+o.x)*0.5,-240,240),0.22)
	if age==arc[0]:
		d.grapple = null
		var exit_dir = -dir if reverse else dir
		f.grip = 0
		o.carried = 0
		o.dir = -exit_dir
		f.dir = exit_dir
		o.vx = exit_dir*arc[3]
		o.vy = arc[4]
		o.age = 11 if slam else 5
		d.effect("dust",f.at(40,0),side)
		d.sounds.append("heavy" if slam else "swing")
		if slam: d.shake = 8

static func pose(p,f):
	if f.grip:
		var u = f.grip
		var arc = ARC[f.id]
		var load = sin(PI*smoothstep(0,0.51,u))
		var lift = smoothstep(0.19,0.68,u)
		var finish = smoothstep(0.59,1.0,u)
		var pitch = (1.0 if arc[4]>0 else 0.44)*finish
		var reverse = arc[1]<0
		p.hip = Vector2(31-36*lift+44*pitch,-147+36*load-69*lift+92*pitch)
		p.lean = 0.53+0.21*load-0.92*lift+(-0.48 if reverse else 1.41)*pitch
		p.flex = 0.28*load-0.23*lift+0.37*pitch
		p.twist = 0.91*lift-1.38*finish
		p.shoulder_roll = -33*lift+27*pitch
		p.front = Vector2(121,-29)
		p.rear = Vector2(-109,-29)
		var clasp = Vector2(126-61*lift+(arc[1]-65)*finish,-242+26*load-arc[2]*lift+arc[2]*0.68*pitch)
		p.near_hand = clasp+Vector2(-15,32)
		p.far_hand = clasp+Vector2(22,-28)
		if f.id==R.MAKO:
			p.front = p.front.lerp(Vector2(146,-164),sin(u*PI))
			p.rear.x -= 31*finish
	elif f.carried:
		var u = f.carried
		var tuck = sin(u*PI)
		var turn = smoothstep(0.17,0.93,u)
		p.hip = Vector2(0,-182)
		p.lean = 0.51-(1.05+0.62*f.turn)*turn
		p.head_tilt = -0.47*turn
		p.front = Vector2(100+62*turn,-29-84*tuck-116*turn)
		p.rear = Vector2(-88+213*turn,-29-54*tuck-188*turn)
		p.near_hand = Vector2(83-251*turn,-238-89*tuck)
		p.far_hand = Vector2(124-202*turn,-277+155*turn)
		p.boot_angle = -1.1*turn
		p.rear_angle = -0.83*turn
