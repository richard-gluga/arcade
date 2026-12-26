class_name CareerData
extends RefCounted

## Gran Turismo-Style Career Event Hall, Regulations, Prize Economy & 5-System Tuning Catalog
## Organizes Career Mode into 5 Escalating Event Leagues (20 Signature Events) featuring:
## - Sunday Cup, Street PI-Regulation Cups, Turbo Sports & GT Widebody Aero Cups
## - Manufacturer One-Make Spec Trophies (6 identical-model supercars in custom clearcoats)
## - 1v1 Rival Boss Touge / Wangan Duels (head-to-head vs named Boss Aces)
## - Knockout Eliminators (periodic last-place elimination countdowns)
## - Rolling-Start Overtake Driving Missions (pass 5 staggered rivals in 2 sprint laps)
## - B / A / S Super-Lap License Time Attacks & Kyoto Touge Drift GP Exhibitions
## - 5-Lap Grand Endurance & Multi-Race GT Points Championship Series

const STARTING_CREDITS: int = 3500
const MAX_LEVEL: int = 4

enum EventFormat {
	STANDARD_CUP = 0,
	ONE_MAKE = 1,
	TOUGE_DUEL = 2,
	ELIMINATION = 3,
	OVERTAKE_CHALLENGE = 4,
	TIME_ATTACK = 5,
	DRIFT_SHOWDOWN = 6,
	ENDURANCE = 7,
	CHAMPIONSHIP = 8,
}

const FORMAT_BADGES: Dictionary = {
	EventFormat.STANDARD_CUP: "GT CUP RACE",
	EventFormat.ONE_MAKE: "ONE-MAKE SPEC",
	EventFormat.TOUGE_DUEL: "1V1 BOSS DUEL",
	EventFormat.ELIMINATION: "KO ELIMINATOR",
	EventFormat.OVERTAKE_CHALLENGE: "PASS MISSION",
	EventFormat.TIME_ATTACK: "SUPER-LAP TEST",
	EventFormat.DRIFT_SHOWDOWN: "DRIFT GP TRIAL",
	EventFormat.ENDURANCE: "5-LAP ENDURANCE",
	EventFormat.CHAMPIONSHIP: "3-RACE SERIES",
}

const UPGRADE_KEYS: Array[String] = ["engine", "aero", "chassis", "nitro"]

const UPGRADE_TREES: Dictionary = {
	"engine": {
		"title": "ENGINE & TWIN-TURBO",
		"short": "ENGINE",
		"icon": "PWR",
		"accent": Color(1.00, 0.52, 0.20),
		"costs": [0, 2800, 6200, 11500, 18500],
		"tiers": [
			"STAGE 0 // STOCK TWIN-CAM NA",
			"STAGE 1 // SPORT HIGH-FLOW INTAKE",
			"STAGE 2 // TWIN-TURBO INTERCOOLED",
			"STAGE 3 // BI-TURBO TITANIUM SPEC",
			"STAGE 4 // WORKS V12 QUAD-TURBO",
		],
		"perf_desc": [
			"245 KM/H Redline • Factory Torque Curve",
			"+9 KM/H Top Speed • +7.5% Acceleration",
			"+18 KM/H Top Speed • +15% Acceleration",
			"+26 KM/H Top Speed • +22.5% Acceleration",
			"280 KM/H Natural Redline • +30% Torque",
		],
		"visual_desc": [
			"Factory Louvered Mid-Engine Deck",
			"VIS: Gold Intake Plenum & Boost Pipes",
			"VIS: 3D Roof Air Scoop & Titanium Tips",
			"VIS: Front FMIC Core & Carbon Twin-Scoop",
			"VIS: Works Le Mans Shark-Fin & Snorkel",
		],
	},
	"aero": {
		"title": "AERO & WIDEBODY KIT",
		"short": "AERO",
		"icon": "DFC",
		"accent": Color(0.24, 0.94, 1.00),
		"costs": [0, 2500, 5800, 10800, 17500],
		"tiers": [
			"STAGE 0 // FACTORY GT BODYWORK",
			"STAGE 1 // CARBON FRONT SPLITTER",
			"STAGE 2 // TIME-ATTACK CANARDS",
			"STAGE 3 // GT3 WIDEBODY OVERFENDERS",
			"STAGE 4 // WORKS GROUP-C BI-WING",
		],
		"perf_desc": [
			"Standard GT Downforce & Slipstream",
			"+6.5% Cornering G • Lower Drag",
			"+13% Cornering G • Stronger Draft Tow",
			"+19.5% Cornering G • High-Speed Stability",
			"+26% Works Downforce • Max Draft Speed",
		],
		"visual_desc": [
			"Factory Integrated GT Wing",
			"VIS: Extended Carbon Chin Lip & Skirts",
			"VIS: Twin Bumper Dive-Plane Canards",
			"VIS: Bolted Widebody Arches & Diffuser",
			"VIS: Towering Double-Deck Swan-Neck Wing",
		],
	},
	"chassis": {
		"title": "CHASSIS, RIMS & BRAKES",
		"short": "CHASSIS",
		"icon": "GRP",
		"accent": Color(0.32, 0.98, 0.64),
		"costs": [0, 2400, 5500, 10200, 16500],
		"tiers": [
			"STAGE 0 // ROAD SUSPENSION & ALLOYS",
			"STAGE 1 // COILOVERS & GOLD MESH RIMS",
			"STAGE 2 // SLICKS & AERO TURBOFAN RIMS",
			"STAGE 3 // CARBON-CERAMIC GT3 STANCE",
			"STAGE 4 // WORKS MAG-RIDE & AERO RIMS",
		],
		"perf_desc": [
			"Standard Turn-In, Braking & Kerb Grip",
			"+8.5% Turn-In • +6.5% Stopping Power",
			"+17% Turn-In • +13% Brakes • Kerb Bite",
			"+25.5% Turn-In • +19.5% Carbon Brakes",
			"+34% Razor Turn-In • +26% Works Brakes",
		],
		"visual_desc": [
			"Stock Ride Height & 5-Spoke Alloy Rims",
			"VIS: -16mm Drop & Deep-Gold Mesh Rims",
			"VIS: -26mm Wide Track & White Turbofans",
			"VIS: -35mm Camber & Gunmetal Split-Rims",
			"VIS: -44mm Slammed & Cyan Center-Locks",
		],
	},
	"nitro": {
		"title": "NITRO & NEON UNDERGLOW",
		"short": "NITRO",
		"icon": "N2O",
		"accent": Color(1.00, 0.28, 0.78),
		"costs": [0, 2200, 5200, 9800, 16000],
		"tiers": [
			"STAGE 0 // STANDARD DRIFT-NITRO",
			"STAGE 1 // HIGH-FLOW & CYAN UNDERGLOW",
			"STAGE 2 // TWIN N2O TANKS & SYNTH GLOW",
			"STAGE 3 // PLASMA OVERDRIVE REACTOR",
			"STAGE 4 // SOLSTICE HYPER-REACTOR",
		],
		"perf_desc": [
			"3-Chamber Drift-Nitro (+32 KM/H Surge)",
			"+11% Charge Rate • +4.5 KM/H Surge",
			"+22% Charge Rate • +9 KM/H • Longer Burn",
			"+33% Charge Rate • +13.5 KM/H Plasma Boost",
			"+44% Charge Rate • +18 KM/H • 2.34s Burn",
		],
		"visual_desc": [
			"Amber Quad Afterburner Cones",
			"VIS: Electric 80s Cyan Chassis Underglow",
			"VIS: Twin Glass-Bay N2O Bottles & Pink Glow",
			"VIS: Violet-Plasma Flames & Wide Ribbons",
			"VIS: 6-Pipe Prismatic Gold/Cyan Hyper-Glow",
		],
	},
}

