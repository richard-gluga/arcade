extends Node3D
## Copperhead Works. Build in local track frames so the trackside assets
## share a continuous margin even on the inside of the switchbacks.
const Kit = preload("res://scripts/mesh.gd")
const Road = preload("res://scripts/road.gd")
const INK := Color("282339")
const PETROL := Color("255771")
const STEEL := Color("7d95a4")
const CREAM := Color("f3d59b")
const AMBER := Color("ff9e0e")
const HAZARD := Color("ff5021")
const SHALE := [Color("984333"),Color("aa4733"),Color("c26440"),Color("c55333"),Color("ef9356")]
var random := RandomNumberGenerator.new()
const SITES := [Vector2(197,12),Vector2(198,38),Vector2(154,26),Vector2(155,48),Vector2(21,-45),Vector2(56,-92),Vector2(114,53),Vector2(65,9)]
var road: Road
var rotors: Array[Node3D] = []

func build(course: Road,mat: Material):
	road = course
	random.seed = 4277
	# A long high-pressure main marks the straights. Low bollards and
	# illuminated arrow boards call out the outside of each turn.
	for k in range(0,int(road.length)-5,30):
		var m := Kit.new()
		for i in range(k,k+30,5):
			var bend := road.bend(i)
			for side in [-1,1]:
				m.xf = road.frame(i,side*11)
				if i%10==0 and absf(bend)>.023 and signf(bend)!=side:
					signboard(m,side)
				elif i%15==0:
					barrel(m)
				if (side<0 and i<210) or (side>0 and i>=245):
					var a := road.pos(i,side*13.5,1.2)
					var b := road.pos(i+5,side*13.5,1.2)
					m.xf = Transform3D.IDENTITY
					m.rod(a,b,.76,PETROL if i<210 else HAZARD,Kit.METAL,12)
					m.rod(a.lerp(b,.06),a.lerp(b,.12),.79,CREAM)
					m.rod(a.lerp(b,.12),a.lerp(b,.16),.79,AMBER)
					m.xf = road.frame(i,side*13.5)
					m.box(Vector3(0,.38,0),Vector3(1.81,.95,.82),INK)
					m.box(Vector3(0,1.05,0),Vector3(1.89,.23,.73),STEEL)
					m.rod(Vector3(0,1.2,.26),Vector3(0,1.2,-.26),.87,INK)
				for j in 4:
					m.xf = road.frame(i+randf_range_seeded(0,5),side*randf_range_seeded(10.2,15.0))
					var r := randf_range_seeded(.11,.67)
					m.bevel(Vector3.ZERO,Vector3(r*1.7,.23+r*.6,r*1.31),r*.44,.075,SHALE[random.randi()%5],Kit.ROCK)
		m.attach(self,mat)
	# Keep the tall towers and stone formations clear of the road.
	for x in range(-84,261,32):
		for z in range(-152,160,32):
			var m := Kit.new()
			for j in 11:
				var pt := Vector2(x+randf_range_seeded(0,32),z+randf_range_seeded(0,32))
				var dist := pt.distance_to(road.curve.get_closest_point(pt))
				if dist<15.0 or dist>68: continue
				var height := clampf((dist-13)*.6,1,12)
				var radius := randf_range_seeded(.78,minf(9.4,dist-13.5))
				m.xf = Transform3D(Basis(Vector3.UP,randf_range_seeded(0,TAU)),Vector3(pt.x,0,pt.y))
				if j%3==0 and dist<32:
					yucca(m)
				else:
					var h := randf_range_seeded(.42,1.1)*minf(height,radius*1.68)
					for site in SITES:
						if pt.distance_to(site)<radius+8.0: h = minf(h,1.22)
					butte(m,radius,h)
			if m.verts.size(): m.attach(self,mat)
	for data in [[-23,-11],[-19,-32],[38,-99],[69,-46],[122,5],[201,0],[203,33],[143,103],[65,-1],[26,15],[24,50],[-25,27]]:
		var m := Kit.new()
		m.xf = Transform3D(Basis.IDENTITY,Vector3(data[0],0,data[1]))
		if data[0] in [38,122,203,-23,24]:
			tank(m)
		else:
			stack(m)
		m.attach(self,mat)
	ramp(mat)
	for site in SITES:
		turbine(site,mat)
	pit(mat)

func randf_range_seeded(lo: float, hi: float) -> float:
	return random.randf_range(lo,hi)

