extends "res://scripts/models.gd"

const PLATE = Color("71879e")
const BLUE = Color("274c65")
const RUST = Color("ed5728")
const LAMP = Color("ffde8f")

func deck(side: int,outer: bool) -> Mesh:
	begin()
	var span := 132. if outer else 142.
	var x := side*(400. if outer else 139.)
	loft([[x,-88,-173,span*.74,31],[x,-88,-117,span,48],[x,-88,93,span,49],[x,-87,148,span*.9,26]],INK)
	loft([[x,66,-167,span*.7,16],[x,66,-110,span,28],[x,66,110,span*.91,24],[x,66,133,span*.78,11]],DARK)
	box(x,0,-112,span*1.96,202,82,BLUE)
	for i in 6:
		var a := x+side*(i-2.5)*span*.315
		var paint := RUST if i==2 and outer else (WHITE if i%3==1 else PLATE)
		var z := 146.-absf(i-2.5)*6.
		box(a,-91,z-19,span*.294,74,56,paint)
		box(a,-92,z+9,span*.267,25,5,INK)
		box(a,-53,z+9,span*.26,4,6,ICE,true)
		box(a,67,z-26,span*.299,39,25,paint)
		box(a,66,z-13,span*.27,16,5,INK)
		for j in 5:
			box(a+(j-2)*6,-92,z+13,3,5,2,LAMP,true)
			box(a+(j-2)*6,66,z-9,4,3,2,ICE if outer else LAMP,true)
		box(a,92,-12,span*.296,8,211,paint)
		box(a,97,-6,span*.26,3,131,DARK)
		for j in 3: box(a,100,21+j*12,span*.24,3,6,METAL)
		for b in [-1,1]:
			box(a+13*b,38,-7,1.9,3,191,ICE if i%3==1 else METAL,i%3==1)
			box(a+13*b,-37,-7,2.,3,191,GOLD if i%3==1 else BLUE,i%3==1)
			for y in [-38,39]:
				box(a,y,b*51,18,4,86,PLATE if i%2==0 else DARK)
				for t in 3:
					box(a,y-sign(y)*2.2,b*47+t*9,10,.8,5,INK)
		if i%2==0: box(a,-144,20,19,28,133,DARK)
	if outer:
		box(side*513,-84,20,62,110,266,DARK)
		box(side*521,-85,97,50,84,151,RUST)
		box(side*522,-85,170,41,72,15,INK)
		for j in 6: box(side*522,-106+j*9,179,26,3,6,ICE,true)
		box(side*471,89,-75,66,41,64,PLATE)
	else:
		box(side*50,114,-37,103,67,126,DARK)
		box(side*61,151,-45,118,29,101,PLATE)
		box(side*59,153,9,102,11,12,INK)
		box(side*55,116,27,98,33,7,BLUE)
		for j in 6:
			box(side*(14+j*16),115,33,11,31,6,METAL)
			box(side*(14+j*16),116,37,7,5,4,ICE,true)
		for i in 11: box(side*(14+i*9),153,16,6,6,4,LAMP,true)
		for i in 4:
			box(side*(19+i*21),166,-73,4,65-i*8,6,METAL)
			box(side*(19+i*21),199-i*4,-73,5,4,7,RED,true)
		box(side*42,0,-20,84,96,172,INK)
		for j in 8: box(side*69,-28+j*8,68,16,3,4,RUST,true)
	for k in range(5):
		box(x+side*(k-2)*43,-112,-180,31,34,32,BLUE)
		box(x+side*(k-2)*43,-112,-198,22,25,10,ICE,true)
	return finish()

func battery() -> Mesh:
	begin()
	for part in [[0,34,15,INK],[10,29,13,RUST],[19,20,14,METAL]]:
		box(0,part[0],0,part[1]*2,part[2],40,part[3])
	for s in [-1,1]:
		box(s*11,14,30,12,14,61,DARK)
		box(s*11,14,57,10,12,19,RED)
		box(s*11,14,67,7,7,4,LAMP,true)
	return finish()

func reactor(core: bool) -> Mesh:
	begin()
	var r:=36. if core else 21.
	for i in 24:
		var a:=i*TAU/24.
		var b:=a+TAU/24.*.941
		arc_segment(a,b,r,r+8.,13.,RUST if i%3==0 else METAL)
		arc_segment(a,b,r-5.,r,15.,RED if core else ICE,true)
	loft([[0,0,-19,r*.81,r*.81],[0,0,11,r*.79,r*.79],[0,0,16,r*.54,r*.54]],GOLD if core else ICE,true,.414)
	var shape:=finish()
	var field:=ShaderMaterial.new()
	field.shader=preload("res://shaders/reactor.gdshader")
	field.set_shader_parameter("unstable",core)
	shape.surface_set_material(0,field)
	return shape

