extends RefCounted
## Every lesson reads the same pad and advances an ordinary practice duel.
const D = preload("duel.gd")
const R = preload("roster.gd")
const TASKS = ["FIRST STRIKE","HIGH GUARD","LOW GUARD","BREAK THE GUARD","FURNACE","SUNBREAKER"]
var active = false
var best = 0
var index = 0
var age = 0
var cleared = false
var wait = 0
var retry = 0
var original = []

func begin(g):
	original = g.pick.duplicate()
	active = true
	index = best if best<TASKS.size() else 0
	reset(g)

func reset(g):
	g.mode = 2
	g.pick = [R.FLINT,R.KITE if index==1 else R.RILL]
	g.stage.select(g.Stages.QUAY)
	g.start()
	g.battle.fighters[0].x = -77
	g.battle.fighters[1].x = 77
	age = 0
	cleared = false
	wait = 0
	retry = 0

func leave(g):
	g.pick = original.duplicate()
	g.battle = D.new(g.pick[0],g.pick[1])
	active = false
	g.save_profile()
	g.front.open(g)

func advance(g,cmd):
	var d = g.battle
	var f = d.fighters[0]
	var o = d.fighters[1]
	var rival = D.STILL.duplicate()
	age += 1
	if cleared:
		wait += 1
		d.sounds.clear()
		return
	elif retry>0:
		retry -= 1
		if not retry:
			reset(g)
			return
		cmd = D.STILL
	elif index in [1,2]:
		# Hold the starting mark through the countdown so an early guard
		# cannot walk Flint outside the rival's reach.
		cmd = cmd.duplicate()
		cmd.anchor = true
		if age%108==56:
			rival.button = "hk" if index==1 else "lk"
			rival.strength = 2 if index==1 else 0
	elif index==3:
		rival.x = -o.dir
		rival.anchor = true
	d.step([cmd,rival])
	if cleared or retry: return
	var success = false
	match index:
		0: success = f.action.get("move")=="lp" and o.hp<1000 and f.connected
		1,2: success = f.pose=="guard" and f.crouch==(index==2) and o.spent==o.action.get("count",1)-1
		3: success = f.landed_grab and not d.grapple
		4: success = f.links>0
		5: success = not d.final_scene and f.damage==500
	if success:
		cleared = true
		best = maxi(best,index+1)
		g.sound.play("lock")
		g.save_profile()
	elif not d.grapple and not d.final_scene and (f.hp<1000 or absf(f.x-o.x)>300 or (o.hp<1000 and f.pose=="ready" and o.pose=="ready")):
		retry = 45

func draw(g):
	var pad = g.input
	var tips = ["Land a light punch with "+pad.label("lp")+".",
		"Hold left to block the overhead kick.",
		"Hold down and left to stop the sweep.",
		"Press "+pad.label("lp")+" + "+pad.label("lk")+" together to throw a guarding rival.",
		"Press "+pad.label("mp")+", then "+pad.label("lk")+" as your punch connects.",
		"Use "+pad.label("ultimate")+" at full meter. Hold forward during the finish."]
	if g.battle.final_scene: return
	var title = "FIGHT SCHOOL     %d / %d      "%[index+1,TASKS.size()]+TASKS[index]
	var line = tips[index]
	if cleared:
		title = "SCHOOL COMPLETE" if index+1==TASKS.size() else "LESSON CLEAR"
		line = pad.label("accept")+("    Return to menu" if index+1==TASKS.size() else "    Next lesson")
	elif retry:
		line = "Resetting positions. Try again."
	g.quad(Color(g.INK,0.96),-455,264,890,112,26)
	g.label(title,0,310,32,g.GOLD if not cleared else g.ICE)
	g.label(line,0,354,28,Color.WHITE,0,0,g.BODY)
