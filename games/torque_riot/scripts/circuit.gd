extends Node3D
const Kit = preload("res://scripts/mesh.gd")
const Road = preload("res://scripts/road.gd")
const DARK := Color("212236")
const STEEL := Color("7d93a7")
const WHITE := Color("fff5d4")
const AMBER := Color("ffae19")
const RED := Color("e94422")
const BLUE := Color("0dfaff")
var road: Road
var mat: Material

func build(course: Road, material: Material):
	road = course
	mat = material
	var curb := Color(road.theme.curb)
	var trim := Color(road.theme.rail)
	var count := ceili(road.length/2.25)
	count += count%2
	var step := road.length/count
	for k in range(0,count,12):
		var m := Kit.new()
		for i in range(k,mini(k+12,count)):
			var s := i*step
			var t := s+step
			# Left and right edges carry signed distance into the asphalt shader.
			m.face(road.pos(s,-9.2),road.pos(t,-9.2),road.pos(t,9.2),road.pos(s,9.2),
				Color(road.theme.road),Kit.ROAD,-9.2,9.2)
			for side in [-1,1]:
				var l: float = 1.0 if side==1 else -1.0
				strip(m,s,t,l*7.47,l*7.62,.018,WHITE)
				strip(m,s,t,l*7.76,l*8.6,.02,curb if i%4<2 else WHITE)
				strip(m,s,t,l*6.82,l*6.9,.015,trim)
				if road.world==1 or road.world==4:
					strip(m,s,t,l*6.35,l*6.54,.024,trim)
				if road.world==2 and i%4==0:
					strip(m,s,t,l*5.94,l*6.63,.024,curb)
				if road.world==3 or road.world==4:
					strip(m,s,s+.11,l*.22,l*6.4,.015,DARK)
				strip(m,s,t,l*8.6,l*10,.04,DARK)
				var a := road.pos(s,l*9.11*road.width(s),.44)
				var b := road.pos(t,l*9.11*road.width(t),.44)
				m.xf = Transform3D(Basis.looking_at(b-a), (a+b)/2)
				var span := a.distance_to(b)
				m.box(Vector3.ZERO,Vector3(.76,.8,span+.02),Color("37344a"))
				m.box(Vector3(0,.4,0),Vector3(.82,.13,span),STEEL if road.world==0 else trim,Kit.METAL if road.world<3 else Kit.LAMP)
				if i%4==0:
					m.box(Vector3(0,.23,-span*.43),Vector3(1,.72,.31),DARK)
					m.box(Vector3(0,.62,-span*.43),Vector3(.72,.09,.18),trim,Kit.LAMP)
				if i%2==1:
					m.box(Vector3(-l*.395,.09,0),Vector3(.06,.29,span*.87),trim)
				m.xf = Transform3D.IDENTITY
			var turn := road.bend(s)
			if absf(turn)>.021:
				for mark in [-1.08,1.08]:
					var l: float = mark+signf(turn)*2.3+1.34*sin(s*.105)
					var r: float = mark+signf(turn)*2.3+1.34*sin(t*.105)
					m.face(road.pos(s,l-.115,.012),road.pos(t,r-.115,.012),road.pos(t,r+.115,.012),road.pos(s,l+.115,.012),Color("343849"),Kit.WHITE)
			if i%3==0:
				strip(m,s,t,-.079,.079,.017,Color("b5bec6"))
		m.attach(self,mat)
	grid()
	for pad in road.pads:
		launch_pad(pad.x,pad.y)
	for spot in road.hazards: obstacle(spot)
	if road.split:
		var island:=Kit.new()
		var direction:=1 if road.id%2 else -1
		for j in range(-9,10):
			var t:=road.split+j
			strip(island,t,t+1,3.35*direction,6.7*direction,.054,Color("197b66"))
			if j%3==0:
				strip(island,t,t+.4,3.35*direction,6.7*direction,.084,Color("95ff50"))
		island.xf=road.frame(road.split,2.4*direction)
		island.bevel(Vector3(0,.45,0),Vector3(1.43,.9,4.6),.47,.14,DARK)
		for i in 4: island.box(Vector3(0,.9,-1.56+i),Vector3(1.17,.12,.53),AMBER,Kit.LAMP)
		island.attach(self,mat)
	landmarks()

