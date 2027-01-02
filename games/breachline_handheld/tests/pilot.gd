extends SceneTree
const Bank=preload("res://scripts/pilot.gd")
const Game=preload("res://scripts/sortie.gd")
var bank=Bank.new()
var errors=0
var routes={
	0:[[34,74],[34,65],[49,64],[44,55],[48,60],[76,64],[76,41],[76,27]],
	16:[[68,94],[68,65],[86,65],[86,33],[49,33],[20,33],[20,65],[20,94]],
	17:[[60,90],[60,68],[22,68],[22,42],[60,42],[92,42],[92,90]],
	18:[[54,70],[64,65],[54,47]],
	19:[[16,61],[16,88],[52,88],[52,45],[73,45],[73,17],[16,17]],
	20:[[15,69],[51,69],[51,40],[91,40],[91,69],[91,92]],
	21:[[88,61],[55,61],[51,48]],
	22:[[93,54],[93,33],[50,33],[50,54],[21,54],[21,65],[21,77]],
	23:[[30,92],[30,58],[78,58],[78,25],[86,25]],
	24:[[18,68],[42,68],[42,48],[70,48]]
}
func play(id):
	var sim=Game.new()
	var training=id<0
	var path=routes.get(id,[])
	var cursor=0
	bank.s.prefs.intro=false
	var heavy=id in [22,24]
	sim.begin(bank,bank.s,maxi(0,id),2 if heavy else 0,[],training)
	var v=sim.v
	var p=sim.p
	for j in 4800:
		var tap={}
		var drive=Vector2.ZERO
		var aim=Vector2.ZERO
		var shoot=false
		var alt=false
		var hack=false
		if training:
			match v.drill:
				1,3,5,6,8:
					if p.pos.distance_to(v.goal)>2.6:drive=p.pos.direction_to(v.goal)
					if v.drill==3:hack=true
					if v.drill==6:tap.swap=true
					if v.drill==8 and p.pos.distance_to(v.goal)<11 and p.vel.length()>2:tap.boost=true
				2:tap.first=true
				4:shoot=true
				7:alt=true
		else:
			if j==0:tap.auto=true
			var goal=Vector2(path[cursor][0],path[cursor][1])
			var recover=v.mode=="recover"
			if recover and cursor==path.size()-1:goal=v.goal
			var d=p.pos.distance_to(goal)
			var hold=false
			if id==0:hold=(cursor==2 and v.phase<2) or (cursor==3 and v.power)
			elif v.mode in ["rescue","listen","demolition","ground"]:
				for node in v.nodes:
					if not node.done and not node.get("struck",false) and Vector2(node.x,node.y).distance_to(goal)<2:hold=true
			if d>(8. if recover and cursor==path.size()-1 and not v.phase else 1.9):
				drive=p.pos.direction_to(goal)
			elif not hold and cursor+1<path.size():cursor+=1
			if id==22 and v.warnings and d>6:tap.boost=true
			if heavy:
				if v.time>3:tap.first=true
				if p.hp<p.limit-142:tap.second=true
			else:
				if p.hp<210:tap.first=true
				if v.time>6 and (v.warnings or p.hp<325):tap.second=true
			alt=v.mode!="listen" and v.heat<60 and v.aim>=0 and p.pos.distance_to(sim.units[v.aim].pos)<15
			if (id==23 and v.clock>0) or (id==24 and p.pos.x>48 and not v.phase):aim=p.pos.direction_to(v.goal).rotated(.643501)*Vector2(1,.66)
		sim.step({"move":drive.rotated(.643501),"aim":aim,"tap":tap,"fire":shoot,"alt":alt,"hack":hack},1./60)
		sim.audio.clear()
		if v.end:break
	if v.end!="won":errors+=1
	print(id," ",v.end," ",round(v.time),"s  hp ",round(p.hp),"  ",p.pos.round(),"  ",cursor," ",v.phase," ",v.order,"  ",v.detail)
func _initialize():
	play(-1)
	for id in routes:play(id)
	quit(1 if errors else 0)
