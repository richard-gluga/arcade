extends RefCounted
## One local wallet. Replacing a build keeps the parts on a suspended car frozen.
const Vehicles = preload("res://scripts/vehicles.gd")
const PARTS := [
	{"id":"engine","name":"ENGINE","stat":"speed","label":"TOP SPEED","prices":[900,2100]},
	{"id":"tires","name":"LAUNCH TIRES","stat":"accel","label":"ACCELERATION","prices":[550,1350]},
	{"id":"armor","name":"ARMOR","stat":"armor","label":"ARMOR CAPACITY","prices":[600,1500]},
	{"id":"rockets","name":"WARHEADS","stat":"damage","label":"ROCKET DAMAGE","prices":[1000,2400]},
	{"id":"nitro","name":"NITRO","stat":"nitro","label":"NITRO DURATION","prices":[750,1650]}
]
const MAX_LEVEL := 2
var cash := 0
var fleet := {}
var purchased: Array[String] = []

func owns(id: String) -> bool:
	return id in purchased or Vehicles.find_vehicle(id) in Vehicles.STARTERS

func unlocked(index: int, tour) -> bool:
	if index<0 or index>=Vehicles.ALL.size(): return false
	if Vehicles.page(index)==0: return true
	var id := Vehicles.requirement(index)
	return tour.cleared(tour.planet(id)) if tour.boss(id) else tour.scores[id]>0

func buy_car(index: int, tour) -> bool:
	if not unlocked(index,tour): return false
	var model: Dictionary = Vehicles.ALL[index]
	if owns(model.id) or cash<model.price: return false
	cash -= model.price
	purchased.append(model.id)
	return true

static func valid_amount(value, maximum: int) -> bool:
	return typeof(value) in [TYPE_INT,TYPE_FLOAT] and value>=0 and value<=maximum and value==floor(value)

static func valid_build(build) -> bool:
	if not build is Dictionary: return false
	for part in PARTS:
		if not valid_amount(build.get(part.id,0),MAX_LEVEL): return false
	return true

static func clean(build: Dictionary) -> Dictionary:
	var parts := {}
	for part in PARTS:
		var level := int(build.get(part.id,0))
		if level>0: parts[part.id] = level
	return parts

func restore(state: Dictionary, tour = null):
	purchased.clear()
	if tour and state.get("purchased") is Array:
		for index in range(Vehicles.STARTERS.size(),Vehicles.ALL.size()):
			var id: String = Vehicles.ALL[index].id
			if id in state.purchased and unlocked(index,tour): purchased.append(id)
	cash = int(state.cash) if valid_amount(state.get("cash"),999999999) else 0
	fleet.clear()
	if state.get("fleet") is Dictionary:
		for vehicle in Vehicles.ALL:
			var build = state.fleet.get(vehicle.id)
			if owns(vehicle.id) and valid_build(build): fleet[vehicle.id] = clean(build)

func fitted(id: String) -> Dictionary:
	return fleet.get(id,{})

func count(id: String) -> int:
	var total := 0
	for level in fitted(id).values(): total += level
	return total

func cost(id: String, part: Dictionary) -> int:
	var level: int = fitted(id).get(part.id,0)
	return 0 if level==MAX_LEVEL else part.prices[level]

func preview(id: String, part: Dictionary) -> Dictionary:
	var build := fitted(id).duplicate()
	if cost(id,part)>0: build[part.id] = build.get(part.id,0)+1
	return build

func buy(id: String, part: Dictionary) -> bool:
	if not owns(id): return false
	var price := cost(id,part)
	if price<=0 or cash<price: return false
	fleet[id] = preview(id,part)
	cash -= price
	return true
