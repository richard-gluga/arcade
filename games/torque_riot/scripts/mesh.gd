extends RefCounted
## One indexed surface per sector. Coordinates are local to xf.
## UV.x selects a finish in paint.gdshader, UV.y carries occlusion.
enum { MATTE, METAL, PAINT, GLASS, LAMP, ROAD, SAND, ROCK, WHITE, LAVA, SPACE }
var xf := Transform3D.IDENTITY
var colors := PackedColorArray()
var verts := PackedVector3Array()
var normals := PackedVector3Array()
var data := PackedVector2Array()
var indices := PackedInt32Array()

func face(a: Vector3, b: Vector3, c: Vector3, d: Vector3, color: Color, finish := MATTE, ao := 1.0, top := 1.0):
	var v := verts.size()
	var n := (xf.basis*((c-a).cross(b-a))).normalized()
	for p in [a,b,c,d]:
		verts.append(xf*p)
		normals.append(n)
		colors.append(color)
		data.append(Vector2(finish,ao if verts.size()-v <= 2 else top))
	indices.append_array(PackedInt32Array([v,v+1,v+2,v,v+2,v+3]))

func box(center: Vector3, size: Vector3, color: Color, finish := MATTE):
	var a := center-size*0.5
	var b := center+size*0.5
	var t := Vector3(a.x,b.y,a.z)
	var u := Vector3(b.x,b.y,a.z)
	var w := Vector3(a.x,b.y,b.z)
	var p := Vector3(b.x,a.y,a.z)
	var q := Vector3(a.x,a.y,b.z)
	var r := Vector3(b.x,a.y,b.z)
	face(t,u,b,w,color,finish)
	face(a,p,u,t,color,finish,0.76)
	face(p,r,b,u,color,finish,0.76)
	face(r,q,w,b,color,finish,0.76)
	face(q,a,t,w,color,finish,0.76)
	face(q,r,p,a,color,finish)

# Clockwise perimeter viewed from above. Step between XZ cross-sections
# for fenders, tire sidewalls, sloped roofs and stepped cliff faces.
func ring(p: Vector3, width: float, depth: float, cut: float) -> PackedVector3Array:
	var x := width/2
	var z := depth/2
	var out := PackedVector3Array()
	for pt in [Vector2(-x+cut,-z),Vector2(x-cut,-z),Vector2(x,-z+cut),
		Vector2(x,z-cut),Vector2(x-cut,z),Vector2(-x+cut,z),Vector2(-x,z-cut),Vector2(-x,-z+cut)]:
		out.append(p+Vector3(pt.x,0,pt.y))
	return out

func circle(p: Vector3, radius: float, steps: int) -> PackedVector3Array:
	var out := PackedVector3Array()
	for i in steps:
		var angle := i*TAU/steps
		out.append(p+Vector3(cos(angle),0,sin(angle))*radius)
	return out

func band(lo: PackedVector3Array, hi: PackedVector3Array, color: Color, finish := MATTE, ao := 0.82):
	for i in lo.size():
		var j := (i+1)%lo.size()
		face(lo[i],lo[j],hi[j],hi[i],color,finish,ao)

func cap(hi: PackedVector3Array, color: Color, finish := MATTE):
	for i in range(1,hi.size()-1,2):
		face(hi[0],hi[i],hi[i+1],hi[mini(i+2,hi.size()-1)],color,finish)

func bevel(p: Vector3, size: Vector3, cut: float, edge: float, color: Color, finish := MATTE):
	var lo := ring(p-Vector3.UP*size.y/2,size.x,size.z,cut)
	var mid := ring(p+Vector3.UP*(size.y/2-edge),size.x,size.z,cut)
	var hi := ring(p+Vector3.UP*size.y/2,size.x-edge*2,size.z-edge*2,cut*0.7)
	band(lo,mid,color,finish,0.68)
	band(mid,hi,color,finish,1.0)
	cap(hi,color,finish)

func cylinder(p: Vector3, radius: float, height: float, color: Color, finish := MATTE, steps := 12):
	var lo := circle(p-Vector3.UP*height/2,radius,steps)
	var hi := circle(p+Vector3.UP*height/2,radius,steps)
	band(lo,hi,color,finish)
	cap(hi,color,finish)
	lo.reverse()
	cap(lo,color,finish)

func rod(a: Vector3, b: Vector3, r: float, color: Color, finish := METAL, steps := 8):
	var old := xf
	xf *= Transform3D(Basis(Quaternion(Vector3.UP,a.direction_to(b))), (a+b)/2)
	cylinder(Vector3.ZERO,r,a.distance_to(b),color,finish,steps)
	xf = old

func bake(material: Material) -> ArrayMesh:
	var arrays := []
	arrays.resize(Mesh.ARRAY_MAX)
	arrays[Mesh.ARRAY_VERTEX] = verts
	arrays[Mesh.ARRAY_NORMAL] = normals
	arrays[Mesh.ARRAY_COLOR] = colors
	arrays[Mesh.ARRAY_TEX_UV] = data
	arrays[Mesh.ARRAY_INDEX] = indices
	var mesh := ArrayMesh.new()
	mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,arrays)
	mesh.surface_set_material(0,material)
	return mesh

func attach(parent: Node, material: Material) -> MeshInstance3D:
	var part := MeshInstance3D.new()
	part.mesh = bake(material)
	parent.add_child(part)
	return part