const PAINT_FINISHES: Array[Dictionary] = [
	{
		"id": 0, "name": "FACTORY TEAM LIVERY", "cost": 0,
		"is_factory": true,
		"body": Color(0.97, 0.96, 0.94), "stripe": Color(0.95, 0.14, 0.28),
		"accent": Color(1.00, 0.76, 0.16), "metallic": 0.42, "roughness": 0.16,
	},
	{
		"id": 1, "name": "MIDNIGHT WANGAN PURPLE", "cost": 2000,
		"is_factory": false,
		"body": Color(0.24, 0.08, 0.48), "stripe": Color(1.00, 0.78, 0.20),
		"accent": Color(0.22, 0.94, 1.00), "metallic": 0.68, "roughness": 0.12,
	},
	{
		"id": 2, "name": "OUTRUN CORSA SCARLET", "cost": 2200,
		"is_factory": false,
		"body": Color(0.96, 0.09, 0.16), "stripe": Color(0.98, 0.97, 0.94),
		"accent": Color(1.00, 0.80, 0.18), "metallic": 0.52, "roughness": 0.13,
	},
	{
		"id": 3, "name": "CYBER LIQUID CHROME", "cost": 3000,
		"is_factory": false,
		"body": Color(0.76, 0.86, 0.98), "stripe": Color(1.00, 0.16, 0.68),
		"accent": Color(0.18, 0.94, 1.00), "metallic": 0.88, "roughness": 0.09,
	},
	{
		"id": 4, "name": "MIAMI VICE TURQUOISE", "cost": 2400,
		"is_factory": false,
		"body": Color(0.06, 0.82, 0.78), "stripe": Color(1.00, 0.22, 0.66),
		"accent": Color(1.00, 0.94, 0.42), "metallic": 0.56, "roughness": 0.14,
	},
	{
		"id": 5, "name": "SOLSTICE 24K OBSIDIAN", "cost": 4500,
		"is_factory": false,
		"body": Color(0.07, 0.07, 0.11), "stripe": Color(1.00, 0.80, 0.22),
		"accent": Color(1.00, 0.24, 0.42), "metallic": 0.76, "roughness": 0.10,
	},
]

const UNDERGLOW_PRESETS: Array[Dictionary] = [
	{"id": 0, "name": "AUTO (NITRO STAGE)", "cost": 0, "col": Color(0.22, 0.95, 1.00)},
	{"id": 1, "name": "ELECTRIC CYAN",      "cost": 1200, "col": Color(0.16, 0.96, 1.00)},
	{"id": 2, "name": "FLAMINGO MAGENTA",   "cost": 1200, "col": Color(1.00, 0.18, 0.72)},
	{"id": 3, "name": "SOLAR AMBER GOLD",   "cost": 1200, "col": Color(1.00, 0.74, 0.14)},
	{"id": 4, "name": "EMERALD MATRIX",     "cost": 1200, "col": Color(0.16, 1.00, 0.52)},
	{"id": 5, "name": "PLASMA VIOLET",      "cost": 1200, "col": Color(0.68, 0.24, 1.00)},
]

# ==============================================================================
# 5 GRAN TURISMO-STYLE EVENT LEAGUES (4 Events Each = 20 Career Events)
# ==============================================================================

const LEAGUE_COUNT: int = 5
const EVENTS_PER_LEAGUE: int = 4
const TOTAL_EVENTS: int = 20

const LEAGUES: Array[Dictionary] = [
	{
		"id": 0,
		"tab": "SUNDAY",
		"name": "SUNDAY LEAGUE",
		"subtitle": "BEGINNER HALL • OPEN SUNDAY CUPS, ONE-MAKE & B-LICENSE",
		"req_medals": 0,
		"accent": Color(0.32, 0.98, 0.66),
	},
	{
		"id": 1,
		"tab": "CLUBMAN",
		"name": "CLUBMAN & STREET",
		"subtitle": "AMATEUR HALL • STREET PI REGS, PASS MISSION, DRIFT & 3-RACE CUP",
		"req_medals": 2,
		"accent": Color(0.24, 0.92, 1.00),
	},
	{
		"id": 2,
		"tab": "SPECIAL",
		"name": "SPECIAL EVENTS",
		"subtitle": "SPECIAL HALL • 1V1 WANGAN DUEL, KNOCKOUT, ITALIA & ICE TEST",
		"req_medals": 5,
		"accent": Color(1.00, 0.34, 0.76),
	},
	{
		"id": 3,
		"tab": "PRO GT",
		"name": "PRO GT & TURBO",
		"subtitle": "PRO HALL • TWIN-TURBO CUP, WIDEBODY AERO & TOUGE EMPEROR",
		"req_medals": 9,
		"accent": Color(1.00, 0.68, 0.20),
	},
	{
		"id": 4,
		"tab": "WORKS",
		"name": "EXTREME & WORKS",
		"subtitle": "WORKS HALL • HYPER ELIMINATOR, S-LICENSE, 5-LAP ENDURANCE & GT WORLD",
		"req_medals": 13,
		"accent": Color(1.00, 0.88, 0.26),
	},
]

