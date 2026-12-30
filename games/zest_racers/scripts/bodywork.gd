extends RefCounted
## Each body is one painted assembly. Seat and steering stay in the same
## place for every driver. Boosts come from the pipes on that chassis.
const DARK := Color("24203f")
const STEEL := Color("8ba3c5")
const IVORY := Color("fff9dc")
const RED := Color("ff3446")
const GOLD := Color("ffb41d")
const AQUA := Color("19f3df")
const SKY := Color("3984ff")

# Position of the right exhaust. Reflect across X for the left.
const NOZZLE := [Vector3(0.305,0.43,1.4),Vector3(0.479,0.438,1.397),
	Vector3(0.936,0.8,1.414),Vector3(0.274,0.4,1.416),
	Vector3(0.569,0.434,1.277),Vector3(0.984,0.993,1.393)]

static func build(k, kind: int, paint: Color):
	k.box(Vector3(0,0.35,0),Vector3(1.48,0.29,2.34),DARK,0.13)
	k.box(Vector3(0,0.72,0.13),Vector3(1.12,0.26,1.25),DARK,0.12)
	k.tube(Vector3(0,0.59,-0.66),Vector3(0,1.17,-0.42),0.085,DARK)
	k.tube(Vector3(-0.35,1.16,-0.43),Vector3(0.35,1.16,-0.43),0.065,DARK)
	# The jet and rover have integrated turbine outlets.
	if kind not in [2,5]:
		var sides := 6 if kind==1 else 12
		for side in [-1,1]:
			var tip: Vector3 = NOZZLE[kind]*Vector3(side,1,1)
			var p := tip+Vector3.FORWARD*0.366
			k.tube(p,tip,0.17,IVORY if kind==3 else STEEL,0.222,sides)
			k.tube(p,tip+Vector3.BACK*0.01,0.167,DARK,-1,sides)
			k.tube(p,tip+Vector3.BACK*0.02,0.095,Color("c9ff39") if kind==4 else RED,-1,sides)
	match kind:
		0: comet(k,paint)
		1: dune_bug(k,paint)
		2: reef_jet(k,paint)
		3: petal_pop(k,paint)
		4: firefly(k,paint)
		5: moon_bug(k,paint)

# Comet takes its silhouette from a little stunt plane. The two halves
# of the swept wing leave a clear space for the tail and twin jets.
static func comet(k, paint: Color):
	k.oval(Vector3(0,0.62,-0.27),Vector3(0.83,0.36,1.42),paint,16,9)
	k.oval(Vector3(0,0.644,-0.31),Vector3(0.19,0.36,1.41),IVORY,12,8)
	k.box(Vector3(0,0.34,-1.38),Vector3(1.97,0.13,0.42),DARK,0.06)
	k.box(Vector3(0,0.41,-1.37),Vector3(1.9,0.09,0.39),RED,0.04)
	k.box(Vector3(0,0.68,1),Vector3(1.58,0.38,0.48),paint,0.15)
	k.box(Vector3(0,0.88,1.21),Vector3(1.35,0.26,0.18),DARK,0.08)
	k.star(Vector3(0,0.887,1.33),0.185,GOLD)
	for s in [-1,1]:
		k.oval(Vector3(s*0.8,0.72,0.05),Vector3(0.29,0.25,0.68),paint,12,7)
		k.tube(Vector3(s*0.45,0.72,-1.07),Vector3(s*0.45,0.72,-1.4),0.23,DARK,0.165)
		k.oval(Vector3(s*0.45,0.72,-1.4),Vector3(0.15,0.15,0.08),IVORY,10,6)
		k.box(Vector3(s*0.92,0.5,-1.38),Vector3(0.1,0.31,0.46),paint,0.048)
		k.box(Vector3(s*0.48,0.88,1.32),Vector3(0.35,0.115,0.047),RED,0.022)
		var root := Vector3(0,1.13,0.9)
		var r := Basis(Vector3.UP,-s*0.23)*Basis(Vector3.BACK,s*0.15)
		k.tube(Vector3(s*0.54,0.78,0.85),root+r*Vector3(s*0.67,0,0),0.071,DARK,-1,8)
		k.box(root+r*Vector3(s*0.63,0,0),Vector3(1.31,0.17,0.47),paint,0.08,r)
		for j in 2:
			k.box(root+r*Vector3(s*(0.76+j*0.2),0,0),Vector3(0.127,0.18,0.48),IVORY if j==0 else RED,0.04,r)
		var point := root+r*Vector3(s*1.22,0,0)
		var side := Basis(Vector3.UP,PI*0.5)
		k.cutout(point,[Vector2(-0.47,0.44),Vector2(-0.31,-0.12),Vector2(0.34,-0.12),Vector2(0.2,0.14)],0.115,RED,side)
		k.star(point+Vector3(s*0.071,0.1,0.06),0.134,IVORY,side)

