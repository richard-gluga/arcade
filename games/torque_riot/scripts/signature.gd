extends RefCounted
## Silhouettes shared by race models and the pre-race spotlights.
const Kit=preload("res://scripts/mesh.gd")
const INK=Color("111428")
const IRON=Color("555e76")
const LIGHT=Color("f7ffda")
const HUES=[Color("ff8a1a"),Color("69ecff"),Color("b1fa1d"),Color("ff4021"),Color("ec67ff")]
const QUOTES=[
	"You brought a coupe to a scrap yard?",
	"Those skid marks? Last year’s champion.",
	"My garden eats chrome.",
	"Stay close. I like the smell of rubber.",
	"Out here even your shadow falls behind."
]
const ANSWERS=["Save me a place on that wall.","I’m charging you for the tow.","I know a shorter way.","I cut the red wire. Probably."]

static func body(m: Kit,index: int):
	var tint: Color=HUES[index]
	for side in [-1,1]:
		var foot:=Vector3(side*1.36,1.28,.7)
		match index:
			0:
				m.bevel(Vector3(side*.94,.78,-2.96),Vector3(2.12,1.26,.46),.14,.1,tint)
				m.box(Vector3(side*.96,.33,-3.18),Vector3(2,.23,.4),IRON)
				m.rod(foot,foot+Vector3.UP*1.83,.21,INK)
				for i in 3:
					m.box(Vector3(side*(.36+i*.55),.76,-3.21),Vector3(.25,.78,.06),INK)
			1:
				for k in 4:
					var a:=foot-Vector3.BACK*(k-1)*.84
					var b:=a+Vector3(side*.52,2.4-k*.36,.93)
					m.band(m.circle(a,.45,5),m.circle(b,.026,5),tint,Kit.GLASS)
					m.rod(a,b,.045,LIGHT,Kit.LAMP)
			2:
				for i in 3:
					var a:=foot-Vector3.BACK*i*.77
					var tip:=a+Vector3(side*(.78-.11*i),1.23,-1.17)
					m.rod(a,tip,.16,tint,Kit.PAINT)
					m.rod(tip,tip+Vector3(-side*.41,.42,-.36),.105,Color("fc368d"),Kit.LAMP)
			3:
				for j in 3:
					var a:=foot-Vector3.BACK*(j-1)*.78
					var end:=a+Vector3(side*.38,1.7-j*.22,.48)
					m.rod(a,end,.27,INK)
					m.rod(end,end+Vector3.UP*.3,.24,tint,Kit.LAMP)
					m.rod(end+Vector3.UP*.3,end+Vector3.UP*.34,.16,LIGHT,Kit.LAMP)
			4:
				m.rod(foot,foot+Vector3(side*1.06,.68,1.92),.19,tint,Kit.LAMP)
				for j in (9 if side==1 else 0):
					var a:=TAU*j/9
					var b:=TAU*(j+1)/9
					var center:=Vector3(0,2.55,1.8)
					m.rod(center+Vector3(cos(a),sin(a),0)*1.23,center+Vector3(cos(b),sin(b),0)*1.23,.105,tint,Kit.LAMP)
				m.bevel(Vector3(side*1.95,1.36,1.18),Vector3(.61,.61,3.4),.23,.12,INK)

static func obstacle(world: int,mat: Material) -> MeshInstance3D:
	var m:=Kit.new()
	var col: Color=HUES[world]
	# Bright moving contact patch and striped bounding corners.
	for j in [-1,1]:
		m.box(Vector3(0,.11,j*1.34),Vector3(3.7,.09,.19),col,Kit.LAMP)
		m.box(Vector3(j*1.74,.11,0),Vector3(.18,.08,2.52),Color("ff4517"),Kit.LAMP)
	match world:
		0:
			m.bevel(Vector3(0,.74,0),Vector3(3.2,1.43,2.1),.38,.21,IRON)
			for j in 5:
				m.box(Vector3(-1.15+.57*j,.78,1.07),Vector3(.31,.89,.1),col,Kit.LAMP)
		1:
			for j in 7:
				var v:= Vector3(1.4*cos(j*2.8),.12,.82*sin(j*2.8))
				m.band(m.circle(v,.5,5),m.circle(v+Vector3(.18,1+.22*j,.2),.026,5),col,Kit.GLASS)
		2:
			for j in 8:
				var v:=Vector3(1.52*cos(j*.785),1.37,1.22*sin(j*.785))
				m.rod(Vector3.ZERO,v,.21,col)
				m.cylinder(v,.42,.47,Color("ff428c"),Kit.PAINT,6)
			m.cylinder(Vector3.UP*.81,.7,1.44,INK)
		3:
			for j in 5:
				m.cylinder(Vector3.UP*(.22+j*.32),1.55-.26*j,.33,Color("ffb935") if j%2 else col,Kit.LAMP,8)
		4:
			for j in 4:
				m.box(Vector3(-1.25+j*.84,.94,0),Vector3(.18,1.82,.18),col,Kit.LAMP)
			m.box(Vector3(0,1.9,0),Vector3(3.34,.16,.24),LIGHT,Kit.LAMP)
	var node:=MeshInstance3D.new()
	node.mesh=m.bake(mat)
	return node
