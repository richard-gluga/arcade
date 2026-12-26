extends "res://scripts/pier.gd"

const Machine = preload("res://scripts/machine.gd")
const Campaign = preload("res://scripts/campaign.gd")
const ACCENT := ["51e7ff","ff922a","92ffbd","ff74e0","63ffe9"]
const AMBIENT := ["7697ca","bea6b7","aedad6","af9ce9","7cb7d3"]
const KEY := ["b6e1ff","ffe0bd","fff5bb","b1c9ff","c4faff"]
var zone := 0
var tint: Color
var pads := {}
var done_lamps := {}
var props := {}
var selection_seed := 0
var smoke:=Node3D.new()
var load_case:=Node3D.new()

func style_ground(ice: ShaderMaterial):
	if zone==0: return
	var frost=ice.get_shader_parameter("frost")
	ice.shader=preload("res://art/ground.gdshader")
	ice.set_shader_parameter("frost",frost)
	ice.set_shader_parameter("region",zone)
	cover.set_shader_parameter("snowfall",.7 if zone==4 else 0.)

func custom_perimeter(ocean: MeshInstance3D) -> bool:
	if zone==0: return bounds!=Layout.SIZE
	if zone!=4: ocean.visible=false
	return true

func guard(g):
	if g.role not in ["camera","drone"]: return super.guard(g)
	var bot:=Machine.new()
	add_child(bot)
	bot.build(g.role=="drone",paint,lit,blend)
	halo(Vector3(0,0,.57),Color("ff3724"),1.05,bot.flashlight)
	return bot

func detail_key(sim) -> int:
	return sim.revision

func build_world(sim):
	zone=sim.district
	selection_seed=sim.id
	rng.seed=909+sim.id
	tint=Color(ACCENT[zone])
	camera.environment.ambient_light_color=Color(AMBIENT[zone])
	sun.light_color=Color(KEY[zone])
	sun.light_energy=[1.04,.88,1.13,.74,1.06][zone]
	add_child(grid)
	add_child(skiff)
	add_child(cipher)
	deck()
	if zone==0 and sim.id<=31:
		warehouse()
		north_wall()
		stencil("QUAY  %02d"%sim.id,Vector3(11 if north_berth else 21,3.57,.18),.62)
		rooftops()
		harbour()
		skiff.visible=false
		accents()
	else:
		perimeter(sim.id)
	for i in sim.blocks.size():
		var r:Rect2=sim.blocks[i]
		if zone==0:
			if (i+sim.id)%5==0: supply_rack(r,0)
			else: container(r,[Color("bd5527"),Color("27697e"),STEEL][(i+sim.id)%3])
		else:
			barrier(r,i)
		flush(true)
	for r in sim.boxes:
		crate(r)
	flush(true)
	for gate in sim.gates: barrier_grid(gate)
	for token in sim.markers:
		for task in sim.tasks:
			if token in task[1]:
				build_pad(sim.point(token),token,task[0])
				break
	add_child(smoke)
	for i in 15:
		var puff:=Sprite3D.new()
		puff.texture=bloom
		puff.pixel_size=.052
		puff.modulate=Color("b7e3eb6f")
		puff.billboard=BaseMaterial3D.BILLBOARD_ENABLED
		var turn:=Vector2.from_angle(i*TAU/15)*1.17
		puff.position=Vector3(turn.x,.4+float(i%4)*.28,turn.y)
		smoke.add_child(puff)
	hero.add_child(load_case)
	box(0,1.02,.62,1.14,.59,.64,NIGHT)
	for s in [-1,1]:
		box(.31*s,1.02,.62,.082,.62,.68,GOLD)
	b.finish(load_case,paint)
	b=Kit.new()

