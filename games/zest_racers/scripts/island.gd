extends Node3D
const Asphalt = preload("res://scripts/asphalt.gd")
const Kit = preload("res://scripts/mesh_kit.gd")
const WHITE = Color("fffadf")
const CORAL = Color("ff394a")
const NAVY = Color("252553")
const MINT = Color("04d7b8")
const LEMON = Color("ffdb24")
const SUN = Color("ff821e")
const GRASS = Color("94dd46")
const ROAD = Color("696b8b")
const BLUE = Color("1973ca")
var track
var rng := RandomNumberGenerator.new()
var fruit := []
var overpass
var turf: Color
var border: Color
var terrain: Color
var asphalt: Color

func build(course):
	track = course
	turf = [GRASS,Color("ffc560"),Color("98d3ff"),Color("25d0c8"),Color("db5643"),Color("fbcb3e"),Color("6d64cd"),Color("eaffff"),Color("9bdd48"),Color("313063")][track.id]
	border = [MINT,Color("ff5963"),Color("ff4fa0"),MINT,CORAL,BLUE,Color("2feaed"),Color("22d0ff"),Color("f5951e"),Color("14eeed")][track.id]
	terrain = [Color("42bba1"),Color("ed7552"),Color("714bbd"),Color("096490"),Color("652b47"),Color("e03e68"),Color("48217f"),Color("5175c4"),Color("4aac57"),Color("171838")][track.id]
	asphalt = [ROAD,Color("91606c"),Color("514985"),Color("24597e"),Color("593c50"),Color("4d74ac"),Color("343473"),Color("5178ae"),Color("af7056"),Color("302d58")][track.id]
	rng.seed = 98+track.id
	overpass = preload("res://scripts/overpass.gd").new()
	add_child(overpass)
	overpass.build(track)
	var palm := palm_mesh()
	var repeat: float = roundf(track.length/41.0)/track.length
	for sector in range(0,ceili(track.length),48):
		var k := Kit.new()
		var road := Kit.new()
		var trees := []
		for i in range(sector,mini(sector+48,ceili(track.length)),2):
			var a: Transform3D = track.pose(i)
			var b: Transform3D = track.pose(minf(i+2,track.length))
			var checker := i%4==0
			var bridge := false
			if track.id==1:
				for z in track.zones:
					if z.type==track.BRIDGE and absf(i+1-z.s)<5:
						bridge = true
			Asphalt.segment(road,a,b,i,minf(i+2,track.length),repeat,bridge,asphalt)
			if i%12==0 and not bridge:
				strip(k,a,b,-0.12,0.12,0.016,0.016,asphalt.lerp(WHITE,0.52))
			for s in [-1,1]:
				strip(k,a,b,s*7.92,s*8.15,0.014,0.014,WHITE)
				var rim := CORAL if checker else WHITE
				strip(k,a,b,s*8.46,s*8.64,0.01,0.115,rim.darkened(0.16))
				strip(k,a,b,s*8.64,s*9.28,0.115,0.115,rim)
				strip(k,a,b,s*9.28,s*9.46,0.115,0.08,rim.darkened(0.29))
				strip(k,a,b,s*9.46,s*15.5,0.08,0.08,turf if (i/6)%2 else turf.darkened(0.065))
				strip(k,a,b,s*15.5,s*17.5,0.08,-0.6,turf.darkened(0.24))
				strip(k,a,b,s*17.5,s*18.2,-0.6,-14,Color("ec9c57") if track.id<3 else terrain)
				if s*track.cut.lane>0 and i>=track.cut.start-10 and i<track.cut.end+10:
					continue
				var bend: float = track.turn(i)
				var outer: bool = s*bend < -0.009
				var wall: float = 1.0 if outer else 0.56
				var tint := WHITE if (i/4)%2==0 else (SUN if outer else border)
				strip(k,a,b,s*11.87,s*11.87,0.06,0.23,NAVY)
				strip(k,a,b,s*11.87,s*11.87,0.23,wall,tint)
				strip(k,a,b,s*11.87,s*12.41,wall,wall,tint)
				if outer and i%12==0:
					k.frame = track.pose(i,s*12.45)
					k.box(Vector3(0,1.8,0),Vector3(0.19,3.4,0.18),NAVY)
					k.frame.basis = k.frame.basis.rotated(k.frame.basis.y,-s*0.62)
					k.box(Vector3(0,2.43,0),Vector3(3.68,2.16,0.19),WHITE,0.09)
					k.box(Vector3(0,2.43,0.068),Vector3(3.48,1.96,0.12),NAVY)
					for x in [-0.66,0.66]:
						for y in [-1,1]:
							k.box(Vector3(x,2.43+y*0.33,0.15),Vector3(1.16,0.43,0.06),LEMON,0,Basis(Vector3.FORWARD,-s*y*0.74))
				if track.id==9:
					strip(k,a,b,s*8.48,s*8.75,0.1,0.1,Color("ff26cd") if s>0 else MINT)
					if i%12==0:
						k.frame = track.pose(i,s*10.5)
						k.box(Vector3.UP*0.07,Vector3(1.3,0.1,6.7),MINT if s>0 else Color("ff4cb3"))
				if i%12==0 and not outer and i>4 and track.id<7:
					k.frame = track.pose(i,s*13.1)
					k.tube(Vector3.ZERO,Vector3(0,4.7,0),0.062,WHITE,-1,6)
					k.box(Vector3(0,3.63,0),Vector3(0.085,2.44,0.86),CORAL if checker and i%24==0 else BLUE)
					k.box(Vector3(0,3.23,0),Vector3(0.09,0.33,0.87),WHITE)
				var station: float = 1.0-i/track.length if track.reverse else i/track.length
				if rng.randf()<(0.24 if track.id==8 else 0.125) and not (track.id==3 and (station<0.28 or station>0.55)):
					var tree: Transform3D = track.pose(i,s*rng.randf_range(14.0,15.4))
					tree.basis = Basis(Vector3.UP,rng.randf()*TAU).scaled(Vector3.ONE*rng.randf_range(0.8,1.45))
					trees.append(tree)
				if i%6==0:
					var bloom := sin(i*0.61+s)
					k.frame = track.pose(i+1.4*bloom,s*(14.1+0.26*bloom))
					k.oval(Vector3(0,0.17,0),Vector3(1.49,1.15+0.48*bloom,1.8),terrain,8,5)
					k.oval(Vector3(-s*0.86,0.58,0.78),Vector3(0.81,0.84,1.1),turf,7,4)
					if bloom>0:
						for j in 3:
							var p := Vector3(-s*1.12,1.42+bloom*0.29-j*0.22,0.9-j*0.48)
							k.oval(p,Vector3.ONE*0.24,[WHITE,LEMON,CORAL][(i/6+j)%3],6,4)
		road.finish(self,false).material_override = Asphalt.surface()
		k.finish(self,false)
		if not trees.is_empty():
			var batch := MultiMesh.new()
			batch.transform_format = MultiMesh.TRANSFORM_3D
			batch.mesh = palm
			batch.instance_count = trees.size()
			for j in trees.size():
				batch.set_instance_transform(j,trees[j])
			var group := MultiMeshInstance3D.new()
			group.multimesh = batch
			add_child(group)
	scenery()
	gate()
	pickups()

