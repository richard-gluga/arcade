extends Node3D

const Vehicles = preload("res://scripts/vehicles.gd")
const Kit = preload("res://scripts/mesh.gd")
const RUBBER := Color("161423")
const FRAME := Color("282940")
const STEEL := Color("91a7bf")
const DARK := Color("10111b")
const RED := Color("ff2b0b")
const ICE := Color("befbff")
var paint_index: int
var chassis: Dictionary
var parts: Dictionary
var wheel_radius := .626
var wheels: Array[Node3D] = []
var body := Node3D.new()
var flames := Node3D.new()

func build(color: Color, material: Material, number: int, model: Dictionary, installed := {}):
	chassis = model
	parts = installed
	paint_index = number
	add_child(body)
	body.add_child(flames)
	var m := Kit.new()
	var axles := [-1.52,1.52]
	var width := 1.32
	match model.id:
		"razor":
			coupe(m,color)
			wheel_radius = .501
			axles = [-1.53,1.57]
			width = 1.26
		"bastion":
			armored(m,color)
			axles = [-1.64,.16,1.61]
			width = 1.34
		"ruckus": trophy(m,color,number)
		_:
			var design := preload("res://scripts/customs.gd").new()
			design.build(m,model.id,color)
			wheel_radius = design.radius
			width = design.width
			axles = design.axles
	if not parts.is_empty(): fit_parts(m)
	m.attach(body,material)
	var tire := wheel_mesh(material,color) if not axles.is_empty() else null
	for side in [-1,1]:
		for z in axles:
			var pivot := Node3D.new()
			pivot.position = Vector3(side*width,wheel_radius+.019,z)
			add_child(pivot)
			var wheel := MeshInstance3D.new()
			wheel.mesh = tire
			wheel.rotation.z = -side*PI/2
			wheel.scale = Vector3.ONE*(wheel_radius/.626)
			if chassis.id=="forge" and z<0:
				wheel.scale *= .73
				pivot.position.y = .49
			pivot.add_child(wheel)
			wheels.append(pivot)
	var fire := Kit.new()
	for side in [-1,1]:
		var at := Vector3(.68*side,.69,2.4)
		fire.rod(at,at+Vector3.BACK*1.33,.23,Color("16caff"),Kit.LAMP)
		fire.rod(at,at+Vector3.BACK*.95,.29,ICE,Kit.LAMP)
		fire.rod(at+Vector3.BACK,at+Vector3.BACK*2.2,.1,Color("27aaff"),Kit.LAMP)
	fire.attach(flames,material).cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF

	flames.visible = false

