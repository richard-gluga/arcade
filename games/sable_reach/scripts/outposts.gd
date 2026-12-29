extends "res://scripts/models.gd"

func harbour(kind: int,tint: Color) -> Mesh:
	begin()
	var count: int=[3,6,4,5,8,3][kind]
	for i in count:
		var a:=i*TAU/count+.5*PI
		var spread:=PI/count
		var cut: float=[.75,.59,.34,.93,.77,.44][kind]*spread
		for j in 7:
			var b:=a-cut+cut*2.*j/7.
			var c:=b+cut*1.93/7.
			arc_segment(b,c,43,62,12.,WHITE if j%2 else METAL)
			arc_segment(b,c,45,60,12.7,INK)
			arc_segment(b,c,48,50,13.2,tint,true)
			arc_segment(b,c,53,58,13.3,DARK)
			for light in 3:
				var t:=lerpf(b,c,.14+.31*light)
				arc_segment(t,t+(c-b)*.10,55,56,13.8,GOLD,true)
		arc_segment(a-.08,a+.08,15,72,5.,DARK)
		arc_segment(a-.05,a+.05,19,46,6.,METAL)
		arc_segment(a-.12,a+.12,63,69,8.,tint)
		var x:=cos(a)*41.
		var y:=sin(a)*41.
		loft([[x,y,-24,5,5],[x,y,-16,9,9],[x,y,21,8,8],[x,y,29,4,4]],WHITE,false,.41)
		for k in 3: box(x,y,7*k-3,18.,17.,2.6,INK)
		box(x,y,29.,5,5,2,tint,true)
		if kind in [1,4,5]:
			arc_segment(a+cut,a+spread*2-cut,37,39,3.,GOLD,true)
	loft([[0,0,-36,11,11],[0,0,-18,23,23],[0,0,18,23,23],[0,0,32,17,17]],DARK,false,.414)
	for i in 3:
		var r:=15.-i*4.
		loft([[0,0,31+i,r,r],[0,0,32+i*1.3,r,r]], [WHITE,tint,INK][i],i==1,.414)
	for i in 32:
		var a:=TAU*i/32.
		arc_segment(a,a+.18,25,29,14.,tint if i%4==0 else METAL,i%4==0)
	return finish()

func astrolabe() -> Mesh:
	begin()
	for i in 36:
		var a:=TAU*i/36.
		arc_segment(a,a+.159,25.,29.,4.,DARK)
		arc_segment(a,a+.142,26.,27.,4.5,GOLD,true)
		arc_segment(a+.012,a+.132,30.,31.,2.,WHITE)
		if i%6==0:
			arc_segment(a-.024,a+.18,29.,36.,5.,METAL)
			arc_segment(a+.025,a+.13,31.,34.,5.6,ICE,true)
			arc_segment(a+.036,a+.116,16.,25.,2.4,WHITE)
	for i in 8:
		var p:=Vector3(cos(TAU*i/8.),sin(TAU*i/8.),0.)*9.
		var q:=p.rotated(Vector3.BACK,TAU/8.)
		tri(p,q,Vector3.BACK*16.,GOLD if i%2 else ICE,true)
		tri(q,p,Vector3.FORWARD*16.,WHITE,true)
	return finish()

func charge() -> Mesh:
	begin()
	box(0,0,0,11,11,11,DARK)
	for i in 4:
		var a:=i*TAU/4.
		arc_segment(a-.25,a+.25,4.,10.,1.6,RED,true)
		arc_segment(a-.09,a+.09,10.,14.,1.,WHITE)
	box(0,0,0,4,4,13,RED,true)
	return finish()