const CAREER_EVENTS: Array[Dictionary] = [
	# --- LEAGUE 0: SUNDAY LEAGUE (Events 0..3) ---
	{
		"id": 0, "slug": "sunday_harbor", "league": 0,
		"name": "SUNDAY CUP: HARBOR BREEZE",
		"short_code": "SUN-1",
		"subtitle": "OPEN ENTRY • 2-LAP COASTAL SUNDAY OPENER",
		"format": EventFormat.STANDARD_CUP,
		"track_id": 0, "laps": 2,
		"reg": {},
		"rival_base_pi": 450,
		"rival_levels": {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0},
		"rival_pace": 0.935,
		"purses": [4200, 3000, 2100, 1400, 1000, 750],
		"first_medal_bonus": 2000,
	},
	{
		"id": 1, "slug": "sunday_lagoon", "league": 0,
		"name": "SUNDAY CUP: LAGOON SPRINT",
		"short_code": "SUN-2",
		"subtitle": "OPEN ENTRY • 2-LAP EMERALD ATOLL CAUSEWAY",
		"format": EventFormat.STANDARD_CUP,
		"track_id": 3, "laps": 2,
		"reg": {},
		"rival_base_pi": 440,
		"rival_levels": {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0},
		"rival_pace": 0.908,
		"purses": [4500, 3200, 2300, 1500, 1100, 800],
		"first_medal_bonus": 2200,
	},
	{
		"id": 2, "slug": "hachiroku_onemake", "league": 0,
		"name": "HACHIROKU 86 ONE-MAKE",
		"short_code": "1-MK",
		"subtitle": "SPEC TROPHY • 6 IDENTICAL #86 HACHIROKU FASTBACKS",
		"format": EventFormat.ONE_MAKE,
		"track_id": 2, "laps": 3,
		"reg": {"req_livery": 0},
		"rival_base_pi": 440,
		"rival_levels": {"engine": 0, "aero": 0, "chassis": 1, "nitro": 0},
		"rival_pace": 0.955,
		"purses": [5500, 3900, 2800, 1800, 1300, 950],
		"first_medal_bonus": 2800,
	},
	{
		"id": 3, "slug": "b_license_amalfi", "league": 0,
		"name": "B-LICENSE SUPER-LAP: AMALFI",
		"short_code": "B-LIC",
		"subtitle": "MAX PI 580 • SOLO 2-LAP CLIFFSIDE GOLD TIME ATTACK",
		"format": EventFormat.TIME_ATTACK,
		"track_id": 9, "laps": 2,
		"reg": {"max_pi": 580},
		"targets": [33.80, 36.20, 39.20], # Gold, Silver, Bronze best lap (sec)
		"rival_base_pi": 480,
		"rival_levels": {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0},
		"rival_pace": 0.95,
		"purses": [5200, 3500, 2400, 900, 900, 900],
		"first_medal_bonus": 3000,
	},

	# --- LEAGUE 1: CLUBMAN & STREET (Events 4..7) ---
	{
		"id": 4, "slug": "street_620_cup", "league": 1,
		"name": "STREET 620 REGULATION CUP",
		"short_code": "N-620",
		"subtitle": "STREET CLASS (MAX PI 620) • REDWOOD VALLEY 3 LAPS",
		"format": EventFormat.STANDARD_CUP,
		"track_id": 7, "laps": 3,
		"reg": {"max_pi": 620},
		"rival_base_pi": 520,
		"rival_levels": {"engine": 1, "aero": 1, "chassis": 1, "nitro": 1},
		"rival_pace": 0.962,
		"purses": [6800, 4800, 3400, 2100, 1500, 1100],
		"first_medal_bonus": 3500,
	},
	{
		"id": 5, "slug": "mission_overtake_86", "league": 1,
		"name": "MISSION: ROUTE 86 OVERTAKE",
		"short_code": "PASS",
		"subtitle": "ROLLING START @ 145 KM/H • PASS 5 STAGGERED CARS IN 2 LAPS",
		"format": EventFormat.OVERTAKE_CHALLENGE,
		"track_id": 0, "laps": 2,
		"rolling_kmh": 145.0,
		"lead_offsets": [148.0, 114.0, 82.0, 50.0, 22.0],
		"reg": {},
		"rival_base_pi": 500,
		"rival_levels": {"engine": 0, "aero": 0, "chassis": 1, "nitro": 0},
		"rival_pace": 0.885,
		"purses": [7200, 5000, 3500, 2000, 1400, 1000],
		"first_medal_bonus": 3600,
	},
	{
		"id": 6, "slug": "kyoto_drift_gp", "league": 1,
		"name": "KYOTO TOUGE DRIFT GP",
		"short_code": "DRFT",
		"subtitle": "STYLE EXHIBITION • HIT GOLD DRIFT SCORE IN 2 LAPS",
		"format": EventFormat.DRIFT_SHOWDOWN,
		"track_id": 5, "laps": 2,
		"reg": {},
		"targets": [3400.0, 2200.0, 1200.0], # Gold, Silver, Bronze drift pts
		"rival_base_pi": 540,
		"rival_levels": {"engine": 1, "aero": 1, "chassis": 1, "nitro": 1},
		"rival_pace": 0.96,
		"purses": [7000, 4800, 3200, 1200, 1200, 1200],
		"first_medal_bonus": 3800,
	},
	{
		"id": 7, "slug": "sunset_clubman_series", "league": 1,
		"name": "SUNSET CLUBMAN SERIES",
		"short_code": "3-CUP",
		"subtitle": "3-RACE CHAMPIONSHIP (MAX PI 680) • +9,000 CR SERIES PURSE",
		"format": EventFormat.CHAMPIONSHIP,
		"track_id": 0, "series_tracks": [0, 3, 2], "laps": 2,
		"reg": {"max_pi": 680},
		"rival_base_pi": 540,
		"rival_levels": {"engine": 1, "aero": 1, "chassis": 1, "nitro": 1},
		"rival_pace": 0.965,
		"purses": [6200, 4400, 3100, 2000, 1400, 1000],
		"series_bonus": [9000, 5800, 3800],
		"first_medal_bonus": 4500,
	},

	# --- LEAGUE 2: SPECIAL EVENTS (Events 8..11) ---
	{
		"id": 8, "slug": "wangan_midnight_duel", "league": 2,
		"name": "1V1: WANGAN MIDNIGHT KING",
		"short_code": "DUEL",
		"subtitle": "1V1 BOSS SHOWDOWN VS #32 SKYLINE GT-X • NEO-BAY NIGHT",
		"format": EventFormat.TOUGE_DUEL,
		"track_id": 1, "laps": 3,
		"boss_name": "MIDNIGHT KING",
		"boss_livery": 4, "boss_paint": 1, "boss_underglow": 5,
		"reg": {"min_pi": 590},
		"rival_base_pi": 635,
		"rival_levels": {"engine": 1, "aero": 2, "chassis": 2, "nitro": 2},
		"rival_pace": 0.978,
		"purses": [9800, 4200, 2500, 1500, 1000, 1000],
		"first_medal_bonus": 5000,
	},
	{
		"id": 9, "slug": "caldera_eliminator", "league": 2,
		"name": "CALDERA KNOCKOUT SPRINT",
		"short_code": "ELIM",
		"subtitle": "6 CARS • LAST PLACE ELIMINATED EVERY 17.5 SECONDS!",
		"format": EventFormat.ELIMINATION,
		"track_id": 6, "laps": 3,
		"elim_interval": 17.5,
		"reg": {},
		"rival_base_pi": 585,
		"rival_levels": {"engine": 1, "aero": 1, "chassis": 1, "nitro": 2},
		"rival_pace": 0.972,
		"purses": [9800, 6800, 4800, 2900, 2000, 1400],
		"first_medal_bonus": 4800,
	},
	{
		"id": 10, "slug": "rosso_italia_trophy", "league": 2,
		"name": "FESTIVAL ITALIA: RAGGIO CUP",
		"short_code": "1-MK",
		"subtitle": "ONE-MAKE • 6 IDENTICAL #84 SYNTH RAGGIO V12 EXOTICS",
		"format": EventFormat.ONE_MAKE,
		"track_id": 9, "laps": 3,
		"reg": {"req_livery": 5},
		"rival_base_pi": 690,
		"rival_levels": {"engine": 1, "aero": 1, "chassis": 1, "nitro": 1},
		"rival_pace": 0.976,
		"purses": [11500, 7800, 5400, 3200, 2200, 1500],
		"first_medal_bonus": 5500,
	},
	{
		"id": 11, "slug": "a_license_glacier", "league": 2,
		"name": "A-LICENSE SUPER-LAP: GLACIER",
		"short_code": "A-LIC",
		"subtitle": "POLAR ICE CIRCUIT • SOLO 2-LAP GOLD MEDAL ATTACK",
		"format": EventFormat.TIME_ATTACK,
		"track_id": 8, "laps": 2,
		"reg": {},
		"targets": [35.60, 38.00, 41.00],
		"rival_base_pi": 635,
		"rival_levels": {"engine": 2, "aero": 2, "chassis": 2, "nitro": 2},
		"rival_pace": 0.98,
		"purses": [9200, 6200, 4200, 1500, 1500, 1500],
		"first_medal_bonus": 4800,
	},

	# --- LEAGUE 3: PRO GT & TURBO (Events 12..15) ---
	{
		"id": 12, "slug": "twin_turbo_cup", "league": 3,
		"name": "TWIN-TURBO SPORTS CUP",
		"short_code": "TRBO",
		"subtitle": "REQ TWIN-TURBO (ENGINE LV 2+) • ALPINE PASS 3 LAPS",
		"format": EventFormat.STANDARD_CUP,
		"track_id": 4, "laps": 3,
		"reg": {"min_upg": {"engine": 2}},
		"rival_base_pi": 660,
		"rival_levels": {"engine": 2, "aero": 2, "chassis": 2, "nitro": 2},
		"rival_pace": 0.985,
		"purses": [12800, 8900, 6200, 3800, 2600, 1900],
		"first_medal_bonus": 6000,
	},
	{
		"id": 13, "slug": "gt_widebody_aero", "league": 3,
		"name": "GT WIDEBODY AERO TROPHY",
		"short_code": "AERO",
		"subtitle": "REQ CANARDS/WIDEBODY (AERO LV 2+) • SPACEPORT BOWL",
		"format": EventFormat.STANDARD_CUP,
		"track_id": 10, "laps": 3,
		"reg": {"min_upg": {"aero": 2}},
		"rival_base_pi": 690,
		"rival_levels": {"engine": 2, "aero": 3, "chassis": 2, "nitro": 2},
		"rival_pace": 0.988,
		"purses": [13600, 9500, 6600, 4100, 2800, 2000],
		"first_medal_bonus": 6500,
	},
	{
		"id": 14, "slug": "mission_redwood_pass", "league": 3,
		"name": "MISSION: DAM SUPERSONIC PASS",
		"short_code": "PASS",
		"subtitle": "MIN PI 680 • ROLLING @ 165 KM/H • PASS 5 GT RIVALS",
		"format": EventFormat.OVERTAKE_CHALLENGE,
		"track_id": 7, "laps": 2,
		"rolling_kmh": 165.0,
		"lead_offsets": [144.0, 110.0, 78.0, 48.0, 22.0],
		"reg": {"min_pi": 680},
		"rival_base_pi": 635,
		"rival_levels": {"engine": 1, "aero": 2, "chassis": 2, "nitro": 1},
		"rival_pace": 0.895,
		"purses": [13200, 9200, 6400, 3800, 2600, 1800],
		"first_medal_bonus": 6200,
	},
	{
		"id": 15, "slug": "kyoto_emperor_duel", "league": 3,
		"name": "1V1: KYOTO TOUGE EMPEROR",
		"short_code": "DUEL",
		"subtitle": "REQ CHASSIS LV 2+ • 1V1 BOSS DUEL VS #40 ROSSO CORSA F88",
		"format": EventFormat.TOUGE_DUEL,
		"track_id": 5, "laps": 3,
		"boss_name": "TOUGE EMPEROR",
		"boss_livery": 6, "boss_paint": 5, "boss_underglow": 3,
		"reg": {"min_upg": {"chassis": 2}},
		"rival_base_pi": 750,
		"rival_levels": {"engine": 2, "aero": 2, "chassis": 3, "nitro": 2},
		"rival_pace": 0.990,
		"purses": [14800, 6800, 3600, 2200, 1600, 1600],
		"first_medal_bonus": 7000,
	},

	# --- LEAGUE 4: EXTREME & WORKS (Events 16..19) ---
	{
		"id": 16, "slug": "hyper_nitro_eliminator", "league": 4,
		"name": "HYPER-NITRO ELIMINATOR",
		"short_code": "ELIM",
		"subtitle": "REQ NITRO LV 3+ • WORKS PACK KO EVERY 16.0 SECONDS!",
		"format": EventFormat.ELIMINATION,
		"track_id": 8, "laps": 3,
		"elim_interval": 16.0,
		"reg": {"min_upg": {"nitro": 3}},
		"rival_base_pi": 750,
		"rival_levels": {"engine": 2, "aero": 3, "chassis": 3, "nitro": 3},
		"rival_pace": 0.994,
		"purses": [17500, 12000, 8500, 5200, 3600, 2500],
		"first_medal_bonus": 8000,
	},
	{
		"id": 17, "slug": "s_license_eclipse", "league": 4,
		"name": "S-LICENSE SUPER-LAP: HELIOS",
		"short_code": "S-LIC",
		"subtitle": "MIN PI 800 WORKS • SOLO 2-LAP SOLAR ECLIPSE FINALE",
		"format": EventFormat.TIME_ATTACK,
		"track_id": 11, "laps": 2,
		"reg": {"min_pi": 800},
		"targets": [37.00, 39.40, 42.40],
		"rival_base_pi": 825,
		"rival_levels": {"engine": 3, "aero": 3, "chassis": 3, "nitro": 3},
		"rival_pace": 1.00,
		"purses": [18000, 12500, 8500, 2800, 2800, 2800],
		"first_medal_bonus": 8500,
	},
	{
		"id": 18, "slug": "helios_endurance_5lap", "league": 4,
		"name": "HELIOS 5-LAP ENDURANCE",
		"short_code": "ENDR",
		"subtitle": "MIN PI 820 • 5-LAP FULL-WORKS MARATHON GRAND PRIX",
		"format": EventFormat.ENDURANCE,
		"track_id": 11, "laps": 5,
		"reg": {"min_pi": 820},
		"rival_base_pi": 760,
		"rival_levels": {"engine": 3, "aero": 3, "chassis": 3, "nitro": 3},
		"rival_pace": 0.992,
		"purses": [26000, 18000, 12500, 7600, 5200, 3800],
		"first_medal_bonus": 12000,
	},
	{
		"id": 19, "slug": "solstice_gt_world_series", "league": 4,
		"name": "SOLSTICE GT WORLD SERIES",
		"short_code": "W-GP",
		"subtitle": "3-RACE WORKS CHAMPIONSHIP (MIN PI 840) • +30,000 CR",
		"format": EventFormat.CHAMPIONSHIP,
		"track_id": 1, "series_tracks": [1, 10, 11], "laps": 3,
		"reg": {"min_pi": 840},
		"rival_base_pi": 825,
		"rival_levels": {"engine": 3, "aero": 4, "chassis": 3, "nitro": 4},
		"rival_pace": 0.996,
		"purses": [18000, 12500, 8800, 5400, 3800, 2600],
		"series_bonus": [30000, 19000, 12000],
		"first_medal_bonus": 15000,
	},
]

