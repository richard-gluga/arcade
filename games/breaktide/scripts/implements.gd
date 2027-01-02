extends RefCounted
## Local, facing-right weapon drawings. Grip and blade use the same frame as
## the hands and hitboxes. Keep both edge colours in the Light renderer.
const R = preload("roster.gd")
const INK = Color("150e32")
const GOLD = Color("ffbb3c")
const WHITE = Color("fffad4")
var g
var painter
var time = 0.0

func _init(canvas):
	g = canvas

func line(a,b,r,c):
	g.draw_line(a,b,INK,r+7,true)
	g.draw_line(a,b,c,r,true)
	g.draw_line(a,b,WHITE,r*0.23,true)

func blade(base,tip,width,c):
	var v = tip-base
	var edge = v.orthogonal().normalized()*width
	var h = base+v*0.27
	g.primitive([base,h-edge,tip,h+edge],INK)
	g.primitive([base+v*0.06,h-edge*0.75,tip-v*0.09,h+edge*0.75],c)
	g.primitive([h,h-edge*0.72,tip-v*0.1],WHITE)

func draw(f,p,tr):
	var c = R.DATA[f.id].power
	var hand = p.near_hand
	var d = Vector2.from_angle(p.shaft)
	var v = d.orthogonal()
	var t = hand+d*p.length
	var k = p.tech
	var reach = p.extension
	var strike = k!="" and reach>0.21
	g.draw_set_transform_matrix(tr)
	match f.id:
		R.REGENT:
			var collar = t-d*85
			line(hand-d*120,collar,11,GOLD)
			line(hand-d*97,hand-d*20,10,Color("395282"))
			blade(hand-d*106,hand-d*152,12,c)
			for i in [-1,1]:
				var base = collar+v*36*i+d*21
				line(collar,base,9,GOLD)
				blade(base-d*12,t+v*36*i-d*14,13,c)
			blade(collar-d*16,t,19,c)
			g.draw_circle(collar,13,INK)
			g.draw_circle(collar,8,c)
			g.draw_circle(collar,4,WHITE)
		R.SUMI:
			if k not in ["quill","brush","script","glyph"]:
				t = hand+d*113
			line(hand-d*64,t-d*48,10,Color("e73a52"))
			line(t-d*77,t-d*52,21,GOLD)
			blade(t-d*61,t+d*10,24,INK)
			g.primitive([t-d*28+v*12,t+d*14,t-d*21-v*13],c)
			if strike:
				g.strokes.sweep(t-Vector2(102,0),Vector2(113,155),0,1.9,49,INK,reach)
				g.strokes.streak(t,Vector2(88,-19),9,c)
				for j in 5:
					var drop = Vector2.from_angle(j*1.85)*reach*(32+j*10)
					g.draw_circle(t+drop,10-j,INK)
		R.BRIAR:
			if k in ["thorn","vine","lash","snag"]:
				var last = hand
				for j in range(1,9):
					var u = j/8.0
					var pos = hand.lerp(t,u)+v*(26+27*(1-reach))*sin(TAU*u)*cos(p.elapsed*0.16)
					line(last,pos,9,c)
					if j%2:
						blade(pos,pos+v.rotated(-0.64)*38*(1 if j%4==1 else -1),10,c)
					last = pos
				blade(t-d*17,t+d*24,19,Color("ff366c"))
		R.BRASS:
			if k in ["cable","drag","anchor","piston","winch"]:
				if k=="winch":
					d = Vector2.RIGHT
					v = Vector2.UP
					t = hand.lerp(Vector2(f.action.reach,-f.action.height),reach)
				for j in range(1,9):
					var at = hand.lerp(t,j/8.0)
					g.draw_circle(at,13,INK)
					g.draw_arc(at,9,0,TAU,10,GOLD if j%2 else WHITE,5)
				line(t-d*50,t,15,GOLD)
				for side in [-1,1]:
					var barb = t+v*43*side-d*11
					line(t,barb,12,GOLD)
					blade(barb+d*13,barb-d*38-v*side*13,17,c)
				blade(t-d*34,t+d*19,23,c)
		R.VEX,R.TAIGA:
			for j in [-1,0,1]:
				var axis = Vector2.from_angle(-0.41+0.38*reach+0.25*j)
				var base = hand+Vector2(0,j*13)
				blade(base,base+axis*((45 if f.id==R.VEX else 34)+16*reach-8*abs(j)),10,c)
				if strike and not p.high_leg:
					g.strokes.sweep(hand+Vector2(-59,j*30),Vector2(151,145),0.48,1.56,15,c,reach)
		R.NYX:
			for h in [hand,p.far_hand]:
				var axis = Vector2.from_angle(-1.02+reach if h==hand else 2.55)
				line(h-axis.orthogonal()*20,h+axis.orthogonal()*20,7,GOLD)
				blade(h,h+axis*67,12,c)
			if strike and not p.high_leg:
				g.strokes.streak(hand+Vector2(93,-14),Vector2(245,-40),11,c)
		R.LUMA:
			var moon = hand+Vector2(28,-36)
			if k in ["moon","orbit","halo"]:
				moon = moon.lerp(Vector2(f.action.reach-29,-f.action.height),reach)
			var size = 33+reach*31
			g.strokes.sweep(moon,Vector2.ONE*size,-1.81,-4.72,37,GOLD,1)
			g.strokes.sweep(moon,Vector2.ONE*(size-6),-1.92,-4.02,24,c,1)
			if strike:
				g.draw_arc(moon,size+13,time*9,time*9+4,32,WHITE,4,true)
				g.strokes.streak(moon,Vector2(93,0),7,WHITE)
		R.HEX:
			if k in ["crash","pixel","slice"]:
				var pos = hand.lerp(Vector2(f.action.reach-21,hand.y),reach)
				pixels(pos,c,1.0)
		R.VOLT:
			if strike:
				for i in [-1,1]:
					var last = hand
					var tip = Vector2(f.action.reach,-f.action.height)
					for j in range(1,9):
						var at = hand.lerp(tip,j/8.0*reach)
						at.y += (i*24+21*sin(j*3.94+p.elapsed))*sin(j*PI/8)
						g.draw_line(last,at,c,14,true)
						g.draw_line(last,at,WHITE,5,true)
						last = at
		R.FLINT:
			if f.ember:
				for h in [hand,p.far_hand]:
					for i in 4:
						var y = 39+16*sin(time*23+i*5)
						g.strokes.streak(h+Vector2(i*9-10,-y),Vector2(7,-y-10),13,c if i%2 else GOLD)
		R.ROOK:
			if strike and k=="quake":
				var end = f.action.reach*reach
				for i in 6:
					var x = lerpf(94,end,i*0.2)
					g.strokes.streak(Vector2(x,-29-56*absf(sin(i+p.elapsed*0.3))),Vector2(18,-85),16,GOLD)
		R.ZEPH:
			if strike:
				var wing = p.front if p.high_leg else hand
				for i in 5:
					blade(wing,wing+Vector2.from_angle(3.5+i*0.19)*(123-14*i),12,c)
		R.CORAL:
			if strike:
				for h in [hand,p.far_hand]:
					bubble(h,37+reach*15,c)
	if strike and k in ["vault","cartwheel","whirl","scissor","rudder","dropkick","dive","parasol","sky"]:
		var swing = p.front if p.high_leg else hand
		g.strokes.sweep(p.hip,Vector2.ONE*swing.distance_to(p.hip),(swing-p.hip).angle(),-1.96,32,c,reach)
	if f.curse:
		for i in 3:
			var mark = p.body.head+Vector2(i*16-9,-110)
			blade(mark+Vector2(-11,22),mark+Vector2(12,-20),9,R.DATA[R.VEX].power)
	g.draw_set_transform_matrix(Transform2D.IDENTITY)

