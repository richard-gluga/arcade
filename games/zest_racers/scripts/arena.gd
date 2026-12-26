extends RefCounted
## The arena shares the circuit item model. Here (x,s) are Cartesian meters,
## and yaw is unrestricted. The second board has a different outline and cover.
const RAIL := 41.0
const EDGE := 39.0
const BOWL = preload("res://scripts/course.gd").COUNT
var id: int
var gates := []
var ramps := []
var pads := []
var pillars := []
var route := PackedVector2Array()

func _init(index: int):
	id = index
	for j in 12:
		var p := Vector2.RIGHT.rotated(j*TAU/12)
		gates.append(p*(29.0 if j%2 else 13.0))
	if id==BOWL:
		for j in 49:
			route.append(Vector2.RIGHT.rotated(j*TAU/48)*88)
		pillars = [Vector2.ZERO]
	else:
		route = PackedVector2Array([Vector2(-88,-88),Vector2(88,-88),Vector2(88,88),Vector2(-88,88),Vector2(-88,-88)])
		for j in 4:
			pillars.append(Vector2(16,16).rotated(j*PI*0.5))

func spawn(c,i: int):
	var pos := Vector2(0,-35).rotated(TAU*i/6)
	c.x = pos.x
	c.s = pos.y
	c.angle = -TAU*i/6
	c.held = [10,7,19,11,4,2][i]

func pose(s: float,x: float) -> Transform3D:
	return Transform3D(Basis.IDENTITY,Vector3(x,0,-s))

func pickup(race,i: int):
	var c = race.cars[i]
	if c.held>=0:
		return
	for n in gates.size():
		if race.cooldowns[n]<=0 and gates[n].distance_squared_to(Vector2(c.x,c.s))<11:
			race.cooldowns[n] = 4.0
			c.held = race.draw_item(i)
			c.wait = [2.65,1.65,0.88][race.difficulty]+0.12*(i%3) if i>=race.humans else 0.0
			if i<race.humans:
				race.events.append("pickup")
			return

func resolve(pos: Vector2, radius: float) -> Vector2:
	var limit := RAIL-radius
	var out := pos.limit_length(limit) if id==BOWL else pos.clampf(-limit,limit)
	for p in pillars:
		if out.distance_squared_to(p)<pow(3+radius,2):
			out = p+(out-p).normalized()*(3+radius)
	return out

func drive(race,i: int,dt: float,cmd: Array):
	var c = race.cars[i]
	var steer: float = cmd[0]
	var throttle: bool = cmd[1]
	var pos := Vector2(c.x,c.s)
	var stats = race.STATS[c.kart]
	var speed: float = stats[0]*0.69
	if i>=race.humans:
		var target: int = race.ahead(i)
		var dir := Vector2.ZERO
		if c.held>=0 and target>=0:
			dir = race.vector(c,race.cars[target])
		else:
			var best := INF
			for n in gates.size():
				var v: Vector2 = gates[n]-pos
				var cost: float = v.length()+race.cooldowns[n]*19
				if cost<best:
					dir = v
					best = cost
		for p in pillars:
			if pos.distance_to(p)<9 and dir.dot(p-pos)>0:
				dir = dir.rotated(0.96)
		var delta := angle_difference(c.angle,atan2(dir.x,dir.y))
		steer = clampf(delta*2,-1,1)
		speed = (14+race.difficulty*2.3) if absf(delta)<1.22 else 6.2
		throttle = true
	if c.spin:
		steer = 0
	if c.disco:
		steer += sin(race.time*14)
	c.steer = move_toward(c.steer,steer,dt*(2.0 if c.ice else 7.0))
	c.angle = wrapf(c.angle+dt*c.steer*(3.9 if cmd[3] else 2.65)*(stats[2]/1.29 if i<race.humans else 1.0),-PI,PI)
	var heading := Vector2(sin(c.angle),cos(c.angle))
	if c.boost:
		speed = 32.0
	if c.slow or c.spin or c.jammed:
		speed *= 0.4
	c.speed = move_toward(c.speed,speed if throttle and not cmd[2] else 0.0,dt*(stats[1]*1.55 if throttle and not cmd[2] else 32.0))
	pos += heading*c.speed*dt
	if c.pull and c.driver==2:
		pos += race.vector(c,race.cars[c.target]).normalized()*dt*15
	if c.dodge:
		pos += Vector2(heading.y,-heading.x)*c.evade*dt*22
	var resolved := resolve(pos,1.3)
	if pos.distance_to(resolved)>0.01:
		c.speed *= 0.87
	c.x = resolved.x
	c.s = resolved.y

func projectile(obj,cars,dt):
	var pos := Vector2(obj.x,obj.s)
	var vel := Vector2(obj.vx,obj.speed)
	if obj.target>=0:
		var c = cars[obj.target]
		var direction := Vector2(c.x,c.s)-pos
		vel = vel.lerp(direction.normalized()*vel.length(),dt*4)
	pos += dt*vel
	var resolved := resolve(pos,0.9)
	if pos.distance_squared_to(resolved)>0.00001:
		vel = vel.bounce((resolved-pos).normalized())
	obj.x = resolved.x
	obj.s = resolved.y
	obj.vx = vel.x
	obj.speed = vel.y
