extends Node3D
## Fixed-size pool for hot particles, dust, tire marks and weapon meshes.
const Kit = preload("res://scripts/mesh.gd")
const Race = preload("res://scripts/race.gd")
const FIRE := Color("ff610d")
const DARK := Color("161c2a")
const ICE := Color("39dcfe")
var race: Race
var rockets: Mesh
var mines: Mesh
var projectiles := {}
var weapons: Array[MeshInstance3D] = []
var flecks: Array[Dictionary] = []
var wheels := MultiMeshInstance3D.new()
var rubber: MultiMesh
var skid_index := 0
var clouds := MultiMeshInstance3D.new()
var beams := MultiMeshInstance3D.new()
var lines: Array[Dictionary] = []
var seed_rng := RandomNumberGenerator.new()
var tick := 0
const LIMIT := 320

func build(sim: Race, mat: Material):
	race = sim
	seed_rng.seed = 606
	var m := Kit.new()
	m.rod(Vector3(0,.98,-.91),Vector3(0,.98,.86),.27,Color("efeee7"))
	m.rod(Vector3(0,.98,-1.18),Vector3(0,.98,-.73),.23,FIRE,Kit.LAMP)
	m.rod(Vector3(0,.98,.76),Vector3(0,.98,1.64),.26,FIRE,Kit.LAMP)
	m.rod(Vector3(0,.98,.76),Vector3(0,.98,1.27),.31,Color("ffeb65"),Kit.LAMP)
	m.box(Vector3(0,.98,.54),Vector3(1.15,.11,.41),FIRE)
	rockets = m.bake(mat)
	m = Kit.new()
	m.cylinder(Vector3(0,.28,0),.86,.41,DARK,Kit.MATTE,8)
	m.cylinder(Vector3(0,.49,0),.72,.18,Color("ff2a11"),Kit.LAMP,8)
	m.cylinder(Vector3(0,.6,0),.55,.18,DARK,Kit.MATTE,8)
	m.cylinder(Vector3(0,.7,0),.24,.18,Color("ffecce"),Kit.LAMP,8)
	for i in 4:
		m.xf = Transform3D(Basis(Vector3.UP,PI/2*i),Vector3.ZERO)
		m.box(Vector3(0,.21,.86),Vector3(.27,.32,.43),FIRE)
	mines = m.bake(mat)
	for kind in Race.Arsenal.COLORS:
		if kind not in ["caldera","forge"]: projectiles[kind] = primary_mesh(kind,mat)
	for i in Race.Arsenal.LIMIT:
		var item := MeshInstance3D.new()
		add_child(item)
		weapons.append(item)
	init_batch(clouds,QuadMesh.new())
	init_batch(beams,BoxMesh.new())
	init_batch(wheels,PlaneMesh.new())
	rubber = wheels.multimesh
	reset()

func init_batch(node: MultiMeshInstance3D, mesh: Mesh):
	add_child(node)
	node.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	node.multimesh = MultiMesh.new()
	node.multimesh.transform_format = MultiMesh.TRANSFORM_3D
	node.multimesh.use_colors = true
	node.multimesh.mesh = mesh
	node.multimesh.instance_count = LIMIT
	var mat := ShaderMaterial.new()
	mat.shader = preload("res://scripts/fx.gdshader")
	mat.set_shader_parameter("tire",node==wheels)
	mat.set_shader_parameter("beam",node==beams)
	node.material_override = mat

func reset():
	flecks.clear()
	lines.clear()
	beams.multimesh.visible_instance_count = 0
	skid_index = 0
	tick = 0
	rubber.visible_instance_count = 0
	clouds.multimesh.visible_instance_count = 0
	for item in weapons: item.visible = false

func puff(pos: Vector3,v: Vector3,col: Color,radius: float,life: float,gravity := 0.0):
	if flecks.size()>=LIMIT: return
	flecks.append({"p":pos,"v":v,"c":col,"r":radius,"t":life,"life":life,"g":gravity})

