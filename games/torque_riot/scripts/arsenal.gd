extends RefCounted
## Player primaries use the same trigger, upgrade path and payout rules as rockets.
## Store only moving projectiles in the checkpoint. Area attacks resolve in one tick.
const LIMIT := 32
const COLORS := {
	"rivet":"ffb326","anvil":"ff6738","skate":"85eeff","polar":"78aaff","mantis":"81ff62",
	"hornet":"f9fc42","forge":"ff4d18","caldera":"ff9926","vector":"37f7ff","eclipse":"f27aff"
}

static func fire(r, c: Dictionary):
	var kind: String = r.vehicle.id if c.id==0 and r.vehicle.has("weapon") else ""
	if kind in ["forge","caldera"]:
		area(r,c,kind)
		return
	var offsets := [0.0]
	if c.id==4: offsets=[-1.35,1.35]
	if kind=="rivet": offsets = [-1.12,1.12]
	if kind=="hornet": offsets = [-1.42,0.0,1.42]
	for dx in offsets:
		if r.shots.size()>=LIMIT: break
		var shot := {"owner":c.id,"s":c.s+2.3,"x":c.x+dx,"ttl":1.38,"mine":false}
		if c.id==5: shot.jam=true
		if c.id==1 and r.road.world==1: shot.frost=true
		if not kind.is_empty():
			shot.kind = kind
			shot.spread = dx
		r.shots.append(shot)

static func distance(r,a: Dictionary,b: Dictionary) -> float:
	return Vector2(r.road.gap(a.s,b.s),a.x-b.x).length()

static func valid(c: Dictionary) -> bool:
	return c.id!=0 and not c.finish and not c.out and c.hit<=0 and c.air<1.25

static func area(r, p: Dictionary, kind: String):
	r.event(kind,p)
	for c in r.cars:
		if not valid(c): continue
		var ds: float = r.road.gap(p.s,c.s)
		if kind=="forge":
			if ds>0 and ds<=21 and absf(c.x-p.x)<=2+ds*.29: r.score_hit(c,r.stats.damage)
		elif distance(r,p,c)<=13: r.score_hit(c,r.stats.damage)
	if kind=="caldera":
		for i in range(r.shots.size()-1,-1,-1):
			var shot: Dictionary = r.shots[i]
			if shot.mine and shot.owner!=0 and distance(r,p,shot)<=13:
				r.event("clear_mine",shot)
				r.shots.remove_at(i)

static func travel(r, shot: Dictionary):
	var kind: String = shot.get("kind","")
	if kind=="hornet" and shot.ttl>1.19:
		shot.x = clampf(shot.x+shot.spread*9*r.STEP,-r.road.LIMIT,r.road.LIMIT)
	elif kind not in ["rivet","polar"]:
		var closest := 32.0
		var x: float = shot.x
		for c in r.cars:
			if c.id==shot.owner or c.finish or c.out: continue
			var ds: float = r.road.gap(shot.s,c.s)
			if ds>=0 and ds<closest and absf(shot.x-c.x)<7:
				closest = ds
				x = c.x
		if closest>8.5 and shot.owner!=4: shot.x = move_toward(shot.x,x,r.STEP*(17 if kind=="hornet" else 10))
	shot.s += r.STEP*(93.0 if kind=="polar" else 57.0)

static func strike(r, target: Dictionary, kind: String):
	r.score_hit(target,r.stats.damage)
	match kind:
		"anvil":
			r.event(kind,target)
			for c in r.cars:
				if valid(c) and distance(r,c,target)<=8: r.score_hit(c,r.stats.damage)
		"skate":
			target.ice = 2.1
			target.slip += .46 if target.x<0 else -.46
		"mantis":
			r.cars[0].charge = minf(1.0,r.cars[0].charge+target.charge)
			target.charge = 0.0
			link(r,target,r.cars[0],kind)
		"vector":
			target.rocket = maxf(4,target.rocket)
			target.mine = maxf(4,target.mine)
			r.event(kind,target)
		"eclipse":
			var source := target
			for i in 2:
				var nearest := 16.0
				var next := {}
				for c in r.cars:
					if not valid(c): continue
					var gap := distance(r,source,c)
					if gap<=nearest:
						nearest = gap
						next = c
				if next.is_empty(): break
				link(r,source,next,kind)
				r.score_hit(next,r.stats.damage)
				source = next

static func link(r, a: Dictionary,b: Dictionary, kind: String):
	r.events.append({"kind":kind,"id":0,"s":a.s,"x":a.x,"end_s":b.s,"end_x":b.x})