func strip(k, a: Transform3D, b: Transform3D, left: float, right: float, y: float, h: float, color: Color):
	k.frame = Transform3D.IDENTITY
	var p := Vector3(left,y,0)
	var q := Vector3(right,h,0)
	if left<right or (left==right and left>0):
		k.quad(a*q,a*p,b*p,b*q,color)
	else:
		k.quad(a*p,a*q,b*q,b*p,color)

func palm_mesh() -> Mesh:
	var k := Kit.new()
	if track.id==1:
		var green := Color("06ba82")
		k.tube(Vector3.ZERO,Vector3(0,5,0),0.68,green)
		k.oval(Vector3(0,5,0),Vector3.ONE*0.68,green)
		for side in [-1,1]:
			var p := Vector3(1.35*side,2+side*0.5,0)
			k.tube(Vector3(0,p.y,0),p,0.388,green)
			k.tube(p,p+Vector3.UP*1.34,0.39,green)
			k.oval(p+Vector3.UP*1.34,Vector3.ONE*0.47,green)
			k.oval(p+Vector3.UP*1.89,Vector3(0.44,0.23,0.44),CORAL)
	elif track.id==2:
		k.tube(Vector3.ZERO,Vector3(0,4.4,0),0.25,NAVY)
		for j in 3:
			k.oval(Vector3(j-1,4.8+sin(PI*0.5*j),0),Vector3(1.48,1.53,1.67),Color("ff78bf") if j!=1 else Color("ffc1eb"))
		k.tube(Vector3(0,1.3,0),Vector3(0,2.5,0),0.31,LEMON)
	elif track.id==3:
		for j in 4:
			colored_branch(k,j)
	elif track.id==4:
		k.tube(Vector3.DOWN,Vector3.UP*7,3.2,terrain,1.4,7)
		k.tube(Vector3.UP*6.62,Vector3.UP*7.48,1.67,CORAL,1.27,7)
		k.oval(Vector3.UP*7.4,Vector3(1.31,0.51,1.31),LEMON)
	elif track.id==5:
		for j in 3:
			k.box(Vector3.UP*(1.31+j*2.66),Vector3.ONE*2.68,[BLUE,CORAL,LEMON][j],0.2,Basis(Vector3.UP,j*0.42))
			k.tube(Vector3.UP*(2.62+j*2.66),Vector3.UP*(2.94+j*2.66),0.87,WHITE)
	elif track.id==6:
		k.tube(Vector3.ZERO,Vector3.UP*5,0.15,MINT)
		k.oval(Vector3.UP*6,Vector3.ONE*1.82,Color("ff64ba"))
		k.tube(Vector3.UP*5.91,Vector3.UP*6.09,2.96,LEMON,-1,20)
	elif track.id==7:
		k.tube(Vector3.ZERO,Vector3.UP*3.5,0.34,NAVY)
		for j in 3:
			var r := 2.15-j*0.46
			var p := Vector3.UP*(1+j*1.85)
			k.tube(p,p+Vector3.UP*3.4,r,Color("006887"),0.1,9)
			k.tube(p+Vector3.UP*0.54,p+Vector3.UP*3.88,r*0.92,Color("efffff"),0,9)
	elif track.id==8:
		k.tube(Vector3.ZERO,Vector3.UP*4.7,0.21,Color("297544"))
		for side in [-1,1]:
			var p := Vector3(side*0.94,2+side*0.4,0)
			k.oval(p,Vector3(1.44,0.41,0.68),GRASS,9,6,Basis(Vector3.BACK,side*0.49))
		var center := Vector3.UP*5.85
		for i in 10:
			var rot := Basis(Vector3.BACK,i*TAU/10)
			k.oval(center+rot*Vector3.UP*1.38,Vector3(0.48,1.2,0.38),LEMON,8,5,rot)
		k.oval(center,Vector3(1.05,1.05,0.59),Color("90412e"))
	elif track.id==9:
		k.box(Vector3.UP*3.84,Vector3(0.27,8.66,0.27),NAVY)
		k.tube(Vector3.UP*7.6,Vector3.UP*7.93,2.23,NAVY,1.2)
		k.tube(Vector3.UP*7.32,Vector3.UP*7.69,1.86,MINT)
		for j in 3:
			k.tube(Vector3.UP*(1.38+0.69*j),Vector3.UP*(1.67+0.69*j),0.28,Color("ff34b5"))
	else:
		coastal_palm(k)
	var node := k.finish(self)
	var result := node.mesh
	node.free()
	return result