func primary_mesh(kind: String,mat: Material) -> Mesh:
	var m := Kit.new()
	var hue := Color(Race.Arsenal.COLORS[kind])
	var core := Vector3.UP*.97
	match kind:
		"anvil":
			m.cylinder(core,.68,1.05,DARK,Kit.METAL)
			m.cylinder(core,.71,.48,hue,Kit.LAMP)
			m.cylinder(core+Vector3.UP*.55,.38,.17,hue,Kit.LAMP)
		"skate","hornet":
			for s in [-1,1]:
				var end := core+Vector3(s*(.79 if kind=="skate" else .48),0,.81)
				m.rod(core+Vector3.FORWARD*1.2,end,.18,hue,Kit.LAMP)
			m.rod(core+Vector3.FORWARD*.95,core+Vector3.BACK*.18,.21,Color.WHITE,Kit.LAMP)
		"mantis","vector","eclipse":
			var sides := 6 if kind=="mantis" else 14
			var radius := .91 if kind=="vector" else .71
			var ring := m.circle(core,radius,sides)
			for j in sides: m.rod(ring[j-1],ring[j],.15,hue,Kit.LAMP)
			if kind=="vector":
				m.rod(core+Vector3.LEFT*1.13,core+Vector3.RIGHT*1.13,.11,hue,Kit.LAMP)
			else:
				m.cylinder(core,.41,.68,Color.WHITE,Kit.LAMP,8)
		_:
			var length := 2.34 if kind=="polar" else .84
			m.rod(core+Vector3.FORWARD*length,core+Vector3.BACK*length,.237,hue,Kit.LAMP)
			m.rod(core,core+Vector3.FORWARD*length,.272,Color.WHITE,Kit.LAMP)
			if kind=="rivet": m.box(core+Vector3.BACK*.54,Vector3(.77,.42,.42),hue,Kit.LAMP)
	return m.bake(mat)

func beam(a: Vector3,b: Vector3,hue: Color,width: float,life: float):
	if lines.size()>=LIMIT or a.is_equal_approx(b): return
	var shape := Basis(Quaternion(Vector3.UP,a.direction_to(b))).scaled_local(Vector3(width,a.distance_to(b)+width,width))
	lines.append({"xf":Transform3D(shape,(a+b)*.5),"c":hue,"t":life,"life":life})

func discharge(e: Dictionary):
	var road := race.road
	var hue := Color(Race.Arsenal.COLORS[e.kind])
	var start := road.pos(e.s,e.x,1.42)
	if e.has("end_s"):
		var end := road.pos(e.end_s,e.end_x,1.42)
		var count := mini(60,ceili(start.distance_to(end)*1.7))
		var prev := start
		for i in range(1,count+1):
			var p := start.lerp(end,float(i)/count)
			if i<count:
				p.y += seed_rng.randf_range(0,1)
				p.z += seed_rng.randf_range(-.45,.45)
			beam(prev,p,hue,.21,.38)
			puff(p,Vector3.UP*.3,Color.WHITE,.27,.27)
			prev = p
	elif e.kind=="forge":
		for i in 91:
			var d := seed_rng.randf_range(2,18)
			var side := seed_rng.randf_range(-1,1)
			var pt := road.pos(e.s+d,clampf(e.x+side*(.8+d*.32),-8,8),seed_rng.randf_range(.5,1.6))
			var drift := start.direction_to(pt)
			var hot := i%3==0
			var flame := Color("ffde53") if hot else hue
			var v := drift*seed_rng.randf_range(7,14)+Vector3.UP*seed_rng.randf_range(1,4)
			puff(pt,v,flame,seed_rng.randf_range(.6,1.38),.22+d*.012)
			if hot: beam(pt,pt+drift*1.71,flame,.093,.17)
	else:
		var radius := 13.0 if e.kind=="caldera" else (8.0 if e.kind=="anvil" else 3.0)
		var prev := start+Vector3.RIGHT*radius
		for i in range(1,65):
			var v := Vector3.RIGHT.rotated(Vector3.UP,TAU*i/64)
			var pt := start+v*radius
			beam(prev,pt,hue,.17,.38)
			if i%2==0: puff(pt,v*6,hue,.73,.35)
			prev = pt

