extends RefCounted
## Contact effects are drawn in the same local space as the hand or boot.
const R = preload("roster.gd")
const INK = Color("160e32")
const GOLD = Color("ffdc63")
const WHITE = Color("ffffee")
var g: Node2D

func _init(canvas: Node2D):
	g = canvas

# Filled, tapered brush stroke. Fade the tail while keeping a thin hot edge.
func sweep(center: Vector2,r: Vector2,head: float,span: float,width: float,c: Color,alpha: float):
	var steps = 13 if g.full else 9
	var last = Vector2.from_angle(head-span)
	var outer = center+last*r
	var inner = outer
	var lit = PackedVector2Array()
	for i in range(1,steps+1):
		var u = float(i)/steps
		var v = Vector2.from_angle(head-span*(1-u))
		var w = width*sin(PI*0.83*u)*u
		var edge = center+v*r
		var inside = edge-v*w
		var col = Color(c,alpha*minf(1,u*2.3))
		g.primitive([outer,inner,inside,edge],col)
		lit.append(edge-v*w*0.22)
		inner = inside
		outer = edge
	g.draw_polyline(lit,Color(WHITE,alpha),maxf(0.06,width*0.117),true)

func streak(at: Vector2,delta: Vector2,size: float,c: Color):
	var side = delta.orthogonal().normalized()*size
	g.primitive([at-delta,at-side-delta*0.29,at,at+side-delta*0.29],c)

