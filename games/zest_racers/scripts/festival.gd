extends Node3D
## Scenic machinery uses the same trajectory samples as the fixed-step simulation.
const Kit = preload("res://scripts/mesh_kit.gd")
const Road = preload("res://scripts/course.gd")
const DARK = Color("262445")
const MILK = Color("fffadc")
const MINT = Color("31ffd7")
const RED = Color("ff3f54")
const BLUE = Color("2066d9")
const GOLD = Color("ffdf27")
const ORANGE = Color("ff8120")
const PINK = Color("ff4aac")
var moving := []
var pickup := []

static func melon(k,r: float):
	k.oval(Vector3.ZERO,Vector3.ONE*r,Color("77ed3d"),20,14)
	for j in 8:
		k.oval(Vector3.ZERO,Vector3(r*1.015,r*1.024,r*0.155),Color("11994e"),12,10,Basis(Vector3.UP,PI*j/8))

static func vortex(k, sand: bool):
	for j in 8:
		var r := 0.38+j*0.23
		var rot := Basis(Vector3.UP,j*1.71)
		k.oval(rot*Vector3(0.28,0.42+j*0.63,0),Vector3(r,0.52,r),[GOLD,ORANGE][j%2] if sand else [MINT,BLUE][j%2],14,6,rot)
		k.oval(rot*Vector3(r+0.51,0.56+j*0.63,0),Vector3.ONE*0.2,MILK)

static func hoop(k,r: float,color: Color):
	for j in 24:
		var p := Vector3.UP*r
		var a := Basis(Vector3.BACK,TAU*j/24)
		var b := Basis(Vector3.BACK,TAU*(j+1)/24)
		k.tube(p+a*p,p+b*p,0.24,color if j%3 else MILK,-1,8)

static func chicken(k):
	k.oval(Vector3.ZERO,Vector3(0.76,0.82,0.78),MILK)
	k.oval(Vector3(0,0.78,0),Vector3(0.24,0.33,0.4),RED)
	k.tube(Vector3(0,0,-0.64),Vector3(0,0,-1.3),0.3,ORANGE,0.02,5)
	for side in [-1,1]:
		k.oval(Vector3(0.23*side,0.28,-0.68),Vector3.ONE*0.109,DARK)
		k.oval(Vector3(0.8*side,0,0),Vector3(0.54,0.17,0.37),GOLD)

