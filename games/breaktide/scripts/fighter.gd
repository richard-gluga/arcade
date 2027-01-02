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

func frame(pos: Vector2, angle = 0.0, w = 1.0, h = 1.0):
	var tr = Transform2D(angle, pos)
	tr.x *= w
	tr.y *= h
	canvas.draw_set_transform_matrix(root * tr)

# Skin each inked surface across several cross sections. The two sides
# of a fold can shorten by different amounts. UVs stay in the costume atlas.
func surface(cell: int,rows: Array,centers: Array,axes: Array):
	var box = CELLS[cell]
	var at = tile+ORIGIN[cell]-box.position
	var uv = Vector2(2,2)/kit.get_size()
	var colors = PackedColorArray([tint])
	var left = centers[0]-axes[0]
	var right = centers[0]+axes[0]
	var u = (at.x+box.position.x)*uv.x
	var v = (at.x+box.end.x)*uv.x
	var y = (at.y+rows[0])*uv.y
	for i in range(1,rows.size()):
		var next_l = centers[i]-axes[i]
		var next_r = centers[i]+axes[i]
		var bottom = (at.y+rows[i])*uv.y
		canvas.draw_primitive([left,right,next_r,next_l],colors,[
			Vector2(u,y),Vector2(v,y),Vector2(v,bottom),Vector2(u,bottom)],kit)
		y = bottom
		left = next_l
		right = next_r

func torso(p):
	var b = p.body
	var turn = b.rotation
	var size = bulk*70
	var chest = Vector2.from_angle(b.chest)*size*(1.06-absf(turn)*0.12)
	var belt = Vector2.from_angle(b.pelvis)*size
	var flank = Vector2.from_angle(lerpf(b.pelvis,b.chest,0.58))*size
	var down = Vector2.DOWN.rotated(b.chest)
	var spine = Vector2.DOWN.rotated(b.pelvis)
	# Buckle follows the pelvis while the chest rolls past it. The hem
	# is free to trail the belt as a fighter accelerates or turns.
	var ribs = b.ribs+Vector2(8*turn,0).rotated(b.chest)
	var waist = b.waist-Vector2(turn*6,0).rotated(p.lean)
	canvas.draw_set_transform_matrix(root)
	surface(6,[-156,-109,-78,-45,-16,11,92],
		[ribs-down*47,ribs,ribs.lerp(waist,0.48),waist,p.hip-spine*16,p.hip+spine*11,p.hip+spine*92+b.hem+Vector2(-9,-9)*p.impact_sway],
		[chest*0.98,chest,chest.lerp(flank,0.56),flank*0.96,belt,belt,belt*1.06])
	# Connect the moving collar to the base of the jaw.
	canvas.draw_line(b.neck+down*11,b.head,INK*tint,39*bulk,true)
	canvas.draw_line(b.neck+down*11,b.head,shadow*tint,32*bulk,true)

# The fabric tapers into the inside of a bend, and follows the outside
# around the joint. Avoid circular caps at the elbows and knees.
func sleeve(cell: int,base: Vector2,end: Vector2,axis: Vector2,width: float,upper: bool):
	var d = end-base
	var x = d.orthogonal().normalized()
	var box = CELLS[cell]
	var top = box.position.y
	var bottom = box.end.y
	var norm = x*box.size.x*width*0.5
	var join = x.lerp(axis,0.51)*box.size.x*width*0.5
	var bend = x.dot(axis)
	var swell = (1-bend)*width
	if upper:
		surface(cell,[top,13,52,86,bottom],
			[base+d*top/100,base+d*0.13,base+d*0.52-x*4*swell,base+d*0.86,end+d*((bottom-100)/100)],
			[norm,norm*1.07,norm*(1.01+swell*0.1),norm.lerp(join,0.51),join])
	else:
		surface(cell,[top,14,47,bottom],
			[base+d*top/100,base+d*0.14,base+d*0.47-x*3*swell,base+d*bottom/100],
			[join,join.lerp(norm,0.64),norm*1.04,norm*0.95])

func leg(top: Vector2,knee: Vector2,ankle: Vector2,lead: bool,tilt: float):
	var thigh = (knee-top).normalized()
	var shin = (ankle-knee).normalized()
	var axis = (thigh+shin).orthogonal().normalized()
	var width = bulk*(0.83 if id in [1,3,R.PEONY,R.VOLT] else 1.0)
	canvas.draw_set_transform_matrix(root)
	sleeve(0,top,knee,axis,width,true)
	sleeve(1,knee,ankle,axis,width*0.94,false)
	# A single planes-of-light fold crosses the joint, getting broader as
	# the knee bends. The armored kneepads already cover the whole fold.
	if id not in [R.BRASS,R.REGENT]:
		var bend = (1-thigh.dot(shin))*0.5
		var w = axis*width
		var ridge = knee+w*(23+4*bend)
		var fall = knee+shin*25
		var rise = knee-thigh*32
		canvas.draw_primitive([rise-w*9,rise+w*14,ridge,knee-w*14],[pants*tint],[])
		canvas.draw_primitive([knee-w*14,ridge,fall+w*9,fall-w*12],[pants*tint],[])
		canvas.draw_primitive([ridge,rise+w*7,knee+w*2,knee+shin*11+w*7],[seam*tint],[])
		canvas.draw_primitive([knee-w*19,knee+shin*13+w*4,fall-w*15],[fold*tint],[])
	part(2,ankle,tilt,(1.0 if lead else 0.89)*bulk)

