extends SceneTree

const Game=preload("res://scripts/main.gd")
const Flight=preload("res://scripts/flight.gd")
const Profile=preload("res://scripts/profile.gd")
const Contacts=preload("res://scripts/contacts.gd")
var failures:=0
var game: Game
var seen:={}

func _initialize():
	var scratch:=OS.get_environment("SABLE_TEST_ROOT")
	if scratch.is_empty() or not OS.get_user_data_dir().begins_with(scratch+"/"):
		printerr("Use the isolated test instructions in README.md.")
		quit(2)
		return
	call_deferred("run")

func check(ok: bool,reason: String):
	if ok: return
	printerr("FAILED ",reason)
	failures+=1

func geometry():
	var world:=game.world
	var shapes:={}
	check(world.hostiles.size()==20,"roster size")
	for i in world.hostiles.size():
		var hull: ArrayMesh=world.hostiles[i]
		var name: String=Contacts.NAMES[i]
		check(hull not in world.hulls and hull.get_surface_count()==1,name+" unique hostile hull")
		var points:=hull.get_faces()
		check(points.size()>100 and not shapes.has(points),name+" distinct geometry")
		shapes[points]=true
		# Sample pieces through a complete revolution in virtual HUD space.
		for angle in 24:
			world.preview_time=angle*TAU/(24.*.57)
			world.inspect_ship(0.,i)
			var focal:=480./tan(deg_to_rad(world.camera.fov*.5))
			for vertex in range(0,points.size(),3):
				var p: Vector3=world.ship.transform*points[vertex]
				var screen:=Vector2(p.x,p.y)*(-focal/p.z)-world.INTEL_CENTRE
				if p.z>=0 or absf(screen.x)>322. or absf(screen.y)>214.:
					check(false,name+" leaves intel window")
					break
	game.enter("flight")

func verify_slot(i: int,expected: int):
	game.world.update_view(0.)
	var foe: MeshInstance3D=game.world.foes[i]
	check(Contacts.identify(game.sim,i)==expected and foe.visible and foe.mesh==game.world.hostiles[expected],Contacts.NAMES[expected]+" presentation")
	seen[expected]=true

func patrols():
	var f:=game.sim
	for i in 5:
		f.enemies[i].hp=100.
		verify_slot(i,Contacts.HOME[i])
		check(f.CALLSIGNS[i]==Contacts.NAMES[Contacts.HOME[i]].to_upper(),"patrol names")
	for i in 4:
		f.op.record.rival=i
		check(f.op.begin(f,1),"start bounty")
		verify_slot(0,Contacts.VEX+i)
		if i==0: verify_slot(1,Contacts.TALON)
		if i==1: verify_slot(1,Contacts.DRONE)
		if i==2: verify_slot(1,Contacts.MANTIS)
		f.op.leave(f)
	check(f.op.begin(f,13),"start intercept")
	verify_slot(0,Contacts.SHADOW)
	f.op.leave(f)
	check(f.op.begin(f,0),"start hunt")
	for role in [Contacts.RELAY,Contacts.RUNNER]:
		for e in f.enemies: e.hp=0.
		f.op.tick(f,f.pos,f.STEP)
		verify_slot(0,role)
	f.op.leave(f)
	f.op.record.report=[]

func weapons():
	var f:=Flight.new()
	for kind in 5:
		f.shots.clear()
		Contacts.guard_shot(f,kind,Vector3.ZERO,Vector3.FORWARD*200.,300.,10.)
		check(f.shots.size()==(2 if kind==Contacts.MAUL else 1),"fighter burst size")
		check(f.shots[0].get("pattern",-1)==[-1,1,2,3,4][kind],"fighter weapon")
		if kind==Contacts.LANCER: check(f.shots[0].v.length()>360.,"rail speed")
		if kind==Contacts.MAUL: check(f.shots[0].v.x*f.shots[1].v.x<0.,"converging guns")
		if kind==Contacts.VIPER: check(f.shots[0].get("snare",false),"thrust disruption")
	for warden in [false,true]:
		f.invulnerable=0.
		f.lock=1.
		f.drive.snare=0.
		f.shots.clear()
		if warden: Contacts.signature(f,4,f.pos,Vector3.FORWARD,320.,10.)
		else: Contacts.guard_shot(f,Contacts.VIPER,f.pos,Vector3.FORWARD,320.,10.)
		f.Gunnery.travel(f,f.STEP)
		check((f.lock==0.)==warden and (f.drive.snare>0.)!=warden,"jammer and snare have distinct effects")

