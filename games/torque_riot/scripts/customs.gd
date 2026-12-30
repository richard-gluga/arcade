extends RefCounted
## Hand-built planet chassis. Local -Z faces the front of the car.
const Kit = preload("res://scripts/mesh.gd")
const INK := Color("151529")
const BLACK := Color("0c0f1b")
const IRON := Color("484861")
const STEEL := Color("adbcd4")
const WHITE := Color("f6f7ff")
const RED := Color("ff240c")
const GOLD := Color("ff8e17")
const CYAN := Color("44ecff")
const PAINT := Kit.PAINT
const METAL := Kit.METAL
const LAMP := Kit.LAMP
var m: Kit
var color: Color
var radius := .56
var width := 1.34
var axles := [-1.56,1.56]

func build(mesh: Kit, id: String, paint: Color):
	m = mesh
	color = paint
	match id:
		"rivet": buggy()
		"anvil": hauler()
		"skate": sled()
		"polar": crawler()
		"mantis": formula()
		"hornet": fans()
		"forge": hotrod()
		"caldera": monster()
		"vector": delta()
		"eclipse": orbital()

func shell(x: float, y: float, z: float, w: float, h: float, d: float, tint: Color, bevel := .13, finish := PAINT):
	m.bevel(Vector3(x,y,z),Vector3(w,h,d),minf(bevel,minf(w,d)*.45),minf(.11,h*.32),tint,finish)

func bar(a: Vector3, b: Vector3, size: float, tint: Color, finish := METAL):
	m.rod(a,b,size,tint,finish)

func canopy(y: float,z: float,w: float,h: float,d: float,roof: float,rake: float,cage: Color):
	var bottom := m.ring(Vector3(0,y,z),w,d,.21)
	var top := m.ring(Vector3(0,y+h,z+rake),w*.78,roof,.15)
	m.band(bottom,top,BLACK,Kit.GLASS)
	m.cap(top,INK)
	for i in [0,1,3,6]: bar(bottom[i],top[i],.063,cage)
	shell(0,y+h,z+rake,w*.82,.13,roof,cage)

func buggy():
	radius = .718
	width = 1.33
	shell(0,.67,0,1.68,.47,4.41,INK,.38,METAL)
	shell(0,1.07,-.3,1.84,.66,3.7,color,.42)
	shell(0,1.16,-1.72,1.31,.43,1.19,color)
	canopy(1.38,-.05,1.87,.82,2.21,1.11,.23,INK)
	shell(0,2.26,.19,1.57,.16,1.12,color)
	shell(0,1.05,1.79,2.0,.45,1.07,color)
	# Spare tire, exposed control arms and four roof spots.
	m.cylinder(Vector3(0,1.51,1.67),.63,.48,BLACK,Kit.MATTE,16)
	m.cylinder(Vector3(0,1.76,1.67),.46,.045,STEEL,METAL)
	m.cylinder(Vector3(0,1.79,1.67),.3,.05,INK)
	for side in [-1,1]:
		var x: float = side*.98
		for end in [-1,1]:
			bar(Vector3(.38*side,.7,end*.82),Vector3(x*1.31,.69,end*1.56),.1,STEEL)
			bar(Vector3(.51*side,1.28,end*1.15),Vector3(x,.8,end*1.58),.118,GOLD)
		bar(Vector3(side*.7,2.21,.53),Vector3(x,1.25,1.92),.082,color,PAINT)
		bar(Vector3(x,.77,-1.12),Vector3(x,.77,1.2),.107,STEEL)
		bar(Vector3(x,1.1,-.65),Vector3(x,1.1,.9),.11,color,PAINT)
		bar(Vector3(x,.77,-.91),Vector3(x,1.1,.52),.059,INK)
		bar(Vector3(0,.7,-2.58),Vector3(x,.74,-2.07),.106,STEEL)
		bar(Vector3(side*.55,1.33,-1.19),Vector3(side*.55,1.33,-2.31),.195,INK)
		bar(Vector3(side*.55,1.33,-1.8),Vector3(side*.55,1.33,-2.26),.206,STEEL)
		bar(Vector3(side*.55,1.33,-2.3),Vector3(side*.55,1.33,-2.38),.128,GOLD,LAMP)
		shell(side*.65,1.09,2.33,.43,.16,.1,RED,.04,LAMP)
		for j in 2:
			var p := Vector3(side*(.19+j*.37),2.32,-.39)
			bar(p,p+Vector3.FORWARD*.2,.18,INK)
			bar(p+Vector3.FORWARD*.2,p+Vector3.FORWARD*.23,.14,WHITE,LAMP)