const CAREER_CLASS_NAMES: Array[String] = [
	"SUNDAY LEAGUE",
	"CLUBMAN & STREET",
	"SPECIAL EVENTS",
	"PRO GT & TURBO",
	"EXTREME & WORKS",
]


static func make_empty_car_build() -> Dictionary:
	return {
		"owned_levels": {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0},
		"equipped_levels": {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0},
		"paint_id": 0,
		"underglow_id": 0,
	}


static func make_default_state() -> Dictionary:
	return {
		"credits": STARTING_CREDITS,
		"total_earned": STARTING_CREDITS,
		"active_car_id": CarCatalog.STARTER_CAR_ID,
		"owned_cars": [CarCatalog.STARTER_CAR_ID],
		"car_builds": {str(CarCatalog.STARTER_CAR_ID): make_empty_car_build()},
		"owned_levels": {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0},
		"equipped_levels": {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0},
		"paint_id": 0,
		"owned_paints": [0],
		"underglow_id": 0,
		"owned_underglows": [0],
		"event_medals": {}, # str(event_id) -> best finish/medal (1=GOLD, 2=SILVER, 3=BRONZE, 4..6=FINISHED)
		"stage_places": {}, # Legacy v3 per-track career finishes
	}


static func _sanitize_single_build(raw_b: Variant) -> Dictionary:
	var b := make_empty_car_build()
	if not (raw_b is Dictionary):
		return b
	var d: Dictionary = raw_b
	var ol: Variant = d.get("owned_levels", {})
	var el: Variant = d.get("equipped_levels", {})
	for k in UPGRADE_KEYS:
		var ov := clampi(int((ol as Dictionary).get(k, 0)) if (ol is Dictionary) else 0, 0, MAX_LEVEL)
		var ev := clampi(int((el as Dictionary).get(k, ov)) if (el is Dictionary) else ov, 0, ov)
		(b["owned_levels"] as Dictionary)[k] = ov
		(b["equipped_levels"] as Dictionary)[k] = ev
	b["paint_id"] = clampi(int(d.get("paint_id", 0)), 0, PAINT_FINISHES.size() - 1)
	b["underglow_id"] = clampi(int(d.get("underglow_id", 0)), 0, UNDERGLOW_PRESETS.size() - 1)
	if d.get("pre_restrictor_levels") is Dictionary:
		var pr_in: Dictionary = d["pre_restrictor_levels"]
		if not pr_in.is_empty():
			var pr_out := {}
			for k in UPGRADE_KEYS:
				pr_out[k] = clampi(int(pr_in.get(k, 0)), 0, int((b["owned_levels"] as Dictionary)[k]))
			b["pre_restrictor_levels"] = pr_out
	return b