func barrier_grid(gate: Rect2):
	var p:=gate.get_center()
	b.frame=Transform3D(Basis(Vector3.UP,PI/2 if gate.size.y>1 else 0.),Vector3(p.x,0,p.y))
	fx.frame=b.frame
	for s in [-1,1]:
		box(s*.91,.95,0,.17,1.9,.36,NIGHT)
		for j in 5: box(s*.91,j*.36+.23,0,.19,.1,.38,GOLD)
	for j in 4:
		fx.box(Vector3(0,.32+.43*j,0),Vector3(1.83,.049,.05),Color("ff5036"))
	fx.finish(grid,lit,false)
	fx=Kit.new()
	lamp(Vector3(p.x,1.3,p.y),Color("ff3722"),3,3).reparent(grid)
	flush()

func build_pad(pos: Vector2, token: String, kind: String):
	var base:=Vector3(pos.x,0,pos.y)
	b.frame=Transform3D(Basis.IDENTITY,base)
	fx.frame=b.frame
	b.tube(Vector3.UP*.046,.72,.072,INK,8)
	b.tube(Vector3.UP*.092,.59,.036,STEEL,8)
	match kind:
		"take","haul","remaining":
			var case_mesh:=Kit.new()
			case_mesh.frame=b.frame
			case_mesh.box(Vector3(0,.31,0),Vector3(.88,.39,.65),NIGHT)
			case_mesh.box(Vector3(0,.51,0),Vector3(.92,.08,.69),EDGE)
			for s in [-1,1]: case_mesh.box(Vector3(.27*s,.33,0),Vector3(.084,.46,.72),GOLD)
			props[token]=case_mesh.finish(self,paint)
		"start","noise":
			b.tube(Vector3.UP*.46,.22,.88,EDGE)
			for i in 8:
				var turn:=Vector3.RIGHT.rotated(Vector3.UP,i*PI/4)
				b.beam(Vector3.UP*.89+turn*.49,Vector3.UP*.89+turn.rotated(Vector3.UP,PI/4)*.49,.089,HOT)
				if i%2==0: b.beam(Vector3.UP*.89,Vector3.UP*.89+turn*.48,.057,GOLD)
		"bell":
			b.tube(Vector3.UP*.45,.091,.73,STEEL)
			b.lathe(Vector3.UP*.71,[Vector3(0,.44,.44),Vector3(.34,.22,.22),Vector3(.46,0,0)],GOLD)
			b.tube(Vector3.UP*.72,.45,.1,INK)
		"lure","hide","witness","drop","finish":
			for s in [-1,1]:
				box(s*.21,.13,0,.11,.04,.65,SNOW)
		"photo","cycle":
			b.tube(Vector3.UP*.29,.41,.44,NIGHT)
			b.tube(Vector3.UP*.53,.33,.07,tint)
			for j in 4:
				var d:=Vector2.from_angle(j*PI/2)*.23
				b.tube(Vector3(d.x,.77,d.y),.072,.44,EDGE)
		_:
			box(0,.46,0,.73,.77,.64,NIGHT)
			box(0,.87,0,.81,.09,.71,EDGE)
			box(.05,.63,.32,.52,.25,.04,tint)
			box(.369,.48,-.05,.048,.48,.30,GOLD)
	for j in 8:
		var a:=Vector2.from_angle(PI/4*j)
		fx.tube(Vector3(a.x*.79,.11,a.y*.79),.087,.058,YELLOW_LIGHT)
	var lights:=Node3D.new()
	add_child(lights)
	fx.finish(lights,lit,false)
	halo(base+Vector3.UP*.25,GOLD,1.55,lights)
	lamp(base+Vector3.UP*1.3,GOLD,2.65,2.25).reparent(lights)
	pads[token]=lights
	var check:=Kit.new()
	check.frame=b.frame
	check.beam(Vector3(-.45,.135,.45),Vector3(0,.135,.64),.115,ICE)
	check.beam(Vector3(0,.135,.64),Vector3(.62,.135,.11),.115,ICE)
	done_lamps[token]=check.finish(self,lit,false)
	fx=Kit.new()
	flush()