func fit_parts(m: Kit):
	# Mounts follow the hood, fenders and deck of each chassis. The parts
	# share the body surface, so a full build still draws as one body mesh.
	var low: bool = chassis.id=="razor"
	var tall: bool = chassis.id=="bastion"
	var hood := 1.86 if tall else (.91 if low else 1.38)
	var nose := -2.75 if tall else (-2.62 if low else -2.51)
	var rail := 1.68 if tall else (1.15 if low else 1.43)
	if chassis.has("weapon"):
		# Hood top, front bumper and fender height for the custom body.
		var mounts: Vector3 = {
			"rivet":Vector3(1.38,-2.57,1.57),"anvil":Vector3(2.49,-2.72,1.68),
			"skate":Vector3(1.34,-2.53,1.41),"polar":Vector3(1.65,-2.51,1.49),
			"mantis":Vector3(.92,-2.67,1.22),"hornet":Vector3(1.34,-2.42,1.52),
			"forge":Vector3(1.7,-2.67,1.46),"caldera":Vector3(2.1,-2.65,2.31),
			"vector":Vector3(.97,-2.6,1.31),"eclipse":Vector3(1.27,-2.52,1.54)
		}[chassis.id]
		hood = mounts.x
		nose = mounts.y
		rail = mounts.z
	var engine: int = parts.get("engine",0)
	var armor: int = parts.get("armor",0)
	var rockets: int = parts.get("rockets",0)
	var nitro: int = parts.get("nitro",0)
	var gold := Color("ff9824")
	var cyan := Color("00c3ff")
	if engine:
		var base := Vector3(0,hood,-1.76 if tall or low else -1.48)
		m.bevel(base+Vector3.UP*.105,Vector3(1.13,.48,.87),.12,.075,FRAME,Kit.METAL)
		m.bevel(base+Vector3.UP*.4,Vector3(1.21,.28,.84),.108,.055,STEEL,Kit.METAL)
		for j in [-1,0,1]:
			var port := base+Vector3(j*.36,.4,-.415)
			m.rod(port,port+Vector3.FORWARD*.095,.148,DARK)
			m.rod(port+Vector3.FORWARD*.096,port+Vector3.FORWARD*.118,.096,RED,Kit.LAMP)
			m.box(base+Vector3(.29*j,.55,0),Vector3(.122,.05,.56),FRAME)
		if engine==2:
			for side in [-1,1]:
				for j in [-1,0,1]:
					var a := base+Vector3(side*.58,.09,.27*j)
					var b := a+Vector3(side*.245,.47,0)
					m.rod(a,b,.096,STEEL)
					m.cylinder(b,.126,.13,gold,Kit.METAL)
					m.cylinder(b+Vector3.UP*.073,.081,.02,DARK)
	for side in [-1,1]:
		if armor:
			var bar := Vector3(0,rail-.78,nose)
			var corner := bar+Vector3(1.54*side,.19,.16)
			m.rod(bar,corner,.135,STEEL)
			m.rod(corner,corner+Vector3.BACK*.74,.135,STEEL)
			m.bevel(corner,Vector3(.4,.53,.38),.1,.06,FRAME,Kit.METAL)
			m.box(corner+Vector3(0,0,-.195),Vector3(.22,.29,.042),gold,Kit.LAMP)
			if armor==2:
				for end in [-1,1]:
					var guard := Vector3(side*(1.6 if tall else 1.45),rail,end*1.56)
					m.bevel(guard,Vector3(.52,.36,1.57),.12,.079,STEEL,Kit.METAL)
					for j in [-1,0,1]:
						m.box(guard+Vector3(0,.18,j*.32),Vector3(.3,.022,.15),FRAME)
				m.rod(bar+Vector3(side*.56,.035,0),bar+Vector3(side*.53,.61,.13),.107,STEEL)
		if rockets:
			var rack := Vector3(side*1.47,rail+.23,.71)
			m.bevel(rack,Vector3(.57,.48,1.43),.1,.05,FRAME,Kit.METAL)
			for j in rockets:
				var tube := rack+Vector3(0,.25+j*.39,0)
				m.rod(tube+Vector3.BACK*.72,tube+Vector3.FORWARD*.69,.226,STEEL)
				m.rod(tube+Vector3.FORWARD*.34,tube+Vector3.FORWARD*.52,.236,FRAME)
				m.rod(tube+Vector3.FORWARD*.68,tube+Vector3.FORWARD*.76,.198,DARK)
				m.rod(tube+Vector3.FORWARD*.76,tube+Vector3.FORWARD*.98,.138,RED,Kit.LAMP)
				m.rod(tube+Vector3.FORWARD*.98,tube+Vector3.FORWARD*1.08,.076,gold,Kit.LAMP)
		if nitro:
			var mount := Vector3(.41*side,rail+.34,1.52)
			m.cylinder(mount,.234,.83,FRAME,Kit.METAL)
			m.cylinder(mount+Vector3.UP*.18,.25,.48,cyan,Kit.LAMP)
			m.cylinder(mount+Vector3.UP*.47,.2,.12,STEEL,Kit.METAL)
			m.cylinder(mount+Vector3.UP*.57,.091,.09,ICE,Kit.LAMP)
			if nitro==2:
				var pipe := Vector3(side*.68,.69,2.29)
				m.rod(pipe,pipe+Vector3.BACK*.49,.298,STEEL)
				m.rod(pipe+Vector3.BACK*.48,pipe+Vector3.BACK*.54,.23,cyan,Kit.LAMP)
				m.rod(pipe+Vector3.BACK*.54,pipe+Vector3.BACK*.565,.161,DARK)
				m.rod(mount+Vector3.UP*.24,mount+Vector3.UP*.33,.265,FRAME)
				m.rod(Vector3(side*1.61,.29,-.78),Vector3(side*1.61,.29,.82),.072,cyan,Kit.LAMP)