func signature(f,p,tr,fade,rival):
	var c = R.DATA[f.id].power
	var hot = c.lerp(WHITE,0.54)
	var pos = p.near_hand if p.keyed or not p.cel.is_empty() else p.tip
	var kit = preload("styles.gd").BOOK[f.id]
	var age = p.elapsed
	g.draw_set_transform_matrix(tr)
	match f.id:
		R.RILL:
			for i in 3:
				var at = Vector2(24-i*15,-21)
				sweep(at,Vector2(245,142-27*i),-0.16,2.49,26-i*5,c if i!=1 else hot,fade)
			for i in (10 if g.full else 5):
				var travel = fposmod(0.37*i+p.elapsed*0.06,1)
				var dot = pos-Vector2(186*travel,108*sin(PI*travel)*absf(cos(i*8)))
				g.draw_circle(dot,7-4*travel,Color(hot,fade*(1-travel)))
		R.ROOK:
			for j in 3:
				var y = -308+j*43+clampf(p.elapsed,-3,7)*7
				var line = PackedVector2Array([Vector2(163,y-31),Vector2(219,y),Vector2(283,y-51)])
				g.draw_polyline(line,Color(INK,fade),25,true)
				g.draw_polyline(line,Color(c,fade),17,true)
				g.draw_polyline(line,Color(WHITE,fade),5,true)
		R.FLINT:
			for i in 4:
				var point = pos+Vector2(49-7*i,(i-1.5)*25)
				var tail = Vector2(137+27*cos(4*i+age),33-17*i)
				streak(point,tail,22,Color(c,fade))
				streak(point,tail*0.8,11,Color(GOLD,fade))
				streak(point,tail*0.56,6,Color(WHITE,fade))
		R.NYX:
			for i in 3:
				var center = pos+Vector2(28-41*i,0)
				var ring = PackedVector2Array()
				for j in 5:
					ring.append(center+Vector2.from_angle(j*PI/2)*Vector2(26,68+7*i))
				g.draw_polyline(ring,Color(INK,fade),14,true)
				g.draw_polyline(ring,Color(c,fade),9,true)
				g.draw_polyline(ring,Color(WHITE,fade),2,true)
		R.KITE:
			var v = p.front-p.hip
			for i in 3:
				sweep(p.hip,Vector2.ONE*(v.length()+48-i*23),v.angle()+0.13,1.99-i*0.26,25-6*i,c if i!=1 else hot,fade)
		R.VEX:
			for i in 3:
				var at = pos+Vector2(30-26*i,32-18*i)
				sweep(at-Vector2(128,76),Vector2(142,184),0.77,1.58,32,INK,fade)
				sweep(at-Vector2(128,76),Vector2(142,184),0.77,1.58,20,c,fade)
		R.MAKO:
			for i in 3:
				sweep(pos,Vector2(85,72),age*0.26+TAU*i/3,1.72,24,GOLD if i==1 else c,fade)
				streak(pos+Vector2(-29,(i-1)*41),Vector2(174,5),5,Color(hot,fade))
		R.BRASS:
			var distance = (rival.x-f.x)*f.dir
			var at = Vector2(clampf(distance-24,197,kit.stats[4]),-kit.stats[5])
			for i in 7:
				var link = pos.lerp(at,i/7.0)
				g.draw_arc(link,15,0,TAU,12,Color(INK,fade),10,true)
				g.draw_arc(link,15,0,TAU,12,Color(c if i%2 else GOLD,fade),6,true)
			for sign_x in [-1,1]:
				sweep(at,Vector2(47,59),sign_x*1.2,sign_x*2.47,19,GOLD,fade)
			pos = at
		R.PEONY:
			for i in 8:
				var v = Vector2.from_angle(-1.04+i*0.29)
				var at = pos+v*(95+17*sin(i*9+age*0.4))
				streak(at,v.rotated(0.6)*46,14,Color(hot if i%2 else c,fade))
			sweep(pos,Vector2.ONE*108,1.11,2.21,16,c,fade)
		R.VOLT:
			for i in [-1,1]:
				var line = PackedVector2Array([pos+Vector2(65,0)])
				for j in 10:
					line.append(pos+Vector2(58-j*20,i*(19+42*absf(sin(j*8.8+age*0.9)))))
				g.draw_polyline(line,Color(INK,fade),20,true)
				g.draw_polyline(line,Color(c,fade),12,true)
				g.draw_polyline(line,Color(WHITE,fade),4,true)
		R.SUMI:
			var at = Vector2(177,-240)
			sweep(at,Vector2(49,121),0.15*age,5.7,31,INK,fade)
			sweep(at,Vector2(52,123),0.15*age,5.7,8,c,fade)
			for i in 8:
				g.draw_circle(at+Vector2.from_angle(i*1.45)*Vector2(63,128),4+i%5,Color(INK,fade))
		R.TAIGA:
			for i in 6:
				var spoke = Vector2.from_angle(i*PI/3+age*0.08)
				streak(pos+spoke*97,spoke*96,21,Color(c,fade))
				streak(pos+spoke*96,spoke*78,7,Color(WHITE,fade))
		R.REGENT:
			for i in [-1,0,1]:
				var point = pos+Vector2(84-37*abs(i),i*62)
				streak(point,Vector2(106,0),24,Color(GOLD,fade))
				streak(point,Vector2(91,0),14,Color(c,fade))
				streak(point,Vector2(70,0),6,Color(WHITE,fade))
		R.ZEPH:
			for i in 5:
				var at = pos+Vector2(4*i-18,24-i*18)
				var feather = Vector2(126+21*i,97-i*5)
				streak(at,feather,15,Color(c,fade))
				streak(at,feather,4,Color(WHITE,fade))
		R.CORAL:
			sweep(pos-Vector2(45,56),Vector2(100,142),-0.89,-2.45,31,c,fade)
			for i in 6:
				var at = pos+Vector2(28+55*sin(i*4.1),101-i*39-5*age)
				g.draw_arc(at,11+4*(i%3),0,TAU,14,Color(hot,fade),5,true)
				g.draw_circle(at-Vector2(4,4),4,Color(WHITE,fade))
		R.CRAG:
			pos = p.body.head+Vector2(54,0)
			for i in 5:
				var shard = Vector2.from_angle(-0.88+i*0.44)
				streak(pos+shard*(74+i%2*27),shard*94,23,Color(INK,fade))
				streak(pos+shard*(73+i%2*27),shard*80,16,Color(c,fade))
				streak(pos+shard*(72+i%2*27),shard*45,7,Color(GOLD,fade))
		R.LUMA:
			var x = clampf((rival.x-f.x)*f.dir,135,kit.stats[4])
			pos = Vector2(x,-216)
			for i in 4:
				streak(pos+Vector2(0,181),Vector2(0,402),95-i*23,Color(c if i<3 else WHITE,fade*(0.4+i*0.14)))
			for i in 3:
				sweep(Vector2(x,-378+159*i),Vector2(79,19),age*0.27+i,TAU,12,GOLD if i==0 else hot,fade)
		R.BRIAR:
			for i in 8:
				var base = Vector2(74+i*31,-7)
				var thorn = Vector2(30, -77-57*absf(cos(i*8+age*0.11)))
				streak(base+thorn,thorn,22,Color(INK,fade))
				streak(base+thorn,thorn*0.9,14,Color(c,fade))
				streak(base+thorn*0.65+Vector2(29,-8),Vector2(41,-19),10,Color(hot,fade))
		R.HEX:
			for i in 9:
				var at = pos+Vector2(47+14*sin(age*2+i*34),i*18-73)
				var gap = 22+posmod(i*47+age*9,83)
				g.draw_line(at,at-Vector2(gap,0),Color(Color.CYAN if i%2 else c,fade),13)
				g.draw_rect(Rect2(at+Vector2(7,-7),Vector2(14,14)),Color(hot,fade))
	g.draw_set_transform_matrix(Transform2D.IDENTITY)
	g.aura(tr*pos,156,137,Color(c,0.48*fade))