func sync_world(sim):
	grid.visible=sim.gates_closed()
	load_case.visible=sim.carrying
	smoke.visible=sim.mist>0
	if smoke.visible:
		smoke.position=Vector3(sim.cloud.x,0,sim.cloud.y)
		smoke.rotation.y=sim.time
	var active:String=sim.targets()
	var complete:String=sim.done+sim.spent
	for token in pads:
		pads[token].visible=token in active and (sim.verb()!="cycle" or sim.lit())
		done_lamps[token].visible=token in complete and token not in active
		if props.has(token): props[token].visible=token not in complete

# The open edges show the district below. The two far walls carry a continuous
# silhouette and illuminated bays without hiding guards near the player.
func perimeter(id: int):
	var slab := [NIGHT,Color("392b31"),Color("7f9d83"),Color("131933"),Color("b6dae3")][zone] as Color
	if zone not in [0,4]:
		box(13,-5,11,110,1,110,slab.darkened(.63))
	if zone==3: skyline()
	for side in 2:
		var wall := Transform3D(Basis(Vector3.UP,0 if side==0 else PI/2),
			Vector3.ZERO if side==0 else Vector3(0,0,bounds.y))
		var length_m := int(bounds.x if side==0 else bounds.y)
		b.frame=wall
		fx.frame=wall
		box(length_m*.5,1.1,-2,length_m,4.8,3.9,slab)
		for xend in [-.06,length_m+.06]:
			box(xend,1.13,-2,.16,4.79,4,NIGHT)
			for z in [-.34,-3.62]:
				box(xend,1.13,z,.32,4.86,.22,STEEL)
			for h in [.52,1.31,2.1,2.89]:
				box(xend,h,-2,.25,.13,3.36,EDGE)
			fx.box(Vector3(xend,3.15,-2),Vector3(.29,.08,3.15),tint)
		for i in range(0,length_m,2):
			var x:=i+1.
			box(x,2.05,-.036,1.73,2.7,.12,NIGHT)
			box(i,1.92,-.04,.17,4.12,.22,STEEL)
			box(x,3.6,-1.94,2,0.25,4.22,EDGE if zone!=1 else STEEL)
			match zone:
				0:
					for j in 3:
						fx.box(Vector3(x-.52+j*.52,2.48,.08),Vector3(.41,.88,.05),GOLD if j!=i%3 else STEEL)
					box(x,.9,.06,1.77,1.53,.24,STEEL)
				1:
					fx.box(Vector3(x,1.7,.025),Vector3(1.48,1.86,.052),Color("ff6524"))
					for j in range(-3,4): box(x+j*.207,1.8,.09,.112,2.27,.17,NIGHT)
					for y in [1,2.2,2.6]: box(x,y,.14,1.67,.099,.09,STEEL)
					if i%6==0:
						b.tube(Vector3(x,4.69,-1.76),.88,2.22,NIGHT)
						for y in [4,5.08,5.73]: b.tube(Vector3(x,y,-1.76),.95,.19,Color("b15e33"))
						fx.tube(Vector3(x,5.79,-1.76),.71,.02,tint)
				2:
					box(x,2,.035,1.76,2.65,.07,Color("51968f"))
					for j in 3: box(x,1.3+.77*j,.093,1.81,.064,.06,Color("dde7bb"))
					plant(Vector3(x,.1,.083),1.52)
					plant(Vector3(x,3.65,-1.03),1.86)
					b.beam(Vector3(i,3.4,0),Vector3(i,4.95,-1.8),.095,Color("fbf2ca"))
					b.beam(Vector3(i,4.95,-1.8),Vector3(i,3.4,-3.6),.095,Color("fbf2ca"))
				3:
					for j in 3:
						var tone:=tint if i%6==2 else Color("4abff7")
						fx.box(Vector3(x,2.02+j*.31,.04),Vector3(1.57,.12,.04),tone)
					box(x,3.64,-1.93,1.74,.21,2.65,INK)
					if i%6==0: aerial(Vector3(x,3.73,-1.52))
				4:
					b.tube(Vector3(x,2,.04),.265,3.96,STEEL)
					for s in [-1,1]:
						fx.box(Vector3(x+s*.45,2.15,.06),Vector3(.17,2.24,.08),tint)
					if i%8==2: dish(Vector3(x,3.67,-1.85),1.35)
			if i%6==0:
				var p:=wall*Vector3(x,2.97,.29)
				box(x,3.07,.16,1.34,.2,.51,NIGHT)
				fx.box(Vector3(x,2.964,.26),Vector3(1.13,.063,.29),AIR)
				halo(p,tint,2.6)
				lamp(p+wall.basis.z*.65,tint,5.85,5.4)
		flush()
		var lip:=wall.translated_local(Vector3(0,0,bounds.y if side==0 else bounds.x))
		b.frame=lip
		fx.frame=lip
		for i in range(0,length_m,2):
			var x:=i+1.
			box(x,-.58,.02,1.98,1.29,.24,slab)
			box(x,.073,0,1.98,.106,.36,EDGE)
			box(x,.019,-.62,1.85,.018,.076,GOLD if zone==1 else SNOW)
			if i%4==0:
				fx.box(Vector3(x,.16,.05),Vector3(.72,.067,.15),tint)
				halo(lip*Vector3(x,.2,.04),tint,1.45)
				lamp(lip*Vector3(x,.5,-.46),tint,3.5,2.36)
			match zone:
				1:
					box(x,-1.2,2.7,2,.27,5.4,INK)
					fx.box(Vector3(x,-1.038,2.66),Vector3(2,.06,2.88),Color("f4460f"))
					for j in 6: box(x-.94+.33*j,-.9,2.65,.19,.14,3.22,STEEL)
					for z in [.89,4.3]: box(x,-.51,z,2.02,.86,.52,STEEL)
					if i%4==0: lamp(lip*Vector3(x,.36,2.45),Color("ff4a10"),5,7)
				2:
					box(x,-1.05,3.5,2,.38,7,Color("208481"))
					for j in 3:
						var loc:=Vector3(x+rng.randf_range(-.85,.85),-.84,rng.randf_range(.75,4.86))
						b.tube(loc,.45,.08,Color("499654"),8)
						if j==1: plant(loc,.64)
					plant(Vector3(x,-.7,6),1.86)
				3:
					for j in 5:
						box(x,-.58-j*.82,.1,1.93,.61,.16,NIGHT)
						if (i+j)%3!=0: fx.box(Vector3(x,-.54-j*.82,.19),Vector3(1.72,.19,.035),tint)
				4:
					var rock:=Vector3(x,-1.48,rng.randf_range(1.1,5.6))
					b.tube(rock,.91,.32,SNOW,6)
					if i%6==2: b.lathe(rock,[Vector3(.13,.71,.62),Vector3(1.08,.53,.39),Vector3(1.54,0,0)],Color("73adc5"),5)
		flush()
	var code:=["QUAY","EMBER","FLORA","KST","AURORA"][zone] as String
	box(13,3.86,-.45,5.81,1.15,.36,NIGHT)
	fx.box(Vector3(13,3.36,-.245),Vector3(5.57,.055,.052),tint)
	stencil(code+"  /  %02d"%id,Vector3(13,3.91,-.234),.68,0,SNOW)
	flush()
	for p in [Vector3(6,3,7),Vector3(16,3,15),Vector3(21,3,5)]:
		lamp(p,tint,7,1.7)

