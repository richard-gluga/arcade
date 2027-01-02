extends RefCounted
## Stable names go into saves. The ordering here is shared by the picker
## and the thumbnail strip built by tests/postcards.gd.
enum { QUAY, NEON, FROST, FORGE, BLOSSOM, ABYSS, SANDS, FLEET, KEEP, GROVE, CARNIVAL }
const MAPS = [
	{"title":"Lantern Quay", "path":"res://art/quay.png", "light":Color.WHITE},
	{"title":"Neon Koi", "path":"res://art/stages/neon.png", "light":Color("e1edff")},
	{"title":"Aurora Pass", "path":"res://art/stages/frost.png", "light":Color("e7faff")},
	{"title":"Cinder Forge", "path":"res://art/stages/forge.png", "light":Color("ffe2d7")},
	{"title":"Petal Gate", "path":"res://art/stages/blossom.png", "light":Color("fff1f3")},
	{"title":"Abyss Station", "path":"res://art/stages/abyss.png", "light":Color("d9fcff")},
	{"title":"Sunken Dynasty", "path":"res://art/stages/sands.png", "light":Color("fff4de")},
	{"title":"Sky Armada", "path":"res://art/stages/fleet.png", "light":Color("fff9ef")},
	{"title":"Moonveil Keep", "path":"res://art/stages/keep.png", "light":Color("ede2ff")},
	{"title":"Titan Grove", "path":"res://art/stages/grove.png", "light":Color("efffe5")},
	{"title":"Carnival Hill", "path":"res://art/stages/carnival.png", "light":Color("fff9f5")}
]
const TILE = Vector2i(192,144)
const THUMBS = "res://art/postcards.png"
var index = QUAY
var image: Texture2D
var cards: Texture2D
var tour_images: Array[Texture2D] = []
var time: float
var full: bool
var pan: float

# Only the automated tour cuts between locations during live combat.
func prepare_tour():
	for entry in MAPS:
		tour_images.append(load(entry.path))

func select(id: int):
	var next = posmod(id,MAPS.size())
	if next!=index or not image:
		index = next
		image = load(MAPS[index].path) if tour_images.is_empty() else tour_images[index]

static func lookup(title):
	for i in MAPS.size():
		if MAPS[i].title==title:
			return i
	return QUAY

func draw(g: Node2D,cam: float,clock: float):
	time = clock
	full = g.full
	var span = maxf(1980,g.wide*2+360)
	pan = cam*0.206
	g.draw_texture_rect(image,Rect2(-span/2-pan,-12,span,990),false)
	match index:
		QUAY:
			glints(g,557,340,Color("fff5bd"))
			leaves(g,false)
		NEON: rain(g)
		FROST: snow(g)
		FORGE: embers(g)
		BLOSSOM:
			glints(g,574,415,Color("ffe8ef"))
			leaves(g,true)
		ABYSS: dive(g)
		SANDS: dust(g)
		FLEET: flight(g)
		KEEP: night(g)
		GROVE: fireflies(g)
		CARNIVAL: carnival(g)
	g.draw_set_transform_matrix(Transform2D.IDENTITY)

func glints(g,y,spread,c):
	if not full:
		return
	for i in 26:
		var t = i*68+time*1.7
		var x = sin(i*79.0)*spread+cos(t)*32-pan
		g.quad(Color(c,0.48*absf(sin(t))),x,y+i*2.85,13+12*cos(t),1.7,5)

func leaves(g,petals):
	for i in (34 if full else 11):
		var t = time*(0.7+0.03*(i%7))+i
		var x = fposmod(i*317-time*(54+i*3)-pan*1.45,2000)-1000
		var y = fposmod(i*741+time*(37+i)+sin(t*4)*21,1120)-90
		g.draw_set_transform(Vector2(x,y),sin(t*2)*1.3,Vector2(1,cos(t*4)))
		if petals:
			g.primitive([Vector2(-10,0),Vector2(1,-5),Vector2(7,-1),Vector2(1,4)],Color("ff90bc"))
			g.primitive([Vector2(-10,0),Vector2(1,-5),Vector2(5,-2)],Color("ffebf7"))
		else:
			g.primitive([Vector2(-11,0),Vector2(-1,-4),Vector2(8,-1),Vector2(3,3)],
				[Color("ffac21"),g.HOT,Color("df1f12")][i%3])

