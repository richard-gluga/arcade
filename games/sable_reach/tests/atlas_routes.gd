extends SceneTree
const Flight=preload("res://scripts/flight.gd")
const Pilot=preload("res://tests/sortie_pilot.gd")
func _initialize():
	var f:=Flight.new()
	var a:=f.galaxy
	var passed:=0
	var longest:=0.
	var total:=0
	var courses:=0
	a.d.flags.fill(126)
	for star in range(1,49):
		if not a.jump(f,star): break
		for ring in a.rings:
			if f.blocked(ring):
				printerr("Solid at gate ",ring," in ",star)
				quit(1)
				return
		for i in 7:
			total+=1
			f.pos=Vector3.ZERO
			f.basis=Basis.IDENTITY
			f.vel=Vector3.FORWARD*60
			f.plot(i)
			for t in 30*62:
				f.step(1./30,Vector2.ZERO,Vector2.ZERO,false,false,false,false)
				if f.docked: break
				if f.vel.length()<4. and f.pos.distance_to(f.site())<a.reach(i):
					passed+=1
					longest=maxf(longest,t/30.)
					break
			if passed<total:
				print("STALLED star ",star," site ",i," gap ",f.pos.distance_to(f.site())," at ",f.pos)
				total-=1
				if f.docked: f.launch()
		for site in [5,6]:
			if not a.start_line(site): continue
			f.pos=a.points[site]+Vector3.BACK*113.
			f.service()
			a.d.flags[star]=30
			if not a.start(f,site): continue
			for j in 120*45:
				if not a.busy(): break
				var aim:=a.objective()-f.pos
				Pilot.point(f,aim,aim.length()>133. and aim.z<0)
			if a.has(star,site): courses+=1
			else: printerr("Missed course ",site," in ",star," at ",f.pos," ",f.message)
		a.d.flags[star]=126
	print("Gate runs ",courses," / 64")
	print("Outer approaches ",passed," / 336   slowest %.1f seconds"%longest)
	quit(int(passed!=336 or courses!=64))