func skyline():
	for ix in range(-4,11):
		for iz in range(-4,11):
			if ix<6 and iz<5: continue
			var origin:=Vector3(ix*5.3,0,iz*5.3)
			var top:=rng.randf_range(-3.6,-.75)
			box(origin.x,top-2,origin.z,4.78,4,4.81,Color("1d294c"))
			box(origin.x,top+.14,origin.z,3.5,.48,2.34,Color("304266"))
			var neon:=tint if rng.randf()<.35 else Color("489cd5")
			for j in 4:
				fx.box(origin+Vector3(0,top-.5-j*.9,2.43),Vector3(4,.18,.04),neon)
				fx.box(origin+Vector3(2.405,top-.5-j*.9,0),Vector3(.04,.18,4),neon)
			if ix>=7 or iz>=6:
				aerial(origin+Vector3.UP*(top+.32))
	flush()

func plant(p:Vector3, height:float):
	var green:=Color("378b57") if rng.randf()<.5 else Color("74af4d")
	b.tube(p+Vector3.UP*(height*.42),.048,height*.86,Color("457544"),5)
	for i in 8:
		var d:=Vector3.RIGHT.rotated(Vector3.UP,i*2.4)
		var f:=p+Vector3.UP*height*(.19+.067*i)
		var tip:=f+(d*(.42-.021*i)+Vector3.UP*.29)*height
		var mid:=f.lerp(tip,.48)+Vector3.UP*height*.14
		var w:=d.cross(Vector3.UP)*height*.13
		var tint_leaf:=green.lightened(.026*i)
		b.quad(f,mid-w,tip,mid+w,tint_leaf)
		b.quad(f,mid+w,tip,mid-w,tint_leaf)
	if rng.randf()<.61:
		b.tube(p+Vector3.UP*height,.13,.19,Color("ff905a"),6)

