extends "res://scripts/works.gd"
## Course-relative placement keeps the same clearance on every route.
func build(course: Road, mat: Material):
	road = course
	random.seed = 7319 + road.id*41
	build_sites(mat)
	if road.variant!=2: ramp(mat)
	for start in range(0,int(road.length),42):
		var m := Kit.new()
		for i in range(start,mini(start+42,int(road.length)),7):
			for side in [-1,1]:
				var bend := road.bend(i)
				m.xf = road.frame(i,side*11)
				if absf(bend)>.023 and signf(bend)!=side:
					signboard(m,side)
				elif i%14==0:
					m.bevel(Vector3(0,.6,0),Vector3(.99,1.56,.92),.23,.09,INK)
					m.box(Vector3(0,1.17,0),Vector3(.96,.21,.96),Color(road.theme.rail),Kit.LAMP)
				for j in 2:
					var dist := randf_range_seeded(11.6,15.4)
					m.xf = road.frame(i+randf_range_seeded(0,6),dist*side)
					small(m,randf_range_seeded(.5,1.42))
		if m.verts.size(): m.attach(self,mat)
	# Use a jittered lattice for distant landmarks, away from the active lane.
	for x in range(-68,350,36):
		for z in range(-215,215,36):
			var m := Kit.new()
			for j in 9:
				var pt := Vector2(x+12*(j%3)+random.randf_range(-3,3),z+12*(j/3)+random.randf_range(-3,3))
				if sites.any(func(site): return pt.distance_to(site)<8.5): continue
				var d := pt.distance_to(road.curve.get_closest_point(pt))
				if d<16 or d>66: continue
				var r := minf(random.randf_range(2.7,6.1),d-12)
				var h := minf(random.randf_range(5,13),(d-r-8)*.82)
				m.xf = Transform3D(Basis(Vector3.UP,random.randf_range(-.16,.16)),Vector3(pt.x,0,pt.y))
				landmark(m,r,h,j)
			if m.verts.size(): m.attach(self,mat)

func small(m: Kit,r: float):
	match road.world:
		0:
			if random.randf()<.25: barrel(m)
			else: yucca(m)
		1: ice(m,r,r*1.6)
		2:
			yucca(m)
			if r>.88:
				m.cylinder(Vector3.UP*.92,.32,.54,Color("f45bc3"),Kit.PAINT,6)
				m.cylinder(Vector3.UP*1.23,.154,.16,Color("ffd257"),Kit.LAMP,6)
		3: basalt(m,r,r*1.42)
		4:
			m.bevel(Vector3.ZERO,Vector3(1.5,.3,r*2),.22,.06,INK)
			m.box(Vector3(0,.17,0),Vector3(.22,.09,r*1.71),Color("e560ff"),Kit.LAMP)

func landmark(m: Kit,r: float,h: float,j: int):
	match road.world:
		0:
			if h>7 and j==1: tank(m)
			elif h>8 and j==7: stack(m)
			else: butte(m,r,h)
		1:
			if j==4 and h>6: relay(m,r,h)
			elif j%3==0: pine(m,r,h)
			else: ice(m,r,h)
		2:
			if j%3==0: temple(m,r,h)
			else: palm(m,r,h)
		3:
			if j%3==0: crater(m,r,h)
			else: basalt(m,r,h)
		4: tower(m,r,h,j)

func ice(m: Kit,r: float,h: float):
	var p := Vector3.UP*h
	var a := m.circle(Vector3.DOWN*.42,r,6)
	var b := m.circle(p*.69+Vector3.RIGHT*r*.23,r*.71,6)
	var c := m.circle(p*.88+Vector3.RIGHT*r*.36,r*.52,6)
	var d := m.circle(p+Vector3.RIGHT*r*.47,r*.4,6)
	m.band(a,b,Color("4580da"),Kit.METAL)
	m.band(b,c,Color("62dcff"),Kit.PAINT)
	m.band(c,d,Color("bbf9ff"))
	m.cap(d,Color("ecfbff"))

func pine(m: Kit,r: float,h: float):
	h *= 1.32
	m.cylinder(Vector3.UP*h*.2,r*.12,h*.49,Color("35405f"))
	for k in 3:
		var p := Vector3.UP*h*(.17+k*.22)
		var radius := r*(.79-k*.166)
		var a := m.circle(p,radius,8)
		var b := m.circle(p+Vector3.UP*h*.068,radius*.86,8)
		var c := m.circle(p+Vector3.UP*h*.417,.04,8)
		m.band(a,b,Color("25577b"))
		m.band(b,c,Color("d5f6ff"))