func rain(g):
	if full:
		# Rain picks up the moving light of the rooftop signs.
		g.aura(Vector2(-pan,217),856,231,Color(1,0.28,0.04,0.12+sin(time*3.5)*0.06))
		for side in [-1,1]:
			var pulse = pow(maxf(0,sin(time*3.5+side)),6)
			g.aura(Vector2(462*side-pan,800),214,227,Color(0.97,0.18,0.67,0.25*pulse))
	for i in (117 if full else 49):
		var fall = time*(740+i%5*84)
		var x = fposmod(i*391-pan*1.6-fall*0.23,2000)-1000
		var y = fposmod(i*573+fall,1030)-40
		g.quad(Color(0.61,0.9,1,0.24+i%4*0.055),x,y,1.6,17+i%4*6,4+i%4*1.38)
	for i in (17 if full else 7):
		var t = fposmod(time*1.7+i*0.39,1.0)
		var p = Vector2(fposmod(i*329-pan*2.4,2000)-1000,701+i*167%250)
		g.draw_set_transform(p,0,Vector2(1,0.23))
		g.draw_arc(Vector2.ZERO,3+t*23,0,TAU,15,Color(0.65,0.85,1,0.73*(1-t)),2.8)
		if t<0.25:
			g.draw_line(Vector2.ZERO,Vector2(-7,-32),Color(0.81,0.96,1,0.67),1.6)

func snow(g):
	g.aura(Vector2(137*sin(time*0.33)-pan,266),1150,304,Color(0.15,1,0.83,0.15+sin(time)*0.07))
	for i in (79 if full else 32):
		var t = time+i*0.76
		var p = Vector2(fposmod(i*239-pan*(0.8+i%5*0.31)+time*46+sin(t*1.7)*36,2050)-1025,
				fposmod(i*647+time*(48+i%6*12)+cos(t)*17,1050)-55)
		g.draw_circle(p,1.1+i%5*0.45,Color(0.95,0.99,1,0.54+i%3*0.18))
		if i%11==0:
			g.aura(p,24,24,Color(0.73,0.97,1,0.64))

func embers(g):
	var pulse = 0.36+0.07*sin(time*4)+0.03*sin(time*9)
	g.aura(Vector2(-pan,207),840,557,Color(1,0.31,0.01,pulse))
	for i in (54 if full else 21):
		var t = time+i*32
		var heat = fposmod(t*(0.13+i%6*0.045),1)
		var p = Vector2(fposmod(791*i-1.6*pan,1950)-975+cos(t*2)*28,709-heat*710)
		var c = Color(1,0.52+i%3*0.19,0.16,sin(heat*PI))
		g.draw_line(p,p+Vector2(sin(t)*4,4+i%5*1.9),c,1+i%3)
		if i%3==0:
			g.aura(p,32,35,Color(1,0.24,0,c.a*0.77))

func dive(g):
	# The school follows a slow rolling wave, below the whale shark.
	for i in (16 if full else 9):
		var x = fposmod(time*64+971+i*247%342-pan,2440)-1220
		var y = 462+sin(x*0.011+time)*18+i*59%83
		var p = Vector2(x,y)
		var v = Vector2(11+i%3*3,2*cos(time+i))
		var w = v.orthogonal()*0.31
		var c = Color(0.02,0.18,0.32,0.69)
		g.primitive([p-v,p+w,p+v,p-w],c)
		g.primitive([p-v*0.67,p-v*1.32+w,p-v*1.32-w],c)
	for i in (39 if full else 14):
		var y = fposmod(i*357-time*(46+i%4*16),790)-63
		var x = fposmod(i*487-pan*1.4,1940)-970+18*cos(time*2+i)
		var p = Vector2(x,y)
		var radius = 2.2+0.86*(i%7)
		g.draw_arc(p,radius,0,TAU,13,Color(0.55,0.94,1,0.45),1.25)
		g.draw_arc(p,radius*0.72,-2.7,-1.24,6,Color(0.91,1,1,0.87),1.7)

