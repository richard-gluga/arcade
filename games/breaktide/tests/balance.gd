extends SceneTree
## Round robin with equal numbers on each side and at each CPU level.
## Each sample tests both sides of every distinct pair at three levels.
const Duel = preload("res://scripts/duel.gd")
const R = preload("res://scripts/roster.gd")
var first = 0
var samples = 1
var single = false
var csv = false
var totals = []
var matches = 0

func _initialize():
	for arg in OS.get_cmdline_user_args():
		if arg.begins_with("--first="):
			first = int(arg.get_slice("=",1))
		if arg.begins_with("--samples="):
			samples = int(arg.get_slice("=",1))
		single = single or arg=="--single"
		csv = csv or arg=="--csv"
	if first<0 or samples<1:
		quit(1)
		return
	for i in R.COUNT:
		totals.append([0.0,0.0,0.0])
	for sample in range(first,first+samples):
		for level in 3:
			for a in R.COUNT:
				for b in R.COUNT:
					if a!=b and not play(sample,level,a,b):
						quit(1)
						return
	print(matches," ", "rounds" if single else "matches", " | Overall  Rookie  Contender  Ace")
	var games = float(2*(R.COUNT-1)*samples)
	for i in R.COUNT:
		var row = totals[i]
		print("%-8s  %5.1f   %5.1f   %5.1f   %5.1f"%[R.DATA[i].name,
			(row[0]+row[1]+row[2])*100/(games*3),row[0]*100/games,row[1]*100/games,row[2]*100/games])
	quit()

func play(sample,level,a,b):
	var score = [0,0]
	var meter = [0,0]
	var rounds = 0
	var elapsed = 0
	var margin = 0
	var timeouts = 0
	var draws = 0
	# A pair gets the same random stream again with players exchanged.
	var pair = mini(a,b)*R.COUNT+maxi(a,b)
	var base = 17023+((sample*3+level)*R.COUNT*R.COUNT+pair)*1009
	while rounds<10:
		rounds += 1
		var d = Duel.new(a,b)
		d.difficulty = level
		d.rng.seed = base+17*rounds
		for side in 2:
			d.fighters[side].meter = meter[side]
		for frame in 9000:
			var right = d.cpu(1)
			d.step([d.cpu(0),right])
			if d.winner!=-1:
				elapsed += frame+1
				break
		if d.winner==-1:
			push_error("Stalled bout at seed "+str(d.rng.seed))
			return false
		margin += d.fighters[0].hp-d.fighters[1].hp
		timeouts += int(d.left<=0)
		if d.winner==2:
			draws += 1
		else:
			score[d.winner] += 1
		if single or score.has(2):
			break
		for side in 2:
			meter[side] = d.fighters[side].meter
	if not single and not score.has(2):
		push_error("Too many tied rounds")
		return false
	var points = 0.5 if score[0]==score[1] else float(score[0]>score[1])
	totals[a][level] += points
	totals[b][level] += 1.0-points
	matches += 1
	if csv:
		print("bout,%d,%d,%d,%d,%d,%d,%d,%d,%d,%d"%[sample,level,a,b,score[0],score[1],draws,timeouts,elapsed,margin])
	return true
