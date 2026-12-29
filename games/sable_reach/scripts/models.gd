extends RefCounted

# Merge panels and round sections into one opaque draw per spacecraft.
const INK = Color("172139")
const DARK = Color("303c55")
const METAL = Color("8496a5")
const WHITE = Color("fff5df")
const RED = Color("ff4721")
const ICE = Color("53faff")
const GOLD = Color("ffad44")
const HULL = preload("res://shaders/hull.gdshader")

var builder := SurfaceTool.new()

func begin():
	builder.begin(Mesh.PRIMITIVE_TRIANGLES)

func finish(stone := false) -> ArrayMesh:
	var mat := ShaderMaterial.new()
	mat.shader = HULL
	mat.set_shader_parameter("stone", stone)
	mat.set_shader_parameter("relief", preload("res://art/stone.png"))
	builder.set_material(mat)
	return builder.commit()

func tri(a: Vector3, b: Vector3, c: Vector3, color: Color, lit := false):
	var n := (b-a).cross(c-a).normalized()
	for p in [a,c,b]:
		builder.set_color(color)
		builder.set_normal(n)
		builder.set_uv2(Vector2(float(lit),0))
		builder.add_vertex(p)

func quad(a: Vector3, b: Vector3, c: Vector3, d: Vector3, color: Color, lit := false):
	tri(a,b,c,color,lit)
	tri(a,c,d,color,lit)

# Eight-sided frames along the nose-to-tail axis. x, y, z, half-width, half-height.
func loft(frames: Array, color: Color, glow := false, bevel := .65):
	var prev := []
	var corners := [Vector2(bevel,1), Vector2(-bevel,1), Vector2(-1,bevel), Vector2(-1,-bevel),
		Vector2(-bevel,-1), Vector2(bevel,-1), Vector2(1,-bevel), Vector2(1,bevel)]
	for f in frames:
		var face := []
		var center := Vector3(f[0],f[1],f[2])
		for p in corners:
			face.append(center+Vector3(p.x*f[3],p.y*f[4],0))
		for i in 8:
			if prev.is_empty():
				tri(center, face[i],face[i-1],color,glow)
			else:
				quad(prev[i-1],prev[i],face[i],face[i-1],color,glow)
				if f == frames.back():
					tri(center,face[i-1],face[i],color,glow)
		prev = face

func box(x,y,z,w,h,d,col: Color, lit := false):
	loft([[x,y,z-d/2.,w/2.,h/2.],[x,y,z+d/2.,w/2.,h/2.]],col,lit,.89)

# Spanwise sections for swept wings, rising stabilisers and inlaid stripes.
func wing(side: int, a: Array, b: Array, col: Color, lit := false):
	var loops := []
	for f in [a,b]:
		var line := []
		for p in [[2,1],[3,1],[3,-1],[2,-1]]:
			line.append(Vector3(side*f[0],f[1]+p[1]*f[4],f[p[0]]))
		loops.append(line)
	if side < 0: loops.reverse()
	var l = loops[0]
	var r = loops[1]
	for i in 4:
		quad(l[i-1],l[i],r[i],r[i-1],col,lit)
	quad(l[3],l[2],l[1],l[0],col,lit)
	quad(r[0],r[1],r[2],r[3],col,lit)

