extends Node3D
## Optional elevated roads. The mint arrows always indicate the choice of lane.
const Kit = preload("res://scripts/mesh_kit.gd")
const NAVY = Color("18224a")
const GOLD = Color("ffdc24")
const CREAM = Color("fff7e2")
const MINT = Color("30ffd4")
const PINK = Color("ff538a")
var gate: MeshInstance3D
var token: MeshInstance3D
var road := []
# Short sections at the merges let a camera follow the lower road while
# keeping the supported center span visible from either direction.
const EDGES = [0,12,21,30,50,59,68,80]
var scenery: MeshInstance3D
var title: Label3D

func strip(k,a,b,left,right,h,y,col):
	k.frame = Transform3D.IDENTITY
	var l := Vector3(left,h,0)
	var r := Vector3(right,y,0)
	k.quad(a*r,a*l,b*l,b*r,col)

func build(track):
	var cut = track.cut
	var deck: Color = [Color("c77a40"),Color("805746"),Color("d54fa2"),Color("286a94"),Color("454878"),
		Color("d46042"),Color("5729a8"),Color("379edf"),Color("dc7626"),Color("383376")][track.id]
	var rail: Color = [MINT,GOLD,PINK,Color("469aff"),Color("ff491a"),Color("264eff"),
		Color("ff68f0"),Color("8dfbff"),GOLD,Color("ff4297")][track.id]
	for sector in EDGES.size()-1:
		var k := Kit.new()
		for j in range(EDGES[sector],EDGES[sector+1]):
			var a = cut.at(j/80.0)
			var b = cut.at((j+1)/80.0)
			# Thin edge faces intersect the original deck only at the merges.
			var pavement := deck
			match track.id:
				0,1:
					if j%2: pavement = deck.lightened(0.17)
				2:
					pavement = Color.from_hsv(fposmod(0.88+0.06*(j/5),1),0.54,0.84)
				5:
					pavement = [Color("fd6963"),Color("ffb42b"),Color("25bfc1"),Color("6380ff")][(j/3)%4]
				8:
					if j%6<2: pavement = Color("f78d38")
			strip(k,a,b,-4.19,4.19,0.07,0.07,pavement)
			if track.id in [1,9]:
				for x in [-2.0,2.0]:
					strip(k,a,b,x-0.12,x+0.12,0.12,0.12,Color("cfcdf7") if track.id==1 else MINT)
			if track.id in [0,1,5,9]:
				k.frame = a
				k.box(Vector3(0,0.076,0),Vector3(8.0,0.032,0.11),NAVY if track.id!=0 else Color("864428"))
			if track.id in [4,6]:
				for x in [-1,1]:
					strip(k,a,b,x*3.3-0.14,x*3.3+0.14,0.09,0.09,GOLD if track.id==4 else PINK)
			for side in [-1,1]:
				var x: float = 4.15*side
				strip(k,a,b,side*3.67,x,0.09,0.09,CREAM if (j/2)%2 else rail)
				if j>5 and j<74:
					var l = a if side>0 else b
					var r = b if side>0 else a
					strip(k,l,r,x,x,0.09,0.69,rail)
					strip(k,r,l,x,x,-0.65,0.69,NAVY)
					strip(k,a,b,x-0.15,x+0.15,0.69,0.69,GOLD if j%4==0 else CREAM)
				if j%4==0 and j>=8 and j<=72:
					k.frame = a
					k.oval(Vector3(x,0.82,0),Vector3.ONE*0.22,GOLD,8,5)
			if j%10==5:
				k.frame = a
				for side in [-1,1]:
					k.box(Vector3(side*0.84,0.092,0),Vector3(2.03,0.045,0.45),MINT,0,Basis(Vector3.UP,-side*0.45))
		road.append(k.finish(self,false))
	var entrance := Kit.new()
	entrance.frame = track.pose(cut.start,cut.lane)
	for side in [-1,1]:
		var p := Vector3(side*4.04,0,0)
		entrance.tube(p,p+Vector3.UP*6.1,0.29,NAVY)
		for n in 4:
			entrance.tube(p+Vector3.UP*(0.5+n*1.3),p+Vector3.UP*(1.1+n*1.3),0.305,MINT)
		entrance.oval(p+Vector3.UP*6.3,Vector3.ONE*0.55,GOLD)
	entrance.box(Vector3(0,6.35,0),Vector3(8.46,1.9,0.67),MINT,0.16)
	entrance.box(Vector3(0,6.35,0.14),Vector3(8.22,1.66,0.72),NAVY,0.16)
	for n in 4:
		entrance.frame = track.pose(cut.start-4.3*n-2.2,cut.lane)
		for side in [-1,1]:
			entrance.box(Vector3(side*1.11,0.042,0),Vector3(2.68,0.05,0.82),MINT,0,Basis(Vector3.UP,-side*0.51))
	gate = entrance.finish(self)
	title = Label3D.new()
	title.font = preload("res://art/NotoSansDisplay-BlackItalic.ttf")
	title.text = cut.title.to_upper()
	title.font_size = 96
	title.modulate = GOLD
	title.pixel_size = 0.012
	title.transform = track.pose(cut.start,cut.lane).translated_local(Vector3(0,6.31,0.57))
	gate.add_child(title)
	var coin := Kit.new()
	for side in [-1,1]:
		coin.tube(Vector3.ZERO,Vector3.BACK*0.21*side,1.26,GOLD,-1,16)
		coin.tube(Vector3.BACK*0.21*side,Vector3.BACK*0.23*side,1.06,NAVY,-1,16)
		for j in 5:
			var rot := Basis(Vector3.BACK,j*TAU/5)
			coin.tube(Vector3.BACK*0.25*side,rot*Vector3(0,0.95,0.25*side),0.39,GOLD,0.024,6)
	token = coin.finish(self)
	themed_section(track)