static func sanitize_state(raw: Variant) -> Dictionary:
	var st := make_default_state()
	if not (raw is Dictionary):
		return st
	var d: Dictionary = raw
	st["credits"] = maxi(0, int(d.get("credits", STARTING_CREDITS)))
	st["total_earned"] = maxi(int(st["credits"]), int(d.get("total_earned", STARTING_CREDITS)))

	var ol: Variant = d.get("owned_levels", {})
	var el: Variant = d.get("equipped_levels", {})
	for k in UPGRADE_KEYS:
		var ov := clampi(int((ol as Dictionary).get(k, 0)) if (ol is Dictionary) else 0, 0, MAX_LEVEL)
		var ev := clampi(int((el as Dictionary).get(k, ov)) if (el is Dictionary) else ov, 0, ov)
		(st["owned_levels"] as Dictionary)[k] = ov
		(st["equipped_levels"] as Dictionary)[k] = ev

	if d.get("owned_paints") is Array:
		var op: Array = []
		for v in (d["owned_paints"] as Array):
			var pid := clampi(int(v), 0, PAINT_FINISHES.size() - 1)
			if not op.has(pid):
				op.append(pid)
		if not op.has(0):
			op.push_front(0)
		st["owned_paints"] = op
	var sel_p := clampi(int(d.get("paint_id", 0)), 0, PAINT_FINISHES.size() - 1)
	st["paint_id"] = sel_p if (st["owned_paints"] as Array).has(sel_p) else 0

	if d.get("owned_underglows") is Array:
		var ou: Array = []
		for v in (d["owned_underglows"] as Array):
			var uid := clampi(int(v), 0, UNDERGLOW_PRESETS.size() - 1)
			if not ou.has(uid):
				ou.append(uid)
		if not ou.has(0):
			ou.push_front(0)
		st["owned_underglows"] = ou
	var sel_u := clampi(int(d.get("underglow_id", 0)), 0, UNDERGLOW_PRESETS.size() - 1)
	st["underglow_id"] = sel_u if (st["owned_underglows"] as Array).has(sel_u) else 0

	# Owned Garage Cars & Per-Car Tuning Builds (seamless v4 -> v5 Dealership migration!)
	var oc: Array = []
	if d.get("owned_cars") is Array:
		for cv in (d["owned_cars"] as Array):
			var cid := clampi(int(cv), 0, CarCatalog.CAR_COUNT - 1)
			if not oc.has(cid):
				oc.append(cid)
	if not oc.has(CarCatalog.STARTER_CAR_ID):
		oc.push_front(CarCatalog.STARTER_CAR_ID)
	st["owned_cars"] = oc

	var act_car := clampi(int(d.get("active_car_id", CarCatalog.STARTER_CAR_ID)), 0, CarCatalog.CAR_COUNT - 1)
	if not oc.has(act_car):
		act_car = CarCatalog.STARTER_CAR_ID
	st["active_car_id"] = act_car

	var cb_out: Dictionary = {}
	if d.get("car_builds") is Dictionary:
		var cb_in: Dictionary = d["car_builds"]
		for k in cb_in.keys():
			var cid_k := int(str(k))
			if cid_k >= 0 and cid_k < CarCatalog.CAR_COUNT:
				cb_out[str(cid_k)] = _sanitize_single_build(cb_in[k])
	# If migrating from a v4 save without `car_builds`, preserve top-level upgrades on active_car_id!
	if not cb_out.has(str(act_car)):
		cb_out[str(act_car)] = {
			"owned_levels": (st["owned_levels"] as Dictionary).duplicate(),
			"equipped_levels": (st["equipped_levels"] as Dictionary).duplicate(),
			"paint_id": int(st["paint_id"]),
			"underglow_id": int(st["underglow_id"]),
		}
	for owned_cid_v in oc:
		var oc_key := str(int(owned_cid_v))
		if not cb_out.has(oc_key):
			cb_out[oc_key] = make_empty_car_build()
	st["car_builds"] = cb_out

	var cur_b: Dictionary = cb_out[str(act_car)]
	st["owned_levels"] = (cur_b["owned_levels"] as Dictionary).duplicate()
	st["equipped_levels"] = (cur_b["equipped_levels"] as Dictionary).duplicate()
	st["paint_id"] = int(cur_b["paint_id"]) if (st["owned_paints"] as Array).has(int(cur_b["paint_id"])) else 0
	st["underglow_id"] = int(cur_b["underglow_id"]) if (st["owned_underglows"] as Array).has(int(cur_b["underglow_id"])) else 0

	if d.get("stage_places") is Dictionary:
		var sp_out: Dictionary = {}
		var sp_in: Dictionary = d["stage_places"]
		for k in sp_in.keys():
			var plc := int(sp_in[k])
			if plc >= 1 and plc <= 6:
				sp_out[str(k)] = plc
		st["stage_places"] = sp_out

	if d.get("event_medals") is Dictionary:
		var em_out: Dictionary = {}
		var em_in: Dictionary = d["event_medals"]
		for k in em_in.keys():
			var eid := int(str(k))
			var plc := int(em_in[k])
			if eid >= 0 and eid < TOTAL_EVENTS and plc >= 1 and plc <= 6:
				em_out[str(eid)] = plc
		st["event_medals"] = em_out

	# Seamless v3 -> v4 save migration: map legacy `stage_places` onto initial Career events
	var em_cur: Dictionary = st["event_medals"]
	var sp_cur: Dictionary = st["stage_places"]
	if em_cur.is_empty() and not sp_cur.is_empty():
		for ev in CAREER_EVENTS:
			var tid_str := str(int(ev["track_id"]))
			if int(ev["format"]) == EventFormat.STANDARD_CUP and sp_cur.has(tid_str):
				em_cur[str(int(ev["id"]))] = int(sp_cur[tid_str])

	return st


# ==============================================================================
# Dealership Ownership, Per-Car Garage Builds, League Unlocks & GT Regulations
# ==============================================================================

static func is_car_owned(career: Dictionary, car_id: int) -> bool:
	var cid := posmod(car_id, CarCatalog.CAR_COUNT)
	if cid == CarCatalog.STARTER_CAR_ID:
		return true
	var oc: Variant = career.get("owned_cars", [CarCatalog.STARTER_CAR_ID])
	return (oc is Array) and (oc as Array).has(cid)


static func get_owned_car_ids(career: Dictionary) -> Array[int]:
	var out: Array[int] = []
	for cid in range(CarCatalog.CAR_COUNT):
		if is_car_owned(career, cid):
			out.append(cid)
	if out.is_empty():
		out.append(CarCatalog.STARTER_CAR_ID)
	return out


static func sync_active_build_to_garage(career: Dictionary) -> void:
	var act := clampi(int(career.get("active_car_id", CarCatalog.STARTER_CAR_ID)), 0, CarCatalog.CAR_COUNT - 1)
	if not (career.get("car_builds") is Dictionary):
		career["car_builds"] = {}
	var cb: Dictionary = career["car_builds"]
	var prev_pr: Variant = null
	if cb.get(str(act)) is Dictionary and (cb[str(act)] as Dictionary).get("pre_restrictor_levels") is Dictionary:
		prev_pr = ((cb[str(act)] as Dictionary)["pre_restrictor_levels"] as Dictionary).duplicate()
	var updated := {
		"owned_levels": (career.get("owned_levels", {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0}) as Dictionary).duplicate(),
		"equipped_levels": (career.get("equipped_levels", {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0}) as Dictionary).duplicate(),
		"paint_id": int(career.get("paint_id", 0)),
		"underglow_id": int(career.get("underglow_id", 0)),
	}
	if prev_pr is Dictionary and not (prev_pr as Dictionary).is_empty():
		updated["pre_restrictor_levels"] = prev_pr
	cb[str(act)] = updated


static func clear_active_pre_restrictor(career: Dictionary) -> void:
	var act := clampi(int(career.get("active_car_id", CarCatalog.STARTER_CAR_ID)), 0, CarCatalog.CAR_COUNT - 1)
	if career.get("car_builds") is Dictionary:
		var cb: Dictionary = career["car_builds"]
		if cb.get(str(act)) is Dictionary:
			(cb[str(act)] as Dictionary).erase("pre_restrictor_levels")


static func restore_unrestricted_build_if_applicable(career: Dictionary, target_event_id: int = -1) -> bool:
	sync_active_build_to_garage(career)
	var act := clampi(int(career.get("active_car_id", CarCatalog.STARTER_CAR_ID)), 0, CarCatalog.CAR_COUNT - 1)
	if not (career.get("car_builds") is Dictionary):
		return false
	var cb: Dictionary = career["car_builds"]
	if not (cb.get(str(act)) is Dictionary):
		return false
	var b: Dictionary = cb[str(act)]
	if not (b.get("pre_restrictor_levels") is Dictionary):
		return false
	var pre_r: Dictionary = b["pre_restrictor_levels"]
	if pre_r.is_empty():
		return false

	if target_event_id >= 0:
		var reg: Dictionary = get_event(target_event_id).get("reg", {})
		if reg.has("max_pi"):
			# Only restore if the saved full-power build fits inside this new event's max_pi!
			if int(compute_stats(pre_r, act)["pi"]) > int(reg["max_pi"]):
				return false

	var owned: Dictionary = career["owned_levels"]
	var eq: Dictionary = career["equipped_levels"]
	var changed := false
	for k in UPGRADE_KEYS:
		var restored_lv := clampi(int(pre_r.get(k, int(eq.get(k, 0)))), 0, int(owned.get(k, 0)))
		if int(eq.get(k, 0)) != restored_lv:
			eq[k] = restored_lv
			changed = true
	b.erase("pre_restrictor_levels")
	sync_active_build_to_garage(career)
	return changed


