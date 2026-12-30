extends RefCounted
## A fighter is drawn in forward-facing local coordinates. Joints are solved
## from planted boots and fist targets so the contact frames can stay still.
const R = preload("roster.gd")
const PAGE_ROWS = 6
# Regent retains his own compact sheet so adding trial fighters keeps old rows stable.
const PAGE_START = [R.FLINT,R.MAKO,R.REGENT,R.ZEPH,R.COUNT]
const INK = Color("110f25")
const NIGHT = Color("23203c")
const BLUE = Color("3d4162")
const LIGHT = Color("8386a1")
const WHITE = Color("fff7df")
const GOLD = Color("ffbf38")
const RIM = Color("ffeb8a")
var canvas: Node2D
var root: Transform2D
var tint: Color
var main: Color
var deep: Color
var light: Color
var skin: Color
var tan: Color
var shadow: Color
var pants: Color
var fold: Color
var seam: Color
var id: int
var bulk: float
var time: float

func path(coords: Array) -> PackedVector2Array:
	var pts := PackedVector2Array()
	for i in range(0,coords.size(),2):
		pts.append(Vector2(coords[i],coords[i+1]))
	return pts

const COLORS = [
	["f02622","860e2f","ff7540","ff995c","cf532f","82243a","d6d8ee","59597a","fff7df"],
	["00d7d4","065594","afffff","ffb990","da6d53","8f3352","1c4585","121539","438bc6"],
	["ffb41e","ac3f11","fff784","bf6033","863721","481c32","414363","15142b","807992"],
	["b943ff","551193","ff98fa","433871","322c57","1c1532","4c3c8f","1e1740","9a7abd"],
	["0acd6b","00666e","9cff63","d17342","9b4228","5e2031","ffb52e","ae3835","fff386"],
	["fa332c","7d092d","ff8d3b","443249","2f1b36","180f25","233868","13142b","656890"],
	["ff681d","a6272c","ffcd44","ec9757","b9492e","7c1f42","315988","151733","81a3c6"],
	["db7325","74301c","ffe176","ffb538","bb511d","502338","348689","132b42","6cc9c8"],
	["ed2478","840c50","ff91af","ffc6a8","df7164","8a3958","812367","391546","ef71a3"],
	["ffe429","c6530f","ffffac","b65b31","783124","3d1a29","303356","12152f","57577c"],
	["0ba982","005566","b9ffce","e29a64","af4d37","6d2843","27203b","110f24","606280"],
	["2866dc","1f217a","84d8ff","fcf9ee","a8bedc","425784","265ad9","201760","74d9ff"],
	["ffba24","9c490a","fff093","374370","1d2850","10152d","242f61","0b102d","5fe9e4"],
	["2071fa","12288b","6de6ff","e4efff","90adcf","384579","fb9233","a43221","ffdb70"],
	["fa3577","98144c","ff96a8","b9694a","823c32","512132","1bd6b2","064862","8bffe5"],
	["e0792d","7c3527","ffd073","ac93b7","6e5e89","352941","50496b","211931","8f81a5"],
	["9260fe","43207c","efd7ff","d38253","a45446","552536","e8ebff","5853a8","ffffff"],
	["67bb1f","1d5534","d4ff66","ee9f5a","b8542c","6c2630","275d48","0f2230","5caa55"],
	["ff18bd","8426b9","ff94ef","262341","11172c","070a19","201f44","070f24","38fafe"]
]
const HEAD_RECT = [
	Rect2(-47,-73,110,100),Rect2(-68,-63,129,86),Rect2(-46,-72,100,99),
	Rect2(-48,-74,111,101),Rect2(-62,-78,117,103),Rect2(-55,-88,125,114),
	Rect2(-74,-79,135,103),Rect2(-53,-79,124,112),Rect2(-59,-84,114,110),
	Rect2(-55,-74,113,98),Rect2(-49,-72,107,110),Rect2(-67,-85,145,122),
	Rect2(-104,-92,170,114),
	Rect2(-73,-77,140,106),Rect2(-71,-90,133,119),Rect2(-69,-90,160,123),
	Rect2(-87,-82,150,110),Rect2(-81,-81,138,106),Rect2(-74,-91,137,120)
]
const BUILD = [0.91,0.76,1.29,0.85,0.75,0.97,0.82,1.35,0.73,0.88,0.86,1.21,1.17,0.84,0.87,1.32,0.77,0.93,0.87]

# Each row is one fighter. The right half contains alternate costumes.
const CELLS = [
	Rect2(-52,-30,104,150),Rect2(-47,-30,94,130),Rect2(-34,-32,100,68),
	Rect2(-36,-36,72,160),Rect2(-32,-21,64,118),Rect2(-36,-30,72,62),Rect2(-70,-156,140,248)
]
const ORIGIN = [Vector2(0,0),Vector2(106,0),Vector2(202,0),Vector2(304,0),Vector2(378,0),Vector2(207,74),Vector2(444,0)]
const ROW = Vector2(586,250)

