extends RefCounted
## Driver parts are local to the steering pose. Positive Z faces the chase
## camera. Keep hats, markings and tails readable when the eyes face away.
const Kit = preload("res://scripts/mesh_kit.gd")
const INK := Color("211935")
const CREAM := Color("fff6de")
const GOLD := Color("ffb819")
const PINK := Color("ff5482")
const CORAL := Color("ff394d")
const TEAL := Color("00c6bd")
const BLUE := Color("1761bf")
const SKY := Color("85ffff")
const FUR := [Color("ff7622"),Color("fff0f3"),Color("6ddc41"),CREAM,Color("ae86ed"),Color("244982"),Color("ffce39"),Color("54ced9")]
const SCARF := [TEAL,CORAL,PINK,CORAL,GOLD,CORAL,CORAL,INK]
# Eye centers also position the cheering and stunned faces.
const EYE := [Vector3(0.31,0.954,-0.645),Vector3(0.32,1,-0.63),Vector3(0.47,1.44,-0.598),Vector3(0.36,1,-0.72),
	Vector3(0.34,0.98,-0.67),Vector3(0.29,0.95,-0.67),Vector3(0.32,1.02,-0.68),Vector3(0.29,1,-0.62)]

static func build(kart, who: int, paint: Color, suit: int):
	var k := Kit.new()
	var pupils := Kit.new()
	var moving := Kit.new()
	var fur: Color = FUR[who]
	var scarf: Color = SCARF[who]
	k.oval(Vector3.ZERO,Vector3(0.47,0.48,0.38),paint)
	for s in [-1,1]:
		k.tube(Vector3(s*0.34,0.13,0),Vector3(s*0.29,0.02,-0.45),0.141,INK if who==3 else fur)
		k.oval(Vector3(s*0.29,0.02,-0.45),Vector3.ONE*0.158,INK,9,6)
		if who==6:
			continue
		var eye: Vector3 = EYE[who]*Vector3(s,1,1)
		pupils.oval(eye,Vector3(0.105,0.147,0.072),INK,12,8)
		pupils.oval(eye+Vector3(-0.023,0.052,-0.056),Vector3.ONE*0.035,CREAM,8,5)
	k.oval(Vector3(0,0.305,0),Vector3(0.58,0.18,0.5),scarf)
	var pivot := Vector3.ZERO
	match who:
		0: pivot = pip(k,moving)
		1: pivot = bunji(k,moving)
		2: pivot = dew(k,moving)
		3: pivot = bao(k,moving)
		4: pivot = miso(k,moving,suit)
		5: pivot = skipper(k,moving,suit)
		6: pivot = sunny(k,moving,pupils,suit)
		7: pivot = kip(k,moving,suit)
	if suit:
		crown(k,who,suit)
	kart.driver = k.finish(kart)
	kart.driver.position = Vector3(0,1.115,0.09)
	kart.eyes = pupils.finish(kart.driver)
	kart.accessory = moving.finish(kart.driver)
	kart.accessory.position = pivot

static func crown(k,who: int,suit: int):
	# Dew's eyes and Bunji's ears need more room. Lift the circlet
	# between them and narrow the tips, leaving the face clear.
	var small := who in [1,2]
	var p := Vector3(0,1.584,0.123) if small else Vector3(0,1.536,0)
	var radius := 0.331 if small else 0.477
	var metal := GOLD if suit==1 else Color("26d6fa")
	var gem := CORAL if suit==1 else BLUE
	k.tube(p,p+Vector3.UP*0.201,radius,metal,radius*1.04,16)
	k.tube(p+Vector3.UP*0.043,p+Vector3.UP*0.083,radius*1.075,CREAM,-1,16)
	for j in 6:
		var r := Basis(Vector3.UP,j*TAU/6)
		k.tube(p+r*Vector3(0,0.136,0.73*radius),p+r*Vector3(0,0.485,radius),radius*0.476,metal,0.022,7)
		k.oval(p+r*Vector3(0,0.132,1.033*radius),Vector3.ONE*0.064,gem,7,5)
	k.oval(Vector3(0,0.31,0.22),Vector3(0.61,0.171,0.407),gem)

