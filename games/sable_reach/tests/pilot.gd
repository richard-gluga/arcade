extends RefCounted
# A test pilot uses the same steer, strafe, missile and gun inputs as a player.
static func combat(f,dt: float):
	var aim := Vector2.ZERO
	var fire := false
	var brake := false
	if f.target>=0:
		var local: Vector3 = f.basis.inverse()*f.solution(f.target)
		var angle := Vector2(atan2(local.x,-local.z),atan2(-local.y,Vector2(local.x,local.z).length()))
		aim = (angle*6.).limit_length()
		if aim.length()>.12: aim = aim.normalized()*sqrt(aim.length())
		fire = angle.length()<.059 and local.length()<f.pilot.gun_range() and f.heat<82.
		brake = local.length()<116.
	var dodge := Vector2(sin(f.time*2.1),cos(f.time*1.75))*.61
	f.step(dt,aim,dodge,brake,false,fire,f.lock>=1. and f.missile_delay<=0)