func build(track):
	for z in track.zones:
		var k := Kit.new()
		match z.type:
			Road.SNOWBALL:
				k.oval(Vector3.ZERO,Vector3.ONE*2.15,Color("f6ffff"),18,14)
				for j in 11:
					var p := Basis(Vector3.BACK,j*2.4)*Vector3(1.93,0,0.56*sin(j))
					k.oval(p,Vector3.ONE*0.38,Color("a4e5ff"))
				for side in [-1,1]:
					k.oval(Vector3(side*0.77,0.29,1.97),Vector3.ONE*0.23,DARK)
				k.tube(Vector3(0,-0.24,2.02),Vector3(0,-0.42,3.15),0.34,ORANGE,0.03)
			Road.ICE_SHEET:
				k.oval(Vector3.UP*0.04,Vector3(4.45,0.12,4.7),Color("6ef4ff"),12,6)
				for j in 3:
					var dir := Basis(Vector3.UP,j*PI/3)*Vector3.RIGHT*2.8
					k.tube(Vector3.UP*0.18-dir,Vector3.UP*0.18+dir,0.17,MILK)
			Road.DRONE:
				k.oval(Vector3.ZERO,Vector3(1.72,1.32,1.81),GOLD,18,10)
				for stripe in [-0.68,0.24]:
					k.oval(Vector3(0,0,stripe),Vector3(1.76,1.37,0.33),DARK)
				for s in [-1,1]:
					var p := Vector3(s*0.65,0.3,1.62)
					k.oval(p,Vector3.ONE*0.29,DARK)
					k.oval(p+Vector3(0.09,0.12,0.21),Vector3.ONE*0.092,MILK)
					k.oval(Vector3(2*s,1.15,0),Vector3(1.48,0.31,0.93),MILK,14,8,Basis(Vector3.BACK,s*0.56))
					k.tube(Vector3(0.39*s,1,0.82),Vector3(s,2.24,0.83),0.081,DARK)
					k.oval(Vector3(s,2.24,0.83),Vector3.ONE*0.28,PINK)
					k.tube(Vector3(0,-0.56,1.74),Vector3(s*0.36,-0.39,1.7),0.066,DARK)
			Road.HONEY:
				k.oval(Vector3.ZERO,Vector3(3.96,0.31,3.64),ORANGE)
				for n in 7:
					var rot := Basis(Vector3.UP,n*TAU/7)
					k.oval(rot*Vector3(2.6,0.18,0),Vector3(1.64,0.24,1.47),GOLD)
					k.oval(rot*Vector3(1.82,0.63,0),Vector3.ONE*0.33,ORANGE)
			Road.TAXI:
				k.box(Vector3.UP*1.1,Vector3(5.56,1.36,2.8),GOLD,0.38)
				k.box(Vector3.UP*2.14,Vector3(3.28,1.52,2.51),Color("275180"),0.56)
				k.box(Vector3.UP*2.88,Vector3(2.47,0.29,2.12),GOLD,0.13)
				k.box(Vector3.UP*3.28,Vector3(1.27,0.57,0.84),MINT,0.13)
				for s in [-1,1]:
					k.box(Vector3(0,1.94,1.23*s),Vector3(0.19,1.66,0.28),GOLD)
					for j in 10:
						k.box(Vector3(j*0.53-2.4,1.26,s*1.4),Vector3(0.53,0.32,0.05),DARK if j%2 else MILK)
					for x in [-1,1]:
						var p := Vector3(x*1.74,0.58,s*1.24)
						k.tube(p,p+Vector3.BACK*0.28*s,0.63,DARK)
						k.tube(p,p+Vector3.BACK*0.31*s,0.32,MINT)
			Road.EXPRESS:
				k.box(Vector3.UP*0.08,Vector3(6.1,0.15,6.1),DARK)
				for s in [-1,1]:
					k.box(Vector3(2.95*s,0.18,0),Vector3(0.19,0.09,6.11),PINK)
					for j in 3:
						k.box(Vector3(s*0.93,0.19,2*j-2),Vector3(2.22,0.1,0.71),MINT,0,Basis(Vector3.UP,-s*0.52))
			Road.WAVE:
				for j in 7:
					k.oval(Vector3(j-3,0.68,0),Vector3(0.88,1.34,0.79),BLUE)
					k.oval(Vector3(j-3,1.81,0.47),Vector3(0.81,0.56,0.82),MINT)
					k.oval(Vector3(j-3,2.14,0.81),Vector3(0.66,0.39,0.55),MILK)
			Road.DOLPHIN:
				k.oval(Vector3.ZERO,Vector3(2.1,0.78,0.74),BLUE)
				k.oval(Vector3(0,-0.29,0),Vector3(1.81,0.56,0.72),MINT)
				k.oval(Vector3(-1.98,0,0),Vector3(0.83,0.25,0.29),BLUE)
				k.tube(Vector3.UP*0.39,Vector3(0.61,1.57,0),0.45,BLUE,0.03)
				k.oval(Vector3(2.14,0.05,0),Vector3(0.63,0.14,1.27),BLUE)
				for side in [-1,1]:
					k.oval(Vector3(-1.25,0.21,0.55*side),Vector3.ONE*0.15,DARK)
					k.oval(Vector3(-0.38,-0.14,side*0.83),Vector3(0.54,0.17,0.78),BLUE)
			Road.FALLS:
				for j in 11:
					k.tube(Vector3(j*0.65-3.25,0,0),Vector3(j*0.65-3.25,7,0),0.33,MINT if j%2 else Color("51cfff"))
					k.oval(Vector3(j*0.65-3.25,0.26,0.5),Vector3(0.67,0.52,0.79),MILK)
				for side in [-1,1]:
					k.tube(Vector3(side*3.9,0,0),Vector3(side*3.9,8.2,0),0.65,DARK,0.46)
				k.box(Vector3(0,7,0),Vector3(9.5,1.89,1.65),DARK,0.26)
				for side in [-1,1]:
					k.box(Vector3(side*0.82,2.95,0.68),Vector3(2.4,0.51,0.21),GOLD,0.07,Basis(Vector3.BACK,-side*0.62))
				var label := Label3D.new()
				label.font = preload("res://art/NotoSansDisplay-BlackItalic.ttf")
				label.text = "SHORTCUT"
				label.font_size = 92
				label.pixel_size = 0.014
				label.modulate = GOLD
				label.position = Vector3(0,7,0.91)
				var falls := k.finish(self)
				falls.add_child(label)
				moving.append(falls)
				continue
			Road.MELON:
				melon(k,2.24)
			Road.BRIDGE:
				var signs := Kit.new()
				signs.frame = track.pose(z.s-6.8,-4.25)
				for side in [-1,1]:
					for h in 4:
						signs.tube(Vector3(side*4,h*0.52,0),Vector3(side*4,(h+1)*0.52,0),0.18,RED if h%2 else MILK,0.18,8)
					signs.oval(Vector3(side*4,2.15,0),Vector3.ONE*0.32,GOLD)
					for j in 4:
						signs.box(Vector3(-3+2*j,0.05,1+side*0.48),Vector3(1.53,0.08,0.51),GOLD,0,Basis(Vector3.UP,0.82*side))
				signs.finish(self)
				for j in 9:
					k.box(Vector3(0,0,j*1.38-5.52),Vector3(8.38,0.38,1.29),Color("daa16c") if j%2 else Color("a25644"))
				for side in [-1,1]:
					k.box(Vector3(3.93*side,0.23,0),Vector3(0.36,0.17,12.3),GOLD)
			Road.DUST:
				vortex(k,true)
			Road.JELLY,Road.RAFT:
				k.box(Vector3(0,0.17,0),Vector3(7.7,0.63,6),PINK if z.type==Road.JELLY else BLUE,0.31)
				k.box(Vector3(0,0.42,0),Vector3(7.1,0.28,5.6),MINT,0.12)
				for side in [-1,1]:
					k.box(Vector3(side,0.61,0),Vector3(2.61,0.08,0.81),DARK,0,Basis(Vector3.UP,-side*0.6))
			Road.RIDE:
				k.tube(Vector3.ZERO,Vector3.UP*2.71,0.6,PINK,0.46)
				for j in 6:
					var a := Basis(Vector3.UP,j*TAU/6)
					k.oval(a*Vector3(1.22,1.41,0),Vector3(0.86,0.55,0.64),GOLD if j%2 else PINK)
				k.tube(Vector3.UP*2.28,Vector3.UP*3.54,2.2,RED,0.13)
			Road.FISH:
				k.oval(Vector3.ZERO,Vector3(2.2,1.86,1.85),ORANGE)
				for side in [-1,1]:
					k.oval(Vector3(side*1.9,0,0),Vector3(1.22,0.24,0.84),GOLD)
					k.oval(Vector3(side*0.78,0.51,1.4),Vector3.ONE*0.55,MILK)
					k.oval(Vector3(side*0.78,0.51,1.79),Vector3.ONE*0.26,DARK)
				k.oval(Vector3(0,-0.15,1.8),Vector3(0.39,0.25,0.18),RED)
			Road.VENT:
				k.tube(Vector3.ZERO,Vector3.UP,3.32,RED,0.56,14)
				for j in 9:
					var p := Basis(Vector3.UP,j*2.4)*Vector3(1.3,0.0,0)
					k.tube(p,p+Vector3.UP*(0.58+j*0.061),1.23,ORANGE if j%2 else GOLD,0.03,7)
			Road.DUCK:
				k.oval(Vector3.UP*1.38,Vector3(2.85,1.54,2.18),GOLD)
				k.oval(Vector3(0,3.2,0.73),Vector3.ONE*1.85,GOLD)
				k.oval(Vector3(0,2.93,2.22),Vector3(1.23,0.34,1.04),ORANGE)
				for side in [-1,1]:
					k.oval(Vector3(side*0.79,3.74,2.21),Vector3.ONE*0.21,DARK)
					k.tube(Vector3(side*2,0.72,1),Vector3(side*2,0.72,1.34),0.73,RED)
			Road.ORBIT:
				hoop(k,5.4,MINT)
		moving.append(k.finish(self))
	if track.id==3:
		for start in [0.08,0.59]:
			for j in 19:
				var k := Kit.new()
				var station: float = track.length*start+j*8
				k.frame = track.pose(-station if track.reverse else station)
				for h in 12:
					var a := Basis(Vector3.BACK,h*PI/12)*Vector3.RIGHT*11.48
					var b := Basis(Vector3.BACK,(h+1)*PI/12)*Vector3.RIGHT*11.48
					k.tube(a,b,0.34,MINT if j%3==0 else BLUE,-1,7)
					var mid := (a+b)*0.512
					k.box(mid,Vector3(3.25,0.13,11.8),Color("13649e") if (h+j)%3 else Color("107db0"),0,Basis(Vector3.BACK,(h+0.5)*PI/12+PI*0.5))
					if (j*11+h)%4==0:
						k.oval(mid*0.88,Vector3(0.12,0.27,1.16),Color("49bddf"))
				k.finish(self,false)

