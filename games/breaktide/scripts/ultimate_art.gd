extends RefCounted
## An Ultimate is staged in a facing-relative 1280 x 960 safe area. The
## fighters keep their real pose tracks. Only drawing leaves world space.
const R = preload("roster.gd")
const U = preload("ultimate.gd")
const WHITE = Color("fffde9")
const GOLD = Color("ffcc39")
const INK = Color("110c2a")
var g
var view: Transform2D
var set_view: Transform2D
var t: float
var load_up: float
var hit: float
var out: float
var ink: Color
var hero: Vector2
var foe: Vector2
var pivot: Vector2
var tilt: float
var spin: float

func _init(canvas):
	g = canvas

func tell(f,tr):
	var c = R.DATA[f.id].power
	var force = clampf(float(f.age)/f.action.start,0,1)
	var at = tr*Vector2(0,-192)
	g.aura(at,650,614,Color(c,0.46+0.4*force))
	for i in 3:
		g.strokes.sweep(at,Vector2(254,215)*(1.34-force*0.52),i*TAU/3+force*4,1.84,20,c,0.94)
	var guard = U.BOOK[f.id][7]
	g.label("OVERHEAD" if guard=="high" else guard.to_upper(),at.x,at.y-237,31,GOLD,0,8)

func star(p,r,c):
	g.primitive([p+Vector2(0,-r),p+Vector2(r*0.17,0),p+Vector2(0,r),p-Vector2(r*0.17,0)],c)
	g.primitive([p-Vector2(r*0.69,0),p+Vector2(0,r*0.19),p+Vector2(r*0.69,0),p-Vector2(0,r*0.19)],c)

func ring(p,r,w,c):
	g.draw_arc(p,maxf(2,r),0,TAU,64,c,w,true)

func shard(a,b,w,c):
	g.strokes.streak(b,b-a,w,c)
	g.strokes.streak(b,(b-a)*0.8,w*0.28,WHITE)

func actor(d,painter,i,at,angle,face,scale_by,tint=Color.WHITE):
	var f = d.fighters[i]
	var pose = painter.tracks[i].back()
	var center = Vector2.UP*175*scale_by
	var tr = Transform2D(angle,at+center-center.rotated(angle)).scaled_local(Vector2(face,1)*scale_by)
	tr = view*tr
	painter.paint(g,f,g.HEADS[f.id],tr,g.implements_art.time,tint,i==1 and f.id==d.fighters[0].id,pose)
	if tint.a==1: g.implements_art.draw(f,pose,tr)
	g.draw_set_transform_matrix(view)