func palette(alt):
	var colors = COLORS[id]
	main = Color(colors[0])
	deep = Color(colors[1])
	light = Color(colors[2])
	skin = Color(colors[3])
	tan = Color(colors[4])
	shadow = Color(colors[5])
	pants = Color(colors[6])
	fold = Color(colors[7])
	seam = Color(colors[8])
	if alt:
		main = Color("007dff") if id not in [R.RILL,R.TAIGA,R.ZEPH] else Color("fa408b")
		light = WHITE
		deep = Color("232078")
		pants = Color("36324b") if id==0 else WHITE
		seam = Color("767699") if id==0 else Color.WHITE
		fold = Color("1c1830") if id==0 else Color("726fa0")

var tile: Vector2
var kits: Array
var kit: Texture2D
func part(i: int, pos: Vector2, angle=0.0, w=1.0, h=1.0):
	var tr = Transform2D(angle,pos)
	tr.x *= w
	tr.y *= h
	canvas.draw_set_transform_matrix(root*tr)
	canvas.draw_texture_rect_region(kit,CELLS[i],Rect2((tile+ORIGIN[i])*2,CELLS[i].size*2),tint)

func bone(i:int,a: Vector2,b: Vector2,size: float):
	var d = b-a
	part(i,a,d.angle()-PI/2,size,maxf(0.1,d.length()/100))

func frame(pos: Vector2, angle = 0.0, w = 1.0, h = 1.0):
	var tr = Transform2D(angle, pos)
	tr.x *= w
	tr.y *= h
	canvas.draw_set_transform_matrix(root * tr)

func joint(a: Vector2,b: Vector2,length: float,side: float) -> Vector2:
	var d = b-a
	var bend = sqrt(maxf(0.0, length*length-d.length_squared()*0.25))
	return (a+b)*0.5 + Vector2(d.y,-d.x).normalized()*bend*side

func leg(hip: Vector2, ankle: Vector2, lead: bool, tilt: float):
	var knee = joint(hip,ankle,108,1.0 if lead else -0.66)
	bone(0,hip,knee,bulk*(0.84 if id in [1,3,R.PEONY,R.VOLT] else 1.0))
	bone(1,knee,ankle,bulk*(0.79 if id in [1,3,R.PEONY,R.VOLT] else 1.0))
	part(2,ankle,tilt,(1.0 if lead else 0.86)*bulk)

func arm(shoulder: Vector2, fist: Vector2, _lead: bool):
	var elbow = joint(shoulder,fist,72,-1)
	bone(3,shoulder,elbow,bulk)
	bone(4,elbow,fist,bulk)
	part(5,fist,(fist-elbow).angle()-PI/2,bulk,bulk)

func sash(hip: Vector2, wind: float):
	frame(hip)
	for j in 2:
		var top = PackedVector2Array()
		var bottom = PackedVector2Array()
		for i in 17:
			var t = i/16.0
			var x = -23-(130+j*52+wind*28)*t
			var y = -10+(77-j*51-wind*67)*t+sin(8*t-time*5+j)*17*t
			top.append(Vector2(x,y))
			bottom.append(Vector2(x,y+19-9*j+5*sin(6*t)))
		bottom.reverse()
		var pts = top + bottom
		canvas.draw_colored_polygon(pts, (main if j else deep)*tint)
		pts.append(top[0])
		canvas.draw_polyline(pts,INK*tint,3,true)
		canvas.draw_polyline(top,(GOLD if j else light)*tint,2,true)

const Pose = preload("pose.gd")