func dust(g):
	for i in (14 if full else 6):
		var x = fposmod(time*(88+i%4*34)+i*551-pan*1.55,2540)-1270
		var y = 542+i*115%187+16*sin(time*2+i)
		g.aura(Vector2(x,y),525,35+i%5*21,Color(1,0.82,0.55,0.28))
	for i in (41 if full else 14):
		var x = fposmod(i*523+time*(277+i%5*40)-pan*2.2,2000)-1000
		g.quad(Color(1,0.9,0.6,0.63),x,600+122*sin(i)+sin(time*5+i)*9,8+i%8,2,1)

func flight(g):
	# Three distant aircraft bank across the cloud bank at different depths.
	for i in 3:
		var x = fposmod(time*198+984-pan*0.48,2880)-1210-i*119
		var p = Vector2(x,377+sin(x*0.004)*81+[0,39,-25][i])
		var d = Vector2(1,0.324*cos(x*0.004))
		var w = d.orthogonal()
		for j in 7:
			var a = p-d*j*35
			g.draw_line(a,a-d*35,Color(1,1,1,0.54-j*0.07),1.6+j*0.84)
		g.primitive([p-d*19,p-w*5,p+d*22,p+w*4],Color("353958"))
		g.primitive([p+d*5,p-d*8-w*14,p-d*7,p-d*9+w*12],Color("bf3432"))
		g.primitive([p-d*16,p-d*23-w*9,p-d*11],Color("c33838"))
	if full:
		for i in 8:
			g.aura(Vector2(fposmod(i*353-time*78-pan,2600)-1300,506+19*i),670,59,Color(1,1,1,0.31))

func night(g):
	for i in (10 if full else 6):
		var x = fposmod(time*89+925+i*817%335-pan*0.75,2390)-1195
		var p = Vector2(x,276+i*81%125+sin(time*3+i)*33)
		var scale = 0.56+0.15*(i%5)
		var beat = sin(time*12+i*14)
		for side in [-1,1]:
			var v = Vector2(side*scale,0)
			var wing = p+v*12+Vector2(0,-7+beat*6)
			var tip = p+v*27+Vector2(0,beat*16)
			g.primitive([p,wing,tip,p+v*11+Vector2(0,3)],Color("1d173a"))
	if full:
		for i in 9:
			var x = fposmod(i*557+time*(17+i*2)-pan*1.3,2740)-1370
			g.aura(Vector2(x,513+i*19),873,92,Color(0.66,0.62,0.97,0.25))

func fireflies(g):
	# A slow pulse from the old machine shines through the leaves.
	var eye = Vector2(-pan-maxf(1980,g.wide*2+360)*0.047,232)
	var pulse = pow(0.5+0.5*sin(time*1.7),3)
	g.aura(eye,216,188,Color(0.15,1,0.63,0.55*pulse))
	g.aura(eye,268,9,Color(0.59,1,0.91,0.78*pulse))
	for i in (34 if full else 14):
		var t = time+i*14
		var x = fposmod(i*283-pan*(1+i%3*0.4),2030)-1015+cos(t*0.88)*63
		var p = Vector2(x,168+(i*433)%560+sin(t*1.35)*39)
		var a = 0.56+0.44*sin(t*2.3)
		g.aura(p,48,52,Color(0.69,1,0.07,a*0.68))
		g.draw_circle(p,2.5+sin(t),Color(1,1,0.77,a))

func carnival(g):
	var colors = [Color("ff4561"),Color("ffe441"),Color("12e198"),Color("14cbff")]
	for i in (49 if full else 19):
		var t = time+i*39
		var x = fposmod(i*397+time*(102+i%5*17)-pan*1.6,2000)-1000+sin(t*3)*25
		var y = fposmod(i*233+time*(69+i%7*11)+cos(t*4)*25,1060)-55
		g.draw_set_transform(Vector2(x,y),t*3,Vector2(cos(t*5),1))
		g.quad(colors[i%4],-4,-7,8,14,1)