func bubble(at,r,c):
	g.draw_circle(at,r,Color(c,0.24))
	g.draw_arc(at,r,0,TAU,28,c,5,true)
	g.draw_arc(at,r*0.84,3.55,5.4,12,WHITE,5,true)

func pixels(pos,c,a):
	for j in 6:
		var x = pos.x-38+sin(j*6.13+time*33)*17
		g.quad(Color(INK,a),x-7,pos.y-53+j*16,74,23)
		g.quad(Color(c,a),x,pos.y-48+j*16,66,14)
		g.quad(Color(WHITE,a),x+43,pos.y-48+j*16,20,11)

func zones(fields,view):
	for z in fields:
		var c = R.DATA[z.id].power
		var at = view*Vector2(z.x,0)
		var live = z.age>=0
		var w = float(z.width)
		var charge = 1.0+float(mini(0,z.age))/maxi(1,z.wait)
		var a = minf(1,(z.total-z.age)*0.16) if z.spent_all else 1.0
		var h = z.height*a*(1.0 if live else 0.11+0.24*charge)
		g.aura(at-Vector2(0,h*0.25),w*4,h+75,Color(c,0.46*a))
		g.draw_set_transform(at,0,Vector2(z.dir,0.19))
		g.draw_circle(Vector2.ZERO,w,Color(INK,0.72*a))
		g.draw_arc(Vector2.ZERO,w,0,TAU,38,Color(c,a),11,true)
		if not live:
			g.draw_arc(Vector2.ZERO,w*0.81,-PI/2,-PI/2+TAU*charge,36,WHITE,17,true)
		g.draw_set_transform(at,0,Vector2(z.dir,1))
		match z.id:
			R.LUMA:
				if live:
					for j in range(-3,4):
						var x = j*w*0.29
						g.quad(Color(c,0.76*a),x-w*0.17,-h,w*0.32,h)
						g.quad(Color(WHITE,0.82*a),x,-h,9,h)
					for j in 4:
						var y = -fposmod(z.age*56+j*131,h)
						g.strokes.sweep(Vector2(0,y),Vector2(w*1.29,31),j+z.age*0.51,5.4,13,GOLD,a)
				else:
					var center = Vector2(0,-516+98*charge)
					g.strokes.sweep(center,Vector2.ONE*w,-0.1,-5.26,53,GOLD,1)
					for side in [-1,1]:
						g.draw_line(Vector2(w*side,0),center+Vector2(w*side,0),Color(c,0.91),4,true)
						blade(center+Vector2(w*side,0),center+Vector2(w*side,77),14,c)
			R.HEX:
				double(z,at,c,a)
				# A boot at ankle level or a descending fist telegraphs which
				# guard the recording will beat.
				var y = -h*0.72 if z.low else -229-122*(1-charge)
				for j in 7:
					var x = -w-j%3*21
					g.quad(Color(c,a*(0.17 if live else 0.44)),x,y-68+j*21,w*1.9,14)
				var target = Vector2((0.68 if live else -0.61)*w,y)
				pixels(target,c,a)
				if z.low:
					g.quad(Color(WHITE,a),target.x-36,y+23,105,16)
				else:
					for j in [-1,1]:
						g.draw_line(target+Vector2(38*j,67),target+Vector2(0,99),Color(GOLD,a),9,true)
			R.CRAG:
				for j in 5:
					var x = (j-2)*w*0.42
					var peak = Vector2(x+w*0.22,-h*(0.72+0.26*cos(j*7+z.age*1.32)))
					var base = Vector2(x,3)
					g.primitive([base-Vector2(45,0),peak,base+Vector2(29,0)],INK)
					g.primitive([base-Vector2(38,0),peak+Vector2(0,9),base],c)
					g.primitive([base,peak+Vector2(0,9),base+Vector2(18,0)],GOLD)
			R.RILL:
				var center = Vector2(0,-h*0.61)
				g.strokes.sweep(center,Vector2(w,h*0.74),2.19,5.28,51,c,a)
				g.strokes.sweep(center,Vector2(w*0.86,h*0.63),0.12,3.1,21,WHITE,a)
				for j in 8:
					var u = fposmod(j*0.15+z.age*0.08,1)
					g.draw_circle(Vector2(w*(1-2.6*u),-h*1.54*sin(u*PI)),12-u*10,Color(WHITE,a))
			R.CORAL:
				for j in 7:
					var u = fposmod(j*0.173+z.age*0.029,1)
					bubble(Vector2(sin(j*4.5+u*2.5)*w*0.71,-h*u),7+22*sin(u*PI),c)
				g.strokes.sweep(Vector2(0,-16),Vector2(w,35),z.age*0.21,5.6,14,WHITE,a)
			R.BRIAR:
				for j in range(-3,4):
					var x = w*j/3
					var stem = Vector2(x,0)
					var spike = Vector2(x*0.65+12*sin(j+z.age*0.17),-h*(0.87+0.19*cos(j*3)))
					blade(stem,spike,w*0.29,c)
					blade(stem.lerp(spike,0.46),spike+Vector2(18,7),9,Color("ff268a"))
		g.draw_set_transform_matrix(Transform2D.IDENTITY)

