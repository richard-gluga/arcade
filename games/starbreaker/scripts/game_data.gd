class_name GameData
extends RefCounted

## Static catalog of Striker Ships, Upgradable Hangar Systems, Primary Weapons,
## Tactical Power-Ups, Campaign Sectors, Enemy Classes, and Colossal Sector Titans.

enum GameMode {
	CAMPAIGN = 0,
	ENDLESS = 1,
	BOSS_RUSH = 2,
	DAILY = 3,
}

const MODE_COUNT: int = 4

enum Difficulty {
	PILOT = 0,
	VANGUARD = 1,
	ACE = 2,
}

const DIFFICULTY_COUNT: int = 3

const DIFFICULTY_PROFILES: Array[Dictionary] = [
	{
		"name": "PILOT (FORGIVING)",
		"short": "PILOT",
		"enemy_hp_mult": 0.84,
		"bullet_spd_mult": 0.84,
		"damage_taken_mult": 0.72,
		"shield_regen_mult": 1.28,
		"shard_mult": 1.00,
		"desc": "Relaxed bullet speeds, -28% incoming damage & faster shield recharge",
	},
	{
		"name": "VANGUARD (BALANCED)",
		"short": "VANGUARD",
		"enemy_hp_mult": 1.00,
		"bullet_spd_mult": 1.00,
		"damage_taken_mult": 1.00,
		"shield_regen_mult": 1.00,
		"shard_mult": 1.00,
		"desc": "Precision-tuned arcade progression curve across all 10 Sectors",
	},
	{
		"name": "ACE OVERLORD (+35% ◆)",
		"short": "ACE",
		"enemy_hp_mult": 1.18,
		"bullet_spd_mult": 1.12,
		"damage_taken_mult": 1.24,
		"shield_regen_mult": 0.90,
		"shard_mult": 1.35,
		"desc": "Intense bullet velocity & armored squadrons — awards +35% Aether Shards!",
	},
]

# Each field refit offers one module from each column. IDs are stored in saves.
enum Module { SEEKERS, WINGMAN, AMPLIFIER, RELAY, BREAKER, REPAIR, STRETCH, RECHARGE, SURGE }

const MODULE_POOLS := [
	[Module.SEEKERS, Module.WINGMAN, Module.AMPLIFIER],
	[Module.RELAY, Module.BREAKER, Module.REPAIR],
	[Module.STRETCH, Module.RECHARGE, Module.SURGE],
]

const MODULES := {
	Module.SEEKERS: {"name": "Seekers", "icon": 4, "effect": "+3 homing missiles", "detail": "Every salvo, even without a bay"},
	Module.WINGMAN: {"name": "Wingman", "icon": 3, "effect": "+1 armed drone", "detail": "Drones intercept light shots"},
	Module.AMPLIFIER: {"name": "Hot guns", "icon": 0, "effect": "+30% weapon damage", "detail": "Shield recharges 25% slower"},
	Module.RELAY: {"name": "Relay", "icon": 2, "effect": "+70% shield recharge", "detail": "Refill shields immediately"},
	Module.BREAKER: {"name": "Breaker", "icon": 5, "effect": "45% shorter dash wait", "detail": "Dash erases nearby shots"},
	Module.REPAIR: {"name": "Salvager", "icon": 1, "effect": "+2 hull per kill", "detail": "+20 hull immediately"},
	Module.STRETCH: {"name": "Time well", "icon": 8, "effect": "+1.5 s of slow motion", "detail": "Extends every Chrono burst"},
	Module.RECHARGE: {"name": "Fast clock", "icon": 6, "effect": "8 s Chrono cooldown", "detail": "Recharge 4 s sooner"},
	Module.SURGE: {"name": "Surge", "icon": 7, "effect": "+60% damage in Chrono", "detail": "+20% Overdrive on activation"},
}