func butte(m: Kit,r: float,h: float):
	var base := m.circle(Vector3.ZERO,r,9)
	for i in base.size():
		base[i] *= randf_range_seeded(.72,1.22)
	var prev := PackedVector3Array()
	var strata := [[-.5,1.05,0],[.18,.94,0],[.24,.83,2],[.39,.81,1],[.42,.84,0],
		[.71,.80,1],[.72,.76,3],[.9,.73,2],[1.,.58,4]]
	for s in strata:
		var ring := PackedVector3Array()
		for pt in base:
			var v: Vector3 = pt*s[1]
			v.y = h*s[0]+v.x*.14+v.z*.06
			ring.append(v)
		if prev.size():
			m.band(prev,ring,SHALE[s[2]],Kit.ROCK,.8 if s[2]!=0 else .55)
		prev = ring
	m.cap(prev,Color("f49a5e"),Kit.ROCK)

func yucca(m: Kit):
	for i in 13:
		var a := TAU*i/13.0
		var v := Vector3(cos(a),0,sin(a))
		var side := v.cross(Vector3.UP)*.16
		var tip := v*randf_range_seeded(.34,1.31)+Vector3.UP*randf_range_seeded(.56,1.7)
		var col := Color("aeb13d") if i%2==0 else Color("547d51")
		var root := Vector3.DOWN*.16
		m.face(root-side,tip,root+side,root,col,Kit.MATTE,.55)
		m.face(root+side,tip,root-side,root,col,Kit.MATTE,.55)

func barrel(m: Kit):
	m.cylinder(Vector3(0,.56,0),.51,1.47,HAZARD)
	for y in [.1,.52,.97,1.27]:
		m.cylinder(Vector3(0,y,0),.53,.21 if y==.97 else .08,CREAM if y==.97 else INK)
	m.cylinder(Vector3(.23,1.34,0),.11,.06,STEEL)

func signboard(m: Kit,side: int):
	var orig := m.xf
	m.xf *= Transform3D(Basis(Vector3.UP,-side*.98),Vector3.ZERO)
	for x in [-1.43,1.43]:
		m.box(Vector3(x,1.19,0),Vector3(.21,2.91,.26),STEEL)
	m.bevel(Vector3(0,2.58,0),Vector3(4.63,2.13,.43),.16,.075,INK)
	for y in [1.56,3.6]:
		m.box(Vector3(0,y,0),Vector3(4.54,.14,.53),AMBER)
	for x in [-1.4,0,1.4]:
		for d in [-1,1]:
			var a := Vector3(x+side*.24,2.58+d*.79,0)
			var b := Vector3(x-side*.38,2.58,0)
			var old := m.xf
			m.xf *= Transform3D(Basis(Vector3.FORWARD,d*side*.67),(a+b)/2)
			m.box(Vector3.ZERO,Vector3(.38,1.14,.51),AMBER,Kit.LAMP)
			m.xf = old
	m.xf = orig

func tank(m: Kit):
	m.cylinder(Vector3(0,2.5,0),5.1,5.6,PETROL,Kit.METAL,32)
	for y in [.15,.72,4.77,5.33]:
		m.cylinder(Vector3(0,y,0),5.19,.27,INK,Kit.METAL,32)
	m.cylinder(Vector3(0,3.74,0),5.14,1.19,AMBER,Kit.MATTE,32)
	m.cylinder(Vector3(0,5.67,0),4.85,.41,STEEL,Kit.METAL,32)
	m.cylinder(Vector3(0,5.91,0),4.34,.18,CREAM,Kit.MATTE,32)
	m.cylinder(Vector3(0,6.09,0),1.4,.23,INK,Kit.METAL,20)
	m.cylinder(Vector3(0,6.22,0),.92,.24,HAZARD,Kit.MATTE,20)
	var ring := m.circle(Vector3(0,6.71,0),4.8,24)
	for i in ring.size():
		m.rod(ring[i],ring[i-1],.05,AMBER)
		if i%2: m.rod(ring[i],ring[i]-Vector3.UP*1.3,.06,AMBER)
	for x in [-.56,.56]:
		m.box(Vector3(x,3.11,5.43),Vector3(.1,6.42,.1),STEEL)
	for j in 10:
		m.box(Vector3(0,.4+j*.62,5.43),Vector3(1.16,.082,.1),AMBER)

func stack(m: Kit):
	m.bevel(Vector3(0,1,0),Vector3(7,2.52,5),.55,.23,PETROL)
	for j in 2:
		var p := Vector3(-1.64+3.28*j,0,0)
		var h := 10.0-j*3
		m.cylinder(p+Vector3.UP*h*.5,1.19,h,HAZARD,Kit.MATTE,16)
		for i in 2:
			m.cylinder(p+Vector3.UP*(h-1.6-i*2.54),1.22,1.02,CREAM,Kit.MATTE,16)
		for y in [h,h-2.79,2.4]:
			m.cylinder(p+Vector3.UP*y,1.39,.42,INK,Kit.METAL,16)
		m.cylinder(p+Vector3.UP*h,1.15,.46,Color("f6410e"),Kit.LAMP,16)
		m.cylinder(p+Vector3.UP*h,.98,.48,INK,Kit.MATTE,16)