# Pip is the only aviator. Give the ears black points and cut the white
# cheeks and tail into tufts, so the fox still reads behind the goggles.
static func pip(k,tail) -> Vector3:
	var orange: Color = FUR[0]
	k.oval(Vector3(0,0.96,0),Vector3(0.807,0.694,0.675),orange,20,13)
	for s in [-1,1]:
		var ear := Vector3(s*0.47,1.42,0)
		var tip := ear+Vector3(s*0.283,0.72,0.05)
		k.tube(ear.lerp(tip,0.64),tip,0.162,INK,0.033,8)
		k.tube(ear,ear.lerp(tip,0.65),0.334,orange,0.164,8)
		k.oval(ear+Vector3(s*0.09,0.212,-0.19),Vector3(0.151,0.27,0.085),Color("ffaf95"),10,7,Basis(Vector3.FORWARD,s*0.41))
		k.oval(Vector3(s*0.33,0.72,-0.26),Vector3(0.45,0.312,0.395),CREAM,14,8)
		for j in 2:
			k.tube(Vector3(s*0.57,0.695+j*0.15,-0.21),Vector3(s*(0.88+j*0.07),0.739+j*0.225,-0.11),0.19,CREAM,0.018,7)
		k.oval(Vector3(s*0.494,0.81,-0.62),Vector3(0.1,0.05,0.05),Color("ff9977"),8,5)
		k.oval(Vector3(s*0.282,1.356,-0.505),Vector3(0.286,0.243,0.153),INK,14,8)
		k.oval(Vector3(s*0.282,1.356,-0.55),Vector3(0.243,0.205,0.157),GOLD,14,8)
		k.oval(Vector3(s*0.282,1.356,-0.59),Vector3(0.2,0.172,0.151),BLUE,14,8)
		k.oval(Vector3(s*0.282-0.056,1.42,-0.72),Vector3(0.093,0.046,0.026),SKY,9,5,Basis(Vector3.FORWARD,-0.44))
	k.oval(Vector3(0,0.742,-0.65),Vector3(0.29,0.208,0.236),CREAM)
	k.oval(Vector3(0,0.813,-0.85),Vector3(0.144,0.1,0.09),INK)
	k.oval(Vector3(0,1.235,0),Vector3(0.806,0.225,0.697),INK,22,9)
	k.oval(Vector3(0,1.229,0),Vector3(0.818,0.117,0.705),GOLD,22,7)
	k.box(Vector3(0,1.226,0.681),Vector3(0.38,0.246,0.069),INK,0.033)
	k.star(Vector3(0,1.226,0.74),0.129,GOLD)
	k.box(Vector3(0.55,0.28,0.51),Vector3(0.61,0.19,0.098),TEAL,0.043,Basis(Vector3.FORWARD,0.42))
	var sweep := Basis(Vector3.FORWARD,-1.0)
	tail.oval(Vector3(-0.235,0.114,0.16),Vector3(0.24,0.511,0.237),orange,14,9,sweep)
	tail.tube(Vector3(-0.42,0.196,0.174),Vector3(-0.875,0.586,0.15),0.233,CREAM,0.018,11)
	return Vector3(-0.36,0.087,0.505)