func special(kind: int) -> Mesh:
	begin()
	var paint: Color=[RUST,Color("9566f5"),Color("d5f94b"),Color("12e0cd"),Color("fdac42")][kind-3]
	loft([[0,0,-5.9,.43,.28],[0,.26,-2,1.33,.97],[0,.03,2,1.25,.8],[0,0,3.4,1.,.64]],DARK)
	loft([[0,.53,-4.36,.43,.14],[0,1.17,-1.2,.83,.44],[0,.7,.51,.87,.24]],BLUE)
	box(0,1.1,-.71,1.31,.29,1.29,INK)
	for side in [-1,1]:
		if kind==3:
			wing(side,[.51,.21,-3.38,2.68,.46],[5.29,.21,-1.4,2.63,.33],WHITE)
			wing(side,[1.21,.72,-3.,2.26,.12],[5.23,.56,-.71,1.4,.09],paint)
			for i in 2:
				var x:=float(side)*(3.72+i*1.29)
				loft([[x,0,-4.11,.26,.26],[x,0,-2.79,.62,.64],[x,0,3.05,.61,.56]],METAL,false,.41)
				box(x,.28,1.14,1.12,.78,2.,DARK)
				box(x,0,3.,1.,1.,.27,RUST,true)
			wing(side,[2.,.41,.32,2.94,.27],[2.8,2.4,1.55,3.75,.1],paint)
		elif kind==4:
			wing(side,[.7,.26,-4.91,1.57,.32],[5.7,.77,2.8,3.6,.09],INK)
			wing(side,[.71,.59,-4.56,.7,.07],[5.03,.89,2.1,2.6,.05],DARK)
			wing(side,[2.21,.72,-2.59,-2.27,.055],[5.71,.86,2.8,3.24,.05],paint,true)
			wing(side,[.89,.54,-.21,1.24,.18],[3.27,1.79,1.71,2.84,.06],METAL)
		elif kind==6:
			# Split, forward-swept hydrofoils with a luminous inner edge.
			wing(side,[.45,0,-1.9,2.,.44],[4.76,.58,-5.3,-2.72,.15],WHITE)
			wing(side,[.67,.44,-1.4,1.6,.13],[4.61,.74,-4.9,-3.16,.05],paint)
			wing(side,[1.2,.06,1.9,2.2,.08],[4.76,.55,-2.74,-2.44,.08],ICE,true)
			wing(side,[1.3,.54,.14,2.62,.19],[3.4,2.01,-.31,1.02,.07],WHITE)
			wing(side,[1.4,.74,1.88,2.62,.12],[3.48,2.09,.75,1.05,.08],paint,true)
			box(side*4.62,.6,-4.42,.32,.41,3.78,METAL)
			box(side*4.62,.6,-2.5,.21,.22,.24,ICE,true)
		elif kind==7:
			# Heavy crescent outriggers around inset double rail barrels.
			wing(side,[.42,0,-3.4,2.3,.62],[5.59,.24,-1.2,2.85,.33],INK)
			wing(side,[2.2,.56,-4.,2.56,.12],[5.52,.62,-1.,2.89,.09],paint)
			loft([[side*3.7,.3,-6.,.23,.26],[side*3.7,.3,-1.8,.99,.96],
				[side*3.7,.24,2.93,.77,.85],[side*3.7,.2,3.5,.68,.57]],DARK)
			for n in 4:
				box(side*3.7,1.15,.61*n-1.,1.56,.3,.27,WHITE if n%2 else paint)
				box(side*3.7,.65-n*.27,3.51,1.-.12*n,.12,.19,paint,true)
			for y in [-1,1]:
				wing(side,[3.3,.46,-.36,2.5,.28],[5.1,y*2.21,1.76,3.3,.16],METAL)
				wing(side,[4.8,y*1.88,1.52,3.25,.22],[5.3,y*2.63,2.1,3.46,.1],paint)
		else:
			box(side*3.15,0,.26,4.75,.52,3.39,DARK)
			box(side*4.27,.37,0,2.31,1.64,6.77,WHITE)
			box(side*4.27,1.14,-1.83,2.18,.43,2.25,paint)
			box(side*4.27,.34,3.38,2.,1.32,.3,INK)
			for i in 3:
				box(side*4.27,.36+i*.36,3.56,1.52,.14,.25,paint,true)
				box(side*4.27,1.2,i*.97,1.97,.31,.68,METAL)
			wing(side,[.8,.39,.06,2.36,.34],[.72,2.41,.72,2.77,.14],paint)
		var x:=float(side)*1.54
		for row in [[2.64,.77,paint],[3.2,.69,METAL],[3.5,.66,INK],[3.61,.56,ICE],[3.69,.4,Color.WHITE]]:
			loft([[x,0,row[0]-1.88,row[1],row[1]],[x,0,row[0],row[1],row[1]]],row[2],row[0]>3.6,.414)
	return finish()

func debris_panel() -> Mesh:
	begin()
	box(0,0,0,23.,6.,17.,DARK)
	box(0,3.,0,21.,2.,15.,METAL)
	for i in [-1,1]:
		box(i*7,0,0,3.1,8.2,17.4,RUST)
		box(i*11.6,0,0,1.2,3.3,15.,GOLD,true)
	return finish()

func container() -> Mesh:
	begin()
	box(0,0,0,12,10,16,RUST)
	for side in [-1,1]:
		box(0,0,5*side,13,11,3,WHITE)
		box(6.6*side,0,0,1,3,17,ICE,true)
	box(0,0,8,10,8,2,DARK)
	box(0,0,9,7,1,2,ICE,true)
	return finish()