func normal(f,p,tr,rival):
	if p.tech: return
	var a = f.action
	var age = p.elapsed
	var fade = smoothstep(-3,0,age)*(1-smoothstep(0,a.active+3,age))
	if a.signature:
		fade = smoothstep(-3,0,age)*(1-smoothstep(a.active-1,a.active+4,age))
		if f.id==R.SUMI:
			fade = smoothstep(-a.start+1,-a.start+4,age)*(1-smoothstep(0,7,age))
		elif f.id==R.HEX:
			fade *= 1-smoothstep(3,5,age)+smoothstep(8,11,age)
	if fade<=0:
		return
	var c = R.DATA[f.id].power
	if a.signature:
		signature(f,p,tr,fade,rival)
		return
	var tip = p.front if p.high_leg else (p.far_hand if a.move=="lp" else p.near_hand)
	var hot = c.lerp(WHITE,0.48)
	g.draw_set_transform_matrix(tr)
	if a.move=="throw":
		var lift = smoothstep(0,8,age)*float(f.connected)
		sweep(Vector2(48,-285),Vector2(155,135),0.83-lift*1.88,-1.18,23,GOLD,0.81*p.t)
	elif p.high_leg:
		var tilt = (tip-p.hip).angle()
		var radius = (tip-p.hip).length()+39
		var bend = 0.64+a.strength*0.31
		if f.low or a.air:
			bend *= -0.78
		sweep(p.hip,Vector2.ONE*radius,tilt,-bend,22+a.strength*9,hot,fade*0.87)
		if g.full or a.strength==2:
			sweep(p.hip,Vector2.ONE*(radius+12),tilt+bend*0.12,-bend*0.62,7,c,fade)
	else:
		var length = 70+31*a.strength
		for side in [-1,1]:
			var start = tip+Vector2(11,side*(24+5*a.strength))
			# Keep the upper flash in front of the face, including when the
			# lead shoulder rolls close to the chin on a heavy straight.
			var span = length if side>0 else clampf(tip.x-p.body.head.x-30,24,length)
			var delta = Vector2(span,side*10+(21 if a.move=="hp" else -13))
			streak(start,delta,3+a.strength,Color(WHITE,fade))
			streak(start+Vector2(-14,side*10),delta*0.68,2.4,Color(hot,fade*0.9))
	g.draw_set_transform_matrix(Transform2D.IDENTITY)
	if a.strength==2:
		g.aura(tr*tip,158,128,Color(c,0.38*fade))

