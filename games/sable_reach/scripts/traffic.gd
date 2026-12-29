extends Node3D

# Deterministic local schedules use sector time. Ships carry on without the pilot.
var ships := []
var distress: MeshInstance3D
var ferry: MeshInstance3D
var debris := []
var gates := []
var refuge: MeshInstance3D
var tenders := []
var rotors := []
var debris_id := 0

func instance(shape: Mesh, at: Vector3) -> MeshInstance3D:
	var obj := MeshInstance3D.new()
	obj.mesh = shape
	obj.position = at
	add_child(obj)
	return obj

func setup(f,m):
	var hauler: Mesh = m.tender()
	var guard: Mesh = m.osprey()
	for i in 11:
		ships.append(instance(guard if i in [1,4,8,10] else hauler,Vector3.ZERO))
	distress = instance(hauler,f.SOS)
	ferry=instance(m.porchlight(),f.PORT)
	refuge = instance(m.refuge(),f.REFUGE)
	for i in 4: tenders.append(instance(hauler,f.REFUGE))
	var frame: Mesh = m.gate()
	for p in f.GATES: gates.append(instance(frame,p))
	var crane: Mesh = m.gantry()
	for p in [f.PORT,f.QUAY]:
		rotors.append(instance(crane,p))
	var shard := BoxMesh.new()
	shard.size = Vector3(.7,.52,3.1)
	var mat := StandardMaterial3D.new()
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.albedo_color = Color("ffb25d")
	shard.material = mat
	for i in 30:
		var part := instance(shard,Vector3.ZERO)
		part.visible = false
		debris.append({"obj":part,"ttl":0.,"v":Vector3.ZERO})

func scatter(center: Vector3):
	for i in 15:
		var piece: Dictionary = debris[debris_id]
		debris_id = (debris_id+1)%debris.size()
		piece.obj.position = center
		piece.obj.visible = true
		piece.v = Vector3(cos(i*2.4),sin(i*2.4),cos(i*5.3))*(23.+(i%5)*10.)
		piece.ttl = .95+.1*(i%5)

func update(f,dt: float):
	var port: Vector3=f.QUAY if f.story.base=="lumen" else f.PORT
	ferry.visible=f.story.base!="" and port.distance_squared_to(f.pos)<3400.*3400.
	if ferry.visible:
		var angle: float=f.time*.12
		var path:=Vector3(cos(angle)*247.,sin(angle*2.)*35.+80.,sin(angle)*214.)
		var course:=Vector3(-sin(angle)*247.,cos(angle*2.)*70.,cos(angle)*214.)
		ferry.transform=Transform3D(Basis.looking_at(course),port+path)
	for i in ships.size():
		var ship: MeshInstance3D = ships[i]
		var outer := i>=6
		var base: Vector3 = f.QUAY if outer else f.PORT
		var phase: float = f.time*(.048+.006*(i%4))+i*2.74
		var path := Vector3(540,88,464) if i%2 else Vector3(450,119,329)
		if i==0: path = Vector3(666,98,535)
		var offset := Vector3(-.27,.14,.25)*path
		if i==0: phase -= 2.18
		var at := base+offset+path*Vector3(sin(phase),cos(phase*2.13),cos(phase))
		var tangent := path*Vector3(cos(phase),-2.13*sin(phase*2.13),-sin(phase))
		ship.visible = at.distance_to(f.pos)<3400 and (i!=5 or f.safe_time>0) and (i!=9 or f.pilot.convoy=="saved")
		ship.transform = Transform3D(Basis.looking_at(tangent).scaled(Vector3.ONE*(1.54 if i%2 else 1.24)),at)
	distress.visible = f.pilot.convoy!="lost"
	var home: Vector3 = f.lantern
	if f.pilot.convoy=="saved":
		home = home.lerp(f.QUAY+Vector3(144,0,0),clampf((f.time-f.saved_at)/100.,0.,1.))
	distress.transform = Transform3D(Basis.looking_at(f.QUAY-home).scaled(Vector3.ONE*1.45),home)
	refuge.visible = f.pos.distance_to(f.REFUGE)<5600
	refuge.rotation = Vector3(-.24,.21,-f.time*(.18 if f.pilot.archive else .023))
	for i in tenders.size():
		var craft: MeshInstance3D = tenders[i]
		craft.visible = refuge.visible and f.pilot.archive
		if craft.visible:
			var a: float = f.time*.21+i*PI*.5
			var path := Vector3(cos(a),sin(a),.32*cos(2.*a))
			var tangent := Vector3(-sin(a),cos(a),-.64*sin(2.*a))
			craft.transform = Transform3D(Basis.looking_at(tangent),f.REFUGE+path*(149.+i*12.))
	for i in gates.size():
		gates[i].visible = f.known_sites()==8 and i>=f.gate
		gates[i].rotation.z = f.time*.25*(1. if i%2 else -1.)
	for i in rotors.size():
		rotors[i].rotation = Vector3(.24,-.56,-f.time*.14+i)
		rotors[i].position = (f.PORT if i==0 else f.QUAY)+rotors[i].basis.z*22.
	for fx in f.effects:
		if fx.kind=="blast" and not fx.has("debris"):
			fx.debris = true
			scatter(fx.p)
	for piece in debris:
		if piece.ttl<=0.: continue
		piece.ttl -= dt
		var part: MeshInstance3D = piece.obj
		part.position += piece.v*dt
		part.rotate_x(dt*5.)
		part.rotate_y(dt*4.)
		part.scale = Vector3.ONE*clampf(piece.ttl*2.,.04,1.)
		part.visible = piece.ttl>0.