func hauler():
	# Eight wheels, cab-over glass and a recessed mortar in the tipping bed.
	radius = .52
	axles = [-1.79,-.61,.61,1.79]
	shell(0,.76,0,2.59,.75,4.95,INK)
	shell(0,1.32,-1.37,2.98,.58,2.26,color,.23)
	canopy(1.58,-1.35,2.79,.86,2.12,1.62,.13,color)
	shell(0,2.45,-1.39,2.92,.22,1.86,color)
	shell(0,1.36,.98,3.32,.59,2.8,IRON)
	shell(0,1.02,-2.53,3.2,.58,.31,STEEL)
	shell(0,1.36,-2.52,1.72,.45,.12,BLACK)
	for j in 7: shell((j-3)*.21,1.36,-2.59,.071,.39,.05,STEEL)
	for side in [-1,1]:
		shell(side*1.54,1.22,0,.52,.34,4.82,INK)
		shell(side*1.45,1.94,1.1,.48,.94,2.85,color)
		shell(side*1.45,2.45,1.09,.58,.14,2.98,STEEL)
		for j in 4: shell(side*1.69,1.96,.07+j*.65,.12,.87,.18,INK)
		shell(side*1.13,1.39,-2.5,.45,.18,.11,WHITE,.05,LAMP)
		shell(side*.78,2.61,-1.43,.19,.12,1.6,INK)
		m.cylinder(Vector3(side*1.04,2.65,-.7),.16,.24,GOLD,LAMP)
	shell(0,1.83,2.27,3.25,.92,.35,color)
	for i in 3:
		m.cylinder(Vector3(0,1.85+.24*i,1.04),1.03-.14*i,.42,[INK,STEEL,INK][i],METAL)
	m.cylinder(Vector3(0,2.55,1.04),.56,.1,RED,LAMP)
	m.cylinder(Vector3(0,2.63,1.04),.37,.11,BLACK)

func sled():
	# Wide, upswept ice runners with a narrow driving pod.
	axles = [1.42]
	radius = .73
	width = 1.09
	shell(0,.79,-.1,1.25,.57,4.77,IRON)
	shell(0,1.09,-.14,1.58,.48,4.5,color,.41)
	canopy(1.31,.18,1.61,.71,2.57,.99,.46,INK)
	shell(0,2.07,.64,.73,.1,.77,WHITE)
	shell(0,1.53,1.86,2.72,.24,.99,color)
	for side in [-1,1]:
		var x: float = 1.29*side
		shell(x,.26,-1.12,.65,.32,2.45,INK)
		shell(x,.44,-1.12,.6,.18,2.36,color)
		bar(Vector3(x,.38,-2.26),Vector3(x,.68,-2.66),.19,CYAN,LAMP)
		bar(Vector3(x,.41,-1.79),Vector3(.41*side,1.11,-1.21),.11,STEEL)
		bar(Vector3(x,.41,-.62),Vector3(.41*side,1.11,-.85),.11,STEEL)
		bar(Vector3(x,.61,-1.61),Vector3(x,.61,-.38),.088,CYAN,LAMP)
		shell(side*.82,1.21,-.59,.21,.31,2.1,WHITE)
		shell(side*1.13,1.73,1.72,.13,.63,1.47,CYAN,.04,LAMP)
		shell(side*.73,1.53,2.37,.58,.16,.14,RED,.03,LAMP)
	for j in 4: shell(0,1.35,-2.13+.26*j,.86-.1*j,.08,.12,CYAN,.035,LAMP)