# Bunji's right ear folds over the headphones. The other flexes on turns.
static func bunji(k, ear) -> Vector3:
	var bunny: Color = FUR[1]
	k.oval(Vector3(0,0.94,0),Vector3(0.737,0.737,0.635),bunny,19,13)
	k.oval(Vector3(0,0.04,0.55),Vector3.ONE*0.301,CREAM,12,8)
	var tilt := Basis(Vector3.FORWARD,-0.24)
	ear.oval(Vector3(-0.104,0.373,0),Vector3(0.215,0.568,0.169),bunny,14,10,tilt)
	ear.oval(Vector3(-0.119,0.404,-0.067),Vector3(0.135,0.415,0.127),PINK,12,9,tilt)
	k.oval(Vector3(0.376,1.715,0.046),Vector3(0.221,0.51,0.171),bunny,14,9,Basis(Vector3.FORWARD,0.69))
	k.oval(Vector3(0.697,1.97,-0.058),Vector3(0.44,0.244,0.17),bunny,14,9,Basis(Vector3.FORWARD,0.27))
	k.oval(Vector3(0.729,1.918,-0.157),Vector3(0.312,0.139,0.1),PINK,12,6,Basis(Vector3.FORWARD,0.27))
	for s in [-1,1]:
		var pad := Vector3(s*0.783,0.955,0)
		k.oval(pad,Vector3(0.237,0.409,0.366),INK,14,8)
		k.oval(pad+Vector3.RIGHT*s*0.079,Vector3(0.223,0.358,0.321),PINK)
		k.oval(pad+Vector3.RIGHT*s*0.205,Vector3(0.118,0.248,0.221),TEAL)
		k.star(pad+Vector3.RIGHT*s*0.32,0.146,CREAM,Basis(Vector3.UP,PI/2))
		k.oval(Vector3(s*0.144,0.753,-0.578),Vector3(0.21,0.155,0.13),CREAM)
		k.oval(Vector3(s*0.47,0.812,-0.468),Vector3(0.113,0.077,0.067),PINK,10,6)
		k.box(Vector3(s*0.061,0.608,-0.679),Vector3(0.115,0.177,0.082),Color.WHITE,0.035)
	k.oval(Vector3(0,0.832,-0.7),Vector3(0.104,0.075,0.07),PINK)
	# The headphone band curves around the back, under the ears.
	for j in 10:
		var a := Vector3(0.79*cos(j*PI/10),1.078,0.635*sin(j*PI/10))
		var b := Vector3(0.79*cos((j+1)*PI/10),1.078,0.635*sin((j+1)*PI/10))
		k.tube(a,b,0.099,PINK,-1,7)
	k.tube(Vector3(0.053,1.281,0.604),Vector3(-0.128,0.88,0.709),0.134,Color("ff8525"),0.015,9)
	for i in [-1,1]:
		k.oval(Vector3(0.07+i*0.064,1.409,0.56),Vector3(0.063,0.143,0.076),Color("63d141"),7,4,Basis(Vector3.FORWARD,i*0.58))
	return Vector3(-0.276,1.432,0)

static func dew(k,flower) -> Vector3:
	var lime: Color = FUR[2]
	k.oval(Vector3(0,0.923,0),Vector3(0.958,0.563,0.699),lime,22,13)
	k.oval(Vector3(0,0.672,-0.098),Vector3(0.84,0.336,0.6),Color("edff96"),18,9)
	for s in [-1,1]:
		var p := Vector3(s*0.47,1.443,-0.197)
		k.oval(p,Vector3.ONE*0.371,lime,16,10)
		k.oval(p+Vector3.FORWARD*0.098,Vector3.ONE*0.307,CREAM,14,10)
		k.tube(Vector3(0,0.767,-0.702),Vector3(s*0.423,0.86,-0.636),0.029,INK,-1,7)
		k.oval(Vector3(s*0.628,0.917,-0.495),Vector3(0.134,0.078,0.067),PINK,10,6)
		for j in 3:
			var point := Vector3(s*(0.28+0.2*j),0.93+0.118*sin(2*j),0.64-0.076*j)
			k.oval(point,Vector3(0.115,0.1,0.076),Color("399a42"),9,6)
		k.oval(Vector3(s*0.124,0.97,-0.698),Vector3(0.034,0.03,0.019),INK,7,4)
	k.oval(Vector3(0.22,0.712,-0.71),Vector3(0.139,0.11,0.054),PINK)
	var pad := Basis(Vector3.FORWARD,-0.17)
	k.oval(Vector3(0,1.528,0.209),Vector3(0.646,0.086,0.488),Color("089866"),16,6,pad)
	for j in 7:
		var r := Basis(Vector3.UP,j*TAU/7)
		flower.oval(r*Vector3(0.148,0.058,0),Vector3(0.18,0.083,0.096),PINK if j%2 else Color("ffaaed"),9,5,r*Basis(Vector3.BACK,0.47))
	flower.oval(Vector3.UP*0.141,Vector3.ONE*0.114,GOLD,10,6)
	return Vector3(-0.229,1.628,0.216)