func update(track,t: float):
	for i in moving.size():
		var z = track.zones[i]
		var pos: Vector3 = track.motion(z,t)
		var node = moving[i]
		node.transform = track.pose(z.s,pos.x)
		if z.type==Road.VENT:
			node.scale.y = maxf(pos.y,0.07)
		else:
			node.position.y += pos.y
		match z.type:
			Road.MELON,Road.SNOWBALL:
				node.rotate_object_local(Vector3.BACK,-pos.x*0.52)
			Road.DOLPHIN:
				node.rotate_object_local(Vector3.UP,0 if sin(pos.z*1.76)>0 else PI)
				node.rotate_object_local(Vector3.BACK,-cos(pos.z*1.76)*0.46)
			Road.RIDE,Road.DUST:
				node.rotate_object_local(Vector3.UP,t*4.5)
			Road.WAVE,Road.JELLY:
				node.scale.y = 1.0+0.19*sin(t*9)
			Road.DRONE:
				node.rotate_object_local(Vector3.BACK,0.32*sin(pos.z*1.55))
			Road.TAXI:
				node.rotate_object_local(Vector3.UP,0.11*sin(pos.z*1.85))
			Road.HONEY:
				node.scale.y = 1+0.18*sin(t*6)
			Road.DUCK:
				node.rotate_object_local(Vector3.UP,0.52*cos(t*2))
			Road.FALLS:
				node.scale.y = 1.0+0.016*sin(t*9)