func crawler():
	# Caterpillar belts with visible road wheels and a long recoil sleeve.
	radius = .435
	width = 1.48
	axles = [-1.83,-.915,0,.915,1.83]
	shell(0,.92,0,2.57,1.22,4.63,color,.45)
	shell(0,1.49,-.94,2.25,.41,2.39,WHITE,.36)
	shell(0,1.71,-.94,2.06,.14,1.22,BLACK,.21,Kit.GLASS)
	for side in [-1,1]:
		var x: float = 1.32*side
		shell(x,.6,0,.93,1.19,4.81,INK)
		shell(x,1.28,0,.88,.23,4.57,color)
		for i in 13:
			shell(x,1.43,i*.34-2.04,.86,.08,.137,IRON)
		shell(x,.61,-2.39,.79,.17,.12,CYAN,.04,LAMP)
		shell(x,.83,2.37,.79,.19,.12,RED,.04,LAMP)
		shell(side*.93,1.95,.91,.33,.48,2.08,WHITE)
	m.cylinder(Vector3(0,1.72,.79),1.07,.26,IRON,METAL)
	shell(0,2.06,.79,1.95,.65,1.98,color,.44)
	m.cylinder(Vector3(0,2.43,.93),.5,.11,INK,METAL)
	m.cylinder(Vector3(0,2.51,.93),.29,.1,CYAN,LAMP)
	bar(Vector3(0,2.13,.22),Vector3(0,2.15,-2.49),.21,STEEL)
	for z in [-.84,-1.41,-2.3]: bar(Vector3(0,2.13,z),Vector3(0,2.14,z-.35),.265,INK)
	bar(Vector3(0,2.13,-2.6),Vector3(0,2.13,-2.7),.17,CYAN,LAMP)

func formula():
	# Exposed wishbones, needle nose and stepped front and back aerofoils.
	radius = .55
	axles = [-1.36,1.46]
	shell(0,.44,0,1.2,.37,4.83,INK)
	shell(0,.75,.29,1.58,.61,3.59,color,.39)
	shell(0,.68,-1.69,.64,.5,2.01,color)
	shell(0,.96,-1.85,.19,.06,1.47,WHITE)
	shell(0,.35,-2.34,3.45,.24,.76,color)
	shell(0,1.56,2.09,3.42,.18,.83,color)
	shell(0,1.66,2.13,2.91,.04,.24,INK)
	canopy(1.03,.03,1.32,.46,1.99,.89,.17,INK)
	shell(0,1.41,.95,.73,.66,.89,color)
	for side in [-1,1]:
		for end in [-1,1]:
			shell(side*1.58,1.55 if end>0 else .45,2.09 if end>0 else -2.34,.24,.65,.97,INK)
			bar(Vector3(0,.59,end*1.05),Vector3(side*1.34,.63,end*1.4),.082,STEEL)
		bar(Vector3(side*.55,.6,1.56),Vector3(side*.89,1.56,2.08),.09,IRON)
		shell(side*1.04,.79,.2,.97,.65,1.68,color,.3)
		shell(side*1.11,.88,-.61,.58,.31,.18,INK)
		for j in 3: shell(side*1.12,1.14,.12+j*.24,.46,.055,.114,Color("54ff6f"),.02,LAMP)