# Mud guards, a bug catcher on the hood, tubular bumper and treaded spare.
static func dune_bug(k, paint: Color):
	k.box(Vector3(0,0.694,0),Vector3(1.81,0.583,2.29),paint,0.139)
	k.box(Vector3(0,0.658,-1.16),Vector3(1.41,0.384,0.22),DARK,0.092)
	for i in range(-2,3):
		k.box(Vector3(i*0.134,0.683,-1.285),Vector3(0.06,0.244,0.052),STEEL)
	k.box(Vector3(0,0.407,-1.312),Vector3(2.06,0.197,0.212),STEEL,0.067)
	k.box(Vector3(0,0.981,-0.97),Vector3(0.814,0.25,0.53),DARK,0.065)
	for i in [-1,0,1]:
		k.tube(Vector3(i*0.249,1.091,-1),Vector3(i*0.249,1.091,-1.254),0.106,STEEL,0.12,10)
		k.tube(Vector3(i*0.249,1.091,-1),Vector3(i*0.249,1.091,-1.266),0.086,RED,-1,10)
	k.tube(Vector3(-0.775,1.46,0.562),Vector3(0.775,1.46,0.562),0.079,DARK,-1,9)
	for s in [-1,1]:
		k.tube(Vector3(s*0.76,0.61,1.127),Vector3(s*0.76,1.48,0.562),0.094,DARK,-1,9)
		k.tube(Vector3(s*0.76,1.47,0.562),Vector3(s*0.76,0.872,-0.078),0.094,DARK,-1,9)
		k.tube(Vector3(s*0.76,0.913,0.924),Vector3(s*0.76,1.228,0.728),0.102,GOLD,-1,9)
		for j in [-1,1]:
			k.box(Vector3(s*1.047,0.986,j*0.773),Vector3(0.78,0.198,1.073),paint,0.09)
			k.box(Vector3(s*1.048,0.921,j*0.773),Vector3(0.787,0.111,1.09),DARK,0.049)
		k.tube(Vector3(s*0.659,0.826,-1.065),Vector3(s*0.659,0.826,-1.294),0.204,DARK,-1,14)
		k.oval(Vector3(s*0.659,0.826,-1.299),Vector3(0.167,0.167,0.084),GOLD,12,6)
		k.box(Vector3(s*0.84,0.7,-1.398),Vector3(0.081,0.711,0.091),STEEL,0.037)
		k.box(Vector3(s*0.719,0.773,1.159),Vector3(0.27,0.348,0.147),DARK,0.065)
		for j in 2:
			k.box(Vector3(s*0.719,0.711+j*0.133,1.237),Vector3(0.197,0.103,0.074),RED if j else GOLD,0.031)
	var tire := Vector3(0,1.059,1.109)
	k.tube(tire,tire+Vector3.BACK*0.312,0.473,DARK,-1,18)
	k.tube(tire,tire+Vector3.BACK*0.331,0.323,STEEL,-1,16)
	k.tube(tire,tire+Vector3.BACK*0.361,0.217,paint,-1,12)
	k.tube(tire,tire+Vector3.BACK*0.393,0.097,DARK,-1,6)
	for j in 14:
		var r := Basis(Vector3.BACK,TAU*j/14)
		k.box(tire+r*Vector3(0,0.473,0.154),Vector3(0.141,0.063,0.3),Color("413b57"),0,r)
	# Trail pennant on the outside of the roll cage.
	k.tube(Vector3(1,1.069,0.879),Vector3(1.249,2.122,0.897),0.025,DARK,-1,6)
	k.cutout(Vector3(1.246,2.115,0.898),[Vector2.ZERO,Vector2(-0.028,-0.305),Vector2(-0.501,-0.09)],0.044,Color("ff571b"))