static func bao(k, ribbons) -> Vector3:
	k.box(Vector3(0,0.984,0),Vector3(1.745,1.344,1.308),CREAM,0.53)
	k.oval(Vector3(0,0.93,0),Vector3(0.923,0.604,0.701),CREAM,20,12)
	for s in [-1,1]:
		var angle := Basis(Vector3.FORWARD,-s*0.41)
		k.oval(Vector3(s*0.683,1.54,0),Vector3(0.369,0.39,0.24),INK,16,9)
		k.oval(Vector3(s*0.711,1.576,-0.102),Vector3(0.243,0.228,0.157),Color("724459"),12,8)
		k.oval(Vector3(s*0.373,0.974,-0.576),Vector3(0.244,0.272,0.128),INK,15,9,angle)
		k.oval(Vector3(s*0.365,0.99,-0.652),Vector3(0.155,0.177,0.068),CREAM,11,8)
		k.oval(Vector3(s*0.14,0.745,-0.675),Vector3(0.211,0.165,0.137),CREAM)
		k.oval(Vector3(s*0.51,0.113,-0.116),Vector3(0.234,0.228,0.255),CORAL)
	# A thick knotted headband with the rising sun and two flying ends.
	k.tube(Vector3(0,1.229,0),Vector3(0,1.454,0),0.912,CORAL,0.878,24)
	k.oval(Vector3(0,1.347,-0.896),Vector3(0.158,0.153,0.044),GOLD)
	k.oval(Vector3(0,0.793,-0.806),Vector3(0.141,0.086,0.065),INK)
	k.oval(Vector3(0,1.334,0.894),Vector3(0.213,0.163,0.15),CORAL)
	for s in [-1,1]:
		var angle := Basis(Vector3.BACK,s*0.45)
		ribbons.box(Vector3(0.37,s*0.166,0.098),Vector3(0.814,0.144,0.068),CORAL,0.029,angle)
		ribbons.box(Vector3(0.618,s*0.286,0.098),Vector3(0.086,0.149,0.077),GOLD,0.029,angle)
	k.tube(Vector3(-0.578,0.079,0.507),Vector3(0.578,0.38,0.508),0.13,Color("77c433"),-1,9)
	for i in [-1,0,1]:
		var p := Vector3(0.399*i,0.229+0.103*i,0.508)
		k.tube(p,p+Vector3(0.04,0.01,0),0.144,Color("d7ed65"),-1,9)
	return Vector3(0,1.33,0.925)