func fans():
	axles = []
	shell(0,.72,0,1.6,.53,4.91,INK,.55)
	shell(0,1.07,0,1.72,.58,4.54,color,.57)
	canopy(1.3,-.42,1.67,.64,2.48,1.29,.16,BLACK)
	for i in 4: shell(0,1.37,.94+i*.31,1.37-.18*i,.16,.15,BLACK)
	for side in [-1,1]:
		for end in [-1,1]:
			var hub := Vector3(1.29*side,1.1,1.49*end)
			bar(Vector3(0,.69,end*.51),hub,.22,IRON)
			m.cylinder(hub,.84,.72,INK,METAL,16)
			m.cylinder(hub+Vector3.UP*.29,.86,.25,color,PAINT,16)
			m.cylinder(hub+Vector3.UP*.43,.68,.05,BLACK,Kit.MATTE,16)
			m.cylinder(hub+Vector3.UP*.47,.27,.14,Color("eeff58"),LAMP)
			m.cylinder(hub-Vector3.UP*.41,.62,.14,CYAN,LAMP)
			for i in 8:
				m.xf = Transform3D(Basis(Vector3.UP,TAU*i/8),hub)
				m.box(Vector3(.06,.48,.45),Vector3(.115,.05,.37),STEEL,METAL)
			m.xf = Transform3D.IDENTITY
		shell(side*.81,1.09,-.09,.44,.55,1.44,color)
		for j in 3: shell(side*.94,1.37,.29-.35*j,.26,.13,.16,Color("eeff58"),.05,LAMP)

func hotrod():
	# Chopped roof, tall radiator and eight flared exhaust pipes.
	radius = .647
	width = 1.21
	axles = [-1.82,1.47]
	shell(0,.65,0,1.53,.49,4.93,INK)
	shell(0,1.05,.8,2.32,.84,3.1,color,.39)
	canopy(1.45,.77,2.17,.65,2.14,1.37,.05,color)
	shell(0,1.15,-1.34,1.26,.94,2.23,IRON)
	shell(0,1.29,-2.36,1.11,1.26,.32,STEEL)
	shell(0,1.29,-2.54,.92,1.06,.09,BLACK)
	for i in 5: shell((i-2)*.152,1.27,-2.61,.05,.93,.061,GOLD,.02,LAMP)
	for i in 5: shell(0,1.68,-.73-i*.29,.94,.17,.13,STEEL)
	for side in [-1,1]:
		shell(side*.34,2.18,.8,.27,.06,1.38,INK)
		shell(side*1.17,1.29,1.44,.84,.51,1.92,color,.31)
		bar(Vector3(.76*side,1.03,-2.02),Vector3(.76*side,1.03,-2.34),.19,WHITE,LAMP)
		bar(Vector3(.73*side,1.12,2.2),Vector3(.73*side,1.12,2.39),.14,RED,LAMP)
		for j in 4:
			var a := Vector3(side*.59,1.24,-1.86+j*.36)
			var b := a+Vector3(side*.42,.61,.18)
			bar(a,b,.153,STEEL)
			bar(b,b+Vector3.UP*.072,.17,INK)
			bar(b,b+Vector3.UP*.083,.112,RED,LAMP)

func monster():
	radius = .943
	width = 1.36
	axles = [-1.46,1.46]
	shell(0,1.18,0,1.59,.66,4.38,INK)
	shell(0,1.76,0,2.42,.72,4.74,color,.31)
	canopy(2.05,.24,2.32,.71,2.14,1.48,.12,INK)
	shell(0,2.84,.36,1.93,.12,1.51,color)
	shell(0,1.69,-2.39,1.8,.55,.19,BLACK)
	shell(0,1.21,-2.31,2.85,.3,.56,STEEL)
	for i in 6:
		shell((i-2.5)*.24,1.66,-2.5,.12,.42,.095,RED,.04,LAMP)
	for side in [-1,1]:
		for end in [-1,1]:
			shell(side*1.21,2.09,1.44*end,.98,.34,1.97,INK,.25)
			shell(side*1.29,2.27,1.44*end,.73,.17,1.54,color)
			bar(Vector3(side*.57,.89,.35*end),Vector3(side*1.16,1.61,1.49*end),.117,RED)
		shell(side*.99,1.78,-2.35,.41,.24,.17,WHITE,.05,LAMP)
		shell(side*.73,1.78,2.35,.58,.24,.17,RED,.05,LAMP)
		for i in 3: shell(side*.49,2.929,.01+i*.33,.47,.06,.18,BLACK)
		m.cylinder(Vector3(side*.77,2.21,1.88),.32,.51,IRON,METAL)
		m.cylinder(Vector3(side*.77,2.49,1.88),.27,.11,RED,LAMP)