func ramp(mat: Material):
	var m := Kit.new()
	m.xf = road.frame(road.jump)
	m.xf *= Transform3D(Basis(Vector3.RIGHT,atan(1.15/6)),Vector3(0,.575,3))
	m.box(Vector3(0,-.14,0),Vector3(16.85,.32,6.1),INK)
	for i in range(-8,9):
		m.box(Vector3(i,.04,0),Vector3(.84,.054,6),STEEL,Kit.METAL)
	for x in [-5,0,5]:
		for j in 3:
			for side in [-1,1]:
				var orig := m.xf
				m.xf *= Transform3D(Basis(Vector3.UP,-side*.46),Vector3(x+side*.97,.08,(j-1)*1.76))
				m.box(Vector3.ZERO,Vector3(2.32,.06,.7),AMBER,Kit.LAMP)
				m.xf = orig
	m.attach(self,mat)

func turbine(site: Vector2,mat: Material):
	var base := Kit.new()
	base.xf.origin = Vector3(site.x,0,site.y)
	base.cylinder(Vector3(0,1,0),7.84,3.31,PETROL,Kit.METAL,32)
	base.cylinder(Vector3(0,2.78,0),7.97,.65,INK,Kit.METAL,32)
	base.cylinder(Vector3(0,3.24,0),7.67,.47,AMBER,Kit.METAL,32)
	base.cylinder(Vector3(0,3.53,0),7.06,.15,STEEL,Kit.METAL,32)
	base.cylinder(Vector3(0,3.64,0),6.41,.17,INK,Kit.MATTE,32)
	base.cylinder(Vector3(0,3.75,0),5.98,.13,Color("174467"),Kit.MATTE,32)
	var orig := base.xf
	for i in 24:
		base.xf = orig*Transform3D(Basis(Vector3.UP,TAU*i/24),Vector3.ZERO)
		base.box(Vector3(0,3.48,7.34),Vector3(.71,.1,.54),INK)
		if i%3==0:
			base.box(Vector3(0,1.73,7.98),Vector3(1.19,3.91,1.21),STEEL)
			base.box(Vector3(0,3.87,7.98),Vector3(.93,.2,.81),HAZARD,Kit.LAMP)
	base.attach(self,mat)
	var fan := Kit.new()
	for i in 9:
		fan.xf = Transform3D(Basis(Vector3.UP,i*TAU/9)*Basis(Vector3.BACK,.21),Vector3.ZERO)
		fan.bevel(Vector3(0,0,3.45),Vector3(1.74,.22,4.63),.42,.084,STEEL,Kit.METAL)
		fan.box(Vector3(0,.12,4.95),Vector3(1.48,.029,.26),CREAM)
	fan.xf = Transform3D.IDENTITY
	fan.cylinder(Vector3.ZERO,1.77,.68,INK,Kit.METAL,20)
	fan.cylinder(Vector3(0,.39,0),1.47,.23,HAZARD,Kit.METAL,20)
	fan.cylinder(Vector3(0,.61,0),.79,.29,STEEL,Kit.METAL,16)
	var rotor := fan.attach(self,mat)
	rotor.position = Vector3(site.x,4.19,site.y)
	rotors.append(rotor)

func spin(time: float):
	for i in rotors.size():
		rotors[i].rotation.y = time*(.84 if i%2 else -1.17)

func pit(mat: Material):
	# Finish the two exposed main ends with a downpipe. Rally pennants
	# make the home straight recognizable on the approach to the line.
	var m := Kit.new()
	for edge in [-1,1]:
		m.xf = road.frame(0 if edge<0 else 630,edge*13.5)
		m.cylinder(Vector3(0,.5,0),.82,1.65,PETROL if edge==-1 else HAZARD,Kit.METAL)
		m.cylinder(Vector3(0,.08,0),1.17,.36,INK)
	for j in 8:
		m.xf = road.frame(-31+j*6,-11.7)
		m.box(Vector3(0,2.5,0),Vector3(.135,5.27,.135),STEEL,Kit.METAL)
		m.box(Vector3(0,.49,0),Vector3(.39,1.17,.39),INK)
		m.box(Vector3(0,5.24,0),Vector3(.23,.21,.23),AMBER,Kit.LAMP)
		var color := HAZARD if j%2 else AMBER
		m.xf *= Transform3D(Basis(Vector3.UP,1.38),Vector3.ZERO)
		m.bevel(Vector3(1.36,4.32,0),Vector3(2.71,1.39,.1),.044,.019,color)
		for k in 3:
			var a := Vector3(1.91-k*.53,4.32,.05)
			var orig := m.xf
			m.xf *= Transform3D(Basis(Vector3.FORWARD,-.33),a)
			m.box(Vector3.ZERO,Vector3(.24,1.0,.053),INK)
			m.xf = orig
	m.attach(self,mat)
