extends RefCounted

const NAMES=["Sun forge","Crystal helix","Sailback","Generation ark","Dark lens","Solar garden"]
const HULLS=["Shrike","Wayfarer","Osprey","Bastion","Wraith","Hive"]
const BONUS=["Side kick restores %d boost.","Auto turret stays up %d s longer.","Afterburner lasts %d s longer.",
	"Heavy torpedoes deal +%d damage.","Cloak adds %d× ambush damage.","Drones fire %d%% faster."]
const AMOUNT=[18,4,1,80,2,25]
const NOTES=[
	["Three suns fed one furnace. Only the smallest still burns.","A child's handprint pressed into the last warm casting.","The kiln is full of glass seeds, each etched with a coastline.",
	"Foundry robots still polish the bells for a missing cathedral.","A builder scratched a route to a second forge inside the rim.","One unbroken mould. A propeller for a ship that sailed on water.",
	"The furnaces went cold on the same day the evacuation began.","An order for eight million keys. No locks in the manifest."],
	["Each turn holds one winter from the world below.","Footprints run up the inside of the crystal and stop mid-stride.","A school choir sings through a hairline crack in the ice.",
	"One bubble contains the only known sample of the old atmosphere.","Meltwater runs towards the stars against the pull of the planet.","Two carved names recur once every forty turns.",
	"The shadow records an eclipse from before the moon broke.","A tiny icebreaker is trapped at the centre. Its running lights are on."],
	["It follows the plume and copies the engine pitch.","A thousand shed scales make up the silver band around the moon.","Its wing has healed around the frame of a survey drone.",
	"The hull answers its low call. For a moment, the radios fall silent.","A nursery of smaller sails surfaces in the shadow of the reef.","A burst of warm light reveals a map of the migration routes.",
	"It turns away from the bright side to show a sky of its own.","The tags are old. The youngest is a hundred and twelve."],
	["The orchard has grown through five decks of the ship.","Every bunk is made. The shuttle bays stand open.","A lighthouse flashes the names of the engineers in order of birth.",
	"One cabin has a door from a seaside town, complete with a knocker.","In the bridge aquarium, a generation of fish has learned to fly.","A theatre marquee promises the premiere of a film lost at departure.",
	"Someone has been winding the clock in the sealed machine room.","Seven lifeboats returned empty. An eighth came back full of soil."],
	["The black disc casts a shadow on the stars behind you.","Telemetry returns a clean reflection of tomorrow's flight.","A dust ring slowly spells out an ancient distress call.",
	"A distant voice counts down to an event that already passed.","One beacon shines twice, separated by thirty years of silence.","Your radar catches a convoy turning in perfect, impossible unison.",
	"Meridian threw its last fuel tank here. It is still falling.","For one breath the dark shows the home port at dawn."],
	["The first flower turns to face your running lights.","A swarm of tiny mirrors guides the light to a distant nursery.","Inside one pod sits a living tree from a vanished continent.",
	"The gardener signed each leaf with the name of a refugee.","The petals were grown to unfold into a thousand solar sails.","Pollen finds an old crack in the canopy and quietly seals it.",
	"Every stem repeats the same tune. The fleet used it to wake up.","A single empty seed box. A note asks you to plant something new."]]

static func perk(r: int,level: int) -> String:
	return BONUS[r]%(AMOUNT[r]*maxi(level,1))