func impact(pos: Vector2,e,t: float,c: Color):
	var guard = e.kind=="guard"
	var grab = e.kind=="grab"
	var finish = e.kind=="finish"
	var shade = Color("6edaff") if guard else c
	var scale = 1.27 if finish else e.size
	var fade = (1-t)*(1-t)
	var radius = 23+125*(1-fade)
	g.aura(pos,344*scale,292*scale,Color(shade,fade*0.88))
	g.draw_set_transform(pos,0,Vector2(e.dir,1)*scale)
	if guard:
		# The hollow crescent leaves the blocking arm and incoming attack visible.
		sweep(Vector2(-8,0),Vector2(radius*0.72+6,radius+30),-1.46,-2.94,26,shade,fade)
		g.draw_arc(Vector2.ZERO,radius+15,1.33,4.97,20,Color(WHITE,fade),3,true)
	elif grab:
		for side in [0,PI]:
			sweep(Vector2.ZERO,Vector2.ONE*(radius+33),side-t*2,2.39,28,GOLD,fade)
	elif t<0.45:
		var flare = 1-t/0.45
		for i in 7:
			var axis = Vector2.from_angle(i*TAU/7+0.23)
			var point = axis*(59+25*(i%3))*flare
			streak(point,point+axis*13,12*flare,Color(GOLD,flare))
			streak(point*0.73,point*0.85,6*flare,Color(WHITE,flare))
		g.draw_circle(Vector2.ZERO,16*flare,WHITE)
	if finish or (not guard and not grab and scale>0.85):
		for side in [0,PI]:
			sweep(Vector2.ZERO,Vector2.ONE*(radius+22),side+t*1.62,1.7,12,shade,fade)
	for i in (16 if g.full else 8):
		var axis = Vector2.from_angle(i*2.4+0.12)
		var d = axis+Vector2(0.44 if not guard else -0.29,-0.08)
		var end = d*(radius*(1.13+0.22*(i%5))+i%6*8)+Vector2.DOWN*87*t*t
		var ink = [WHITE,shade,WHITE if guard else GOLD][i%3]
		streak(end,d*(19+i%5*7)*(1-t),3.9*(1-t),Color(ink,1-t))
	g.draw_set_transform_matrix(Transform2D.IDENTITY)