func shrine() -> Mesh:
	begin()
	for i in 12:
		var a:=TAU*i/12.
		var x:=cos(a)*52.
		var y:=sin(a)*52.
		loft([[x,y,-39,3,3],[x,y,-12,9,9],[x,y,12,8,8],[x,y,37,1.2,1.2]],WHITE,false,.31)
		box(x,y,10,16,16,3,GOLD,true)
		arc_segment(a-.24,a+.24,44,51,4,INK)
		arc_segment(a-.24,a+.24,40,42,3,GOLD,true)
		arc_segment(a-.21,a+.21,28,30,2,ICE,true)
	return finish()

func marvel(id: int) -> Mesh:
	begin()
	match id:
		0:
			for j in 36:
				var t:=TAU*j/36.
				arc_segment(t,t+.15,18,36,6.,DARK)
				arc_segment(t,t+.15,19,21,7.,GOLD,true)
				arc_segment(t,t+.115,27,34,7.,RED)
				arc_segment(t,t+.095,34,49 if j%3 else 62,3.,WHITE)
				arc_segment(t,t+.09,36,46,4.,GOLD,true)
			loft([[0,0,-16,2,2],[0,0,0,13,13],[0,0,16,2,2]],GOLD,true,.414)
		1:
			for j in 32:
				var t:=j*TAU/24.
				var x:=cos(t)*24.
				var y:=float(j*3-47)
				var z:=sin(t)*24.
				for s in [-1,1]:
					loft([[s*x,y,z*s-7,1,1],[s*x,y,z*s,6,5],[s*x,y,z*s+7,.2,.2]],Color("4f9bd7") if j%3 else ICE,j%4==0)
					for k in 7: box(s*x*k/7.,y,s*z*k/7.,2,1.,2,WHITE)
		2:
			loft([[0,0,-38,2,2],[0,0,-17,14,7],[0,0,2,19,9],[0,0,24,7,5],[0,3,64,.6,.8]],Color("2c709e"))
			for j in 16:
				var r:=sin((j+1)*PI/17.)
				box(0,7*r,-30+3*j,14*r,3.,1.2,ICE,true)
			for s in [-1,1]:
				wing(s,[5,0,-15,23,7],[36,4,-5,19,3.7],Color("5ccbbb"))
				wing(s,[35,4,-5,19,3.7],[70,-8,21,24,.3],Color("4385b0"))
				wing(s,[12,1,-12,-9,3],[68,-7,20,23,.6],ICE,true)
				for j in 6: box(s*(11+j*3),6.,-9+j*2.,1.5,1.1,2.,Color("afffc5"),true)
		3:
			loft([[0,0,-59,6,5],[0,0,-43,14,14],[0,0,44,10,12],[0,0,55,8,9]],METAL)
			for i in 10:
				for s in [-1,1]:
					box(s*13.,1.,i*8-36,10.,16.,6.,WHITE if i%3 else GOLD)
					box(s*16.,4.,i*8-36,5.,5.,6.5,DARK)
					box(s*17.,4.,i*8-36,4.,1.,6.8,ICE,true)
			for j in 48:
				var t:=j*TAU/48.
				arc_segment(t,t+.126,27.,34.,6.,WHITE if j%6 else RED)
				arc_segment(t,t+.115,30.,32.,6.6,GOLD,true)
				if j%6==0: arc_segment(t,t+.09,10.,29.,2.,METAL)
		4:
			for j in 90:
				var t:=j*TAU/90.
				arc_segment(t,t+.07,20.8,21.6,.52,WHITE,true)
				arc_segment(t,t+.068,21.6,22.4,.49,Color("f69d4d"),true)
				arc_segment(t,t+.062,24.1,24.4,.4,Color("af69ce"),true)
		5:
			for i in 14:
				var t:=TAU*i/14.
				var radius:=57. if i%2==0 else 41.
				arc_segment(t,t+.37,8.,radius*.72,3.,Color("f09c50"))
				arc_segment(t+.04,t+.33,11.,radius*.95,4.,WHITE)
				arc_segment(t+.135,t+.22,10.,radius,5.,GOLD,true)
				arc_segment(t,t+.365,5.,15.,8.,ICE,true)
	return finish()