## Precision-tuned 10-Sector Progression Curve:
## - Sector 01 welcomes fresh Lv.1 ships with readable bullet speeds and 14 waves.
## - Sectors 02..10 progressively scale wave count (14 -> 18), bullet speed, enemy durability,
##   and bespoke 2/3/4-phase Colossal Boss HP so Hangar upgrades & player skill grow hand-in-hand.
const SECTOR_CURVE: Array[Dictionary] = [
	{"waves": 14, "hp_mult": 1.00, "dmg_mult": 1.00, "b_spd": 0.80, "fire_rate": 0.80, "boss_hp": 5400.0,  "wing_hp": 1450.0, "phases": 2, "start_pwr": 1},
	{"waves": 14, "hp_mult": 1.38, "dmg_mult": 1.24, "b_spd": 0.91, "fire_rate": 0.95, "boss_hp": 9200.0,  "wing_hp": 2400.0, "phases": 2, "start_pwr": 1},
	{"waves": 15, "hp_mult": 1.82, "dmg_mult": 1.50, "b_spd": 1.01, "fire_rate": 1.10, "boss_hp": 14200.0, "wing_hp": 3600.0, "phases": 2, "start_pwr": 1},
	{"waves": 15, "hp_mult": 2.32, "dmg_mult": 1.78, "b_spd": 1.10, "fire_rate": 1.24, "boss_hp": 20000.0, "wing_hp": 5000.0, "phases": 2, "start_pwr": 2},
	{"waves": 16, "hp_mult": 2.90, "dmg_mult": 2.08, "b_spd": 1.18, "fire_rate": 1.36, "boss_hp": 27000.0, "wing_hp": 6800.0, "phases": 3, "start_pwr": 2},
	{"waves": 16, "hp_mult": 3.55, "dmg_mult": 2.38, "b_spd": 1.25, "fire_rate": 1.48, "boss_hp": 35500.0, "wing_hp": 8800.0, "phases": 3, "start_pwr": 2},
	{"waves": 17, "hp_mult": 4.25, "dmg_mult": 2.70, "b_spd": 1.32, "fire_rate": 1.60, "boss_hp": 45000.0, "wing_hp": 11200.0, "phases": 3, "start_pwr": 3},
	{"waves": 17, "hp_mult": 5.00, "dmg_mult": 3.04, "b_spd": 1.38, "fire_rate": 1.72, "boss_hp": 55500.0, "wing_hp": 13800.0, "phases": 3, "start_pwr": 3},
	{"waves": 18, "hp_mult": 5.85, "dmg_mult": 3.32, "b_spd": 1.43, "fire_rate": 1.80, "boss_hp": 66000.0, "wing_hp": 16400.0, "phases": 3, "start_pwr": 3},
	{"waves": 18, "hp_mult": 6.65, "dmg_mult": 3.56, "b_spd": 1.48, "fire_rate": 1.88, "boss_hp": 78000.0, "wing_hp": 19200.0, "phases": 4, "start_pwr": 4},
]

const MODE_NAMES: Array[String] = [
	"CAMPAIGN SORTIE",
	"HYPER-GAUNTLET ENDLESS",
	"COLOSSUS BOSS RUSH",
	"DAILY CHALLENGE",
]

const MODE_SUBTITLES: Array[String] = [
	"Conquer 10 Unique Sectors, defeat 10 Colossal Titans & upgrade your Striker Fleet",
	"Non-stop escalating arcade wave survival across unlocked Sectors for global high scores",
	"Back-to-back Titan Boss gauntlet across all 10 Sector Dreadnoughts with power drops",
	"One sector on a shared UTC seed with a loaner ship.",
]

enum ShipType {
	VALKYRIE = 0,
	PHANTOM = 1,
	TITAN = 2,
}

const SHIP_COUNT: int = 3