func special(f,p,tr):
	if p.tech: return
	var a = f.action
	var c = R.DATA[f.id].power
	var age = p.elapsed
	var strength = 0.91+0.09*a.strength
	var hot = c.lerp(WHITE,0.53)
	var power = smoothstep(-a.start,0,age)*(1-smoothstep(0,6,age))
	var pos = p.tip
	if power>0 and (p.projectile or p.surge or age<0):
		g.aura(tr*pos,231,207,Color(c,power*0.91))
		g.draw_set_transform_matrix(tr)
		var size = strength*(58 if p.surge else 36)
		var radius = size*(1.69-power*0.72+maxi(0,age)*0.13)
		# Gathering light spirals in from the palm and flares on release.
		for side in [0,PI]:
			sweep(pos,Vector2.ONE*radius,side+age*0.29,2.43,16,c,power)
		if age<1:
			g.draw_circle(pos,16*power,Color(hot,power))
			g.draw_circle(pos,9*power,Color(WHITE,power))
		g.draw_set_transform_matrix(Transform2D.IDENTITY)
	if p.projectile:
		return
	var fade = smoothstep(-3,0,age)*(1-smoothstep(a.active-1,a.active+6,age))
	if fade<=0:
		return
	var rising = p.pose=="rise"
	var axis = pos-p.hip
	var r = maxf(35,axis.length()+16)
	var angle = axis.angle()
	var span = -1.74 if rising else 1.42
	var width = (62 if p.surge else 42)*strength
	var progress = clampf(float(age)/a.active,0,1)
	var time = age*0.13
	g.aura(tr*pos,228,211,Color(c,fade*0.67))
	g.draw_set_transform_matrix(tr)
	if p.surge:
		# Long streaks behind the attacker leave the defender's silhouette clear.
		for i in (9 if g.full else 4):
			var y = -67-37*i
			var x = -40-absf(sin(i*7.1+time))*110
			streak(Vector2(x,y),Vector2(191+i%3*54,-19),4+i%4,Color(hot,fade*0.72))
		sweep(p.hip,Vector2.ONE*(r+25),angle+0.1,span*1.6,18,GOLD,fade)
	match f.id:
		R.FLINT:
			# Broken bands of flame follow the boot or the uppercut.
			sweep(p.hip,Vector2.ONE*r,angle,span,width,c,fade)
			sweep(p.hip,Vector2.ONE*(r-21),angle-span*0.09,span*0.84,width*0.57,GOLD,fade)
			for i in (9 if g.full else 5):
				var v = Vector2.from_angle(angle-span*(0.12+i*0.099))
				var point = p.hip+v*(r+12*sin(7*i+time))
				streak(point,-v.orthogonal()*signf(span)*(26+19*cos(i*16+time)),7,Color(GOLD if i%2 else c,fade))
		R.RILL:
			var center = p.hip if rising else Vector2(32,-37)
			var radii = Vector2.ONE*r if rising else Vector2(237,99)
			var theta = angle if rising else 0.12
			var curl = -1.94 if rising else 2.54
			sweep(center,radii,theta,curl,width,c,fade)
			sweep(center,radii*0.88,theta-0.23,curl*0.82,21,hot,fade)
			for i in (12 if g.full else 6):
				var u = fposmod(i*0.38+progress,1.0)
				var at = pos-Vector2(u*222,absf(sin(i*8.3))*89*sin(u*PI))
				g.draw_circle(at,1.4+6*(1-u),Color(WHITE if i%2 else c,fade*(1-u)))
		R.ROOK:
			# Two hard-edged compression waves.
			var v = axis.normalized()
			for i in 2:
				var at = pos+v*(54-44*i)
				var pts = PackedVector2Array()
				for n in 5:
					pts.append(at+v.rotated((n-2)*0.48)*135-v*127)
				g.draw_polyline(pts,Color(INK,0.83*fade),21-i*6,true)
				g.draw_polyline(pts,Color(c,fade),15-i*6,true)
				g.draw_polyline(pts,Color(WHITE,fade),4,true)
		R.NYX:
			var delta = Vector2(29,-61) if rising else Vector2(69,0)
			for i in 3:
				var center = pos+Vector2(30,-10)-delta*i
				var diamond = PackedVector2Array()
				for corner in 5:
					diamond.append(center+Vector2.from_angle(corner*PI/2+0.25)*Vector2(39,78))
				g.draw_polyline(diamond,Color(c,(1-i*0.24)*fade),10,true)
				g.draw_polyline(diamond,Color(WHITE,(1-i*0.24)*fade),2,true)
		R.KITE:
			for i in 3:
				var rad = Vector2.ONE*(r-27*i)
				if not rising:
					rad.y *= 0.81
				sweep(p.hip,rad,angle-time*1.5+i*2.09,-2.72,width-i*9,c if i!=1 else hot,fade)
		R.VEX:
			for i in 3:
				var outer = Vector2.ONE*(r+42-24*i)
				sweep(p.hip,outer,angle+0.59-i*0.06,span,27,INK,fade*0.73)
				sweep(p.hip,outer,angle+0.59-i*0.06,span,19,c,fade)
		R.MAKO:
			for i in 2:
				var center = pos-axis.normalized()*28
				var head = angle+PI*i+time*1.8
				sweep(center,Vector2.ONE*85,head,2.56,26,c,fade)
				sweep(center,Vector2.ONE*94,head+0.15,1.79,9,GOLD,fade)
			for i in 4:
				streak(pos+Vector2(-6,34*i-46),axis.normalized()*(133+i%2*42),3,Color(hot,0.78*fade))
		R.BRASS:
			for i in [-1,1]:
				var theta = (0 if i==1 else PI)+time*0.53
				sweep(pos,Vector2.ONE*86,theta,2.36,25,GOLD,fade)
				sweep(pos,Vector2.ONE*69,theta,2.1,16,c,fade)
			for i in 6:
				var at = pos+Vector2(-76-i*17,-sin(i*23+time)*85)
				g.draw_arc(at,4+i*1.4,0,TAU,12,Color(hot,fade),3,true)
		R.PEONY:
			sweep(p.hip,Vector2.ONE*r,angle,span*1.5,width,c,fade)
			sweep(p.hip,Vector2.ONE*(r-23),angle-0.27,span,13,hot,fade)
			for i in (9 if g.full else 5):
				var v = Vector2.from_angle(angle-span*i*0.19)
				var at = p.hip+v*(r+39*sin(i*27+time))
				var flutter = Vector2.from_angle(i*56+time)
				streak(at+flutter*13,flutter*27,9,Color(WHITE if i%2 else hot,fade))
		R.VOLT:
			for i in [-1,1]:
				var points = PackedVector2Array([pos+axis.normalized()*43])
				for n in 12:
					var v = Vector2.from_angle(angle+i*0.23)
					var amp = 18*sin(n*4.3+time*4)+i*(n%2)*17
					points.append(pos-axis*(n*0.099)+v.orthogonal()*(i*45+amp))
				g.draw_polyline(points,Color(c,fade),13,true)
				g.draw_polyline(points,Color(WHITE,fade),4,true)
		R.SUMI:
			sweep(pos-Vector2(25,0),Vector2.ONE*109,time*2,-5.2,47,INK,fade)
			sweep(pos-Vector2(25,0),Vector2.ONE*115,time*2,-4.5,11,c,fade)
			for i in 8:
				var v = Vector2.from_angle(time*2+i*0.69)
				g.draw_circle(pos-Vector2(49,0)+v*(125+16*sin(i*14)),3+i%5,Color(INK,fade))
		R.ZEPH:
			for i in 4:
				var v = Vector2.from_angle(angle+(i-1.5)*0.28)
				streak(pos+v*57,v*194,24,Color(c,fade))
				streak(pos+v*61,v*166,10,Color(WHITE,fade))
		R.CORAL:
			sweep(p.hip,Vector2.ONE*r,angle,span,width,c,fade)
			for j in 7:
				var at = pos+Vector2.from_angle(time+TAU*j/7)*(75+11*(j%3))
				g.draw_arc(at,11+4*(j%3),0,TAU,14,Color(WHITE,fade),4,true)
		R.LUMA:
			for j in 2:
				sweep(pos,Vector2.ONE*(79+j*22),time+j*PI,4.1,36,c if j else GOLD,fade)
				sweep(pos,Vector2.ONE*(93+j*22),time+j*PI,3.5,6,WHITE,fade)
		R.BRIAR:
			sweep(p.hip,Vector2.ONE*r,angle,span,41,c,fade)
			for j in 7:
				var v = Vector2.from_angle(angle-span*j/7.0)
				streak(p.hip+v*(r+39),v.rotated(0.4)*70,18,Color(hot,fade))
		R.HEX:
			for j in 9:
				var offset = Vector2(-28*sin(time*4+j*97),j*21-84)
				var at = pos+offset
				var end = at-Vector2(47+absf(offset.x)*5,0)
				g.draw_line(at,end,Color(c if j%2 else Color.CYAN,fade),11)
				g.draw_line(at,at-Vector2(29,0),Color(WHITE,fade),6)
		R.CRAG:
			for i in 6:
				var v = Vector2.from_angle(angle+(i-2.5)*0.32)
				var point = pos+v*(63+23*(i%2))
				streak(point,v*102,34,Color(c,fade))
				streak(point,v*67,11,Color(hot,fade))
			sweep(pos,Vector2.ONE*97,angle+1.4,2.8,24,GOLD,fade)
		R.REGENT:
			var center = pos-axis.normalized()*39
			for i in 3:
				var head = angle-0.9+i*0.84
				var v = Vector2.from_angle(head)
				var point = center+v*(139 if i==1 else 109)
				streak(point,v*116,22,Color(GOLD,fade))
				streak(point,v*93,8,Color(WHITE,fade))
			sweep(center,Vector2.ONE*88,angle+1.1,2.43,51,c,fade)
			sweep(center,Vector2.ONE*99,angle+1.35,2.18,17,GOLD,fade)
		R.TAIGA:
			for i in 3:
				var v = Vector2.from_angle(angle+(i-1)*0.33)
				var end = pos+v*66+v.orthogonal()*(i-1)*33
				streak(end,v*149,16,Color(c,fade))
				streak(end,v*127,7,Color(WHITE,fade))
			for i in 7:
				var v = Vector2.from_angle(i*0.74+time)
				streak(pos+v*97,v*36,5,Color(hot,fade))
	g.draw_set_transform_matrix(Transform2D.IDENTITY)

