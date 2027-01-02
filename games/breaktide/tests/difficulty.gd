extends SceneTree
## Mirrored matchups with independently selected levels. Each side sees
## only the duel state, just as in a single player match.
const D = preload("res://scripts/duel.gd")
const R = preload("res://scripts/roster.gd")

func _initialize():
	var bad = false
	for levels in [[0,1],[1,2],[0,2]]:
		var points = 0.0
		var games = 0
		for a in R.COUNT:
			for b in R.COUNT:
				for side in 2:
					var d = D.new(a,b) if side==0 else D.new(b,a)
					d.rng.seed = 1711+1249*(a*R.COUNT+b)
					for tick in 9000:
						d.difficulty = levels[side]
						var left = d.cpu(0)
						d.difficulty = levels[1-side]
						var right = d.cpu(1)
						d.step([left,right])
						if d.winner>=0: break
					if d.winner==-1:
						push_error("Timed out")
						quit(1)
						return
					games += 1
					points += 0.5 if d.winner==2 else int(d.winner==1-side)
		print("%d vs %d   stronger level %.1f / %d    %.1f%%"%[levels[0],levels[1],points,games,points*100/games])
		bad = bad or points<=games*0.5
	quit(1 if bad else 0)