func station(cut,t: float) -> Transform3D:
	# Supports stay at the same physical sites when travelling backwards.
	return cut.at(1.0-t if reversed_route else t)

var reversed_route := false
func themed_section(track):
	reversed_route = track.reverse
	var cut = track.cut
	var k := Kit.new()
	# Keep the first and last fifth clear so the fork and rejoin are readable.
	match track.id:
		0:
			for side in [-1,1]:
				var prev := Vector3.ZERO
				for j in 11:
					var p: Vector3 = station(cut,0.27+j*0.039)*Vector3(4.41*side,0,0)
					k.tube(p-Vector3.UP*13,p+Vector3.UP*2,0.29,Color("813f34"),-1,8)
					k.tube(p+Vector3.UP*1.3,p+Vector3.UP*1.9,0.32,CREAM)
					if j:
						k.tube(prev+Vector3.UP*1.32,p+Vector3.UP*1.32,0.095,CREAM,0.095,6)
					if j%3==0:
						for z in 12:
							var c := p+Vector3.UP*2.9
							var a := Basis(Vector3.BACK,z*TAU/12)*Vector3.UP
							var b := Basis(Vector3.BACK,(z+1)*TAU/12)*Vector3.UP
							k.tube(c+a,c+b,0.32,CREAM if (z/3)%2 else PINK,-1,8)
					prev = p
		1:
			for j in 6:
				k.frame = station(cut,0.38+j*0.05)
				for side in [-1,1]:
					var p := Vector3(4.32*side,0,0)
					k.box(p,Vector3(0.76,14,0.88),Color("843932"))
					k.box(p*0.78+Vector3.UP*5.5,Vector3(0.55,4.4,0.66),Color("b2633e"),0,Basis(Vector3.BACK,side*0.76))
					k.box(p+Vector3.UP*2.5,Vector3(0.89,0.75,0.91),NAVY)
					k.oval(p*0.9+Vector3(0,2.52,0.41),Vector3.ONE*0.39,GOLD)
				k.box(Vector3.UP*6.76,Vector3(10.3,0.94,1),Color("ad5835"))
				for n in 4:
					k.box(Vector3(2*n-3,6.8,0.54),Vector3(1.06,0.9,0.12),GOLD,0,Basis(Vector3.BACK,-0.32))
		2:
			for j in 6:
				k.frame = station(cut,0.34+0.058*j)
				for s in [-1,1]:
					var p := Vector3(4.6*s,0,0)
					k.tube(p,p+Vector3.UP*7.4,0.1,CREAM)
					k.oval(p+Vector3.UP*7.55,Vector3.ONE*0.51,PINK if s>0 else GOLD)
					for n in 3:
						var balloon := p+Vector3(s*(0.4+n*0.95),2.6+n+sin(j*1.7),0)
						k.tube(p,balloon,0.044,CREAM,-1,5)
						k.oval(balloon,Vector3(0.81,1.04,0.83),[GOLD,PINK,MINT][(j+n)%3],10,7)
				if j%2==0:
					for n in 11:
						var p := Vector3(0.87*n-4.35,6.54+0.032*pow(n-5,2),0)
						k.tube(p,p+Vector3.DOWN*0.92,0.46,[CREAM,GOLD,PINK][n%3],0,4)
		3:
			for j in 6:
				k.frame = station(cut,0.39+j*0.05)
				for h in 12:
					var a := Basis(Vector3.BACK,h*PI/12)*Vector3.RIGHT*6.1
					var b := Basis(Vector3.BACK,(h+1)*PI/12)*Vector3.RIGHT*6.1
					var mid := (a+b)*0.52
					k.tube(a,b,0.23,MINT if h%3 else CREAM,-1,7)
					if h>=3 and h<=8:
						k.box(mid,Vector3(2.27,0.23,6.23),Color("104e87"),0,Basis(Vector3.BACK,(h+0.5)*PI/12+PI/2))
				for s in [-1,1]:
					for n in 5:
						var p := Vector3(s*(4.6+0.25*sin(n)),n+sin(j*2.6),0)
						k.oval(p,Vector3.ONE*(0.27+0.17*sin(n+j)),CREAM if n%2 else MINT,8,6)
		4:
			for j in 6:
				k.frame = station(cut,0.30+j*0.052)
				for s in [-1,1]:
					var p := Vector3(5.74*s,0,0)
					k.tube(p+Vector3.DOWN*11,p+Vector3.UP,1.3,NAVY,0.93,7)
					k.tube(p+Vector3.UP*0.5,p+Vector3.UP*1.2,1.11,Color("ff4719"),1.27,7)
					for n in 3:
						var tip := p+Vector3(0.56*sin(n*2),2.8+1.36*cos(j*5+n),0.42*n)
						k.tube(p+Vector3.UP,tip,0.92,GOLD if n==2 else Color("ff7114"),0.04,7)
						k.oval(tip+Vector3.UP*1.16,Vector3.ONE*0.18,GOLD,6,4)
		5:
			for j in 5:
				k.frame = station(cut,0.37+0.055*j)
				for s in [-1,1]:
					for n in 4:
						var p := Vector3(4.84*s,0.76+n*1.52,0)
						var c: Color = [GOLD,PINK,MINT,Color("147eff")][(j+n)%4]
						k.box(p,Vector3(1.77,1.5,1.58),c,0.17)
						k.oval(p+Vector3.BACK*0.81,Vector3(0.4,0.4,0.08),CREAM)
				if j%2==0:
					k.box(Vector3.UP*6.95,Vector3(11.5,1.82,1.88),GOLD,0.24)
					for n in 7:
						k.tube(Vector3(1.56*n-4.68,7.77,0),Vector3(1.56*n-4.68,8.24,0),0.6,GOLD)
		6:
			for j in 7:
				k.frame = station(cut,0.32+0.04*j)
				for h in 10:
					var a := Basis(Vector3.BACK,h*TAU/10+0.12*j)
					var b := Basis(Vector3.BACK,(h+1)*TAU/10+0.12*j)
					var p := Vector3.UP*3.86
					k.tube(p+a*Vector3.UP*(5.3 if h%2 else 8.15),p+b*Vector3.UP*(8.15 if h%2 else 5.3),0.22,GOLD if j%2 else MINT,0.22,6)
		8:
			for j in 4:
				k.frame = station(cut,0.431+0.057*j)
				for h in 3:
					var a := Basis(Vector3.BACK,h*PI/3)*Vector3.RIGHT*6.6
					var b := Basis(Vector3.BACK,(h+1)*PI/3)*Vector3.RIGHT*6.6
					k.tube(a,b,0.49,GOLD,0.49,6)
					var mid := (a+b)*0.56
					k.box(mid,Vector3(7.7,0.82,6.2),Color("eb891e") if h!=1 else Color("ffb823"),0.26,Basis(Vector3.BACK,(h+0.5)*PI/3+PI/2))
				for s in [-1,1]:
					var p := Vector3(s*3.39,5.75,1.83)
					k.oval(p,Vector3(0.59,1.35+sin(j)*0.43,0.56),GOLD)
					k.oval(p+Vector3.DOWN*2.31,Vector3.ONE*0.29,GOLD)
		9:
			for j in 8:
				k.frame = station(cut,0.29+j*0.047)
				for s in [-1,1]:
					var p := Vector3(4.68*s,0,0)
					k.box(p+Vector3.DOWN*3.9,Vector3(0.63,21,0.63),NAVY)
					k.box(p+Vector3.UP*3.56,Vector3(0.69,5,0.66),PINK if s<0 else MINT)
					k.box(p+Vector3.UP*3.56,Vector3(0.72,4.87,0.54),NAVY)
				k.box(Vector3.UP*6.81,Vector3(10.2,0.64,1.31),NAVY)
				for s in [-1,1]:
					k.box(Vector3(s*2.56,6.72,0.68),Vector3(4.86,0.29,0.15),MINT if s==1 else PINK)
	if track.id==7:
		for j in 6:
			k.frame = station(cut,0.32+0.051*j)
			for h in 8:
				var a := Basis(Vector3.BACK,h*PI/8)*Vector3.RIGHT*5.6
				var b := Basis(Vector3.BACK,(h+1)*PI/8)*Vector3.RIGHT*5.6
				var mid := (a+b)*0.5
				k.box(mid,Vector3(4.6,1.12,7.3),[Color("317fca"),Color("489fc9"),Color("48cfde")][(h+j)%3],0.33,Basis(Vector3.BACK,(h+0.5)*PI/8+PI/2))
				if j%2==0:
					k.tube(a*0.87,b*0.87,0.22,CREAM,0.22,6)
				if h==1 or h==6:
					k.tube(mid,mid+Vector3.DOWN*(1.5+sin(j*5)*0.5),0.53,MINT,0.06,6)
	scenery = k.finish(self)

func update(race):
	var cut = race.track.cut
	var visible_gate := 0
	var visible_token := 0
	var mask := [0,0,0,0,0,0,0]
	for i in race.humans:
		var c = race.cars[i]
		var t: float = cut.progress(c.s)
		if race.gap(c.s,cut.start)>-0.8:
			visible_gate |= 2<<i
		if (t<cut.marker and (c.branch or t<0)) and c.prize_lap<int(c.s/cut.lap):
			visible_token |= 2<<i
		# A missed entrance stays on the lower road. Cull sections only for
		# that camera as it goes through their merge footprint.
		for j in road.size():
			if c.branch or t<0 or j==3 or t<EDGES[j]/80.0-0.095 or t>EDGES[j+1]/80.0+0.17:
				mask[j] |= 2<<i
	gate.layers = visible_gate
	title.layers = visible_gate
	for j in road.size():
		road[j].layers = mask[j]
	token.layers = visible_token
	token.transform = cut.at(cut.marker,cut.prize_x(race.time))
	token.translate_object_local(Vector3.UP*(1.85+0.23*sin(race.time*5)))
	token.rotate_object_local(Vector3.UP,sin(4*race.time)*0.89)
