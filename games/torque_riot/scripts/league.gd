extends RefCounted
## Alternative events never overwrite tour standings. Replays are 10 Hz samples.
enum {TOUR, TIME, CLEAN, OUT, BOUNTY, SURVIVE, DERBY, VERSUS, PLUS, CUP, SECRET}
const NAMES := ["Planet Tour","Time Trial","Pure Racing","Knockout","Bounty Hunter","Last Engine","Wreck Bowl","Pass the Pad","New Game +","Crown Cup","The Foundry"]
const RULES := [
	"Earn points and beat each planet’s boss.",
	"Solo sprint against your best ghost.",
	"Win with weapons disabled.",
	"Last two drop out after laps one and two.",
	"Wreck the marked rival and reach the podium.",
	"Finish in the top three without wrecking.",
	"Wreck five cars in a 90 second bullring.",
	"Two players take turns against a ghost.",
	"Win 25 tougher races on reverse circuits.",
	"Beat all five bosses with one car.",
	"Win the hidden short circuit to claim gold."
]
const ENTRIES := [0,1,2,3,4,5,6,7,8,9,10]
const GRID := 6
var plus := 0
var cup := 0
var cup_car := ""
var medals := {}
var ghosts := {}
var records := {}
var chosen := 0
var duel := {}
var previous := []
var duel_time := 0.0

func lock_message(index: int,tour) -> String:
	if index in [PLUS,CUP] and not tour.cleared(4): return "Win the Zenith boss race"
	if index==SECRET and medals.size()<5: return "Earn five event medals"
	return ""

func course(index: int,selected: int) -> int:
	if index==VERSUS and duel_time>0: return int(duel.track)
	if index==PLUS: return plus%25
	if index==CUP: return 4+5*(cup%5)
	if index==SECRET: return 0
	return selected

func key(index: int,track: int) -> String:
	return "%d-%d"%[index,track]

func cup_locked() -> bool:
	return cup>0 and cup<5

func record(r) -> int:
	var track: int = r.road.id
	var tag := key(r.series,track)
	var extra := 0
	if r.series==VERSUS:
		if duel_time==0:
			duel_time = r.cars[0].finish
			duel = {"driver":r.driver.id,"car":r.vehicle.id,"parts":r.parts.duplicate(),"track":track}
			previous = r.trace.duplicate()
		else:
			duel_time = 0
			previous=[]
			duel={}
		return 0
	if r.series==TIME and r.trace.size()>1 and r.cars[0].finish<records.get(tag,INF):
		ghosts[str(track)] = r.trace.duplicate()
		records[tag] = r.cars[0].finish
	if r.victory():
		if not medals.has(tag):
			medals[tag] = true
			extra = 350
		if r.series==PLUS and plus==track:
			plus += 1
			extra += 500 if plus<25 else 3500
		if r.series==CUP and cup==r.road.world:
			cup_car = r.vehicle.id
			cup += 1
			extra += 1000 if cup<5 else 5000
	return extra

static func valid_trace(data) -> bool:
	if not data is Array or data.size()>6000: return false
	for sample in data:
		if not sample is Array or sample.size()!=3: return false
		for n in sample:
			if typeof(n) not in [TYPE_FLOAT,TYPE_INT] or not is_finite(n) or absf(n)>100000: return false
	return true

func snapshot() -> Dictionary:
	return {"plus":plus,"cup":cup,"car":cup_car,"medals":medals,"ghosts":ghosts,"records":records,
		"setup":duel,"duel":duel_time,"previous":previous}

func restore(state,shop):
	if not state is Dictionary: return
	if shop.valid_amount(state.get("plus"),25): plus=int(state.plus)
	if shop.valid_amount(state.get("cup"),5) and state.get("car") is String and shop.owns(state.car):
		cup=int(state.cup)
		cup_car=state.car
	if state.get("medals") is Dictionary: medals=state.medals
	if state.get("ghosts") is Dictionary and state.get("records") is Dictionary:
		for i in 25:
			var tag := key(TIME,i)
			var t = state.records.get(tag)
			if typeof(t) in [TYPE_FLOAT,TYPE_INT] and t>0 and t<600 and valid_trace(state.ghosts.get(str(i))):
				ghosts[str(i)]=state.ghosts[str(i)]
				records[tag]=t
	if valid_trace(state.get("previous")) and typeof(state.get("duel")) in [TYPE_FLOAT,TYPE_INT]:
		var config = state.get("setup")
		if not config is Dictionary or not config.get("car") is String or not shop.owns(config.car): return
		if not config.get("driver") is String or preload("res://scripts/drivers.gd").find_driver(config.driver).is_empty(): return
		if not shop.valid_amount(config.get("track"),24) or not shop.valid_build(config.get("parts")): return
		duel=config
		previous=state.previous
		duel_time=clampf(state.duel,0,600)