func trophy(m: Kit,color: Color,number: int):
	# Chassis, front air dam and exposed rear differential.
	m.bevel(Vector3(0,.64,0),Vector3(2.48,.56,4.8),.37,.09,FRAME,Kit.METAL)
	m.bevel(Vector3(0,.97,0),Vector3(2.64,.67,4.57),.43,.18,color,Kit.PAINT)
	m.bevel(Vector3(0,1.22,-1.38),Vector3(2.27,.32,1.70),.26,.08,color,Kit.PAINT)
	m.box(Vector3(0,.87,-2.32),Vector3(1.32,.49,.14),DARK)
	for j in 4:
		m.box(Vector3(0,.68+.114*j,-2.405),Vector3(1.24,.041,.035),STEEL,Kit.METAL)
	m.bevel(Vector3(0,.53,-2.38),Vector3(2.45,.27,.34),.14,.05,STEEL,Kit.METAL)
	m.bevel(Vector3(0,.72,2.31),Vector3(2.48,.29,.27),.12,.065,STEEL,Kit.METAL)
	m.box(Vector3(0,1.06,2.25),Vector3(2.23,.36,.11),DARK)
	m.bevel(Vector3(0,1.39,1.59),Vector3(1.64,.19,1.2),.12,.05,FRAME,Kit.METAL)
	for j in 5:
		m.box(Vector3(0,1.48,1.17+j*.17),Vector3(1.34,.086,.08),STEEL,Kit.METAL)
	# Raked windscreen, black gasket, roll cage and roof.
	var sill := m.ring(Vector3(0,1.31,.15),2.38,2.31,.24)
	var upper := m.ring(Vector3(0,2.04,.26),1.92,1.37,.19)
	m.band(sill,upper,DARK,Kit.GLASS)
	for j in 8:
		m.rod(sill[j],upper[j],.061,color,Kit.PAINT)
	m.bevel(Vector3(0,2.066,.26),Vector3(2.07,.19,1.60),.21,.081,color,Kit.PAINT)
	for side in [-1,1]:
		# Twin stripe runs over the hood, roof and tail wing.
		m.box(Vector3(.205*side,2.166,.26),Vector3(.31,.014,1.42),DARK)
		m.box(Vector3(.205*side,1.381,-1.57),Vector3(.31,.012,1.05),DARK)
		m.box(Vector3(.91*side,1.024,-2.283),Vector3(.52,.24,.087),ICE,Kit.LAMP)
		m.box(Vector3(.77*side,1.09,2.322),Vector3(.65,.16,.041),RED,Kit.LAMP)
		m.box(Vector3(1.3*side,.62,.09),Vector3(.28,.19,1.75),STEEL,Kit.METAL)
		m.box(Vector3(1.32*side,1.11,.01),Vector3(.09,.23,1.89),DARK)
		m.box(Vector3(1.23*side,1.6,-.51),Vector3(.32,.17,.25),color,Kit.PAINT)
		for end in [-1,1]:
			m.bevel(Vector3(1.24*side,1.22,end*1.52),Vector3(.86,.43,1.62),.24,.11,color,Kit.PAINT)
			m.box(Vector3(1.5*side,1.24,end*1.52),Vector3(.21,.12,1.42),DARK)
		m.rod(Vector3(.68*side,1.03,2.16),Vector3(.68*side,.67,2.58),.21,FRAME)
		# Shoulder-mounted launch tubes above the rear arches.
		m.rod(Vector3(1.21*side,1.63,.95),Vector3(1.21*side,1.63,1.92),.22,STEEL)
		m.rod(Vector3(1.21*side,1.63,.936),Vector3(1.21*side,1.63,.91),.16,DARK)
		m.rod(Vector3(1.21*side,1.63,1.94),Vector3(1.21*side,1.63,1.97),.16,RED,Kit.LAMP)
		m.box(Vector3(.91*side,1.59,2.02),Vector3(.12,.69,.21),FRAME)
		m.bevel(Vector3(1.43*side,1.97,2.09),Vector3(.16,.44,.63),.06,.04,DARK)
	m.bevel(Vector3(0,1.97,2.09),Vector3(2.86,.16,.55),.09,.05,color,Kit.PAINT)
	m.box(Vector3(0,2.052,2.08),Vector3(.78,.01,.43),DARK)
	if number % 2 == 0:
		m.bevel(Vector3(0,1.51,-1.43),Vector3(.93,.26,.78),.08,.055,STEEL,Kit.METAL)
		m.box(Vector3(0,1.51,-1.83),Vector3(.72,.13,.04),DARK)
	else:
		for i in 4:
			m.box(Vector3(0,1.41,-1.19-i*.19),Vector3(1.31,.08,.09),FRAME)
	# Checker tags, hood scoop strakes and fasteners pick up the rim light.
	for side in [-1,1]:
		for i in 3:
			m.box(Vector3(side*.76,1.39,-1.32-i*.24),Vector3(.31,.035,.104),FRAME,Kit.METAL)
			m.box(Vector3(side*.73,2.17,-.12+i*.24),Vector3(.19,.025,.091),DARK)
		m.box(Vector3(side*1.06,.97,2.35),Vector3(.077,.15,.08),RED,Kit.LAMP)
		m.rod(Vector3(side*.68,.67,2.58),Vector3(side*.68,.661,2.605),.143,DARK)
	if number%2==0:
		for i in 4:
			m.box(Vector3(.24-i*.16,1.644,-1.43),Vector3(.074,.04,.54),FRAME,Kit.METAL)

