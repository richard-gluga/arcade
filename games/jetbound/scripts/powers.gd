extends RefCounted

# The order also indexes the six cells in art/skills.svg and saved timers.
enum { GUARD, DASH, MAGNET, ARC, TIDE, GLIDE, WING, PHASE, BUBBLE, COMET }
const LABEL := [
	"SUN GUARD", "AIR DASH", "MAGNET", "STORM ARC", "TIDE RIDE", "SKY SAIL", "UPDRAFT", "PHASE", "BUBBLE", "COMET"
]
const HINT := [
	"Ignore enemy hits",
	"Tap Jump in midair",
	"Draw in sunstones",
	"Zap nearby drones",
	"Skate over water",
	"Hold Up to glide",
	"Jump twice to rise",
	"Pass through gates",
	"Absorb one hit",
	"Roll to smash drones"
]
const DURATION := [6.0, 10.0, 8.0, 5.0, 6.0, 9.0, 10.0, 8.0, 15.0, 8.0]
const TINT := [
	Color("ffcd30"),
	Color("47f6ff"),
	Color("ff6b9f"),
	Color("d6a3ff"),
	Color("52ccff"),
	Color("9aff85"),
	Color("e2fcff"),
	Color("e4a1ff"),
	Color("77eaff"),
	Color("ff8755")
]


class Box:
	var kind: int
	var base: Vector2

	func _init(skill: int, floor_point: Vector2):
		kind = skill
		base = floor_point

	func center(t: float) -> Vector2:
		return base - Vector2(0, 80 + 6 * sin(t * 3.7 + base.x))
