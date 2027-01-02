extends SceneTree
func _initialize():
	var bank=load("res://scripts/catalog.gd").new()
	var input={"move":Vector2.ZERO,"aim":Vector2.ZERO,"tap":{},"fire":false,"alt":false,"hack":false}
	for id in 25:
		var s=load("res://scripts/sortie.gd").new()
		var profile=bank.profile()
		profile.prefs.intro=false
		s.begin(bank,profile,id)
		s.v.automatic=true
		for j in 480:
			input.move=s.p.pos.direction_to(s.v.goal).rotated(.6435)
			input.hack=s.v.near>=0
			input.alt=j%135<23
			s.step(input,1./60)
		print(id," ",s.v.order," ",s.v.detail," ",s.v.kills," ",s.v.end)
	quit()