func coupe(m: Kit, color: Color):
	# A low nose, flared haunches, a long glass canopy and a flat carbon wing.
	var floor_panel := m.ring(Vector3(0,.26,0),3.06,5.12,.57)
	var belt := m.ring(Vector3(0,.67,0),3.02,5.06,.53)
	var deck := m.ring(Vector3(0,1.01,.42),2.66,3.84,.38)
	m.band(floor_panel,belt,FRAME,Kit.METAL)
	m.band(belt,deck,color,Kit.PAINT)
	m.cap(deck,color,Kit.PAINT)
	m.bevel(Vector3(0,.27,-2.18),Vector3(3.06,.13,1.05),.46,.045,DARK)
	m.bevel(Vector3(0,.58,-2.39),Vector3(2.62,.2,.43),.16,.066,color,Kit.PAINT)
	m.bevel(Vector3(0,.43,-2.53),Vector3(1.29,.21,.17),.07,.035,DARK)
	var sill := m.ring(Vector3(0,1.015,.05),2.23,3.02,.39)
	var roof := m.ring(Vector3(0,1.59,.26),1.47,1.27,.24)
	m.band(sill,roof,DARK,Kit.GLASS)
	m.cap(roof,DARK)
	m.bevel(Vector3(0,1.595,.26),Vector3(1.5,.084,1.29),.25,.035,FRAME,Kit.METAL)
	m.bevel(Vector3(0,1.64,.26),Vector3(.25,.025,1.21),.04,.008,color,Kit.PAINT)
	m.box(Vector3(0,.66,2.49),Vector3(1.94,.48,.13),DARK)
	for side in [-1,1]:
		# Sloping fenders, raised running lights and a contrasting hood slash.
		m.xf = Transform3D(Basis(Vector3.RIGHT,-.195),Vector3(0,.9,-1.71))
		m.bevel(Vector3(side*1.14,0,.02),Vector3(.78,.31,1.63),.26,.1,color,Kit.PAINT)
		m.xf = Transform3D(Basis(Vector3.RIGHT,-.319),Vector3(0,.855,-2.0))
		m.box(Vector3(side*.39,0,0),Vector3(.195,.022,1.01),Color("fff3dd"),Kit.PAINT)
		m.xf = Transform3D(Basis(Vector3.RIGHT,-.195),Vector3(0,.9,-1.71))
		for j in 3:
			m.box(Vector3(side*1.17,.157,-.12+j*.14),Vector3(.41,.029,.072),DARK)
		m.xf = Transform3D.IDENTITY
		m.rod(Vector3(side*.68,.74,-2.49),Vector3(side*1.33,.9,-2.29),.074,ICE,Kit.LAMP)
		m.rod(sill[2 if side>0 else 7],roof[2 if side>0 else 7],.05,color,Kit.PAINT)
		m.rod(sill[3 if side>0 else 6],roof[3 if side>0 else 6],.088,color,Kit.PAINT)
		m.bevel(Vector3(side*1.23,.95,1.54),Vector3(.78,.41,1.79),.27,.1,color,Kit.PAINT)
		m.bevel(Vector3(side*1.47,.39,0),Vector3(.22,.18,2.3),.1,.05,color,Kit.PAINT)
		m.bevel(Vector3(side*1.45,.84,.48),Vector3(.15,.39,.7),.05,.043,DARK)
		m.box(Vector3(side*1.5,.68,-.24),Vector3(.06,.115,1.14),Color("fff3dd"))
		m.bevel(Vector3(side*1.18,1.25,-.65),Vector3(.38,.12,.23),.08,.035,DARK)
		m.box(Vector3(side*.95,1.3,2.06),Vector3(.094,.55,.24),FRAME)
		m.bevel(Vector3(side*1.53,1.63,2.08),Vector3(.14,.39,.76),.057,.044,color,Kit.PAINT)
		m.rod(Vector3(side*.68,.69,2.25),Vector3(side*.68,.69,2.62),.21,STEEL)
		m.rod(Vector3(side*.68,.69,2.62),Vector3(side*.68,.69,2.65),.157,DARK)
		m.box(Vector3(side*.54,.945,2.37),Vector3(.9,.105,.11),RED,Kit.LAMP)
	for j in 5:
		m.box(Vector3(0,1.057,1.55+j*.15),Vector3(1.43,.072,.088),FRAME,Kit.METAL)
	m.bevel(Vector3(0,1.53,2.14),Vector3(3.06,.114,.49),.14,.042,DARK)
	m.box(Vector3(0,1.595,2.31),Vector3(2.76,.02,.083),color,Kit.PAINT)