func ground_burst(g,pos,t):
	# Jump, dash and landing events come from the simulation. Use their age
	# so the spray also stops during a hit freeze.
	var dust = Color("ffe7c2")
	match index:
		NEON: dust = Color("8ed4ff")
		FROST: dust = Color("ecfcff")
		FORGE: dust = Color("ff8436")
		BLOSSOM: dust = Color("ffbbd9")
		ABYSS: dust = Color("65e8ff")
		SANDS: dust = Color("ffb94d")
		KEEP: dust = Color("bbb6fb")
		GROVE: dust = Color("c5ed8b")
		FLEET,CARNIVAL: dust = Color.WHITE
	var fade = 1.0-t
	for k in 9:
		var pt = pos+Vector2((k-4)*(22+t*37),-sin(t*PI)*16*(k%3))
		g.aura(pt,86,29,Color(dust,0.47*fade))
	if index==NEON:
		g.draw_set_transform(pos,0,Vector2(1,0.14))
		g.draw_arc(Vector2.ZERO,58+t*156,0,TAU,36,Color(dust,fade*0.64),4.0)
		g.draw_set_transform_matrix(Transform2D.IDENTITY)
	if index in [QUAY,FLEET,KEEP,ABYSS]:
		return
	for i in (15 if full else 7):
		var x = (1 if i%2 else -1)*(23+(i*97%159)*t)
		var pos2 = pos+Vector2(x,-(30+i*37%63)*t*fade*4)
		var c = Color(dust,fade)
		if index==NEON or index==FORGE:
			g.draw_line(pos2,pos2+Vector2(x*0.04,14*t-7),c,2.3,true)
		elif index in [GROVE,BLOSSOM,CARNIVAL]:
			var leaf = Vector2.from_angle(7*t+i*3)*8
			var n = leaf.orthogonal()*0.44
			g.primitive([pos2-leaf,pos2+n,pos2+leaf,pos2-n],c)
		else:
			g.draw_circle(pos2,1.5+(i%3),c)

# A landing sends a pulse through scenery behind the silhouettes.
func react(g,d):
	var t = (d.ticks-d.event_tick)/54.0
	if d.fury:
		g.aura(Vector2(0,245),1980,1360,Color(0.82,0.09,0.2,0.34))
		if d.decree<48 and not d.final_scene:
			var x = d.mark-d.camera
			var y = 230+501*pow(1-d.decree/48.0,3)
			g.quad(Color(1,0.2,0.1,0.25),x-117,0,234,g.FLOOR_Y)
			g.quad(g.GOLD,x-117,g.FLOOR_Y-9,234,8)
			var p = Vector2(x,y)
			g.aura(p,356,300,g.HOT)
			for j in [-1,0,1]:
				var peak = p+Vector2(j*69,-10)
				g.primitive([peak+Vector2(-36,-72),peak+Vector2(36,-72),peak+Vector2(0,68)],g.GOLD)
	if t>=1 or t<0: return
	var x = d.event_x-d.camera
	var color = Color(["ffd387","25f9ff","c9efff","ff783e","ffbcd6","61e5ff","ffd078","ffffff","b49aff","c2ff5a","ffdb3d"][index],1-t)
	match index:
		QUAY,NEON,ABYSS:
			for k in 3:
				g.draw_set_transform(Vector2(x,580+k*42),0,Vector2(1,0.12))
				g.draw_arc(Vector2.ZERO,45+680*t+56*k,0,TAU,54,color,6)
			g.draw_set_transform_matrix(Transform2D.IDENTITY)
		FROST,KEEP,FLEET:
			for side in [-1,1]:
				var pos = Vector2(x+side*130,545)
				for j in 8:
					var to = pos+Vector2(side*(34+99*t),-39-32*sin(j*9.2))
					g.draw_line(pos,to,color,4*(1-t),true)
					pos = to
		_:
			for k in (25 if full else 12):
				var dir = Vector2.from_angle(-PI*(k+1)/(26 if full else 13))
				var pos = Vector2(x,541)+dir*t*(363+k*137%259)+Vector2.DOWN*295*t*t
				g.aura(pos,39,43,color)
				g.draw_line(pos,pos+dir*(26 if index==FORGE else 8),color,5)