func build_arena(track):
	var k := Kit.new()
	if track.id==track.BOWL:
		k.tube(Vector3.DOWN,Vector3.ZERO,42.0,Color("5f76a4"),-1,72)
		for j in 60:
			var rot := Basis(Vector3.UP,j*TAU/60)
			k.box(rot*Vector3(0,0.51,41.45),Vector3(4.46,1.16,0.9),ORANGE if j%2 else MILK,0,rot)
			k.box(rot*Vector3(0,0.01,35.0),Vector3(3.46,0.035,0.23),GOLD,0,rot)
	else:
		k.box(Vector3.DOWN*0.5,Vector3(84,1,84),Color("74478c"))
		for j in 4:
			var rot := Basis(Vector3.UP,j*PI/2)
			for h in 14:
				k.box(rot*Vector3(6*h-39,0.48,41.45),Vector3(6,1.14,0.9),PINK if h%2 else MILK,0,rot)
			for h in 6:
				k.box(rot*Vector3(0,0,7*h+6),Vector3(0.57,0.032,4.92),MINT,0,rot)
	# Low-contrast inlaid court markings give a sense of speed and
	# distance to the centre, even between stands and pieces of cover.
	var bowl: bool = track.id==track.BOWL
	var stripe := Color("829dc0") if bowl else Color("965aa1")
	for i in 72:
		var a := Basis(Vector3.UP,i*TAU/72)*Vector3.RIGHT
		var b := Basis(Vector3.UP,(i+1)*TAU/72)*Vector3.RIGHT
		var up := Vector3.UP*0.008
		for ring in [9.6,10.35,27]:
			k.quad(a*ring+up,b*ring+up,b*(ring+0.26)+up,a*(ring+0.26)+up,stripe)
		if i%9:
			k.quad(a*1.4+up,b*1.4+up,b*8.7+up,a*8.7+up,stripe)
	for p in track.pillars:
		var base := Vector3(p.x,0,-p.y)
		k.tube(base,base+Vector3.UP*2.34,3,RED,-1,24)
		k.tube(base+Vector3.UP*2,base+Vector3.UP*2.4,3.1,GOLD,-1,24)
	for i in 36:
		var rot := Basis(Vector3.UP,i*TAU/36)
		k.box(rot*Vector3(0,1.46,66),Vector3(11.6,6.4,6.8),BLUE if i%2 else DARK,0,rot)
		for row in 3:
			var y := 4.97+row*2.12
			k.box(rot*Vector3(0,y-1,65+row*2),Vector3(12.1,1.48,3),DARK if row%2 else BLUE,0,rot)
			for j in 5:
				k.oval(rot*Vector3(2.28*j-4.46,y+0.62+0.31*sin(j*i),64+row*2),Vector3.ONE*1.21,[PINK,GOLD,MINT,RED,MILK][(j+i+row)%5],8,5)
		if i%2==0:
			var base := rot*Vector3(0,8,69)
			k.tube(base,base+Vector3.UP*10,0.25,MILK,-1,6)
			k.box(base+rot*Vector3(3,7.8,0),Vector3(6.0,4.3,0.26),RED if i%4 else GOLD,0,rot)
			k.box(base+rot*Vector3(3,8.5,0),Vector3(6.1,0.68,0.3),MILK,0,rot)
			var top := rot*Vector3(0,14,90)
			k.oval(top,Vector3(8.2,13+8*sin(i),8.2),Color("23acca") if track.id==track.BOWL else Color("d76cb2"))
	k.finish(self)
	for p in track.gates:
		var gem := Kit.new()
		gem.oval(Vector3.ZERO,Vector3.ONE*1.26,ORANGE)
		gem.oval(Vector3(0.48,1.23,0),Vector3(0.81,0.23,0.45),MINT)
		gem.tube(Vector3(0,-0.16,0),Vector3(0,0.16,0),1.32,MILK)
		var node := gem.finish(self)
		node.position = Vector3(p.x,1.58,-p.y)
		pickup.append(node)