const SHIPS: Array[Dictionary] = [
	{
		"id": ShipType.VALKYRIE,
		"name": "VX-01 VALKYRIE",
		"role": "BALANCED INTERCEPTOR",
		"unlock_cost": 0,
		"unlock_sector": 1,
		"speed": 520.0,
		"hull": 95.0,
		"shield": 36.0,
		"fire_rate_mult": 1.00,
		"damage_mult": 1.00,
		"hitbox_radius": 5.5,
		"graze_radius": 40.0,
		"color_primary": Color(0.24, 0.90, 1.00),
		"color_secondary": Color(1.00, 0.78, 0.25),
		"hull_tint": Color(0.92, 0.97, 1.00),
		"overdrive_name": "SOLAR AEGIS LANCE",
		"overdrive_desc": "Screen-piercing prismatic mega-beam + invulnerable bullet-vaporizing shield",
		"desc": "Forward-swept interceptor balancing agile thruster response, reactive shields & firepower.",
	},
	{
		"id": ShipType.PHANTOM,
		"name": "VX-02 PHANTOM",
		"role": "STEALTH PHASE-STRIKER",
		"unlock_cost": 450,
		"unlock_sector": 3,
		"speed": 625.0,
		"hull": 85.0,
		"shield": 40.0,
		"fire_rate_mult": 1.14,
		"damage_mult": 0.96,
		"hitbox_radius": 4.2,
		"graze_radius": 52.0,
		"color_primary": Color(1.00, 0.28, 0.82),
		"color_secondary": Color(0.55, 0.35, 1.00),
		"hull_tint": Color(0.28, 0.24, 0.38),
		"overdrive_name": "CHRONO-BLADE STORM",
		"overdrive_desc": "Dilates enemy bullet speed to 28% while launching 20 homing quantum phase-blades",
		"desc": "Obsidian delta-dart with razor-tight hitbox core, wider Graze field & blistering speed.",
	},
	{
		"id": ShipType.TITAN,
		"name": "VX-03 HYPERION",
		"role": "HEAVY ASSAULT GUNSHIP",
		"unlock_cost": 900,
		"unlock_sector": 6,
		"speed": 455.0,
		"hull": 155.0,
		"shield": 75.0,
		"fire_rate_mult": 0.95,
		"damage_mult": 1.24,
		"hitbox_radius": 6.4,
		"graze_radius": 44.0,
		"color_primary": Color(1.00, 0.62, 0.16),
		"color_secondary": Color(0.24, 1.00, 0.64),
		"hull_tint": Color(0.76, 0.82, 0.86),
		"overdrive_name": "SUPERNOVA ORBITAL BARRAGE",
		"overdrive_desc": "Thermobaric orbital carpet-bombing salvo + 360-degree reflective plasma dome",
		"desc": "Armored twin-boom dreadnought packing heavy ordnance amplification & reinforced plating.",
	},
]

enum WeaponType {
	VULCAN = 0,
	LASER = 1,
	PLASMA = 2,
	RAIL = 3,
}

const WEAPON_COUNT: int = 4
const MAX_WEAPON_POWER: int = 5

const WEAPONS: Array[Dictionary] = [
	{
		"id": WeaponType.VULCAN,
		"name": "VULCAN PULSE",
		"short": "VULCAN",
		"glyph": "V",
		"color": Color(0.20, 0.94, 1.00),
		"core_color": Color(1.75, 1.95, 2.15),
		"desc": "High-velocity spread cannon scaling up to a 7-stream fan + piercing autocannon",
	},
	{
		"id": WeaponType.LASER,
		"name": "PRISM LASER",
		"short": "LASER",
		"glyph": "L",
		"color": Color(1.00, 0.28, 0.86),
		"core_color": Color(2.10, 1.65, 2.20),
		"desc": "Continuous instant-hit HDR beam that refracts onto secondary targets on impact",
	},
	{
		"id": WeaponType.PLASMA,
		"name": "HELIX PLASMA",
		"short": "PLASMA",
		"glyph": "P",
		"color": Color(0.24, 1.00, 0.56),
		"core_color": Color(1.65, 2.15, 1.80),
		"desc": "Intertwining DNA-wave plasma orbs + explosive AOE shockwave mortar shells",
	},
	{
		"id": WeaponType.RAIL,
		"name": "TESLA RAILGUN",
		"short": "TESLA",
		"glyph": "T",
		"color": Color(0.56, 0.72, 1.00),
		"core_color": Color(1.90, 2.00, 2.30),
		"desc": "Supersonic armor-piercing rail slugs discharging chain-lightning arcs on hit",
	},
]