static func reef_jet(k, paint: Color):
	# A grinning reef shark. The curved belly runs all the way to the flukes.
	k.oval(Vector3(0,0.553,-0.22),Vector3(0.863,0.33,1.427),IVORY,16,9)
	k.oval(Vector3(0,0.723,-0.213),Vector3(0.91,0.354,1.498),paint,18,9)
	k.oval(Vector3(0,0.598,-1.491),Vector3(0.632,0.176,0.19),DARK,16,8)
	for j in range(-2,3):
		k.tube(Vector3(j*0.174,0.678,-1.676+0.023*j*j),Vector3(j*0.17,0.559,-1.687+0.023*j*j),0.09,IVORY,0,5)
	k.cutout(Vector3(0,1,-1.011),[Vector2(-0.405,0.36),Vector2(-0.213,-0.12),Vector2(0.365,-0.08)],0.103,paint,Basis(Vector3.UP,PI/2))
	for s in [-1,1]:
		k.oval(Vector3(s*0.533,0.889,-1.25),Vector3(0.134,0.137,0.095),DARK,12,7)
		k.oval(Vector3(s*0.565,0.938,-1.326),Vector3.ONE*0.042,IVORY,7,4)
		k.oval(Vector3(0.926*s,0.827,0.123),Vector3(0.281,0.254,1.239),paint,12,7)
		for j in 3:
			k.box(Vector3(1.192*s,0.845,0.171*j-0.182),Vector3(0.035,0.196,0.07),DARK,0,Basis(Vector3.RIGHT,-0.35))
		var fin := Basis(Vector3.UP,0.24*s)
		var point := Vector3(s*0.713,0.884,0.861)
		var shape := PackedVector2Array([Vector2(-0.172,-0.12),Vector2(0.291,-0.116),Vector2(0.574,0.112),Vector2(0.716,0.892),Vector2(0.184,0.478)])
		for j in shape.size():
			shape[j].x *= s
		k.cutout(point,shape,0.196,paint,fin)
		k.cutout(point+Vector3.BACK*0.12,[Vector2(s*0.103,0.071),Vector2(s*0.536,0.159),Vector2(s*0.572,0.377)],0.042,IVORY,fin)
		k.oval(Vector3(s*0.936,0.794,1.271),Vector3(0.188,0.155,0.131),SKY)
		k.oval(Vector3(s*0.936,0.8,1.345),Vector3(0.151,0.114,0.081),AQUA)
	k.tube(Vector3(0,0.709,0.673),Vector3(0,0.944,1.315),0.251,paint,0.163)
	for s in [-1,1]:
		k.oval(Vector3(0.248*s,1.006,1.295),Vector3(0.346,0.125,0.118),AQUA,11,6,Basis(Vector3.BACK,s*0.35))

static func blossom(k, p: Vector3, size: float, petal: Color, middle: Color):
	for j in 6:
		var r := Basis(Vector3.BACK,j*PI/3)
		k.oval(p+r*Vector3.UP*(size*0.599),Vector3(0.287,0.42,0.25)*size,petal,8,5,r)
	k.oval(p,Vector3(0.467,0.467,0.364)*size,middle,10,6)

static func petal_pop(k, paint: Color):
	var green := Color("73dd3f")
	k.oval(Vector3(0,0.592,0),Vector3(0.943,0.378,1.39),paint,16,9)
	k.oval(Vector3(0,0.58,0),Vector3(0.95,0.071,1.416),IVORY,14,5)
	for s in [-1,1]:
		for j in [-1,1]:
			var p := Vector3(0.986*s,0.889,0.836*j)
			k.oval(p,Vector3(0.457,0.331,0.616),paint,13,8)
			k.oval(p+Vector3(0,0.038,j*0.293),Vector3(0.432,0.266,0.323),IVORY)
			blossom(k,p+Vector3(0,0.076,0.574*j),0.295,Color("ff528e") if j>0 else GOLD,RED if j>0 else IVORY)
		k.oval(Vector3(s*0.846,0.836,0),Vector3(0.193,0.373,0.549),green,11,6,Basis(Vector3.FORWARD,s*0.672))
		k.oval(Vector3(s*0.509,1.082,1.053),Vector3(0.509,0.19,0.161),green,12,6,Basis(Vector3.BACK,s*0.589))
		k.oval(Vector3(s*0.39,0.839,-1.083),Vector3(0.405,0.27,0.343),paint)
	blossom(k,Vector3(0,0.876,-1.397),0.468,IVORY,GOLD)
	blossom(k,Vector3(0,1.059,1.303),0.463,IVORY,GOLD)
	for s in [-1,1]:
		k.oval(Vector3(s*0.081,0.881,-1.55),Vector3(0.032,0.052,0.024),DARK,7,4)