func colored_branch(k,j):
	var p := Basis(Vector3.UP,j*1.57)*Vector3(1.81,3.6+j,0)
	k.tube(Vector3.ZERO,p,0.39,CORAL)
	k.oval(p,Vector3(0.64,1.3,0.66),LEMON if j%2 else CORAL)

func coastal_palm(k):
	for i in 6:
		k.tube(Vector3(0.14*i,i,0),Vector3(0.14*(i+1),i+1.02,0),0.42-0.024*i,Color("b5614b") if i%2==0 else Color("db8954"),0.35-0.022*i,8)
	var crown := Vector3(0.84,6.15,0)
	# Fold each frond down along the spine, with a darker underside.
	for j in 10:
		var rot := Basis(Vector3.UP,TAU*j/5.0+0.58*float(j>=5))
		var col := Color("079f65") if j<5 else Color("77dc40")
		var spine := crown
		var width := rot*Vector3(0,-0.12,0.15)
		for step in range(1,6):
			var t := step*0.2
			var end := crown+rot*Vector3(t*4.3,t*(3.9+sin(j)*0.34-5.6*t)+(1.85*t if j>=5 else 0.0),0)
			var edge := rot*Vector3(-0.38,-0.39,0.82)*maxf(0.025,sin(t*PI))
			for side in [-1,1]:
				var flip := Vector3(1,1,side)
				var a := spine+width*flip
				var b := end+edge*flip
				var face := col.lightened(0.15*t) if side>0 else col.darkened(0.14)
				k.quad(spine,end,b,a,face if side>0 else col.darkened(0.24))
				k.quad(a,b,end,spine,face if side<0 else col.darkened(0.24))
			spine = end
			width = edge
		if j<3:
			k.oval(crown+rot*Vector3(0.46,-0.53,0),Vector3.ONE*0.43,SUN,8,5)