enum UpgradeId {
	CANNON = 0,
	HULL = 1,
	SHIELD = 2,
	DRONES = 3,
	MISSILES = 4,
	THRUSTERS = 5,
	MAGNET = 6,
	OVERDRIVE = 7,
}

const UPGRADE_COUNT: int = 8
const MAX_UPGRADE_LEVEL: int = 6

const UPGRADES: Array[Dictionary] = [
	{
		"id": "cannon",
		"name": "MAIN CANNON CORE",
		"short": "CANNON",
		"base_cost": 90,
		"cost_step": 85,
		"color": Color(0.22, 0.94, 1.00),
		"desc": "+22% base damage and +6% base fire rate per tier",
	},
	{
		"id": "hull",
		"name": "REACTIVE HULL ARMOR",
		"short": "ARMOR",
		"base_cost": 80,
		"cost_step": 75,
		"color": Color(0.32, 1.00, 0.62),
		"desc": "+34 maximum hull per tier",
	},
	{
		"id": "shield",
		"name": "AEGIS HEX SHIELD",
		"short": "SHIELD",
		"base_cost": 100,
		"cost_step": 90,
		"color": Color(0.38, 0.76, 1.00),
		"desc": "+26 shield and +2.4 base recharge per second per tier",
	},
	{
		"id": "drones",
		"name": "WINGMAN DRONE PODS",
		"short": "DRONES",
		"base_cost": 140,
		"cost_step": 125,
		"color": Color(1.00, 0.80, 0.25),
		"desc": "Drones at tiers 2 and 4. Each tier above 2 adds 20% base drone damage.",
	},
	{
		"id": "missiles",
		"name": "SEEKER MISSILE BAY",
		"short": "MISSILES",
		"base_cost": 120,
		"cost_step": 110,
		"color": Color(1.00, 0.48, 0.22),
		"desc": "Auto-launches homing micro-missile salvos (2 to 6 missiles) with blast warheads",
	},
	{
		"id": "thrusters",
		"name": "VECTOR PHASE DRIVE",
		"short": "THRUST",
		"base_cost": 75,
		"cost_step": 70,
		"color": Color(0.82, 0.44, 1.00),
		"desc": "+5.5% base speed and 0.16 s less dash cooldown per tier",
	},
	{
		"id": "magnet",
		"name": "GRAZE & TRACTOR FIELD",
		"short": "MAGNET",
		"base_cost": 70,
		"cost_step": 65,
		"color": Color(0.30, 0.98, 0.84),
		"desc": "+32% base pickup range and +10% graze radius per tier",
	},
	{
		"id": "overdrive",
		"name": "OVERDRIVE REACTOR",
		"short": "REACTOR",
		"base_cost": 110,
		"cost_step": 100,
		"color": Color(1.00, 0.30, 0.72),
		"desc": "+15% starting Overdrive charge and +0.45 s duration per tier",
	},
]

enum PickupType {
	WEAPON_VULCAN = 0,
	WEAPON_LASER = 1,
	WEAPON_PLASMA = 2,
	WEAPON_RAIL = 3,
	HYPER_POWER = 4,
	SHIELD_CELL = 5,
	DRONE_OVERCLOCK = 6,
	OVERDRIVE_CELL = 7,
	MULTIPLIER_GEM = 8,
	ORBITAL_GLAIVES = 9,
	CRYO_NOVA = 10,
	MISSILE_SWARM = 11,
	HOLO_DECOY = 12,
	VORTEX_BOMB = 13,
	NANO_MATRIX = 14,
}

const PICKUP_COUNT: int = 15

