extends RefCounted
## Round-local scouting. Record public move starts, never the other pad.
const R = preload("roster.gd")
var history = []
var last = -1000
var answer = ""
var until = 0
var planned = false

func observe(move,tick):
	if tick-last>146: history.clear()
	last = tick
	history.append(move)
	if history.size()>9: history.pop_front()

func respond(d,i,cmd):
	var f = d.fighters[i]
	var o = d.fighters[1-i]
	var reads = o.reads
	var log = reads.history
	if d.difficulty==0 or log.size()<2 or d.ticks-reads.last>104: return false
	var moves = log.size()
	var move = log.back()
	var dist = absf(o.x-f.x)
	var streak = log[-2]==move and (d.difficulty==2 or (moves>2 and log[-3]==move))
	var string = moves>=6 and log[-1]==log[-5] and log[-2]==log[-6]
	if not streak and not string: return false
	if f.pose not in ["ready","guard"] or f.y<0 or d.freeze>0: return false
	# Commit to a read after a visible windup. A different move, late
	# cancel or change of position can beat a predicted response.
	var age = d.ticks-reads.last
	if age< (5 if d.difficulty==2 else 9): return false
	if until!=reads.last:
		until = reads.last
		planned = d.rng.randf()<(0.94 if d.difficulty==2 else 0.66)
		answer = ""
	var dir = 1 if f.x<o.x else -1
	# Against a predictable projectile cadence walk into deflection range,
	# then commit to the dash. The thrower can bait it with a delayed kick.
	if planned and streak and move=="cast" and R.DATA[o.id].has("shot") and d.difficulty==2:
		if f.pose=="guard":
			cmd.x = -dir
			return true
		for s in d.shots:
			if s.owner!=i and not s.hit and not s.large and absf(s.pos.x-f.x)<224 and (s.pos.x-f.x)*dir>-26:
				cmd.dash = dir
				f.cpu_time = 10
				return true
		if dist<216 and (age<=8 or age>=o.action.get("start",12)):
			cmd.button = "lp" if age<=8 else ("mp" if dist>168 else "throw")
			cmd.strength = int(cmd.button!="lp")
			f.cpu_time = 4
			return true
		if dist<405 and age<17:
			cmd.dash = dir
			return true
		cmd.x = dir
		return true
	if not planned: return false
	var close = dist<230
	var ranged = R.DATA[f.id].has("shot") or f.id in [R.LUMA,R.CRAG,R.RILL,R.VOLT,R.HEX]
	if answer=="guard" and f.pose=="ready" and (o.action.is_empty() or o.age>=o.action.start+o.action.active):
		answer = ""
	if answer=="":
		if move=="cast" and o.id in [R.CORAL,R.CRAG,R.RILL,R.BRIAR,R.LUMA,R.HEX]:
			if dist>355 and ranged:
				answer = "cast"
			elif dist<185 and age<11:
				answer = "lp"
			else:
				answer = "leap"
		elif move=="throw" or (move=="cast" and o.id==R.ROOK) or (move=="rush" and o.id==R.BRASS):
			answer = "leap" if dist<365 else "cast" if ranged else "rush"
		elif move=="cast" and R.DATA[o.id].has("shot"):
			answer = "leap" if dist<490 else "dash"
		elif move=="rush" and o.id==R.NYX:
			answer = "rise" if dist<303 else "cast" if ranged and dist>460 else "guard"
		elif move=="hk" and o.id==R.MAKO and dist<465:
			answer = "rise" if close or age>=10 else "guard"
		elif o.pose=="ready" or (not o.action.is_empty() and o.age>=o.action.start+o.action.active):
			answer = "mp" if close else "cast" if ranged else "rush"
		elif close and f.pose=="ready" and age<10 and move in ["mp","hp","hk","lp"]:
			answer = "rise"
		elif dist>410:
			answer = "cast" if ranged else "rush"
		else:
			answer = "guard"
	if f.pose=="guard" or answer=="guard":
		cmd.x = -dir
		cmd.down = o.low and not (o.action.get("rule","")=="mix" and o.spent>=0)
		return true
	if answer=="leap":
		cmd.jump = true
		cmd.x = dir if dist>180 else 0
	elif answer=="dash":
		cmd.dash = dir
	else:
		cmd.button = answer
		cmd.strength = 0 if answer=="lp" else 1
	planned = false
	f.cpu_time = 3
	return true