func draw(d,painter):
	var s = d.final_scene
	var f = d.fighters[s.side]
	var o = d.fighters[1-s.side]
	t = s.age
	ink = R.DATA[s.id].power
	load_up = smoothstep(4,50,t)
	hit = smoothstep(U.IMPACT-10,U.IMPACT,t)
	out = maxf(0,t-U.IMPACT)/(U.END-U.IMPACT)
	var focus = smoothstep(0,13,t)*(1-smoothstep(66,U.END,t))
	var shake = Vector2.from_angle(t*2.6)*d.shake if g.shake_on else Vector2.ZERO
	view = Transform2D(0,shake)
	view.x.x = s.dir
	g.draw_set_transform_matrix(view)
	hero = Vector2(-264,763)
	foe = Vector2(159,739)
	tilt = 0
	spin = 0
	positions(s.id)
	var home = Vector2((f.x-d.camera)*s.dir,g.FLOOR_Y+f.y)
	var away = Vector2((o.x-d.camera)*s.dir,g.FLOOR_Y+o.y)
	hero = home.lerp(hero,focus)
	foe = away.lerp(foe+Vector2(133,-81)*sin(out*PI),focus)
	tilt *= focus
	spin = lerp_angle(0,spin,focus)
	if s.pulse:
		foe += Vector2(5,-4)*s.pulse
		spin -= 0.035*s.pulse
	pivot = foe-Vector2(0,188)
	g.quad(Color(INK,0.87*focus),-g.wide-24,-24,2*g.wide+48,1008)
	g.aura(pivot,1450,1130,Color(ink,0.6*focus))
	# Zoom the set into existence, keeping its focal point on the captive.
	var set_scale = maxf(0.01,focus)
	set_view = view*Transform2D(0,pivot*(1-set_scale)).scaled_local(Vector2.ONE*set_scale)
	g.draw_set_transform_matrix(set_view)
	scenery(s.id,false)
	g.draw_set_transform_matrix(view)
	var zoom = 1+focus*0.21
	g.aura(Vector2(hero.x,789),560,72,Color(ink,focus))
	g.aura(hero-Vector2(0,192),588,510,Color(ink,0.69*focus))
	if s.id==R.NYX and t>13 and t<65:
		for side in [-1,1]:
			var clone = pivot+Vector2(side*(333-172*hit),-37+hit*186)
			actor(d,painter,s.side,clone,-side*0.63,-side,0.93,Color(ink,0.79))
	if s.id==R.HEX:
		for side in [-1,1]:
			actor(d,painter,1-s.side,foe+Vector2(side*52*focus,0),spin,-1,1.06,Color(Color.MAGENTA if side>0 else Color.CYAN,focus*0.83))
	if g.full and s.id in [R.MAKO,R.ZEPH,R.NYX] and hit>0 and hit<1:
		actor(d,painter,s.side,hero+Vector2(-91,-53),tilt,1,zoom,Color(ink,0.46))
	actor(d,painter,1-s.side,foe,spin,-1,1+focus*0.065)
	actor(d,painter,s.side,hero,tilt,1,zoom)
	g.draw_set_transform_matrix(set_view)
	scenery(s.id,true)
	if s.pulse:
		ring(pivot,160-21*s.pulse,5+s.pulse,GOLD)
		g.aura(pivot,390,320,Color(WHITE,s.pulse/6.0))
	if t>=U.IMPACT:
		var radius = 109+out*645
		ring(pivot,radius,12*(1-out),Color(WHITE,1-out))
		for i in (26 if g.full else 14):
			var v = Vector2.from_angle(i*2.404)
			var p = pivot+v*radius*(0.9+0.27*(i%4))
			shard(p-v*(127-107*out),p,(15+i%7)*(1-out),GOLD if i%2 else ink)
		g.aura(pivot,720,690,Color(WHITE,1-smoothstep(0,0.29,out)))
	g.draw_set_transform_matrix(Transform2D.IDENTITY)
	# Keep the HUD readable over bright scenery, including Sumi's paper.
	g.quad(Color(INK,focus*0.53),-g.wide,0,g.wide*2,138)
	g.quad(Color(INK,focus*0.57),-g.wide,866,g.wide*2,94)
	if g.screen!="guide":
		var slide = (1-smoothstep(0,10,t)+smoothstep(64,81,t))*1140
		var x = -slide*s.dir
		g.quad(ink,x-365,792,706,69,57)
		g.quad(INK,x-341,795,671,61,50)
		g.label(U.BOOK[s.id][0].to_upper(),x+12,841,43,WHITE)
		g.portrait_at(s.id,x-325*s.dir,800,169,137,s.dir)
		if t<U.IMPACT:
			var spec = U.FINISH[s.id]
			g.label(("SET" if s.branch else spec[1].to_upper())+"   /   "+spec[2],0,188,31,GOLD if s.branch else WHITE,0,9,g.BODY)