func arm(shoulder: Vector2,elbow: Vector2,fist: Vector2,size: float,wrist: float):
	var upper = (elbow-shoulder).normalized()
	var fore = (fist-elbow).normalized()
	var axis = (upper+fore).orthogonal().normalized()
	canvas.draw_set_transform_matrix(root)
	sleeve(3,shoulder,elbow,axis,bulk*size,true)
	sleeve(4,elbow,fist,axis,bulk,false)
	if id not in [R.BRASS,R.CRAG,R.SUMI,R.PEONY,R.REGENT]:
		var w = axis*bulk
		var tip = elbow-w*12
		canvas.draw_primitive([elbow-upper*19-w*8,elbow+w*10,elbow+fore*18-w*6,tip],[tan*tint],[])
		canvas.draw_primitive([elbow+w*9,elbow+fore*19,elbow+fore*16-w*6],[skin*tint],[])
	part(5,fist,fore.angle()-PI/2+wrist,bulk*(1.0-0.16*absf(wrist)),bulk)

func sash(hip: Vector2, wind: float, drag: Vector2):
	frame(hip)
	for j in 2:
		var top = PackedVector2Array()
		var bottom = PackedVector2Array()
		for i in 17:
			var t = i/16.0
			var x = -23-(130+j*52+wind*28)*t
			var y = -10+(77-j*51-wind*67)*t+sin(8*t-time*5+j)*17*t
			x += drag.x*t*0.62
			y += drag.y*t*t
			top.append(Vector2(x,y))
			bottom.append(Vector2(x,y+19-9*j+5*sin(6*t)))
		bottom.reverse()
		var pts = top + bottom
		canvas.draw_colored_polygon(pts, (main if j else deep)*tint)
		pts.append(top[0])
		canvas.draw_polyline(pts,INK*tint,3,true)
		canvas.draw_polyline(top,(GOLD if j else light)*tint,2,true)

const Pose = preload("pose.gd")
var flint = null
var mako_keys = false

func paint(target: Node2D, f, head: Texture2D, tr: Transform2D, clock: float, color=Color.WHITE, alt=false,sample=null):
	if flint!=null and sample!=null and not sample.cel.is_empty():
		flint.paint(target,tr,sample,color)
		return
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
	var b = p.body
	var wind = p.wind
	time = p.time+0.06*p.impact_sway
	var scarf = b.scarf+Vector2(-15,-28)*p.impact_sway
	var neck = b.neck
	tint = Color("c2b2c9")*color
	# Bring the kicking leg forward as the knee rises, after the wind-up.
	var lift = maxf(smoothstep(31,113,-p.front.y),smoothstep(0.04,0.58,p.extension))
	var raised = p.high_leg and lift>0.18
	if not raised:
		leg(b.thigh,b.knee,p.front,true,p.boot_angle)
	arm(b.far_shoulder,b.far_elbow,p.far_hand,1.0,p.far_wrist)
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
		sash(hip,wind,scarf)
	elif id==R.BRIAR:
		sash(neck,wind,scarf)
	elif id==R.REGENT:
		mantle(neck,wind,alt)
	elif id==R.TAIGA:
		tiger_tail(hip,wind)
	elif id not in [R.ROOK,R.BRASS,R.VOLT,R.SUMI,R.CRAG,R.HEX,R.CORAL]:
		sash(neck if id in [R.NYX,R.VEX,R.MAKO] else hip,wind,scarf)
	leg(b.rear_thigh,b.rear_knee,p.rear,false,p.rear_angle)
	torso(p)
	if raised:
		tint = Color("c2b2c9").lerp(Color.WHITE,lift)*color
		leg(b.thigh,b.knee,p.front,true,p.boot_angle)
		tint = color
	if id==R.PEONY:
		fan(p.near_hand,-0.41+0.23*p.wave+p.near_wrist,p.t)
	frame(b.head+Vector2(5,-4)*p.impact_sway,b.chin-0.06*p.impact_sway)
	canvas.draw_texture_rect(head,HEAD_RECT[id],false,tint)
	arm(b.shoulder,b.elbow,p.near_hand,b.sleeve,p.near_wrist)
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
		# The ready countdown runs before the first simulation tick.
		if tick!=0 or trail.back().time==clock:
			return trail.back()
		trail.clear()
	var prev = trail.back() if not trail.is_empty() and tick==trail.back().tick+1 else null
	var p = Pose.new(f,clock,tick,prev,side==0 and mako_keys)
	if side==0 and flint!=null and f.id==R.FLINT and not f.grip and not f.carried:
		flint.sample(f,p,prev)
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