func delta():
	# Swept forward nacelles around a deep split nose.
	axles = []
	shell(0,.72,.21,1.87,.53,4.2,INK,.67)
	shell(0,1.11,.41,2.09,.48,3.48,color,.68)
	canopy(1.28,.22,1.63,.53,2.46,.96,.27,INK)
	for side in [-1,1]:
		m.xf = Transform3D(Basis(Vector3.UP,side*.215),Vector3(side*1.13,1,-.12))
		shell(0,-.28,0,.82,.49,5.23,INK,.39)
		shell(0,.09,0,.76,.34,5.21,color,.33)
		shell(0,.27,-1.16,.21,.09,2.5,CYAN,.043,LAMP)
		shell(0,-.56,.24,.74,.114,3.69,CYAN,.051,LAMP)
		shell(0,.29,1.49,.27,.23,1.75,WHITE)
		m.xf *= Transform3D(Basis(Vector3.RIGHT,-.55),Vector3(0,.68,1.65))
		shell(0,0,0,.23,.67,1.49,INK)
		shell(0,.38,0,.24,.12,1.45,CYAN,.05,LAMP)
		m.xf = Transform3D.IDENTITY
		for i in 4: shell(side*.44,1.38,1.48+i*.17,.47,.06,.097,BLACK)
		bar(Vector3(side*.65,.96,1.97),Vector3(side*.65,.96,2.36),.35,IRON)
		bar(Vector3(side*.65,.96,2.36),Vector3(side*.65,.96,2.41),.24,CYAN,LAMP)

func orbital():
	# Twin split annular drives, a suspended cockpit and a luminous reactor.
	axles = []
	var glow := Color("ff65fa")
	shell(0,.75,0,1.96,.63,4.72,INK,.82)
	shell(0,1.05,0,1.82,.51,4.61,color,.77)
	for i in 6:
		var r: float = sqrt(1.0-pow(i/6.0,2))
		m.cylinder(Vector3(0,1.29+i*.155,-.23),r,.18,INK,Kit.GLASS,20)
	m.cylinder(Vector3(0,1.13,1.51),.74,.56,IRON,METAL,20)
	m.cylinder(Vector3(0,1.43,1.51),.61,.1,glow,LAMP,20)
	m.cylinder(Vector3(0,1.49,1.51),.44,.12,BLACK,Kit.MATTE,20)
	m.cylinder(Vector3(0,1.56,1.51),.26,.14,WHITE,LAMP,16)
	for side in [-1,1]:
		var last := Vector3.ZERO
		for i in 13:
			var angle := lerpf(-1.41,1.41,i/12.0)
			var p := Vector3(side*(.18+1.39*cos(angle)),1.12+.31*sin(angle),2.19*sin(angle))
			if i:
				bar(last,p,.473,color,PAINT)
				bar(last+Vector3.UP*.435,p+Vector3.UP*.435,.129,INK)
				bar(last+Vector3.UP*.491,p+Vector3.UP*.491,.077,glow,LAMP)
				bar(last-Vector3.UP*.44,p-Vector3.UP*.44,.144,glow,LAMP)
			last = p
		shell(.87*side,1.02,.01,.94,.53,1.12,IRON)
		bar(Vector3(.44*side,.85,-2.09),Vector3(.44*side,.85,-2.5),.26,WHITE,LAMP)