func armored(m: Kit, color: Color):
	# Short, tall cab, segmented armored skirts, six tires and a V-shaped mine plow.
	m.bevel(Vector3(0,.79,0),Vector3(2.47,.86,4.62),.29,.14,FRAME,Kit.METAL)
	m.bevel(Vector3(0,1.37,0),Vector3(2.72,.8,4.62),.29,.21,color,Kit.PAINT)
	m.bevel(Vector3(0,1.74,-1.71),Vector3(2.41,.25,.97),.16,.081,FRAME,Kit.METAL)
	m.box(Vector3(0,1.21,-2.3),Vector3(1.78,.57,.11),DARK)
	for j in 8:
		m.box(Vector3(-.73+.21*j,1.21,-2.365),Vector3(.105,.48,.063),STEEL,Kit.METAL)
	var sill := m.ring(Vector3(0,1.74,-.4),2.6,2.21,.37)
	var brow := m.ring(Vector3(0,2.36,-.29),2.27,1.53,.23)
	m.band(sill,brow,DARK,Kit.GLASS)
	for i in 8: m.rod(sill[i],brow[i],.099,FRAME)
	m.rod(Vector3(0,1.76,-1.51),Vector3(0,2.37,-1.068),.075,STEEL)
	m.bevel(Vector3(0,2.39,-.29),Vector3(2.54,.22,1.91),.24,.07,color,Kit.PAINT)
	m.cylinder(Vector3(0,2.53,-.22),.67,.113,FRAME,Kit.METAL)
	m.cylinder(Vector3(0,2.6,-.22),.53,.093,STEEL,Kit.METAL)
	m.cylinder(Vector3(0,2.663,-.22),.407,.085,FRAME)
	m.box(Vector3(0,2.71,-.22),Vector3(.54,.061,.127),color,Kit.PAINT)
	m.bevel(Vector3(0,1.79,1.42),Vector3(1.5,.46,1.55),.19,.085,FRAME,Kit.METAL)
	for j in 5:
		m.box(Vector3(0,2.015,.94+j*.227),Vector3(1.19,.084,.119),STEEL,Kit.METAL)
	m.box(Vector3(0,1.16,2.27),Vector3(2.47,.6,.16),FRAME)
	m.bevel(Vector3(0,.71,2.33),Vector3(2.81,.28,.32),.11,.068,STEEL,Kit.METAL)
	for side in [-1,1]:
		# Split blade and raised steel teeth.
		m.xf = Transform3D(Basis(Vector3.UP,-side*.23),Vector3(side*.81,.77,-2.51))
		m.bevel(Vector3.ZERO,Vector3(1.67,.85,.33),.14,.065,FRAME,Kit.METAL)
		m.box(Vector3(0,-.27,-.174),Vector3(1.68,.18,.07),STEEL,Kit.METAL)
		m.box(Vector3(0,.4,0),Vector3(1.58,.11,.25),color,Kit.PAINT)
		for j in 4:
			m.box(Vector3(-.58+j*.39,.05,-.179),Vector3(.16,.33,.057),Color("ff9816"),Kit.LAMP)
		m.xf = Transform3D.IDENTITY
		m.box(Vector3(side*1.04,1.41,-2.27),Vector3(.48,.19,.15),ICE,Kit.LAMP)
		for z in [-1.58,.10,1.62]:
			m.bevel(Vector3(side*1.42,1.4,z),Vector3(.82,.45,1.41),.196,.09,FRAME,Kit.METAL)
			m.bevel(Vector3(side*1.45,1.61,z),Vector3(.75,.15,1.28),.135,.049,color,Kit.PAINT)
			m.box(Vector3(side*1.5,1.702,z),Vector3(.42,.055,.23),FRAME)
		m.rod(Vector3(side*.94,2.29,.09),Vector3(side*1.21,1.68,1.67),.105,STEEL)
		m.rod(Vector3(side*.98,2.56,-.85),Vector3(side*.98,2.56,.29),.077,FRAME)
		for j in 3:
			m.box(Vector3(side*(.26+j*.26),2.4,-1.24),Vector3(.184,.144,.085),ICE,Kit.LAMP)
		var stack := Vector3(side*1.067,1.83,1.67)
		m.cylinder(stack,.3,.72,FRAME,Kit.METAL)
		m.cylinder(stack+Vector3.UP*.43,.265,.36,STEEL,Kit.METAL)
		m.cylinder(stack+Vector3.UP*.613,.186,.028,DARK)
		m.box(Vector3(side*.92,1.29,2.368),Vector3(.48,.17,.066),RED,Kit.LAMP)
		m.rod(Vector3(side*.68,.69,2.34),Vector3(side*.68,.69,2.57),.179,DARK)

