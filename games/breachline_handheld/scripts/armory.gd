extends RefCounted
# Each assembly is a set of lofts, grouped into hull and powered turret.
# Source axes point forward, right and up. Godot uses Y for elevation.
const Data=preload("res://scripts/catalog.gd")
const Atlas=preload("res://art/surfaces.webp")
const MOUNTS=[1.79,2.213,2.213,.34,3.27,.34,1.79,1.72,1.36,3.42]
const LIVERY=["ffad12","36d2e3","ff5631","935bef","97f458"]
var shapes=[]
var assemblies=Data.read("assemblies")
var cache={}
var armor=ShaderMaterial.new()
var stone=ShaderMaterial.new()

func _init():
	armor.shader=preload("res://art/armor.gdshader")
	stone.shader=preload("res://art/rock.gdshader")
	for mat in [armor,stone]:mat.set_shader_parameter("pattern",Atlas)
	var lofts=Data.read("lofts")
	for loft in lofts:
		var points=PackedVector3Array()
		var norms=PackedVector3Array()
		var wear=PackedFloat32Array()
		for tri in loft:
			for i in [0,7,14]:
				points.append(Vector3(tri[i],tri[i+2],tri[i+1]))
				norms.append(Vector3(tri[i+3],tri[i+5],tri[i+4]).normalized())
				wear.append(tri[i+6])
		shapes.append([points,norms,wear])
	for i in range(12,17):
		assemblies["prop"+str(i)]=[[0,i,0,0,0,1,1,1,0,"ffffff",0,0]]

func colors(f,paint):
	armor.set_shader_parameter("stripe",Color(LIVERY[paint]))
	armor.set_shader_parameter("faction",Color(["d44931","c461d9","3c9dff"][f]))
	armor.set_shader_parameter("plate",Color(["8f8376","584866","8296ad"][f]))
	stone.set_shader_parameter("stone",Color(["908a79","966f60","8295a2"][f]))

func baked(id):
	if cache.has(id):return cache[id]
	var groups=[[],[]]
	for row in assemblies[id]:
		groups[int(row[0])].append(row)
	var meshes=[]
	for rows in groups:
		if rows.is_empty():continue
		var points=PackedVector3Array()
		var normals=PackedVector3Array()
		var colors=PackedColorArray()
		var uv=PackedVector2Array()
		var uv2=PackedVector2Array()
		for row in rows:
			var geo=shapes[int(row[1])]
			var axis=row[11]
			var b=Basis(Vector3.UP,-row[8])
			if axis==1:b*=Basis(Vector3.RIGHT,PI/2.0)
			elif axis==2:b*=Basis(Vector3.BACK,-PI/2.0)
			elif axis>3:b*=Basis(Vector3.BACK,axis-10.0)
			var size=Vector3(row[5],row[7],row[6])
			var tr=Transform3D(b.scaled_local(size),Vector3(row[2],row[4],row[3]))
			points.append_array(tr*geo[0])
			var ns=b.scaled_local(Vector3.ONE/size)
			var color=Color(row[9]).srgb_to_linear()
			var channel={"ffad12":1,"d44931":2,"8f8376":3}.get(row[9],0)
			if id in ["block","hangar","bastion","crane"]:channel=5
			var style=Vector2(channel,0)
			if id in ["hull4","hull9","boss1"] and row[0]==0:
				var leg=rows.find(row)/12
				if leg<{"hull4":2,"hull9":4,"boss1":6}[id]:style.y=1 if leg%2 else -1
			var emissive=maxf(0,row[10])
			var src:PackedVector3Array=geo[1]
			var edge:PackedFloat32Array=geo[2]
			for j in src.size():
				normals.append((ns*src[j]).normalized())
				colors.append(color)
				uv.append(Vector2(edge[j],emissive))
				uv2.append(style)
		var a=[]
		a.resize(Mesh.ARRAY_MAX)
		a[Mesh.ARRAY_VERTEX]=points
		a[Mesh.ARRAY_NORMAL]=normals
		a[Mesh.ARRAY_COLOR]=colors
		a[Mesh.ARRAY_TEX_UV]=uv
		a[Mesh.ARRAY_TEX_UV2]=uv2
		var m=ArrayMesh.new()
		m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,a)
		m.surface_set_material(0,armor)
		meshes.append(m)
	cache[id]=meshes
	return meshes

func part(parent,m):
	var n=MeshInstance3D.new()
	n.mesh=m
	parent.add_child(n)
	return n

func build(parent,id,kit=[]):
	var body=Node3D.new()
	parent.add_child(body)
	var swivel=Node3D.new()
	body.add_child(swivel)
	var meshes=baked(id)
	var lower=part(body,meshes[0])
	if id in ["hull4","hull9","boss1"]:
		lower.material_override=armor.duplicate()
		body.set_meta("legs",lower.material_override)
	if meshes.size()>1:part(swivel,meshes[1])
	var barrels=[]
	if not kit.is_empty():
		var hull=int(id.lstrip("hullbay"))
		var wing=hull in [3,5]
		var scale=1.0 if hull in [0,6] else (.83 if wing else .922)
		for gun in kit:
			if gun<0 or gun==8:continue
			var n=barrels.size()
			var lateral=([1.37,-1.37,0,-1.93] if wing else [0,-.81,.81,1.48,-1.48,0])[n]
			var height=(.21 if n==2 else 1.384) if wing else (.08 if n==0 else .23)
			var piece=part(swivel,baked("gun"+str(int(gun)))[0])
			piece.scale=Vector3.ONE*scale
			piece.position=Vector3(0,MOUNTS[hull]+height*scale,lateral*scale)
			barrels.append(piece)
	return [body,swivel,barrels]