func positions(id):
	match id:
		R.FLINT:
			hero += Vector2(194,-143)*hit
			foe += Vector2(13,-67)*load_up+Vector2(65,-89)*hit
			spin = 0.39*load_up

		R.RILL:
			foe += Vector2(90*sin(t*0.18),-151)*load_up
			spin = TAU*load_up+0.73*hit
			hero += Vector2(102,18)*hit
		R.ROOK:
			foe.y += -142*load_up+162*hit
			spin = -1.44*load_up+0.72*hit
			hero += Vector2(102,44)*hit
		R.NYX:
			hero += Vector2(70,-155)*load_up+Vector2(295,159)*hit
			foe.x -= 66*load_up
			spin = -0.47*hit
		R.KITE:
			hero += Vector2(135,-108)*load_up
			tilt = -TAU*load_up
			foe += Vector2(118*cos(t*0.14),-166)*load_up
			spin = -1.69*load_up
		R.VEX:
			hero.x += 178*hit
			foe += Vector2(51,-66)*load_up
			spin = 0.53*hit
		R.MAKO:
			hero += Vector2(-93,-158)*load_up+Vector2(401,95)*hit
			foe.y -= 63*load_up
			tilt = 0.31*load_up
			spin = 0.69*hit
		R.BRASS:
			hero.x += 65*load_up
			foe += Vector2(35,-149)*load_up+Vector2(-65,199)*hit
			spin = 1.34*load_up
		R.PEONY:
			foe += Vector2(58,-124)*load_up
			hero += Vector2(77,-111)*hit
			spin = -0.76*load_up
		R.VOLT:
			hero += Vector2(233,-119)*hit
			foe += Vector2(8*sin(t*2.3),-94)*load_up
			spin = 0.18*sin(t*1.6)*load_up
		R.SUMI:
			foe += Vector2(41,-83)*load_up
			hero.x += 64*hit
		R.TAIGA:
			foe += Vector2(42,-142)*load_up
			spin = -PI*load_up-0.8*hit
			hero += Vector2(191,-95)*hit
		R.REGENT:
			foe += Vector2(25,-102)*load_up+Vector2(0,125)*hit
			hero += Vector2(32,-85)*load_up
			spin = 0.46*hit
		R.ZEPH:
			hero += Vector2(195,-240)*load_up+Vector2(167,213)*hit
			foe += Vector2(93,-74)*load_up+Vector2(0,126)*hit
			tilt = 0.82*load_up
			spin = -1.06*hit
		R.CORAL:
			foe += Vector2(sin(t*0.16)*66,-139+26*sin(t*0.21))*load_up
			spin = -1.04*load_up
			hero += Vector2(147,-65)*hit
		R.CRAG:
			hero += Vector2(99,-155*sin(PI*load_up))*load_up
			spin = 1.49*load_up
			foe.y -= 63*load_up
		R.LUMA:
			hero += Vector2(-104,-114)*load_up
			foe += Vector2(-62,-96)*load_up
			spin = TAU*load_up
		R.BRIAR:
			hero.x += 42*hit
			foe += Vector2(47,-92)*load_up
			spin = -0.63*load_up
		R.HEX:
			hero += Vector2(188*hit,-43*load_up)
			foe.y -= 69*load_up
			spin = 0.29*sin(t*0.19)*load_up

func scenery(id,front):
	match id:
		R.FLINT: sun(front)
		R.HEX: reset(front)
		R.BRIAR: flytrap(front)
		R.LUMA: moons(front)
		R.CRAG: caldera(front)
		R.CORAL: lagoon(front)
		R.ZEPH: pinions(front)
		R.REGENT: crown(front)
		R.TAIGA: glacier(front)
		R.SUMI: seal(front)
		R.VOLT: lightning(front)
		R.PEONY: festival(front)
		R.BRASS: anchor(front)
		R.MAKO: squadron(front)
		R.VEX: eclipse(front)
		R.KITE: cyclone(front)
		R.NYX: ambush(front)
		R.ROOK: press(front)
		R.RILL: vortex(front)

func sun(front):
	var core = pivot+Vector2(0,-52)
	var radius = 115+139*load_up+158*out
	if not front:
		g.aura(core,1160,1140,Color("ff4107"))
		for i in (36 if g.full else 22):
			var v = Vector2.from_angle(i*2.4+t*0.018)
			var p = core+v*radius
			var length = 45+48*(i%4)+118*hit
			shard(p+v.orthogonal()*55,p+v*length,41,ink)
		g.draw_circle(core,radius,Color("ff580c"))
		ring(core,radius,13,GOLD)
		ring(core,radius-21,7,WHITE)
		g.aura(core,radius*2.64,radius*2.64,GOLD)
		for i in 5:
			g.strokes.sweep(core,Vector2.ONE*(radius-32*i+39),i*1.26+t*0.085,1.24,40,GOLD,1)
	else:
		var p = hero+Vector2(183,-176)
		for i in 7:
			var a = p+Vector2(24*i-82,278+13*i)
			shard(a,a+Vector2(122,-180-38*i-260*hit),32,ink if i%2 else GOLD)
		g.strokes.sweep(p+Vector2(-82,-116),Vector2(207,245),1.35-2.97*hit,-2.4,101,GOLD,0.98)