const PICKUP_CATALOG: Dictionary = {
	PickupType.HYPER_POWER: {"glyph": "★", "short": "HYPER", "color": Color(1.00, 0.86, 0.24)},
	PickupType.SHIELD_CELL: {"glyph": "S", "short": "AEGIS", "color": Color(0.32, 0.86, 1.00)},
	PickupType.DRONE_OVERCLOCK: {"glyph": "D", "short": "DRONES", "color": Color(1.00, 0.68, 0.20)},
	PickupType.OVERDRIVE_CELL: {"glyph": "⚡", "short": "REACTOR", "color": Color(1.00, 0.28, 0.82)},
	PickupType.MULTIPLIER_GEM: {"glyph": "×", "short": "CHAIN", "color": Color(0.26, 1.00, 0.66)},
	PickupType.ORBITAL_GLAIVES: {"glyph": "◎", "short": "GLAIVES", "color": Color(1.00, 0.62, 0.18)},
	PickupType.CRYO_NOVA: {"glyph": "❄", "short": "CRYO", "color": Color(0.38, 0.96, 1.00)},
	PickupType.MISSILE_SWARM: {"glyph": "M", "short": "SWARM", "color": Color(1.00, 0.44, 0.22)},
	PickupType.HOLO_DECOY: {"glyph": "◈", "short": "MIRAGE", "color": Color(0.84, 0.36, 1.00)},
	PickupType.VORTEX_BOMB: {"glyph": "◉", "short": "VORTEX", "color": Color(0.72, 0.42, 1.00)},
	PickupType.NANO_MATRIX: {"glyph": "✚", "short": "NANITE", "color": Color(0.34, 1.00, 0.48)},
}

const SECTOR_COUNT: int = 10

