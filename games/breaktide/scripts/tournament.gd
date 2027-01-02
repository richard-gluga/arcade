extends RefCounted
## A checkpoint is the NEXT match, never a half-finished round. Keep the
## entire draw so retries, relaunches and other modes cannot reroll a rival.
const R = preload("roster.gd")
const Stages = preload("stages.gd")
const ARENAS = [Stages.QUAY,Stages.NEON,Stages.FROST,Stages.FLEET,Stages.FORGE,Stages.KEEP]
const FINAL = 5
const BOSS_METER = 50
const Rivals = preload("rivals.gd")
var venues = ARENAS.duplicate()
var player = 0
var level = 1
var opponents = []
var index = 0

func draw(fighter,setting):
	player = fighter
	level = setting
	index = 0
	var pool = range(R.REGENT)
	pool.erase(player)
	var rival = Rivals.STORY[player][0]
	pool.erase(rival)
	pool.shuffle()
	pool.insert(2,rival)
	var stops = range(Stages.MAPS.size())
	stops.erase(Stages.KEEP)
	stops.erase(Stages.QUAY)
	stops.shuffle()
	venues = [Stages.QUAY]+stops.slice(0,4)+[Stages.KEEP]
	opponents = pool.slice(0,FINAL)
	opponents.append(R.REGENT)

func active():
	return opponents.size()==ARENAS.size() and index<=FINAL

func cpu_level():
	if level==2:
		return 2
	if index==FINAL:
		return level+1
	if index==0:
		return 0
	return level

func checkpoint():
	if not active():
		return {}
	return {"venues":venues.duplicate(),"player":player,"level":level,"opponents":opponents.duplicate(),"index":index}

func restore(data,unlocked,trophies=[]):
	opponents.clear()
	venues = ARENAS.duplicate()
	if data is Dictionary and data.get("venues") is Array and data.venues.size()==ARENAS.size():
		var path = []
		for place in data.venues:
			if typeof(place) not in [TYPE_INT,TYPE_FLOAT] or place!=int(place) or place<0 or place>=Stages.MAPS.size() or int(place) in path:
				return
			path.append(int(place))
		if path.back()!=Stages.KEEP: return
		venues = path
	if not data is Dictionary or not data.get("opponents") is Array or data.opponents.size()!=ARENAS.size():
		return
	for field in ["player","level","index"]:
		if typeof(data.get(field)) not in [TYPE_FLOAT,TYPE_INT] or data[field]!=int(data[field]):
			return
	if data.player<0 or data.player>=R.COUNT or (data.player==R.REGENT and not unlocked):
		return
	if data.player>=R.ZEPH and int(data.player) not in trophies:
		return
	if data.level<0 or data.level>2 or data.index<0 or data.index>FINAL:
		return
	var route = []
	for rival in data.opponents:
		if typeof(rival) not in [TYPE_FLOAT,TYPE_INT] or rival!=int(rival):
			return
		if rival<0 or rival>R.REGENT or int(rival) in route:
			return
		if route.size()<FINAL and rival==data.player:
			return
		route.append(int(rival))
	if route.back()!=R.REGENT:
		return
	player = int(data.player)
	level = int(data.level)
	index = int(data.index)
	opponents = route
