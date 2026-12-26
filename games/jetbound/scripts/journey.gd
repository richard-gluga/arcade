extends RefCounted

# Stable, one-based act IDs are also the keys in the record book.
const ACTS := [
	["KITE COVE", "SUN STRAIT", "Sunward Isles", "coast", "GALE RAY"],
	["FRUIT RUN", "MILL RACE", "Windbreak Orchard", "orchard", "MARMALADE"],
	["PEARL BAY", "BELL DEEP", "Lantern Reef", "reef", "BATHYS"],
	["ASH SPUR", "KILN PASS", "Cinder Line", "cinder", "IRON RAM"],
	["FAN ALLEY", "SKY FAIR", "Paper Moon", "paper", "THE SILK DRAGON"],
	["DEW DROP", "BELL ROOT", "Rainbell Wood", "wood", "HUSHWING"],
	["SAIL FLATS", "SAND DIAL", "Hourglass Sea", "sand", "KEELBREAKER"],
	["BLUE ICE", "STAR LENS", "Prism Reach", "prism", "PARALLAX"],
	["MAST WALK", "EYE WALL", "Tempest Fleet", "storm", "THUNDERHEAD"],
	["HALO RISE", "FIRST LIGHT", "The Dawn Engine", "dawn", "THE LAST KEEPER"],
]
static var COUNT: int = ACTS.size() * 2


static func level(act: int) -> int:
	if act > 30:
		return 11 if act <= 35 else 12
	if act > 20:
		return act - 20
	return (act + 1) >> 1


static func info(act: int) -> Array:
	if act > 30:
		return HIDDEN[level(act) - 11]
	return ACTS[level(act) - 1]


static func title(act: int) -> String:
	if act > 20:
		return NEW[act - 21]
	return info(act)[(act - 1) % 2]


static func next_act(act: int) -> int:
	return 1 + act % COUNT


static func revision(act: int) -> int:
	return 2 if act >= 21 and act <= 30 else 1


static func script_path(act: int) -> String:
	if act > 20:
		return "res://scripts/deluxe/routes.gd"
	return "res://scripts/levels/%s.gd" % info(act)[3]


static func sky(act: int) -> Texture2D:
	return load("res://art/worlds/%s.png" % info(act)[3])


# Never renumber an installed course. The story order is separate from storage.
const TOTAL = 40
const NEW = [
	"BREAKWATER",
	"MILL HEART",
	"DEEP CITY",
	"RUNAWAY",
	"LANTERN SKY",
	"HOLLOW RAIN",
	"BURIED SUN",
	"WHITEOUT",
	"CROSSWIND",
	"ZENITH",
	"SKY DOCK",
	"MOON MINE",
	"NIGHT FREIGHT",
	"COMET FALL",
	"STAR FORGE",
	"SEA GLASS",
	"CORAL KEY",
	"TIDE VAULT",
	"GHOST FLEET",
	"LIGHT HOUSE"
]
const HIDDEN = [["", "", "Comet Foundry", "comet", "ORRERY"], ["", "", "Moonwash Bay", "lagoon", "MOON JELLY"]]
const MINI = ["RIPTIDE", "PEELER", "SIPHON", "CLINKER", "KITE FOX", "MOREL", "SCARAB", "RIME", "GUST", "DIAL"]
const SIGN = [
	"Outrun the breaker",
	"Cross the turning mill",
	"Escape the rising tide",
	"Board the runaway train",
	"Leap between lanterns",
	"Climb the great tree",
	"Ride the waking city",
	"Stay ahead of the snow",
	"Cross the fleet",
	"Bend gravity"
]
const ORDER = [
	1, 21, 2, 3, 22, 4, 5, 23, 6, 7, 24, 8, 9, 25, 10, 11, 26, 12, 13, 27, 14, 15, 28, 16, 17, 29, 18, 19, 30, 20
]


static func number(act: int) -> int:
	return ORDER.find(act) + 1 if act <= 30 else act


static func boss(act: int) -> String:
	if act > 20 and act <= 30:
		return MINI[act - 21]
	return info(act)[4]


static func ordinal(act: int) -> int:
	return (number(act) - 1) % 3 + 1 if act <= 30 else (act - 31) % 5 + 1


static func at(w: int, slot: int) -> int:
	return ORDER[(w - 1) * 3 + slot] if w <= 10 else 31 + (w - 11) * 5 + slot


static func combat(act: int) -> bool:
	return act % 2 == 0 if act <= 20 else act <= 30 or act in [35, 40]
