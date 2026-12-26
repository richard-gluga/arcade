class_name FlightCatalog
extends RefCounted

## Row indices double as save IDs. Append new entries to keep existing unlocks.
const M = GameData.Module
const W = GameData.WeaponType
enum Evo {
	SCATTER, FUSILLADE, BULWARK, QUICKDRAW,
	PRISM, LANCE, MIRROR, SIPHON,
	VAMPIRE, PULSAR, ECLIPSE, COMET,
	THUNDER, FORK, STORM, COIL,
	BARRAGE, SQUADRON, CAPACITOR, AFTERBURN
}

# Name, weapon (-1 for a two-module recipe), module, second module, effect.
const RECIPES := [
	["Scattershot", W.VULCAN, M.SEEKERS, -1, "Every third volley launches two rockets."],
	["Fusillade", W.VULCAN, M.AMPLIFIER, -1, "Twin heavy rounds pierce three targets."],
	["Bulwark", W.VULCAN, M.RELAY, -1, "Every fifth volley clears a lane ahead."],
	["Quickdraw", W.VULCAN, M.BREAKER, -1, "Dash fires a spread of nine heavy rounds."],
	["Prismatic Storm", W.LASER, M.WINGMAN, -1, "Drones split the prism into tracking beams."],
	["Solar Lance", W.LASER, M.AMPLIFIER, -1, "A second cutting beam pierces the entire lane."],
	["Mirror Shield", W.LASER, M.RELAY, -1, "Reflect one light shot every three seconds."],
	["Siphon Beam", W.LASER, M.REPAIR, -1, "Beam contact restores 5 shield per second."],
	["Vampire Reactor", W.PLASMA, M.REPAIR, -1, "Plasma impacts siphon enemy energy to repair hull."],
	["Pulsar", W.PLASMA, M.AMPLIFIER, -1, "Helix orbs detonate on impact."],
	["Eclipse", W.PLASMA, M.STRETCH, -1, "Chrono casts a vortex that draws targets together."],
	["Comet Trail", W.PLASMA, M.BREAKER, -1, "Dash leaves a trail of plasma explosions."],
	["Thunder God", W.RAIL, M.SURGE, -1, "Lightning freezes enemies during Chrono."],
	["Forked Current", W.RAIL, M.WINGMAN, -1, "Drones fire piercing rail slugs in formation."],
	["Storm Front", W.RAIL, M.SEEKERS, -1, "Missile impacts chain lightning to nearby targets."],
	["Induction Coil", W.RAIL, M.RECHARGE, -1, "Every rail hit removes 0.12 s of Chrono cooldown."],
	["Temporal Barrage", -1, M.SEEKERS, M.STRETCH, "Bank missiles in Chrono and launch together on exit."],
	["Phantom Squadron", -1, M.WINGMAN, M.BREAKER, "Dash summons two armed echoes for three seconds."],
	["Flux Capacitor", -1, M.AMPLIFIER, M.RELAY, "Every fifth kill releases a shield nova."],
	["Afterburn", -1, M.SURGE, M.RECHARGE, "Chrono ends with a four-second overclock."],
]

enum Tech { RICOCHET, CRITICAL, ORBITAL, REFLECT, MEDIC, FORTRESS, CLOCK, ECHO, REWIND }
const BRANCHES := ["Weapons", "Defence", "Temporal"]
const CORES := ["Ion", "Aegis", "Phase"]
const COSTS := [60, 145, 240]
const PROJECTS := [
	["Ricochet", "Every fourth bullet hit arcs to another target."],
	["Explosive crits", "Every sixth bullet hit detonates in a 95 px radius."],
	["Orbital cannon", "An orbital strike hits the nearest target every 5 s."],
	["Reflect shield", "Start each sector with two reflected hits."],
	["Repair drones", "After 5 s without damage, restore 2 hull per second."],
	["Fortress mode", "Hold Focus to halve incoming damage at reduced speed."],
	["Chrono cell", "Reduce the Chrono cooldown by two seconds."],
	["Echo drive", "Chrono deploys a decoy with a copy of your weapon."],
	["Time reversal", "Once per sortie, rewind a lethal hit and clear fire."],
]
const FRAMES := [
	["Standard", "Factory chassis and normal launch equipment."],
	["Lancer", "Start at +1 weapon level. Lose 20% shield capacity."],
	["Bastion", "Gain 35% maximum hull. Fly 12% slower."],
	["Slipwing", "Gain 1 s of Chrono. Lose 15% maximum hull."],
]
const FINISHES := ["Factory", "Lagoon", "Ember", "Aurora", "Gold"]
const PAINTS := [Color.WHITE, Color("14d9c5"), Color("ff633e"), Color("b678fc"), Color("ffbc3e")]
const FINISH_HINTS := ["Standard issue", "Discover an evolution", "Clear a daily", "Master one boss", "Master all ten bosses"]

enum Route { PORT, PIRATES, MARKET, RESCUE, LAB, RIFT }
const ROUTES := [
	["Haven docks", "Repair station", "Restore all hull and shields.", "Cross the asteroid belt.", 3],
	["Razor keep", "Pirate stronghold", "Hunt a dreadnought and its escorts.", "Win 55 shards and an orbital cannon.", 4],
	["Smuggler's quay", "Black market", "Spend flight shards on prototype arms.", "Intercept the escaping convoy.", 1],
	["Beacon nine", "Distress signal", "Protect the rescue ship for 9 seconds.", "Earn a medic drone and 40 shards.", 0],
	["Silent archive", "Research station", "A lost prototype joins your loadout.", "Catch the ace to recover a rare core.", 8],
	["Gravity scar", "Unstable anomaly", "Deal 40% more damage this sector.", "Hostile shots travel 25% faster.", 9],
]
const MARKET := [
	["Keep flying", 0, "Save your shards for permanent upgrades."],
	["Ion mortar", 20, "Fire an explosive shell every 0.8 s."],
	["Razor swarm", 35, "Launch a seeking blade every 0.35 s."],
]

enum Event { CAPITAL, CONVOY, ACE, ROCKS, RESCUE }
const MISSIONS := [
	["Dreadnought", "Destroy the flagship"],
	["Gold convoy", "Break all three vaults"],
	["Ace pursuit", "Shoot down the ace"],
	["Meteor storm", "Avoid taking damage"],
	["Mayday", "Protect the transport"],
]
enum Daily { LORD, GLASS, DRONES, HELL }
const DAILY := [
	["Time Lord", "Chrono recharges twice as fast."],
	["Glass Cannon", "Triple damage. One hull point. No shield."],
	["Drone Commander", "Six drones replace your primary gun."],
	["Bullet Hell", "Double enemy fire and triple graze points."],
]

static func utc_day() -> int:
	return floori(Time.get_unix_time_from_system() / 86400.0)


static func challenge(day: int) -> int:
	return posmod(day, DAILY.size())


static func recipe_matches(index: int, weapon: int, mods: Array) -> bool:
	var recipe: Array = RECIPES[index]
	return (recipe[1] < 0 or weapon == recipe[1]) and mods.has(recipe[2]) and (recipe[3] < 0 or mods.has(recipe[3]))


static func ingredients(index: int, revealed: bool) -> String:
	var recipe: Array = RECIPES[index]
	var first: String = GameData.WEAPONS[recipe[1]]["short"] if recipe[1] >= 0 else GameData.MODULES[recipe[2]]["name"]
	var second: String = GameData.MODULES[recipe[2] if recipe[1] >= 0 else recipe[3]]["name"]
	return first + "  +  " + (second if revealed else "???")