static func miso(k,tail,suit: int) -> Vector3:
	var lilac: Color = FUR[4]
	var plum := Color("7130b8")
	k.oval(Vector3(0,0.952,0),Vector3(0.826,0.676,0.666),lilac,20,14)
	for s in [-1,1]:
		var root := Vector3(s*0.512,1.316,0)
		k.tube(root,Vector3(s*0.755,1.975,0),0.343,lilac,0.024,6)
		k.tube(root+Vector3(0,0.082,-0.188),Vector3(s*0.71,1.832,-0.075),0.191,PINK,0.026,5)
		k.oval(Vector3(s*0.161,0.748,-0.562),Vector3(0.238,0.165,0.154),CREAM)
		for j in [-1,0,1]:
			k.tube(Vector3(s*0.511,0.84+j*0.069,-0.485),Vector3(s*1.044,0.866+j*0.204,-0.471),0.026,INK,0.013,6)
			k.oval(Vector3(s*0.626,0.947+j*0.143,0.371),Vector3(0.166,0.058,0.118),plum,10,5)
		k.oval(Vector3(s*0.236,1.369,0.36),Vector3(0.097,0.243,0.168),plum,9,6)
	k.oval(Vector3(0,0.819,-0.717),Vector3(0.101,0.078,0.065),PINK)
	k.oval(Vector3(-0.744,1.48,-0.102),Vector3.ONE*0.105,GOLD,9,6)
	if not suit:
		var hat := Basis(Vector3.FORWARD,0.25)
		var brim := Vector3(0.026,1.562,0)
		k.tube(brim,brim+hat.y*0.09,0.537,INK,-1,18)
		k.tube(brim,brim+hat.y*0.542,0.317,INK,0.407,18)
		k.tube(brim+hat.y*0.107,brim+hat.y*0.228,0.348,PINK,0.369,18)
		k.star(brim+hat.y*0.212+Vector3.BACK*0.381,0.131,GOLD,hat)
	# A candy-striped question mark curls up over the right rear tire.
	var last := Vector3.ZERO
	for i in 10:
		var a := i*0.458-1.43
		var p := Vector3(0.375+0.277*cos(a),0.345+0.313*sin(a),0.221)
		tail.tube(last,p,0.1,lilac if (i/2)%2 else plum,-1,9)
		last = p
	tail.oval(last,Vector3.ONE*0.115,CREAM,10,6)
	return Vector3(0.282,0.123,0.324)

static func skipper(k,flippers,suit: int) -> Vector3:
	var navy: Color = FUR[5]
	k.oval(Vector3(0,1.006,0),Vector3(0.748,0.809,0.674),navy,20,14)
	for s in [-1,1]:
		k.oval(Vector3(s*0.235,0.909,-0.439),Vector3(0.377,0.481,0.271),CREAM,15,10)
		var r := Basis(Vector3.FORWARD,s*1.234)
		flippers.oval(Vector3(s*0.619,0.098,0.111),Vector3(0.154,0.5,0.183),navy,12,7,r)
		flippers.oval(Vector3(s*0.714,0.133,0.111),Vector3(0.162,0.075,0.198),GOLD,10,6,r)
		k.tube(Vector3(s*0.072,0.676,0.617),Vector3(s*0.229,0.822,0.65),0.04,CREAM,-1,7)
	k.oval(Vector3(0,0.751,-0.739),Vector3(0.319,0.114,0.24),GOLD)
	k.oval(Vector3(0,0.66,-0.708),Vector3(0.243,0.074,0.181),Color("ff7423"))
	if not suit:
		k.tube(Vector3(0,1.461,0),Vector3(0,1.953,0),0.504,CREAM,0.72,20)
		k.oval(Vector3(0,1.92,0),Vector3(0.726,0.156,0.709),CREAM,18,7)
		k.oval(Vector3(0,1.497,-0.4),Vector3(0.58,0.08,0.598),INK,16,6)
		k.tube(Vector3(0,1.493,0),Vector3(0,1.65,0),0.581,BLUE,0.616,20)
		k.star(Vector3(0,1.764,-0.682),0.185,GOLD)
		# A navy anchor on the back of the cap.
		k.oval(Vector3(0,1.87,0.688),Vector3(0.082,0.08,0.041),INK)
		k.tube(Vector3(0,1.864,0.702),Vector3(0,1.64,0.636),0.035,INK,-1,7)
		for s in [-1,1]:
			k.tube(Vector3(0,1.64,0.636),Vector3(0.156*s,1.751,0.677),0.033,INK,-1,7)
	return Vector3(0,0.057,0)