func fighter() -> ArrayMesh:
	begin()
	loft([[0,0,-5,.13,.12],[0,.03,-2.2,.66,.4],[0,0,1.6,1.09,.58],[0,-.1,3.25,.52,.28]],DARK)
	loft([[0,.1,-5.25,.11,.11],[0,.32,-1.8,.63,.28],[0,.47,.9,.78,.31],[0,.16,3.05,.51,.2]],WHITE)
	loft([[0,.4,-2.93,.12,.09],[0,.74,-.8,.48,.47],[0,.71,.35,.51,.46],[0,.65,.8,.42,.19]],INK)
	loft([[0,.58,-2.25,.25,.06],[0,.99,-.76,.41,.27],[0,1.,.14,.39,.22]],Color("236586"))
	loft([[0,.94,-.17,.47,.27],[0,.94,-.06,.49,.3]],METAL)
	loft([[0,.72,.28,.49,.45],[0,.66,1.15,.45,.32],[0,.24,2.8,.21,.18]],RED)
	for i in 5:
		box(0,.98-i*.092,1.16+i*.22,.62-i*.058,.09,.13,INK)
	box(0,.02,3.21,.61,.16,.16,ICE,true)
	for s in [-1,1]:
		wing(s,[.48,-.16,-2.85,2.4,.22],[5.38,-.41,2.12,3.38,.055],INK)
		wing(s,[.55,.03,-2.71,1.76,.23],[5.28,-.28,2.17,3.05,.06],WHITE)
		wing(s,[2.05,.13,-.85,1.97,.11],[3.04,-.008,.15,2.27,.07],METAL)
		wing(s,[2.65,.14,-.63,2.16,.061],[2.82,.1,-.44,2.2,.066],INK)
		wing(s,[3.92,-.084,.58,2.79,.116],[4.59,-.16,1.27,2.98,.109],RED)
		wing(s,[4.73,-.17,1.42,3.08,.092],[4.88,-.19,1.6,3.12,.087],RED)
		wing(s,[2.46,-.1,1.99,2.4,.09],[4.63,-.24,2.79,3.16,.061],DARK)
		wing(s,[2.6,-.12,2.42,2.43,.038],[4.35,-.23,3.08,3.1,.018],ICE,true)
		wing(s,[5.04,-.29,1.82,3.35,.103],[5.53,.21,2.42,3.79,.035],RED)
		box(5.54*s,.21,3.32,.12,.095,.96,ICE,true)
		for j in 6:
			box(s*(2.97+.095*j),.132,1.51,.049,.053,.46,INK)
		box(s*1.18,.91,.12,.16,.054,.48,INK)
		box(s*1.18,.947,.03,.09,.025,.19,ICE,true)
		box(s*3.36,.085,.19,.28,.091,.72,INK)
		box(3.37*s,-.12,.37,.32,.33,2.34,DARK)
		box(3.37*s,-.12,-1.1,.17,.18,1.34,METAL)
		box(3.37*s,-.12,-1.72,.21,.22,.33,INK)
		box(3.37*s,.06,.91,.2,.075,1.19,RED)
		var x: float = s*1.54
		loft([[x*.7,0,-2.63,.31,.21],[x,.03,-.4,.83,.69],[x,0,2.78,.8,.74],[x,0,3.53,.63,.57]],INK)
		loft([[x*.75,.18,-2.47,.29,.25],[x,.31,-.13,.82,.53],[x,.34,2.17,.83,.52],[x,.37,2.78,.64,.36]],WHITE)
		loft([[x,.325,.96,.845,.537],[x,.33,1.44,.848,.543]],RED)
		loft([[x,.33,1.57,.844,.532],[x,.33,1.71,.843,.538]],RED)
		box(x,.86,.25,.41,.04,1.33,DARK)
		for i in 4: box(x,.903,-.15+i*.24,.39,.039,.09,METAL)
		wing(s,[1.92,.65,-.27,2.55,.15],[2.72,1.97,2.07,3.34,.058],DARK)
		wing(s,[2.52,1.65,1.45,3.2,.094],[2.69,1.92,1.94,3.35,.069],WHITE)
		wing(s,[2.69,1.92,1.94,3.35,.07],[2.77,2.03,2.14,3.38,.035],RED)
		for i in 3:
			var r := .82-i*.049
			loft([[x,0,2.66+i*.32,r,r*.9],[x,0,2.84+i*.32,r-.02,r*.88]],METAL if i<2 else DARK,false,.414)
		for f in [[3.57,.58,INK],[3.61,.47,ICE],[3.64,.345,Color.WHITE]]:
			loft([[x,0,f[0]-.12,f[1],f[1]*.85],[x,0,f[0],f[1],f[1]*.85]],f[2],true,.414)
		box(s*.83,.11,2.79,.13,.11,1.07,GOLD,true)
	return finish()

func raider() -> ArrayMesh:
	begin()
	loft([[0,0,-4,.35,.39],[0,0,-.3,1.57,1.04],[0,0,2.6,1.21,.71]],INK)
	loft([[0,.12,-3.4,.37,.36],[0,.55,-.55,1.06,.81],[0,.65,2.15,.6,.49]],RED)
	box(0,.65,-2.1,1.39,.31,.67,GOLD,true)
	for s in [-1,1]:
		wing(s,[.65,.02,-1.9,2.6,.42],[5.96,.75,-3.9,-1.7,.18],RED)
		wing(s,[3.26,.45,-3.34,.58,.42],[5.96,.79,-3.94,-1.68,.21],DARK)
		wing(s,[4.85,.61,-4.1,-.6,.24],[5.84,.84,-4.9,-1.61,.19],RED)
		wing(s,[1.52,0,-.92,2,.17],[3.89,-1.88,-1.75,-.61,.09],METAL)
		box(2.11*s,.43,1.64,.86,.69,2.89,DARK)
		box(2.11*s,.43,3.14,.72,.52,.22,Color("ff502c"),true)
		box(5.74*s,.85,-4.42,.41,.34,1.71,GOLD,true)
	return finish()