const SECTORS: Array[Dictionary] = [
	{
		"index": 0,
		"code": "SECTOR 01",
		"name": "STRATOSPHERE DAWN",
		"subtitle": "Cloud-Sea Megacity & Orbital Tether",
		"boss_name": "SKY SOVEREIGN: VALKYRIE-0",
		"boss_title": "AIRBORNE CARRIER DREADNOUGHT",
		"accent": Color(0.22, 0.92, 1.00),
		"secondary": Color(1.00, 0.76, 0.32),
		"light_color": Color(1.00, 0.90, 0.74),
		"light_angle": -0.65,
		"light_energy": 0.72,
	},
	{
		"index": 1,
		"code": "SECTOR 02",
		"name": "NEON KOWLOON ABYSS",
		"subtitle": "Cyberpunk Vertical Megastructure Trench",
		"boss_name": "KURO-9: NEXUS OVERLORD",
		"boss_title": "CYBERNETIC SCISSOR-PINCER MECH",
		"accent": Color(1.00, 0.26, 0.78),
		"secondary": Color(0.18, 0.94, 0.98),
		"light_color": Color(0.95, 0.56, 1.00),
		"light_angle": 0.78,
		"light_energy": 0.76,
	},
	{
		"index": 2,
		"code": "SECTOR 03",
		"name": "ABYSSAL BIOLUME TRENCH",
		"subtitle": "Sub-Aquatic Caustic Canyon & Sonar Mines",
		"boss_name": "KRAKEN-VII: ABYSSAL",
		"boss_title": "HYDRO-SONAR TENTACLE LEVIATHAN",
		"accent": Color(0.12, 0.96, 0.84),
		"secondary": Color(0.26, 0.62, 1.00),
		"light_color": Color(0.48, 0.94, 1.00),
		"light_angle": -0.45,
		"light_energy": 0.75,
	},
	{
		"index": 3,
		"code": "SECTOR 04",
		"name": "SHATTERED KUIPER RING",
		"subtitle": "Bioluminescent Crystal Asteroid Belt",
		"boss_name": "LITHOS PRIME",
		"boss_title": "ORBITAL PRISM-LATTICE WYRM",
		"accent": Color(0.24, 1.00, 0.62),
		"secondary": Color(0.36, 0.70, 1.00),
		"light_color": Color(0.62, 1.00, 0.86),
		"light_angle": -1.05,
		"light_energy": 0.74,
	},
	{
		"index": 4,
		"code": "SECTOR 05",
		"name": "DREADNOUGHT GRAVEYARD",
		"subtitle": "Burning Orbital Wreckage & EMP Pylons",
		"boss_name": "IRONCLAD PROMETHEUS",
		"boss_title": "SALVAGED RAIL-SNIPER JUGGERNAUT",
		"accent": Color(0.44, 0.78, 1.00),
		"secondary": Color(1.00, 0.56, 0.22),
		"light_color": Color(0.84, 0.88, 1.00),
		"light_angle": 0.95,
		"light_energy": 0.78,
	},
	{
		"index": 5,
		"code": "SECTOR 06",
		"name": "MAGMA FOUNDRY CORE",
		"subtitle": "Tectonic Obsidian & Erupting Lava Vents",
		"boss_name": "VULCANUS: FORGE TITAN",
		"boss_title": "THERMOBARIC GEYSER BATTLESHIP",
		"accent": Color(1.00, 0.46, 0.14),
		"secondary": Color(1.00, 0.84, 0.24),
		"light_color": Color(1.00, 0.64, 0.34),
		"light_angle": 1.35,
		"light_energy": 0.84,
	},
	{
		"index": 6,
		"code": "SECTOR 07",
		"name": "VERDANT XENO-HIVE",
		"subtitle": "Living Mycelium Jungle & Volatile Spores",
		"boss_name": "XENO-QUEEN: MYCELIA",
		"boss_title": "MUTATING BIO-SPORE EMPRESS",
		"accent": Color(0.56, 1.00, 0.24),
		"secondary": Color(1.00, 0.26, 0.64),
		"light_color": Color(0.76, 1.00, 0.55),
		"light_angle": -0.82,
		"light_energy": 0.78,
	},
	{
		"index": 7,
		"code": "SECTOR 08",
		"name": "CRYO-AURORA CITADEL",
		"subtitle": "Fractured Exoplanet Glacier & Borealis",
		"boss_name": "BOREALIS SERAPH",
		"boss_title": "PHASE-BLINKING CRYO ARCHON",
		"accent": Color(0.38, 0.96, 0.94),
		"secondary": Color(0.76, 0.46, 1.00),
		"light_color": Color(0.72, 0.96, 1.00),
		"light_angle": -0.35,
		"light_energy": 0.78,
	},
	{
		"index": 8,
		"code": "SECTOR 09",
		"name": "CHRONO-MATRIX CORE",
		"subtitle": "AI Neural Circuit Cathedral & Laser Gates",
		"boss_name": "ARCHON OMEGA",
		"boss_title": "FIREWALL MATRIX SENTINEL",
		"accent": Color(0.26, 1.00, 0.46),
		"secondary": Color(1.00, 0.84, 0.24),
		"light_color": Color(0.68, 1.00, 0.78),
		"light_angle": 0.52,
		"light_energy": 0.80,
	},
	{
		"index": 9,
		"code": "SECTOR 10",
		"name": "HYPERION SINGULARITY",
		"subtitle": "Dyson Megastructure & Event Horizon",
		"boss_name": "EMPEROR HYPERION",
		"boss_title": "CELESTIAL DYSON SINGULARITY",
		"accent": Color(1.00, 0.82, 0.28),
		"secondary": Color(0.88, 0.32, 1.00),
		"light_color": Color(1.00, 0.88, 0.62),
		"light_angle": 1.57,
		"light_energy": 0.86,
	},
]


static func get_upgrade_cost(upgrade_idx: int, current_level: int) -> int:
	if current_level >= MAX_UPGRADE_LEVEL:
		return 0
	var info: Dictionary = UPGRADES[clampi(upgrade_idx, 0, UPGRADE_COUNT - 1)]
	return int(info["base_cost"]) + (current_level - 1) * int(info["cost_step"])
