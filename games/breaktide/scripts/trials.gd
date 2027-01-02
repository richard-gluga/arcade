extends RefCounted
## The best ladder position opens challenges. A trophy requires a win and
## its objective in the same side battle. These rewards outlive any draw.
const R = preload("roster.gd")
const Stages = preload("stages.gd")
const LIST = [
	{"id":R.ZEPH, "stage":Stages.FLEET, "title":"HIGH FLYER", "goal":"Land a rising special and win."},
	{"id":R.CORAL, "stage":Stages.ABYSS, "title":"TRIPLE THREAT", "goal":"Land a 3-hit combo and win."},
	{"id":R.CRAG, "stage":Stages.SANDS, "title":"HEAVY LIFT", "goal":"Land a throw and win."},
	{"id":R.LUMA, "stage":Stages.BLOSSOM, "title":"MOON STRIKE", "goal":"Hit with a Surge and win."},
	{"id":R.BRIAR, "stage":Stages.GROVE, "title":"EVERGREEN", "goal":"Win with at least 40% health."},
	{"id":R.HEX, "stage":Stages.CARNIVAL, "title":"SPEED RUN", "goal":"Win within 20 seconds."}
]
const LIMIT = 20*60
var best = 0
var won = []
var slot = 0
var fighting = false
var result = ""

func restore(data,titles):
	won = []
	best = LIST.size()-1 if titles>0 else 0
	if not data is Dictionary:
		return
	var saved = data.get("best",0)
	if typeof(saved) in [TYPE_INT,TYPE_FLOAT] and saved==int(saved) and saved>=0 and saved<LIST.size():
		best = maxi(best,int(saved))
	if data.get("trophies") is Array:
		for i in best+1:
			if R.DATA[LIST[i].id].name in data.trophies:
				won.append(LIST[i].id)

func checkpoint():
	var names = []
	for fighter in won:
		names.append(R.DATA[fighter].name)
	return {"best":best,"trophies":names}

func open():
	result = ""
	# Default to the most recently opened trophy still up for grabs.
	slot = best
	for i in range(best,-1,-1):
		if LIST[i].id not in won:
			slot = i
			break

func change(direction):
	slot = posmod(slot+direction,LIST.size())
	result = ""

func rival():
	return LIST[slot].id

func unlocked(id,titles):
	return id<R.REGENT or (id==R.REGENT and titles>0) or id in won

func met(duel):
	var f = duel.fighters[0]
	match rival():
		R.ZEPH: return f.landed_rise
		R.CORAL: return f.longest>=3
		R.CRAG: return f.landed_grab
		R.LUMA: return f.landed_surge
		R.BRIAR: return f.hp>=400
		R.HEX: return duel.left>=99*60-LIMIT
	return false

func finish(duel):
	if duel.winner!=0:
		result = "DRAW" if duel.winner==2 else "DEFEAT"
	elif not met(duel):
		result = "GOAL MISSED"
	elif rival() in won:
		result = "TRIAL CLEARED"
	else:
		won.append(rival())
		result = "UNLOCKED"

func status(duel):
	var f = duel.fighters[0]
	match rival():
		R.ZEPH: return "RISE HIT" if met(duel) else "LAND A RISE"
		R.CORAL: return "COMBO  %d / 3"%mini(f.longest,3)
		R.CRAG: return "THROW HIT" if met(duel) else "LAND A THROW"
		R.LUMA: return "SURGE HIT" if met(duel) else "LAND SURGE"
		R.BRIAR: return "HP  %d%% / 40%%"%(f.hp/10)
		R.HEX: return "TIME  %ds"%maxi(0,ceili((duel.left-99*60+LIMIT)/60.0))
	return ""

func tip(input):
	match rival():
		R.ZEPH: return "Use forward, down, down-forward + punch." if input.classic else "Press "+input.label("rise")+" up close for a rising special."
		R.CORAL: return "Try light punch, medium punch, then a rise."
		R.CRAG: return "Get close and press %s + %s together."%[input.label("lp"),input.label("lk")]
		R.LUMA: return "Start with full meter. Press %s to spend it."%input.label("super")
		R.BRIAR: return "Hold back to block. Down-back guards against low hits."
		R.HEX: return "Watch the countdown between the Surge bars."
	return ""