func rock(seed_id: int) -> ArrayMesh:
	begin()
	var noise := FastNoiseLite.new()
	noise.seed = seed_id
	noise.frequency = 1.34+float(seed_id%9)*.048
	noise.fractal_octaves = 4
	var sphere := SphereMesh.new()
	sphere.radius = 1
	sphere.height = 2
	sphere.radial_segments = 30
	sphere.rings = 18
	var arrays := sphere.get_mesh_arrays()
	var verts: PackedVector3Array = arrays[Mesh.ARRAY_VERTEX]
	var uv: PackedVector2Array = arrays[Mesh.ARRAY_TEX_UV]
	var idx: PackedInt32Array = arrays[Mesh.ARRAY_INDEX]
	for i in verts.size():
		var v := verts[i]
		verts[i] *= Vector3(.99,.7+(seed_id%6)*.051,.79+(seed_id%4)*.063) * (.93+.35*noise.get_noise_3dv(v))
	for i in range(0,idx.size(),3):
		var a := verts[idx[i]]
		var n := (verts[idx[i+2]]-a).cross(verts[idx[i+1]]-a).normalized()
		for j in range(i,i+3):
			var v := verts[idx[j]]
			builder.set_color(Color.WHITE*clampf(v.length(),.56,1.))
			builder.set_normal(n.lerp(v.normalized(),.52).normalized())
			builder.set_uv(uv[idx[j]]*2.)
			builder.add_vertex(v)
	return finish(true)

func station() -> ArrayMesh:
	begin()
	# Split habitation wheel with four ship berths and a central drum.
	for i in 48:
		var a := i*TAU/48.
		var b := a+TAU/48.*.96
		var col := WHITE if i%6>0 else RED
		arc_segment(a,b,54.,68.,9.,col)
		arc_segment(a,b,55.,67.,10.,DARK)
		arc_segment(a,b,57.,64.,10.7,METAL)
		arc_segment(a,b,58.,59.2,11.,GOLD if i%6==0 else ICE,true)
		arc_segment(a,b,43.,46.,7.,INK)
		if i%3==0:
			arc_segment(a,b,41.,49.,9.,WHITE)
		if i%6==0:
			arc_segment(a,b,16.,58.,4.,METAL)
			arc_segment(a+.022,b-.022,16.,57.,5.,INK)
		if i%12==0:
			arc_segment(a,b,65.,76.,16.,DARK)
			arc_segment(a,b,68.,75.,16.4,GOLD,true)
	loft([[0,0,-30,10,10],[0,0,-18,20,20],[0,0,16,20,20],[0,0,27,13,13]],WHITE,false,.414)
	for z in [-18,-10,-2,6,14]:
		loft([[0,0,z,21,21],[0,0,z+4,21,21]],INK,false,.414)
	for f in [[27,13,RED],[29,11,INK],[30,8,ICE],[31,6,DARK]]:
		loft([[0,0,f[0]-3,f[1],f[1]],[0,0,f[0],f[1],f[1]]],f[2],true,.414)
	return finish()

func arc_segment(a,b,r,t,h,col,lit := false):
	var l := Vector3(cos(a),sin(a),0)
	var rgt := Vector3(cos(b),sin(b),0)
	var z: Vector3 = Vector3.BACK*h
	quad(l*r+z,l*t+z,rgt*t+z,rgt*r+z,col,lit)
	quad(l*r-z,rgt*r-z,rgt*t-z,l*t-z,col,lit)
	quad(l*t-z,rgt*t-z,rgt*t+z,l*t+z,col,lit)
	quad(l*r-z,l*r+z,rgt*r+z,rgt*r-z,col,lit)
	quad(l*r-z,l*t-z,l*t+z,l*r+z,col,lit)
	quad(rgt*r-z,rgt*r+z,rgt*t+z,rgt*t-z,col,lit)

func satellite() -> ArrayMesh:
	begin()
	box(0,0,0,10,27,10,WHITE)
	box(0,0,0,12,12,12,DARK)
	box(0,12,0,4,33,4,METAL)
	box(0,29,0,3,3,3,RED,true)
	for s in [-1,1]:
		box(21*s,0,0,32,2,2,METAL)
		for i in 6:
			box(s*(11+i*4.4),0,0,4.,15,.8,Color("33818e"))
	for i in 24: arc_segment(i*TAU/24,(i+.91)*TAU/24,6.,7.,7.,ICE,true)
	return finish()