func vortex(front):
	var sea = Color("116eff")
	for i in 8:
		if front!=(i%3==0): continue
		var r = 111+i*39
		var center = Vector2(95+58*sin(t*0.11+i*0.3),759-i*70+out*186)
		var head = 0.26*t+i*1.86
		g.strokes.sweep(center,Vector2(r,r*0.32),head,4.83,56,ink if front else sea,0.92)
		g.strokes.sweep(center,Vector2(r+6,r*0.32+21),head+0.36,3.3,16,WHITE,0.93)
		for j in 7:
			var foam = center+Vector2.from_angle(head+j*0.07)*Vector2(r+j*5,r*0.32)-Vector2(0,j*j*1.7)
			g.draw_circle(foam,13-j,WHITE)
	if not front:
		for i in 5:
			g.strokes.sweep(Vector2(236,522),Vector2.ONE*(241+i*27),t*0.12+i*0.51,2.82,69,ink,0.8)

func press(front):
	var axis = pivot.x
	var gap = 205-121*hit+146*out
	if front:
		for i in 9:
			var p = Vector2(axis+(i-4)*70,pivot.y+gap)
			shard(p,p+Vector2((i-4)*35,-48-105*hit),12,GOLD)
		return
	for side in [-1,1]:
		var y = pivot.y+side*gap
		for j in [-1,1]:
			var x = axis+j*171
			g.implements_art.line(Vector2(x,y),Vector2(x,y+side*600),71,Color("7f89ae"))
			for i in 6:
				g.quad(INK,x-51,y+side*(163+i*61)-9,102,22)
		var top = y-65+side*65
		g.quad(INK,axis-329,top,658,130)
		g.quad(Color("545270"),axis-322,top+8,644,114)
		g.quad(INK,axis-311,top+28,622,80)
		for i in 8:
			g.quad(GOLD,axis-302+i*72,top+32,38,72,51)
		for j in [-1,1]:
			var p = Vector2(axis+j*294,top+16)
			g.draw_circle(p,10,WHITE)
			g.draw_circle(p,5,INK)
		g.quad(WHITE,axis-316,y-4,632,8)
		g.aura(Vector2(axis,y),846,97,Color(ink,0.9))

func ambush(front):
	if not front:
		for i in 15:
			var v = Vector2.from_angle(t*0.064+TAU*i/15)
			var p = pivot+v*(327-181*hit+391*out)
			g.implements_art.blade(p+v*178,p,29,ink)
			ring(p+v*189,15,8,GOLD)
	elif t>32:
		for side in [-1,1]:
			var v = Vector2(401,305*side)
			var h = smoothstep(33,55,t+side*3)
			shard(pivot-v,pivot+v*(2*h-1),44,ink)
			shard(pivot-v*1.18,pivot+v*(2*h-1)*1.24,12,WHITE)

func cyclone(front):
	for i in 5:
		var a = t*0.17+i*TAU/5
		if front!=(sin(a)>0): continue
		var center = Vector2(67,450+142*sin(a))
		var r = Vector2(354+53*i,192)
		g.strokes.sweep(center,r,a,2.56,26,ink,0.91)
		var p = center+Vector2.from_angle(a)*r
		var v = Vector2.from_angle(a+PI/2)
		for j in 5:
			var knot = p-v*(93+j*26)+v.orthogonal()*sin(t*0.33+j)*16
			star(knot,17,WHITE)
		var w = v.orthogonal()*44
		g.primitive([p-v*89,p-w,p+v*56,p+w],WHITE)
		g.primitive([p-v*82,p-w*0.86,p+v*50,p+w*0.86],ink if i%2 else GOLD)
		g.draw_line(p-w,p+w,INK,4)
		g.draw_line(p-v*89,p+v*56,INK,4)
	if not front:
		for i in 7:
			g.strokes.sweep(Vector2(91,755-i*94),Vector2(145+i*46,87),t*0.28+i*0.7,4.4,57,ink,0.65)

func eclipse(front):
	var center = pivot-Vector2(0,139)
	var red = Color("ff1b47")
	if not front:
		for i in 9:
			var a = -PI/2+(i-4)*0.54+0.17*sin(t*0.14+i)
			var v = Vector2.from_angle(a)
			var p = center+v*(315+84*hit)
			g.strokes.sweep(p+v.orthogonal()*171,Vector2.ONE*196,a+1.5+t*0.018,4.1,125,red,0.96)
		g.draw_circle(center,274,INK)
		ring(center,274,12,red)
		for j in [-1,1]:
			var w = Vector2(234*j,-74)
			var tip = center+Vector2(j*307,-273)
			g.primitive([center,center+w*1.15,tip],INK)
			shard(center+w*0.73,tip,33,red)
			var eye = center+Vector2(j*95,-64)
			g.aura(eye,310,142,red)
			shard(eye,eye+Vector2(127*j,-52),36,red)
			g.draw_circle(eye+Vector2(j*51,-22),11,WHITE)
	else:
		for side in [-1,1]:
			for j in 5:
				var tooth = pivot+Vector2((j-2)*67,side*(182-132*hit+158*out-13*abs(j-2)))
				g.implements_art.blade(tooth,tooth+Vector2((2-j)*15,-side*(54+abs(j-2)*42)),32,Color("ff8b96"))