static func firefly(k, paint: Color):
	# Segmented beetle shell, lantern abdomen and two pairs of glassy wings.
	var lime := Color("c9ff39")
	k.oval(Vector3(0,0.694,-0.194),Vector3(0.886,0.37,1.344),DARK,18,9)
	k.oval(Vector3(0,0.789,-1.051),Vector3(0.873,0.416,0.571),paint,16,9)
	k.oval(Vector3(0,0.889,1.015),Vector3(0.541,0.418,0.491),DARK,14,8)
	k.oval(Vector3(0,0.908,1.136),Vector3(0.474,0.37,0.46),GOLD,14,8)
	k.oval(Vector3(0,0.943,1.29),Vector3(0.429,0.311,0.374),lime,14,8)
	k.oval(Vector3(-0.128,1.076,1.574),Vector3(0.112,0.06,0.042),IVORY,9,5)
	for s in [-1,1]:
		var eye := Vector3(s*0.479,0.829,-1.465)
		k.oval(eye,Vector3(0.282,0.286,0.165),DARK)
		k.oval(eye+Vector3.FORWARD*0.049,Vector3(0.213,0.222,0.168),lime)
		k.oval(eye+Vector3(-0.06,0.097,-0.2),Vector3.ONE*0.061,IVORY,7,5)
		k.tube(Vector3(s*0.484,1.066,-1.031),Vector3(s*0.819,1.516,-1.086),0.047,DARK,-1,7)
		k.oval(Vector3(s*0.819,1.516,-1.086),Vector3.ONE*0.107,lime,10,5)
		k.oval(Vector3(s*0.854,0.823,0.35),Vector3(0.318,0.251,0.787),paint)
		for j in 2:
			var a := Basis(Vector3.FORWARD,s*(0.515+0.741*j))
			var p := Vector3(s*(0.994+0.048*j),1.366-j*0.382,0.57+j*0.383)
			var scale := 1.0-j*0.26
			k.oval(p,Vector3(0.303,0.69,0.163)*scale,paint,13,7,a)
			for face in [-1,1]:
				k.oval(p+Vector3.BACK*0.063*face,Vector3(0.236,0.582,0.136)*scale,AQUA,11,6,a)
				var disc: Vector3 = p+a.y*0.308*scale+Vector3.BACK*face*0.173
				k.oval(disc,Vector3(0.124,0.159,0.054)*scale,IVORY,8,5,a)

static func moon_bug(k, paint: Color):
	# A moon rover with an offset dish, solar panels and engine bells.
	k.box(Vector3(0,0.654,-0.05),Vector3(1.791,0.481,2.451),STEEL,0.157)
	k.box(Vector3(0,0.901,-1.018),Vector3(1.799,0.566,0.849),paint,0.202)
	k.box(Vector3(0,0.876,-1.316),Vector3(1.623,0.461,0.464),IVORY,0.169)
	k.box(Vector3(0,0.879,-1.458),Vector3(1.4,0.36,0.236),DARK,0.117)
	for s in [-1,1]:
		k.box(Vector3(s*0.341,0.906,-1.567),Vector3(0.147,0.233,0.058),AQUA,0.027)
		var p := Vector3(s*0.984,0.993,0.874)
		k.tube(p-Vector3.BACK*0.357,p+Vector3.BACK*0.433,0.281,paint,0.35,10)
		k.tube(p+Vector3.BACK*0.312,p+Vector3.BACK*0.487,0.351,IVORY,0.381,10)
		k.tube(p+Vector3.BACK*0.431,p+Vector3.BACK*0.51,0.312,DARK,-1,10)
		k.tube(p+Vector3.BACK*0.439,p+Vector3.BACK*0.524,0.185,AQUA,-1,9)
		var panel := Vector3(s*1.12,0.946,-0.399)
		var rot := Basis(Vector3.BACK,s*0.321)
		k.box(panel,Vector3(0.794,0.132,1.103),IVORY,0.061,rot)
		for i in [-1,1]:
			for j in [-1,0,1]:
				k.box(panel+rot*Vector3(i*0.177,0.069,j*0.338),Vector3(0.316,0.042,0.304),Color("3241a0"),0,rot)
	k.box(Vector3(0,0.849,1.128),Vector3(1.312,0.416,0.281),paint,0.12)
	for j in range(-2,3):
		k.box(Vector3(0.154*j,0.864,1.275),Vector3(0.085,0.18,0.027),DARK)
	var hub := Vector3(-1.108,1.621,0.963)
	var axis := Vector3(0.558,0.704,-0.445).normalized()
	k.tube(Vector3(-0.93,1.152,0.851),hub,0.069,DARK)
	k.tube(hub,hub+axis*0.19,0.105,IVORY,0.406,15)
	k.tube(hub+axis*0.17,hub+axis*0.202,0.404,SKY,-1,15)
	k.tube(hub,hub+axis*0.43,0.032,DARK,-1,7)
	k.oval(hub+axis*0.428,Vector3.ONE*0.087,RED,9,5)
	k.tube(Vector3(1,1.13,0.891),Vector3(1.101,1.96,0.93),0.032,DARK,-1,6)
	k.oval(Vector3(1.101,1.96,0.93),Vector3.ONE*0.113,RED,9,6)
