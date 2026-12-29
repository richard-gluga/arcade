extends Node3D

const Model = preload("res://scripts/fleet_models.gd")
var sections := []
var batteries := []
var nodes := []
var wing := []
var hoop := []
var asteroids := []
var scouts := []
var ghost: MeshInstance3D
var pickup: MeshInstance3D
var plates := []
var cache: Mesh
var tender: Mesh
var layout_id := -1

func put(shape: Mesh) -> MeshInstance3D:
	var piece := MeshInstance3D.new()
	piece.mesh = shape
	add_child(piece)
	return piece

func setup(f,hulls,stones):
	var model:=Model.new()
	for side in [-1,1]:
		for outer in [false,true]:
			sections.append(put(model.deck(side,outer)))
		batteries.append(put(model.battery()))
		nodes.append(put(model.reactor(false)))
	nodes.append(put(model.reactor(true)))
	for i in 3:
		wing.append(put(hulls[1]))
		scouts.append(put(hulls[2]))
	var ring:=model.gate()
	for i in 10: hoop.append(put(ring))
	for i in 64: asteroids.append(put(stones[i%8]))
	ghost=put(hulls[0])
	var phantom:=StandardMaterial3D.new()
	phantom.transparency=BaseMaterial3D.TRANSPARENCY_ALPHA
	phantom.shading_mode=BaseMaterial3D.SHADING_MODE_UNSHADED
	phantom.albedo_color=Color(.09,1.,.88,.45)
	ghost.material_override=phantom
	tender=model.tender()
	cache=model.container()
	pickup=put(tender)
	var fragment:=model.debris_panel()
	for i in 26: plates.append(put(fragment))
	visible=false

func update(f):
	var op=f.op
	var m=op.m
	visible=op.active() or (f.drive.power>0 and f.pilot.ship==5)
	if not visible: return
	var capital: bool=op.job()==7
	var boom: bool=op.stage()=="escape"
	var age: float=m.elapsed if boom else 0.
	var anchor: Vector3=op.ARENA
	for i in plates.size():
		plates[i].visible=boom
		if boom:
			plates[i].position=op.debris_position(i)
			plates[i].rotation=Vector3(i+age*1.1,i*7.-age*.65,age+i*2.75)
	for i in 4:
		var piece: MeshInstance3D=sections[i]
		piece.visible=capital
		if not capital: continue
		var side:=1. if i>1 else -1.
		piece.position=anchor+Vector3(side*(14+i*3),sin(i*2.4)*17,-8.*i)*age
		piece.rotation=Vector3(.08*i,.042*side,-side*.061*(1+i%2))*age
	for i in 2:
		var gun: MeshInstance3D=batteries[i]
		gun.visible=capital and (op.stage()=="screen" or (op.stage()=="guns" and f.enemies[i].hp>0))
		if gun.visible:
			gun.position=anchor+op.MOUNTS[i]-Vector3.UP*13
			var dir: Vector3=f.pos-gun.position
			gun.rotation.y=atan2(dir.x,dir.z)
	for i in 3:
		var module: MeshInstance3D=nodes[i]
		module.visible=capital and ((op.stage() in ["screen","guns"] and i<2) or (op.stage()=="relays" and i<2 and f.enemies[i+2].hp>0) or (op.stage()=="core" and i==2))
		if module.visible:
			module.position=anchor+op.MOUNTS[i+2]
			module.rotation.z=f.time*.6
	for i in 3:
		wing[i].visible=op.stage()=="bombers" and m.support>i*33
		if wing[i].visible:
			wing[i].position=m.friend+Vector3((i-1)*64,0,abs(i-1)*44)
			wing[i].scale=Vector3.ONE*3.7
		scouts[i].visible=f.drive.power>0 and f.pilot.ship==5
		if scouts[i].visible:
			scouts[i].transform=Transform3D(f.basis.scaled(Vector3.ONE*.31),f.drive.drone(f,i))
	pickup.visible=op.stage() in ["pickup","escort"]
	if pickup.visible:
		pickup.position=m.friend
		pickup.mesh=cache if op.job()==10 else tender
		pickup.rotation=Vector3(.25,f.time*.31,.5) if op.job()==10 else Vector3.ZERO
		pickup.scale=Vector3.ONE*(1.7 if op.stage()=="escort" else .58)
	for i in hoop.size():
		hoop[i].visible=op.stage()=="course" and i>=m.gate and i<m.gates
		if hoop[i].visible:
			hoop[i].position=anchor+op.COURSE[i]
			hoop[i].scale=Vector3.ONE*m.radius/31.
			hoop[i].rotation.z=f.time*(.4 if i%2 else -.4)
	if layout_id!=op.job():
		layout_id=op.job()
		for i in asteroids.size():
			asteroids[i].visible=i<op.rocks.size()
			if asteroids[i].visible:
				asteroids[i].position=op.rocks[i].p
				asteroids[i].scale=Vector3.ONE*op.rocks[i].r
				asteroids[i].rotation=Vector3(i*2.7,i*.36,i*1.3)
	var path: Array=op.record.ghost
	ghost.visible=op.job()==2 and m.clock*10.<path.size()-1
	if ghost.visible:
		var a:=int(m.clock*10)
		var dir: Vector3=path[a+1]-path[a]
		if dir.length()>.01: ghost.basis=Basis.looking_at(dir,Vector3.UP if absf(dir.normalized().y)<.99 else Vector3.BACK)
		ghost.position=path[a]+dir*fmod(m.clock*10.,1.)
		ghost.visible=f.pos.distance_to(ghost.position)>14.