func squadron(front):
	for i in 5:
		if front!=(i==4): continue
		var p = Vector2(fposmod(t*31-i*523,1930)-955,193+i*113)
		var v = Vector2.from_angle(0.19)
		var w = v.orthogonal()
		var size = 1.4 if front else 0.98
		v *= size
		w *= size
		for side in [-1,1]:
			var tail = p+w*side*21
			shard(tail-v*810,tail,14,ink)
			g.primitive([p+v*87,p-v*41+w*side*113,p-v*14,p+v*19],WHITE)
			g.primitive([p+v*62,p-v*36+w*side*106,p-v*18+w*side*54],ink)
		g.implements_art.blade(p-v*39,p+v*181,31,Color("a5c4ef"))
		g.implements_art.blade(p+v*24,p+v*117,16,ink)
	if not front:
		for i in 15:
			var p = hero+Vector2(i*11,-235+i*15)
			shard(p-Vector2(780,178),p,11,ink if i%2 else WHITE)

func links(a,b):
	var v = b-a
	for i in 18:
		var p = a+v*i/17.0
		var d = v.normalized()*17
		var w = d.orthogonal()*(0.84 if i%2 else 0.34)
		var loop = PackedVector2Array([p-d-w,p+d-w,p+d+w,p-d+w,p-d-w])
		g.draw_polyline(loop,INK,17,true)
		g.draw_polyline(loop,GOLD,9,true)
		g.draw_polyline(loop,WHITE,2,true)

func anchor(front):
	if front:
		links(pivot-Vector2(302,160),pivot+Vector2(302,160))
		links(pivot-Vector2(302,-160),pivot+Vector2(302,-160))
		return
	var top = pivot+Vector2(0,-309+106*hit)
	var base = top+Vector2(0,499)
	g.quad(Color("052258b8"),-1150,-100,2300,1200)
	for i in 27:
		var p = Vector2((i*417)%1429-702,996-fposmod(i*257+t*7,1031))
		ring(p,5+i%8*3,3,Color("83ecff"))
	links(top-Vector2(37,657),top)
	ring(top,60,44,INK)
	ring(top,60,23,GOLD)
	g.implements_art.line(top+Vector2(0,57),base,54,GOLD)
	g.implements_art.line(top+Vector2(-186,106),top+Vector2(186,106),34,GOLD)
	g.draw_arc(base-Vector2(0,296),296,0.32,PI-0.32,36,INK,71,true)
	g.draw_arc(base-Vector2(0,296),296,0.32,PI-0.32,36,GOLD,47,true)
	for j in [-1,1]:
		g.implements_art.blade(base+Vector2(241*j,-96),base+Vector2(292*j,-324),81,GOLD)

func festival(front):
	for i in (49 if g.full else 28):
		if front!=(i%4==0): continue
		var v = Vector2.from_angle(t*0.058+i*2.4)
		var p = pivot+v*(146+fposmod(t*6+i*81,562))
		var w = v.orthogonal()*13
		g.primitive([p-v*30,p-w,p+v*14,p+w],WHITE if i%2 else ink)
		g.primitive([p-v*30,p,p+v*14,p+w],Color("ff73a2"))
	if front: return
	for side in [-1,1]:
		var h = pivot+Vector2(side*96,227)
		var open = 0.34+1.72*load_up-0.88*hit
		for i in 16:
			var v = Vector2.UP.rotated(side*(i*open/16-0.16))
			var w = v.rotated(side*open/16)
			g.primitive([h,h+v*489,h+w*489],ink if i%2 else Color("b51f67"))
			g.primitive([h+v*414,h+v*470,h+w*470,h+w*414],Color("ffccd9"))
			g.draw_line(h,h+v*489,GOLD,4,true)
			star(h+v*349,18,WHITE)
		g.draw_circle(h,29,GOLD)
	for i in 11:
		var p = Vector2.from_angle(t*0.044+i*TAU/11)
		shard(pivot,pivot+p*(213+154*hit),65,ink)