static func get_dynamic_upgrade_copy(car_id: int, uk: String, shown_lv: int) -> Dictionary:
	var cid := posmod(car_id, CarCatalog.CAR_COUNT)
	var lv := clampi(shown_lv, 0, MAX_LEVEL)
	var tree: Dictionary = UPGRADE_TREES[uk]
	var tier_s := str((tree["tiers"] as Array)[lv])
	var perf_s := str((tree["perf_desc"] as Array)[lv])
	var vis_s := str((tree["visual_desc"] as Array)[lv])

	if uk == "engine":
		var cspec := CarCatalog.get_car(cid)
		var stock_kmh := roundi(float(cspec["base_top_speed"]) * 3.6)
		var lv_kmh := roundi((float(cspec["base_top_speed"]) + float(lv) * 2.45) * 3.6)
		var lv_rpm := roundi(float(cspec["redline_rpm"]) + float(lv) * 185.0)
		if lv == 0:
			tier_s = "STAGE 0 // STOCK " + str(cspec["engine_spec"])
			perf_s = "%d KM/H Natural Top • %d RPM Redline" % [lv_kmh, lv_rpm]
			vis_s = "Factory %s Powertrain Bay" % str(cspec["drivetrain"])
		elif lv == 4:
			tier_s = str(cspec.get("works_engine_title", tier_s))
			perf_s = "%d KM/H Natural Top • +30%% Torque (%d RPM)" % [lv_kmh, lv_rpm]
		else:
			perf_s = "%d KM/H Top (+%d KM/H) • +%.1f%% Acceleration" % [lv_kmh, lv_kmh - stock_kmh, float(lv) * 7.5]

	return {
		"tier": tier_s,
		"perf": perf_s,
		"vis": vis_s,
	}


static func get_car_build(career: Dictionary, car_id: int) -> Dictionary:
	sync_active_build_to_garage(career)
	var cid := posmod(car_id, CarCatalog.CAR_COUNT)
	var cb: Dictionary = career.get("car_builds", {})
	if cb.get(str(cid)) is Dictionary:
		return _sanitize_single_build(cb[str(cid)])
	return make_empty_car_build()


static func select_active_car(career: Dictionary, car_id: int) -> bool:
	var cid := posmod(car_id, CarCatalog.CAR_COUNT)
	if not is_car_owned(career, cid):
		return false
	sync_active_build_to_garage(career)
	career["active_car_id"] = cid
	var cb: Dictionary = career["car_builds"]
	if not (cb.get(str(cid)) is Dictionary):
		cb[str(cid)] = make_empty_car_build()
	var b := _sanitize_single_build(cb[str(cid)])
	cb[str(cid)] = b
	career["owned_levels"] = (b["owned_levels"] as Dictionary).duplicate()
	career["equipped_levels"] = (b["equipped_levels"] as Dictionary).duplicate()
	career["paint_id"] = int(b["paint_id"])
	career["underglow_id"] = int(b["underglow_id"])
	return true


static func unlock_and_select_car(career: Dictionary, car_id: int) -> void:
	var cid := posmod(car_id, CarCatalog.CAR_COUNT)
	sync_active_build_to_garage(career)
	if not (career.get("owned_cars") is Array):
		career["owned_cars"] = [CarCatalog.STARTER_CAR_ID]
	var oc: Array = career["owned_cars"]
	if not oc.has(cid):
		oc.append(cid)
		oc.sort()
	if not (career.get("car_builds") is Dictionary):
		career["car_builds"] = {}
	var cb: Dictionary = career["car_builds"]
	if not (cb.get(str(cid)) is Dictionary):
		cb[str(cid)] = make_empty_car_build()
	select_active_car(career, cid)

static func get_event(event_id: int) -> Dictionary:
	return CAREER_EVENTS[clampi(event_id, 0, TOTAL_EVENTS - 1)]


static func get_league(league_id: int) -> Dictionary:
	return LEAGUES[clampi(league_id, 0, LEAGUE_COUNT - 1)]


static func get_league_event_ids(league_id: int) -> Array[int]:
	var lid := clampi(league_id, 0, LEAGUE_COUNT - 1)
	var base := lid * EVENTS_PER_LEAGUE
	var ids: Array[int] = [base, base + 1, base + 2, base + 3]
	return ids


static func format_badge(fmt: int) -> String:
	return str(FORMAT_BADGES.get(fmt, "GT EVENT"))


static func medal_label(place: int) -> String:
	match place:
		1: return "GOLD"
		2: return "SILVER"
		3: return "BRONZE"
		_: return ""


static func get_event_best_place(career: Dictionary, event_id: int) -> int:
	var em: Dictionary = career.get("event_medals", {})
	return int(em.get(str(clampi(event_id, 0, TOTAL_EVENTS - 1)), 0))


static func count_league_medals(career: Dictionary, league_id: int) -> int:
	var cnt := 0
	for eid in get_league_event_ids(league_id):
		var plc := get_event_best_place(career, eid)
		if plc >= 1 and plc <= 3:
			cnt += 1
	return cnt


static func count_league_golds(career: Dictionary, league_id: int) -> int:
	var cnt := 0
	for eid in get_league_event_ids(league_id):
		if get_event_best_place(career, eid) == 1:
			cnt += 1
	return cnt


static func total_career_medals(career: Dictionary) -> int:
	var cnt := 0
	for eid in range(TOTAL_EVENTS):
		var plc := get_event_best_place(career, eid)
		if plc >= 1 and plc <= 3:
			cnt += 1
	return cnt


static func total_career_podiums(career: Dictionary) -> int:
	return total_career_medals(career)


static func total_career_wins(career: Dictionary) -> int:
	var cnt := 0
	for eid in range(TOTAL_EVENTS):
		if get_event_best_place(career, eid) == 1:
			cnt += 1
	return cnt


static func is_league_unlocked(career: Dictionary, league_id: int) -> bool:
	var lid := clampi(league_id, 0, LEAGUE_COUNT - 1)
	var req := int(LEAGUES[lid]["req_medals"])
	return total_career_medals(career) >= req


static func is_event_unlocked(career: Dictionary, event_id: int) -> bool:
	var ev := get_event(event_id)
	return is_league_unlocked(career, int(ev["league"]))


static func league_unlock_requirement_text(career: Dictionary, league_id: int) -> String:
	var lid := clampi(league_id, 0, LEAGUE_COUNT - 1)
	var req := int(LEAGUES[lid]["req_medals"])
	var have := total_career_medals(career)
	if have >= req:
		return ""
	return "EARN %d CAREER MEDALS TO UNLOCK %s (HAVE %d/%d)" % [
		req, str(LEAGUES[lid]["name"]), have, req
	]


static func describe_event_regulation(event_id: int) -> String:
	var ev := get_event(event_id)
	var reg: Dictionary = ev.get("reg", {})
	if reg.is_empty():
		return "OPEN ENTRY"
	var parts: Array[String] = []
	if reg.has("req_livery"):
		var rl := clampi(int(reg["req_livery"]), 0, CarCatalog.CAR_COUNT - 1)
		var r_car := CarCatalog.get_car(rl)
		parts.append("ONE-MAKE: #%s %s" % [str(r_car["num"]), str(r_car["short_name"])])
	if reg.has("max_pi"):
		parts.append("MAX PI %d" % int(reg["max_pi"]))
	if reg.has("min_pi"):
		parts.append("MIN PI %d" % int(reg["min_pi"]))
	if reg.get("min_upg") is Dictionary:
		var mu: Dictionary = reg["min_upg"]
		for k in UPGRADE_KEYS:
			if mu.has(k):
				var req_lv := int(mu[k])
				var short_nm := str((UPGRADE_TREES[k] as Dictionary)["short"])
				parts.append("REQ %s STAGE %d+" % [short_nm, req_lv])
	return " • ".join(parts) if not parts.is_empty() else "OPEN ENTRY"