func dish(p:Vector3,r:float):
	b.tube(p+Vector3.UP*.42*r,.16*r,.83*r,STEEL)
	var frame:Transform3D=b.frame
	b.frame=frame*Transform3D(Basis(Vector3.RIGHT,.85),p+Vector3.UP*.95*r)
	b.lathe(Vector3.ZERO,[Vector3(-.18*r,0,0),Vector3(-.08*r,.6*r,.6*r),Vector3(.24*r,.92*r,.92*r),Vector3(.3*r,.91*r,.91*r),Vector3(.06*r,.51*r,.51*r),Vector3(0,0,0)],SNOW,14)
	b.tube(Vector3.UP*.31*r,.043,.6*r,INK)
	b.tube(Vector3.UP*.61*r,.12,.16,GOLD)
	b.frame=frame

func aerial(p:Vector3):
	b.tube(p+Vector3.UP*.94,.063,1.9,EDGE)
	for y in [.93,1.3,1.67]:
		b.box(p+Vector3.UP*y,Vector3(.98,.053,.11),NIGHT)
	fx.tube(p+Vector3.UP*1.98,.09,.15,Color("ff3652"))

func barrier(r:Rect2,index:int):
	if (index*3+selection_seed)%5 in [1,3]:
		supply_rack(r,zone)
		return
	var size_x:=r.size.x
	var center:=r.get_center()
	b.frame=Transform3D(Basis.IDENTITY,Vector3(center.x,0,center.y))
	fx.frame=b.frame
	shade.frame=b.frame
	shade.footprint(r.size,CONTACT)
	box(0,.17,0,size_x-.025,.34,1.98,NIGHT)
	for k in int(size_x/2):
		var x:=1.-size_x*.5+k*2
		match zone:
			1:
				b.tube(Vector3(x,.96,0),.955,1.59,Color("95472a"),12)
				for y in [.32,.52,1.45,1.78]:
					b.tube(Vector3(x,y,0),.988,.12,NIGHT,12)
				b.tube(Vector3(x,1.86,0),.76,.13,STEEL)
				b.tube(Vector3(x,1.93,0),.606,.083,INK)
				fx.tube(Vector3(x,1.984,0),.448,.04,Color("ff9129"))
				for j in [-1,0,1]:
					box(x+j*.228,2.03,0,.16,.079,1.06,NIGHT)
				for s in [-1,1]:
					b.tube(Vector3(x+s*.57,1,.74),.083,1.46,GOLD)
					b.tube(Vector3(x+s*.57,1.07,.74),.121,.24,STEEL)
			2:
				box(x,.66,0,1.94,.84,1.93,Color("955e40"))
				for y in [.39,.8,1.06]:
					box(x,y,0,2,.106,1.98,Color("deb981"))
				box(x,1.13,0,1.84,.11,1.76,Color("35472b"))
				for s in [-1,1]:
					for t in [-1,1]:
						plant(Vector3(x+.41*s,1.16,.39*t),rng.randf_range(.81,1.34))
						box(x+.881*s,.71,.94*t,.127,1.16,.135,NIGHT)
			3:
				box(x,.99,0,1.96,1.76,1.94,Color("40547b"))
				for side in [-1,1]:
					box(x,1.03,side*.97,1.68,1.3,.08,NIGHT)
					for j in 6:
						box(x,.57+.176*j,side*1.,1.54,.078,.089,STEEL)
					box(x+.94*side,1.04,0,.11,1.85,2.,INK)
				box(x,1.88,0,1.97,.12,1.99,EDGE)
				b.tube(Vector3(x,1.96,0),.816,.11,NIGHT,16)
				for j in range(-5,6):
					box(x,2.04,j*.136,1.46-.025*j*j,.053,.059,STEEL)
				fx.box(Vector3(x,1.74,1.02),Vector3(1.46,.049,.033),tint)
				if index%4==0 and k==0: aerial(Vector3(x-.76,1.91,-.74))
			4:
				box(x,.98,0,1.96,1.64,1.96,Color("558fa9"))
				box(x,1.78,0,2,.17,2,SNOW)
				for s in [-1,1]:
					box(x+.84*s,.99,0,.167,1.82,2.02,NIGHT)
					box(x+.67*s,1.1,1.,.126,1.32,.08,SNOW)
					fx.box(Vector3(x+.45*s,.88,1.),Vector3(.051,1.15,.04),tint)
				if index%3==0 and k==0:
					dish(Vector3(x,1.87,0),.73)
				else:
					box(x,1.91,0,1.25,.16,1.56,EDGE)
					for s in [-1,0,1]:
						box(x+s*.32,2.01,0,.14,.064,1.26,SNOW)