func freighter() -> ArrayMesh:
	begin()
	loft([[0,0,-4.54,.59,.28],[0,.1,-2.6,1.34,.73],[0,.1,2.7,1.36,.84],[0,0,3.6,.99,.54]],DARK)
	loft([[0,.24,-4.25,.56,.24],[0,.75,-2.3,1.14,.59],[0,.73,-.67,1.21,.62]],WHITE)
	box(0,1.19,-2.14,1.85,.53,1.11,INK)
	box(0,.96,.8,1.86,1.03,3.42,Color("119194"))
	for i in 4: box(0,1.39,-.4+i*.82,2.02,.22,.19,METAL)
	for s in [-1,1]:
		wing(s,[1.,.15,-2.92,2.77,.4],[5.29,.45,-1.34,1.1,.18],Color("19b2af"))
		wing(s,[4.,.42,-1.64,1.62,.24],[4.36,.43,-1.54,1.49,.2],WHITE)
		box(s*4.92,.57,-.77,.71,.76,4.72,DARK)
		box(s*4.92,.71,1.23,.79,.68,1.24,GOLD)
		box(s*4.92,.72,1.93,.53,.46,.13,ICE,true)
		box(s*3.37,.16,-1.32,.3,.34,2.6,METAL)
		box(s*1.55,.32,.1,1.2,1.47,4.52,WHITE)
		for i in 3: box(s*1.58,1.,-.87+i*.64,1.11,.22,.21,DARK)
		wing(s,[1.57,.8,.89,2.19,.31],[1.51,2.1,1.33,3.01,.19],Color("11a895"))
		for f in [[1.4,1.,INK],[2.55,.95,METAL],[2.84,.88,INK],[3.21,.8,GOLD],[3.59,.75,INK],[3.66,.51,ICE],[3.7,.39,Color.WHITE]]:
			loft([[s*1.54,0,f[0]-1.18,f[1],f[1]],[s*1.54,0,f[0],f[1],f[1]]],f[2],f[0]>3.6,.414)
	return finish()

func osprey() -> ArrayMesh:
	begin()
	var gold := Color("ffad32")
	loft([[0,.23,-6.15,.12,.16],[0,.35,-1.22,.8,.53],[0,.1,2.8,.71,.66]],INK)
	loft([[0,.5,-3.41,.14,.21],[0,.97,-.17,.57,.51],[0,.4,1.8,.41,.37]],Color("376d95"))
	for s in [-1,1]:
		wing(s,[.47,.21,-4.56,2.65,.27],[4.84,.16,1.27,3.5,.084],DARK)
		wing(s,[.5,.46,-4.27,1.1,.11],[4.74,.26,1.47,3.3,.048],gold)
		wing(s,[2.91,.2,.68,2.9,.12],[5.35,.51,-1.93,.29,.11],WHITE)
		wing(s,[4.81,.47,-1.38,.94,.11],[5.52,.83,-2.47,-.08,.14],INK)
		wing(s,[.97,.51,-.56,2.35,.19],[.5,2.13,1.66,3.44,.08],gold)
		for k in 4: box(s*(2.72+k*.15),.41,.43+k*.18,.078,.085,.61,INK)
		box(s*3.37,.1,-.12,.22,.26,3.86,DARK)
		box(s*5.35,.91,-1.13,.13,.13,1.93,ICE,true)
		var x := float(s)*1.54
		loft([[x,.29,-2.17,.26,.24],[x,.17,.17,.71,.72],[x,0,3.55,.67,.58]],DARK,false,.41)
		for row in [[2.6,.72,gold],[3.2,.69,METAL],[3.54,.66,INK],[3.61,.55,ICE],[3.66,.4,Color.WHITE]]:
			loft([[x,0,row[0]-.27,row[1],row[1]*.88],[x,0,row[0],row[1],row[1]*.88]],row[2],row[0]>3.6,.414)
	return finish()

func tender() -> ArrayMesh:
	begin()
	box(0,0,0,5,4,28,DARK)
	box(0,1.,-12,10,8,6,WHITE)
	box(0,2.,-15.1,8,1.1,.4,ICE,true)
	for s in [-1,1]:
		for i in 4:
			box(s*4.1,0,-6+i*5,5.6,6,4.66,GOLD if i%2 else RED)
			box(s*4.1,3,-6+i*5,5.8,.61,.75,METAL)
		box(s*3.6,.03,13,5,6,6,INK)
		box(s*3.6,.03,16.1,3.8,4.3,.52,ICE,true)
		box(s*3.6,.03,16.41,3.3,2.9,.26,Color.WHITE,true)
	return finish()