func aurora_point(d: int,i: int) -> Vector3:
	var angle := TAU*d/324
	var t := angle-i*TAU/18
	return Vector3(sin(t)*216,46+12*sin(angle*10),cos(t)*216)

func skyline(k,i):
	for j in 4:
		var base := Vector3(j*17.0-24,-12,244+14*sin(i*2+j))
		var h := rng.randf_range(23,82)
		var color: Color = [MINT,Color("fe36ab"),Color("937bff"),LEMON][(i+j)%4]
		k.box(base+Vector3.UP*h*0.5,Vector3(15,h,14),terrain if j%2 else turf)
		k.box(base+Vector3.UP*(h-1.4),Vector3(15.15,0.93,14.2),color)
		k.box(base+Vector3.UP*h,Vector3(8,6,8),NAVY)
		k.tube(base+Vector3.UP*h,base+Vector3.UP*(h+11),0.39,color,0.06,6)
		for n in int((h-5)/4):
			for x in 3:
				if (x+n*2+j)%5:
					k.box(base+Vector3(4.4*x-4.4,n*4+2,-7.16),Vector3(3.22,1.36,0.2),color if (n+j)%3 else Color("564abb"))

func scenery():
	var sea := Kit.new()
	sea.box(Vector3(90,-12,0),Vector3(1000,1,1000),[Color("15cdd2"),Color("da7755"),Color("7444be"),Color("008ab5"),Color("fc5126"),Color("42c2dd"),Color("160c40"),Color("5988e3"),Color("f3aa34"),Color("113466")][track.id])
	sea.finish(self,false)
	for i in 18:
		var k := Kit.new()
		k.frame = Transform3D(Basis(Vector3.UP,i*TAU/18),Vector3(88,0,0))
		if track.id==9:
			skyline(k,i)
			k.finish(self,false)
			continue
		if track.id==6:
			var pos := Vector3(0,30+14*cos(i),211)
			var col: Color = [Color("db43ad"),Color("6bb2ff"),Color("fac93d")][i%3]
			k.oval(pos,Vector3.ONE*(14+i%4*4),col,18,10)
			var tilt := Basis(Vector3.BACK,-0.48+0.14*(i%4))
			k.tube(pos-tilt*Vector3.UP*0.42,pos+tilt*Vector3.UP*0.42,34,Color("fdf2be"),-1,32)
			for j in 28:
				k.oval(Vector3(rng.randf_range(-40,40),rng.randf_range(10,135),200),Vector3.ONE*rng.randf_range(0.26,0.86),WHITE,5,3)
			k.finish(self,false)
			continue
		if track.id==8:
			var hive := Vector3(0,0,238)
			for h in 7:
				var r := 20.0-h*1.26
				k.oval(hive+Vector3.UP*(h*5.4),Vector3(r,6,r),LEMON if h%2 else SUN,15,6)
			k.oval(hive+Vector3(0,12,-16),Vector3(4.7,6.1,1.45),Color("60322a"))
			k.oval(hive+Vector3.UP*38,Vector3(2.41,5,1.2),Color("5e933d"))
		for j in 4:
			var size := rng.randf_range(14,52)
			var r := rng.randf_range(15,42)
			var p := Vector3(rng.randf_range(-41,41),-12,rng.randf_range(240,284))
			if track.id==4:
				p.z += 20
				k.tube(p,p+Vector3.UP*size*1.7,r*1.5,terrain,r*0.38,9)
				k.tube(p+Vector3.UP*size*1.68,p+Vector3.UP*size*1.76,r*0.41,SUN,r*0.36,9)
				for n in 6:
					k.oval(p+Vector3(4*sin(j+n),size*1.77+n*2,3*cos(n)),Vector3.ONE*(1.7-0.19*n),LEMON if n%2 else CORAL,6,4)
				continue
			if track.id==5:
				for n in 3:
					k.box(p+Vector3.UP*(n+0.5)*size*0.62,Vector3(25,size*0.61,22),[BLUE,LEMON,CORAL][(j+n)%3],0.8)
				continue
			if track.id==7:
				p.z += 25
				k.tube(p,p+Vector3.UP*size*1.8,r*1.20,terrain,0,8)
				k.tube(p+Vector3.UP*size*0.96,p+Vector3.UP*size*1.86,r*0.7,turf,0,8)
				continue
			k.oval(p,Vector3(r,size,r),terrain,14,10)
			var base := k.colors.size()
			k.oval(p+Vector3(0,size*0.46,0),Vector3(r*0.934,size*0.73,r*0.942),turf,14,10)
			for n in range(base,k.colors.size()):
				k.colors[n] = terrain.lerp(turf,smoothstep(0.12,1.1,(k.points[n].y-p.y)/size))
		var cloud := Vector3(0,rng.randf_range(38,88),263)
		if track.id==7:
			var ribbon := [Color("00f9dd"),Color("6bfacc"),Color("5aa7e6"),Color("4560bf")]
			for n in 18:
				var d := n+i*18
				var left = aurora_point(d,i)
				var right = aurora_point(d+1,i)
				for h in 3:
					var up := Vector3.UP*6.0*h
					var off := k.points.size()
					k.quad(left+up,left+up+Vector3.UP*6.1,right+up+Vector3.UP*6.1,right+up,ribbon[h])
					k.colors[off+1] = ribbon[h+1]
					k.colors[off+3] = ribbon[h+1]
			k.finish(self,false)
			continue
		for j in 6:
			var r := rng.randf_range(10,18)
			var puff := r*(1.0-absf(j-2.5)*0.24)
			var base := k.colors.size()
			k.oval(cloud+Vector3(11*j-29,puff*0.83,0),Vector3(r,puff*1.15,r),WHITE,10,6)
			for n in range(base,k.colors.size()):
				k.colors[n] = Color("a9cbff").lerp(WHITE,smoothstep(-4.0,7.0,k.points[n].y-cloud.y))
		k.finish(self,false)
	if track.id>=3:
		return
	var sites := [Vector3(-33,-11,-116),Vector3(88,-11,15),Vector3(215,-11,97)]
	if track.id==1:
		sites = [Vector3(-65,-11,-114),Vector3(86,-11,-4),Vector3(280,-11,92)]
	elif track.id==2:
		sites = [Vector3(-41,-11,-93),Vector3(130,-11,84),Vector3(260,-11,-52)]
	for p in sites:
		var k := Kit.new()
		k.frame.origin = p
		k.oval(Vector3.ZERO,Vector3(27,14,26),Color("ffb969"),20,12)
		k.oval(Vector3(0,9,0),Vector3(22,7,22),turf,20,12)
		if track.id==1:
			for j in 5:
				k.tube(Vector3(0,14+j*5,0),Vector3(0,19+j*5,0),13-j,terrain if j%2==0 else SUN,12-j,7)
			k.oval(Vector3(0,44,0),Vector3(12,11.65,12),Color("14a862"),18,12)
			for j in 8:
				k.oval(Vector3(0,44,0),Vector3(12.2,11.9,1.42),Color("74db4e"),16,12,Basis(Vector3.UP,j*PI/8))
			k.finish(self)
			continue
		if track.id==2:
			for side in [-1,1]:
				k.tube(Vector3(side*11,8,0),Vector3(0,37,0),1.3,BLUE)
			k.tube(Vector3(0,37,-4),Vector3(0,37,4),4.3,LEMON)
			for j in 14:
				var d := Basis(Vector3.BACK,j*TAU/14)
				var top := Vector3(0,37,0)+d*Vector3(0,21,0)
				var other := Vector3(0,37,0)+Basis(Vector3.BACK,(j+1)*TAU/14)*Vector3(0,21,0)
				k.tube(Vector3(0,37,0),top,0.36,WHITE)
				k.tube(top,other,0.66,border)
				k.oval(top+Vector3(0,-2,0),Vector3(2.44,3.2,2.64),LEMON if j%2 else MINT)
			k.finish(self)
			continue
		for j in 6:
			k.tube(Vector3(0,14+j*4,0),Vector3(0,18+j*4,0),6.2-j*0.46,CORAL if j%2==0 else WHITE,5.74-j*0.46,20)
		k.tube(Vector3(0,38,0),Vector3(0,39.1,0),5.4,NAVY,-1,20)
		k.tube(Vector3(0,39.1,0),Vector3(0,44,0),3.1,LEMON,-1,16)
		k.tube(Vector3(0,43.5,0),Vector3(0,44.0,0),4.6,NAVY,-1,20)
		k.tube(Vector3(0,38.8,0),Vector3(0,39.1,0),5.45,WHITE,-1,20)
		for j in 16:
			var d := Basis(Vector3.UP,j*TAU/16)*Vector3(5.06,0,0)
			var top := d+Vector3.UP*40.48
			k.tube(d+Vector3.UP*39,top,0.09,NAVY,-1,5)
			k.tube(top,Basis(Vector3.UP,TAU/16)*top,0.14,NAVY,-1,6)
			if j%4==0:
				for level in [24,32]:
					var dir := d.normalized()
					var porthole: Vector3 = Vector3.UP*level+dir*(6.2-(level-14)*0.115)
					k.tube(porthole-dir*0.38,porthole+dir*0.18,1.15,NAVY)
					k.tube(porthole+dir*0.15,porthole+dir*0.24,0.8,MINT)
		for j in 8:
			var d := Basis(Vector3.UP,j*TAU/8)*Vector3(3,0,0)
			k.tube(d+Vector3(0,39,0),d+Vector3(0,44,0),0.22,NAVY)
		k.tube(Vector3(0,44,0),Vector3(0,48,0),5.1,CORAL,0.72,20)
		k.oval(Vector3(0,48,0),Vector3.ONE*1.2,LEMON)
		k.finish(self)