func supply_rack(r: Rect2, theme: int):
	var mid:=r.get_center()
	b.frame=Transform3D(Basis.IDENTITY,Vector3(mid.x,0,mid.y))
	fx.frame=b.frame
	shade.frame=b.frame
	shade.footprint(r.size,CONTACT)
	box(0,.18,0,r.size.x,.36,1.96,NIGHT)
	var length_m:=int(r.size.x/2)
	for i in length_m:
		var x:=1.+2*i-length_m
		var trim:=Color(["e18a35","f0a233","dddabb","859abf","ff995d"][theme])
		box(x,.82,0,1.92,1.24,1.9,STEEL if theme!=2 else Color("397d76"))
		for s in [-1,1]:
			box(x,.86,s*.955,1.39,.7,.056,NIGHT)
			for j in 5: box(x,.6+.13*j,s*.985,1.24,.058,.056,EDGE)
			box(x+s*.94,.83,0,.097,1.21,1.91,NIGHT)
			box(x+s*.86,.87,0,.118,1.25,1.97,trim)
			box(x+s*.87,1.56,0,.14,.28,1.62,INK)
		box(x,1.46,0,1.975,.13,1.97,EDGE)
		match theme:
			0,1:
				for j in [-1,0,1]:
					var org:=Vector3(x,1.68,j*.52)
					b.beam(org-Vector3.RIGHT*.95,org+Vector3.RIGHT*.95,.283,trim if j else NIGHT)
					for dx in [-.63,.63]:
						b.box(org+Vector3.RIGHT*dx,Vector3(.06,.35,.35),STEEL)
			2:
				for s in [-1,1]:
					b.tube(Vector3(x+.44*s,1.84,0),.378,.68,Color("68aa7c"))
					b.tube(Vector3(x+.44*s,2.19,0),.391,.083,NIGHT)
					fx.tube(Vector3(x+.44*s,2.24,0),.226,.021,tint)
				plant(Vector3(x,1.47,.57),.86)
			3:
				dish(Vector3(x,1.53,0),1.)
				fx.box(Vector3(x,1.46,.999),Vector3(.71,.044,.048),Color("64dbff"))
			4:
				for j in [-1,0,1]:
					b.tube(Vector3(x+j*.53,1.8,-.12),.225,.55,INK)
					fx.tube(Vector3(x+j*.53,1.81,-.12),.231,.26,tint)
					b.tube(Vector3(x+j*.53,2.09,-.12),.197,.097,EDGE)