# Porchlight carries two insulated rescue pods and a row of three lamps.
func porchlight() -> ArrayMesh:
	begin()
	loft([[0,0,-14,2.1,1.5],[0,1,-8,4.6,3.8],[0,1,8,3.7,3.],[0,0,13,2.,2.]],WHITE)
	loft([[0,1.,-14.1,2.,.8],[0,2.,-9.,4.5,1.7]],DARK)
	box(0,1,-14.2,3.5,.73,.38,ICE,true)
	box(0,4.,1.,4.,2.,12.,RED)
	for i in 3:
		box(0,5.3,i*3.-2.,2.8,.96,1.5,DARK)
		box(0,5.9,i*3.-2.,2.55,.65,1.27,GOLD,true)
	for side in [-1,1]:
		var x: float=side*6.6
		box(side*4.4,0,1,5.,2.8,12.,METAL)
		loft([[x,0,-8.,1.6,2.],[x,0,-5.,2.8,3.2],[x,0,8.,2.8,3.2],[x,0,11.,1.8,2.]],DARK)
		box(x,0,1.,5.76,6.62,12.,WHITE)
		for z in [-3.,5.]: box(x,0,z,5.91,6.81,1.6,RED)
		box(x,0.,11.2,3.3,3.7,.65,ICE,true)
		box(x,0.,-8.1,2.11,1.34,.45,GOLD,true)
	return finish()

func gantry() -> ArrayMesh:
	begin()
	for i in 4:
		var angle := i*PI*.5
		arc_segment(angle-.085,angle+.085,22.,83.,2.,METAL)
		arc_segment(angle-.054,angle+.054,28.,77.,2.6,DARK)
		arc_segment(angle-.15,angle+.15,67.,75.,4.,RED)
		arc_segment(angle-.025,angle+.025,79.,85.,4.,ICE,true)
		for j in 5:
			arc_segment(angle-.095,angle+.095,34.+j*6.,36.+j*6.,3.1,WHITE)
	return finish()

func gate() -> ArrayMesh:
	begin()
	for i in 24:
		var a := TAU*i/24
		var b := a+TAU*.972/24
		arc_segment(a,b,31.,37.,4.,METAL if i%3 else DARK)
		arc_segment(a,b,30.,31.2,4.6,ICE,true)
		if i%4==0: arc_segment(a,b,37.,44.,5.,GOLD)
	return finish()

# Folding solar vanes give the industrial quay a distinct, wide silhouette.
func sails() -> ArrayMesh:
	begin()
	for side in [-1,1]:
		box(side*93,0,0,92,7,6,METAL)
		for k in 4:
			var x: float = side*(91+15*k)
			box(x,0,0,14,74,4,INK)
			for j in 8:
				var y: float = (j-3.5)*9.
				box(x,y,0,12.5,8.1,4.2,Color("186890") if j%2 else Color("3e608b"))
				box(x,y,0,1.4,8.1,4.4,METAL)
			box(x,36,0,12,2,5,GOLD,true)
			box(x,-36,0,12,2,5,GOLD,true)
	return finish()

# Three pearl crescents turn around the refuge's docking spindle.
func refuge() -> ArrayMesh:
	begin()
	loft([[0,0,-63,7,7],[0,0,-12,26,26],[0,0,19,18,18],[0,0,44,9,9]],WHITE,false,.41)
	for row in [[-32,21,DARK],[-27,24,GOLD],[-14,27,INK],[6,23,METAL],[16,21,DARK],[28,16,ICE],[44,10,GOLD]]:
		loft([[0,0,row[0],row[1],row[1]],[0,0,row[0]+4,row[1],row[1]]],row[2],row[2] in [ICE,GOLD],.41)
	for arm in 3:
		var a := arm*TAU/3.
		arc_segment(a-.08,a+.08,17.,78.,6.,METAL)
		arc_segment(a-.03,a+.03,27.,69.,6.4,ICE,true)
		for j in 14:
			var b := a-.61+j*.111
			var r := 70.+j*2.7
			arc_segment(b,b+.111,r-12.,r+4.,5.,INK)
			arc_segment(b,b+.106,r-8.,r+1.,7.,WHITE)
			arc_segment(b,b+.103,r-11.,r-9.,7.5,GOLD,true)
			if j%3==1: arc_segment(b,b+.094,r-6.,r,9.,Color("be97ff"),true)
	return finish()
