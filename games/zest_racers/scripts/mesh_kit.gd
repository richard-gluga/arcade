extends RefCounted
## One vertex-colored surface per moving assembly or scenery sector.
var points := PackedVector3Array()
var normals := PackedVector3Array()
var colors := PackedColorArray()
var indices := PackedInt32Array()
var uv := PackedVector2Array()
var frame := Transform3D.IDENTITY
static var paint: StandardMaterial3D

func vertex(p: Vector3, n: Vector3, c: Color):
	points.push_back(frame * p)
	normals.push_back(frame.basis * n)
	colors.push_back(c)

# Each grid cell has a right and a down edge. Godot faces clockwise triangles.
func cell(i: int, step: int, reverse := false):
	var a := i + (step if reverse else 1)
	var b := i + (1 if reverse else step)
	indices.append_array(PackedInt32Array([i,a,b,a,i+step+1,b]))

func quad(a: Vector3, b: Vector3, c: Vector3, d: Vector3, color: Color):
	var n := (d-a).cross(b-a).normalized()
	cell(points.size(),2)
	for p in [a,b,d,c]:
		vertex(p,n,color)

func box(p: Vector3, size: Vector3, color: Color, r := 0.0, rot := Basis.IDENTITY):
	var half := size*0.5
	var inner := half - Vector3.ONE*r
	var steps := 3 if r>0 else 1
	for i in 6:
		var face := Vector3.ZERO
		face[i%3] = 1.0 if i<3 else -1.0
		var right := Vector3.ZERO
		right[(i+1)%3] = 1
		var down := right.cross(face)
		for y in steps+1:
			for x in steps+1:
				var q := (face + right*signf(x-steps*0.5) + down*signf(y-steps*0.5))*half
				var n := face
				if r>0:
					if x==1 or x==2:
						q[(i+1)%3] *= inner[(i+1)%3]/half[(i+1)%3]
					else:
						n += right*signf(x-1.5)
					if y==1 or y==2:
						q[(i+2)%3] *= inner[(i+2)%3]/half[(i+2)%3]
					else:
						n += down*signf(y-1.5)
					n = n.normalized()
					q = q.clamp(-inner, inner)+n*r
				if x<steps and y<steps:
					cell(points.size(),steps+1)
				vertex(p+rot*q,rot*n,color)

func oval(p: Vector3, radii: Vector3, color: Color, sides := 12, rings := 8, rot := Basis.IDENTITY):
	for j in rings+1:
		var t := PI*(float(j)/rings-0.5)
		for i in sides+1:
			var a := TAU*i/sides
			var n := Vector3(cos(a)*cos(t),sin(t),sin(a)*cos(t))
			if i<sides and j<rings:
				cell(points.size(),sides+1)
			vertex(p+rot*(radii*n),rot*(n/radii).normalized(),color)

func tube(a: Vector3, b: Vector3, r: float, color: Color, top := -1.0, sides := 12):
	if top<0:
		top = r
	var axis := (b-a).normalized()
	var u := axis.cross(Vector3.UP if absf(axis.y)<0.9 else Vector3.RIGHT).normalized()
	var v := u.cross(axis)
	var tilt := axis*(r-top)/a.distance_to(b)
	for i in sides+1:
		var t := TAU*i/sides
		var n := u*cos(t)+v*sin(t)
		var na := (n+tilt).normalized()
		if i<sides:
			var k := points.size()
			# Each end is a triangle fan. Skip the second, zero-area
			# triangle where the two centre vertices coincide.
			indices.append_array(PackedInt32Array([k+6,k+7,k+1,k+4,k+10,k+5]))
			cell(k+2,6,true)
		vertex(a,-axis,color)
		vertex(a+n*r,-axis,color)
		vertex(a+n*r,na,color)
		vertex(b+n*top,na,color)
		vertex(b+n*top,axis,color)
		vertex(b,axis,color)

func finish(parent: Node3D, shadows := true) -> MeshInstance3D:
	var data := []
	data.resize(Mesh.ARRAY_MAX)
	data[Mesh.ARRAY_VERTEX] = points
	data[Mesh.ARRAY_NORMAL] = normals
	data[Mesh.ARRAY_COLOR] = colors
	data[Mesh.ARRAY_INDEX] = indices
	if not uv.is_empty():
		data[Mesh.ARRAY_TEX_UV] = uv
	var mesh := ArrayMesh.new()
	mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,data)
	if not paint:
		paint = StandardMaterial3D.new()
		paint.vertex_color_use_as_albedo = true
		paint.vertex_color_is_srgb = true
		paint.roughness = 0.74
		paint.diffuse_mode = BaseMaterial3D.DIFFUSE_LAMBERT
	mesh.surface_set_material(0,paint)
	var node := MeshInstance3D.new()
	node.mesh = mesh
	if not shadows:
		node.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	parent.add_child(node)
	return node

# Cut a solid badge or fin from a silhouette in the local XY plane.
func cutout(p: Vector3, outline: PackedVector2Array, depth: float, color: Color, rot := Basis.IDENTITY):
	if Geometry2D.is_polygon_clockwise(outline):
		outline.reverse()
	var triangles := Geometry2D.triangulate_polygon(outline)
	var normal: Vector3 = rot.z
	var half := normal*depth*0.5
	for side in [-1,1]:
		var base := points.size()
		for v in outline:
			vertex(p+rot*Vector3(v.x,v.y,0)+side*half,side*normal,color)
		for i in range(0,triangles.size(),3):
			indices.append(base+triangles[i])
			indices.append(base+triangles[i+(2 if side>0 else 1)])
			indices.append(base+triangles[i+(1 if side>0 else 2)])
	for i in outline.size():
		var a := p+rot*Vector3(outline[i-1].x,outline[i-1].y,0)
		var b := p+rot*Vector3(outline[i].x,outline[i].y,0)
		quad(a-half,a+half,b+half,b-half,color)

func star(p: Vector3, radius: float, color: Color, rot := Basis.IDENTITY):
	var points_2d := PackedVector2Array()
	for i in 10:
		points_2d.append(Vector2.DOWN.rotated(i*PI/5)*radius*(0.51 if i%2 else 1.0))
	cutout(p,points_2d,radius*0.32,color,rot)