# Re-use Hex's actual atlas and limb solver, but give the recording its own
# clock so that moving or getting hit does not drag an old recording along.
func double(z,at,c,a):
	var f = g.Duel.Fighter.new(R.HEX,z.dir)
	f.pose = "attack"
	f.low = z.low
	f.age = 18+z.age
	f.power = smoothstep(9,18,f.age)
	f.action = {"move":"lk" if z.low else "mp","tech":"shin" if z.low else "slice",
		"start":18,"active":z.total,"end":40,"signature":false,"count":1,
		"height":75 if z.low else 270,"reach":183}
	var tr = Transform2D(0.0,at-Vector2(171*z.dir,0))
	tr.x.x = z.dir
	painter.paint(g,f,g.HEADS[R.HEX],tr,time,Color(c.lerp(WHITE,0.38),0.62*a))
	g.draw_set_transform(at,0,Vector2(z.dir,1))

# Keep the warning readable when a defender is standing on the marker.
func foreground(fields,view):
	for z in fields:
		var c = R.DATA[z.id].power
		var a = minf(1,(z.total-z.age)*0.16)
		var at = view*Vector2(z.x,0)
		g.draw_set_transform(at,0,Vector2(z.dir,1))
		if z.age<0:
			var t = 1.0+float(z.age)/z.wait
			var height = 30 if z.low else (435 if z.high else 102)
			for side in [-1,1]:
				var x = side*(z.width+44*(1-t))
				blade(Vector2(x,height*-1),Vector2(x-side*32,-height),13,GOLD)
		elif z.id==R.BRIAR:
			for j in 5:
				var p = Vector2((j-2)*z.width*0.45,0)
				blade(p,p+Vector2(17,-z.height*a*(0.7+0.2*cos(j*4))),13,c)
		elif z.id==R.HEX:
			pixels(Vector2(-43,-61 if z.low else -270),c,0.79*a)
		elif z.id==R.RILL:
			g.strokes.sweep(Vector2(0,-z.height*a*0.48),Vector2(z.width*1.18,z.height*a*0.66),-1.85,-3.93,23,WHITE,a)
		g.draw_set_transform_matrix(Transform2D.IDENTITY)