func vaults():
	var f:=game.sim
	var a:=f.galaxy
	for id in range(1,49): a.d.flags[id]=126
	for region in 6:
		var id: int=[2,11,17,26,35,41][region]
		a.d.flags[id]=14
		check(a.jump(f,id),"enter "+a.REGIONS[region])
		f.waypoint=6
		f.pos=a.points[6]+Vector3.BACK*a.stop(6)
		f.interact()
		verify_slot(0,Contacts.FURNACE+region)
		var chief: Dictionary=f.enemies[0]
		chief.salvo=2
		chief.reload=0.
		a.combat(f,0,f.STEP)
		check(f.shots.size()==[3,1,3,2,1,5][region],"Warden salvo "+str(region))
		for bolt in f.shots:
			check(bolt.id==-1 and bolt.get("pattern",-1)==region,"Warden weapon")
			if region==5: check(absf(bolt.v.normalized().dot((f.pos-chief.p).normalized()))<.997,"hollow wheel")
		var store:=Profile.new()
		var fresh:=Flight.new()
		check(store.save(f) and store.restore(fresh),"resume mid-salvo")
		check(Contacts.identify(fresh,0)==Contacts.FURNACE+region and fresh.shots.size()==f.shots.size(),"saved weapons")
		for j in fresh.shots.size():
			var original: Dictionary=f.shots[j]
			var restored: Dictionary=fresh.shots[j]
			check(restored.id==original.id and restored.pattern==region and restored.life==original.life,"saved bolt identity")
			check(restored.p==original.p and restored.v==original.v and is_equal_approx(restored.damage,original.damage),"saved bolt physics")
		a.abandon(f,"")
	a.d.echoes[46]=true
	a.d.flags[94]=14
	check(a.jump(f,94),"enter stronghold")
	f.waypoint=6
	f.pos=a.points[6]+Vector3.BACK*a.stop(6)
	f.interact()
	verify_slot(0,Contacts.CORONA)
	verify_slot(1,Contacts.SENTRY)
	f.wound(1,5000.)
	game.world.update_view(0.)
	check(game.world.shield.visible,"one sentry sustains shield")
	f.wound(2,5000.)
	game.world.update_view(0.)
	check(not game.world.shield.visible and a.d.event.timer>3.,"exposure")

func tap(key: JoyButton):
	for pressed in [true,false]:
		var input:=InputEventJoypadButton.new()
		input.button_index=key
		input.pressed=pressed
		Input.parse_input_event(input)
		Input.flush_buffered_events()
		await physics_frame
		await physics_frame

func carrier():
	var f:=game.sim
	f.pilot.rep=9
	f.op.record.wins[0]=1
	check(f.op.begin(f,7),"begin siege")
	for e in f.enemies: e.hp=0.
	f.op.tick(f,f.pos,f.STEP)
	f.target=0
	game.enter("pause")
	await tap(JOY_BUTTON_Y)
	game._process(0.)
	check(game.cursor==Contacts.DREADNOUGHT and game.world.carrier_display.get_child_count()==8,"gun selects intact carrier")
	await tap(JOY_BUTTON_B)
	game.enter("flight")
	check(not game.world.carrier_display.visible and game.world.fleet.batteries[0].visible and not game.world.foes[0].visible,"restore siege without duplicate hull")
	f.op.leave(f)

func controller():
	var f:=game.sim
	f.target=0
	game.enter("pause")
	var enemies:=f.enemies.duplicate(true)
	var elapsed:=f.time
	await tap(JOY_BUTTON_Y)
	check(game.mode=="intel" and game.cursor==Contacts.CORONA,"inspect locked target")
	await tap(JOY_BUTTON_A)
	check(not game.rotating,"hold rotation")
	await tap(JOY_BUTTON_DPAD_DOWN)
	check(game.cursor==Contacts.FURNACE,"wrap Warden list")
	for expected in [Contacts.DREADNOUGHT,Contacts.TALON,Contacts.SENTRY,Contacts.VEX,Contacts.FURNACE]:
		await tap(JOY_BUTTON_DPAD_RIGHT)
		check(game.cursor==expected,"switch groups")
		game._process(0.)
		check(game.world.carrier_display.visible==(expected==Contacts.DREADNOUGHT),"capital preview")
	await tap(JOY_BUTTON_B)
	check(game.mode=="pause" and f.time==elapsed and f.enemies==enemies,"inspection freezes battle")
	await tap(JOY_BUTTON_START)
	check(game.mode=="flight" and game.world.camera.fov>64. and game.world.foes[0].visible,"flight camera restored")

func run():
	game=Game.new()
	game.sandbox=true
	root.add_child(game)
	geometry()
	await carrier()
	patrols()
	weapons()
	vaults()
	check(seen.size()==20,"all designs reachable in combat")
	await controller()
	game.sound.stop_all()
	game.queue_free()
	await process_frame
	if not failures: print("Contacts check passed, 20 hulls, 4 rivals, 6 Warden salvos, mid-fight saves and controller")
	quit(int(failures!=0))
