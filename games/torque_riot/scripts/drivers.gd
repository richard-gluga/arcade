extends RefCounted
## Keep the displayed figures and the simulation in the same units.
## The save file stores the permanent id, independently of grid order.
const JETT := {
	"id":"jett", "name":"JETT", "role":"Speedster", "paint":0,
	"speed":99, "accel":11, "armor":2,
	"bio":"Jett set a salt-flat record in a borrowed truck.\nShe still owes the owner a set of tires.",
	"skill":"Afterburn", "effect":"Your nitro lasts 50% longer."
}
const BRICK := {
	"id":"brick", "name":"BRICK", "role":"Heavyweight", "paint":1,
	"speed":86, "accel":12, "armor":5,
	"bio":"Brick spent twenty years towing wrecks out of\nCopperhead. He knows which rails give way.",
	"skill":"Roll cage", "effect":"Hits and rail scrapes cost half as much speed."
}
const KITE := {
	"id":"kite", "name":"KITE", "role":"Drifter", "paint":2,
	"speed":90, "accel":16, "armor":3,
	"bio":"Kite ran the night shift on the canyon mail route.\nShe can take a hairpin without spilling her tea.",
	"skill":"Sidewinder", "effect":"Drifting charges nitro twice as fast."
}
const FUSE := {
	"id":"fuse", "name":"FUSE", "role":"Gunner", "paint":3,
	"speed":92, "accel":13, "armor":3,
	"bio":"A blast crew built Fuse from a busted radio.\nThe little bot still counts down before every job.",
	"skill":"Chain reaction", "effect":"Any rocket or mine hit reloads your rocket."
}
const ALL := [JETT,BRICK,KITE,FUSE]

static func find_driver(id: String) -> Dictionary:
	for d in ALL:
		if d.id==id: return d
	return {}
