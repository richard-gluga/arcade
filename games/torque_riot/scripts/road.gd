extends RefCounted
## Distances are metres along the centre line. Positive lateral offsets are
## on the driver's right, independent of which way the camera is looking.
const HALF := 8.6
const LIMIT := HALF - 1.52
const LAP_COUNT := 3
const Tour = preload("res://scripts/tour.gd")
const Layouts = preload("res://scripts/layouts.gd")
var id: int
var world: int
var theme: Dictionary
var boss: bool
var hazards: Array[Vector2] = []
const KNOTS := [
	Vector2(0,0), Vector2(0,-47), Vector2(26,-73), Vector2(62,-73),
	Vector2(88,-47), Vector2(114,-21), Vector2(145,-21),
	Vector2(176,10), Vector2(176,49), Vector2(146,79), Vector2(121,79),
	Vector2(96,54), Vector2(69,27), Vector2(47,49), Vector2(23.5,72),
	Vector2(0,48)
]
# Cubic Bezier controls. Parallel segments meet the round bends tangentially.
const HANDLES := [
	Vector2(0,-14), Vector2(0,-14.36), Vector2(14.36,0), Vector2(14.36,0),
	Vector2(0,14.36), Vector2(14.36,0), Vector2(17.1,0), Vector2(0,17.1),
	Vector2(0,16.57), Vector2(-16.57,0), Vector2(-13.8,0), Vector2(0,-14.9),
	Vector2(-14.9,0), Vector2(0,12.7), Vector2(-12.95,0), Vector2(0,-13)
]
var curve := Curve2D.new()
var length: float
var pads: Array[Vector2]
var jump: float
var variant := 0
var gates: Array[float] = []
var split := 0.0
var lift := 0.0
var rises := 0
var bank := 0.0
var points := PackedVector2Array()
var headings := PackedFloat32Array()
var density: float

func _init(course_id := 0, style := 0):
	variant=style
	id = course_id
	world = Tour.planet(id)
	theme = Tour.WORLDS[world]
	boss = Tour.boss(id)
	curve.bake_interval = 0.25
	if variant in [2,3]:
		# Short banked ovals. The Foundry adds an infield chicane.
		var radius := 26.0 if variant==2 else 54.0
		for i in 49:
			var a := TAU*i/48
			curve.add_point(Vector2(radius*(1-cos(a)), -radius*sin(a)*(1.0 if variant==2 else 1.5+.48*sin(3*a))))
		boss=false
	elif id==0:
		for i in KNOTS.size()+1:
			var k := i % KNOTS.size()
			curve.add_point(KNOTS[k], -HANDLES[k], HANDLES[k])
	else:
		Layouts.build(curve,id)
	length = curve.get_baked_length()
	var steps := ceili(length * 2)
	density = steps / length
	for i in steps:
		points.append(curve.sample_baked((length-i/density) if variant==1 else i/density))
	for i in steps:
		headings.append((points[(i+2)%steps] - points[i-2]).angle()+PI/2)
	if variant==2:
		jump=length*.5
		pads=[Vector2(length*.37,-4),Vector2(length*.8,4)]
		return
	if id==0 and variant==0:
		jump = curve.get_closest_offset(Vector2(176,26))
		pads = [Vector2(26,-3.4), Vector2(101,3.4), Vector2(jump-23,0),
			Vector2(curve.get_closest_offset(Vector2(134,79)),-3.4), Vector2(length-37,3.4)]
	else:
		# Prefer a straight takeoff and an unobstructed landing half a lap in.
		var score := INF
		for i in range(int(length*.38),int(length*.64),2):
			var cost := absf(i-length*.51)*.00035
			for j in range(-8,27,3): cost += absf(bend(i+j))
			if cost<score:
				jump = i
				score = cost
		pads = [Vector2(24,-3.4),Vector2(length*.221,3.4),Vector2(jump-23,0),
			Vector2(length*.72,-3.4),Vector2(length-37,3.4)]
	if id>0 or variant:
		# Each planet has a different line through the opening straight.
		pads[0] = Vector2(21+world*3,[-3.4,3.4,0.0,3.4,-3.4][world])
		if id%5==1: pads.remove_at(1)
		if id%5==2: pads.append(Vector2(length*.86,0))
		if id%5==3: pads.remove_at(3)
		rises = 2+(id%3)
		lift = [1.4,2.0,1.7,2.4,2.6][world]
		bank = [.045,.065,.05,.09,.07][world]
		split = length*(.3 if id%2 else .78)
		for i in (2 if boss else 1):
			var point_s: float = length*([.18,.68][i] if boss else [.65,.13,.35,.74][id%5])
			if absf(point_s-jump)<45: point_s=length*.15
			gates.append(point_s)
	var count := 3+id%5
	for i in count:
		var mark := (i+.62)*length/count
		for j in 30:
			var blocked := absf(mark-jump)<42 or mark<58 or mark>length-54
			for pad in pads:
				if absf(mark-pad.x)<23: blocked = true
			for existing in hazards:
				if absf(existing.x-mark)<28: blocked = true
			if not blocked:
				hazards.append(Vector2(mark,[3.8,-3.8,0.0,-3.5,3.5][(i+id)%5]))
				break
			mark = wrapf(mark+7,58,length-54)

func heading(s: float) -> float:
	var t := fposmod(s, length) * density
	var k := int(t) % headings.size()
	return lerp_angle(headings[k], headings[(k+1)%headings.size()], t-floorf(t))

func bend(s: float) -> float:
	return angle_difference(heading(s-2),heading(s+2)) / 4.0

func point(s: float, side := 0.0) -> Vector2:
	var t := fposmod(s, length) * density
	var k := int(t) % points.size()
	var p := points[k].lerp(points[(k+1)%points.size()],t-floorf(t))
	if side:
		p += Vector2.RIGHT.rotated(heading(s))*side
	return p

# Contours are common to road meshes, vehicles, particles and camera.
func elevation(s: float, side: float) -> float:
	if not rises: return 0
	var a := s*TAU/length
	var hill := (1.0-cos(a*rises))*lift
	return hill+clampf(bend(s)*18,-1,1)*side*-bank*minf(1,hill)

func width(s: float) -> float:
	if not rises: return 1
	return 1.0-.145*maxf(0,-cos(s*TAU*3/length))

func gate_x(index: int, seconds: float) -> float:
	var wave := sin(seconds*(.92+.13*world)+index*PI+id)
	return wave*4.9

func pos(s: float, side := 0.0, y := 0.0) -> Vector3:
	var p := point(s,side)
	return Vector3(p.x,y+elevation(s,side),p.y)

func frame(s: float, side := 0.0, y := 0.0) -> Transform3D:
	var orientation := Basis(Vector3.UP,-heading(s))
	if rises:
		orientation *= Basis(Vector3.RIGHT,atan((elevation(s+1,side)-elevation(s-1,side))*.5))
		orientation *= Basis(Vector3.BACK,atan(elevation(s,1)-elevation(s,0)))
	return Transform3D(orientation,pos(s,side,y))

func gap(a: float, b: float) -> float:
	return wrapf(b-a, -0.5*length, 0.5*length)
