extends SceneTree
## Repeat one tactic against Ace to look for runaway strings or easy wins.
const Duel = preload("res://scripts/duel.gd")
const R = preload("res://scripts/roster.gd")
const TACTICS = ["cast","rush","rise","lp","hp","throw","hk","combo"]
const CHAIN = {"lp":"mp","mp":"hp","hp":"rise"}
const Controls = preload("res://scripts/input.gd")
var strength = 1

func _initialize():
	var pick = -1
	var only_heavy = "--signatures" in OS.get_cmdline_user_args()
	for arg in OS.get_cmdline_user_args():
		if arg.begins_with("--fighter="):
			pick = int(arg.get_slice("=",1))
		elif arg.begins_with("--strength="):
			strength = int(arg.get_slice("=",1))
	if pick < -1 or pick>=R.COUNT or strength<0 or strength>2:
		quit(1)
		return
	print("fighter,tactic,wins,rounds,longest_combo")
	if "--review" in OS.get_cmdline_user_args():
		# First two rows replay actual key events. The last three drive the
		# forward walk and attack buffer at the two original cadences.
		for id in [R.CORAL,R.CRAG]:
			if not measure(id,"cast",15,6,91072,true):
				quit(1)
				return
		for period in [5,10]:
			if not measure(R.BRASS,"combo",period,12,78113):
				quit(1)
				return
		quit(0 if measure(R.MAKO,"hk",10,12,78113) else 1)
		return
	for id in R.COUNT:
		if pick>=0 and pick!=id:
			continue
		for move in (["hp"] if only_heavy else TACTICS):
			if not measure(id,move):
				quit(1)
				return
	quit()

func measure(id,move,period=5,samples=6,seed_value=55222,key_events=false):
	var wins = 0.0
	var count = 0
	var longest = 0
	for opponent in R.COUNT:
		if opponent==id:
			continue
		for game in samples:
			var side = game%2
			var d = Duel.new(id,opponent) if side==0 else Duel.new(opponent,id)
			d.difficulty = 2
			d.rng.seed = seed_value+game/2+33*opponent
			var f = d.fighters[side]
			var rival = d.fighters[1-side]
			var pad = Controls.new() if key_events else null
			for frame in 9000:
				var cmd = Duel.STILL.duplicate()
				if move not in ["cast","rush"]:
					cmd.x = f.dir
				if key_events:
					if frame%period in [0,5]:
						var event = InputEventKey.new()
						event.keycode = KEY_Q
						event.pressed = frame%period==0
						pad.event(event)
					cmd = pad.read(0,f.dir,f.meter,d.freeze>0)
					pad.next()
				elif frame%period==0:
					cmd.button = CHAIN.get(f.action.get("move",""),"lp") if move=="combo" else move
					if cmd.button=="lp":
						cmd.strength = 0
					elif cmd.button in ["hp","hk"]:
						cmd.strength = 2
					elif cmd.button in Duel.SPECIAL:
						cmd.strength = strength
				var cpu = d.cpu(1-side)
				d.step([cmd,cpu] if side==0 else [cpu,cmd])
				longest = maxi(longest,rival.combo)
				if d.winner!=-1:
					break
			if d.winner==-1:
				push_error("Stalled round for "+R.DATA[id].name+" "+move)
				return false
			wins += 0.5 if d.winner==2 else float(d.winner==side)
			count += 1
	if seed_value!=55222:
		move += "-%dt"%period
	print(R.DATA[id].name,",",move,",",wins,",",count,",",longest)
	return true