func bolt(a,b,seed,width):
	var points = PackedVector2Array()
	var across = (a-b).normalized().orthogonal()
	for i in 15:
		var p = a.lerp(b,i/14.0)
		if i>0 and i<14:
			p += across*width*1.8*sin(i*19.91+seed+floor(t/3)*1.6)
		points.append(p)
		if g.full and i%4==2:
			shard(p,p+across*94+(a-b)*0.13,9,ink)
	g.draw_polyline(points,ink,width,true)
	g.draw_polyline(points,WHITE,width*0.31,true)

func lightning(front):
	if not front:
		for i in range(-9,10):
			var x = i*102
			var y = i*71+477
			g.draw_line(Vector2(x,0),Vector2(x,960),Color(ink,0.24),3)
			g.draw_line(Vector2(-980,y),Vector2(980,y),Color(ink,0.24),3)
		for i in 7:
			var p = pivot+Vector2.from_angle(i*TAU/7+t*0.041)*534
			ring(p,32,8,ink)
			bolt(p,pivot,i,16)
	else:
		var fist = hero+Vector2(131+107*hit,-255)
		g.aura(fist,298,298,ink)
		bolt(fist,pivot,t*0.2,12+16*hit)
		if hit>0.1:
			bolt(pivot-Vector2(169,652),pivot,11,61*hit)
			g.aura(pivot,186,1380,Color(WHITE,hit))

func seal(front):
	var dye = Color("211426")
	if not front:
		g.quad(Color("ffedcb"),-1120,-80,2240,1120)
		for i in 29:
			var x = i*76-1074
			var y = 415+179*sin(i*19.8)
			g.primitive([Vector2(x-224,868),Vector2(x,y),Vector2(x+263,868)],Color(dye,0.21))
		for i in 3:
			g.strokes.sweep(pivot,Vector2.ONE*(277-i*16),-1.3+load_up*TAU,0.08+6.03*load_up,27+46*i,dye,0.99)
		for i in 60:
			var p = pivot+Vector2.from_angle(i*2.4)*(216+(i*79)%197+out*184)
			g.draw_circle(p,2+i%11,dye)
		return
	var stamp = pivot+Vector2(179-93*hit,132-62*hit)
	var red = Color("d51032")
	var size = 0.71+0.94*hit-0.57*out
	g.draw_set_transform_matrix(set_view*Transform2D(-0.18,stamp).scaled_local(Vector2.ONE*size))
	g.draw_rect(Rect2(-89,-89,178,178),Color(red,0.86))
	g.draw_rect(Rect2(-81,-81,162,162),WHITE,false,5)
	for j in [-1,1]:
		g.draw_polyline(PackedVector2Array([Vector2(27*j,20),Vector2(27*j,56),Vector2(55*j,56),Vector2(55*j,-57),Vector2(25*j,-57),Vector2(25*j,-22)]),WHITE,11)
	g.draw_line(Vector2(0,-67),Vector2(0,67),WHITE,9)
	g.draw_set_transform_matrix(set_view)

func crystal(p,v,w,c):
	var edge = v.orthogonal().normalized()*w
	var joint = p+v*0.67
	g.primitive([p-edge*0.36,joint-edge,p+v,p+edge*0.36],c)
	g.primitive([p+edge*0.36,joint+edge,p+v,joint],Color("4378dd"))
	g.primitive([joint-edge,p+v,joint],WHITE)
	g.draw_line(p,p+v,Color(WHITE,0.67),3,true)

func glacier(front):
	if front:
		for i in 11:
			var v = Vector2.from_angle(t*0.06+i*2.4)
			var p = pivot+v*(178+532*out)
			crystal(p,v*117,24,ink)
		return
	for i in 16:
		var v = Vector2.from_angle(i*TAU/16)
		crystal(pivot+v*(447*out-19),v*(185+116*load_up+i%2*87),94,Color("72deff"))
	for i in 15:
		var center = Vector2(i*93-634,fposmod(t*5+i*231,928))
		for j in 3:
			var v = Vector2.from_angle(t*0.03+j*PI/3)*24
			g.draw_line(center-v,center+v,WHITE,5,true)
			for side in [-1,1]:
				var p = center+v*0.54*side
				g.draw_line(p,p+v.rotated(0.82)*side*0.47,WHITE,4)
				g.draw_line(p,p+v.rotated(-0.82)*side*0.47,WHITE,4)

