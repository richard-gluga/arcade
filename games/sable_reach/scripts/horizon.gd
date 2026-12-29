extends Node3D

var last:=-1
var planet: MeshInstance3D
var harbour: MeshInstance3D
var rings: MeshInstance3D
var globe: ShaderMaterial
var ports:=[]
var exhibits:=[]
var exhibit: MeshInstance3D
var dial: MeshInstance3D
var shadow: MeshInstance3D
var disc_light: MeshInstance3D
var rocks:=[]
var veins:=[]
var gates:=[]
var mines:=[]
var carts:=[]
var outer: MeshInstance3D
var moon: MeshInstance3D
var boat: MeshInstance3D
var array: MeshInstance3D
var ribs: MeshInstance3D
var wings: MeshInstance3D
var shrine: MeshInstance3D
var focus: MeshInstance3D

func put(shape: Mesh) -> MeshInstance3D:
	var node:=MeshInstance3D.new()
	node.mesh=shape
	add_child(node)
	return node

func setup(space,stones):
	var sphere:=SphereMesh.new()
	sphere.radial_segments=128
	sphere.rings=64
	sphere.radius=1.
	sphere.height=2.
	globe=ShaderMaterial.new()
	globe.shader=preload("res://shaders/world.gdshader")
	globe.set_shader_parameter("geology",preload("res://art/stone.png"))
	sphere.material=globe
	planet=put(sphere)
	harbour=put(space.port.mesh)
	var disc:=PlaneMesh.new()
	disc.size=Vector2.ONE*33500.
	var ice:=ShaderMaterial.new()
	ice.shader=preload("res://shaders/rings.gdshader")
	disc.material=ice
	rings=put(disc)
	var m:=preload("res://scripts/outposts.gd").new()
	for i in 6: ports.append(m.harbour(i,Color(space.sim.galaxy.COLORS[i])))
	for i in 6: exhibits.append(m.marvel(i))
	exhibit=put(exhibits[0])
	dial=put(m.astrolabe())
	var core:=SphereMesh.new()
	core.radius=21.
	core.height=42.
	var dark:=StandardMaterial3D.new()
	dark.shading_mode=BaseMaterial3D.SHADING_MODE_UNSHADED
	dark.albedo_color=Color.BLACK
	core.material=dark
	shadow=put(core)
	var gas:=PlaneMesh.new()
	gas.size=Vector2.ONE*144.
	var fire:=ShaderMaterial.new()
	fire.shader=preload("res://shaders/lens.gdshader")
	fire.set_shader_parameter("clouds",preload("res://art/stone.png"))
	gas.material=fire
	disc_light=put(gas)
	ribs=put(m.gantry())
	wings=put(m.sails())
	boat=put(m.tender())
	array=put(m.satellite())
	shrine=put(m.shrine())
	focus=put(preload("res://scripts/fleet_models.gd").new().reactor(false))
	var orb:=sphere.duplicate()
	orb.material=globe.duplicate()
	outer=put(orb)
	var second:=sphere.duplicate()
	second.material=globe.duplicate()
	moon=put(second)
	for i in 94:
		var rock:=put(stones[i%8])
		rock.visibility_range_end=4300.
		rocks.append(rock)
	for i in 6:
		veins.append(put(space.veins[0].mesh))
		veins[-1].scale=Vector3.ONE*22.
		var cart:=put(space.hulls[1 if i%2 else 2])
		carts.append(cart)
	var gate:=m.gate()
	for i in 16: gates.append(put(gate))
	var charge:=m.charge()
	for i in 18: mines.append(put(charge))
	visible=false

