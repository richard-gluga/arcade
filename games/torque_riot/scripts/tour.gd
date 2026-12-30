extends RefCounted
## Stable course IDs in planet order. Four qualifiers and a championship race.
const SIZE := 5
const PLACES := [10,8,6,4,3,2]
const WORLDS := [
	{"name":"Ferrum","biome":"Refinery canyons","boss":"Axle","perk":"Heavy armor",
	"hazard":"Rockfalls","effect":"Lose speed","event":"Dust storm","rule":"Crosswinds push cars",
	"color":"ffa741","land":"cf7547","road":"454959","curb":"e94422","rail":"ffae19"},
	{"name":"Boreal","biome":"Glacier fields","boss":"Rime","perk":"Ice grip",
	"hazard":"Black ice","effect":"Slide wide","event":"Deep freeze","rule":"Less grip in turns",
	"color":"66eeff","land":"a5d6ee","road":"406294","curb":"5061f4","rail":"89efff"},
	{"name":"Vesper","biome":"Canopy ruins","boss":"Briar","perk":"Rapid mines",
	"hazard":"Thorn pods","effect":"Drain nitro","event":"Superbloom","rule":"Triple nitro recharge",
	"color":"adf64e","land":"337358","road":"354d4b","curb":"e8b542","rail":"a9ec48"},
	{"name":"Cinder","biome":"Volcanic rift","boss":"Kiln","perk":"Fireproof hull",
	"hazard":"Lava vents","effect":"Burn armor","event":"Overheat","rule":"Double reload speed",
	"color":"ff6639","land":"782638","road":"332940","curb":"ff4926","rail":"ff941c"},
	{"name":"Zenith","biome":"Orbital city","boss":"Nova","perk":"Long boosts",
	"hazard":"EMP grids","effect":"Jam weapons","event":"Low gravity","rule":"Long jumps, faster boosts",
	"color":"f793ff","land":"0b1038","road":"333472","curb":"a657ea","rail":"ff67e0"}
]
const NAMES := [
	"Copperhead Works","Dust Basin","Silo Switchback","Rust Valley","Iron Crown",
	"Frost Harbor","Blue Divide","Drift Shelf","Polar Cut","Icebreaker",
	"Moss Circuit","Fern Run","Orchid Pass","Root Maze","Thorn Citadel",
	"Ash Bridge","Magma Bend","Obsidian Spur","Crater Coil","Furnace Gate",
	"Relay Station","Neon Ribbon","Skyline Rush","Gravity Well","Starfall"
]
var scores: Array[int] = []
var times: Array[float] = []
var last := 0

func _init():
	scores.resize(NAMES.size())
	times.resize(NAMES.size())

static func planet(id: int) -> int:
	return id / SIZE

static func boss(id: int) -> bool:
	return id%SIZE==SIZE-1

static func target(world: int) -> int:
	return 20+2*world

func points(world: int) -> int:
	var total := 0
	for i in SIZE-1: total += scores[world*SIZE+i]
	return total

func cleared(world: int) -> bool:
	return scores[(world+1)*SIZE-1]==PLACES[0]

func unlocked(id: int) -> bool:
	if id<0 or id>=NAMES.size(): return false
	var world := planet(id)
	if world>0 and not cleared(world-1): return false
	if id%SIZE>0 and scores[id-1]==0: return false
	return not boss(id) or points(world)>=target(world)

func recommended(world: int) -> int:
	var weakest := world*SIZE
	for i in SIZE-1:
		var id := world*SIZE+i
		if scores[id]==0: return id
		if scores[id]<scores[weakest]: weakest = id
	return world*SIZE+4 if points(world)>=target(world) else weakest

func next_course() -> int:
	for world in WORLDS.size():
		if not cleared(world): return recommended(world)
	return last

func record(id: int, place: int, seconds: float) -> int:
	if not unlocked(id) or place<1 or place>PLACES.size() or seconds<=0 or not is_finite(seconds): return 0
	var before := scores[id]
	scores[id] = maxi(before,PLACES[place-1])
	if times[id]==0 or times[id]>seconds: times[id] = seconds
	last = id
	return scores[id]-before

func snapshot() -> Dictionary:
	return {"scores":scores.duplicate(),"times":times.duplicate(),"last":last}

func restore(data: Dictionary, legacy_time: float):
	scores.fill(0)
	times.fill(0.0)
	times[0] = legacy_time
	last = 0
	if not data.get("scores") is Array or not data.get("times") is Array: return
	for id in mini(NAMES.size(),mini(data.scores.size(),data.times.size())):
		if not unlocked(id): break
		var score = data.scores[id]
		var seconds = data.times[id]
		if typeof(score) not in [TYPE_INT,TYPE_FLOAT] or typeof(seconds) not in [TYPE_INT,TYPE_FLOAT]: break
		if not is_finite(seconds) or seconds<=0 or not is_finite(score): break
		if score!=0 and not PLACES.has(int(score)) or score!=floor(score): break
		scores[id] = int(score)
		times[id] = seconds
	var recent = data.get("last")
	if typeof(recent) in [TYPE_INT,TYPE_FLOAT] and is_finite(recent) and unlocked(int(recent)):
		last = int(recent)