func crown(front):
	var crest = pivot+Vector2(0,-176+233*hit)
	if not front:
		for i in range(-4,5):
			var x = i*231
			g.quad(Color("1f3664"),x-48,0,96,960)
			g.quad(Color(ink,0.42),x-42,0,15,960)
			for j in 3:
				g.quad(GOLD,x-71+j*7,183+j*13,142-j*14,7)
		g.implements_art.line(crest-Vector2(0,684),crest,52,GOLD)
		g.implements_art.line(crest-Vector2(257,0),crest+Vector2(257,0),44,GOLD)
		for j in [-1,0,1]:
			var p = crest+Vector2(j*250,0)
			g.implements_art.blade(p-Vector2(0,92),p+Vector2(0,368-109*abs(j)),65,GOLD)
			star(p,45,WHITE)
	else:
		for i in 5:
			var p = pivot+Vector2((i-2)*75,-209+253*hit)
			shard(p+Vector2(0,52),p+Vector2((i-2)*21,-69+28*(i%2)),54,GOLD)
			g.draw_circle(p+Vector2((i-2)*21,-69+28*(i%2)),14,ink)
		g.implements_art.line(pivot+Vector2(-161,-172+253*hit),pivot+Vector2(161,-172+253*hit),22,GOLD)

func pinions(front):
	var wing = hero+Vector2(0,-206)
	if front:
		for i in 17:
			var p = Vector2(i*79-621,fposmod(i*319+t*8,1088))
			var v = Vector2.from_angle(i+0.14*t)
			g.strokes.streak(p,v*76,14,WHITE)
			g.draw_line(p-v*15,p-v*96,ink,2)
		if hit>0.04:
			for i in 3:
				var p = hero+Vector2(99+i*47,-66)
				shard(p-Vector2(360,491),p+Vector2(61,97),27,ink)
		return
	for side in [-1,1]:
		var tip = wing+Vector2(side*237,-106)
		for i in 13:
			var a = -0.91+i*0.17+0.38*cos(t*0.14)
			var v = Vector2(side*cos(a),sin(a))
			var p = wing.lerp(tip,i/13.0)
			g.implements_art.blade(p,p+v*(286+i*9),46,WHITE if i%3 else ink)
		g.strokes.sweep(wing+Vector2(0,84),Vector2(424,243),-PI/2+side*1.21,side*1.41,104,ink,1)

func bubble(p,r):
	g.draw_circle(p,r,Color("69fcff32"))
	ring(p,r,3,WHITE)
	for j in 6:
		var a = t*0.067+j*TAU/6
		g.draw_arc(p,r*0.96,a,a+TAU/6,14,Color.from_hsv(j/6.0,0.59,1),r*0.062,true)
	g.draw_arc(p,r*0.84,3.58,4.33,16,WHITE,0.072*r,true)
	g.draw_circle(p+Vector2(-0.32,-0.61)*r,r*0.09,WHITE)

func lagoon(front):
	if front:
		if out<0.03:
			bubble(pivot,211+32*load_up-54*hit)
		else:
			for i in 20:
				var v = Vector2.from_angle(i*TAU/20)
				bubble(pivot+v*(196+540*out),13+i%4*8)
		return
	for j in range(-5,6):
		var p = Vector2(j*169,968)
		var color = Color.from_hsv(fposmod(j*0.38,1),0.64,1)
		for i in 6:
			var twig = p+Vector2(37*sin(i+t*0.08+j),-71)
			var end = p+Vector2(73*(1-i%2*2),-54)
			g.implements_art.line(p,twig,38-i*4,color)
			g.implements_art.line(p,end,19,color)
			g.draw_circle(end,17,WHITE)
			p = twig
		bubble(Vector2(j*148+45*sin(t*0.1+j),931-fposmod(t*6+j*371,944)),39+abs(j)*9)