func paint(target: Node2D, f, head: Texture2D, tr: Transform2D, clock: float, color=Color.WHITE, alt=false,sample=null):
	canvas = target
	root = tr
	id = f.id
	time = clock
	var page = 3 if id>=R.ZEPH else id/PAGE_ROWS
	kit = kits[page]
	tile = Vector2(int(alt),id-PAGE_START[page])*ROW
	palette(alt)
	bulk = BUILD[id]
	var p = Pose.new(f,clock) if sample==null else sample
	var hip = p.hip
	var lean = p.lean
	var cross = p.cross
	var wind = p.wind
	time = p.time
	var shoulders = hip+Vector2(0,-105).rotated(lean)
	var neck = hip+Vector2(6,-137).rotated(lean)
	tint = Color("c2b2c9")*color
	if not p.high_leg:
		leg(hip+Vector2(19,-5),p.front,true,p.boot_angle)
	arm(shoulders+Vector2(29-cross*0.56,0),p.far_hand,true)
	tint = color
	if id==R.ZEPH:
		# Layer short flight feathers behind each shoulder.
		frame(neck,lean+0.05*p.wave-0.16*wind)
		for j in 4:
			var base = Vector2(-13,34+j*14)
			var end = base+Vector2(-149+17*j,-84+j*43)
			var edge = (base+end)*0.5+Vector2(-4,38)
			canvas.draw_colored_polygon([base,end,edge,base+Vector2(0,40)],INK*tint)
			canvas.draw_colored_polygon([base,end+Vector2(14,7),edge,base+Vector2(1,30)],main*tint)
			canvas.draw_line(end+Vector2(15,8),edge-Vector2(0,8),WHITE*tint,6,true)
	elif id==R.LUMA:
		frame(neck,lean)
		canvas.draw_arc(Vector2(-21,-9),78,1.7,5.3,39,INK*tint,13,true)
		canvas.draw_arc(Vector2(-21,-9),78,1.7,5.3,39,GOLD*tint,7,true)
		sash(hip,wind)
	elif id==R.BRIAR:
		sash(neck,wind)
	elif id==R.REGENT:
		mantle(neck,wind,alt)
	elif id==R.TAIGA:
		tiger_tail(hip,wind)
	elif id not in [R.ROOK,R.BRASS,R.VOLT,R.SUMI,R.CRAG,R.HEX,R.CORAL]:
		sash(neck if id in [R.NYX,R.VEX,R.MAKO] else hip,wind)
	leg(hip+Vector2(-21,-4),p.rear,false,p.rear_angle)
	part(6,hip,lean,bulk)
	if p.high_leg:
		leg(hip+Vector2(17,-4),p.front,true,p.boot_angle)
	if id==R.PEONY:
		fan(p.near_hand,-0.41+0.23*p.wave,p.t)
	frame(neck,lean*0.4-0.03+p.head_tilt)
	canvas.draw_texture_rect(head,HEAD_RECT[id],false,tint)
	arm(shoulders+Vector2(-32+cross,5),p.near_hand,false)
	canvas.draw_set_transform_matrix(Transform2D.IDENTITY)

func fan(at: Vector2,angle: float,power: float):
	frame(at,angle-power*0.63)
	var arc = 1.08+power*0.36
	for j in 10:
		var v = Vector2.UP.rotated(arc*(j*0.2-1))
		var w = v.rotated(arc*0.2)
		canvas.draw_primitive([Vector2.ZERO,v*85,w*85],[(main if j%2 else deep)*tint],[])
		canvas.draw_line(v*79,w*79,GOLD*tint,5,true)
		canvas.draw_line(v*12,v*86,INK*tint,2,true)
		canvas.draw_line(v*60,w*60,light*tint,5,true)

func tiger_tail(hip: Vector2,wind: float):
	frame(hip)
	var pts = PackedVector2Array()
	for n in 25:
		var t = n/24.0
		pts.append(Vector2(-21-184*t-wind*t*25,18+52*sin(4.7*t)+t*32*cos(5*t-time*4)))
	canvas.draw_polyline(pts,INK*tint,20,true)
	canvas.draw_polyline(pts,WHITE*tint,14,true)
	for n in range(3,24,4):
		canvas.draw_line(pts[n],pts[n+1],NIGHT*tint,16,true)

# A short history in world space gives fast movement a real trailing pose.
# Hit stop reuses the exact same frame. New rounds and side changes clear it.
var tracks = [[],[]]
var owners = [null,null]

func sample(f,side: int,clock: float,tick: int):
	var trail = tracks[side]
	if owners[side]!=f or (not trail.is_empty() and (trail.back().dir!=f.dir or tick<trail.back().tick)):
		trail.clear()
		owners[side] = f
	if not trail.is_empty() and trail.back().tick==tick:
		return trail.back()
	var p = Pose.new(f,clock,tick)
	if not trail.is_empty():
		var prior = trail.back()
		# Blend out of a cancelled limb, finishing before the next active frame.
		if tick==prior.tick+1 and f.age<3:
			if not f.action.is_empty() and f.age<f.action.start:
				p.bridge(prior,0.75*(1.0-f.age/float(mini(3,f.action.start))))
			elif f.pose=="ready" and prior.pose in ["attack","guard","dash"]:
				p.bridge(prior,0.46)
	trail.append(p)
	if trail.size()>5:
		trail.pop_front()
	return p

func mantle(neck: Vector2,wind: float,alt: bool):
	frame(neck)
	var cloth = Color("1987dc") if alt else Color("da183a")
	for layer in 2:
		var points = PackedVector2Array()
		for i in 13:
			var u = i/12.0
			points.append(Vector2(-10-(136+61*wind)*u,(160-95*wind+layer*53)*u+18*u*sin(time*6-6*u)))
		var outline = points.duplicate()
		for i in range(12,-1,-1):
			outline.append(points[i]+Vector2(27+22*i/12.0,28+11*sin(i*0.46)))
		canvas.draw_colored_polygon(outline,(cloth if layer==0 else cloth.darkened(0.38))*tint)
		outline.append(points[0])
		canvas.draw_polyline(outline,INK*tint,4,true)
		canvas.draw_polyline(points,GOLD*tint,3,true)