static func sunny(k,rays,pupils,suit: int) -> Vector3:
	var sun: Color = FUR[6]
	k.oval(Vector3(0,1,0),Vector3(0.739,0.732,0.71),sun,20,13)
	for i in 12:
		var r := Basis(Vector3.BACK,i*TAU/12)
		var tip := Vector3(0.097,1.157 if i%2==0 else 1.004,0)
		rays.tube(r*Vector3.UP*0.566,r*tip,0.249,Color("ff7021") if i%2 else GOLD,0.028,8)
	# A spiral of painted orange peel and a pair of blue shades.
	var last := Vector3(0,1,0.738)
	for j in 17:
		var t := (j+1)/17.0
		var p := Vector3(0.479*t*cos(9*t),1+0.479*t*sin(9*t),0.716-0.165*t*t)
		k.tube(last,p,0.047,Color("ff8526"),-1,6)
		last = p
	for s in [-1,1]:
		var rot := Basis(Vector3.BACK,s*0.098)
		var p := Vector3(s*0.324,1.043,-0.647)
		pupils.box(p,Vector3(0.636,0.389,0.138),INK,0.067,rot)
		pupils.box(p+Vector3.FORWARD*0.044,Vector3(0.537,0.304,0.103),BLUE,0.046,rot)
		pupils.box(p+Vector3.FORWARD*0.105,Vector3(0.097,0.279,0.023),SKY,0,Basis(Vector3.BACK,0.593))
		k.oval(Vector3(s*0.416,0.775,-0.554),Vector3(0.104,0.071,0.057),CORAL,9,5)
		k.tube(Vector3(0,0.713,-0.656),Vector3(0.22*s,0.775,-0.642),0.037,INK,-1,6)
	return Vector3(0,1,0.362 if suit else 0.0)

static func kip(k,prop,suit: int) -> Vector3:
	var fur: Color = FUR[7]
	k.oval(Vector3(0,0.938,0),Vector3(0.694,0.639,0.614),fur,18,12)
	for s in [-1,1]:
		var ear := Vector3(s*0.736,1.431,0)
		k.oval(ear,Vector3(0.494,0.519,0.17),fur,16,9)
		k.oval(ear+Vector3.FORWARD*0.076,Vector3(0.372,0.401,0.149),Color("ff9cc7"),14,8)
		k.oval(ear+Vector3.BACK*0.069,Vector3(0.372,0.39,0.13),BLUE,14,8)
		k.star(ear+Vector3.BACK*0.204,0.243,GOLD)
		k.oval(Vector3(s*0.177,0.744,-0.55),Vector3(0.276,0.214,0.216),CREAM)
		for i in 3:
			k.oval(Vector3(s*(0.193+i*0.041),0.723+0.05*(i%2),-0.756),Vector3.ONE*0.018,INK,6,4)
	k.oval(Vector3(0,0.838,-0.773),Vector3(0.144,0.119,0.128),PINK)
	k.box(Vector3(0,0.587,-0.711),Vector3(0.168,0.147,0.064),CREAM,0.031)
	if not suit:
		k.oval(Vector3(0,1.453,0),Vector3(0.572,0.366,0.574),CORAL,16,8)
		k.oval(Vector3(0,1.509,-0.397),Vector3(0.554,0.06,0.477),GOLD)
	var y := 2.065 if not suit else 2.135
	k.tube(Vector3(0,1.683,0),Vector3(0,y,0),0.05,INK)
	prop.oval(Vector3.ZERO,Vector3.ONE*0.116,GOLD)
	for s in [-1,1]:
		prop.oval(Vector3(s*0.366,0,0),Vector3(0.368,0.06,0.125),GOLD if s<0 else CORAL,11,6,Basis(Vector3.RIGHT,0.51))
	return Vector3(0,y,0)