func gate():
	var k := Kit.new()
	k.frame = track.pose(0)
	for s in [-1,1]:
		k.tube(Vector3(10*s,0,0),Vector3(10*s,9,0),0.57,BLUE)
		k.tube(Vector3(10*s,0,0),Vector3(10*s,3,0),0.82,SUN)
		k.tube(Vector3(10*s,2.35,0),Vector3(10*s,2.78,0),0.84,WHITE)
		k.tube(Vector3(10*s,6.6,0),Vector3(10*s,7,0),0.72,LEMON)
		k.oval(Vector3(10*s,9,0),Vector3.ONE*1.34,SUN)
		for j in [-1,1]:
			k.oval(Vector3(10*s+0.65*j,10.33,0),Vector3(0.92,0.36,0.5),MINT,10,6,Basis(Vector3.BACK,j*0.52))
	k.box(Vector3(0,8,0),Vector3(20,2.32,0.64),SUN,0.29)
	k.box(Vector3(0,8,0),Vector3(20,2,0.73),NAVY,0.32)
	for x in 32:
		for y in 2:
			var c := WHITE if (x+y)%2 else NAVY
			k.box(Vector3((x-15.5)*0.53,0.014,-y*0.53),Vector3(0.531,0.022,0.531),c)
			if x<8 or x>=24:
				k.box(Vector3((x-15.5)*0.6,7.7+y*0.6,0.38),Vector3(0.601,0.6,0.05),c)
	k.finish(self)
	var title := Label3D.new()
	title.font = preload("res://art/NotoSansDisplay-BlackItalic.ttf")
	title.text = "ZEST  RACERS"
	title.font_size = 108
	title.modulate = LEMON
	title.pixel_size = 0.013
	title.transform = track.pose(0).translated_local(Vector3(0,8,0.42))
	add_child(title)