static func check_event_regulation(event_id: int, career: Dictionary, livery_id: int, nintendo_glyphs: bool = false) -> Dictionary:
	sync_active_build_to_garage(career)
	var ev := get_event(event_id)
	var reg: Dictionary = ev.get("reg", {})
	var reg_desc := describe_event_regulation(event_id)
	var cur_liv := posmod(livery_id, CarCatalog.CAR_COUNT)
	var g_ok := InputSetup.glyph("confirm", nintendo_glyphs)
	var g_shop := InputSetup.glyph("garage", nintendo_glyphs)
	var g_deal := InputSetup.glyph("dealer", nintendo_glyphs)

	# 0. In Career Mode, the driver must OWN the car they're bringing (or the One-Make required car)!
	if reg.has("req_livery"):
		var rl := clampi(int(reg["req_livery"]), 0, CarCatalog.CAR_COUNT - 1)
		var r_car := CarCatalog.get_car(rl)
		if not is_car_owned(career, rl):
			return {
				"ok": false,
				"reg_text": reg_desc,
				"fail_reason": "BUY #%s %s (%s) IN CAR DEALERSHIP %s!" % [
					str(r_car["num"]), str(r_car["short_name"]), format_credits(int(r_car["price"])), g_deal
				],
				"can_autofit": false,
			}
		if cur_liv != rl:
			return {
				"ok": false,
				"reg_text": reg_desc,
				"fail_reason": "ONE-MAKE: #%s %s REQUIRED — PRESS %s AGAIN TO SWITCH CAR!" % [
					str(r_car["num"]), str(r_car["short_name"]), g_ok
				],
				"can_autofit": true,
			}
	elif not is_car_owned(career, cur_liv):
		var u_car := CarCatalog.get_car(cur_liv)
		return {
			"ok": false,
			"reg_text": reg_desc,
			"fail_reason": "CAR UNOWNED — BUY #%s %s IN DEALERSHIP %s (OR PRESS %s FOR GARAGE CAR)!" % [
				str(u_car["num"]), str(u_car["short_name"]), g_deal, g_ok
			],
			"can_autofit": true,
		}

	if reg.is_empty():
		return {"ok": true, "reg_text": reg_desc, "fail_reason": "", "can_autofit": false}

	var b_cur := get_car_build(career, cur_liv)
	var eq: Dictionary = b_cur["equipped_levels"]
	var owned: Dictionary = b_cur["owned_levels"]
	var stats := compute_stats(eq, cur_liv)
	var cur_pi := int(stats["pi"])

	# 1. Required minimum upgrade stages
	if reg.get("min_upg") is Dictionary:
		var mu: Dictionary = reg["min_upg"]
		for k in UPGRADE_KEYS:
			if mu.has(k):
				var req_lv := int(mu[k])
				if int(eq.get(k, 0)) < req_lv:
					var short_nm := str((UPGRADE_TREES[k] as Dictionary)["short"])
					if int(owned.get(k, 0)) >= req_lv:
						return {
							"ok": false,
							"reg_text": reg_desc,
							"fail_reason": "EQUIP %s STAGE %d+ — PRESS %s AGAIN TO AUTO-FIT!" % [short_nm, req_lv, g_ok],
							"can_autofit": true,
						}
					return {
						"ok": false,
						"reg_text": reg_desc,
						"fail_reason": "REGULATION: INSTALL %s STAGE %d+ IN TUNING SHOP %s!" % [short_nm, req_lv, g_shop],
						"can_autofit": false,
					}

	if reg.has("min_pi") and cur_pi < int(reg["min_pi"]):
		var max_owned_pi := int(compute_stats(owned, cur_liv)["pi"])
		if max_owned_pi >= int(reg["min_pi"]):
			return {
				"ok": false,
				"reg_text": reg_desc,
				"fail_reason": "CAR DETUNED (PI %d < %d) — PRESS %s AGAIN TO AUTO-FIT!" % [cur_pi, int(reg["min_pi"]), g_ok],
				"can_autofit": true,
			}
		return {
			"ok": false,
			"reg_text": reg_desc,
			"fail_reason": "NEED MIN PI %d (HAVE PI %d) — TUNE %s OR BUY FASTER CAR %s!" % [int(reg["min_pi"]), cur_pi, g_shop, g_deal],
			"can_autofit": false,
		}

	if reg.has("max_pi") and cur_pi > int(reg["max_pi"]):
		var min_possible_pi := int(compute_stats({"engine": 0, "aero": 0, "chassis": 0, "nitro": 0}, cur_liv)["pi"])
		if min_possible_pi > int(reg["max_pi"]):
			# Current exotic's stock PI exceeds Street cap; check if player owns a street-eligible car in Garage!
			for oc_id in get_owned_car_ids(career):
				if int(compute_stats({"engine": 0, "aero": 0, "chassis": 0, "nitro": 0}, oc_id)["pi"]) <= int(reg["max_pi"]):
					var s_car := CarCatalog.get_car(oc_id)
					return {
						"ok": false,
						"reg_text": reg_desc,
						"fail_reason": "EXOTIC OVER MAX PI %d — PRESS %s AGAIN TO SWITCH TO #%s %s!" % [
							int(reg["max_pi"]), g_ok, str(s_car["num"]), str(s_car["short_name"])
						],
						"can_autofit": true,
					}
			return {
				"ok": false,
				"reg_text": reg_desc,
				"fail_reason": "CAR BASE PI %d EXCEEDS MAX PI %d — BUY STREET CAR IN DEALERSHIP %s!" % [min_possible_pi, int(reg["max_pi"]), g_deal],
				"can_autofit": false,
			}
		return {
			"ok": false,
			"reg_text": reg_desc,
			"fail_reason": "OVER LIMIT (PI %d > MAX %d) — PRESS %s AGAIN TO AUTO-RESTRICTOR!" % [cur_pi, int(reg["max_pi"]), g_ok],
			"can_autofit": true,
		}

	return {"ok": true, "reg_text": reg_desc, "fail_reason": "", "can_autofit": false}


static func autofit_for_event(event_id: int, career: Dictionary, cur_livery_id: int, nintendo_glyphs: bool = false) -> Dictionary:
	sync_active_build_to_garage(career)
	var ev := get_event(event_id)
	var reg: Dictionary = ev.get("reg", {})
	var new_liv := posmod(cur_livery_id, CarCatalog.CAR_COUNT)
	var actions: Array[String] = []

	if reg.has("req_livery"):
		var rl := clampi(int(reg["req_livery"]), 0, CarCatalog.CAR_COUNT - 1)
		if is_car_owned(career, rl) and new_liv != rl:
			new_liv = rl
			var liv := CarCatalog.get_car(rl)
			actions.append("SWITCHED TO #%s %s" % [str(liv["num"]), str(liv["name"])])
	elif not is_car_owned(career, new_liv):
		new_liv = clampi(int(career.get("active_car_id", CarCatalog.STARTER_CAR_ID)), 0, CarCatalog.CAR_COUNT - 1)
		var aliv := CarCatalog.get_car(new_liv)
		actions.append("SELECTED OWNED #%s %s" % [str(aliv["num"]), str(aliv["name"])])

	if reg.has("max_pi"):
		var cap0 := int(reg["max_pi"])
		if int(compute_stats({"engine": 0, "aero": 0, "chassis": 0, "nitro": 0}, new_liv)["pi"]) > cap0:
			for oc_id in get_owned_car_ids(career):
				if int(compute_stats({"engine": 0, "aero": 0, "chassis": 0, "nitro": 0}, oc_id)["pi"]) <= cap0:
					new_liv = oc_id
					var sc := CarCatalog.get_car(oc_id)
					actions.append("SWITCHED TO #%s %s" % [str(sc["num"]), str(sc["short_name"])])
					break

	select_active_car(career, new_liv)
	var eq: Dictionary = career["equipped_levels"]
	var owned: Dictionary = career["owned_levels"]

	if reg.get("min_upg") is Dictionary:
		var mu: Dictionary = reg["min_upg"]
		for k in UPGRADE_KEYS:
			if mu.has(k):
				var req_lv := int(mu[k])
				if int(owned.get(k, 0)) >= req_lv and int(eq.get(k, 0)) < req_lv:
					eq[k] = req_lv
					actions.append("EQUIPPED %s LV%d" % [k.to_upper(), req_lv])

	if reg.has("min_pi"):
		var min_pi := int(reg["min_pi"])
		if int(compute_stats(eq, new_liv)["pi"]) < min_pi:
			for k in UPGRADE_KEYS:
				eq[k] = int(owned.get(k, 0))
			actions.append("RESTORED FULL PI %d" % int(compute_stats(eq, new_liv)["pi"]))

	if reg.has("max_pi"):
		var cap := int(reg["max_pi"])
		var cb_map: Dictionary = career.get("car_builds", {})
		var b_entry: Dictionary = cb_map.get(str(new_liv), {}) if (cb_map.get(str(new_liv)) is Dictionary) else {}
		if b_entry.get("pre_restrictor_levels") is Dictionary:
			var prev_full: Dictionary = b_entry["pre_restrictor_levels"]
			for k in UPGRADE_KEYS:
				eq[k] = clampi(int(prev_full.get(k, int(eq.get(k, 0)))), 0, int(owned.get(k, 0)))
		if int(compute_stats(eq, new_liv)["pi"]) > cap:
			if not (b_entry.get("pre_restrictor_levels") is Dictionary):
				b_entry["pre_restrictor_levels"] = eq.duplicate()
				cb_map[str(new_liv)] = b_entry
			var guard := 0
			while int(compute_stats(eq, new_liv)["pi"]) > cap and guard < 20:
				guard += 1
				var best_k := ""
				var best_lv := 0
				for k in UPGRADE_KEYS:
					var lv := int(eq.get(k, 0))
					if lv > best_lv:
						best_lv = lv
						best_k = k
				if best_k.is_empty():
					break
				eq[best_k] = best_lv - 1
			actions.append("AUTO-RESTRICTOR PI %d" % int(compute_stats(eq, new_liv)["pi"]))

	sync_active_build_to_garage(career)
	var post := check_event_regulation(event_id, career, new_liv, nintendo_glyphs)
	return {
		"ok": bool(post["ok"]),
		"livery_id": new_liv,
		"notice": " • ".join(actions) if not actions.is_empty() else "",
	}


