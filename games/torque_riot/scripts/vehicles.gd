extends RefCounted
## Chassis figures modify the driver's base stats. Permanent IDs are used in saves.
const RUCKUS := {
	"id":"ruckus", "name":"RUCKUS", "class_name":"Trophy truck",
	"speed":0, "accel":0, "armor":0,
	"skill":"Kickstart", "effect":"Get a 1.25 s boost every time you land\nfrom a ramp jump."
}
const RAZOR := {
	"id":"razor", "name":"RAZOR", "class_name":"Sprint coupe",
	"speed":8, "accel":-2, "armor":-1,
	"skill":"Pad surge", "effect":"Boosts from cyan speed pads last\n60% longer."
}
const BASTION := {
	"id":"bastion", "name":"BASTION", "class_name":"Armored 6×6",
	"speed":-6, "accel":1, "armor":2,
	"skill":"Mine plow", "effect":"Drive through enemy mines to clear\nthem without taking damage."
}
const STARTERS := [RUCKUS,RAZOR,BASTION]
const RIVET := {
	"id":"rivet","name":"RIVET","class_name":"Dune buggy","price":1100,
	"speed":5,"accel":1,"armor":1,"weapon":"Volley","attack":"Fire two parallel bolts.",
	"skill":"Wall kick","effect":"Boost off a rail once every 4 s."
}
const ANVIL := {
	"id":"anvil","name":"ANVIL","class_name":"Ore hauler","price":1650,
	"speed":7,"accel":1,"armor":2,"weapon":"Mortar","attack":"Shells blast nearby rivals on impact.",
	"skill":"Battering ram","effect":"Ram a rival on boost to deal a hit."
}
const SKATE := {
	"id":"skate","name":"SKATE","class_name":"Ice sled","price":1950,
	"speed":9,"accel":2,"armor":2,"weapon":"Frost","attack":"A shard puts the target into a slide.",
	"skill":"Ice edge","effect":"Keep full grip on ice and in deep freeze."
}
const POLAR := {
	"id":"polar","name":"POLAR","class_name":"Snow crawler","price":2300,
	"speed":11,"accel":2,"armor":3,"weapon":"Lance","attack":"A fast rail slug pierces every car in line.",
	"skill":"Ice shield","effect":"Block the first weapon hit of each lap."
}
const MANTIS := {
	"id":"mantis","name":"MANTIS","class_name":"Open wheel","price":2600,
	"speed":13,"accel":3,"armor":3,"weapon":"Siphon","attack":"Steal the target’s remaining nitro.",
	"skill":"Regrowth","effect":"Repair one armor point on each pad."
}
const HORNET := {
	"id":"hornet","name":"HORNET","class_name":"Fan racer","price":3000,
	"speed":15,"accel":3,"armor":4,"weapon":"Swarm","attack":"Launch three seeking darts in a fan.",
	"skill":"Updraft","effect":"Float over all five road hazards."
}
const FORGE := {
	"id":"forge","name":"FORGE","class_name":"Hot rod","price":3300,
	"speed":17,"accel":4,"armor":4,"damage":2,"weapon":"Flare","attack":"Scorch cars in a cone up to 21 m ahead.",
	"skill":"Flashpoint","effect":"Taking damage refills your nitro."
}
const CALDERA := {
	"id":"caldera","name":"CALDERA","class_name":"Monster truck","price":3700,
	"speed":19,"accel":4,"armor":5,"damage":2,"weapon":"Quake","attack":"Blast cars and mines within 13 m.",
	"skill":"Reignite","effect":"Boost instead of spinning out on a wreck."
}
const VECTOR := {
	"id":"vector","name":"VECTOR","class_name":"Delta glider","price":4100,
	"speed":21,"accel":5,"armor":5,"damage":2,"weapon":"EMP","attack":"Cancel boost and jam weapons for 4 s.",
	"skill":"Slipstream","effect":"Triple nitro recharge behind a rival."
}
const ECLIPSE := {
	"id":"eclipse","name":"ECLIPSE","class_name":"Orbital racer","price":4750,
	"speed":23,"accel":5,"armor":6,"damage":2,"weapon":"Arc","attack":"Chain lightning to rivals within 16 m.",
	"skill":"Phase","effect":"Pass through enemy fire while boosting."
}
# Two consecutive cars per planet. The first follows the opener, the second the boss.
const ALL := STARTERS + [RIVET,ANVIL,SKATE,POLAR,MANTIS,HORNET,FORGE,CALDERA,VECTOR,ECLIPSE]

static func page(index: int) -> int:
	return 0 if index<STARTERS.size() else 1+(index-STARTERS.size())/2

static func first(group: int) -> int:
	return 0 if group==0 else STARTERS.size()+2*(group-1)

static func slot(index: int) -> int:
	return index-first(page(index))

static func requirement(index: int) -> int:
	return (page(index)-1)*5+slot(index)*4


static func find_vehicle(id: String) -> Dictionary:
	for v in ALL:
		if v.id==id: return v
	return {}

static func combined(driver: Dictionary, vehicle: Dictionary, parts := {}) -> Dictionary:
	return {"speed":driver.speed+vehicle.speed+4*parts.get("engine",0),
		"accel":driver.accel+vehicle.accel+2*parts.get("tires",0),
		"armor":driver.armor+vehicle.armor+parts.get("armor",0),
		"damage":vehicle.get("damage",1)+parts.get("rockets",0),
		"nitro":(1.28+.4*parts.get("nitro",0))*(1.5 if driver.id=="jett" else 1.0)}
