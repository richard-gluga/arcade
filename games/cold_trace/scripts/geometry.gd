extends RefCounted

# One indexed vertex-colour surface per moving part or static sector.
var points := PackedVector3Array()
var normals := PackedVector3Array()
var colours := PackedColorArray()
var indices := PackedInt32Array()
var frame := Transform3D.IDENTITY

func vertex(p: Vector3, n: Vector3, c: Color):
	points.append(frame*p)
	normals.append(frame.basis*n)
	colours.append(c)

func quad(a: Vector3, b: Vector3, c: Vector3, d: Vector3, tint: Color, upper: Color = tint):
	var n := (b-a).cross(c-a).normalized()
	var i := points.size()
	vertex(a,n,tint)
	vertex(b,n,tint)
	vertex(c,n,upper)
	vertex(d,n,upper)
	indices.append_array(PackedInt32Array([i,i+2,i+1,i,i+3,i+2]))

func box(p: Vector3, size: Vector3, col: Color):
	var x := Vector3.RIGHT * size.x*0.5
	var y := Vector3.UP * size.y*0.5
	var z := Vector3.BACK * size.z*0.5
	var dark := col.darkened(0.14)
	quad(p-x-y+z,p+x-y+z,p+x+y+z,p-x+y+z,dark,col)
	quad(p+x-y-z,p-x-y-z,p-x+y-z,p+x+y-z,dark,col)
	quad(p+x-y+z,p+x-y-z,p+x+y-z,p+x+y+z,dark,col)
	quad(p-x-y-z,p-x-y+z,p-x+y+z,p-x+y-z,dark,col)
	quad(p-x+y+z,p+x+y+z,p+x+y-z,p-x+y-z,col)
	quad(p-x-y-z,p+x-y-z,p+x-y+z,p-x-y+z,dark)

# Faceted elliptical cross-sections. Each ring is (height, X radius, Z radius).
func lathe(p: Vector3, rings: Array, col: Color, sides := 10):
	for i in sides:
		var a := Vector2.from_angle(TAU*i/sides)
		var b := a.rotated(TAU/sides)
		for j in rings.size()-1:
			var r: Vector3 = rings[j]
			var s: Vector3 = rings[j+1]
			var low := p+Vector3(b.x*r.y,r.x,b.y*r.z)
			var left := p+Vector3(a.x*r.y,r.x,a.y*r.z)
			var high := p+Vector3(a.x*s.y,s.x,a.y*s.z)
			var right := p+Vector3(b.x*s.y,s.x,b.y*s.z)
			if r.y == 0:
				quad(low,high,right,right,col)
			else:
				quad(low,left,high,right,col.darkened(0.08),col)

func tube(p: Vector3, radius: float, height: float, col: Color, sides := 10):
	var h := height*0.5
	lathe(p,[Vector3(-h,0,0),Vector3(-h,radius,radius),Vector3(h,radius,radius),Vector3(h,0,0)],col,sides)

func beam(a: Vector3, b: Vector3, size: float, col: Color):
	var prev := frame
	var dir := (b-a).normalized()
	var cross := Vector3.UP if absf(dir.y)<0.99 else Vector3.RIGHT
	frame *= Transform3D(Basis.looking_at(dir,cross),(a+b)*0.5)
	box(Vector3.ZERO,Vector3(size,size,a.distance_to(b)),col)
	frame = prev

func disc(p: Vector3, radius: Vector2, tint: Color, core := 0.3):
	for i in 20:
		var a := Vector2.from_angle(TAU*i/20)*radius
		var b := Vector2.from_angle(TAU*(i+1)/20)*radius
		var u := Vector3(a.x,0,a.y)
		var v := Vector3(b.x,0,b.y)
		quad(p+u*core,p+v*core,p,p,tint)
		quad(p+v*core,p+u*core,p+u,p+v,tint,Color(tint,0))

# A short feather around a footprint keeps the corners of a heavy object
# grounded even when shadow maps are disabled for desktop playtesting.
func footprint(size: Vector2, tint: Color):
	var half := Vector3(size.x*.5,.036,size.y*.5)
	var fade := Color(tint,0)
	for i in 4:
		var side := Vector3.RIGHT.rotated(Vector3.UP,i*PI/2)
		var along := side.cross(Vector3.UP)
		var a := half*(side-along)+Vector3.UP*.036
		var b := half*(side+along)+Vector3.UP*.036
		quad(a,b,b+side*.39+along*.39,a+side*.39-along*.39,tint,fade)

func finish(parent: Node3D, material: Material, shadow := true) -> MeshInstance3D:
	var arrays := []
	arrays.resize(Mesh.ARRAY_MAX)
	arrays[Mesh.ARRAY_VERTEX] = points
	arrays[Mesh.ARRAY_NORMAL] = normals
	arrays[Mesh.ARRAY_COLOR] = colours
	arrays[Mesh.ARRAY_INDEX] = indices
	var piece := MeshInstance3D.new()
	var mesh := ArrayMesh.new()
	mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,arrays)
	piece.mesh = mesh
	piece.material_override = material
	if not shadow:
		piece.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	parent.add_child(piece)
	return piece

static func paint(flat := false, transparent := false) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.vertex_color_use_as_albedo = true
	m.vertex_color_is_srgb = true
	m.roughness = 0.86
	if flat:
		m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	if transparent:
		m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
		m.cull_mode = BaseMaterial3D.CULL_DISABLED
	return m
