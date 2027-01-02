extends RefCounted
const R = preload("roster.gd")
const SURVIVAL = 4
const SPEED = 5
const MISSIONS = 6
const GOALS = ["Land a throw","Three-hit combo","Land a Rise","Land your fighter combo","Land a Surge"]
const BRACKET = [R.RILL,R.BRASS,R.KITE,R.NYX,R.REGENT]
var scores = [0,0,0]
var count = 0
var time = 0
var carry = 1000
var meter = 0
var finished = false
var summary = ""

func restore(data):
	if data is Array and data.size()==3:
		for i in 3:
			if typeof(data[i]) in [TYPE_FLOAT,TYPE_INT]: scores[i] = clampi(int(data[i]),0,10000000)

func best(mode):
	var value = scores[mode-SURVIVAL]
	if not value: return "No record"
	return "Best   "+("%.2fs"%(value/60.0) if mode==SPEED else str(value))

func start(g):
	count = 0
	time = 0
	meter = 0
	carry = 1000
	summary = ""
	finished = false
	next(g)

func next(g):
	var enemy = BRACKET[count%5]
	if g.mode==SURVIVAL:
		enemy = (count*7+g.pick[0]+3)%R.COUNT
		if enemy==g.pick[0]: enemy = (enemy+1)%R.COUNT
	g.pick[1] = enemy
	g.stage.select((count*3+g.mode)%g.Stages.MAPS.size())
	g.start()
	var f = g.battle.fighters[0]
	g.battle.difficulty = mini(2,count/3) if g.mode==SURVIVAL else 1
	if g.mode==SURVIVAL:
		f.hp = carry
		f.red = carry
		f.meter = meter
	elif g.mode==MISSIONS:
		g.battle.left = 30*60
		if count==4: f.meter = 100

func met(f):
	match count:
		0: return f.landed_grab
		1: return f.longest>=3
		2: return f.landed_rise
		3: return f.links>0
		4: return f.landed_surge
	return false

func resolve(g):
	var f = g.battle.fighters[0]
	var win = g.battle.winner==0 and (g.mode!=MISSIONS or met(f))
	if win:
		count += 1
		carry = mini(1000,f.hp+135)
		meter = f.meter
	finished = not win or (g.mode!=SURVIVAL and count==5)
	var slot = g.mode-SURVIVAL
	summary = "%d WINS"%count
	if g.mode==SPEED:
		summary = "%.2f SEC"%(time/60.0) if win else "RUN ENDED"
		if count==5 and (not scores[slot] or time<scores[slot]): scores[slot] = time
	else:
		if g.mode==MISSIONS: summary = "%d / 5 CLEAR"%count
		scores[slot] = maxi(count,scores[slot])
	g.save_profile()

func draw(g):
	var text = "%d WINS"%count
	if g.mode==SPEED: text = "%.2f SEC"%(time/60.0)
	if g.mode==MISSIONS:
		var title = GOALS[mini(4,count)]
		if count==3:
			var kit = g.Duel.Schools.BOOK[g.pick[0]]
			title = kit[2]+"    "+g.input.label(kit[0])+" > "+("Cast" if kit[1]=="cast" and g.input.classic else g.input.label(kit[1]))
		if g.screen in ["fight","intro"]:
			g.label("GOAL MET    /    WIN THE ROUND" if met(g.battle.fighters[0]) else "WIN + "+title.to_upper(),0,210,31,g.GOLD,0,8)
		text = "%d / 5"%count
	g.quad(g.INK,-153,874,295,42,15)
	g.label(text,0,905,28,g.GOLD)
