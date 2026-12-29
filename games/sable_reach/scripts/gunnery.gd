extends RefCounted

# Projectiles have an absolute speed. The sight solves |offset + velocity*t| = speed*t.
static func lead(offset: Vector3, velocity: Vector3, speed: float) -> Vector3:
	var a := speed*speed-velocity.length_squared()
	if a<1.: return offset
	var b := offset.dot(velocity)
	return offset+velocity*(b+sqrt(b*b+a*offset.length_squared()))/a

static func segment_hit(start: Vector3, end: Vector3, center: Vector3, r: float) -> bool:
	var line := end-start
	var t := clampf((center-start).dot(line)/maxf(line.length_squared(),.0001),0.,1.)
	return (start+t*line).distance_squared_to(center)<r*r

static func launch(f):
	var p = f.pilot
	var muzzle: Vector3 = f.pos-f.basis.z*3.
	var direction: Vector3 = -f.basis.z
	var speed: float = p.SPEED[p.weapon]
	var best := .9991
	for e in f.enemies:
		if e.hp<=0 or e.p.distance_to(f.pos)>p.gun_range(): continue
		var aim := lead(e.p-f.pos,e.v,speed).normalized()
		var fit := aim.dot(-f.basis.z)
		if fit>best:
			# Small stick corrections near the actual lead pip still count.
			best = fit
			direction = aim
	f.shots.append({"id":-2,"p":muzzle,"v":direction*speed,"life":p.gun_range()/speed,
		"mult":f.drive.shot(f),"gun":p.weapon,"age":0.,"side":f.basis.x})
	f.muzzle_flash = .08
	f.cue.emit("gun")

static func travel(f,dt: float):
	for i in range(f.shots.size()-1,-1,-1):
		var s: Dictionary = f.shots[i]
		var old: Vector3 = s.p
		s.p += s.v*minf(dt,s.life)
		s.life -= dt
		if s.id==-6:
			var index: int = f.drive.nearest(f,s.p,-1,69.)
			if index>=0:
				f.burst(s.p,true)
				f.wound(index,116.)
				s.life=0.
		elif f.blocked(s.p):
			f.burst(s.p,false)
			s.life = 0.
		elif s.id==-2:
			s.age += dt
			for j in f.enemies.size():
				var e: Dictionary = f.enemies[j]
				if e.hp>0 and segment_hit(old,s.p,e.p,(20. if e.v.is_zero_approx() else 10.*f.GRADES[j])):
					f.drive.hit(f,j,f.Port.DAMAGE[s.gun]*s.get("mult",1.))
					s.life = 0.
					break
		elif s.id==-5:
			if f.op.active() and segment_hit(old,s.p,f.op.m.friend,25.):
				f.op.m.support=maxf(0.,f.op.m.support-5.)
				f.burst(s.p,false)
				s.life=0.
		elif s.id==-4:
			var dist: float = s.p.distance_to(f.pos)
			s.age+=dt
			if s.age<2.5 and dist>66 and not f.drive.cloaked(f):
				s.v=s.v.lerp((f.pos-s.p).normalized()*234.,1.-exp(-dt*2.3))
			if segment_hit(old,s.p,f.pos,8.):
				f.damage(s.get("damage",28.),old)
				s.life=0.
			elif dist>s.closest+2. and s.closest<36.:
				f.drive.bonus(f,29.,"PERFECT EVADE")
				f.burst(s.p,false)
				s.life=0.
			s.closest=minf(s.closest,dist)
		elif s.id==-1:
			if segment_hit(old,s.p,f.pos,7.):
				if s.get("snare",false): f.drive.snare=1.15
				elif s.get("pattern",-1)==4 and f.invulnerable<=0:
					f.lock=0.
					f.say("PULSE   /   LOCK LOST")
				f.damage(s.get("damage",10.),old)
				s.life = 0.
		elif s.id==-3:
			if segment_hit(old,s.p,f.lantern,18.):
				f.convoy_hit(7.)
				s.life = 0.
		else:
			var e: Dictionary = f.enemies[s.id]
			var d: Vector3 = e.p-s.p
			if e.hp<=0: s.life = 0.
			elif d.length()<10.:
				f.wound(s.id,270.+80.*f.galaxy.mastery(3) if s.get("torpedo",false) else 68.)
				s.life = 0.
			else: s.v = s.v.lerp(d.normalized()*355.,1.-exp(-dt*9.))
		if s.life<=0: f.shots.remove_at(i)