func landmarks():
	var m:=Kit.new()
	var tint:=Color(road.theme.color)
	# Small grandstands with individual spectators and a race gantry.
	for side in [-1,1]:
		for i in range(-18,21,2):
			m.xf=road.frame(i,side*12.2)
			for j in 3:
				m.box(Vector3(side*j*1.25,.35+j*.39,0),Vector3(1.3,.74+j*.78,2.0),DARK)
				for k in [-.42,.42]:
					var at:=Vector3(side*j*1.25,1.1+j*.78,k)
					m.box(at,Vector3(.52,.7,.37),[AMBER,RED,BLUE,tint,WHITE][posmod(i+3*j+int(k*4),5)])
					m.cylinder(at+Vector3.UP*.5,.24,.38,Color("edb28a"),Kit.MATTE,6)
		m.xf=road.frame(12,side*9.55)
		m.box(Vector3.UP*2.95,Vector3(.69,6,.7),DARK)
		m.box(Vector3.UP*5.7,Vector3(.81,.68,.82),tint,Kit.LAMP)
	m.xf=road.frame(12)
	m.box(Vector3.UP*6.32,Vector3(20,.61,.79),DARK)
	for j in range(-9,10): m.box(Vector3(j,6.65,0),Vector3(.86,.16,.77),WHITE if j%2==0 else tint,Kit.LAMP)
	for mark in road.gates:
		for j in range(6):
			m.xf=road.frame(mark-10+j*2)
			for side in [-1,1]:
				m.box(Vector3(side*6,.095,0),Vector3(1.54,.07,.54),RED,Kit.LAMP)
				if j%2: continue
				m.box(Vector3(side*9.25,2,0),Vector3(.71,4.0,.66),DARK)
				m.box(Vector3(side*8.3,4.03,0),Vector3(2.7,.38,.57),tint,Kit.LAMP)
	m.attach(self,mat)

func strip(m, s: float,t: float,l: float,r: float,y: float,color: Color):
	if l>r:
		strip(m,s,t,r,l,y,color)
		return
	m.face(road.pos(s,l*road.width(s),y),road.pos(t,l*road.width(t),y),road.pos(t,r*road.width(t),y),road.pos(s,r*road.width(s),y),color,Kit.WHITE)

func grid():
	var m := Kit.new()
	for i in 24:
		for j in 3:
			var x := i*.63-7.56
			var s := j*.63
			strip(m,s,s+.63,x,x+.63,.034,WHITE if (i+j)%2 else Color("121427"))
	for mark in [-3.5,-12.0,-20.0]:
		for lane in [-3.4,3.4]:
			strip(m,mark+2.84,mark+3.02,lane-1.97,lane+1.97,.031,WHITE)
			for side in [-1,1]:
				var x: float = lane+side*1.9
				strip(m,mark+.92,mark+2.84,x-.07,x+.07,.031,WHITE)
	for side in [-1,1]:
		m.xf = road.frame(.85,side*9.4)
		m.bevel(Vector3(0,1.3,0),Vector3(1.51,2.6,2.15),.29,.11,DARK)
		m.box(Vector3(0,2.61,0),Vector3(1.33,.2,1.53),AMBER)
		m.box(Vector3(0,3.82,0),Vector3(.89,2.35,1.3),DARK)
		for i in 3:
			m.box(Vector3(0,3.12+.71*i,.661),Vector3(.62,.45,.09),BLUE,Kit.LAMP)
	m.attach(self,mat)