func relay(m: Kit,r: float,h: float):
	m.cylinder(Vector3.UP*.7,r,1.9,PETROL,Kit.METAL,12)
	m.cylinder(Vector3.UP*1.84,r*.95,.58,CREAM,Kit.METAL,12)
	m.cylinder(Vector3.UP*h*.48,.38,h*.85,STEEL)
	for j in 3:
		m.cylinder(Vector3.UP*(h*.54+j*.74),r*.48,.29,Color("ffc327"),Kit.LAMP)
	m.cylinder(Vector3.UP*h,.38,.67,HAZARD,Kit.LAMP)

func palm(m: Kit,r: float,h: float):
	var top := Vector3(r*.28,h,0)
	m.rod(Vector3.DOWN*.3,top,.36,Color("63403b"),Kit.MATTE)
	for j in 10:
		var v := Vector3(sin(j*2.4),0,cos(j*2.4))
		var w := v.cross(Vector3.UP)*r*.244
		var mid := top+v*r*.63+Vector3.UP*(.7+j%3*.62)
		var tip := top+v*r*1.3-Vector3.UP*(j%3)
		var leaf := Color("5ec349") if j%2==0 else Color("189962")
		m.face(top,mid,mid+w,top,leaf,Kit.MATTE,.63)
		m.face(top,mid-w,mid,top,leaf.lightened(.15))
		m.face(mid,tip,mid+w,mid,leaf)
		m.face(mid,mid-w,tip,mid,leaf.lightened(.15))
	for j in 3: m.cylinder(top+Vector3(.55*j-.56,.58,0),.45,.87,Color("ff6576"),Kit.PAINT,7)

func temple(m: Kit,r: float,h: float):
	for i in 4:
		var width := r*(1.96-i*.365)
		var p := Vector3.UP*i*h*.204
		m.bevel(p,Vector3(width,h*.22,width),.22,.14,Color("366569"),Kit.ROCK)
		m.bevel(p+Vector3.UP*h*.11,Vector3(width+.21,.29,width+.21),.16,.06,Color("9dbe51"))
	m.bevel(Vector3.UP*h*.82,Vector3(.58*r,h*.3,.58*r),.21,.17,Color("e6a23f"),Kit.METAL)
	m.cylinder(Vector3.UP*h,r*.19,.57,Color("ffe646"),Kit.LAMP,6)

func basalt(m: Kit,r: float,h: float):
	var p := Vector3.UP*h
	var a := m.circle(Vector3.DOWN*.31,r,6)
	var b := m.circle(p*.68,r*.83,6)
	var c := m.circle(p*.72,r*.8,6)
	var d := m.circle(p,r*.61,6)
	m.band(a,b,Color("342635"),Kit.ROCK)
	m.band(b,c,Color("ff5116"),Kit.LAMP)
	m.band(c,d,Color("50344a"),Kit.ROCK)
	m.cap(d,Color("6c485b"),Kit.ROCK)

func crater(m: Kit,r: float,h: float):
	var a := m.circle(Vector3.DOWN*.4,r,10)
	var b := m.circle(Vector3.UP*h*.45,r*.69,10)
	m.band(a,b,Color("332439"),Kit.ROCK)
	m.cap(b,Color("ff3409"),Kit.LAMP)
	m.cylinder(Vector3.UP*h*.46,r*.42,.22,Color("ffad19"),Kit.LAMP)
	for i in 5:
		m.cylinder(Vector3(sin(i*1.7)*r*.31,h*(.56+.08*i),cos(i*1.7)*r*.31),r*.072,.49,AMBER,Kit.LAMP,5)

func tower(m: Kit,r: float,h: float,j: int):
	var neon: Color = [Color("ac60ff"),Color("28caff"),Color("ed388f")][j%3]
	for i in 4:
		var p := Vector3.UP*h*(.08+i*.22)
		var width := r*(1.68-.16*i)
		m.bevel(p,Vector3(width,h*.27+.18,width),.36,.14,Color("202045"),Kit.METAL)
		m.bevel(p+Vector3.UP*h*.047,Vector3(width+.063,.192,width+.063),.35,.04,neon,Kit.LAMP)
	m.bevel(Vector3.UP*h*.88,Vector3(.92*r,.75,.92*r),.36,.093,Color("434285"),Kit.METAL)
	if j%2==0:
		m.cylinder(Vector3.UP*h*.98,.133,h*.33,STEEL)
		m.cylinder(Vector3.UP*h*1.15,.218,.41,neon,Kit.LAMP)
	else:
		m.cylinder(Vector3.UP*(h*.88+.45),r*.35,.16,neon,Kit.LAMP)
		m.cylinder(Vector3.UP*(h*.88+.58),r*.26,.13,INK)