func animate():
	tick += 1
	var road := race.road
	for i in range(lines.size()-1,-1,-1):
		lines[i].t -= Race.STEP
		if lines[i].t<=0: lines.remove_at(i)
	for e in race.events:
		if e.kind in Race.Arsenal.COLORS: discharge(e)
		if e.kind in ["block","pulse","wreck"]:
			var center := road.pos(e.s,e.x,1.1)
			var hue := ICE if e.kind=="block" else (Color(road.theme.color) if e.kind=="pulse" else FIRE)
			for j in 24:
				var v := Vector3.RIGHT.rotated(Vector3.UP,j*TAU/24)
				beam(center+v*1.3,center+v*3.8+Vector3.UP*.75,hue,.145,.23)
				if e.kind=="wreck":
					var kick := v*seed_rng.randf_range(3,9)+Vector3.UP*seed_rng.randf_range(4,12)
					puff(center,kick,DARK if j%2 else Color("ffc129"),.57,.89,25.0)
			if e.kind=="wreck": puff(center,Vector3.UP*4,Color("ffebabea"),4.7,.29)
		if e.kind not in ["wall","bump","land","wreck","blast","launch","drop","clear_mine"]: continue
		var explosion: bool = e.kind in ["wreck","blast"]
		var loc := road.pos(e.s,e.x,.96)
		for i in (24 if explosion else 6):
			var v := Vector3(seed_rng.randf_range(-1,1),seed_rng.randf_range(.03,1.0),seed_rng.randf_range(-1,1))
			if explosion and i%3==0:
				puff(loc,v*4,Color("43405bba"),1.68,.75)
			elif e.kind=="land":
				puff(loc,v*8,Color("e2b89c99"),1.2,.39)
			else:
				puff(loc,v*12,Color("ffff86") if i%2 else FIRE,.28,.43,18)
		if explosion:
			puff(loc,Vector3.UP*5,Color("ff4800bd"),2.5,.33)
			puff(loc,Vector3.UP*5,Color("fffbb4"),1.74,.21)
	for shot in race.shots:
		if not shot.mine:
			var hue := Color("ffe3bfab")
			if shot.has("kind"): hue = Color(Race.Arsenal.COLORS[shot.kind],.7)
			puff(road.pos(shot.s-1.1,shot.x,1),Vector3.UP,hue,.49,.26)
	for c in race.cars:
		if c.finish or c.out or c.air>0: continue
		var f := road.frame(c.s,c.x)
		f.basis *= Basis(Vector3.UP,-c.yaw)
		var level := Race.drift_level(c) if c.id==0 else 0
		if level>0 and tick%2==0:
			var glow := ICE if level==1 else Color("ffce23")
			for side in [-1,1]:
				var start := f*Vector3(side*1.3,.36,1.8)
				var end := f*Vector3(side*1.52,.45,2.1+.57*level)
				beam(start,end,glow,.105,.09)
				puff(end,f.basis*Vector3(side*2,3.5,4),glow,.26,.22,18)
		var slip: bool = c.slide or absf(c.roll)>.057 or c.spin>0 or c.wall>.29
		if slip and c.speed>3 and not (c.id==0 and race.vehicle.id in ["hornet","vector","eclipse"]):
			for side in [-1,1]:
				var p := f*Vector3(side*1.36,.14,1.65)
				rubber.set_instance_transform(skid_index,Transform3D(f.basis.scaled_local(Vector3(.2,1,.48)),p))
				rubber.set_instance_color(skid_index,Color("141326a8"))
				skid_index = (skid_index+1)%LIMIT
				rubber.visible_instance_count = mini(LIMIT,rubber.visible_instance_count+1)
				if tick%3==0:
					puff(p,Vector3.UP*2,Color("ded7d68c"),.87,.49)
		if (c.wear>0 or c.armor==1) and tick%4==0:
			puff(f*Vector3(.5,1.3,-1.3),Vector3.UP*3.5,Color("2e2534b7"),.82,.64)
		if c.boost>0:
			for side in [-1,1]:
				puff(f*Vector3(.68*side,.69,3.34),Vector3.UP*.3,Color("28eaffc2"),.42,.17)
	for i in range(flecks.size()-1,-1,-1):
		var fx := flecks[i]
		fx.t -= Race.STEP
		if fx.t<=0:
			flecks.remove_at(i)
			continue
		fx.v.y -= fx.g*Race.STEP
		fx.p += fx.v*Race.STEP

func sync(cam: Camera3D):
	for i in weapons.size():
		weapons[i].visible = i<race.shots.size()
		if i>=race.shots.size(): continue
		var shot: Dictionary = race.shots[i]
		weapons[i].mesh = mines if shot.mine else projectiles.get(shot.get("kind",""),rockets)
		weapons[i].transform = race.road.frame(shot.s,shot.x)
	var streaks := beams.multimesh
	streaks.visible_instance_count = lines.size()
	for i in lines.size():
		var line := lines[i]
		var shade: Color = line.c
		shade.a = line.t/line.life
		streaks.set_instance_transform(i,line.xf)
		streaks.set_instance_color(i,shade)
	var batch := clouds.multimesh
	batch.visible_instance_count = flecks.size()
	for i in flecks.size():
		var fx := flecks[i]
		var k: float = fx.t/fx.life
		var col: Color = fx.c
		col.a *= k
		var r: float = fx.r*(1.8-k if fx.g==0 else k)
		batch.set_instance_transform(i,Transform3D(cam.basis.scaled(Vector3.ONE*r*2),fx.p))
		batch.set_instance_color(i,col)