func wheel_mesh(material: Material, color: Color) -> ArrayMesh:
	var m := Kit.new()
	var tires: int = parts.get("tires",0)
	m.cylinder(Vector3.ZERO,.626,.73,RUBBER,Kit.MATTE,20)
	m.cylinder(Vector3(0,.37,0),.51,.047,FRAME,Kit.METAL,20)
	m.cylinder(Vector3(0,.4,0),.412,.059,STEEL,Kit.METAL,20)
	m.cylinder(Vector3(0,.442,0),.344,.045,DARK,Kit.MATTE,16)
	m.cylinder(Vector3(0,.488,0),.125,.13,color,Kit.PAINT)
	if tires:
		var rim := Color("fff4df") if tires==1 else Color("ff9a10")
		m.cylinder(Vector3(0,.481,0),.503,.048,rim,Kit.LAMP,20)
		m.cylinder(Vector3(0,.51,0),.383,.035,DARK,Kit.MATTE,20)
		for i in 6:
			m.xf = Transform3D(Basis(Vector3.UP,i*TAU/6),Vector3.ZERO)
			m.box(Vector3(0,.538,.222),Vector3(.092,.057,.32),rim,Kit.METAL)
		m.xf = Transform3D.IDENTITY
		m.cylinder(Vector3(0,.58,0),.164,.084,STEEL,Kit.METAL)
	for i in 16:
		m.xf = Transform3D(Basis(Vector3.UP,TAU*i/16),Vector3.ZERO)
		m.box(Vector3(0,0,.618),Vector3(.14,.76,.056),Color("272735"))
		if i%2==0: m.box(Vector3(0,.473,.237),Vector3(.084,.061,.242),STEEL,Kit.METAL)
	return m.bake(material)

func pose(c: Dictionary,time: float):
	rotation.y = -c.yaw - c.spin*TAU/0.78
	position.y = c.air
	body.position.y = 0.032*sin(time*19+c.id)*c.speed/28
	if wheels.is_empty(): body.position.y += .15+.1*sin(time*4)
	body.rotation.z = -c.roll
	body.rotation.x = c.vy*.024 + (0.06 if c.boost else -0.048 if c.slide else 0.0)
	flames.visible = c.boost>0
	flames.scale.z = 1.02+.07*sin(time*67)+c.exit_grip*.9
	var front_angle: float = c.yaw-c.slip if c.drift_side else -c.yaw*.65
	for wheel in wheels:
		wheel.rotation = Vector3(-c.s/wheel_radius,front_angle if wheel.position.z<0 else 0.0,0)