# Place one moving silhouette beside each sector, on the far side of the
# road from the camera. Keep the footprint clear of neighboring switchbacks.
var sites: Array[Vector2] = []
var machines: Array[Node3D] = []

func build_sites(mat: Material):
	for section in 3:
		for attempt in 16:
			var s := road.length*(section+.28+attempt*.037)/3
			var left := road.point(s,-18)
			var right := road.point(s,18)
			var pt := left if left.x+left.y<right.x+right.y else right
			if pt.distance_to(road.curve.get_closest_point(pt))<16.7: continue
			if sites.any(func(other): return other.distance_to(pt)<18): continue
			sites.append(pt)
			var anchor := Vector3(pt.x,road.elevation(s,0),pt.y)
			var base := Kit.new()
			var top := Kit.new()
			var tint := Color(road.theme.color)
			base.xf.origin=anchor
			base.cylinder(Vector3.DOWN*2,4,5,INK,Kit.METAL,12)
			base.cylinder(Vector3.UP*.58,4.1,.23,tint,Kit.LAMP,12)
			base.cylinder(Vector3.UP*2.5,1.18,4.3,PETROL,Kit.METAL,8)
			match road.world:
				0:
					for side in [-1,1]:
						base.rod(Vector3(side*2.6,.6,0),Vector3.UP*5,.44,STEEL)
					top.box(Vector3.ZERO,Vector3(9,.7,1.15),HAZARD)
					top.bevel(Vector3(4,-.59,0),Vector3(1.85,2.4,1.6),.31,.12,AMBER)
					top.rod(Vector3(4,0,0),Vector3(4,-4,0),.15,STEEL)
				1:
					top.band(top.circle(Vector3.ZERO,1,18),top.circle(Vector3.UP*1.8,4.4,18),CREAM,Kit.METAL)
					for j in 6:
						var edge:=Vector3.RIGHT.rotated(Vector3.UP,j*TAU/6)*4.4
						top.rod(edge+Vector3.UP*1.8,Vector3.UP*4.3,.11,STEEL)
					top.cylinder(Vector3.UP*4.3,.4,1.2,tint,Kit.LAMP)
				2:
					for j in 10:
						var edge:=Vector3.RIGHT.rotated(Vector3.UP,j*TAU/10)*4.2
						top.band(top.circle(Vector3.ZERO,1.27,6),top.circle(edge+Vector3.UP*(j%2+1),.29,6),Color("ff3a94") if j%2 else tint)
					top.cylinder(Vector3.UP,1.3,2,AMBER,Kit.LAMP,9)
				3:
					for j in 7:
						var edge:=Vector3.RIGHT.rotated(Vector3.UP,j*TAU/7)
						base.cylinder(edge*2.5+Vector3.UP*1.65,1.24,3.56,INK,Kit.MATTE,6)
						top.rod(edge*1.38-Vector3.UP*3,edge*2.4+Vector3.UP*(j%3),.58,HAZARD if j%2 else AMBER,Kit.LAMP)
				4:
					top.cylinder(Vector3.ZERO,1.91,2.78,tint,Kit.LAMP,8)
					for j in 24:
						var a:=Vector3.RIGHT.rotated(Vector3.UP,j*TAU/24)*4.55
						var b:=a.rotated(Vector3.UP,TAU/24)
						top.rod(a,b,.28,Color("41f2ff"),Kit.LAMP)
						if j%6==0: top.cylinder(a,.71,1.53,CREAM,Kit.METAL,6)
			base.attach(self,mat)
			var machine:=top.attach(self,mat)
			machine.position=anchor+Vector3.UP*4.86
			machines.append(machine)
			break

func spin(time: float):
	for j in machines.size():
		var part := machines[j]
		match road.world:
			0: part.rotation.z=.39*sin(1.7*time+j)
			1: part.rotation=Vector3(.57,time*.8+j,0)
			2: part.rotation.y=.42*time+j
			3: part.scale.y=.45+1.5*maxf(0,sin(time*2+j))
			4: part.rotation=Vector3(.5,time*1.37+j,.33)