func arrow(m, z: float, width: float, color: Color, y: float):
	for side in [-1,1]:
		var a := Vector3(0,y,z-.67)
		var b := Vector3(width*side,y,z+.15)
		var c := b+Vector3.BACK*.72
		var d := a+Vector3.BACK*.72
		if side>0:
			m.face(a,b,c,d,color,Kit.LAMP)
		else:
			m.face(d,c,b,a,color,Kit.LAMP)

func launch_pad(s: float,x: float):
	var m := Kit.new()
	m.xf = road.frame(s,x,.036)
	m.bevel(Vector3.ZERO,Vector3(4.6,.11,6.36),.46,.035,Color("104b65"),Kit.METAL)
	for side in [-1,1]:
		m.box(Vector3(side*2.04,.076,0),Vector3(.14,.04,5.84),BLUE,Kit.LAMP)
	for i in 3: arrow(m,(i-1)*1.74,1.78,BLUE,.104)
	m.attach(self,mat)

func obstacle(spot: Vector2):
	var m := Kit.new()
	m.xf = road.frame(spot.x,spot.y,.057)
	# Every danger has the same luminous, broken red border and upstream stripes.
	var warning := Color("ff3823")
	for side in [-1,1]:
		for z in [-1.35,1.35]:
			m.box(Vector3(side*2.13,.04,z),Vector3(.19,.07,2.34),warning,Kit.LAMP)
			m.box(Vector3(side*1.55,.04,signf(z)*2.46),Vector3(1.34,.075,.19),warning,Kit.LAMP)
	for i in 3:
		var at := spot.x-4-i*1.13
		m.xf = Transform3D.IDENTITY
		strip(m,at-.24,at+.24,spot.y-1.74,spot.y+1.74,.03,warning)
	m.xf = road.frame(spot.x,spot.y,.057)
	match road.world:
		0:
			for i in 6:
				var r := 1.3 if i==0 else .69
				var p := Vector3(0,.17,0) if i==0 else Vector3(cos(i*1.26)*1.4,.08,sin(i*1.26)*1.6)
				m.bevel(p,Vector3(1.63*r,1.45*r,1.52*r),r*.56,r*.43,Color("b75731") if i%2 else Color("e18a47"),Kit.ROCK)
		1:
			m.bevel(Vector3.ZERO,Vector3(4,.105,4.74),.7,.05,Color("18254b"),Kit.GLASS)
			for j in 4:
				m.rod(Vector3(-1.5,.083,j-1.),Vector3(1.4,.083,j-1.74),.061,Color("89dbff"),Kit.LAMP)
		2:
			for i in 7:
				var p := Vector3(cos(i*2.4),.18,sin(i*2.4))*sqrt(i*.42)
				m.cylinder(p,.7,.7,Color("ac165f"),Kit.PAINT,7)
				m.cylinder(p+Vector3.UP*.42,.57,.34,Color("ff54b9"),Kit.LAMP,7)
				m.band(m.circle(p+Vector3.UP*.56,.29,5),m.circle(p+Vector3.UP*1.25,.02,5),WHITE)
		3:
			for i in 4:
				m.cylinder(Vector3.UP*(.044+i*.105),2.05-i*.36,.16,Color("ff5210") if i%2 else DARK,Kit.LAMP if i%2 else Kit.METAL)
			m.cylinder(Vector3.UP*.51,.74,.35,Color("ffed22"),Kit.LAMP)
		4:
			m.bevel(Vector3.ZERO,Vector3(4,.154,4.85),.3,.046,DARK)
			for j in 5:
				m.box(Vector3(0,.095,j*.87-1.74),Vector3(3.81,.06,.14),Color("f64dfd"),Kit.LAMP)
				m.box(Vector3(j*.86-1.72,.12,0),Vector3(.1,.06,4.29),Color("a783ff"),Kit.LAMP)
	m.attach(self,mat)