func update(f):
	var a=f.galaxy
	visible=a.remote() and not f.op.active()
	if not visible: return
	if last!=a.current():
		last=a.current()
		planet.position=a.bodies[1][0]
		planet.scale=Vector3.ONE*a.body_r
		globe.set_shader_parameter("seed",last*.417)
		globe.set_shader_parameter("climate",a.climate(last))
		var tint:=Color(a.Veil.TINTS[a.zone()])
		globe.set_shader_parameter("veil",Vector3(tint.r,tint.g,tint.b) if a.deep() else Vector3.ZERO)
		harbour.position=a.PORT
		rings.visible=a.ringed
		rings.scale=Vector3.ONE*(a.body_r/7980.)
		rings.position=planet.position
		rings.rotation=Vector3(.23,-.23,.4 if last%2 else -.52)
		harbour.mesh=ports[a.zone()]
		exhibit.mesh=exhibits[a.zone()]
		exhibit.position=a.secret
		dial.position=a.secret
		shadow.position=a.secret
		disc_light.position=a.secret
		outer.position=a.bodies[3][0]
		outer.scale=Vector3.ONE*5200.
		moon.position=a.bodies[2][0]
		moon.scale=Vector3.ONE*a.moon_r
		outer.mesh.material.set_shader_parameter("climate",(a.climate(last)+4)%6)
		moon.mesh.material.set_shader_parameter("climate",(a.climate(last)+2)%6)
		for body in [moon,outer]: body.mesh.material.set_shader_parameter("seed",last*.372)
		ribs.position=a.PORT
		wings.position=a.PORT
		array.position=a.points[2]
		array.scale=Vector3.ONE*1.65
		shrine.position=a.points[6]
		focus.position=shrine.position
		for i in rocks.size():
			rocks[i].visible=i<f.rocks.size()
			if not rocks[i].visible: continue
			rocks[i].position=f.rocks[i].p
			rocks[i].scale=Vector3.ONE*f.rocks[i].r
			rocks[i].rotation=Vector3(i,1.85*i,i*.83)
		for i in 6: veins[i].position=a.veins[i]
		for i in 18: mines[i].position=a.mines[i]
		for i in 16:
			gates[i].position=a.rings[i]
			gates[i].scale=Vector3.ONE*(1.13 if i<8 else .9)
	harbour.rotation=Vector3(.25,-.46,a.d.local*.071)
	var e: Dictionary=a.d.event
	var t: float=a.d.local
	var nearby: bool=f.pos.distance_to(a.secret)<1850.
	dial.visible=nearby and a.deep() and a.traceable()
	if dial.visible:
		dial.rotation=Vector3(.32*cos(t*.32),.67*sin(t*.41),t*.3)
		if e.kind=="tune": dial.basis=f.basis*Basis(Vector3.BACK,t*.3)
	exhibit.visible=nearby and not a.deep()
	shadow.visible=exhibit.visible and a.zone()==4
	disc_light.visible=shadow.visible
	if exhibit.visible:
		exhibit.rotation=Vector3(.17,.19,t*.093)
		if a.zone()==2: exhibit.rotation=Vector3(-.31+sin(t)*.1,.56+sin(.31*t),.21*cos(t*.62))
		if a.zone()==3: exhibit.rotation=Vector3(.26,.97,-.35+t*.034)
		if a.zone()==4:
			var to_eye: Vector3=f.pos-a.secret
			if to_eye.length()>1.:
				exhibit.basis=Basis.looking_at(to_eye,Vector3.UP if absf(to_eye.normalized().y)<.99 else Vector3.BACK)
			disc_light.rotation=Vector3(.61,.18,.24)
	ribs.rotation=Vector3(.25,-.46,-t*.13)
	wings.visible=a.d.ports[last]
	wings.rotation=Vector3(.24,-.46,t*.035)
	shrine.visible=a.remaining()==0 and not a.start_line(6)
	# Open the vault ring out of the firing lane when its defenders launch.
	shrine.scale=Vector3.ONE*(1.+3.*smoothstep(0.,.75,e.clock) if e.kind=="warden" else 1.)
	shrine.rotation.z=-t*.14
	focus.visible=shrine.visible and a.trial(last)==0
	focus.rotation.z=t*.39
	array.rotation=Vector3(.12,t*.19,.43)
	boat.position=f.pos+f.basis*Vector3(5.8,.65,6.4) if e.kind=="tow" else a.points[3]
	boat.basis=f.basis.scaled(Vector3.ONE*.145) if e.kind=="tow" else Basis(Vector3.RIGHT,.83)
	for i in 6:
		veins[i].visible=f.seams[i]>0
		veins[i].rotation=Vector3(i,t*.13,i*2.)
		var angle:=i*2.5+t*.089
		carts[i].visible=f.pos.distance_to(a.PORT)<3000. and (i<3 or wings.visible)
		carts[i].transform=Transform3D(Basis.looking_at(Vector3(cos(angle),0,-sin(angle))).scaled(Vector3.ONE*1.55),
			a.PORT+Vector3(348*sin(angle),55*cos(angle*2),348*cos(angle)))
	for obj in mines:
		obj.visible=e.kind=="tow" and f.pos.distance_squared_to(obj.position)<1100000.
		if obj.visible: obj.rotation.z=t*1.42
	for i in 16:
		var active: bool=e.kind==("race" if i<8 else "dash")
		var found: bool=i<5+a.slot(last)%4 if i<8 else a.remaining()==0 and a.start_line(6)
		gates[i].visible=found and (not active or i%8>=e.step)
		gates[i].rotation.z=.41*t+i
