extends RefCounted

# A recovered signal is the key to the corresponding orbit, in the same
# region and slot. Keep these in save order, even for unrevealed worlds.
const WORLDS = [
	"Ashwake","Votive","Velum","Red Choir","Flarewell","Tallow","Kora","Last Kiln",
	"Isolde","Snowblind","Rill","Opaline","Near Zero","Fracture","Pale Bell","Stillwater",
	"Sea Lace","Bloom","Vernal","Tidelock","Edenfall","Mangrove","Oxbow","Tern",
	"Rustheart","Dross","Rivet","Anvil","Citadel","Breach","Graven","Iron Rain",
	"Nyx","Eidolon","Blind Eye","Null","Shade","Occult","Hollow","Afterglow",
	"Solis","Halcyon","Dovecote","Lucent","Pilgrim","Reliquary","Dawnfall","Homeward"]
const NAMES = [
	"Ember Crown","Forge Nail","Glass Flint","War Canticle","Solar Thorn","Wax Star","Fire Atlas","Kiln Heart",
	"Winter Rose","Mirror Shard","Frozen Wake","Opal Tear","Zero Stone","Split Halo","Bell of Air","Still Lens",
	"Pearl Spine","Orchid Key","Seed Vault","Tidal Shell","Root Engine","Amber Hive","River Coil","Feather Ark",
	"Iron Compass","Slag Spear","Rivet Gun","Tuning Fork","Watchtower","Breach Pin","Stone Quill","Rain Catcher",
	"Night Dial","Second Hand","Dark Iris","Lost Second","Shade Clock","Hourglass","Empty Watch","Violet Pendulum",
	"Sun Sail","Wind Stone","White Wing","Photon Loom","Old Oar","Glass Rudder","Light Anchor","Last Ticket"]
const BIOMES = ["Sunken cities","Frost veins","Spore forests","Iron dunes","Night storms","Sun wells"]
const PHENOMENA = [
	"Solar wind   /   Boost vents gun heat",
	"Aurora   /   Braking restores shields",
	"Rich seams   /   +1 ore per extraction",
	"Wreck tide   /   +3 alloy per blockade",
	"Time slip   /   2× power recharge on boost",
	"Sun wells   /   2× boost recovery"]
const TINTS = ["ff6063","5cdfff","72ffd1","ffc551","dc87ff","fff1a2"]
const GRADES = ["Missing","Awake","Rare","Mythic"]
const GIFTS = ["+%d%% gun damage","+%d max shield","+%d max hull","+%d%% gun range","−%d%% power cooldown","−%d%% boost cost"]
const STEP = [2,3,4,2,2,2]
const MEMORY = [
	"The fires below are landing lights. Someone is expecting us.",
	"A single nail pins a kitchen door to the launch tower.",
	"The flint strikes blue. A child’s hand shadows the flame.",
	"Eight voices sing a countdown. One keeps singing past zero.",
	"Solar flares bend around a little house on the ridge.",
	"Every window has a candle. Every wick is still warm.",
	"The map shows a footpath between two stars.",
	"Inside the kiln, a brass key bears the name Isolde.",
	"A city hangs upside down under a kilometre of glass.",
	"The mirror shows our ship with a light on in the hold.",
	"A pair of bootprints crosses the frozen wake of a tug.",
	"One tear of thawed ice tastes of salt and woodsmoke.",
	"Even at absolute zero the stone beats like a heart.",
	"The two halves fit. Together they show a garden gate.",
	"The bell rings in vacuum. I feel it through my teeth.",
	"Through the lens, the whole sea is a single green seed.",
	"The pearls click against one another in groups of three.",
	"The orchid fits the lock. A warm wind fills the cabin.",
	"Each seed holds the voice of the person who planted it.",
	"Inside the shell, Captain Vale asks us to mind the step.",
	"The roots have grown around a tiny pair of red boots.",
	"The bees are building a scale model of the fleet.",
	"A silver river reverses course when we say her name.",
	"A bird made of folded steel flies toward the Rust March.",
	"The needle points to an empty chair in the signal room.",
	"The spear is hollow. Inside, a roll of passenger names.",
	"A rivet gun taps out a distress call in an empty yard.",
	"Strike the fork and every hull in orbit hums in reply.",
	"The miners built a telescope that looks through a star.",
	"The pin seals a breach the size of a child’s hand.",
	"On a wall of names, one word is carved twice. Return.",
	"Metal rain spells out a date sixty-one years ago.",
	"The clock reads tomorrow. Its alarm is set for our arrival.",
	"Between two ticks, I hear a kettle begin to whistle.",
	"The iris closes on a room lit by a single blue flame.",
	"A missing second plays back. A girl ties her red boots.",
	"The shadow on the dial points straight at Tethra.",
	"Grains of sand climb out and form a familiar footpath.",
	"The watch has no hands. A door swings open at midnight.",
	"Each swing brings the light on the far shore closer.",
	"A sail made of sunlight catches a breeze from home.",
	"The stone whistles the last note of the launch song.",
	"A white bird lands on our prow. Its wings fold like steel.",
	"A beam stitches the missing names back into the manifest.",
	"A small oar has forty-eight stars cut into the handle.",
	"The rudder turns on its own. Three knocks shake the hull.",
	"The anchor catches on a gate. A girl waves us through.",
	"A door opens in the sun. On the other side, a porch light."]
const COST = 4
const FIRST = 49
const HUNT_LIMIT = 6
const BLUEPRINTS = ["Flare lance","Frost siphon","Living alloy","Siege lens","Rewind","Sunburn"]

static func effect(region: int, amount: int) -> String:
	return GIFTS[region]%(amount*STEP[region])