# Reconstruct the tail from the shot's last nine simulation positions. Draw
# only non-zero segments so an arming Depth Charge leaves no false speed line.
func wake(shot,view,radius: float,c: Color):
	var points = shot.trail
	var n = points.size()
	if n==0:
		return
	var start = 0 if g.full else maxi(0,n-5)
	var size = radius*(0.48 if shot.large else 0.65)
	var left = view*points[start]
	var right = left
	var lit = PackedVector2Array()
	for i in range(start,n):
		var a = points[i]
		var b = points[i+1] if i+1<n else shot.pos
		var offset = b-a
		if offset.length_squared()<12:
			left = view*b
			right = left
			continue
		var u = (i+1.0-start)/(n-start)
		var v = offset.orthogonal().normalized()*size*u
		var end = view*b
		g.primitive([left,right,end-v,end+v],Color(c,u*0.66))
		lit.append(end+v*0.64)
		left = end+v
		right = end-v
	if lit.size()>=2:
		g.draw_polyline(lit,Color(WHITE,0.68),3.2,true)

# Shapes use the live shot radius. Hold their orientation through hit stop.
func core(id,c,bright,age,large):
	var spin = age*0.21
	var zero = Vector2.ZERO
	match id:
		R.FLINT:
			for i in (7 if g.full else 4):
				var flame = Vector2(0.22,(i%4-1.5)*0.4)
				var reach = Vector2(1.92+0.53*sin(i*17+spin*2),sin(i*4.1+spin)*0.62)
				if large:
					reach *= 0.51
				streak(flame-reach,-reach,0.31,c if i%2 else bright)
			g.draw_circle(zero,1.04,c)
			g.draw_circle(zero,0.88,bright)
			g.draw_circle(Vector2(0.1,0),0.67,WHITE)
			sweep(zero,Vector2.ONE*1.15,spin,3.7,0.21,GOLD,1)

func roots(p,tr,bound):
	g.draw_set_transform_matrix(tr)
	var fade = smoothstep(0,10,bound)
	for foot in [p.front,p.rear]:
		for j in 2:
			var angle = j*PI+bound*0.11
			var center = foot-Vector2(0,j*17)
			sweep(center,Vector2(56,16),angle,5.1,15,INK,fade)
			sweep(center,Vector2(56,16),angle,5.1,8,R.DATA[R.BRIAR].power,fade)
	g.draw_set_transform_matrix(Transform2D.IDENTITY)
