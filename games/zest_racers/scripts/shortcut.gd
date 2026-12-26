extends RefCounted
## A second, shorter spline indexed by the equivalent race distance on the main
## road. Keeping one progress coordinate makes lap order and the clock continuous.
const DATA = [
	# Gate position, main road span, side, rise, route name, medallion bonus.
	[385,155,-1,5.0,"Surf Pier","Wave jump"],
	[620,155,1,4.5,"Mine Run","Giant kart"],
	[535,155,1,7.6,"Ribbon Rail","Jelly wheels"],
	[380,110,-1,5.1,"Pearl Tube","Pearl shield"],
	[640,155,1,6.5,"Forge Pass","Fire trail"],
	[625,110,-1,4.1,"Wind-up Way","Skill refill"],
	[500,155,1,8.7,"Comet Tail","Vanish"],
	[395,155,1,6.4,"Ice Cavern","Ice trail"],
	[260,110,-1,6.7,"Hive Hop","Fruit magnet"],
	[780,155,1,8.0,"Sky Train","Nitro rush"]
]
const HALF_WIDTH := 4.15
const LIMIT := 2.99
var start: float
var span: float
var end: float
var lane: float
var title: String
var bonus: String
var marker: float
var frequency: float
var amplitude: float
var height: float
var length := 0.0
var scale: float
var lap: float
var line := PackedVector3Array()
var dirs := PackedVector3Array()
var route := PackedVector2Array()

func _init(track,bounds):
	var spec = DATA[track.id]
	start = track.length-spec[0]-spec[1] if track.reverse else spec[0]
	span = spec[1]
	end = start+span
	lane = spec[2]*(-5.25 if track.reverse else 5.25)
	height = spec[3]
	marker = [0.55,0.69,0.45,0.64,0.39,0.70,0.48,0.62,0.43,0.73][track.id]
	frequency = [1.28,1.62,2.12,1.52,1.35,2.32,1.65,1.27,2.02,1.64][track.id]
	amplitude = [1.37,1.85,1.95,2.13,1.83,1.98,2.27,2.19,2.02,2.21][track.id]
	title = spec[4]
	bonus = spec[5]
	lap = track.length
	var a: Transform3D = track.pose(start,lane)
	var b: Transform3D = track.pose(end,lane)
	var arm := a.origin.distance_to(b.origin)*0.29
	var curve := Curve3D.new()
	curve.bake_interval = 0.4
	for j in 121:
		var t := j/120.0
		var v := a.origin.bezier_interpolate(a.origin-a.basis.z*arm,b.origin+b.basis.z*arm,b.origin,t)
		v.y += height*pow(sin(PI*t),2)
		curve.add_point(v)
	length = curve.get_baked_length()
	scale = span/length
	for j in 121:
		line.append(curve.sample_baked(length*j/120.0))
		if j%5==0:
			route.append(track.map_point(line[j],bounds))
	for j in 121:
		dirs.append((line[mini(120,j+2)]-line[maxi(0,j-2)]).normalized())
	dirs[0] = -a.basis.z
	dirs[120] = -b.basis.z

func progress(s: float) -> float:
	return (fposmod(s,lap)-start)/span

func at(t: float,x := 0.0) -> Transform3D:
	var u := clampf(t*120,0,120)
	var i := mini(119,int(u))
	var dir := dirs[i].lerp(dirs[i+1],u-i).normalized()
	var right := dir.cross(Vector3.UP).normalized()
	return Transform3D(Basis(right,right.cross(dir),-dir),line[i].lerp(line[i+1],u-i)+right*x)

func pose(s: float,x: float) -> Transform3D:
	return at(progress(s),x-lane)

func bend(s: float) -> float:
	var i := clampi(roundi(progress(s)*120),2,118)
	return -dirs[i-2].signed_angle_to(dirs[i+2],Vector3.UP)*30/length

func prize_x(time: float) -> float:
	return amplitude*sin(time*frequency+lane)

func guide(c,old: float,race,i: int):
	var before := progress(old)
	var now := progress(c.s)
	if not c.branch:
		if before<0 and now>=0 and now<0.02 and absf(c.x-lane)<LIMIT and not c.jump and not c.spin:
			c.branch = true
			c.angle *= 0.45
			race.chain(i,title.to_upper()+"!",0.65)
		return
	if now>=1 or now<0:
		c.branch = false
		return
	c.x = clampf(c.x,lane-LIMIT,lane+LIMIT)
	if before<marker and now>=marker and absf(c.x-lane-prize_x(race.time))<1.75 and c.prize_lap<int(c.s/lap):
		c.prize_lap = int(c.s/lap)
		c.medals += 1
		if i<race.humans:
			race.events.append("star")
		race.chain(i,bonus.to_upper()+"!",0.9)
		match race.track.id:
			0: race.jump(i,1.32,4.1)
			1: c.big = 5.5
			2: c.jelly = 4.3
			3: c.guard = 10
			4,7:
				c.trail = 4.1
				c.trail_kind = race.ICE if race.track.id==7 else race.TRAIL
			5: c.charge = race.RECHARGE
			6: c.invisible = 5.8
			8: c.magnet = 9.0
			9: c.boost = 3.7