func caldera(front):
	for j in [-1,1]:
		for i in 8:
			if front!=(i in [0,7]): continue
			var p = pivot+Vector2((i-3.5)*97,j*(493-156*hit+316*out))
			var end = p+Vector2((3.5-i)*31,-j*(252+85*sin(i*1.9)+87*load_up))
			var w = Vector2(116,0)
			g.primitive([p-w,p+w,end],Color("3d1e35"))
			g.primitive([p-w,p,end],INK)
			g.primitive([p+w,p+w*0.63,end],ink)
			shard(p+w*0.7,end,13,GOLD)
			g.aura(end,139,206,Color(ink,0.85))
	if front: return
	for i in 36:
		var v = Vector2.from_angle(i*2.4+t*0.035)
		var p = pivot+v*(164+i*9+278*out)
		var w = v.orthogonal()*24
		g.primitive([p-v*42,p-w,p+v*36,p+w],INK)
		g.primitive([p-v*42,p-w,p+v*24],ink)

func moons(front):
	if front:
		for i in 3:
			var angle = t*0.09+TAU*i/3
			g.strokes.sweep(pivot,Vector2(428,145)*(1.0+out),angle,1.38,31,WHITE,0.88)
		return
	for i in (106 if g.full else 58):
		var p = Vector2(i*149%1777-888,i*131%960)
		star(p,(8+i%13)*(0.94+0.4*sin(t*0.18+i)),WHITE)
	for side in [-1,1]:
		var v = Vector2.from_angle(load_up*PI+0.42)
		var p = pivot+v*(394-144*load_up-250*hit)*side
		g.aura(p,800,800,ink)
		g.draw_circle(p,222,Color("fff7d4"))
		g.draw_circle(p-v*side*63,205,INK)
		ring(p,244,4,ink)
	if hit>0.34:
		var r = hit*237+out*113
		g.draw_circle(pivot,r,INK)
		ring(pivot,r,14,WHITE)
		g.aura(pivot,r*3.6,75,WHITE)

func flytrap(front):
	if not front:
		for side in [-1,1]:
			for i in 6:
				var p = Vector2(165+side*111*i,884-72*i)
				var tip = p+Vector2(118*side,-94+58*sin(t*0.14+i))
				g.implements_art.line(p,tip,29,Color("85bf32"))
				shard(tip,tip+Vector2(63*side,-168),53,Color("80ef54"))
				shard(tip,tip+Vector2(105*side,64),47,Color("4da841"))
		for j in 13:
			var v = Vector2.from_angle(0.035*t+j*TAU/13)
			shard(pivot,pivot+v*(373+98*load_up),88,Color("fe3677"))
		g.draw_circle(pivot,303,Color("4c1037"))
	for j in [-1,1]:
		var last
		for i in 15:
			var a = (i-7)*0.18
			var p = pivot+Vector2(sin(a)*291,j*(235-183*hit+114*out)*cos(a))
			if not front:
				if last: g.implements_art.line(last,p,59,Color("fa1447"))
				g.draw_circle(p,9,WHITE)
			elif i%2:
				g.implements_art.blade(p,p+Vector2(-31*sin(a),-j*(79+i%3*17)),27,WHITE)
			last = p

func reset(front):
	var neon = [Color.CYAN,Color.MAGENTA,WHITE]
	if not front:
		for i in (69 if g.full else 32):
			var y = (i*77)%959
			var x = fposmod(i*751+floor(t/3)*103,1943)-1050
			g.quad(Color(neon[i%3],0.39),x,y,21+i%7*53,7+i%5*6)
		for i in 4:
			var corner = Vector2(1-i%2*2,1-i/2*2)
			var p = pivot+corner*259
			g.draw_line(p,p-Vector2(corner.x*119,0),WHITE,21)
			g.draw_line(p,p-Vector2(0,corner.y*119),WHITE,21)
		return
	var scan = pivot.y+cos(0.15*t)*201
	g.quad(Color.CYAN,pivot.x-341,scan,682,7)
	g.aura(Vector2(pivot.x,scan),911,119,Color.CYAN)
	for i in 11:
		for side in [-1,1]:
			var p = pivot+Vector2(i-5,side*(i-5))*39
			p.x += side*284*(1-hit)
			p += Vector2.from_angle(i*21.3+side)*floor(out*16)*33
			g.quad(ink,p.x-13,p.y-34,58,58)
			g.quad(Color.CYAN,p.x-33,p.y-21,53,53)
			g.quad(WHITE,p.x-22,p.y-27,46,46)