# ==============================================================================
# Legacy Compatibility Wrappers + Dyno Stats & Event Prize Purse Calculator
# ==============================================================================

static func is_stage_unlocked(career: Dictionary, track_id: int) -> bool:
	var lid := clampi(track_id / 4, 0, 2) * 2
	return is_league_unlocked(career, mini(lid, LEAGUE_COUNT - 1))


static func get_career_rival_spec(track_id: int) -> Dictionary:
	var tid := clampi(track_id, 0, 11)
	for ev in CAREER_EVENTS:
		if int(ev["track_id"]) == tid:
			return {
				"levels": (ev["rival_levels"] as Dictionary).duplicate(),
				"pace_scale": float(ev["rival_pace"]),
				"label": format_badge(int(ev["format"])),
			}
	return {
		"levels": {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0},
		"pace_scale": 0.965,
		"label": "SUNDAY CUP",
	}


static func compute_stats(levels: Dictionary, car_id: int = 2) -> Dictionary:
	var cid := posmod(car_id, CarCatalog.CAR_COUNT)
	var cspec := CarCatalog.get_car(cid)
	var eng := clampi(int(levels.get("engine", 0)), 0, MAX_LEVEL)
	var aer := clampi(int(levels.get("aero", 0)), 0, MAX_LEVEL)
	var cha := clampi(int(levels.get("chassis", 0)), 0, MAX_LEVEL)
	var nit := clampi(int(levels.get("nitro", 0)), 0, MAX_LEVEL)

	var base_pi := int(cspec.get("base_pi", 540))
	var pi := base_pi + eng * 28 + aer * 22 + cha * 22 + nit * 23
	var max_pi := base_pi + 4 * (28 + 22 + 22 + 23)
	var cls_tag := "C-TOUGE"
	if pi >= 960:
		cls_tag = "X-PROTO"
	elif pi >= 830:
		cls_tag = "S+ WORKS"
	elif pi >= 700:
		cls_tag = "S-SPEC"
	elif pi >= 575:
		cls_tag = "A-SPEC"
	elif pi >= 480:
		cls_tag = "B-SPEC"

	var base_spd := float(cspec.get("base_top_speed", CarPhysics.BASE_TOP_SPEED))
	var top_kmh := roundi((base_spd + float(eng) * 2.45) * 3.6)
	var boost_kmh := roundi((base_spd + float(eng) * 2.45 + CarPhysics.BOOST_EXTRA_SPEED + float(nit) * 1.25) * 3.6)
	var redline_rpm := roundi(float(cspec.get("redline_rpm", 8200.0)) + float(eng) * 185.0)

	var tq_m := float(cspec.get("torque_mult", 1.0)) * (1.0 + float(eng) * 0.075)
	var gr_m := float(cspec.get("grip_mult", 1.0)) * (1.0 + float(aer) * 0.065)
	var ti_m := float(cspec.get("turn_in_mult", 1.0)) * (1.0 + float(cha) * 0.085)
	var br_m := float(cspec.get("brake_mult", 1.0)) * (1.0 + float(cha) * 0.065)
	var nc_m := float(cspec.get("drift_charge_mult", 1.0)) * (1.0 + float(nit) * 0.11)

	return {
		"pi": pi,
		"max_pi": max_pi,
		"class_tag": cls_tag,
		"top_kmh": top_kmh,
		"boost_kmh": boost_kmh,
		"redline_rpm": redline_rpm,
		"speed": clampf((float(top_kmh) - 208.0) / 118.0, 0.12, 1.0),
		"accel": clampf((tq_m - 0.72) / 0.96 + float(cha) * 0.015, 0.12, 1.0),
		"handling": clampf(((gr_m * 0.72 + ti_m * 0.28) - 0.76) / 0.88, 0.12, 1.0),
		"braking": clampf(((br_m * 0.65 + ti_m * 0.35) - 0.74) / 0.90, 0.12, 1.0),
		"nitro": clampf((nc_m - 0.76) / 0.92, 0.12, 1.0),
	}


static func compute_event_payout(
	event_id: int,
	place: int,
	drift_score: int,
	is_new_lap_record: bool,
	is_first_medal: bool,
	series_rank: int = 0
) -> Dictionary:
	var ev := get_event(event_id)
	var purses: Array = ev["purses"]
	var idx := clampi(place - 1, 0, purses.size() - 1)
	var base_cr := int(purses[idx])
	var drift_cr := mini(3600, roundi(float(maxi(0, drift_score)) * 0.12))
	var rec_cr := 1000 if is_new_lap_record else 0
	var milestone_cr := int(ev.get("first_medal_bonus", 2500)) if is_first_medal else 0

	var series_cr := 0
	if series_rank >= 1 and series_rank <= 3 and ev.get("series_bonus") is Array:
		var sb: Array = ev["series_bonus"]
		series_cr = int(sb[series_rank - 1])

	var total_cr := base_cr + drift_cr + rec_cr + milestone_cr + series_cr
	return {
		"base_cr": base_cr,
		"drift_cr": drift_cr,
		"record_cr": rec_cr,
		"milestone_cr": milestone_cr,
		"series_cr": series_cr,
		"total_cr": total_cr,
	}


static func compute_race_payout(
	is_career_mode: bool,
	track_id: int,
	place: int,
	drift_score: int,
	is_new_lap_record: bool,
	is_first_career_podium: bool
) -> Dictionary:
	var cls := clampi(track_id / 4, 0, 2)
	var base_tables: Array = [
		[4500, 3200, 2300, 1500, 1100, 800],
		[8200, 5800, 4200, 2600, 1900, 1400],
		[14000, 10000, 7200, 4500, 3200, 2400],
	]
	var tbl: Array = base_tables[cls]
	var idx := clampi(place - 1, 0, 5)
	var mode_mult := 1.0 if is_career_mode else 0.45
	var base_cr := roundi(float(tbl[idx]) * mode_mult)
	var drift_cr := mini(3600, roundi(float(maxi(0, drift_score)) * 0.12))
	var rec_cr := 1000 if is_new_lap_record else 0
	var milestone_table: Array[int] = [2500, 4500, 8000]
	var milestone_cr := milestone_table[cls] if (is_career_mode and is_first_career_podium) else 0
	var total_cr := base_cr + drift_cr + rec_cr + milestone_cr

	return {
		"base_cr": base_cr,
		"drift_cr": drift_cr,
		"record_cr": rec_cr,
		"milestone_cr": milestone_cr,
		"series_cr": 0,
		"total_cr": total_cr,
	}


static func format_credits(cr: int) -> String:
	var neg := cr < 0
	var s := str(absi(cr))
	var out := ""
	var cnt := 0
	for i in range(s.length() - 1, -1, -1):
		if cnt > 0 and (cnt % 3 == 0):
			out = "," + out
		out = s[i] + out
		cnt += 1
	return ("-" if neg else "") + out + " CR"
