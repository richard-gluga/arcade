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

func normal(f,p,tr):
	var a = f.action
	var age = p.elapsed
	var fade = smoothstep(-3,0,age)*(1-smoothstep(0,a.active+3,age))
	if fade<=0:
		return
	var c = R.DATA[f.id].power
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
		R.RILL:
			g.draw_circle(Vector2(0.22,0.1),0.77,c)
			g.draw_circle(Vector2(0.26,0.23),0.49,bright)
			sweep(Vector2(-0.26,0.07),Vector2(1.54,1.17),-2.82,-4.81,0.87,c,1)
			sweep(zero,Vector2(1.07,0.8),-2.43,-3.18,0.65,bright,1)
			for i in 5:
				var u = fposmod(i*0.22+spin*0.12,1)
				g.draw_circle(Vector2(-u*2.6,0.59-1.49*sin(u*PI)),0.13*(1-u)+0.036,WHITE)
		R.ROOK:
			for i in 3:
				var x = 0.83-0.72*i
				var edge = PackedVector2Array([Vector2(x-0.57,-1.02),Vector2(x,-0.57),Vector2(x,0.57),Vector2(x-0.57,1.02)])
				g.draw_polyline(edge,INK,0.51,true)
				g.draw_polyline(edge,c,0.38,true)
				g.draw_polyline(edge,WHITE if i==0 else GOLD,0.12,true)
		R.NYX:
			for i in 4:
				var arm = Vector2.from_angle(spin+i*PI/2)
				streak(arm*1.52,arm*1.9,0.59,c)
				streak(arm*1.27,arm*1.5,0.31,WHITE)
			g.draw_arc(zero,0.98,0,TAU,27,bright,0.077,true)
			g.draw_circle(zero,0.28,INK)
		R.KITE:
			for i in 3:
				var head = i*TAU/3-spin
				sweep(zero,Vector2.ONE*1.24,head,-1.99,0.61,c,1)
			g.draw_circle(zero,0.48,WHITE)
			g.draw_circle(zero,0.27,c)
		R.VEX:
			g.draw_circle(zero,0.91,c)
			g.draw_circle(zero,0.72,INK)
			for i in 3:
				var head = i*TAU/3+spin
				var at = Vector2.from_angle(head)
				sweep(zero,Vector2.ONE*1.23,head,1.54,0.45,c,1)
				g.draw_circle(at*1.13,0.18,WHITE)
			g.draw_circle(zero,0.46,bright)
			g.draw_circle(zero,0.32,WHITE)