func pickups():
	var k := Kit.new()
	for ramp in track.ramps:
		k.frame = track.pose(ramp.x,ramp.y)
		var tilt := Basis(Vector3.RIGHT,0.134)
		k.box(Vector3(0,0.32,2.4),Vector3(6.6,0.19,5.0),NAVY,0.06,tilt)
		for side in [-1,1]:
			k.box(Vector3(3.1*side,0.46,2.4),Vector3(0.3,0.14,5),MINT,0.04,tilt)
			for j in 3:
				k.box(Vector3(side,0.76-j*0.19,0.91+j*1.4),Vector3(2.37,0.09,0.57),WHITE if j==1 else MINT,0,tilt*Basis(Vector3.UP,-side*0.53))
	for pad in track.pads:
		k.frame = track.pose(pad.x,pad.y)
		k.box(Vector3(0,0.057,0),Vector3(4.2,0.088,5.9),SUN)
		for j in [-1,0,1]:
			for s in [-1,1]:
				k.box(Vector3(s*0.84,0.114,j*1.72),Vector3(2.2,0.04,0.68),LEMON if j else WHITE,0,Basis(Vector3.UP,-s*0.48))
	k.finish(self,false)
	var orb := Kit.new()
	orb.oval(Vector3.ZERO,Vector3(0.86,0.8,0.86),SUN,16,12)
	for side in [-1,1]:
		orb.oval(Vector3(side*0.31,0.87,0),Vector3(0.46,0.17,0.27),Color("58eb36") if side<0 else MINT,10,6,Basis(Vector3.BACK,side*0.44))
	orb.tube(Vector3(0,0,-0.836),Vector3(0,0,0.836),0.68,WHITE,-1,24)
	orb.tube(Vector3(0,0,-0.862),Vector3(0,0,0.862),0.57,LEMON,-1,24)
	for i in 4:
		var r := Basis(Vector3.BACK,i*PI*0.25)
		orb.box(Vector3.ZERO,Vector3(0.061,1.17,1.742),WHITE,0,r)
	orb.tube(Vector3(0,0,-0.88),Vector3(0,0,0.88),0.12,WHITE,-1,8)
	var model := orb.finish(self)
	for s in track.gates:
		for x in [-5.4,0,5.4]:
			var f := model if fruit.is_empty() else model.duplicate()
			if f!=model:
				add_child(f)
			f.transform = track.pose(s,x)
			fruit.append(f)
