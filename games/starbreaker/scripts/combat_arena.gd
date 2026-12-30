class_name CombatArena
extends Node2D

## Flight simulation and native-resolution combat effects. Projectiles and
## focus markers render above explosions even when the 3D viewport scales.

signal sfx_requested(sfx_name: String, pitch: float)
signal explosion_triggered(pos: Vector2, radius: float, color: Color, is_major: bool)
signal hit_spark_triggered(pos: Vector2, color: Color, is_crit: bool)
signal pickup_collected(label: String, color: Color)
signal banner_requested(pos: Vector2, text: String, color: Color, size: int)
signal haptics_requested(duration_ms: int, strength: float)
signal camera_shake_requested(amount: float)
signal boss_warning_started(boss_name: String, boss_title: String)
signal sector_cleared(sector_num_1based: int, damage_taken: int, killed: int, spawned: int)
signal campaign_victory_triggered()
signal player_destroyed()
signal checkpoint_reached()

const C = preload("res://scripts/flight_catalog.gd")
const Evo = C.Evo
const Tech = C.Tech
var systems := FlightSystems.new()

func awaiting_choice() -> bool:
	return not refit_offers.is_empty() or not systems.routes.is_empty() or systems.market_open


const Module = GameData.Module
const CHRONO_SCALE := 0.30
const ENDLESS_WAVES := 7

const PLAY_W: float = 920.0
const PLAY_H: float = 960.0
# Magnify aircraft and incoming fire without cropping the flight corridor.
const FLIGHT_ZOOM := 1.20
const CROSSFIRE_WARMUP := 0.52

const MAX_PLAYER_BULLETS: int = 380
const MAX_ENEMY_BULLETS: int = 520
const MAX_MISSILES: int = 56
const MAX_SHARDS: int = 240

# Player Bullet Kinds
const PB_VULCAN: int = 0
const PB_VULCAN_HEAVY: int = 1
const PB_PLASMA_HELIX: int = 2
const PB_PLASMA_MORTAR: int = 3
const PB_RAIL_SLUG: int = 4
const PB_CHRONO_BLADE: int = 5
const PB_DRONE_BOLT: int = 6

# Enemy Bullet Kinds
const EB_ORB: int = 0
const EB_NEEDLE: int = 1
const EB_STAR: int = 2
const EB_HEAVY: int = 3

var bakery: AssetBakery
var lights: LightingRig
var use_3d_renderer: bool = false
var vfx_flare_tex: Texture2D
var vfx_orb_tex: Texture2D
var vfx_beam_tex: Texture2D

var arena_rect: Rect2 = Rect2(180.0, 0.0, PLAY_W, PLAY_H)
var is_active: bool = false
var game_mode: int = GameData.GameMode.CAMPAIGN

# Player runtime state & upgraded stats
var ship_type: int = GameData.ShipType.VALKYRIE
var weapon_type: int = GameData.WeaponType.VULCAN
var weapon_power: int = 1
var hyper_timer: float = 0.0

var player_pos: Vector2 = Vector2(640.0, 800.0)
var player_vel: Vector2 = Vector2.ZERO
var bank_tilt: float = 0.0
var is_focusing: bool = false

var max_hull: float = 110.0
var hull: float = 110.0
var max_shield: float = 45.0
var shield: float = 45.0
var shield_regen_rate: float = 7.5:
	get:
		return shield_regen_rate * (1.70 if refits.has(Module.RELAY) else 1.0) * (0.75 if refits.has(Module.AMPLIFIER) else 1.0)
var shield_regen_delay: float = 0.0
var shield_hit_flash: float = 0.0
var reflective_charges: int = 0

var move_speed: float = 520.0
var hitbox_radius: float = 5.5
var graze_radius: float = 42.0
var magnet_radius: float = 155.0
# Getters layer the two temporary modules over the Hangar stats. Clearing
# refits at a sector boundary removes their effects without rounding drift.
var damage_mult: float = 1.0:
	get:
		var surge := chrono_timer > 0.0 and refits.has(Module.SURGE)
		var scale := 3.0 if systems.daily == C.Daily.GLASS else (1.4 if systems.route == C.Route.RIFT else 1.0)
		return damage_mult * scale * (1.30 if refits.has(Module.AMPLIFIER) else 1.0) * (1.60 if surge else 1.0)
var fire_rate_mult: float = 1.0

var permanent_drones: int = 0
var drone_damage := 11.5
var temp_overclock_drones: int = 0
var temp_drone_timer: float = 0.0
var missile_count: int = 0:
	get:
		return missile_count + (3 if refits.has(Module.SEEKERS) else 0)
var missile_interval: float = 1.8
var _missile_cd: float = 0.8

var dash_cooldown_max: float = 1.75:
	get:
		return dash_cooldown_max * (0.55 if refits.has(Module.BREAKER) else 1.0)
var refits: Array[int] = []
var refit_offers: Array[int] = []
var chrono_timer := 0.0
var chrono_cd := 0.0
var chrono_duration: float:
	get:
		return (4.5 if refits.has(Module.STRETCH) else 3.0) + float(systems.frame == 3) + float(systems.perfect)
var chrono_recharge: float:
	get:
		var cooldown := 8.0 if refits.has(Module.RECHARGE) else 12.0
		if systems.has_tech(Tech.CLOCK):
			cooldown -= 2.0
		return cooldown * (0.5 if systems.daily == C.Daily.LORD else 1.0) * (0.5 if systems.perfect else 1.0)
var threat_time := 0.0
var drone_count: int:
	get:
		if systems.daily == C.Daily.DRONES:
			return 6
		return permanent_drones + temp_overclock_drones + (1 if refits.has(Module.WINGMAN) else 0)

var dash_cd: float = 0.0
var dash_timer: float = 0.0
var _dash_from := Vector2.ZERO
var _dash_swept := false
var dash_dir: Vector2 = Vector2.ZERO
var invuln_timer: float = 0.0

var overdrive_charge: float = 25.0 # 0..100
var overdrive_timer: float = 0.0
var overdrive_max_dur: float = 4.6
var _supernova_tick: float = 0.0

# Scoring, Multiplier Chain & Sector Telemetry
var score: int = 0
var run_shards_collected: int = 0
var chain_mult: float = 1.0
var chain_timer: float = 0.0
var combo_kills: int = 0
var total_run_kills: int = 0

var sector_index: int = 0
var wave_index: int = 0
var wave_timer: float = 0.0
var next_wave_delay: float = 1.0
var sector_damage_taken: int = 0
var sector_enemies_killed: int = 0
var sector_enemies_spawned: int = 0
var boss_rush_stage: int = 0
var endless_cycle: int = 0

# Difficulty Preset, Live Adaptive Dynamic Rank & Anti-Frustration Pity State
var difficulty_level: int = GameData.Difficulty.VANGUARD
var _pilot: bool:
	get:
		return difficulty_level == GameData.Difficulty.PILOT
var dynamic_rank: float = 1.00 # Smoothly adapts in [0.84, 1.14] based on live combat survival & mastery
var _retry_assist_offset: float = 0.0
var _mercy_repair_pity: float = 0.0
var _mercy_drops_this_sector: int = 0
var _last_supply_wave := 0
var _reinforced := false
var _wave_in_progress := false
var emergency_saves_used: int = 0

var _fire_cd: float = 0.0
var _drone_fire_cd: float = 0.0
var _laser_sound_cd: float = 0.0
var _anim_time: float = 0.0
var _hitstop_timer: float = 0.0
var _daily_checkpoint := {}
var _sector_clear_freeze: float = 0.0

# Active Tactical Power-Up Buff Timers & Field Constructs
var glaive_timer: float = 0.0
var cryo_slow_timer: float = 0.0
var swarm_pod_timer: float = 0.0
var holo_decoy_timer: float = 0.0
var holo_decoy_pos: Vector2 = Vector2.ZERO
var nano_regen_timer: float = 0.0
var _swarm_burst_cd: float = 0.0
var _holo_fire_cd: float = 0.0
var _glaive_spark_cd: float = 0.0
var _player_vortices: Array[Dictionary] = []

# Active Continuous Laser Beams & Lightning Bolts (rendered for 1..N frames)
var _active_lasers: Array[Dictionary] = []
var _lightning_arcs: Array[Dictionary] = []
var _aoe_rings: Array[Dictionary] = []
var _dash_afterimages: Array[Dictionary] = []
var _hazard_vents: Array[Dictionary] = []
var _firewall_gates: Array[Dictionary] = []
var _gravity_wells: Array[Dictionary] = []
var _boss_beams: Array[Dictionary] = []
var _emp_pair_counter: int = 0

# Dynamic Stage Architecture, Slipstream Conduits, Bombardment Zones & Live Events
var _stage_gantries: Array[Dictionary] = []
var _boost_lanes: Array[Dictionary] = []
var _bombard_zones: Array[Dictionary] = []
var _gantry_id_counter: int = 0
var in_slipstream: bool = false

var stage_cam_roll: float = 0.0
var stage_altitude: float = 1.0
var stage_speed_mult: float = 1.0
var stage_wind_x: float = 0.0
var stage_event_id: int = -1
var stage_event_timer: float = 0.0
var stage_event_title: String = ""
var stage_event_col: Color = Color(0.35, 0.92, 1.0)
var _event_tick_cd: float = 0.0

# Enemies & Pickups (compact reusable pools, typically <= 36 items)
var enemies: Array[Dictionary] = []
var pickups: Array[Dictionary] = []

# Active Colossal Sector Boss state
var boss_active: bool = false
var boss_entering: bool = false
var boss_warning_timer: float = 0.0
var boss_variant: int = 0
var boss_pos: Vector2 = Vector2(640.0, -160.0)
var boss_target_pos: Vector2 = Vector2(640.0, 178.0)
var boss_hp: float = 0.0
var boss_max_hp: float = 1.0
var boss_phase: int = 1
var boss_hit_flash: float = 0.0
var boss_pattern_timer: float = 0.0
var boss_fire_cd: float = 0.8
var boss_pattern_idx: int = 0
var boss_spin_angle: float = 0.0
var boss_telegraph_timer: float = 0.0
var boss_laser_firing: float = 0.0
var _boss_orbit_angle: float = 0.0
var _boss_lunge: float = 0.0
var _boss_perch_x: float = 640.0
var _boss_perch_cd: float = 2.0
var _boss_blink_cd: float = 3.8
var _boss_special_cd: float = 3.2

var boss_left_hp: float = 0.0
var boss_left_max_hp: float = 1.0
var boss_left_flash: float = 0.0
var boss_right_hp: float = 0.0
var boss_right_max_hp: float = 1.0
var boss_right_flash: float = 0.0

# Zero-GC Struct-of-Arrays: Player Bullets
var _pb_pos: PackedVector2Array = PackedVector2Array()
var _pb_vel: PackedVector2Array = PackedVector2Array()
var _pb_kind: PackedInt32Array = PackedInt32Array()
var _pb_dmg: PackedFloat32Array = PackedFloat32Array()
var _pb_rad: PackedFloat32Array = PackedFloat32Array()
var _pb_age: PackedFloat32Array = PackedFloat32Array()
var _pb_aux: PackedFloat32Array = PackedFloat32Array()
var _pb_pierce: PackedInt32Array = PackedInt32Array()
var _pb_count: int = 0

# Zero-GC Struct-of-Arrays: Homing Seeker Missiles
var _ms_pos: PackedVector2Array = PackedVector2Array()
var _ms_prev: PackedVector2Array = PackedVector2Array()
var _ms_vel: PackedVector2Array = PackedVector2Array()
var _ms_dmg: PackedFloat32Array = PackedFloat32Array()
var _ms_age: PackedFloat32Array = PackedFloat32Array()
var _ms_count: int = 0

# Zero-GC Struct-of-Arrays: Enemy Danmaku Projectiles
var _eb_pos: PackedVector2Array = PackedVector2Array()
var _eb_vel: PackedVector2Array = PackedVector2Array()
var _eb_kind: PackedInt32Array = PackedInt32Array()
var _eb_col: PackedColorArray = PackedColorArray()
var _eb_rad: PackedFloat32Array = PackedFloat32Array()
var _eb_age: PackedFloat32Array = PackedFloat32Array()
var _eb_grazed: PackedInt32Array = PackedInt32Array()
var _eb_count: int = 0

# Zero-GC Struct-of-Arrays: Magnetized Aether Shards
var _sh_pos: PackedVector2Array = PackedVector2Array()
var _sh_vel: PackedVector2Array = PackedVector2Array()
var _sh_val: PackedInt32Array = PackedInt32Array()
var _sh_age: PackedFloat32Array = PackedFloat32Array()
var _sh_count: int = 0

var _shots: Node2D
var _wells: Node2D
var _crystals: Node2D
var _beams: Node2D
var _lit_layer: _LitPassNode
var _emissive_layer: _EmissivePassNode
var _rng: RandomNumberGenerator = RandomNumberGenerator.new()

var _poly4: PackedVector2Array = PackedVector2Array()
var _poly6: PackedVector2Array = PackedVector2Array()
var _poly8: PackedVector2Array = PackedVector2Array()


class _LitPassNode extends Node2D:
	var arena: CombatArena
	func _draw() -> void:
		if arena != null:
			arena._draw_lit_hulls(self)


class _EmissivePassNode extends Node2D:
	var arena: CombatArena
	func _draw() -> void:
		if arena != null:
			arena._draw_emissive_fx(self)


func _ready() -> void:
	_rng.randomize()
	_poly4.resize(4)
	_poly6.resize(7)
	_poly8.resize(8)

	_pb_pos.resize(MAX_PLAYER_BULLETS)
	_pb_vel.resize(MAX_PLAYER_BULLETS)
	_pb_kind.resize(MAX_PLAYER_BULLETS)
	_pb_dmg.resize(MAX_PLAYER_BULLETS)
	_pb_rad.resize(MAX_PLAYER_BULLETS)
	_pb_age.resize(MAX_PLAYER_BULLETS)
	_pb_aux.resize(MAX_PLAYER_BULLETS)
	_pb_pierce.resize(MAX_PLAYER_BULLETS)

	_ms_pos.resize(MAX_MISSILES)
	_ms_prev.resize(MAX_MISSILES)
	_ms_vel.resize(MAX_MISSILES)
	_ms_dmg.resize(MAX_MISSILES)
	_ms_age.resize(MAX_MISSILES)

	_eb_pos.resize(MAX_ENEMY_BULLETS)
	_eb_vel.resize(MAX_ENEMY_BULLETS)
	_eb_kind.resize(MAX_ENEMY_BULLETS)
	_eb_col.resize(MAX_ENEMY_BULLETS)
	_eb_rad.resize(MAX_ENEMY_BULLETS)
	_eb_age.resize(MAX_ENEMY_BULLETS)
	_eb_grazed.resize(MAX_ENEMY_BULLETS)

	_sh_pos.resize(MAX_SHARDS)
	_sh_vel.resize(MAX_SHARDS)
	_sh_val.resize(MAX_SHARDS)
	_sh_age.resize(MAX_SHARDS)

	_lit_layer = _LitPassNode.new()
	_lit_layer.arena = self
	_lit_layer.z_index = 1
	add_child(_lit_layer)

	_emissive_layer = _EmissivePassNode.new()
	_emissive_layer.arena = self
	_emissive_layer.z_index = 2
	var unshaded := CanvasItemMaterial.new()
	unshaded.light_mode = CanvasItemMaterial.LIGHT_MODE_UNSHADED
	_emissive_layer.material = unshaded
	add_child(_emissive_layer)

	_wells = _effect_layer(preload("res://shaders/vortex.gdshader"), 0, _draw_wells)
	_beams = _effect_layer(preload("res://shaders/lance.gdshader"), 1, _draw_beams)
	_crystals = _effect_layer(preload("res://shaders/shard.gdshader"), 2, _draw_shards)
	_shots = _effect_layer(preload("res://shaders/hostile.gdshader"), 7, _draw_hostile_shots)


func _effect_layer(shader: Shader, depth: int, render: Callable) -> Node2D:
	var layer := Node2D.new()
	var mat := ShaderMaterial.new()
	mat.shader = shader
	layer.material = mat
	layer.z_index = depth
	layer.draw.connect(render)
	add_child(layer)
	return layer


func update_arena_bounds(viewport_size: Vector2) -> void:
	var left_x := (viewport_size.x - PLAY_W) * 0.5
	arena_rect = Rect2(left_x, 0.0, PLAY_W, viewport_size.y)
	if is_active:
		_clamp_player()


func _clamp_player() -> void:
	# Leave room for the wings, tail and the boss health bar.
	var margin := 60.0 * FLIGHT_ZOOM
	player_pos.x = clampf(player_pos.x, arena_rect.position.x + margin, arena_rect.end.x - margin)
	player_pos.y = clampf(player_pos.y, arena_rect.position.y + 88.0, arena_rect.end.y - margin)


func apply_profile_stats(profile: PlayerProfile, chosen_ship: int) -> void:
	ship_type = clampi(chosen_ship, 0, GameData.SHIP_COUNT - 1)
	difficulty_level = clampi(profile.pref_difficulty, 0, GameData.DIFFICULTY_COUNT - 1)
	var diff_prof: Dictionary = GameData.DIFFICULTY_PROFILES[difficulty_level]
	var s_info: Dictionary = GameData.SHIPS[ship_type]

	var lv_cannon := profile.get_upgrade_level(GameData.UpgradeId.CANNON)
	var lv_hull := profile.get_upgrade_level(GameData.UpgradeId.HULL)
	var lv_shield := profile.get_upgrade_level(GameData.UpgradeId.SHIELD)
	var lv_drones := profile.get_upgrade_level(GameData.UpgradeId.DRONES)
	var lv_missiles := profile.get_upgrade_level(GameData.UpgradeId.MISSILES)
	var lv_thrust := profile.get_upgrade_level(GameData.UpgradeId.THRUSTERS)
	var lv_magnet := profile.get_upgrade_level(GameData.UpgradeId.MAGNET)
	var lv_reactor := profile.get_upgrade_level(GameData.UpgradeId.OVERDRIVE)

	# Meaningful Hangar progression: upgrading Cannon, Hull & Shield dramatically powers late-sector survival!
	damage_mult = float(s_info["damage_mult"]) * (1.0 + float(lv_cannon - 1) * 0.22)
	fire_rate_mult = float(s_info["fire_rate_mult"]) * (1.0 + float(lv_cannon - 1) * 0.06)

	max_hull = float(s_info["hull"]) + float(lv_hull - 1) * 34.0
	max_shield = float(s_info["shield"]) + float(lv_shield - 1) * 26.0
	shield_regen_rate = (4.5 + float(lv_shield - 1) * 2.4) * float(diff_prof["shield_regen_mult"])

	drone_damage = 11.5 * (1.0 + 0.2 * maxi(0, lv_drones - 2))
	if lv_drones <= 1:
		permanent_drones = 0
	elif lv_drones <= 3:
		permanent_drones = 1
	else:
		permanent_drones = 2

	if lv_missiles <= 1:
		missile_count = 0
	else:
		missile_count = 1 + (lv_missiles - 1)
	missile_interval = maxf(0.85, 1.95 - float(lv_missiles - 1) * 0.18)

	move_speed = float(s_info["speed"]) * (1.0 + float(lv_thrust - 1) * 0.055)
	dash_cooldown_max = maxf(0.88, 1.80 - float(lv_thrust - 1) * 0.16)

	hitbox_radius = float(s_info["hitbox_radius"])
	graze_radius = float(s_info["graze_radius"]) * (1.0 + float(lv_magnet - 1) * 0.10)
	magnet_radius = 150.0 * (1.0 + float(lv_magnet - 1) * 0.32)

	overdrive_max_dur = 4.4 + float(lv_reactor - 1) * 0.45
	overdrive_charge = clampf(15.0 + float(lv_reactor - 1) * 15.0, 0.0, 100.0)


func start_new_sortie(profile: PlayerProfile, mode: int, start_sector_0based: int) -> void:
	clear_entities()
	game_mode = mode
	systems = FlightSystems.new()
	systems.setup(self, profile)
	if mode == GameData.GameMode.DAILY:
		profile = PlayerProfile.new()
		start_sector_0based = 0
	apply_profile_stats(profile, profile.selected_ship)
	systems.chassis_stats()
	weapon_type = profile.selected_start_weapon

	sector_index = clampi(start_sector_0based, 0, GameData.SECTOR_COUNT - 1)
	if mode == GameData.GameMode.BOSS_RUSH:
		sector_index = 0
		boss_rush_stage = 0
	endless_cycle = 0

	# Catch-up starting weapon tier when deploying directly into unlocked mid/late Sectors!
	var curve_start_pwr := int(GameData.SECTOR_CURVE[sector_index]["start_pwr"])
	weapon_power = 2 if mode == GameData.GameMode.BOSS_RUSH else curve_start_pwr
	if systems.frame == 1:
		weapon_power = mini(weapon_power + 1, GameData.MAX_WEAPON_POWER)
	hyper_timer = 0.0

	# Anti-rage retry-streak assist: if the player died repeatedly on this specific sector,
	# subtly ease threat (-7.5% per retry up to -22%) & grant an extra Reflective Barrier on Retry 2+!
	var retries := profile.get_sector_retry_streak(sector_index + 1)
	_retry_assist_offset = -minf(float(retries) * 0.085, 0.25)
	dynamic_rank = clampf(1.0 + _retry_assist_offset, 0.75, 1.14)
	_mercy_repair_pity = 0.0
	emergency_saves_used = 0

	hull = max_hull
	shield = max_shield
	reflective_charges = (1 if profile.get_upgrade_level(GameData.UpgradeId.SHIELD) >= 3 else 0) + (1 if retries >= 2 else 0)
	player_pos = Vector2(arena_rect.get_center().x, arena_rect.end.y - 135.0)
	player_vel = Vector2.ZERO
	bank_tilt = 0.0
	invuln_timer = 1.4
	dash_cd = 0.0
	dash_timer = 0.0
	overdrive_timer = 0.0
	temp_overclock_drones = 0
	temp_drone_timer = 0.0
	glaive_timer = 0.0
	cryo_slow_timer = 0.0
	swarm_pod_timer = 0.0
	holo_decoy_timer = 0.0
	nano_regen_timer = 0.0
	_player_vortices.clear()
	_stage_gantries.clear()
	_boost_lanes.clear()
	_bombard_zones.clear()
	in_slipstream = false
	stage_event_id = -1
	stage_event_timer = 0.0
	stage_wind_x = 0.0
	stage_cam_roll = 0.0
	stage_altitude = 1.0
	stage_speed_mult = 1.0

	score = 0
	run_shards_collected = 0
	chain_mult = 1.0
	chain_timer = 0.0
	combo_kills = 0
	total_run_kills = 0

	_begin_sector_waves(sector_index)
	is_active = true


func serialize_session() -> Dictionary:
	# Daily resumes roll both score and progress back to the same boundary.
	if game_mode == GameData.GameMode.DAILY and not _daily_checkpoint.is_empty() and not awaiting_choice() and _sector_clear_freeze <= 0:
		return _daily_checkpoint.duplicate(true)
	return _snapshot()


func _snapshot() -> Dictionary:
	return {
		"game_mode": game_mode,
		"day": systems.day,
		"systems": systems.snapshot(),
		"ship_type": ship_type,
		"weapon_type": weapon_type,
		"weapon_power": weapon_power,
		"hull": hull,
		"shield": shield,
		"overdrive_charge": overdrive_charge,
		"reflective_charges": reflective_charges,
		"emergency_saves_used": emergency_saves_used,
		"dynamic_rank": dynamic_rank,
		"score": score,
		"run_shards": run_shards_collected,
		"chain_mult": chain_mult,
		"total_run_kills": total_run_kills,
		"sector_index": sector_index,
		# Ordinarily replay the current wave. A refit is between waves.
		"wave_index": wave_index - 1 if _wave_in_progress else wave_index,
		"refits": refits.duplicate(),
		"refit_offers": refit_offers.duplicate(),
		"chrono_timer": chrono_timer,
		"chrono_cd": chrono_cd,
		"supply_wave": _last_supply_wave,
		"boss_rush_stage": boss_rush_stage,
		"endless_cycle": endless_cycle,
	}


func restore_session(profile: PlayerProfile, data: Dictionary) -> void:
	clear_entities()
	game_mode = int(data.get("game_mode", GameData.GameMode.CAMPAIGN))
	var saved_rules: Dictionary = data.get("systems", {}).duplicate()
	if game_mode == GameData.GameMode.DAILY:
		saved_rules["day"] = data.get("day", C.utc_day())
	systems = FlightSystems.new()
	systems.setup(self, profile, saved_rules)
	if game_mode == GameData.GameMode.DAILY:
		profile = PlayerProfile.new()
	var saved_ship := clampi(int(data.get("ship_type", profile.selected_ship)), 0, GameData.SHIP_COUNT - 1)
	apply_profile_stats(profile, saved_ship)
	systems.chassis_stats()
	player_vel = Vector2.ZERO
	bank_tilt = 0.0
	emergency_saves_used = int(data.get("emergency_saves_used", 0))
	dynamic_rank = clampf(float(data.get("dynamic_rank", 1.0)), 0.75, 1.14)

	weapon_type = clampi(int(data.get("weapon_type", 0)), 0, GameData.WEAPON_COUNT - 1)
	weapon_power = clampi(int(data.get("weapon_power", 1)), 1, GameData.MAX_WEAPON_POWER)
	hull = clampf(float(data.get("hull", max_hull)), 1.0, max_hull)
	shield = clampf(float(data.get("shield", max_shield)), 0.0, max_shield)
	overdrive_charge = clampf(float(data.get("overdrive_charge", 25.0)), 0.0, 100.0)
	score = maxi(0, int(data.get("score", 0)))
	run_shards_collected = maxi(0, int(data.get("run_shards", 0)))
	chain_mult = clampf(float(data.get("chain_mult", 1.0)), 1.0, 16.0)
	chain_timer = 4.5 if chain_mult > 1.0 else 0.0
	total_run_kills = maxi(0, int(data.get("total_run_kills", 0)))

	sector_index = clampi(int(data.get("sector_index", 0)), 0, GameData.SECTOR_COUNT - 1)
	boss_rush_stage = maxi(0, int(data.get("boss_rush_stage", 0)))
	endless_cycle = maxi(0, int(data.get("endless_cycle", 0)))

	player_pos = Vector2(arena_rect.get_center().x, arena_rect.end.y - 135.0)
	invuln_timer = 1.8
	_begin_sector_waves(sector_index)
	wave_index = clampi(int(data.get("wave_index", 0)), 0, wave_count() - 1)
	_last_supply_wave = clampi(int(data.get("supply_wave", 0)), 0, wave_index + 1)
	if game_mode != GameData.GameMode.BOSS_RUSH:
		for id in data.get("refits", []):
			if GameData.MODULES.has(int(id)) and not refits.has(int(id)) and refits.size() < refit_limit():
				refits.append(int(id))
		if _refit_due():
			for id in data.get("refit_offers", []):
				if GameData.MODULES.has(int(id)) and not refits.has(int(id)) and not refit_offers.has(int(id)):
					refit_offers.append(int(id))
			if refit_offers.size() != GameData.MODULE_POOLS.size():
				refit_offers.clear()
	systems.restore(saved_rules)
	reflective_charges = clampi(int(data.get("reflective_charges", 0)), 0, 2)
	if saved_rules.get("cleared", false):
		_sector_clear_freeze = 0.2
	elif saved_rules.get("at_boss", false):
		wave_index = wave_count()
		_start_boss_warning(sector_index)
	chrono_timer = clampf(float(data.get("chrono_timer", 0.0)), 0.0, chrono_duration)
	chrono_cd = clampf(float(data.get("chrono_cd", 0.0)), 0.0, chrono_recharge)
	if game_mode == GameData.GameMode.DAILY:
		_daily_checkpoint = data.duplicate(true)
	is_active = true


func clear_entities() -> void:
	_daily_checkpoint = {}
	_dash_swept = false
	_retry_assist_offset = 0.0
	refits.clear()
	refit_offers.clear()
	chrono_timer = 0.0
	chrono_cd = 0.0
	_fire_cd = 0.0
	_drone_fire_cd = 0.0
	_missile_cd = 0.8
	_laser_sound_cd = 0.0
	_holo_fire_cd = 0.0
	_swarm_burst_cd = 0.0
	_glaive_spark_cd = 0.0
	is_focusing = false
	_anim_time = 0.0
	threat_time = 0.0
	_hitstop_timer = 0.0
	dash_cd = 0.0
	dash_timer = 0.0
	overdrive_timer = 0.0
	shield_regen_delay = 0.0
	hyper_timer = 0.0
	temp_drone_timer = 0.0
	temp_overclock_drones = 0
	_pb_count = 0
	_ms_count = 0
	_eb_count = 0
	_sh_count = 0
	enemies.clear()
	pickups.clear()
	_active_lasers.clear()
	_lightning_arcs.clear()
	_aoe_rings.clear()
	_dash_afterimages.clear()
	_hazard_vents.clear()
	_firewall_gates.clear()
	_gravity_wells.clear()
	_boss_beams.clear()
	_stage_gantries.clear()
	_boost_lanes.clear()
	_bombard_zones.clear()
	in_slipstream = false
	stage_event_id = -1
	stage_event_timer = 0.0
	stage_wind_x = 0.0
	_player_vortices.clear()
	_stage_gantries.clear()
	_boost_lanes.clear()
	_bombard_zones.clear()
	in_slipstream = false
	stage_event_id = -1
	stage_event_timer = 0.0
	stage_wind_x = 0.0
	stage_cam_roll = 0.0
	stage_altitude = 1.0
	stage_speed_mult = 1.0
	glaive_timer = 0.0
	cryo_slow_timer = 0.0
	swarm_pod_timer = 0.0
	holo_decoy_timer = 0.0
	nano_regen_timer = 0.0
	boss_active = false
	boss_entering = false
	boss_warning_timer = 0.0
	boss_telegraph_timer = 0.0
	boss_laser_firing = 0.0
	_sector_clear_freeze = 0.0
	if lights != null:
		lights.clear_flashes()
	_redraw_flight()


func _begin_sector_waves(sec_idx: int) -> void:
	refits.clear()
	refit_offers.clear()
	sector_index = posmod(sec_idx, GameData.SECTOR_COUNT)
	systems.begin_sector()
	# A sector perk cannot extend a burst into the next encounter.
	chrono_timer = minf(chrono_timer, chrono_duration)
	wave_index = 0
	_wave_in_progress = false
	_reinforced = false
	wave_timer = 0.0
	next_wave_delay = 0.90
	sector_damage_taken = 0
	sector_enemies_killed = 0
	sector_enemies_spawned = 0
	_mercy_drops_this_sector = 0
	_last_supply_wave = 0
	boss_active = false
	boss_entering = false
	boss_warning_timer = 0.0
	_hazard_vents.clear()
	_firewall_gates.clear()
	_gravity_wells.clear()
	_boss_beams.clear()
	_stage_gantries.clear()
	_boost_lanes.clear()
	_bombard_zones.clear()
	in_slipstream = false
	stage_event_id = -1
	stage_event_timer = 0.0
	stage_wind_x = 0.0
	_player_vortices.clear()
	_stage_gantries.clear()
	_boost_lanes.clear()
	_bombard_zones.clear()
	in_slipstream = false
	stage_event_id = -1
	stage_event_timer = 0.0
	stage_wind_x = 0.0
	stage_cam_roll = 0.0
	stage_altitude = 1.0
	stage_speed_mult = 1.0
	glaive_timer = 0.0
	cryo_slow_timer = 0.0
	swarm_pod_timer = 0.0
	holo_decoy_timer = 0.0
	nano_regen_timer = 0.0


func cycle_primary_weapon() -> void:
	if systems.daily == C.Daily.DRONES:
		return
	weapon_type = (weapon_type + 1) % GameData.WEAPON_COUNT
	var w_info: Dictionary = GameData.WEAPONS[weapon_type]
	sfx_requested.emit("weapon_switch", 1.0 + float(weapon_type) * 0.08)
	banner_requested.emit(player_pos - Vector2(0.0, 52.0), "WEAPON: %s" % str(w_info["name"]), w_info["color"], 20)


func trigger_phase_dash(move_input: Vector2) -> bool:
	if dash_cd > 0.0 or dash_timer > 0.0:
		return false
	dash_dir = move_input.normalized() if move_input.length_squared() > 0.04 else Vector2.UP
	dash_timer = 0.20
	dash_cd = dash_cooldown_max
	systems.dash_started()
	if refits.has(Module.BREAKER):
		for i in _eb_count:
			var rel := _eb_pos[i] - player_pos
			if rel.length_squared() <= 155 * 155 and rel.dot(dash_dir) >= 0 and absf(rel.cross(dash_dir)) <= hitbox_radius + _eb_rad[i] * 0.72:
				systems.phase_counter(_eb_pos[i])
				break
		_cancel_enemy_bullets_to_shards(player_pos, 155.0, false)
	invuln_timer = maxf(invuln_timer, 0.28)
	sfx_requested.emit("dash", 1.05)
	haptics_requested.emit(16, 0.35)
	if lights != null:
		lights.spawn_flash(player_pos, GameData.SHIPS[ship_type]["color_primary"], 1.35, 180.0, 0.22)
	return true


func trigger_chrono() -> bool:
	if not is_active or chrono_timer > 0.0 or chrono_cd > 0.0 or awaiting_choice() or _sector_clear_freeze > 0.0:
		return false
	systems.chrono_started()
	chrono_timer = chrono_duration
	if refits.has(Module.SURGE):
		overdrive_charge = minf(100.0, overdrive_charge + 20.0)
	sfx_requested.emit("shield_reflect", 0.62)
	haptics_requested.emit(28, 0.48)
	return true


# Only hostile clocks slow. The frame straddling expiry spends its remaining
# time at normal speed. Menus, hit stops and refits never consume the charge.
func _chrono_step(delta: float) -> float:
	var active_time := minf(delta, chrono_timer)
	if chrono_timer > 0.0:
		chrono_timer = maxf(0.0, chrono_timer - delta)
		if chrono_timer <= 0.0:
			chrono_cd = chrono_recharge
			systems.chrono_ended()
			sfx_requested.emit("weapon_switch", 0.78)
	if chrono_cd > 0.0:
		chrono_cd = maxf(0.0, chrono_cd - (delta - active_time))
		if chrono_cd <= 0.0:
			sfx_requested.emit("ui_move", 1.35)
	return delta - active_time * (1.0 - CHRONO_SCALE)


func trigger_overdrive() -> bool:
	if overdrive_timer > 0.0 or overdrive_charge < 50.0:
		return false
	var full_charge := (overdrive_charge >= 99.0)
	overdrive_timer = overdrive_max_dur * (1.0 if full_charge else 0.62)
	overdrive_charge = 0.0
	invuln_timer = maxf(invuln_timer, overdrive_timer + 0.5)
	_supernova_tick = 0.0

	# Convert all nearby/on-screen enemy bullets into Aether Shards & bonus score!
	var canceled := _cancel_enemy_bullets_to_shards(arena_rect.get_center(), 1400.0, true)
	var s_info: Dictionary = GameData.SHIPS[ship_type]
	var col: Color = s_info["color_primary"]

	sfx_requested.emit("overdrive", 1.0)
	explosion_triggered.emit(player_pos, 460.0, col, true)
	camera_shake_requested.emit(0.65)
	haptics_requested.emit(65, 0.88)
	banner_requested.emit(player_pos - Vector2(0.0, 74.0), "★ %s ★" % str(s_info["overdrive_name"]), col, 28)
	if canceled > 0:
		banner_requested.emit(player_pos - Vector2(0.0, 108.0), "BULLET CANCEL +%d" % (canceled * 150), Color(1.0, 0.88, 0.32), 20)

	if ship_type == GameData.ShipType.PHANTOM:
		# Launch 20 homing quantum phase-blades!
		for i in range(20):
			var ang := (float(i) / 20.0) * TAU
			_spawn_player_bullet(
				player_pos + Vector2.RIGHT.rotated(ang) * 24.0,
				Vector2.RIGHT.rotated(ang) * 620.0,
				PB_CHRONO_BLADE,
				34.0 * damage_mult,
				13.0,
				float(i),
				4
			)
	return true


func step_simulation(delta: float, move_vec: Vector2, firing: bool, focusing: bool) -> void:
	if not is_active or awaiting_choice():
		return

	_anim_time += delta
	if _hitstop_timer > 0.0:
		_hitstop_timer -= delta
		_redraw_flight()
		return

	if _sector_clear_freeze > 0.0:
		_sector_clear_freeze -= delta
		_update_shards(delta, true)
		_update_player_movement(delta, move_vec, focusing)
		if _sector_clear_freeze <= 0.0:
			_advance_after_sector_clear()
		_redraw_flight()
		return

	is_focusing = focusing
	_active_lasers.clear()

	# Decay timers
	if invuln_timer > 0.0:
		invuln_timer = maxf(0.0, invuln_timer - delta)
	if dash_cd > 0.0:
		dash_cd = maxf(0.0, dash_cd - delta)
	if hyper_timer > 0.0:
		hyper_timer = maxf(0.0, hyper_timer - delta)
	if shield_hit_flash > 0.0:
		shield_hit_flash = maxf(0.0, shield_hit_flash - delta * 3.5)
	if temp_drone_timer > 0.0:
		temp_drone_timer -= delta
		if temp_drone_timer <= 0.0:
			temp_overclock_drones = 0
	if glaive_timer > 0.0:
		glaive_timer = maxf(0.0, glaive_timer - delta)
	if cryo_slow_timer > 0.0:
		cryo_slow_timer = maxf(0.0, cryo_slow_timer - delta)
	if swarm_pod_timer > 0.0:
		swarm_pod_timer = maxf(0.0, swarm_pod_timer - delta)
	if holo_decoy_timer > 0.0:
		holo_decoy_timer = maxf(0.0, holo_decoy_timer - delta)
	if nano_regen_timer > 0.0:
		nano_regen_timer = maxf(0.0, nano_regen_timer - delta)
		var repair := delta if _pilot else delta * 0.5
		hull = minf(max_hull, hull + 4.6 * repair)
		shield = minf(max_shield, shield + 5.2 * repair)

	if shield < max_shield:
		if shield_regen_delay > 0.0:
			shield_regen_delay -= delta
		else:
			shield = minf(max_shield, shield + shield_regen_rate * delta)

	if chain_timer > 0.0:
		chain_timer -= delta
		if chain_timer <= 0.0:
			chain_mult = maxf(1.0, move_toward(chain_mult, 1.0, delta * 2.2))

	var world_dt := _chrono_step(delta)
	threat_time += world_dt
	systems.update(delta, world_dt, firing)
	_update_stage_dynamics(world_dt)
	_update_player_movement(delta, move_vec, focusing)
	_update_overdrive_weapons(delta)
	_update_player_weapons(delta, firing)
	_update_tactical_powerups(delta, firing)
	_update_hazards(world_dt)
	_update_enemies(world_dt, delta)
	_update_boss(world_dt, delta)
	_update_player_bullets(delta)
	_update_missiles(delta)
	_update_enemy_bullets(world_dt, delta)
	_update_pickups(delta)
	_update_shards(delta, not firing or overdrive_timer > 0.0 or nano_regen_timer > 0.0)
	_update_transient_fx(delta)
	# Open a refit only after resolution of this frame's damage and pickups.
	if is_active and _sector_clear_freeze <= 0.0:
		_update_wave_director(world_dt)

	# Sync dynamic lights
	if lights != null:
		var w_col: Color = GameData.WEAPONS[weapon_type]["color"]
		var p_energy := 0.78 + (0.65 if overdrive_timer > 0.0 else 0.0) + (0.25 if firing else 0.0)
		lights.update_player_light(true, player_pos, w_col, p_energy)
		if boss_active:
			var b_col: Color = GameData.SECTORS[boss_variant]["accent"]
			lights.update_boss_light(true, boss_pos + Vector2(0.0, 44.0), b_col, 0.52 + 0.14 * sin(_anim_time * 6.0))
		else:
			lights.update_boss_light(false, Vector2.ZERO, Color.WHITE, 0.0)

	_redraw_flight()


func _update_player_movement(delta: float, move_vec: Vector2, focusing: bool) -> void:
	_dash_from = player_pos
	_dash_swept = dash_timer > 0.0
	if _dash_swept:
		dash_timer -= delta
		var dash_spd := move_speed * 2.45
		player_vel = dash_dir * dash_spd
		player_pos += player_vel * delta
		if _dash_afterimages.size() < 8:
			_dash_afterimages.append({
				"pos": player_pos,
				"bank": bank_tilt,
				"age": 0.0,
				"dur": 0.22,
			})
	else:
		var focus_scale := 0.43 if focusing else 1.0
		if focusing and systems.has_tech(Tech.FORTRESS):
			focus_scale *= 0.7
		var slip_spd := 1.18 if in_slipstream else 1.0
		var target_vel := move_vec * (move_speed * focus_scale * slip_spd)
		# High-altitude crosswinds/riptides gently push un-focused flight (holding Focus stabilizes thrusters!)
		if not focusing and absf(stage_wind_x) > 1.0:
			target_vel.x += stage_wind_x * 0.55
		# Focus stops on release, even when braking out of a dash.
		player_vel = target_vel if focusing else player_vel.lerp(target_vel, clampf(delta * 24.0, 0.0, 1.0))
		player_pos += player_vel * delta

	_clamp_player()

	var target_bank := clampf(player_vel.x / maxf(move_speed, 1.0), -1.0, 1.0)
	bank_tilt = lerpf(bank_tilt, target_bank, clampf(delta * 14.0, 0.0, 1.0))


func _update_stage_dynamics(delta: float) -> void:
	# 1. 3-Act Dynamic Flight Camera Choreography (Cruise -> Banking Canyon Slalom & Low-Altitude Dive -> Boss Alert)
	var total_w := wave_count()
	var prog := clampf(float(wave_index) / float(total_w), 0.0, 1.0)
	if boss_active:
		stage_cam_roll = sin(threat_time * 0.42) * (0.04 + float(boss_phase - 1) * 0.025)
		stage_altitude = 0.88 - float(boss_phase - 1) * 0.04
		stage_speed_mult = 1.25 + float(boss_phase - 1) * 0.16
	elif wave_index >= 3:
		# Act II: exhilarating canyon banking slalom + low-altitude supersonic dive!
		var slalom := sin(threat_time * 0.58 + float(sector_index)) * (0.08 + prog * 0.06)
		stage_cam_roll = slalom + clampf(stage_wind_x / 950.0, -0.08, 0.08)
		stage_altitude = lerpf(1.0, 0.82, prog)
		stage_speed_mult = lerpf(1.12, 1.55, prog)
	else:
		stage_cam_roll = sin(threat_time * 0.35) * 0.035
		stage_altitude = 1.02
		stage_speed_mult = 1.0

	# 2. Live Per-Sector Dynamic Environmental Events!
	if stage_event_timer > 0.0:
		stage_event_timer = maxf(0.0, stage_event_timer - delta)
		_event_tick_cd -= delta
		match stage_event_id:
			0, 2, 6, 7: # Jetstream Squall (S01), Abyssal Riptide (S03), Spore-Wind (S07), Blizzard (S08)
				var gust_sign := 1.0 if (wave_index % 2 == 0) else -1.0
				stage_wind_x = gust_sign * (82.0 + 24.0 * sin(threat_time * 2.2))
				# Sweep floating depth mines & volatile bio-spores across enemy lanes!
				for e_w in enemies:
					var ea_w := int(e_w["arch"])
					if ea_w == 9 or ea_w == 11:
						e_w["home_x"] = clampf(float(e_w["home_x"]) + stage_wind_x * 0.75 * delta, arena_rect.position.x + 65.0, arena_rect.end.x - 65.0)
				if _event_tick_cd <= 0.0:
					_event_tick_cd = 2.4
					if stage_event_id == 6 and enemies.size() < 24:
						var sp_scale := float(GameData.SECTOR_CURVE[sector_index]["hp_mult"])
						_spawn_enemy(11, Vector2(arena_rect.get_center().x - gust_sign * 240.0, -45.0), sp_scale * 0.78, 0, false)
			1: # Cyber-Grid EMP Blackout Surge (S02): Canyon walls arc EMP lightning into enemy ships!
				stage_wind_x = 0.0
				if _event_tick_cd <= 0.0:
					_event_tick_cd = 1.35
					if not enemies.is_empty():
						var pick_i := _rng.randi_range(0, enemies.size() - 1)
						var ep_emp: Vector2 = enemies[pick_i]["pos"]
						if ep_emp.y > 40.0:
							var wall_x := arena_rect.position.x if ep_emp.x < arena_rect.get_center().x else arena_rect.end.x
							_lightning_arcs.append({"a": Vector2(wall_x, ep_emp.y - 35.0), "b": ep_emp, "col": Color(0.22, 0.96, 1.0), "age": 0.0, "dur": 0.22})
							enemies[pick_i]["fire_cd"] = maxf(float(enemies[pick_i]["fire_cd"]), 0.95)
							_damage_enemy(pick_i, 48.0 * damage_mult, ep_emp, Color(0.25, 0.96, 1.0), true)
			3: # Diagonal Crystal Meteorite Cross-Shower (S04)!
				stage_wind_x = 55.0
				if _event_tick_cd <= 0.0:
					_event_tick_cd = 1.55
					if enemies.size() < 24:
						var m_scale := float(GameData.SECTOR_CURVE[sector_index]["hp_mult"])
						var mx4 := _rng.randf_range(arena_rect.position.x + 80.0, arena_rect.end.x - 180.0)
						_spawn_enemy(8, Vector2(mx4, -48.0), m_scale * 0.75, 3, false)
			4, 9: # Orbital Flak Broadside (S05) & Coronal Solar Flare (S10)!
				stage_wind_x = 0.0
				if stage_event_id == 9 and overdrive_timer <= 0.0:
					overdrive_charge = minf(100.0, overdrive_charge + 4.2 * delta)
				if _event_tick_cd <= 0.0:
					_event_tick_cd = 1.85
					var bz_x := _rng.randf_range(arena_rect.position.x + 120.0, arena_rect.end.x - 120.0)
					var bz_y := _rng.randf_range(210.0, 660.0)
					if not enemies.is_empty() and _rng.randf() < 0.65:
						var e_bz: Vector2 = enemies[_rng.randi_range(0, enemies.size() - 1)]["pos"]
						if e_bz.y > 120.0:
							bz_x = clampf(e_bz.x, arena_rect.position.x + 110.0, arena_rect.end.x - 110.0)
							bz_y = clampf(e_bz.y + 85.0, 190.0, 680.0)
					_spawn_bombard_zone(Vector2(bz_x, bz_y))
			5: # Volcanic Updraft Surge (S06): +65% Overdrive Reactor Charge & Thermal Geyser!
				stage_wind_x = 0.0
				if overdrive_timer <= 0.0:
					overdrive_charge = minf(100.0, overdrive_charge + 3.6 * delta)
				if _event_tick_cd <= 0.0:
					_event_tick_cd = 3.1
					var vx6 := _rng.randf_range(arena_rect.position.x + 160.0, arena_rect.end.x - 160.0)
					_hazard_vents.append({"x": vx6, "age": 0.0, "telegraph": 1.40, "dur": 2.45, "fired": false})
			8: # Data-Slipstream Overclock (S09): Spawns high-speed Neon Boost Conduits!
				stage_wind_x = 0.0
				if _event_tick_cd <= 0.0:
					_event_tick_cd = 3.2
					_spawn_boost_lane(arena_rect.get_center().x + _rng.randf_range(-210.0, 210.0))
	else:
		stage_event_id = -1
		stage_wind_x = move_toward(stage_wind_x, 0.0, delta * 120.0)

	# 3. Physical Scrolling 3D Gantry Bridges (_stage_gantries)
	var g_i := _stage_gantries.size() - 1
	while g_i >= 0:
		var g: Dictionary = _stage_gantries[g_i]
		var gy := float(g["y"]) + float(g["speed"]) * delta
		g["y"] = gy
		var grect := Rect2(float(g["x"]), gy - 32.0, float(g["w"]), 64.0)
		# Gentle physical bulkhead deflection unless soaring over in Phase-Dash / Overdrive!
		if dash_timer <= 0.0 and overdrive_timer <= 0.0:
			var expanded := grect.grow(hitbox_radius + 8.0)
			if expanded.has_point(player_pos):
				if bool(g["from_left"]):
					player_pos.x = maxf(player_pos.x, expanded.end.x + 4.0)
				else:
					player_pos.x = minf(player_pos.x, expanded.position.x - 4.0)
				_damage_player(14.0, player_pos)
		if gy > arena_rect.end.y + 90.0:
			_stage_gantries.remove_at(g_i)
		g_i -= 1

	# 4. Scrolling Holographic Slipstream Overclock Boost Conduits (_boost_lanes)
	in_slipstream = false
	var bl_i := _boost_lanes.size() - 1
	while bl_i >= 0:
		var bl: Dictionary = _boost_lanes[bl_i]
		var bly := float(bl["y"]) + 152.0 * delta
		bl["y"] = bly
		var blx := float(bl["x"])
		var half_bw := float(bl["w"]) * 0.5
		var half_bh := float(bl["len"]) * 0.5
		if absf(player_pos.x - blx) <= half_bw and absf(player_pos.y - bly) <= half_bh:
			in_slipstream = true
		if bly - half_bh > arena_rect.end.y + 60.0:
			_boost_lanes.remove_at(bl_i)
		bl_i -= 1

	if in_slipstream:
		chain_timer = maxf(chain_timer, 3.6)
		chain_mult = minf(16.0, chain_mult + 0.18 * delta)
		if overdrive_timer <= 0.0:
			overdrive_charge = minf(100.0, overdrive_charge + 3.8 * delta)

	# 5. Telegraphed Orbital Bombardment Zones (_bombard_zones) — blasts enemies AND careless pilots!
	var bz_i := _bombard_zones.size() - 1
	while bz_i >= 0:
		var bz: Dictionary = _bombard_zones[bz_i]
		var b_age := float(bz["age"]) + delta
		bz["age"] = b_age
		var b_tele := float(bz["telegraph"])
		if b_age >= b_tele:
			var bpos: Vector2 = bz["pos"]
			var brad := float(bz["radius"])
			var bcol: Color = bz["col"]
			# Massive environmental splash damage against any enemy ships lured inside!
			_trigger_aoe_blast(bpos, brad * 1.15, 195.0 * damage_mult, bcol)
			explosion_triggered.emit(bpos, brad * 1.25, bcol, true)
			sfx_requested.emit("explosion_major", 1.08)
			camera_shake_requested.emit(0.26)
			if player_pos.distance_to(bpos) <= brad * 0.86 + hitbox_radius:
				_damage_player(20.0, bpos)
			_bombard_zones.remove_at(bz_i)
		bz_i -= 1


func _trigger_sector_dynamic_event(sec_idx: int) -> void:
	var titles: Array[String] = [
		"⚡ JETSTREAM CROSSWIND SQUALL ⚡",
		"⚡ CYBER-GRID EMP BLACKOUT ⚡",
		"⚡ ABYSSAL RIPTIDE CURRENT ⚡",
		"⚡ CRYSTAL METEOR CROSS-SHOWER ⚡",
		"⚡ ORBITAL ARTILLERY BROADSIDE ⚡",
		"⚡ VOLCANIC UPDRAFT OVERCHARGE ⚡",
		"⚡ BIOLUME SPORE-WIND BLOOM ⚡",
		"⚡ DIAMOND-DUST BLIZZARD SQUALL ⚡",
		"⚡ DATA-SLIPSTREAM OVERCLOCK ⚡",
		"⚡ CORONAL SOLAR FLARE SURGE ⚡",
	]
	stage_event_id = clampi(sec_idx, 0, 9)
	stage_event_timer = 9.5
	_event_tick_cd = 0.35
	stage_event_title = titles[stage_event_id]
	stage_event_col = GameData.SECTORS[stage_event_id]["accent"]
	banner_requested.emit(Vector2(arena_rect.get_center().x, 148.0), stage_event_title, stage_event_col, 20)
	sfx_requested.emit("warning", 1.32)


func _spawn_gantry_bridge(from_left: bool, start_y: float, hp_scale: float) -> void:
	_gantry_id_counter += 1
	var gid := _gantry_id_counter
	var gw := 368.0
	var gx := arena_rect.position.x if from_left else (arena_rect.end.x - gw)
	_stage_gantries.append({
		"id": gid,
		"x": gx,
		"y": start_y,
		"w": gw,
		"speed": 110.0,
		"from_left": from_left,
	})
	# Mount 2 rotating 3D Surface Turrets (arch 20) + 1 Armored Supply Vault Crate (arch 22) onto the Gantry!
	var t1_x := (gx + 115.0) if from_left else (gx + gw - 115.0)
	var t2_x := (gx + 295.0) if from_left else (gx + gw - 295.0)
	var cr_x := (gx + 205.0) if from_left else (gx + gw - 205.0)
	_spawn_enemy(20, Vector2(t1_x, start_y), hp_scale * 0.95, 0, false, gid)
	_spawn_enemy(20, Vector2(t2_x, start_y), hp_scale * 0.95, 1, false, gid)
	_spawn_enemy(22, Vector2(cr_x, start_y), hp_scale * 0.80, 2, true, gid)


func _spawn_laser_windmill(pos: Vector2, arm_count: int, hp_scale: float) -> void:
	_spawn_enemy(21, pos, hp_scale * 1.15, clampi(arm_count, 2, 3), false, 0)


func _spawn_boost_lane(center_x: float) -> void:
	var clamped_x := clampf(center_x, arena_rect.position.x + 90.0, arena_rect.end.x - 90.0)
	_boost_lanes.append({
		"x": clamped_x,
		"y": -230.0,
		"w": 118.0,
		"len": 430.0,
	})


func _spawn_bombard_zone(pos: Vector2) -> void:
	var col: Color = GameData.SECTORS[sector_index]["secondary"]
	_bombard_zones.append({
		"pos": pos,
		"radius": 88.0,
		"age": 0.0,
		"telegraph": 1.32,
		"col": col,
	})


func _update_overdrive_weapons(delta: float) -> void:
	if overdrive_timer <= 0.0:
		return
	overdrive_timer = maxf(0.0, overdrive_timer - delta)

	if ship_type == GameData.ShipType.VALKYRIE:
		# SOLAR AEGIS LANCE: Massive vertical column plasma mega-beam vaporizing bullets & melting armor!
		var beam_half_w := 56.0
		var dps := 340.0 * damage_mult
		_damage_targets_in_beam_column(player_pos.x, player_pos.y, beam_half_w, dps * delta)
		# Vaporize enemy bullets inside beam column
		var i := 0
		while i < _eb_count:
			var bp := _eb_pos[i]
			if bp.y < player_pos.y and absf(bp.x - player_pos.x) <= beam_half_w + 18.0:
				_spawn_shard(bp, 1)
				_remove_enemy_bullet(i)
				continue
			i += 1
	elif ship_type == GameData.ShipType.PHANTOM:
		# CHRONO-BLADE STORM: Continuously replenish homing quantum blades while active
		_supernova_tick += delta
		if _supernova_tick >= 0.32:
			_supernova_tick = 0.0
			for b_i in range(4):
				var ang := -PI * 0.5 + (float(b_i) - 1.5) * 0.45
				_spawn_player_bullet(player_pos, Vector2.RIGHT.rotated(ang) * 680.0, PB_CHRONO_BLADE, 30.0 * damage_mult, 12.0, 0.0, 3)
	else:
		# HYPERION SUPERNOVA ORBITAL BARRAGE: Thermobaric carpet-bomb detonations across the battlefield!
		_supernova_tick += delta
		if _supernova_tick >= 0.24:
			_supernova_tick = 0.0
			var strike_pos := Vector2(
				_rng.randf_range(arena_rect.position.x + 80.0, arena_rect.end.x - 80.0),
				_rng.randf_range(110.0, player_pos.y - 80.0)
			)
			if boss_active and _rng.randf() < 0.55:
				strike_pos = boss_pos + Vector2(_rng.randf_range(-90.0, 90.0), _rng.randf_range(-50.0, 50.0))
			elif not enemies.is_empty():
				var e_pick: Dictionary = enemies[_rng.randi_range(0, enemies.size() - 1)]
				strike_pos = (e_pick["pos"] as Vector2) + Vector2(_rng.randf_range(-28.0, 28.0), _rng.randf_range(-28.0, 28.0))
			_trigger_aoe_blast(strike_pos, 118.0, 68.0 * damage_mult, Color(1.0, 0.64, 0.16))
			_cancel_enemy_bullets_to_shards(strike_pos, 125.0, false)


func _update_player_weapons(delta: float, firing: bool) -> void:
	_fire_cd = maxf(0.0, _fire_cd - delta)
	_drone_fire_cd = maxf(0.0, _drone_fire_cd - delta)
	_missile_cd = maxf(0.0, _missile_cd - delta)
	_laser_sound_cd = maxf(0.0, _laser_sound_cd - delta)

	if not firing:
		if lights != null:
			lights.update_laser_light(false, Vector2.ZERO, Color.WHITE)
		return

	var eff_pwr := mini(GameData.MAX_WEAPON_POWER, weapon_power + (1 if hyper_timer > 0.0 else 0))
	var hyper_rate := (1.32 if hyper_timer > 0.0 else 1.0) * (1.42 if in_slipstream else 1.0)
	var rate_scale := fire_rate_mult * hyper_rate

	# 1. Primary Weapon System
	if systems.daily == C.Daily.DRONES:
		if lights != null:
			lights.update_laser_light(false, Vector2.ZERO, Color.WHITE)
	elif weapon_type == GameData.WeaponType.LASER:
		_fire_continuous_prism_laser(delta, eff_pwr)
	else:
		if lights != null:
			lights.update_laser_light(false, Vector2.ZERO, Color.WHITE)
		if _fire_cd <= 0.0:
			match weapon_type:
				GameData.WeaponType.VULCAN:
					_fire_vulcan_volley(eff_pwr)
					_fire_cd = 0.095 / rate_scale
				GameData.WeaponType.PLASMA:
					_fire_helix_plasma(eff_pwr)
					_fire_cd = 0.148 / rate_scale
				GameData.WeaponType.RAIL:
					_fire_tesla_railgun(eff_pwr)
					_fire_cd = 0.225 / rate_scale

	# 2. Autonomous Orbiting Wingman Drones
	var total_drones := drone_count
	if total_drones > 0 and _drone_fire_cd <= 0.0:
		_drone_fire_cd = 0.19 / rate_scale
		var bolt_power := drone_damage * damage_mult
		if systems.daily == C.Daily.DRONES:
			bolt_power *= 1 + 0.25 * (eff_pwr - 1)
		for d_i in range(total_drones):
			var d_pos := _get_drone_world_pos(d_i, total_drones)
			if systems.has(Evo.FORK):
				_spawn_player_bullet(d_pos, Vector2.UP * 1370, PB_RAIL_SLUG, drone_damage * 1.35 * damage_mult, 8, 1, 2)
				continue
			_spawn_player_bullet(d_pos - Vector2(0.0, 14.0), Vector2(0.0, -960.0), PB_DRONE_BOLT, bolt_power, 6.0, 0.0, 1)

	# 3. Seeker Micro-Missile Bay
	if missile_count > 0 and _missile_cd <= 0.0 and (boss_active or not enemies.is_empty()):
		_missile_cd = missile_interval / hyper_rate
		if systems.has(Evo.BARRAGE) and chrono_timer > 0:
			systems.stored_missiles = mini(24, systems.stored_missiles + missile_count * 2)
			return
		sfx_requested.emit("missile", 1.0)
		for m_i in range(missile_count):
			var side := -1.0 if (m_i % 2 == 0) else 1.0
			var spread_rank := float(m_i >> 1) + 1.0
			var launch_vel := Vector2(side * (130.0 + spread_rank * 55.0), -260.0 + spread_rank * 35.0)
			_spawn_missile(player_pos + Vector2(side * 20.0, 4.0), launch_vel, 28.0 * damage_mult)


func _fire_vulcan_volley(pwr: int) -> void:
	systems.on_volley()
	sfx_requested.emit("vulcan", _rng.randf_range(0.96, 1.06))
	var spread_tight := 0.45 if is_focusing else 1.0
	var base_dmg := (13.5 + float(pwr) * 1.8) * damage_mult

	# Central twin stream
	_spawn_player_bullet(player_pos + Vector2(-11.0, -24.0), Vector2(0.0, -1120.0), PB_VULCAN_HEAVY if pwr >= 4 else PB_VULCAN, base_dmg, 7.5, 0.0, 3 if systems.has(Evo.FUSILLADE) else 1)
	_spawn_player_bullet(player_pos + Vector2(11.0, -24.0), Vector2(0.0, -1120.0), PB_VULCAN_HEAVY if pwr >= 4 else PB_VULCAN, base_dmg, 7.5, 0.0, 3 if systems.has(Evo.FUSILLADE) else 1)

	if pwr >= 2:
		for s: float in [-1.0, 1.0]:
			var ang := -PI * 0.5 + s * 0.11 * spread_tight
			_spawn_player_bullet(player_pos + Vector2(s * 20.0, -14.0), Vector2.RIGHT.rotated(ang) * 1080.0, PB_VULCAN, base_dmg * 0.82, 6.5, 0.0, 1)
	if pwr >= 3:
		_spawn_player_bullet(player_pos + Vector2(0.0, -32.0), Vector2(0.0, -1220.0), PB_VULCAN_HEAVY, base_dmg * 1.15, 8.5, 0.0, 1)
	if pwr >= 4:
		for s: float in [-1.0, 1.0]:
			var ang2 := -PI * 0.5 + s * 0.22 * spread_tight
			_spawn_player_bullet(player_pos + Vector2(s * 26.0, -8.0), Vector2.RIGHT.rotated(ang2) * 1040.0, PB_VULCAN, base_dmg * 0.75, 6.5, 0.0, 1)
	if pwr >= 5:
		for s: float in [-1.0, 1.0]:
			var ang3 := -PI * 0.5 + s * 0.33 * spread_tight
			_spawn_player_bullet(player_pos + Vector2(s * 30.0, -2.0), Vector2.RIGHT.rotated(ang3) * 1000.0, PB_VULCAN, base_dmg * 0.72, 6.5, 0.0, 1)


func _fire_continuous_prism_laser(delta: float, pwr: int) -> void:
	if _laser_sound_cd <= 0.0:
		_laser_sound_cd = 0.095
		sfx_requested.emit("laser", 0.98 + float(pwr) * 0.04)

	var offsets: Array[float] = [0.0]
	if pwr == 2:
		offsets = [-13.0, 13.0]
	elif pwr >= 3:
		var spread := 9.0 if is_focusing else 20.0
		offsets = [-spread, 0.0, spread]

	var total_dps := (215.0 + float(pwr) * 78.0) * damage_mult * fire_rate_mult * (1.28 if hyper_timer > 0.0 else 1.0)
	var per_beam_dmg := (total_dps / float(offsets.size())) * delta
	var laser_col: Color = GameData.WEAPONS[GameData.WeaponType.LASER]["color"]
	var primary_hit_pos := Vector2.ZERO
	var any_hit := false

	for x_off in offsets:
		var start_p := player_pos + Vector2(x_off, -26.0)
		var best_y := -20.0
		var hit_kind := "" # "enemy", "boss_core", "boss_left", "boss_right"
		var hit_idx := -1

		for e_i in range(enemies.size()):
			var e: Dictionary = enemies[e_i]
			var ep: Vector2 = e["pos"]
			var er: float = float(e["radius"]) + 10.0
			if ep.y < start_p.y and absf(ep.x - start_p.x) <= er and ep.y > best_y:
				best_y = ep.y + er * 0.35
				hit_kind = "enemy"
				hit_idx = e_i

		if boss_active and not boss_entering:
			if boss_left_hp > 0.0:
				var lp := _get_boss_wing_pos(-1.0)
				if lp.y < start_p.y and absf(lp.x - start_p.x) <= 44.0 and lp.y > best_y:
					best_y = lp.y + 24.0
					hit_kind = "boss_left"
			if boss_right_hp > 0.0:
				var rp := _get_boss_wing_pos(1.0)
				if rp.y < start_p.y and absf(rp.x - start_p.x) <= 44.0 and rp.y > best_y:
					best_y = rp.y + 24.0
					hit_kind = "boss_right"
			if boss_pos.y < start_p.y and absf(boss_pos.x - start_p.x) <= 68.0 and boss_pos.y > best_y:
				best_y = boss_pos.y + 38.0
				hit_kind = "boss_core"

		var end_p := Vector2(start_p.x, best_y)
		var beam_w := 5.5 + float(pwr) * 1.6
		_active_lasers.append({"a": start_p, "b": end_p, "w": beam_w, "col": laser_col})

		if not hit_kind.is_empty():
			any_hit = true
			primary_hit_pos = end_p
			_apply_direct_target_damage(hit_kind, hit_idx, per_beam_dmg, end_p, laser_col, false, true)

			# Prism Refraction! Bounce secondary laser beams into nearby enemies!
			var refract_targets := 1 if pwr <= 3 else 2
			var bounced := 0
			for e_j in range(enemies.size()):
				if bounced >= refract_targets:
					break
				if hit_kind == "enemy" and e_j == hit_idx:
					continue
				if e_j >= enemies.size():
					break
				var e2: Dictionary = enemies[e_j]
				var p2: Vector2 = e2["pos"]
				if p2.distance_squared_to(end_p) <= 260.0 * 260.0:
					_active_lasers.append({"a": end_p, "b": p2, "w": beam_w * 0.68, "col": Color(0.55, 0.85, 1.0)})
					_damage_enemy(e_j, per_beam_dmg * 0.62, p2, laser_col, false)
					bounced += 1

	systems.prism(delta, any_hit)
	if lights != null:
		lights.update_laser_light(any_hit, primary_hit_pos, laser_col, 1.55)


func _fire_helix_plasma(pwr: int) -> void:
	sfx_requested.emit("plasma", _rng.randf_range(0.95, 1.05))
	var orb_dmg := (19.0 + float(pwr) * 3.5) * damage_mult

	# Intertwining left & right DNA-helix sinusoidal wave orbs (`aux` encodes phase sign + amplitude)
	_spawn_player_bullet(player_pos + Vector2(-14.0, -20.0), Vector2(0.0, -760.0), PB_PLASMA_HELIX, orb_dmg, 11.0, 1.0, 1)
	_spawn_player_bullet(player_pos + Vector2(14.0, -20.0), Vector2(0.0, -760.0), PB_PLASMA_HELIX, orb_dmg, 11.0, -1.0, 1)

	if pwr >= 2:
		# Central explosive AOE Plasma Mortar shell!
		_spawn_player_bullet(player_pos + Vector2(0.0, -28.0), Vector2(0.0, -690.0), PB_PLASMA_MORTAR, orb_dmg * 1.35, 13.5, 68.0 + float(pwr) * 12.0, 1)
	if pwr >= 4:
		var spread := 0.14 if is_focusing else 0.25
		for s: float in [-1.0, 1.0]:
			var ang := -PI * 0.5 + s * spread
			_spawn_player_bullet(player_pos + Vector2(s * 24.0, -12.0), Vector2.RIGHT.rotated(ang) * 730.0, PB_PLASMA_HELIX, orb_dmg * 0.85, 10.0, s * 0.7, 1)
	if pwr >= 5:
		for s: float in [-1.0, 1.0]:
			var ang2 := -PI * 0.5 + s * 0.10
			_spawn_player_bullet(player_pos + Vector2(s * 10.0, -26.0), Vector2.RIGHT.rotated(ang2) * 710.0, PB_PLASMA_MORTAR, orb_dmg * 0.9, 11.5, 76.0, 1)


func _fire_tesla_railgun(pwr: int) -> void:
	sfx_requested.emit("railgun", _rng.randf_range(0.96, 1.06))
	var slug_dmg := (48.0 + float(pwr) * 11.5) * damage_mult
	var pierce := 2 + (pwr >> 1)

	if pwr == 1:
		_spawn_player_bullet(player_pos + Vector2(0.0, -30.0), Vector2(0.0, -1480.0), PB_RAIL_SLUG, slug_dmg, 11.0, float(pwr), pierce)
	else:
		var lat := 9.0 if is_focusing else 15.0
		_spawn_player_bullet(player_pos + Vector2(-lat, -26.0), Vector2(0.0, -1480.0), PB_RAIL_SLUG, slug_dmg * 0.72, 10.5, float(pwr), pierce)
		_spawn_player_bullet(player_pos + Vector2(lat, -26.0), Vector2(0.0, -1480.0), PB_RAIL_SLUG, slug_dmg * 0.72, 10.5, float(pwr), pierce)
		if pwr >= 3:
			_spawn_player_bullet(player_pos + Vector2(0.0, -34.0), Vector2(0.0, -1560.0), PB_RAIL_SLUG, slug_dmg * 0.92, 12.0, float(pwr), pierce + 1)
		if pwr >= 5:
			var ang_off := 0.08 if is_focusing else 0.16
			for s: float in [-1.0, 1.0]:
				var ang := -PI * 0.5 + s * ang_off
				_spawn_player_bullet(player_pos + Vector2(s * 24.0, -16.0), Vector2.RIGHT.rotated(ang) * 1440.0, PB_RAIL_SLUG, slug_dmg * 0.65, 9.5, float(pwr), pierce)

	if lights != null:
		lights.spawn_flash(player_pos + Vector2(0.0, -28.0), Color(0.55, 0.78, 1.0), 1.15, 160.0, 0.14)


func _get_glaive_pos(idx: int) -> Vector2:
	var ang := _anim_time * 6.4 + float(idx) * (TAU / 3.0)
	return player_pos + Vector2(cos(ang), sin(ang)) * 68.0


func _update_tactical_powerups(delta: float, firing: bool) -> void:
	# 1. Orbital Glaive Ring: 3 spinning HDR plasma saws slicing nearby hostiles!
	if glaive_timer > 0.0:
		_glaive_spark_cd = maxf(0.0, _glaive_spark_cd - delta)
		var g_dmg := 175.0 * damage_mult * delta
		var g_col := Color(1.0, 0.65, 0.18)
		var do_spark := (_glaive_spark_cd <= 0.0)
		var sparked := false
		for g_i in range(3):
			var gp := _get_glaive_pos(g_i)
			for e_i in range(enemies.size() - 1, -1, -1):
				if e_i >= enemies.size():
					continue
				var ep: Vector2 = enemies[e_i]["pos"]
				var er := float(enemies[e_i]["radius"]) + 19.0
				if gp.distance_squared_to(ep) <= er * er:
					_damage_enemy(e_i, g_dmg, gp, g_col, do_spark and not sparked)
					sparked = true
			if boss_active and not boss_entering:
				if boss_left_hp > 0.0 and gp.distance_squared_to(_get_boss_wing_pos(-1.0)) <= 54.0 * 54.0:
					_damage_boss_part("boss_left", g_dmg, gp, g_col, do_spark and not sparked)
					sparked = true
				if boss_right_hp > 0.0 and gp.distance_squared_to(_get_boss_wing_pos(1.0)) <= 54.0 * 54.0:
					_damage_boss_part("boss_right", g_dmg, gp, g_col, do_spark and not sparked)
					sparked = true
				if gp.distance_squared_to(boss_pos) <= 78.0 * 78.0:
					_damage_boss_part("boss_core", g_dmg, gp, g_col, do_spark and not sparked)
					sparked = true
		if sparked and do_spark:
			_glaive_spark_cd = 0.11

	# 2. Missile Swarm Pod Overdrive: Rapid bonus twin micro-missiles!
	if swarm_pod_timer > 0.0 and (boss_active or not enemies.is_empty()):
		_swarm_burst_cd -= delta
		if _swarm_burst_cd <= 0.0:
			_swarm_burst_cd = 0.54
			sfx_requested.emit("missile", 1.16)
			for s_m: float in [-1.0, 1.0]:
				_spawn_missile(player_pos + Vector2(s_m * 24.0, 2.0), Vector2(s_m * 220.0, -240.0), 26.0 * damage_mult)

	# 3. Holo-Decoy Mirage Wingman: Mirrors strafe & fires synchronized 55%-power twin weapons!
	if holo_decoy_timer > 0.0:
		var cx_d := arena_rect.get_center().x
		var desired_x := clampf(cx_d - (player_pos.x - cx_d), arena_rect.position.x + 58.0, arena_rect.end.x - 58.0)
		if absf(desired_x - player_pos.x) < 82.0:
			var side_d := 104.0 if player_pos.x < cx_d else -104.0
			desired_x = clampf(player_pos.x + side_d, arena_rect.position.x + 58.0, arena_rect.end.x - 58.0)
		var desired_pos := Vector2(desired_x, clampf(player_pos.y - 16.0, arena_rect.position.y + 80.0, arena_rect.end.y - 52.0))
		holo_decoy_pos = holo_decoy_pos.lerp(desired_pos, clampf(delta * 10.5, 0.0, 1.0))

		_holo_fire_cd = maxf(0.0, _holo_fire_cd - delta)
		if firing:
			if weapon_type == GameData.WeaponType.LASER:
				_fire_holo_prism_laser(delta)
			elif _holo_fire_cd <= 0.0:
				match weapon_type:
					GameData.WeaponType.VULCAN:
						var hdmg := 10.5 * damage_mult
						_spawn_player_bullet(holo_decoy_pos + Vector2(-9.0, -20.0), Vector2(0.0, -1080.0), PB_VULCAN, hdmg, 6.5, 0.0, 1)
						_spawn_player_bullet(holo_decoy_pos + Vector2(9.0, -20.0), Vector2(0.0, -1080.0), PB_VULCAN, hdmg, 6.5, 0.0, 1)
						_holo_fire_cd = 0.135 / fire_rate_mult
					GameData.WeaponType.PLASMA:
						_spawn_player_bullet(holo_decoy_pos + Vector2(0.0, -22.0), Vector2(0.0, -730.0), PB_PLASMA_MORTAR, 18.0 * damage_mult, 11.0, 64.0, 1)
						_holo_fire_cd = 0.21 / fire_rate_mult
					GameData.WeaponType.RAIL:
						_spawn_player_bullet(holo_decoy_pos + Vector2(0.0, -24.0), Vector2(0.0, -1450.0), PB_RAIL_SLUG, 36.0 * damage_mult, 9.5, 2.0, 2)
						_holo_fire_cd = 0.29 / fire_rate_mult

	# 4. Friendly Singularity Vortex Bombs: Pulls enemies inward, devours enemy bullets & implodes!
	var v_i := _player_vortices.size() - 1
	while v_i >= 0:
		var pv: Dictionary = _player_vortices[v_i]
		var v_age := float(pv["age"]) + delta
		pv["age"] = v_age
		var vpos: Vector2 = pv["pos"]
		var vtgt: Vector2 = pv["target"]
		vpos = vpos.lerp(vtgt, clampf(delta * 5.2, 0.0, 1.0))
		pv["pos"] = vpos

		var v_rad := 215.0
		var v_dps := 115.0 * damage_mult * delta
		var v_col := Color(0.76, 0.42, 1.0)
		for e_i in range(enemies.size() - 1, -1, -1):
			if e_i >= enemies.size():
				continue
			var e_v: Dictionary = enemies[e_i]
			var ea_v := int(e_v["arch"])
			var ep_v: Vector2 = e_v["pos"]
			var d_v := ep_v.distance_to(vpos)
			if d_v <= v_rad:
				if ea_v != 10 and ea_v < 20 and d_v > 18.0:
					ep_v = ep_v.move_toward(vpos, 148.0 * (1.0 - d_v / (v_rad * 1.25)) * delta)
					e_v["pos"] = ep_v
					e_v["home_x"] = lerpf(float(e_v["home_x"]), vpos.x, clampf(delta * 2.2, 0.0, 1.0))
				_damage_enemy(e_i, v_dps, ep_v, v_col, false)

		if boss_active and not boss_entering:
			if boss_pos.distance_squared_to(vpos) <= (v_rad + 45.0) * (v_rad + 45.0):
				_damage_boss_part("boss_core", v_dps * 0.85, vpos, v_col, false)

		# Devour enemy bullets passing near the Singularity Core
		var eb_i := 0
		var devoured := 0
		while eb_i < _eb_count:
			if _eb_pos[eb_i].distance_squared_to(vpos) <= 112.0 * 112.0:
				devoured += 1
				if devoured % 4 == 1:
					_spawn_shard(_eb_pos[eb_i], 1)
				_remove_enemy_bullet(eb_i)
				continue
			eb_i += 1

		if v_age >= float(pv["dur"]):
			_trigger_aoe_blast(vpos, 225.0, 185.0 * damage_mult, Color(0.88, 0.52, 1.0))
			explosion_triggered.emit(vpos, 220.0, Color(0.82, 0.45, 1.0), true)
			sfx_requested.emit("explosion_major", 1.18)
			_player_vortices.remove_at(v_i)
		v_i -= 1


func _fire_holo_prism_laser(delta: float) -> void:
	var start_p := holo_decoy_pos + Vector2(0.0, -22.0)
	var best_y := -20.0
	var hit_kind := ""
	var hit_idx := -1
	for e_i in range(enemies.size()):
		var ep: Vector2 = enemies[e_i]["pos"]
		var er := float(enemies[e_i]["radius"]) + 10.0
		if ep.y < start_p.y and absf(ep.x - start_p.x) <= er and ep.y > best_y:
			best_y = ep.y + er * 0.35
			hit_kind = "enemy"
			hit_idx = e_i
	if boss_active and not boss_entering:
		if boss_pos.y < start_p.y and absf(boss_pos.x - start_p.x) <= 68.0 and boss_pos.y > best_y:
			best_y = boss_pos.y + 38.0
			hit_kind = "boss_core"
	var end_p := Vector2(start_p.x, best_y)
	var h_col := Color(0.75, 0.42, 1.0)
	_active_lasers.append({"a": start_p, "b": end_p, "w": 5.2, "col": h_col})
	if not hit_kind.is_empty():
		var dps := (145.0 + float(weapon_power) * 36.0) * damage_mult * fire_rate_mult * delta
		_apply_direct_target_damage(hit_kind, hit_idx, dps, end_p, h_col, false, true)


# --- Wave Director & 6-Sector Set-Piece Choreography ---

func wave_count() -> int:
	if game_mode == GameData.GameMode.ENDLESS:
		return ENDLESS_WAVES
	return int(GameData.SECTOR_CURVE[sector_index]["waves"])


func refit_limit() -> int:
	return 1 if game_mode == GameData.GameMode.ENDLESS else 2


func _refit_due() -> bool:
	if game_mode == GameData.GameMode.BOSS_RUSH or refits.size() >= refit_limit():
		return false
	return wave_index >= (3 if refits.is_empty() else (wave_count() >> 1) + 1)


func _offer_refit() -> void:
	_wave_in_progress = false
	if game_mode == GameData.GameMode.DAILY:
		_rng.seed = systems.seed_value + 100 + wave_index
	for pool: Array in GameData.MODULE_POOLS:
		var available := pool.duplicate()
		if systems.daily == C.Daily.DRONES:
			available.erase(Module.WINGMAN)
		elif systems.daily == C.Daily.GLASS and available.has(Module.RELAY):
			available.assign([Module.BREAKER, Module.WINGMAN, Module.SEEKERS])
			for offensive in refit_offers:
				available.erase(offensive)
		for installed in refits:
			available.erase(installed)
		refit_offers.append(available[_rng.randi_range(0, available.size() - 1)])
	sfx_requested.emit("powerup", 0.8)
	checkpoint_reached.emit()


func install_refit(slot: int) -> bool:
	if not is_active or slot < 0 or slot >= refit_offers.size():
		return false
	var id := refit_offers[slot]
	refits.append(id)
	refit_offers.clear()
	match id:
		Module.RELAY:
			shield = max_shield
		Module.BREAKER:
			dash_cd = minf(dash_cd, dash_cooldown_max)
		Module.REPAIR:
			hull = minf(max_hull, hull + 20.0)
		Module.STRETCH:
			if chrono_timer > 0.0:
				chrono_timer += 1.5
		Module.RECHARGE:
			var reduction := (2.0 if systems.perfect else 4.0) * (0.5 if systems.daily == C.Daily.LORD else 1.0)
			chrono_cd = maxf(0.0, chrono_cd - reduction)
	systems.refresh_evolutions()
	# Give the pilot time to reacquire their ship after reading the cards.
	invuln_timer = maxf(invuln_timer, 0.65)
	sfx_requested.emit("upgrade", 1.1)
	haptics_requested.emit(22, 0.45)
	_deploy_wave()
	return true


func _update_wave_director(delta: float) -> void:
	if boss_active:
		return
	if boss_warning_timer > 0.0:
		boss_warning_timer -= delta
		if boss_warning_timer <= 0.0:
			_spawn_sector_boss(sector_index)
		return

	wave_timer += delta
	if game_mode == GameData.GameMode.BOSS_RUSH:
		if wave_timer >= 1.1:
			_start_boss_warning(sector_index)
		return

	# Keep a beat between fast clears. Heavy ships break off after their
	# attack run so a missed frigate cannot stall the boss for a minute.
	var campaign := game_mode in [GameData.GameMode.CAMPAIGN, GameData.GameMode.DAILY]
	if campaign and _wave_in_progress and not _reinforced and wave_index < wave_count() and enemies.is_empty() and wave_timer < 2.8:
		# A quick clear earns a single flanking pass instead of empty sky.
		_reinforced = true
		var side := 1 if player_pos.x < arena_rect.get_center().x else -1
		var hp := float(GameData.SECTOR_CURVE[sector_index]["hp_mult"]) * float(GameData.DIFFICULTY_PROFILES[difficulty_level]["enemy_hp_mult"])
		var cx := arena_rect.get_center().x
		if _pilot:
			for i in 3:
				var x := cx + side * (300 - 118 * i)
				_spawn_enemy(1 if i == 0 else 18, Vector2(x, -40 - i * 55), hp, i, false)
		else:
			# Wide escorts stagger their heavy shots around a diving dart.
			for i in 2:
				var x := cx + side * (1 - 2 * i) * 310
				_spawn_enemy(0, Vector2(x, -40 - i * 90), hp, i * 4, false)
				enemies.back()["crossfire"] = true
				enemies.back()["fire_cd"] = CROSSFIRE_WARMUP
			_spawn_enemy(1, Vector2(cx, -110), hp, 1, false)
		next_wave_delay = minf(next_wave_delay, wave_timer + 3.6)
		return
	var ready_early := enemies.is_empty() and wave_timer >= (3.8 if campaign else 1.15)
	if wave_timer < next_wave_delay and not ready_early:
		return
	if wave_index >= wave_count():
		if not campaign or enemies.is_empty():
			systems.end_wave()
			_start_boss_warning(sector_index)
		return
	if _wave_in_progress:
		systems.end_wave()
	if _refit_due():
		_offer_refit()
		return
	_deploy_wave()


func _deploy_wave() -> void:
	_wave_in_progress = true
	_reinforced = false
	wave_timer = 0.0
	wave_index += 1
	if game_mode == GameData.GameMode.DAILY:
		_rng.seed = systems.seed_value + wave_index
		_daily_checkpoint = _snapshot()
	_spawn_choreographed_wave(sector_index, wave_index)
	systems.begin_wave()
	if wave_index > _last_supply_wave:
		# A homing package reaches even a pilot who misses every carrier.
		var supply := -1
		match wave_index:
			1:
				supply = GameData.PickupType.HYPER_POWER
			5:
				supply = GameData.PickupType.DRONE_OVERCLOCK
			10:
				supply = GameData.PickupType.MISSILE_SWARM
			_:
				if wave_index == wave_count():
					supply = GameData.PickupType.SHIELD_CELL
		if supply >= 0:
			_spawn_pickup(Vector2(player_pos.x, 64.0), supply, wave_index)
	checkpoint_reached.emit()


func _spawn_choreographed_wave(sec_idx: int, w_idx: int) -> void:
	var cx := arena_rect.get_center().x
	var curve: Dictionary = GameData.SECTOR_CURVE[sec_idx]
	var diff_hp := float(GameData.DIFFICULTY_PROFILES[difficulty_level]["enemy_hp_mult"])
	var total_waves := wave_count()
	var wave_prog := float(w_idx - 1) / maxf(float(total_waves - 1), 1.0)
	var hp_scale := float(curve["hp_mult"]) * diff_hp * (1.0 + float(endless_cycle) * 0.55) * (0.94 + wave_prog * 0.22)
	var mid_wave := total_waves >> 1

	# The carrier covers its couriers and guard formations. Lock the impact
	# point once so the pilot can sidestep or lure a pursuer into the blast.
	if not _pilot and game_mode in [GameData.GameMode.CAMPAIGN, GameData.GameMode.DAILY]:
		if w_idx == 3 or w_idx == mid_wave or w_idx == 11 or w_idx == total_waves:
			_spawn_bombard_zone(player_pos)

	# Trigger Live Mid-Sector Dynamic Environmental Events & Slipstream Boost Conduits!
	if w_idx == 3 or w_idx == 9 or (total_waves >= 16 and w_idx == 14):
		_trigger_sector_dynamic_event(sec_idx)

	if (w_idx == 2 or w_idx == 5 or w_idx == 11) and (sec_idx == 0 or sec_idx == 2 or sec_idx == 4 or sec_idx >= 7):
		_spawn_boost_lane(cx + (-190.0 if (w_idx % 2 == 0) else 190.0))

	# Scrolling Physical 3D Stage Structures: Gantry Bridges w/ Surface Turrets, Rotating Laser Windmills & Supply Convoys!
	if w_idx == 2 or w_idx == 10:
		if sec_idx == 0 or sec_idx == 1 or sec_idx == 4 or sec_idx == 5 or sec_idx >= 8:
			_spawn_gantry_bridge((w_idx + sec_idx) % 2 == 0, -64.0, hp_scale)
	elif w_idx == 4 or w_idx == 12:
		if sec_idx == 1 or sec_idx == 3 or sec_idx == 5 or sec_idx >= 7:
			var mill_x := cx + _rng.randf_range(-130.0, 130.0)
			_spawn_laser_windmill(Vector2(mill_x, -68.0), 2 if sec_idx <= 5 else 3, hp_scale)
		elif sec_idx == 2 or sec_idx == 4 or sec_idx == 6:
			# 3-Pod Armored Supply Convoy Rail!
			var conv_x := cx + (-185.0 if (sec_idx % 2 == 0) else 185.0)
			for c_i in range(3):
				_spawn_enemy(22, Vector2(conv_x, -55.0 - float(c_i) * 74.0), hp_scale * 0.78, c_i, c_i == 2, 0)

	# Unique Per-Sector Interactive Battlefield Set-Pieces across all 10 Sectors!
	match sec_idx:
		2: # Sector 03 Abyssal Biolume Trench: Chain-Reaction Sonar Depth Mines!
			if w_idx % 2 == 0:
				for m_i in range(3):
					var mx := arena_rect.position.x + 170.0 + float(m_i) * 290.0 + _rng.randf_range(-45.0, 45.0)
					_spawn_enemy(9, Vector2(mx, -45.0 - float(m_i) * 38.0), hp_scale * 0.85, m_i, false)
		3: # Sector 04 Shattered Kuiper Ring: Splitting 3D Crystal Asteroids!
			if w_idx == 2 or w_idx == 4 or w_idx == 6:
				for a_i in range(4):
					var ax := arena_rect.position.x + 110.0 + float(a_i) * 230.0 + _rng.randf_range(-40.0, 40.0)
					_spawn_enemy(7 if (a_i % 2 == 0) else 8, Vector2(ax, -55.0 - float(a_i) * 45.0), hp_scale * 0.88, a_i, false)
		4: # Sector 05 Dreadnought Graveyard: Paired EMP Electric Barrier Pylons!
			if w_idx == 2 or w_idx == 5 or w_idx == 7:
				_spawn_emp_pylon_pair(cx, -55.0, 210.0, hp_scale * 0.90)
		5: # Sector 06 Magma Foundry Core: Telegraphed Thermal Magma Vents!
			if w_idx == 2 or w_idx == 5 or w_idx == 7:
				for v_i in range(2):
					var vx := arena_rect.position.x + 210.0 + float(v_i) * 480.0 + _rng.randf_range(-65.0, 65.0)
					_hazard_vents.append({"x": vx, "age": 0.0, "telegraph": 1.45, "dur": 2.65, "fired": false})
				sfx_requested.emit("warning", 1.25)
		6: # Sector 07 Verdant Xeno-Hive: Volatile Acid Bio-Spore Pods!
			if w_idx % 2 == 0:
				for sp_i in range(2):
					var sx_p := cx + (-165.0 if sp_i == 0 else 165.0) + _rng.randf_range(-35.0, 35.0)
					_spawn_enemy(11, Vector2(sx_p, -60.0 - float(sp_i) * 35.0), hp_scale * 0.80, sp_i, false)
		8: # Sector 09 Chrono-Matrix Core: Sliding-Aperture Holo-Firewall Laser Gates!
			if w_idx == 2 or w_idx == 4 or w_idx == 7 or w_idx == 9:
				_spawn_firewall_gate(155.0, 205.0)
		9: # Sector 10 Hyperion Singularity: Relativistic Gravity Wells!
			if w_idx == 3 or w_idx == 6 or w_idx == 8:
				var gx := cx + _rng.randf_range(-160.0, 160.0)
				_gravity_wells.append({"pos": Vector2(gx, 360.0), "radius": 205.0, "pull": 135.0, "age": 0.0, "dur": 5.2})

	# Rare High-Value Golden Aether Courier sighting (streaks across upper arena on Wave 3 / Wave 11!)
	if (w_idx == 3 or w_idx == 11) and game_mode != GameData.GameMode.BOSS_RUSH:
		var from_left := (_rng.randf() < 0.5)
		var start_cx := (arena_rect.position.x - 36.0) if from_left else (arena_rect.end.x + 36.0)
		_spawn_enemy(19, Vector2(start_cx, 152.0 + _rng.randf_range(-22.0, 32.0)), hp_scale * 0.95, 0 if from_left else 1, true)
		banner_requested.emit(Vector2(cx, 118.0), "✦ GOLDEN AETHER COURIER SPOTTED! ✦", Color(1.0, 0.86, 0.28), 18)

	# A command wing anchors the midpoint of every campaign sector.
	if game_mode in [GameData.GameMode.CAMPAIGN, GameData.GameMode.DAILY] and w_idx == mid_wave:
		banner_requested.emit(Vector2(cx, 150.0), "⚠ ELITE VANGUARD SQUADRON ⚠", Color(1.0, 0.72, 0.26), 22)
		var lead_arch := 15 if (sec_idx == 2 or sec_idx == 6 or sec_idx == 8) else 3
		_spawn_enemy(lead_arch, Vector2(cx, -80.0), hp_scale * 1.55, 0, true)
		var escort_arch := 13 if (sec_idx == 2 or sec_idx == 5) else (12 if sec_idx == 4 else (16 if sec_idx >= 8 else (6 if sec_idx == 7 else 4)))
		if sec_idx < 2:
			escort_arch = 1
		_spawn_enemy(escort_arch, Vector2(cx - 220.0, -115.0), hp_scale * 1.16, 1, true)
		_spawn_enemy(escort_arch, Vector2(cx + 220.0, -115.0), hp_scale * 1.16, 2, false)
		next_wave_delay = 7.6
		return

	# Final wave before Boss is always an armored Pre-Boss Frigate/Carrier Guard dropping tactical supplies
	if game_mode in [GameData.GameMode.CAMPAIGN, GameData.GameMode.DAILY] and w_idx == total_waves:
		var guard_l := 13 if (sec_idx >= 3 and sec_idx % 2 == 1) else 3
		var guard_r := 15 if (sec_idx >= 4 and sec_idx % 2 == 0) else 3
		_spawn_enemy(guard_l, Vector2(cx - 195.0, -85.0), hp_scale * 1.32, 0, true)
		_spawn_enemy(guard_r, Vector2(cx + 195.0, -85.0), hp_scale * 1.32, 1, true)
		if sec_idx >= 2:
			var center_g := 16 if (sec_idx == 5 or sec_idx >= 8) else (12 if sec_idx == 4 else 4)
			_spawn_enemy(center_g, Vector2(cx, -135.0), hp_scale * 1.15, 2, false)
		next_wave_delay = 7.8
		return

	# Fast, staggered flights alternate with the heavier formations after
	# the command wing. Leave clear lanes for the second weather event.
	if w_idx == 8 or w_idx == 12 or w_idx == 16:
		var side := -1 if (sec_idx + (w_idx >> 2)) % 2 == 0 else 1
		for i in 6:
			var x := cx + side * (float(i) - 2.5) * 110.0
			_spawn_enemy(1 if i % 3 == 0 else 0, Vector2(x, -52 - i * 64), hp_scale, i, i == 2)
		next_wave_delay = 6.2
		return
	if w_idx == 9 or w_idx == 13:
		for side in [-1.0, 1.0]:
			_spawn_enemy(2 if sec_idx < 2 else 12, Vector2(cx + side * 260, -65), hp_scale, 0, false)
			for i in 3:
				_spawn_enemy(18, Vector2(cx + side * (80 + i * 52), -110 - i * 68), hp_scale, i, i == 1 and side < 0)
		next_wave_delay = 6.4
		return
	if w_idx == 11:
		_spawn_enemy(15, Vector2(cx, -80), hp_scale, 0, true)
		for i in 4:
			_spawn_enemy(0, Vector2(cx + (i - 1.5) * 172, -130 - (i % 2) * 55), hp_scale, i, false)
		next_wave_delay = 6.8
		return

	var pattern := (w_idx - 1) % 6
	match pattern:
		0: # Classic V-Spear Formation of Scout Vipers / Micro-Swarmers + Weapon Module Carrier!
			var count0 := 5 if sec_idx <= 2 else 7
			var use_swarmers := (sec_idx >= 2 and w_idx > 2)
			for i in range(count0):
				var mid := float(count0 - 1) * 0.5
				var offset_x := (float(i) - mid) * (112.0 if count0 == 5 else 92.0)
				var offset_y := -45.0 - absf(float(i) - mid) * 44.0
				var arch := 18 if (use_swarmers and i != int(mid)) else (0 if (sec_idx == 0 or sec_idx == 2) else 1)
				_spawn_enemy(arch, Vector2(cx + offset_x, offset_y), hp_scale, i, i == int(mid))
			next_wave_delay = 5.4
		1: # Twin-Rotor Gunships / Bulwark Vanguards flanked by Sine-Weaving Interceptors
			var flank_heavy := 13 if sec_idx >= 2 else 2
			_spawn_enemy(flank_heavy, Vector2(cx - 205.0, -60.0), hp_scale * 1.10, 0, false)
			_spawn_enemy(flank_heavy, Vector2(cx + 205.0, -60.0), hp_scale * 1.10, 1, true)
			var escorts := 3 if sec_idx == 0 else 4
			for i in range(escorts):
				var arch2 := 14 if (sec_idx >= 3 and i % 2 == 1) else (1 if sec_idx >= 1 else 0)
				_spawn_enemy(arch2, Vector2(cx + (float(i) - float(escorts - 1) * 0.5) * 130.0, -135.0 - float(i) * 32.0), hp_scale, i + 2, false)
			next_wave_delay = 6.2
		2: # Phantom Sniper Corvettes + Aegis Bulwark Escort!
			if sec_idx == 0:
				_spawn_enemy(2, Vector2(cx - 175.0, -70.0), hp_scale * 1.15, 0, true)
				_spawn_enemy(2, Vector2(cx + 175.0, -70.0), hp_scale * 1.15, 1, false)
			else:
				_spawn_enemy(12, Vector2(cx - 200.0, -65.0), hp_scale * 1.08, 0, true)
				_spawn_enemy(12, Vector2(cx + 200.0, -65.0), hp_scale * 1.08, 1, false)
				var center_tank := 13 if sec_idx >= 2 else 4
				_spawn_enemy(center_tank, Vector2(cx, -105.0), hp_scale * 1.12, 2, false)
			next_wave_delay = 6.5
		3: # Swarm Carrier Drone-Mother or Bio-Splitter Mitosis Pack!
			if sec_idx == 2 or sec_idx == 5 or sec_idx == 6:
				var wyrm_n := 3 if sec_idx <= 3 else 4
				for w_i in range(wyrm_n):
					var wx := cx + (float(w_i) - float(wyrm_n - 1) * 0.5) * 165.0
					_spawn_enemy(17, Vector2(wx, -60.0 - float(w_i % 2) * 45.0), hp_scale * 1.06, w_i, w_i == 1)
			elif sec_idx >= 1:
				_spawn_enemy(15, Vector2(cx, -85.0), hp_scale * 1.22, 0, true)
				_spawn_enemy(14 if sec_idx >= 2 else 1, Vector2(cx - 220.0, -110.0), hp_scale, 1, false)
				_spawn_enemy(14 if sec_idx >= 2 else 1, Vector2(cx + 220.0, -110.0), hp_scale, 2, false)
			else:
				for i in range(4):
					_spawn_enemy(0, Vector2(cx + (float(i) - 1.5) * 135.0, -55.0 - float(i) * 35.0), hp_scale, i, i == 1)
			next_wave_delay = 6.6
		4: # Pyro-Lance Lane Beamers + Siege Rail / Cryo-Seraph Wing!
			var lance_arch := 16 if sec_idx >= 3 else (5 if sec_idx >= 2 else 4)
			_spawn_enemy(lance_arch, Vector2(cx - 170.0, -70.0), hp_scale * 1.12, 0, true)
			_spawn_enemy(lance_arch, Vector2(cx + 170.0, -70.0), hp_scale * 1.12, 1, false)
			var mid_support := 6 if sec_idx >= 7 else (17 if sec_idx == 6 else 2)
			_spawn_enemy(mid_support, Vector2(cx, -120.0), hp_scale * 1.05, 2, false)
			next_wave_delay = 6.5
		_: # Quantum Blink Stalker Pincer Ambush!
			var ace_arch := 14 if sec_idx >= 1 else 0
			var swarm_n := 4 if sec_idx <= 1 else 5
			for i in range(swarm_n):
				var half_n := maxi(1, swarm_n >> 1)
				var side := -1.0 if (i < half_n) else 1.0
				var idx_in_wing := i % half_n
				var sx := cx + side * (135.0 + float(idx_in_wing) * 95.0)
				_spawn_enemy(ace_arch, Vector2(sx, -50.0 - float(idx_in_wing) * 52.0), hp_scale, i, i == 1)
			next_wave_delay = 5.9


func _spawn_enemy(archetype: int, pos: Vector2, hp_scale: float, slot: int, drops_powerup: bool, pair_id: int = 0) -> void:
	# Archetypes:
	# 0..6: Classic Combat Ships | 7..8: Crystal Asteroids | 9..11: Arena Hazard Pods (Sonar Mine, EMP Pylon, Bio-Spore)
	# 12: Phantom Sniper | 13: Aegis Bulwark | 14: Quantum Blink Stalker | 15: Swarm Carrier Mother
	# 16: Pyro-Lance Beamer | 17: Bio-Splitter Wyrm | 18: Micro-Swarmer | 19: Golden Aether Courier
	# 20: Surface Rotary Turret | 21: Rotating Laser Windmill Hub | 22: Armored Supply Vault Pod
	var base_hps: Array[float] = [
		42.0, 50.0, 130.0, 295.0, 185.0, 235.0, 165.0,
		140.0, 68.0, 48.0, 74.0, 56.0,
		98.0, 235.0, 112.0, 320.0, 152.0, 142.0, 28.0, 155.0,
		105.0, 195.0, 82.0
	]
	var radii: Array[float] = [
		23.0, 22.0, 31.0, 40.0, 33.0, 34.0, 30.0,
		34.0, 21.0, 24.0, 25.0, 26.0,
		26.0, 34.0, 26.0, 42.0, 29.0, 30.0, 18.0, 28.0,
		26.0, 34.0, 26.0
	]
	var scores: Array[int] = [
		220, 280, 560, 1350, 780, 920, 740,
		450, 240, 380, 520, 420,
		640, 960, 680, 1480, 820, 760, 180, 2500,
		520, 1250, 650
	]
	var shards: Array[int] = [
		1, 1, 2, 5, 3, 4, 3,
		2, 1, 2, 3, 2,
		2, 4, 3, 5, 3, 3, 1, 10,
		2, 5, 3
	]

	var hp := base_hps[archetype] * hp_scale
	var init_fire_cd := _rng.randf_range(0.65, 1.45)
	if archetype == 12:
		init_fire_cd = _rng.randf_range(1.45, 2.05)
	elif archetype == 16:
		init_fire_cd = _rng.randf_range(1.55, 2.25)
	elif not _pilot:
		# This countdown only starts inside the safe firing envelope.
		init_fire_cd *= 0.65

	enemies.append({
		"arch": archetype,
		"pos": pos,
		"home_x": pos.x,
		"vel": Vector2(0.0, 125.0),
		"hp": hp,
		"max_hp": hp,
		"radius": radii[archetype],
		"score": scores[archetype],
		"shards": shards[archetype],
		"age": 0.0,
		"fire_cd": init_fire_cd,
		"aux_timer": _rng.randf_range(1.6, 2.6),
		"beam_timer": 0.0,
		"aim_ang": PI * 0.5,
		"flash": 0.0,
		"rot": _rng.randf() * TAU if (archetype == 7 or archetype == 8) else 0.0,
		"spin": _rng.randf_range(-1.8, 1.8) if (archetype == 7 or archetype == 8) else 0.0,
		"slot": slot,
		"drops_powerup": drops_powerup,
		"pair_id": pair_id,
	})
	sector_enemies_spawned += 1


func _spawn_emp_pylon_pair(center_x: float, start_y: float, half_span: float, hp_scale: float) -> void:
	_emp_pair_counter += 1
	var lx := clampf(center_x - half_span, arena_rect.position.x + 70.0, arena_rect.end.x - 280.0)
	var rx := clampf(center_x + half_span, lx + 180.0, arena_rect.end.x - 70.0)
	_spawn_enemy(10, Vector2(lx, start_y), hp_scale, 0, false, _emp_pair_counter)
	_spawn_enemy(10, Vector2(rx, start_y), hp_scale, 1, false, _emp_pair_counter)


func _spawn_firewall_gate(speed_y: float = 155.0, gap_width: float = 205.0) -> void:
	_firewall_gates.append({
		"y": -24.0,
		"gap_x": arena_rect.get_center().x + _rng.randf_range(-165.0, 165.0),
		"gap_w": gap_width,
		"speed": speed_y,
		"phase": _rng.randf() * TAU,
		"breached": false,
	})


func _start_boss_warning(sec_idx: int) -> void:
	boss_variant = posmod(sec_idx, GameData.SECTOR_COUNT)
	boss_warning_timer = 2.4
	if game_mode == GameData.GameMode.DAILY and is_active:
		_daily_checkpoint = _snapshot()
		checkpoint_reached.emit()
	var s_info: Dictionary = GameData.SECTORS[boss_variant]
	boss_warning_started.emit(str(s_info["boss_name"]), str(s_info["boss_title"]))
	sfx_requested.emit("warning", 0.92)
	haptics_requested.emit(45, 0.65)


func _spawn_sector_boss(sec_idx: int) -> void:
	boss_variant = posmod(sec_idx, GameData.SECTOR_COUNT)
	boss_active = true
	boss_entering = true
	boss_phase = 1
	boss_pos = Vector2(arena_rect.get_center().x, -150.0)
	boss_target_pos = Vector2(arena_rect.get_center().x, 178.0)

	var curve: Dictionary = GameData.SECTOR_CURVE[boss_variant]
	var diff_hp := float(GameData.DIFFICULTY_PROFILES[difficulty_level]["enemy_hp_mult"])
	var mode_mult := (1.0 + float(endless_cycle) * 0.60)
	if game_mode == GameData.GameMode.BOSS_RUSH:
		mode_mult = 0.82
	elif not _pilot and game_mode in [GameData.GameMode.CAMPAIGN, GameData.GameMode.DAILY]:
		# Early sorties can bring a full set of refits and Overdrive to a
		# two-phase fight. Taper the extra armor away by Sector 4.
		mode_mult += 0.15 * maxi(0, 3 - boss_variant)

	boss_max_hp = float(curve["boss_hp"]) * diff_hp * mode_mult
	boss_hp = boss_max_hp
	boss_left_max_hp = float(curve["wing_hp"]) * diff_hp * mode_mult
	boss_left_hp = boss_left_max_hp
	boss_right_max_hp = float(curve["wing_hp"]) * diff_hp * mode_mult
	boss_right_hp = boss_right_max_hp

	boss_hit_flash = 0.0
	boss_left_flash = 0.0
	boss_right_flash = 0.0
	boss_pattern_timer = 0.0
	boss_fire_cd = 1.15 if _pilot else 0.65
	boss_pattern_idx = 0
	boss_spin_angle = 0.0
	boss_telegraph_timer = 0.0
	boss_laser_firing = 0.0
	_boss_orbit_angle = 0.0
	_boss_lunge = 0.0
	_boss_perch_x = arena_rect.get_center().x
	_boss_perch_cd = 2.0
	_boss_blink_cd = 3.8
	_boss_special_cd = 2.6
	_boss_beams.clear()
	sector_enemies_spawned += 1


# --- Enemy, Hazard & Colossal Boss AI Updates ---

func _update_hazards(delta: float) -> void:
	# 1. Thermal Magma Vents (Sector 06 & Vulcanus Boss)
	var k := _hazard_vents.size() - 1
	while k >= 0:
		var v: Dictionary = _hazard_vents[k]
		var age := float(v["age"]) + delta
		v["age"] = age
		var tele := float(v["telegraph"])
		if age >= tele and not bool(v["fired"]):
			v["fired"] = true
			sfx_requested.emit("explosion_major", 1.15)
			camera_shake_requested.emit(0.28)
		if age >= tele and age < float(v["dur"]):
			var vx := float(v["x"])
			if absf(player_pos.x - vx) < 28.0:
				# Player damage is per hit. The normal grace period limits repeats.
				_damage_player(22.0, Vector2(vx, player_pos.y))
			var e_i := enemies.size() - 1
			while e_i >= 0:
				var ep: Vector2 = enemies[e_i]["pos"]
				if absf(ep.x - vx) < 36.0:
					_damage_enemy(e_i, 95.0 * delta, ep, Color(1.0, 0.5, 0.15), false)
				e_i -= 1
		if age >= float(v["dur"]):
			_hazard_vents.remove_at(k)
		k -= 1

	# 2. Sliding-Aperture Holo-Firewall Laser Gates (Sector 09, Archon Omega & Emperor Hyperion!)
	k = _firewall_gates.size() - 1
	while k >= 0:
		var fg: Dictionary = _firewall_gates[k]
		var gy := float(fg["y"]) + float(fg["speed"]) * delta
		var ph := float(fg["phase"]) + delta * 1.55
		var gap_x := arena_rect.get_center().x + sin(ph) * 215.0
		fg["y"] = gy
		fg["phase"] = ph
		fg["gap_x"] = gap_x
		var half_gap := float(fg["gap_w"]) * 0.5

		if absf(player_pos.y - gy) <= 13.0:
			if absf(player_pos.x - gap_x) > half_gap:
				if dash_timer > 0.0 or invuln_timer > 0.0 or overdrive_timer > 0.0:
					if not bool(fg["breached"]):
						fg["breached"] = true
						score += int(round(1000.0 * chain_mult))
						banner_requested.emit(player_pos - Vector2(0.0, 36.0), "FIREWALL PHASE-BREACH +1000!", Color(0.32, 1.0, 0.58), 18)
				else:
					_damage_player(22.0, Vector2(player_pos.x, gy))

		if gy > arena_rect.end.y + 45.0:
			_firewall_gates.remove_at(k)
		k -= 1

	# 3. Gravitational Singularity Anomalies (Sector 10 & Emperor Hyperion)
	k = _gravity_wells.size() - 1
	while k >= 0:
		var gw: Dictionary = _gravity_wells[k]
		var age_g := float(gw["age"]) + delta
		gw["age"] = age_g
		var gpos: Vector2 = gw["pos"]
		var grad := float(gw["radius"])
		var to_well := gpos - player_pos
		var gd := to_well.length()
		if gd < grad and gd > 12.0 and dash_timer <= 0.0:
			var pull_f := (1.0 - gd / grad) * float(gw["pull"])
			var tangent := Vector2(-to_well.y, to_well.x).normalized() * 0.35
			player_pos += ((to_well / gd) + tangent) * pull_f * delta
			_clamp_player()
		if age_g >= float(gw["dur"]):
			_gravity_wells.remove_at(k)
		k -= 1

	# 4. Paired EMP Electric Barrier Wires (Sector 05 & Ironclad Prometheus)
	var emp_map: Dictionary = {}
	for e in enemies:
		if int(e["arch"]) == 10:
			var pid := int(e.get("pair_id", 0))
			if pid > 0:
				if not emp_map.has(pid):
					emp_map[pid] = e["pos"]
				else:
					var p_a: Vector2 = emp_map[pid]
					var p_b: Vector2 = e["pos"]
					var seg_d := AssetBakery._sd_segment(player_pos, p_a, p_b)
					if seg_d <= hitbox_radius + 7.0:
						_damage_player(20.0, player_pos)

	# 5. Active Boss Angled / Sweeping / Tracking Mega-Beams
	k = _boss_beams.size() - 1
	while k >= 0:
		var bb: Dictionary = _boss_beams[k]
		var b_age := float(bb["age"]) + delta
		bb["age"] = b_age
		var b_tele := float(bb["telegraph"])
		var b_origin := _resolve_boss_beam_origin(str(bb["anchor"]), bb["offset"])
		bb["world_origin"] = b_origin

		if b_age < b_tele:
			# Sniper lock tracks player until final 0.34s lock-in window!
			if bool(bb["track_player"]) and (b_tele - b_age) > 0.34:
				var desired_a := (player_pos - b_origin).angle()
				bb["angle"] = lerp_angle(float(bb["angle"]), desired_a, clampf(delta * 7.5, 0.0, 1.0))
		else:
			if not bool(bb["fired"]):
				bb["fired"] = true
				sfx_requested.emit("laser", 0.76)
				camera_shake_requested.emit(0.22)
			bb["angle"] = float(bb["angle"]) + float(bb["sweep_vel"]) * delta
			var b_end := b_origin + Vector2.RIGHT.rotated(float(bb["angle"])) * 1250.0
			var hit_w := float(bb["width"]) * 0.38 + hitbox_radius
			if AssetBakery._sd_segment(player_pos, b_origin, b_end) <= hit_w:
				_damage_player(26.0, player_pos)

		if not boss_active or b_age >= float(bb["dur"]):
			_boss_beams.remove_at(k)
		k -= 1


func _resolve_boss_beam_origin(anchor: String, offset: Vector2) -> Vector2:
	if anchor == "left" and boss_left_hp > 0.0:
		return _get_boss_wing_pos(-1.0) + offset
	elif anchor == "right" and boss_right_hp > 0.0:
		return _get_boss_wing_pos(1.0) + offset
	return boss_pos + offset


func _get_enemy_aim_target() -> Vector2:
	if holo_decoy_timer > 0.0 and _rng.randf() < 0.58:
		return holo_decoy_pos
	return player_pos


func _update_enemies(delta: float, player_delta: float) -> void:
	var time_dilate := 0.42 if (overdrive_timer > 0.0 and ship_type == GameData.ShipType.PHANTOM) else 1.0
	if cryo_slow_timer > 0.0:
		time_dilate = minf(time_dilate, 0.50)
	var dt := minf(delta, player_delta * time_dilate)

	var i := enemies.size() - 1
	while i >= 0:
		# A collision can detonate a spore and remove several following enemies.
		if i >= enemies.size():
			i = enemies.size() - 1
			continue
		var e: Dictionary = enemies[i]
		if e.get("frozen", 0.0) > 0.0:
			e["frozen"] -= player_delta
			i -= 1
			continue
		var arch := int(e["arch"])
		var age := float(e["age"]) + dt
		e["age"] = age
		e["flash"] = maxf(0.0, float(e["flash"]) - delta * 6.5)

		var p: Vector2 = e["pos"]
		var home_x := float(e["home_x"])
		var slot := float(e["slot"])

		if e.get("escaping", false) or (age >= 11.0 and arch in [2, 3, 4, 5, 6, 12, 13, 15, 16]):
			# Withdraw up-screen, without shooting or colliding on the way out.
			p.y -= 320.0 * dt
			e["pos"] = p
			e["beam_timer"] = 0.0
			if p.y < -90.0:
				enemies.remove_at(i)
			i -= 1
			continue

		match arch:
			0: # Scout Viper: fast dive + sine bank
				p.y += 175.0 * dt
				p.x = home_x + sin(age * 2.6 + slot) * 78.0
			1: # Stealth Dart: rapid swoop toward player lane then peel
				p.y += 215.0 * dt
				p.x = lerpf(p.x, player_pos.x + sin(age * 4.0 + slot) * 90.0, clampf(dt * 1.3, 0.0, 1.0))
			2: # Twin-Rotor Gunship: cruises to upper-mid combat band and strafes
				var target_y := 190.0 + float(int(slot) % 2) * 75.0
				if p.y < target_y:
					p.y = move_toward(p.y, target_y, 165.0 * dt)
				else:
					p.y += 22.0 * dt
				p.x = home_x + sin(age * 1.6 + slot * 2.0) * 110.0
			3: # Heavy Battle Frigate: slow armored advance
				var target_y3 := 165.0
				if p.y < target_y3:
					p.y = move_toward(p.y, target_y3, 120.0 * dt)
				else:
					p.y += 16.0 * dt
				p.x = home_x + sin(age * 0.95 + slot * 3.1) * 65.0
			4, 5, 6: # Cruisers, Rail Barges, Cryo-Seraphs
				var target_y4 := 220.0 + float(int(slot) % 2) * 60.0
				if p.y < target_y4:
					p.y = move_toward(p.y, target_y4, 145.0 * dt)
				else:
					p.y += 28.0 * dt
				p.x = home_x + cos(age * 1.4 + slot) * 92.0
			9: # Abyssal Sonar Depth Mine: slow drift + proximity sonar detonation
				p.y += 98.0 * dt
				p.x = home_x + sin(age * 1.8 + slot) * 32.0
				e["rot"] = float(e["rot"]) + 0.9 * dt
			10: # Paired EMP Barrier Pylon: steady vertical descent keeping barrier taut
				p.y += 118.0 * dt
				e["rot"] = 0.0
			11: # Volatile Xeno-Spore Pod: buoyant organic sway
				p.y += 92.0 * dt
				p.x = home_x + sin(age * 2.4 + slot * 1.7) * 48.0
				e["rot"] = float(e["rot"]) + 1.2 * dt
			12: # Phantom Sniper Corvette: holds upper sniper perch & locks crimson laser sightline!
				var target_y12 := 160.0 + float(int(slot) % 2) * 52.0
				if p.y < target_y12:
					p.y = move_toward(p.y, target_y12, 170.0 * dt)
				else:
					p.y += 18.0 * dt
				var fcd12 := float(e["fire_cd"])
				if fcd12 > 0.28:
					p.x = home_x + sin(age * 1.2 + slot * 2.0) * 85.0
					var aim_tgt := holo_decoy_pos if (holo_decoy_timer > 0.0 and int(slot) % 2 == 1) else player_pos
					e["aim_ang"] = lerp_angle(float(e["aim_ang"]), (aim_tgt - p).angle(), clampf(dt * 6.5, 0.0, 1.0))
			13: # Aegis Bulwark Vanguard: frontline directional riot-shield tank
				var target_y13 := 238.0
				if p.y < target_y13:
					p.y = move_toward(p.y, target_y13, 132.0 * dt)
				else:
					p.y += 24.0 * dt
				p.x = home_x + sin(age * 1.05 + slot * 1.8) * 72.0
			14: # Quantum Blink Stalker: periodic lateral phase-blink teleportation!
				p.y += 145.0 * dt
				var blink_t := float(e["aux_timer"]) - dt
				if blink_t <= 0.0 and p.y > 75.0 and p.y < 510.0:
					blink_t = 2.35
					var old_ep := p
					var jump_dir := 1.0 if p.x < arena_rect.get_center().x else -1.0
					var new_hx := clampf(p.x + jump_dir * _rng.randf_range(145.0, 215.0), arena_rect.position.x + 65.0, arena_rect.end.x - 65.0)
					e["home_x"] = new_hx
					p.x = new_hx
					e["fire_cd"] = maxf(float(e["fire_cd"]), 0.48) # Fair post-blink grace window!
					_lightning_arcs.append({"a": old_ep, "b": p, "col": Color(0.28, 0.98, 0.96), "age": 0.0, "dur": 0.18})
					hit_spark_triggered.emit(p, Color(0.75, 0.35, 1.0), false)
				else:
					p.x = lerpf(p.x, float(e["home_x"]) + sin(age * 3.0 + slot) * 32.0, clampf(dt * 4.0, 0.0, 1.0))
				e["aux_timer"] = blink_t
			15: # Swarm Carrier Drone-Mother: heavy twin-bay carrier launching Micro-Swarmers!
				var target_y15 := 152.0
				if p.y < target_y15:
					p.y = move_toward(p.y, target_y15, 118.0 * dt)
				else:
					p.y += 14.0 * dt
				p.x = home_x + sin(age * 0.85 + slot) * 115.0
				var spawn_t := float(e["aux_timer"]) - dt
				if spawn_t <= 0.0:
					spawn_t = 3.45
					if p.y > 60.0 and enemies.size() < 26:
						var sw_scale := float(GameData.SECTOR_CURVE[sector_index]["hp_mult"]) * float(GameData.DIFFICULTY_PROFILES[difficulty_level]["enemy_hp_mult"])
						for bay_s: float in [-1.0, 1.0]:
							var launch_p := p + Vector2(bay_s * 30.0, 24.0)
							_spawn_enemy(18, launch_p, sw_scale * 0.85, int(bay_s + 1.0), false)
							hit_spark_triggered.emit(launch_p, Color(0.25, 0.98, 0.82), false)
				e["aux_timer"] = spawn_t
			16: # Pyro-Lance Beamer: charges thermal warning sight then fires vertical column plasma beam!
				var target_y16 := 182.0 + float(int(slot) % 2) * 44.0
				if p.y < target_y16:
					p.y = move_toward(p.y, target_y16, 150.0 * dt)
				else:
					p.y += 16.0 * dt
				var bt16 := float(e["beam_timer"])
				if bt16 > 0.0:
					bt16 -= dt
					e["beam_timer"] = maxf(0.0, bt16)
					# Lock horizontal lane while firing beam for clean, fair dodging!
					if player_pos.y > p.y + 12.0 and absf(player_pos.x - p.x) <= 15.0 + hitbox_radius:
						_damage_player(20.0, Vector2(p.x, player_pos.y))
				else:
					if float(e["fire_cd"]) > 0.88:
						p.x = home_x + sin(age * 1.35 + slot * 2.2) * 95.0
			17: # Bio-Splitter Mitosis Wyrm: wide organic S-curve slither
				p.y += 142.0 * dt
				p.x = home_x + sin(age * 2.9 + slot * 1.6) * 116.0
				e["rot"] = sin(age * 2.9 + slot * 1.6) * 0.18
			18: # Micro-Swarmer Interceptor: agile banking pursuit dive
				p.y += 232.0 * dt
				var chase_x := _get_enemy_aim_target().x + sin(age * 5.2 + slot * 2.1) * 65.0
				var prev_x := p.x
				p.x = lerpf(p.x, chase_x, clampf(dt * 1.75, 0.0, 1.0))
				e["rot"] = clampf((p.x - prev_x) * -0.08, -0.35, 0.35)
			19: # Golden Aether Courier: high-speed lateral treasure runner (escapes off-screen if not caught!)
				var dir_x := 1.0 if int(slot) == 0 else -1.0
				p.x += dir_x * 168.0 * dt
				p.y += sin(age * 3.6) * 42.0 * dt
				e["rot"] = -dir_x * 0.14
			20: # Surface Rotary Turret (bolted onto scrolling 3D Gantry Bridge, rotates 360° to track player!)
				p.y += 110.0 * delta
				var aim_dir20 := (_get_enemy_aim_target() - p).angle()
				e["aim_ang"] = aim_dir20
				e["rot"] = lerp_angle(float(e["rot"]), aim_dir20 - PI * 0.5, clampf(dt * 5.2, 0.0, 1.0))
			21: # Rotating Laser Windmill Hub: scrolls down & sweeps 2 or 3 radial HDR Laser Arms!
				p.y += 94.0 * dt
				p.x = home_x + sin(age * 0.9) * 34.0
				var rot21 := float(e["rot"]) + 0.86 * dt
				e["rot"] = rot21
				if age >= 1.15:
					var arms21 := clampi(int(slot), 2, 3)
					for arm_i in range(arms21):
						var arm_ang := rot21 + float(arm_i) * (TAU / float(arms21))
						var arm_end := p + Vector2.RIGHT.rotated(arm_ang) * 172.0
						if AssetBakery._sd_segment(player_pos, p, arm_end) <= hitbox_radius + 7.5:
							if dash_timer > 0.0 or invuln_timer > 0.0 or overdrive_timer > 0.0:
								if float(e["beam_timer"]) <= 0.0:
									e["beam_timer"] = 1.2
									score += int(round(500.0 * chain_mult))
									banner_requested.emit(player_pos - Vector2(0.0, 32.0), "LASER MILL PHASE-DODGE +500!", Color(0.35, 1.0, 0.82), 16)
							else:
								_damage_player(20.0, player_pos)
				if float(e["beam_timer"]) > 0.0:
					e["beam_timer"] = maxf(0.0, float(e["beam_timer"]) - delta)
			22: # Armored Supply Vault Crate (mounted on Gantry if pair_id > 0, or Supply Convoy Rail!)
				var spd22 := 110.0 if int(e["pair_id"]) > 0 else 128.0
				p.y += spd22 * (delta if int(e["pair_id"]) > 0 else dt)
				if int(e["pair_id"]) == 0:
					p.x = home_x + sin(age * 1.6 + slot * 0.8) * 36.0
			_: # 7, 8: Tumbling Crystalline Asteroids
				p.y += (125.0 if arch == 7 else 168.0) * dt
				p.x += (sin(slot * 2.3) * 28.0 + (75.0 if int(slot) == 3 else 0.0)) * dt
				e["rot"] = float(e["rot"]) + float(e["spin"]) * dt

		if e.get("objective", -1) == C.Event.ACE:
			p.x = home_x + sin(age * 2.3) * 282
			p.y = minf(p.y, 200 + 68 * sin(age * 3.1))
		if e.get("interceptor", false) and systems.mission == C.Event.RESCUE:
			p.x = move_toward(float(e["pos"].x), systems.escort.x, 315 * dt)
			if p.distance_to(systems.escort) < 55:
				enemies.remove_at(i)
				systems.mission_hits += 1
				if systems.mission_hits >= 3:
					systems._finish_mission(false)
				i -= 1
				continue
		if arch == 19:
			e["pos"] = p
			if p.x < arena_rect.position.x - 80.0 or p.x > arena_rect.end.x + 80.0:
				enemies.remove_at(i)
				i -= 1
				continue
		else:
			p.x = clampf(p.x, arena_rect.position.x + 42.0, arena_rect.end.x - 42.0)
			e["pos"] = p

		if p.y > arena_rect.end.y + 85.0:
			enemies.remove_at(i)
			i -= 1
			continue

		# Enemy Firing Patterns (Fairness Rules: must be on-screen >= 0.58s AND >= 160px from player — zero cheap point-blank snipes!)
		var is_combat_shooter := (arch < 7 or (arch >= 12 and arch <= 18) or arch == 20)
		if is_combat_shooter and age >= 0.58 and p.y > 56.0 and p.y < arena_rect.end.y - 165.0:
			var dist2_p := p.distance_squared_to(player_pos)
			var min_safe_d := 195.0 if (arch == 1 or arch == 5 or arch == 12) else 158.0
			if dist2_p >= min_safe_d * min_safe_d and float(e["beam_timer"]) <= 0.0:
				var fcd := float(e["fire_cd"]) - dt
				if fcd <= 0.0:
					if arch == 16:
						e["beam_timer"] = 0.78
						sfx_requested.emit("laser", 0.85)
					elif e.has("crossfire"):
						e.erase("crossfire")
						_fire_crossfire(p + Vector2(0, 28))
					else:
						_fire_enemy_weapon(arch, p, float(e["aim_ang"]))
					var base_cd := 1.78 if (arch <= 1 or arch == 18) else (2.35 if (arch == 12 or arch == 16) else (1.52 if arch == 2 else 1.68))
					e["fire_cd"] = base_cd / _enemy_fire_rate(dynamic_rank)
				else:
					e["fire_cd"] = fcd

		# Ship-to-enemy hull collision check
		var rad := float(e["radius"])
		if p.distance_squared_to(player_pos) <= (rad + hitbox_radius + 6.0) * (rad + hitbox_radius + 6.0):
			_damage_player(24.0, p)
			_damage_enemy(i, 95.0, p, Color(1.0, 0.6, 0.2), true)

		i -= 1


func _enemy_fire_rate(rank: float) -> float:
	var rate := float(GameData.SECTOR_CURVE[sector_index]["fire_rate"])
	if not _pilot:
		rate = maxf(rate, 1.05)
	return maxf(rate * rank, 0.55)


func _get_enemy_bullet_speed_scale() -> float:
	var sec_spd := float(GameData.SECTOR_CURVE[sector_index]["b_spd"])
	if not _pilot:
		sec_spd = maxf(sec_spd, 0.95)
	var diff_spd := float(GameData.DIFFICULTY_PROFILES[difficulty_level]["bullet_spd_mult"])
	return sec_spd * diff_spd * (1.25 if systems.route == C.Route.RIFT else 1.0) * lerpf(1.0, dynamic_rank, 0.65)


func _fire_crossfire(muzzle: Vector2) -> void:
	var aim := muzzle.direction_to(_get_enemy_aim_target())
	var speed := _get_enemy_bullet_speed_scale()
	_spawn_enemy_bullet(muzzle, aim * (330.0 * speed), EB_HEAVY, Color("ff753d"), 9.0)
	# Teach the aimed shot first, then bracket it with slower escorts.
	if wave_index > 3:
		for angle: float in [-0.20, 0.20]:
			_spawn_enemy_bullet(muzzle, aim.rotated(angle) * (275.0 * speed), EB_ORB, Color("ff4682"), 6.5)


func _fire_enemy_weapon(arch: int, origin: Vector2, locked_ang: float = 1.5708) -> void:
	var aim_pos := _get_enemy_aim_target()
	var to_player := (aim_pos - origin).normalized()
	var sec_acc: Color = GameData.SECTORS[sector_index]["accent"]
	var hot_col := Color(1.0, 0.34, 0.52).lerp(sec_acc, 0.28)
	var spd_s := _get_enemy_bullet_speed_scale()

	match arch:
		0: # Single aimed plasma orb
			_spawn_enemy_bullet(origin + Vector2(0.0, 18.0), to_player * (285.0 * spd_s), EB_ORB, hot_col, 6.5)
		1: # High-speed twin cyber-needles (wider safe gap in early sectors)
			var spread1 := 0.13 if sector_index <= 1 else 0.10
			for s: float in [-spread1, spread1]:
				_spawn_enemy_bullet(origin + Vector2(0.0, 18.0), to_player.rotated(s) * (345.0 * spd_s), EB_NEEDLE, Color(1.0, 0.25, 0.85), 6.0)
		2: # 3-way Rotor Gunship spread
			for k in range(-1, 2):
				var dir := to_player.rotated(float(k) * 0.26)
				_spawn_enemy_bullet(origin + Vector2(float(k) * 14.0, 16.0), dir * (272.0 * spd_s), EB_ORB, Color(1.0, 0.58, 0.20), 7.0)
		3: # Heavy Frigate fan + central heavy energy sphere
			var fan_half := 1 if sector_index == 0 else 2
			for k in range(-fan_half, fan_half + 1):
				var dir3 := Vector2.DOWN.rotated(float(k) * 0.22)
				_spawn_enemy_bullet(origin + Vector2(0.0, 28.0), dir3 * (255.0 * spd_s), EB_ORB, hot_col, 6.8)
			_spawn_enemy_bullet(origin + Vector2(0.0, 32.0), to_player * (295.0 * spd_s), EB_HEAVY, Color(1.0, 0.82, 0.22), 10.0)
		4: # Aegis Cruiser radial pulse
			var spokes4 := 6 if sector_index <= 1 else 8
			for k in range(spokes4):
				var ang := (float(k) / float(spokes4)) * TAU + threat_time
				_spawn_enemy_bullet(origin, Vector2.RIGHT.rotated(ang) * (228.0 * spd_s), EB_STAR, Color(0.28, 0.96, 0.92), 6.8)
		5: # Siege Barge Twin Heavy Shells
			for s: float in [-18.0, 18.0]:
				_spawn_enemy_bullet(origin + Vector2(s, 24.0), to_player * (350.0 * spd_s), EB_HEAVY, Color(1.0, 0.46, 0.16), 8.5)
		12: # Phantom Sniper Corvette: supersonic locked rail-needle lance + flanking tracer needles!
			var s_dir := Vector2.RIGHT.rotated(locked_ang)
			_spawn_enemy_bullet(origin + s_dir * 22.0, s_dir * (435.0 * spd_s), EB_NEEDLE, Color(1.0, 0.24, 0.38), 7.2)
			for lat12: float in [-0.075, 0.075]:
				_spawn_enemy_bullet(origin + s_dir * 16.0, s_dir.rotated(lat12) * (375.0 * spd_s), EB_NEEDLE, Color(1.0, 0.68, 0.22), 5.8)
		13: # Aegis Bulwark Vanguard: disciplined 4-bolt shield wall spread
			for k13 in range(4):
				var ang13 := PI * 0.5 + (float(k13) - 1.5) * 0.19
				_spawn_enemy_bullet(origin + Vector2((float(k13) - 1.5) * 11.0, 22.0), Vector2.RIGHT.rotated(ang13) * (255.0 * spd_s), EB_ORB, Color(0.32, 0.88, 1.0), 6.8)
		14: # Quantum Blink Stalker: 3-way spinning Star-Scythe fan
			for k14 in range(-1, 2):
				_spawn_enemy_bullet(origin + Vector2(0.0, 16.0), to_player.rotated(float(k14) * 0.24) * (310.0 * spd_s), EB_STAR, Color(0.76, 0.34, 1.0), 7.0)
		15: # Swarm Carrier Drone-Mother: twin heavy defensive flak spheres
			for s15: float in [-24.0, 24.0]:
				_spawn_enemy_bullet(origin + Vector2(s15, 22.0), to_player.rotated(s15 * 0.004) * (265.0 * spd_s), EB_HEAVY, Color(0.26, 0.96, 0.76), 8.8)
		17: # Bio-Splitter Mitosis Wyrm: twin organic bio-acid globes
			for s17: float in [-0.14, 0.14]:
				_spawn_enemy_bullet(origin + Vector2(0.0, 18.0), to_player.rotated(s17) * (280.0 * spd_s), EB_ORB, Color(0.58, 1.0, 0.22), 7.2)
		18: # Micro-Swarmer Interceptor: quick light stinger orb
			_spawn_enemy_bullet(origin + Vector2(0.0, 14.0), to_player * (290.0 * spd_s), EB_ORB, Color(1.0, 0.72, 0.26), 5.6)
		20: # Surface Rotary Turret: twin barrel-aligned rotary plasma bolts!
			var t_dir := Vector2.RIGHT.rotated(locked_ang)
			var t_perp := t_dir.orthogonal() * 8.0
			_spawn_enemy_bullet(origin + t_dir * 20.0 + t_perp, t_dir * (278.0 * spd_s), EB_ORB, Color(1.0, 0.52, 0.22), 6.4)
			_spawn_enemy_bullet(origin + t_dir * 20.0 - t_perp, t_dir * (278.0 * spd_s), EB_ORB, Color(1.0, 0.52, 0.22), 6.4)
		_: # 6: Cryo-Seraph 6-point crystalline star mandala
			for k in range(6):
				var ang6 := (float(k) / 6.0) * TAU + threat_time * 0.7
				_spawn_enemy_bullet(origin, Vector2.RIGHT.rotated(ang6) * (248.0 * spd_s), EB_STAR, Color(0.48, 0.88, 1.0), 7.2)


func _get_boss_wing_pos(side: float) -> Vector2:
	match boss_variant:
		1: # Kuro-9 Scissor-Pincers: lunge forward dynamically during pincer strikes!
			return boss_pos + Vector2(side * (108.0 - _boss_lunge * 22.0), 18.0 + _boss_lunge * 48.0)
		2: # Kraken-VII Tentacle Pods: sinuous multi-wave figure-8 tentacle sway
			return boss_pos + Vector2(side * (112.0 + sin(threat_time * 3.1 + side) * 24.0), 34.0 + cos(threat_time * 2.4 + side * 1.5) * 22.0)
		3: # Lithos Prime: 360-degree continuously orbiting Crystal Prism Satellites!
			var ang3 := _boss_orbit_angle + (0.0 if side < 0.0 else PI)
			return boss_pos + Vector2(cos(ang3) * 134.0, sin(ang3) * 96.0)
		4: # Ironclad Prometheus: broadside heavy railgun sponsons with recoil
			return boss_pos + Vector2(side * 128.0, 12.0 - _boss_lunge * 14.0)
		6: # Xeno-Queen Mycelia: throbbing organic bio-spore sacs
			var pulse6 := sin(threat_time * 4.5 + side) * 10.0
			return boss_pos + Vector2(side * (110.0 + pulse6), 16.0 - pulse6 * 0.6)
		8: # Archon Omega: 360-degree counter-orbiting Hexagonal Firewall Bit-Shields!
			var ang8 := -_boss_orbit_angle * 1.25 + (0.0 if side < 0.0 else PI)
			return boss_pos + Vector2(cos(ang8) * 128.0, sin(ang8) * 88.0)
		9: # Emperor Hyperion: Majestic tilted 3D Dyson orbital Singularity Pylons!
			var ang9 := _boss_orbit_angle * 0.95 + (0.0 if side < 0.0 else PI)
			return boss_pos + Vector2(cos(ang9) * 152.0, sin(ang9) * 76.0)
		_:
			return boss_pos + Vector2(side * 120.0, 14.0 + sin(threat_time * 2.4 + side) * 6.0)


func _update_boss(delta: float, player_delta: float) -> void:
	if not boss_active:
		return

	boss_hit_flash = maxf(0.0, boss_hit_flash - delta * 14.0)
	boss_left_flash = maxf(0.0, boss_left_flash - delta * 14.0)
	boss_right_flash = maxf(0.0, boss_right_flash - delta * 14.0)
	_boss_lunge = move_toward(_boss_lunge, 0.0, delta * 2.2)

	if boss_entering:
		boss_pos = boss_pos.lerp(boss_target_pos, clampf(delta * 3.2, 0.0, 1.0))
		if boss_pos.distance_to(boss_target_pos) < 4.0:
			boss_entering = false
			_boss_perch_x = boss_pos.x
		return

	var cx := arena_rect.get_center().x
	boss_pattern_timer += delta
	_boss_orbit_angle += delta * (1.15 + float(boss_phase - 1) * 0.35)

	# Bespoke Per-Titan Movement Kinematics across all 10 Bosses!
	var sway_spd := 0.76 + float(boss_phase - 1) * 0.28
	match boss_variant:
		1: # Kuro-9: Agile Canyon Dash-and-Perch spider movement!
			_boss_perch_cd -= delta
			if _boss_perch_cd <= 0.0:
				_boss_perch_cd = 2.4 / (1.0 + float(boss_phase - 1) * 0.25)
				var lanes: Array[float] = [cx - 220.0, cx, cx + 220.0]
				_boss_perch_x = lanes[_rng.randi_range(0, 2)]
			boss_pos.x = lerpf(boss_pos.x, _boss_perch_x, clampf(delta * 6.5, 0.0, 1.0))
			boss_pos.y = 172.0 + sin(boss_pattern_timer * 3.0) * 18.0
		2: # Kraken-VII: Deep figure-8 serpentine swim
			boss_pos.x = cx + sin(boss_pattern_timer * sway_spd) * 225.0
			boss_pos.y = 185.0 + sin(boss_pattern_timer * sway_spd * 2.0) * 44.0
		4, 5: # Prometheus / Vulcanus: Heavy armored dreadnought cruise
			boss_pos.x = cx + sin(boss_pattern_timer * sway_spd * 0.68) * 175.0
			boss_pos.y = 166.0 + cos(boss_pattern_timer * 1.1) * 16.0
		7: # Borealis Seraph: Quantum Phase-Blink Teleportation across sacred triangle vertices!
			_boss_blink_cd -= delta
			if _boss_blink_cd <= 0.0:
				_boss_blink_cd = 3.6 if boss_phase == 1 else 2.7
				var old_p := boss_pos
				var spots: Array[Vector2] = [
					Vector2(cx - 205.0, 162.0),
					Vector2(cx + 205.0, 162.0),
					Vector2(cx, 208.0),
					Vector2(cx, 148.0),
				]
				boss_pos = spots[_rng.randi_range(0, spots.size() - 1)]
				_lightning_arcs.append({"a": old_p, "b": boss_pos, "col": Color(0.42, 0.98, 1.0), "age": 0.0, "dur": 0.22})
				hit_spark_triggered.emit(old_p, Color(0.42, 0.98, 1.0), true)
				hit_spark_triggered.emit(boss_pos, Color(0.78, 0.52, 1.0), true)
				sfx_requested.emit("dash", 1.25)
			else:
				boss_pos.y += sin(boss_pattern_timer * 2.8) * 22.0 * delta
		8: # Archon Omega: Stepped diamond grid-glide
			var step_lane: float = roundf(sin(boss_pattern_timer * sway_spd * 0.9) * 2.0) * 110.0
			boss_pos.x = lerpf(boss_pos.x, cx + step_lane, clampf(delta * 5.0, 0.0, 1.0))
			boss_pos.y = 172.0
		_:
			boss_pos.x = cx + sin(boss_pattern_timer * sway_spd) * 210.0
			boss_pos.y = 176.0 + cos(boss_pattern_timer * sway_spd * 1.7) * 28.0

	# Lithos Prime (Sector 04): Rotating Prism Triangle Laser Lattice connecting Core <-> Orbiting Satellites!
	if boss_variant == 3 and boss_phase >= 2:
		if boss_left_hp > 0.0:
			var lp3 := _get_boss_wing_pos(-1.0)
			if AssetBakery._sd_segment(player_pos, boss_pos, lp3) <= hitbox_radius + 6.0:
				_damage_player(18.0, player_pos)
		if boss_right_hp > 0.0:
			var rp3 := _get_boss_wing_pos(1.0)
			if AssetBakery._sd_segment(player_pos, boss_pos, rp3) <= hitbox_radius + 6.0:
				_damage_player(18.0, player_pos)

	# Multi-Phase Transitions (2 Phases in S1-S4, 3 Phases in S5-S9, 4 Phases on Final Boss Emperor Hyperion!)
	var max_phases := int(GameData.SECTOR_CURVE[boss_variant]["phases"])
	var p2_thresh := 0.72 if max_phases == 4 else (0.60 if max_phases == 3 else 0.50)
	var p3_thresh := 0.45 if max_phases == 4 else 0.28

	if boss_phase == 1 and boss_hp <= boss_max_hp * p2_thresh:
		_trigger_boss_phase_shift(2, "⚠ TITAN OVERCLOCK — PHASE II ⚠", Color(1.0, 0.42, 0.36))
	elif max_phases >= 3 and boss_phase == 2 and boss_hp <= boss_max_hp * p3_thresh:
		_trigger_boss_phase_shift(3, "★ CRITICAL RESONANCE — PHASE III ★", Color(1.0, 0.78, 0.28))
	elif max_phases >= 4 and boss_phase == 3 and boss_hp <= boss_max_hp * 0.20:
		_trigger_boss_phase_shift(4, "✦ TRANSCENDENT SUPERNOVA — FINAL PHASE ✦", Color(1.0, 0.92, 0.38))

	# Boss Special Signature Ability Timer (Summons / Beams / Mines / Spores / Gates / Vents)
	var time_dilate := 0.42 if (overdrive_timer > 0.0 and ship_type == GameData.ShipType.PHANTOM) else 1.0
	var fire_dt := minf(delta, player_delta * time_dilate)
	_boss_special_cd -= fire_dt
	if _boss_special_cd <= 0.0:
		_execute_boss_signature_ability()

	boss_fire_cd -= fire_dt
	if boss_fire_cd <= 0.0:
		_fire_boss_danmaku()


func _trigger_boss_phase_shift(new_phase: int, banner_txt: String, banner_col: Color) -> void:
	boss_phase = new_phase
	_boss_beams.clear()
	_cancel_enemy_bullets_to_shards(boss_pos, 1200.0, true)
	var acc: Color = GameData.SECTORS[boss_variant]["accent"]
	explosion_triggered.emit(boss_pos, 350.0, acc, true)
	camera_shake_requested.emit(0.55)
	haptics_requested.emit(50, 0.80)
	sfx_requested.emit("overdrive", 0.92 + float(new_phase) * 0.06)
	banner_requested.emit(boss_pos + Vector2(0.0, 68.0), banner_txt, banner_col, 25)

	if new_phase == 2:
		var drop_p2 := GameData.PickupType.SHIELD_CELL if (hull < max_hull * 0.62) else GameData.PickupType.HYPER_POWER
		_spawn_pickup(boss_pos + Vector2(0.0, 45.0), drop_p2)
	else:
		_spawn_pickup(boss_pos + Vector2(-32.0, 45.0), GameData.PickupType.SHIELD_CELL)
		_spawn_pickup(boss_pos + Vector2(32.0, 45.0), GameData.PickupType.OVERDRIVE_CELL)
	boss_fire_cd = 0.95 if _pilot else 0.55
	_boss_special_cd = 1.6


func _spawn_boss_beam(anchor: String, offset: Vector2, angle_rad: float, sweep_vel: float, telegraph: float, active_dur: float, width: float, col: Color, track_p: bool = false) -> void:
	_boss_beams.append({
		"anchor": anchor,
		"offset": offset,
		"world_origin": _resolve_boss_beam_origin(anchor, offset),
		"angle": angle_rad,
		"sweep_vel": sweep_vel,
		"track_player": track_p,
		"age": 0.0,
		"telegraph": telegraph,
		"dur": telegraph + active_dur,
		"width": width,
		"col": col,
		"fired": false,
	})


func _execute_boss_signature_ability() -> void:
	var cx := arena_rect.get_center().x
	var hp_s := float(GameData.SECTOR_CURVE[boss_variant]["hp_mult"]) * float(GameData.DIFFICULTY_PROFILES[difficulty_level]["enemy_hp_mult"])
	var acc: Color = GameData.SECTORS[boss_variant]["accent"]
	var sec: Color = GameData.SECTORS[boss_variant]["secondary"]

	match boss_variant:
		0: # SKY SOVEREIGN: Carrier Bay Fighter Scramble!
			if enemies.size() < 4:
				banner_requested.emit(boss_pos + Vector2(0.0, 56.0), "CARRIER SCRAMBLE!", sec, 18)
				_spawn_enemy(0, boss_pos + Vector2(-72.0, 24.0), hp_s * 0.75, 0, false)
				_spawn_enemy(0, boss_pos + Vector2(72.0, 24.0), hp_s * 0.75, 1, false)
			_boss_special_cd = 5.4 if boss_phase == 1 else 4.2
		1: # KURO-9: Lunging Cyber-Pincer Cross-Canyon Scissor Lasers!
			_boss_lunge = 1.0
			sfx_requested.emit("warning", 1.30)
			_spawn_boss_beam("left" if boss_left_hp > 0.0 else "core", Vector2(-22.0, 28.0), PI * 0.5 + 0.52, -0.44, 1.05, 1.15, 38.0, acc)
			_spawn_boss_beam("right" if boss_right_hp > 0.0 else "core", Vector2(22.0, 28.0), PI * 0.5 - 0.52, 0.44, 1.05, 1.15, 38.0, sec)
			_boss_special_cd = 4.6 if boss_phase == 1 else 3.5
		2: # KRAKEN-VII: Deploys Destructible Sonar Depth Mines (shoot near Kraken for bonus splash!)
			if enemies.size() < 5:
				for s: float in [-105.0, 105.0]:
					_spawn_enemy(9, boss_pos + Vector2(s, 42.0), hp_s * 0.70, int(s), false)
			_boss_special_cd = 4.8 if boss_phase == 1 else 3.6
		3: # LITHOS PRIME: Dual Refracting Prism Lance Sweep
			sfx_requested.emit("warning", 1.35)
			_spawn_boss_beam("core", Vector2(0.0, 30.0), PI * 0.5 - 0.35, 0.55, 1.05, 1.10, 42.0, acc)
			if boss_phase >= 2:
				_spawn_boss_beam("core", Vector2(0.0, 30.0), PI * 0.5 + 0.35, -0.55, 1.05, 1.10, 42.0, sec)
			_boss_special_cd = 4.8
		4: # IRONCLAD PROMETHEUS: Triple Tracking Sniper-Railgun Lock + EMP Pylons!
			_boss_lunge = 1.0
			sfx_requested.emit("warning", 1.40)
			_spawn_boss_beam("core", Vector2(0.0, 36.0), PI * 0.5, 0.0, 1.20, 0.65, 36.0, Color(0.45, 0.85, 1.0), true)
			if boss_left_hp > 0.0:
				_spawn_boss_beam("left", Vector2(0.0, 30.0), PI * 0.5, 0.0, 1.20, 0.65, 28.0, sec, true)
			if boss_right_hp > 0.0:
				_spawn_boss_beam("right", Vector2(0.0, 30.0), PI * 0.5, 0.0, 1.20, 0.65, 28.0, sec, true)
			if boss_phase >= 2 and enemies.size() < 4:
				_spawn_emp_pylon_pair(cx, -40.0, 230.0, hp_s * 0.72)
			_boss_special_cd = 4.5 if boss_phase == 1 else 3.5
		5: # VULCANUS FORGE TITAN: Summons Arena-Flanking Thermal Magma Geysers!
			sfx_requested.emit("warning", 1.22)
			var offset_v := _rng.randf_range(135.0, 255.0)
			_hazard_vents.append({"x": cx - offset_v, "age": 0.0, "telegraph": 1.35, "dur": 2.55, "fired": false})
			_hazard_vents.append({"x": cx + offset_v, "age": 0.0, "telegraph": 1.35, "dur": 2.55, "fired": false})
			if boss_phase >= 3:
				_spawn_boss_beam("core", Vector2(0.0, 38.0), PI * 0.5, 0.0, 1.25, 1.0, 52.0, Color(1.0, 0.48, 0.14))
			_boss_special_cd = 5.0 if boss_phase == 1 else 3.9
		6: # XENO-QUEEN MYCELIA: Births Volatile Bio-Spore Pods (shoot to splash-burn Mycelia!)
			if enemies.size() < 5:
				banner_requested.emit(boss_pos + Vector2(0.0, 56.0), "VOLATILE SPORE BLOOM!", acc, 18)
				for s: float in [-90.0, 90.0]:
					_spawn_enemy(11, boss_pos + Vector2(s, 36.0), hp_s * 0.68, int(s), false)
			_boss_special_cd = 4.6 if boss_phase == 1 else 3.5
		7: # BOREALIS SERAPH: Angelic Outward-Sweeping Twin Cryo-Wing Frost Beams!
			sfx_requested.emit("warning", 1.38)
			_spawn_boss_beam("core", Vector2(-18.0, 26.0), PI * 0.5 + 0.12, 0.46, 1.05, 1.15, 38.0, acc)
			_spawn_boss_beam("core", Vector2(18.0, 26.0), PI * 0.5 - 0.12, -0.46, 1.05, 1.15, 38.0, sec)
			_boss_special_cd = 4.6 if boss_phase == 1 else 3.5
		8: # ARCHON OMEGA: Summons Sliding-Aperture Firewall Gates + Matrix Cross-Beam!
			_spawn_firewall_gate(165.0 if boss_phase < 3 else 190.0, 210.0)
			if boss_phase >= 2:
				sfx_requested.emit("warning", 1.35)
				_spawn_boss_beam("core", Vector2(0.0, 32.0), PI * 0.5, 0.0, 1.15, 0.85, 42.0, acc, true)
			_boss_special_cd = 4.5 if boss_phase == 1 else 3.4
		_: # 9: EMPEROR HYPERION (4-Phase Grand Finale Spectacle!)
			sfx_requested.emit("warning", 1.28)
			if boss_phase == 2 or boss_phase == 4:
				if _gravity_wells.is_empty():
					_gravity_wells.append({"pos": Vector2(cx, 440.0), "radius": 225.0, "pull": 135.0, "age": 0.0, "dur": 4.2})
				# Closing Solar V-Jaws Mega-Beams!
				_spawn_boss_beam("core", Vector2(-24.0, 32.0), PI * 0.5 + 0.58, -0.36, 1.15, 1.20, 44.0, acc)
				_spawn_boss_beam("core", Vector2(24.0, 32.0), PI * 0.5 - 0.58, 0.36, 1.15, 1.20, 44.0, sec)
			if boss_phase >= 3:
				_spawn_firewall_gate(170.0, 215.0)
			if boss_phase == 1:
				_spawn_boss_beam("core", Vector2(0.0, 36.0), PI * 0.5, 0.0, 1.15, 0.95, 46.0, acc, true)
			_boss_special_cd = 4.6 if boss_phase <= 2 else 3.6


func _fire_boss_danmaku() -> void:
	var acc: Color = GameData.SECTORS[boss_variant]["accent"]
	var sec: Color = GameData.SECTORS[boss_variant]["secondary"]
	var hot := Color(1.0, 0.32, 0.56).lerp(acc, 0.35)
	var spd_s := _get_enemy_bullet_speed_scale()
	var rate_s := maxf(_enemy_fire_rate(lerpf(1.0, dynamic_rank, 0.5)), 0.65)

	# Sub-Modules (Wings / Pincers / Tentacles / Orbiting Prisms / Bit-Shields / Singularity Pylons)
	if boss_pattern_idx % 2 == 0:
		var wing_ways := 1 if boss_variant <= 1 else 3
		if boss_left_hp > 0.0:
			var lp := _get_boss_wing_pos(-1.0)
			var dir_l := (player_pos - lp).normalized()
			for k in range(-(wing_ways >> 1), (wing_ways >> 1) + 1):
				_spawn_enemy_bullet(lp + Vector2(0.0, 20.0), dir_l.rotated(float(k) * 0.24) * (275.0 * spd_s), EB_NEEDLE, sec, 6.8)
		if boss_right_hp > 0.0:
			var rp := _get_boss_wing_pos(1.0)
			var dir_r := (player_pos - rp).normalized()
			for k in range(-(wing_ways >> 1), (wing_ways >> 1) + 1):
				_spawn_enemy_bullet(rp + Vector2(0.0, 20.0), dir_r.rotated(float(k) * 0.24) * (275.0 * spd_s), EB_NEEDLE, sec, 6.8)

	# Bespoke Boss Core Danmaku Signatures!
	match boss_variant:
		0: # SKY SOVEREIGN: Criss-crossing twin Gatling streams & clean radial wave
			if boss_pattern_idx % 3 != 2:
				var sweep_a := sin(float(boss_pattern_idx) * 0.55) * 0.42
				for s: float in [-42.0, 42.0]:
					var d0 := Vector2.DOWN.rotated(sweep_a * (-1.0 if s < 0.0 else 1.0))
					_spawn_enemy_bullet(boss_pos + Vector2(s, 32.0), d0 * (290.0 * spd_s), EB_ORB, acc, 7.0)
				boss_fire_cd = 0.28 / rate_s
			else:
				for i in range(9):
					var a0 := PI * 0.15 + (float(i) / 8.0) * PI * 0.70
					_spawn_enemy_bullet(boss_pos + Vector2(0.0, 32.0), Vector2.RIGHT.rotated(a0) * (245.0 * spd_s), EB_STAR, sec, 7.2)
				if boss_phase >= 2 and not _pilot:
					var muzzle := boss_pos + Vector2(0, 32)
					_spawn_enemy_bullet(muzzle, muzzle.direction_to(player_pos) * (320.0 * spd_s), EB_HEAVY, acc, 9.0)
				boss_fire_cd = 0.72 / rate_s
		2: # KRAKEN-VII: Concentric Tidal Sonar Ring Waves with rhythmic safe gaps!
			var gap_idx := (boss_pattern_idx * 3) % 14
			for i in range(14):
				if i == gap_idx or i == (gap_idx + 1) % 14:
					continue
				var a2 := (float(i) / 14.0) * PI * 0.86 + PI * 0.07
				_spawn_enemy_bullet(boss_pos + Vector2(0.0, 30.0), Vector2.RIGHT.rotated(a2) * (250.0 * spd_s), EB_ORB, acc, 7.2)
			boss_fire_cd = (0.62 if boss_phase == 1 else 0.48) / rate_s
		6: # XENO-QUEEN MYCELIA: Intertwining Double-Helix DNA Bio-Plasma Streams!
			boss_spin_angle += 0.38
			for strand in range(2):
				var off_a := sin(boss_spin_angle + float(strand) * PI) * 0.48
				var col6 := acc if strand == 0 else sec
				_spawn_enemy_bullet(boss_pos + Vector2(off_a * 55.0, 34.0), Vector2.DOWN.rotated(off_a * 0.55) * (285.0 * spd_s), EB_ORB, col6, 7.4)
			if boss_pattern_idx % 4 == 0:
				var aim6 := (player_pos - boss_pos).normalized()
				for k6 in range(-1, 2):
					_spawn_enemy_bullet(boss_pos + Vector2(0.0, 36.0), aim6.rotated(float(k6) * 0.22) * (295.0 * spd_s), EB_HEAVY, sec, 8.2)
			boss_fire_cd = (0.26 if boss_phase == 1 else 0.20) / rate_s
		7: # BOREALIS SERAPH: 6-Fold Counter-Rotating Crystalline Snowflake Mandala!
			boss_spin_angle += 0.24
			for arm in range(6):
				var base_a := boss_spin_angle + float(arm) * (TAU / 6.0)
				_spawn_enemy_bullet(boss_pos, Vector2.RIGHT.rotated(base_a) * (255.0 * spd_s), EB_STAR, acc, 7.2)
				_spawn_enemy_bullet(boss_pos, Vector2.RIGHT.rotated(-base_a + 0.18) * (215.0 * spd_s), EB_NEEDLE, sec, 6.5)
			boss_fire_cd = (0.56 if boss_phase == 1 else 0.42) / rate_s
		8: # ARCHON OMEGA: 90-Degree Orthogonal Cyber-Matrix Grid Lanes!
			var shift_x := float((boss_pattern_idx % 3) - 1) * 42.0
			for col_i in range(-3, 4):
				var lx := clampf(boss_pos.x + float(col_i) * 118.0 + shift_x, arena_rect.position.x + 40.0, arena_rect.end.x - 40.0)
				_spawn_enemy_bullet(Vector2(lx, boss_pos.y + 34.0), Vector2(0.0, 275.0 * spd_s), EB_NEEDLE, acc, 6.8)
			if boss_phase >= 2 and (boss_pattern_idx % 2 == 1):
				var aim8 := (player_pos - boss_pos).normalized()
				for k8 in range(-1, 2):
					_spawn_enemy_bullet(boss_pos + Vector2(0.0, 34.0), aim8.rotated(float(k8) * 0.18) * (315.0 * spd_s), EB_STAR, sec, 7.2)
			boss_fire_cd = (0.64 if boss_phase == 1 else 0.48) / rate_s
		_: # Kuro-9, Lithos Prime, Prometheus, Vulcanus & 4-Phase Emperor Hyperion!
			var mode_pat := boss_pattern_idx % 3
			if mode_pat == 0:
				var spokes := 8 + mini(boss_variant, 6) * 2 + (3 if boss_phase >= 2 else 0) + (4 if boss_phase >= 4 else 0)
				boss_spin_angle += 0.31 if boss_phase < 3 else -0.37
				for s_i in range(spokes):
					var ang := boss_spin_angle + (float(s_i) / float(spokes)) * TAU
					_spawn_enemy_bullet(boss_pos + Vector2(0.0, 24.0), Vector2.RIGHT.rotated(ang) * (248.0 * spd_s), EB_ORB, hot, 7.0)
				if boss_phase >= 2 and (boss_pattern_idx % 2 == 1):
					var aim_d := (player_pos - boss_pos).normalized()
					for k_a in range(-1, 2):
						_spawn_enemy_bullet(boss_pos + Vector2(0.0, 34.0), aim_d.rotated(float(k_a) * 0.15) * (310.0 * spd_s), EB_NEEDLE, acc, 6.8)
				var base_cd0 := 0.54 if boss_phase == 1 else (0.42 if boss_phase == 2 else 0.34)
				boss_fire_cd = base_cd0 / rate_s
			elif mode_pat == 1:
				var to_p := (player_pos - boss_pos).normalized()
				var fan := 5 + (2 if boss_phase >= 2 else 0) + (2 if boss_phase >= 3 else 0)
				for f_i in range(fan):
					var off := (float(f_i) - float(fan - 1) * 0.5) * 0.15
					_spawn_enemy_bullet(boss_pos + Vector2(0.0, 38.0), to_p.rotated(off) * (315.0 * spd_s), EB_HEAVY if (f_i == fan >> 1) else EB_STAR, acc, 8.0)
				var base_cd1 := 0.72 if boss_phase == 1 else (0.54 if boss_phase == 2 else 0.44)
				boss_fire_cd = base_cd1 / rate_s
			else:
				var petals := 12 + mini(boss_variant, 6) * 2 + (4 if boss_phase >= 3 else 0)
				for p_i in range(petals):
					var ang_p := -boss_spin_angle * 1.3 + (float(p_i) / float(petals)) * TAU
					var spd_p := (210.0 + 52.0 * sin(float(p_i) * 2.0)) * spd_s
					_spawn_enemy_bullet(boss_pos, Vector2.RIGHT.rotated(ang_p) * spd_p, EB_STAR, sec, 6.8)
				var base_cd2 := 0.64 if boss_phase == 1 else (0.48 if boss_phase == 2 else 0.40)
				boss_fire_cd = base_cd2 / rate_s

	boss_pattern_idx += 1


# --- Projectile, Missile, Pickup & Shard Updates ---

func _spawn_player_bullet(pos: Vector2, vel: Vector2, kind: int, dmg: float, rad: float, aux: float, pierce: int) -> void:
	if _pb_count >= MAX_PLAYER_BULLETS:
		return
	var idx := _pb_count
	_pb_count += 1
	_pb_pos[idx] = pos
	_pb_vel[idx] = vel
	_pb_kind[idx] = kind
	_pb_dmg[idx] = dmg
	_pb_rad[idx] = rad
	_pb_age[idx] = 0.0
	_pb_aux[idx] = aux
	_pb_pierce[idx] = pierce


func _remove_player_bullet(idx: int) -> void:
	var last := _pb_count - 1
	if idx != last:
		_pb_pos[idx] = _pb_pos[last]
		_pb_vel[idx] = _pb_vel[last]
		_pb_kind[idx] = _pb_kind[last]
		_pb_dmg[idx] = _pb_dmg[last]
		_pb_rad[idx] = _pb_rad[last]
		_pb_age[idx] = _pb_age[last]
		_pb_aux[idx] = _pb_aux[last]
		_pb_pierce[idx] = _pb_pierce[last]
	_pb_count = last


func _update_player_bullets(delta: float) -> void:
	var i := 0
	while i < _pb_count:
		var age := _pb_age[i] + delta
		_pb_age[i] = age
		var kind := _pb_kind[i]
		var pos := _pb_pos[i]
		var vel := _pb_vel[i]

		if kind == PB_PLASMA_HELIX:
			# Sinusoidal DNA wave motion
			vel.x = cos(age * 20.0) * 320.0 * _pb_aux[i]
			_pb_vel[i] = vel
		elif kind == PB_CHRONO_BLADE:
			var tgt := _find_nearest_hostile_pos(pos)
			if tgt.y > -200.0:
				var desired := (tgt - pos).normalized() * 760.0
				vel = vel.lerp(desired, clampf(delta * 9.5, 0.0, 1.0))
				_pb_vel[i] = vel

		pos += vel * delta
		_pb_pos[i] = pos

		if age > 2.6 or pos.y < -70.0 or pos.y > arena_rect.end.y + 60.0 or pos.x < arena_rect.position.x - 60.0 or pos.x > arena_rect.end.x + 60.0:
			_remove_player_bullet(i)
			continue

		var rad := _pb_rad[i]
		var dmg := _pb_dmg[i]
		var hit := false

		# Check enemy hits
		for e_i in range(enemies.size() - 1, -1, -1):
			var e: Dictionary = enemies[e_i]
			var ep: Vector2 = e["pos"]
			var er := float(e["radius"]) + rad
			if pos.distance_squared_to(ep) <= er * er:
				hit = true
				_on_player_projectile_impact(kind, pos, dmg, _pb_aux[i], "enemy", e_i)
				break

		# Check Colossal Boss hits (Wing Modules first, then Core!)
		if not hit and boss_active and not boss_entering:
			if boss_left_hp > 0.0:
				var lp := _get_boss_wing_pos(-1.0)
				if pos.distance_squared_to(lp) <= (38.0 + rad) * (38.0 + rad):
					hit = true
					_on_player_projectile_impact(kind, pos, dmg, _pb_aux[i], "boss_left", -1)
			if not hit and boss_right_hp > 0.0:
				var rp := _get_boss_wing_pos(1.0)
				if pos.distance_squared_to(rp) <= (38.0 + rad) * (38.0 + rad):
					hit = true
					_on_player_projectile_impact(kind, pos, dmg, _pb_aux[i], "boss_right", -1)
			if not hit and pos.distance_squared_to(boss_pos) <= (64.0 + rad) * (64.0 + rad):
				hit = true
				# The solid core stops a piercing round. Otherwise it deals
				# damage again every frame that it remains inside the core.
				_pb_pierce[i] = 1
				_on_player_projectile_impact(kind, pos, dmg, _pb_aux[i], "boss_core", -1)

		if hit:
			var rem_pierce := _pb_pierce[i] - 1
			if rem_pierce <= 0:
				_remove_player_bullet(i)
				continue
			else:
				_pb_pierce[i] = rem_pierce
				_pb_dmg[i] = dmg * 0.75
				_pb_pos[i] = pos + vel.normalized() * 28.0

		i += 1


func _on_player_projectile_impact(kind: int, pos: Vector2, dmg: float, aux: float, target_kind: String, target_idx: int) -> void:
	var col: Color = GameData.WEAPONS[weapon_type]["color"]
	if kind == PB_DRONE_BOLT:
		col = Color(1.0, 0.82, 0.30)
	elif kind == PB_CHRONO_BLADE:
		col = Color(1.0, 0.30, 0.86)

	var is_piercing := (kind == PB_RAIL_SLUG or kind == PB_CHRONO_BLADE)
	if kind == PB_RAIL_SLUG and target_kind == "enemy" and systems.has(Evo.THUNDER) and chrono_timer > 0:
		enemies[target_idx]["frozen"] = 1.25
	# Lethal hits remove the target and shift the next enemy into its slot.
	var ignore := target_idx if target_kind == "enemy" and enemies[target_idx]["hp"] > dmg else -1
	_apply_direct_target_damage(target_kind, target_idx, dmg, pos, col, true, is_piercing)
	systems.on_impact(kind, pos, dmg, ignore)

	if kind == PB_PLASMA_MORTAR:
		_trigger_aoe_blast(pos, maxf(aux, 64.0), dmg * 0.65, Color(0.24, 1.0, 0.56))
	elif kind == PB_RAIL_SLUG:
		_discharge_chain_lightning(pos, dmg * 0.48, clampi(int(aux), 1, 4), ignore)


func _trigger_aoe_blast(center: Vector2, radius: float, splash_dmg: float, col: Color) -> void:
	_aoe_rings.append({"pos": center, "max_r": radius, "col": col, "age": 0.0, "dur": 0.28})
	if lights != null:
		lights.spawn_flash(center, col, 1.35, radius * 2.1, 0.22)
	var r2 := radius * radius
	for e_i in range(enemies.size() - 1, -1, -1):
		if e_i >= enemies.size():
			continue
		var ep: Vector2 = enemies[e_i]["pos"]
		if ep.distance_squared_to(center) <= r2:
			_damage_enemy(e_i, splash_dmg, ep, col, false)
	if boss_active and not boss_entering:
		if boss_pos.distance_squared_to(center) <= (radius + 58.0) * (radius + 58.0):
			_damage_boss_part("boss_core", splash_dmg * 0.75, center, col)


func _discharge_chain_lightning(origin: Vector2, arc_dmg: float, max_jumps: int, ignore_enemy_idx: int) -> void:
	var jumps := 0
	var cur_from := origin
	var arc_col := Color(0.56, 0.78, 1.0)
	for e_i in range(enemies.size() - 1, -1, -1):
		if jumps >= max_jumps or e_i >= enemies.size():
			break
		if e_i == ignore_enemy_idx:
			continue
		var ep: Vector2 = enemies[e_i]["pos"]
		if ep.distance_squared_to(cur_from) <= 230.0 * 230.0:
			_lightning_arcs.append({"a": cur_from, "b": ep, "col": arc_col, "age": 0.0, "dur": 0.16})
			if systems.has(Evo.THUNDER) and chrono_timer > 0:
				enemies[e_i]["frozen"] = 1.25
			_damage_enemy(e_i, arc_dmg, ep, arc_col, false)
			cur_from = ep
			jumps += 1

	if jumps < max_jumps and boss_active and not boss_entering:
		if boss_left_hp > 0.0 and _get_boss_wing_pos(-1.0).distance_squared_to(cur_from) <= 250.0 * 250.0:
			var lp := _get_boss_wing_pos(-1.0)
			_lightning_arcs.append({"a": cur_from, "b": lp, "col": arc_col, "age": 0.0, "dur": 0.16})
			_damage_boss_part("boss_left", arc_dmg * 0.8, lp, arc_col, false)
			cur_from = lp
			jumps += 1
		if jumps < max_jumps and boss_right_hp > 0.0 and _get_boss_wing_pos(1.0).distance_squared_to(cur_from) <= 250.0 * 250.0:
			var rp := _get_boss_wing_pos(1.0)
			_lightning_arcs.append({"a": cur_from, "b": rp, "col": arc_col, "age": 0.0, "dur": 0.16})
			_damage_boss_part("boss_right", arc_dmg * 0.8, rp, arc_col, false)
			cur_from = rp
			jumps += 1
		if jumps < max_jumps and boss_pos.distance_squared_to(cur_from) <= 260.0 * 260.0:
			_lightning_arcs.append({"a": cur_from, "b": boss_pos, "col": arc_col, "age": 0.0, "dur": 0.16})
			_damage_boss_part("boss_core", arc_dmg * 0.8, boss_pos, arc_col, false)


func _damage_targets_in_beam_column(beam_x: float, max_y: float, half_w: float, dmg: float) -> void:
	var col := Color(0.24, 0.94, 1.0)
	for e_i in range(enemies.size() - 1, -1, -1):
		if e_i >= enemies.size():
			continue
		var ep: Vector2 = enemies[e_i]["pos"]
		var er := float(enemies[e_i]["radius"])
		if ep.y < max_y and absf(ep.x - beam_x) <= half_w + er:
			_damage_enemy(e_i, dmg, ep, col, false)
	if boss_active and not boss_entering and boss_pos.y < max_y:
		if boss_left_hp > 0.0 and absf(_get_boss_wing_pos(-1.0).x - beam_x) <= half_w + 36.0:
			_damage_boss_part("boss_left", dmg, _get_boss_wing_pos(-1.0), col)
		if boss_right_hp > 0.0 and absf(_get_boss_wing_pos(1.0).x - beam_x) <= half_w + 36.0:
			_damage_boss_part("boss_right", dmg, _get_boss_wing_pos(1.0), col)
		if absf(boss_pos.x - beam_x) <= half_w + 62.0:
			_damage_boss_part("boss_core", dmg, boss_pos, col)


func _spawn_missile(pos: Vector2, vel: Vector2, dmg: float) -> void:
	if _ms_count >= MAX_MISSILES:
		return
	var idx := _ms_count
	_ms_count += 1
	_ms_pos[idx] = pos
	_ms_prev[idx] = pos
	_ms_vel[idx] = vel
	_ms_dmg[idx] = dmg
	_ms_age[idx] = 0.0


func _remove_missile(idx: int) -> void:
	var last := _ms_count - 1
	if idx != last:
		_ms_pos[idx] = _ms_pos[last]
		_ms_prev[idx] = _ms_prev[last]
		_ms_vel[idx] = _ms_vel[last]
		_ms_dmg[idx] = _ms_dmg[last]
		_ms_age[idx] = _ms_age[last]
	_ms_count = last


func _update_missiles(delta: float) -> void:
	var i := 0
	while i < _ms_count:
		var age := _ms_age[i] + delta
		_ms_age[i] = age
		var pos := _ms_pos[i]
		_ms_prev[i] = pos
		var vel := _ms_vel[i]

		var tgt := _find_nearest_hostile_pos(pos)
		if tgt.y > -200.0 and age > 0.08:
			var desired := (tgt - pos).normalized() * 720.0
			vel = vel.lerp(desired, clampf(delta * 8.5, 0.0, 1.0))
		else:
			vel.y = move_toward(vel.y, -720.0, 950.0 * delta)

		pos += vel * delta
		_ms_vel[i] = vel
		_ms_pos[i] = pos

		if age > 3.0 or pos.y < -80.0:
			_remove_missile(i)
			continue

		var hit := false
		for e_i in range(enemies.size() - 1, -1, -1):
			var ep: Vector2 = enemies[e_i]["pos"]
			var er := float(enemies[e_i]["radius"]) + 14.0
			if pos.distance_squared_to(ep) <= er * er:
				hit = true
				_trigger_aoe_blast(pos, 56.0, _ms_dmg[i], Color(1.0, 0.56, 0.20))
				hit_spark_triggered.emit(pos, Color(1.0, 0.62, 0.22), true)
				break

		if not hit and boss_active and not boss_entering:
			if pos.distance_squared_to(boss_pos) <= 72.0 * 72.0:
				hit = true
				_damage_boss_part("boss_core", _ms_dmg[i], pos, Color(1.0, 0.56, 0.20))
				_trigger_aoe_blast(pos, 56.0, _ms_dmg[i] * 0.4, Color(1.0, 0.56, 0.20))

		if hit:
			if systems.has(Evo.STORM):
				_discharge_chain_lightning(pos, _ms_dmg[i] * 0.7, 3, -1)
			_remove_missile(i)
			continue
		i += 1


func _find_nearest_hostile_pos(from_pos: Vector2) -> Vector2:
	var best_d2 := 1.0e12
	var best_p := Vector2(0.0, -999.0)
	for e in enemies:
		var ep: Vector2 = e["pos"]
		if ep.y >= 28.0:
			var d2 := from_pos.distance_squared_to(ep)
			if d2 < best_d2:
				best_d2 = d2
				best_p = ep
	if boss_active and not boss_entering:
		if boss_left_hp > 0.0:
			var lp := _get_boss_wing_pos(-1.0)
			if from_pos.distance_squared_to(lp) < best_d2:
				best_d2 = from_pos.distance_squared_to(lp)
				best_p = lp
		if boss_right_hp > 0.0:
			var rp := _get_boss_wing_pos(1.0)
			if from_pos.distance_squared_to(rp) < best_d2:
				best_d2 = from_pos.distance_squared_to(rp)
				best_p = rp
		if from_pos.distance_squared_to(boss_pos) < best_d2:
			best_p = boss_pos
	return best_p


# --- Damage, Destruction, Pickups & Boss Defeat Logic ---

func _apply_direct_target_damage(target_kind: String, target_idx: int, dmg: float, hit_pos: Vector2, col: Color, emit_spark: bool, armor_piercing: bool = false) -> void:
	if target_kind == "enemy":
		if target_idx >= 0 and target_idx < enemies.size():
			var eff_dmg := dmg
			var eff_col := col
			var e_chk: Dictionary = enemies[target_idx]
			if int(e_chk["arch"]) == 13: # Aegis Bulwark Vanguard Directional Frontal Riot-Shield!
				var ep_b: Vector2 = e_chk["pos"]
				var hit_front := (hit_pos.y > ep_b.y + 4.0) and (absf(hit_pos.x - ep_b.x) < 25.0)
				if hit_front and not armor_piercing:
					eff_dmg *= 0.48
					eff_col = Color(0.32, 0.96, 1.0)
				elif not hit_front:
					eff_dmg *= 1.45
					eff_col = Color(1.0, 0.88, 0.28)
			_damage_enemy(target_idx, eff_dmg, hit_pos, eff_col, emit_spark)
	else:
		_damage_boss_part(target_kind, dmg, hit_pos, col, emit_spark)


func _damage_enemy(idx: int, dmg: float, hit_pos: Vector2, col: Color, emit_spark: bool) -> void:
	if idx < 0 or idx >= enemies.size():
		return
	var e: Dictionary = enemies[idx]
	# Enemies must enter the playfield before a high-power spread or splash
	# attack can destroy them and leave their reward above the top edge.
	var ep: Vector2 = e["pos"]
	if ep.y < 28.0:
		return
	var hp := float(e["hp"]) - dmg
	e["hp"] = hp
	e["flash"] = 1.0
	if emit_spark:
		hit_spark_triggered.emit(hit_pos, col, false)

	if hp > 0.0:
		return

	# Enemy Destroyed!
	var arch := int(e["arch"])
	var pts := int(round(float(e["score"]) * chain_mult))
	var n_shards := int(e["shards"])
	var drops_pu := bool(e["drops_powerup"])
	var gid_killed := int(e.get("pair_id", 0))
	var is_heavy := (arch == 3 or arch == 4 or arch == 5 or arch == 7 or arch == 13 or arch == 15 or arch == 16 or arch == 19 or arch == 21)

	enemies.remove_at(idx)

	score += pts
	combo_kills += 1
	if refits.has(Module.REPAIR):
		hull = minf(max_hull, hull + 2.0)
	total_run_kills += 1
	sector_enemies_killed += 1
	systems.on_kill(e, ep)
	chain_mult = minf(16.0, chain_mult + (0.28 if is_heavy else 0.14))
	chain_timer = 5.4
	# Gradually reward sustained untouched mastery in Dynamic Rank (capped gently at 1.14)
	dynamic_rank = clampf(dynamic_rank + (0.0045 if is_heavy else 0.0018), 0.84, 1.14)
	if overdrive_timer <= 0.0:
		overdrive_charge = minf(100.0, overdrive_charge + (2.3 if is_heavy else 1.0))

	var exp_col: Color = GameData.SECTORS[sector_index]["accent"] if arch >= 6 else Color(1.0, 0.56, 0.20)
	explosion_triggered.emit(ep, 95.0 if is_heavy else 58.0, exp_col, is_heavy)
	sfx_requested.emit("explosion_major" if is_heavy else "explosion", _rng.randf_range(0.92, 1.12))
	if is_heavy:
		camera_shake_requested.emit(0.22)
		haptics_requested.emit(20, 0.42)
	if lights != null:
		lights.spawn_flash(ep, exp_col, 1.55 if is_heavy else 1.05, 240.0 if is_heavy else 150.0, 0.26)

	# Split Large Crystal Asteroid into 2 Medium Asteroids, or trigger Chain-Reaction Arena Objects!
	if arch == 7:
		for s: float in [-1.0, 1.0]:
			_spawn_enemy(8, ep + Vector2(s * 24.0, 6.0), 1.0 + float(sector_index) * 0.2, int(s + 1.0), false)
	elif arch == 9: # Abyssal Sonar Depth Mine: Friendly Hydro-Shockwave blasts nearby enemies & Kraken!
		_trigger_aoe_blast(ep, 148.0, 115.0 * damage_mult, Color(0.14, 0.96, 0.86))
		banner_requested.emit(ep, "SONAR BLAST!", Color(0.20, 0.96, 0.88), 16)
	elif arch == 10: # EMP Tesla Pylon: Snaps barrier & surges Overdrive!
		if overdrive_timer <= 0.0:
			overdrive_charge = minf(100.0, overdrive_charge + 9.0)
		banner_requested.emit(ep, "EMP BARRIER SNAPPED!", Color(0.45, 0.85, 1.0), 16)
	elif arch == 11: # Volatile Xeno-Spore Pod: Acid Splash melts nearby alien swarm & burns Mycelia!
		_trigger_aoe_blast(ep, 156.0, 135.0 * damage_mult, Color(0.58, 1.0, 0.22))
		banner_requested.emit(ep, "BIO-ACID SPLASH!", Color(0.58, 1.0, 0.24), 16)
	elif arch == 17: # Bio-Splitter Mitosis Wyrm: Splits into 2 fast Micro-Swarmer Interceptors!
		var sw_hp_scale := float(GameData.SECTOR_CURVE[sector_index]["hp_mult"]) * float(GameData.DIFFICULTY_PROFILES[difficulty_level]["enemy_hp_mult"])
		for ms_s: float in [-1.0, 1.0]:
			_spawn_enemy(18, ep + Vector2(ms_s * 30.0, 8.0), sw_hp_scale * 0.85, int(ms_s + 1.0), false)
	elif arch == 19: # Golden Aether Courier: Treasure Jackpot Shower + Guaranteed Special Power-Up!
		for g_i in range(6):
			_spawn_shard(ep + Vector2(_rng.randf_range(-28.0, 28.0), _rng.randf_range(-20.0, 20.0)), 1)
		var special_pickups: Array[int] = [
			GameData.PickupType.ORBITAL_GLAIVES,
			GameData.PickupType.CRYO_NOVA,
			GameData.PickupType.MISSILE_SWARM,
			GameData.PickupType.HOLO_DECOY,
			GameData.PickupType.VORTEX_BOMB,
			GameData.PickupType.NANO_MATRIX,
		]
		_spawn_pickup(ep, special_pickups[_rng.randi_range(0, special_pickups.size() - 1)])
		banner_requested.emit(ep - Vector2(0.0, 20.0), "✦ COURIER JACKPOT! ✦", Color(1.0, 0.88, 0.28), 22)
		drops_pu = false
	elif arch == 21: # Rotating Laser Windmill Reactor Hub Shattered!
		banner_requested.emit(ep, "★ LASER MILL SHATTERED! ★", Color(1.0, 0.78, 0.26), 19)
	elif (arch == 20 or arch == 22) and gid_killed > 0:
		# Check if every mounted Turret & Supply Vault on this Gantry Bridge has been cleared!
		var remaining_on_gantry := 0
		for rem_e in enemies:
			var ra := int(rem_e["arch"])
			if (ra == 20 or ra == 22) and int(rem_e.get("pair_id", 0)) == gid_killed:
				remaining_on_gantry += 1
		if remaining_on_gantry == 0:
			score += int(round(1500.0 * chain_mult))
			for gs_i in range(4):
				_spawn_shard(ep + Vector2(_rng.randf_range(-24.0, 24.0), _rng.randf_range(-16.0, 16.0)), 1)
			banner_requested.emit(ep - Vector2(0.0, 18.0), "★ GANTRY CLEARED +1500! ★", Color(0.35, 1.0, 0.78), 19)

	var shard_mult := float(GameData.DIFFICULTY_PROFILES[difficulty_level]["shard_mult"])
	var raw_sh := float(n_shards) * 0.58 * shard_mult
	var eff_shards := int(floor(raw_sh)) + (1 if _rng.randf() < fposmod(raw_sh, 1.0) else 0)
	for s_i in range(eff_shards):
		_spawn_shard(ep, 1)

	# Low-Hull Mercy Repair Pity Director (at most 1 emergency Mercy Repair Cell per sector!)
	var hull_ratio := hull / maxf(max_hull, 1.0)
	if hull_ratio < 0.40 and _mercy_drops_this_sector < 1:
		_mercy_repair_pity += (0.36 if is_heavy else 0.12)
		if _mercy_repair_pity >= 1.0:
			_mercy_repair_pity = 0.0
			_mercy_drops_this_sector += 1
			_spawn_pickup(ep, GameData.PickupType.SHIELD_CELL)
			return

	var bonus_chance := 0.22 if is_heavy else 0.075
	if not _pilot:
		bonus_chance *= 0.45
	if drops_pu or _rng.randf() < bonus_chance:
		_spawn_random_tactical_pickup(ep)


func _damage_boss_part(part: String, dmg: float, hit_pos: Vector2, col: Color, emit_spark: bool = true) -> void:
	if not boss_active or boss_entering:
		return
	if emit_spark and _rng.randf() < 0.45:
		hit_spark_triggered.emit(hit_pos, col, false)

	if part == "boss_left" and boss_left_hp > 0.0:
		boss_left_hp -= dmg
		boss_left_flash = 1.0
		boss_hp = maxf(1.0, boss_hp - dmg * 0.25)
		if boss_left_hp <= 0.0:
			boss_left_hp = 0.0
			_on_boss_wing_destroyed(_get_boss_wing_pos(-1.0), "PORT WING DESTROYED!")
	elif part == "boss_right" and boss_right_hp > 0.0:
		boss_right_hp -= dmg
		boss_right_flash = 1.0
		boss_hp = maxf(1.0, boss_hp - dmg * 0.25)
		if boss_right_hp <= 0.0:
			boss_right_hp = 0.0
			_on_boss_wing_destroyed(_get_boss_wing_pos(1.0), "STARBOARD WING DESTROYED!")
	else:
		# Reduced core damage while both armored wing pylons are still shielding it
		var armor_factor := 1.0
		if boss_left_hp > 0.0 and boss_right_hp > 0.0:
			armor_factor = 0.72 if _pilot else 0.45
		var eff_dmg := dmg * armor_factor
		boss_hp -= eff_dmg
		boss_hit_flash = 1.0
		if overdrive_timer <= 0.0:
			overdrive_charge = minf(100.0, overdrive_charge + eff_dmg * 0.0022)
		if boss_hp <= 0.0:
			_on_boss_defeated()


func _on_boss_wing_destroyed(wpos: Vector2, msg: String) -> void:
	var acc: Color = GameData.SECTORS[boss_variant]["accent"]
	explosion_triggered.emit(wpos, 185.0, acc, true)
	sfx_requested.emit("explosion_major", 0.92)
	camera_shake_requested.emit(0.42)
	haptics_requested.emit(38, 0.70)
	_hitstop_timer = 0.035
	score += int(round(3500.0 * chain_mult))
	for i in range(6):
		_spawn_shard(wpos, 1)
	if lights != null:
		lights.spawn_flash(wpos, acc, 2.0, 320.0, 0.40)
	if boss_left_hp > 0.0 or boss_right_hp > 0.0:
		msg = "CORE EXPOSED!"
	banner_requested.emit(wpos, msg, Color(1.0, 0.86, 0.30), 22)


func _on_boss_defeated() -> void:
	var bpos := boss_pos
	var acc: Color = GameData.SECTORS[boss_variant]["accent"]
	boss_active = false
	boss_telegraph_timer = 0.0
	boss_laser_firing = 0.0

	_cancel_enemy_bullets_to_shards(bpos, 1500.0, true)
	enemies.clear()

	score += int(round((12000.0 + float(boss_variant) * 3500.0) * chain_mult))
	total_run_kills += 1
	sector_enemies_killed += 1
	_hitstop_timer = 0.055

	explosion_triggered.emit(bpos, 420.0, acc, true)
	explosion_triggered.emit(bpos + Vector2(-75.0, 20.0), 240.0, Color(1.0, 0.65, 0.2), true)
	explosion_triggered.emit(bpos + Vector2(75.0, -20.0), 240.0, Color(1.0, 0.85, 0.3), true)
	sfx_requested.emit("boss_defeat", 1.0)
	camera_shake_requested.emit(0.85)
	haptics_requested.emit(85, 0.95)
	if lights != null:
		lights.spawn_flash(bpos, Color(1.0, 0.9, 0.6), 2.4, 520.0, 0.65)

	for i in range(18):
		_spawn_shard(bpos + Vector2(_rng.randf_range(-65.0, 65.0), _rng.randf_range(-40.0, 40.0)), 1)

	var s_info: Dictionary = GameData.SECTORS[boss_variant]
	banner_requested.emit(bpos, "★ %s OBLITERATED! ★" % str(s_info["boss_name"]), Color(1.0, 0.90, 0.34), 28)

	if game_mode == GameData.GameMode.DAILY:
		_sector_clear_freeze = 2.4
	elif game_mode == GameData.GameMode.CAMPAIGN:
		_sector_clear_freeze = 2.4
		systems.boss_reward()
		sector_cleared.emit(sector_index + 1, sector_damage_taken, sector_enemies_killed, sector_enemies_spawned)
		checkpoint_reached.emit()
	elif game_mode == GameData.GameMode.BOSS_RUSH:
		_spawn_pickup(bpos + Vector2(-42.0, 25.0), GameData.PickupType.SHIELD_CELL)
		_spawn_pickup(bpos + Vector2(42.0, 25.0), GameData.PickupType.HYPER_POWER)
		boss_rush_stage += 1
		if boss_rush_stage >= GameData.SECTOR_COUNT:
			_sector_clear_freeze = 2.2
		else:
			sector_index = boss_rush_stage % GameData.SECTOR_COUNT
			_begin_sector_waves(sector_index)
	else:
		# Endless Hyper-Gauntlet advances seamlessly into the next Sector!
		_spawn_pickup(bpos, GameData.PickupType.SHIELD_CELL)
		sector_index = (sector_index + 1) % GameData.SECTOR_COUNT
		if sector_index == 0:
			endless_cycle += 1
		_begin_sector_waves(sector_index)


func _advance_after_sector_clear() -> void:
	if game_mode == GameData.GameMode.DAILY:
		campaign_victory_triggered.emit()
		return
	if game_mode == GameData.GameMode.BOSS_RUSH and boss_rush_stage >= GameData.SECTOR_COUNT:
		campaign_victory_triggered.emit()
		return

	if game_mode == GameData.GameMode.CAMPAIGN:
		if sector_index + 1 >= GameData.SECTOR_COUNT:
			campaign_victory_triggered.emit()
			return
		sector_index += 1
		_pb_count = 0
		_ms_count = 0
		pickups.clear()
		_active_lasers.clear()
		_lightning_arcs.clear()
		_aoe_rings.clear()
		hull = minf(max_hull, hull + max_hull * 0.45)
		shield = max_shield
		reflective_charges = maxi(reflective_charges, 1)
		_begin_sector_waves(sector_index)
		systems.plan_routes()
		checkpoint_reached.emit()


# --- Enemy Bullets, Bullet-Graze & Player Shield/Hull Damage ---

func _spawn_enemy_bullet(pos: Vector2, vel: Vector2, kind: int, col: Color, rad: float) -> void:
	if systems.daily == C.Daily.HELL:
		_insert_enemy_bullet(pos, vel.rotated(0.115), kind, col, rad)
	_insert_enemy_bullet(pos, vel, kind, col, rad)


func _insert_enemy_bullet(pos: Vector2, vel: Vector2, kind: int, col: Color, rad: float) -> void:
	if _eb_count >= MAX_ENEMY_BULLETS:
		return
	var idx := _eb_count
	_eb_count += 1
	_eb_pos[idx] = pos
	_eb_vel[idx] = vel
	_eb_kind[idx] = kind
	_eb_col[idx] = col
	_eb_rad[idx] = rad
	_eb_age[idx] = 0.0
	_eb_grazed[idx] = 0


func _remove_enemy_bullet(idx: int) -> void:
	var last := _eb_count - 1
	if idx != last:
		_eb_pos[idx] = _eb_pos[last]
		_eb_vel[idx] = _eb_vel[last]
		_eb_kind[idx] = _eb_kind[last]
		_eb_col[idx] = _eb_col[last]
		_eb_rad[idx] = _eb_rad[last]
		_eb_age[idx] = _eb_age[last]
		_eb_grazed[idx] = _eb_grazed[last]
	_eb_count = last


func _cancel_enemy_bullets_to_shards(center: Vector2, radius: float, spawn_gems: bool) -> int:
	var r2 := radius * radius
	var canceled := 0
	var gems_spawned := 0
	var i := 0
	while i < _eb_count:
		var bp := _eb_pos[i]
		if bp.distance_squared_to(center) <= r2:
			canceled += 1
			score += 150
			if spawn_gems and gems_spawned < 10 and (canceled % 3 == 1):
				_spawn_shard(bp, 1)
				gems_spawned += 1
			_remove_enemy_bullet(i)
			continue
		i += 1
	return canceled


func _update_enemy_bullets(delta: float, player_delta: float) -> void:
	var time_dilate := 0.28 if (overdrive_timer > 0.0 and ship_type == GameData.ShipType.PHANTOM) else 1.0
	if cryo_slow_timer > 0.0:
		time_dilate = minf(time_dilate, 0.50)
	var dt := minf(delta, player_delta * time_dilate)
	var graze_r2 := graze_radius * graze_radius
	var total_drones := drone_count

	var i := 0
	while i < _eb_count:
		_eb_age[i] = _eb_age[i] + dt
		# Subtle crosswind/riptide drift on light enemy bullets!
		var b_vel := _eb_vel[i]
		if absf(stage_wind_x) > 1.0 and _eb_kind[i] != EB_HEAVY and _eb_kind[i] != EB_NEEDLE:
			b_vel.x += stage_wind_x * 0.22
		var bp := _eb_pos[i] + b_vel * dt
		_eb_pos[i] = bp

		if bp.y < -60.0 or bp.y > arena_rect.end.y + 60.0 or bp.x < arena_rect.position.x - 60.0 or bp.x > arena_rect.end.x + 60.0:
			_remove_enemy_bullet(i)
			continue

		# High-tier Wingman Drones, Orbital Plasma Glaives & Holo-Decoy Mirage intercept popcorn bullets!
		var blocked_by_drone := false
		if _eb_kind[i] != EB_HEAVY:
			if total_drones >= 2 or refits.has(Module.WINGMAN):
				for d_i in range(total_drones):
					var dp := _get_drone_world_pos(d_i, total_drones)
					if bp.distance_squared_to(dp) <= 16.0 * 16.0:
						hit_spark_triggered.emit(bp, Color(1.0, 0.85, 0.35), false)
						blocked_by_drone = true
						break
			if not blocked_by_drone and glaive_timer > 0.0:
				for g_i in range(3):
					if bp.distance_squared_to(_get_glaive_pos(g_i)) <= 21.0 * 21.0:
						hit_spark_triggered.emit(bp, Color(1.0, 0.65, 0.18), false)
						blocked_by_drone = true
						break
			if not blocked_by_drone and holo_decoy_timer > 0.0:
				if bp.distance_squared_to(holo_decoy_pos) <= 25.0 * 25.0:
					hit_spark_triggered.emit(bp, Color(0.84, 0.38, 1.0), false)
					blocked_by_drone = true
		if blocked_by_drone:
			_remove_enemy_bullet(i)
			continue

		var brad := _eb_rad[i]
		var hit_r := hitbox_radius + brad * 0.72
		var dist2 := bp.distance_squared_to(player_pos)

		if _dash_swept and _dash_from != player_pos:
			dist2 = bp.distance_squared_to(Geometry2D.get_closest_point_to_segment(bp, _dash_from, player_pos))
		if dist2 <= hit_r * hit_r:
			if dash_timer > 0 or _dash_swept:
				_remove_enemy_bullet(i)
				systems.phase_counter(bp)
				continue
			var mirror := systems.has(Evo.MIRROR) and systems.mirror_cd <= 0 and _eb_kind[i] != EB_HEAVY
			if (reflective_charges > 0 or mirror) and invuln_timer <= 0.0:
				if mirror:
					systems.mirror_cd = 3.0
				else:
					reflective_charges -= 1
				shield_hit_flash = 1.0
				sfx_requested.emit("shield_reflect", 1.15)
				banner_requested.emit(player_pos - Vector2(0.0, 46.0), "AEGIS REFLECT!", Color(0.35, 0.95, 1.0), 18)
				_spawn_player_bullet(bp, -_eb_vel[i].normalized() * 980.0, PB_VULCAN_HEAVY, 45.0 * damage_mult, 9.5, 0.0, 2)
				_remove_enemy_bullet(i)
				continue
			else:
				var b_dmg := (28.0 if _eb_kind[i] == EB_HEAVY else 18.0) * float(GameData.SECTOR_CURVE[sector_index]["dmg_mult"])
				_remove_enemy_bullet(i)
				_damage_player(b_dmg, bp)
				continue

		# Bullet-Graze Risk/Reward Energy Harvest!
		if _eb_grazed[i] == 0 and dist2 <= graze_r2:
			_eb_grazed[i] = 1
			systems.graze()
			score += int(round(85.0 * chain_mult * (3 if systems.daily == C.Daily.HELL else 1)))
			chain_mult = minf(16.0, chain_mult + 0.08)
			chain_timer = maxf(chain_timer, 4.2)
			if overdrive_timer <= 0.0:
				overdrive_charge = minf(100.0, overdrive_charge + 1.5)
			_lightning_arcs.append({"a": player_pos, "b": bp, "col": Color(0.35, 0.98, 1.0), "age": 0.0, "dur": 0.11})
			sfx_requested.emit("graze", _rng.randf_range(1.0, 1.25))
			haptics_requested.emit(10, 0.18)

		i += 1


func _damage_player(raw_amount: float, hit_pos: Vector2) -> void:
	if invuln_timer > 0.0 or overdrive_timer > 0.0:
		return

	var dmg_mult := float(GameData.DIFFICULTY_PROFILES[difficulty_level]["damage_taken_mult"])
	systems.damage_taken()
	var amount := raw_amount * dmg_mult
	if systems.has_tech(Tech.FORTRESS) and is_focusing:
		amount *= 0.5
	if systems.daily == C.Daily.GLASS:
		amount = 1

	invuln_timer = 0.78
	shield_regen_delay = 4.6
	shield_hit_flash = 1.0
	sector_damage_taken += int(round(amount))

	var rem := amount
	# Shield-Gate only activates if shield was at >= 92% full charge when struck
	var had_full_shield_gate := (max_shield >= 20.0 and shield >= max_shield * 0.92)
	if shield > 0.0:
		var absorbed := minf(shield, rem)
		shield -= absorbed
		rem -= absorbed
		sfx_requested.emit("shield_hit", 1.0)
		hit_spark_triggered.emit(hit_pos, Color(0.32, 0.88, 1.0), true)

		if shield <= 0.01 and had_full_shield_gate:
			shield = 0.0
			rem = 0.0
			invuln_timer = 0.95
			_cancel_enemy_bullets_to_shards(player_pos, 115.0, false)
			_aoe_rings.append({"pos": player_pos, "max_r": 115.0, "col": Color(0.32, 0.92, 1.0), "age": 0.0, "dur": 0.25})
			banner_requested.emit(player_pos - Vector2(0.0, 48.0), "AEGIS SHIELD-GATE!", Color(0.38, 0.95, 1.0), 18)

	if rem > 0.0:
		hull -= rem
		chain_mult = maxf(1.0, chain_mult * 0.74)
		# Ease Dynamic Rank down on hull hit so players aren't snowballed!
		dynamic_rank = clampf(dynamic_rank - 0.09, 0.84, 1.14)
		sfx_requested.emit("hull_hit", 0.92)
		explosion_triggered.emit(player_pos, 75.0, Color(1.0, 0.35, 0.30), false)
		# Softened weapon step-down: never strips below Lv.2 (or Lv.3 at MAX) — prevents death spirals!
		if weapon_power >= 4 and rem >= 14.0:
			weapon_power -= 1

	camera_shake_requested.emit(0.38)
	haptics_requested.emit(34, 0.68)
	if lights != null:
		lights.spawn_flash(player_pos, Color(1.0, 0.32, 0.38), 1.5, 210.0, 0.22)

	# EMERGENCY REACTOR AUTO-SAVE ("Last-Stand Autobomb"): once per sortie if holding 100% Full Overdrive!
	if hull <= 0.0 and systems.rewind():
		return
	if hull <= 0.0 and overdrive_charge >= 99.0 and emergency_saves_used == 0 and systems.daily != C.Daily.GLASS:
		overdrive_charge = 0.0
		emergency_saves_used += 1
		hull = maxf(24.0, max_hull * 0.22)
		shield = max_shield * 0.50
		invuln_timer = 2.0
		_cancel_enemy_bullets_to_shards(player_pos, 420.0, true)
		_trigger_aoe_blast(player_pos, 260.0, 140.0 * damage_mult, Color(1.0, 0.82, 0.28))
		sfx_requested.emit("overdrive", 1.15)
		explosion_triggered.emit(player_pos, 340.0, Color(1.0, 0.85, 0.30), true)
		banner_requested.emit(player_pos - Vector2(0.0, 62.0), "⚡ EMERGENCY REACTOR SAVE! ⚡", Color(1.0, 0.88, 0.30), 24)
		return

	if hull <= 0.0:
		hull = 0.0
		is_active = false
		explosion_triggered.emit(player_pos, 320.0, Color(1.0, 0.55, 0.20), true)
		sfx_requested.emit("boss_defeat", 0.78)
		camera_shake_requested.emit(0.85)
		haptics_requested.emit(90, 0.95)
		player_destroyed.emit()


func compute_salvage_shards() -> int:
	# Awards fair partial Aether Shards on failed sorties based on waves reached & boss damage dealt
	var wave_salvage := wave_index * (3 + sector_index * 2)
	var boss_salvage := 0
	if boss_active and boss_max_hp > 1.0:
		var boss_dmg_frac := clampf(1.0 - (boss_hp / boss_max_hp), 0.0, 1.0)
		boss_salvage = int(round(boss_dmg_frac * float(24 + sector_index * 10)))
	var diff_mult := float(GameData.DIFFICULTY_PROFILES[difficulty_level]["shard_mult"])
	return maxi(12, int(round(float(wave_salvage + boss_salvage) * diff_mult)))


# --- Tactical Power-Ups & Magnetized Aether Shards ---

func _spawn_random_tactical_pickup(pos: Vector2) -> void:
	var roll := _rng.randf()
	var ptype: int = GameData.PickupType.HYPER_POWER
	if roll < 0.34:
		# Primary Weapon Module (powers up equipped weapon or offers a tactical weapon switch)
		if _rng.randf() < 0.45:
			ptype = weapon_type
		else:
			ptype = _rng.randi_range(0, GameData.WEAPON_COUNT - 1)
	elif roll < 0.44:
		ptype = GameData.PickupType.HYPER_POWER
	elif roll < 0.54:
		ptype = GameData.PickupType.SHIELD_CELL
	elif roll < 0.61:
		ptype = GameData.PickupType.DRONE_OVERCLOCK
	elif roll < 0.67:
		ptype = GameData.PickupType.OVERDRIVE_CELL
	elif roll < 0.72:
		ptype = GameData.PickupType.MULTIPLIER_GEM
	elif roll < 0.78:
		ptype = GameData.PickupType.ORBITAL_GLAIVES
	elif roll < 0.83:
		ptype = GameData.PickupType.CRYO_NOVA
	elif roll < 0.88:
		ptype = GameData.PickupType.MISSILE_SWARM
	elif roll < 0.93:
		ptype = GameData.PickupType.HOLO_DECOY
	elif roll < 0.97:
		ptype = GameData.PickupType.VORTEX_BOMB
	else:
		ptype = GameData.PickupType.NANO_MATRIX
	_spawn_pickup(pos, ptype)


func _spawn_pickup(pos: Vector2, ptype: int, supply_wave := 0) -> void:
	pickups.append({
		"type": ptype,
		"supply_wave": supply_wave,
		"pos": pos,
		"vel": Vector2(_rng.randf_range(-45.0, 45.0), -85.0),
		"age": 0.0,
	})


func _update_pickups(delta: float) -> void:
	var pull_range := magnet_radius * (1.55 if _pilot else 1.0)
	if nano_regen_timer > 0.0:
		pull_range = 1400.0
	var i := pickups.size() - 1
	while i >= 0:
		var pu: Dictionary = pickups[i]
		pu["age"] = float(pu["age"]) + delta
		var p: Vector2 = pu["pos"]
		var v: Vector2 = pu["vel"]

		var dist := p.distance_to(player_pos)
		var supply := int(pu.get("supply_wave", 0))
		if supply > 0:
			v = (player_pos - p).normalized() * 720.0
		elif dist < pull_range:
			v = v.lerp((player_pos - p).normalized() * 640.0, clampf(delta * 9.0, 0.0, 1.0))
		else:
			v.x = move_toward(v.x, 0.0, 90.0 * delta)
			v.y = move_toward(v.y, 105.0, 210.0 * delta)

		p += v * delta
		p.x = clampf(p.x, arena_rect.position.x + 32.0, arena_rect.end.x - 32.0)
		pu["pos"] = p
		pu["vel"] = v

		if p.y > arena_rect.end.y + 60.0:
			pickups.remove_at(i)
			i -= 1
			continue

		if dist <= 34.0 or (supply > 0 and dist <= 720.0 * delta):
			_last_supply_wave = maxi(_last_supply_wave, supply)
			_collect_pickup(int(pu["type"]), p)
			pickups.remove_at(i)

		i -= 1


func _collect_pickup(ptype: int, pos: Vector2) -> void:
	sfx_requested.emit("powerup", 1.05)
	haptics_requested.emit(18, 0.40)
	score += int(round(500.0 * chain_mult))
	var col := Color(0.24, 0.94, 1.0)
	var label := "POWER UP!"
	if systems.daily == C.Daily.DRONES:
		if ptype in [GameData.PickupType.WEAPON_VULCAN, GameData.PickupType.WEAPON_LASER, GameData.PickupType.WEAPON_PLASMA, GameData.PickupType.WEAPON_RAIL]:
			ptype = GameData.PickupType.HYPER_POWER
		elif ptype == GameData.PickupType.DRONE_OVERCLOCK:
			hyper_timer = maxf(hyper_timer, 12.0)
			ptype = GameData.PickupType.OVERDRIVE_CELL
	if systems.daily == C.Daily.GLASS and ptype == GameData.PickupType.SHIELD_CELL:
		ptype = GameData.PickupType.OVERDRIVE_CELL

	match ptype:
		GameData.PickupType.WEAPON_VULCAN, GameData.PickupType.WEAPON_LASER, GameData.PickupType.WEAPON_PLASMA, GameData.PickupType.WEAPON_RAIL:
			if is_focusing:
				ptype = weapon_type
			var w_info: Dictionary = GameData.WEAPONS[ptype]
			col = w_info["color"]
			if weapon_type == ptype:
				if weapon_power < GameData.MAX_WEAPON_POWER:
					weapon_power += 1
					label = "%s LV.%d!" % [str(w_info["short"]), weapon_power]
				else:
					hyper_timer = 6.5
					label = "HYPER %s" % str(w_info["short"])
			else:
				weapon_type = ptype
				weapon_power = mini(GameData.MAX_WEAPON_POWER, maxi(weapon_power, 2))
				label = "%s LV.%d" % [str(w_info["short"]), weapon_power]
		GameData.PickupType.HYPER_POWER:
			col = Color(1.0, 0.86, 0.26)
			if weapon_power < GameData.MAX_WEAPON_POWER:
				weapon_power += 1
				label = "POWER LV.%d" % weapon_power
			else:
				hyper_timer = 7.0
				label = "HYPER FRENZY"
		GameData.PickupType.SHIELD_CELL:
			col = Color(0.32, 0.86, 1.0)
			if shield >= max_shield * 0.90 and max_shield > 0:
				reflective_charges = mini(2, reflective_charges + 1)
			shield = minf(max_shield, shield + max_shield * (0.70 if _pilot else 0.50))
			var heal_amt := maxf(24.0, max_hull * 0.24) if _pilot else maxf(14.0, max_hull * 0.14)
			hull = minf(max_hull, hull + heal_amt)
			label = "SHIELD + HULL"
		GameData.PickupType.DRONE_OVERCLOCK:
			col = Color(1.0, 0.72, 0.22)
			temp_overclock_drones = 2
			temp_drone_timer = 14.0
			label = "ASSAULT DRONES"
		GameData.PickupType.OVERDRIVE_CELL:
			col = Color(1.0, 0.30, 0.80)
			overdrive_charge = minf(100.0, overdrive_charge + 42.0)
			label = "OVERDRIVE +42%"
		GameData.PickupType.MULTIPLIER_GEM:
			col = Color(0.28, 1.0, 0.68)
			chain_mult = minf(16.0, chain_mult + 1.5)
			chain_timer = 6.5
			label = "CHAIN ×%.1f!" % chain_mult
		GameData.PickupType.ORBITAL_GLAIVES:
			col = Color(1.0, 0.62, 0.18)
			glaive_timer = 13.0
			label = "PLASMA GLAIVES"
		GameData.PickupType.CRYO_NOVA:
			col = Color(0.38, 0.96, 1.0)
			cryo_slow_timer = 7.5
			_cancel_enemy_bullets_to_shards(player_pos, 260.0, true)
			_trigger_aoe_blast(player_pos, 480.0, 82.0 * damage_mult, col)
			sfx_requested.emit("shield_reflect", 0.86)
			label = "CRYO NOVA"
		GameData.PickupType.MISSILE_SWARM:
			col = Color(1.0, 0.44, 0.22)
			swarm_pod_timer = 8.5
			_swarm_burst_cd = 0.45
			sfx_requested.emit("missile", 0.92)
			for m_i in range(14):
				var side_s := -1.0 if (m_i % 2 == 0) else 1.0
				var fan_k := float(m_i >> 1) + 1.0
				var m_vel := Vector2(side_s * (120.0 + fan_k * 52.0), -180.0 - fan_k * 28.0)
				_spawn_missile(player_pos + Vector2(side_s * 18.0, 6.0), m_vel, 27.0 * damage_mult)
			label = "14× MISSILES"
		GameData.PickupType.HOLO_DECOY:
			col = Color(0.84, 0.36, 1.0)
			if holo_decoy_timer <= 0.0:
				holo_decoy_pos = player_pos + Vector2(88.0, -14.0)
			holo_decoy_timer = 12.5
			label = "HOLO WINGMAN"
		GameData.PickupType.VORTEX_BOMB:
			col = Color(0.74, 0.42, 1.0)
			var vx_t := clampf(player_pos.x, arena_rect.position.x + 135.0, arena_rect.end.x - 135.0)
			_player_vortices.append({
				"pos": player_pos + Vector2(0.0, -40.0),
				"target": Vector2(vx_t, 270.0),
				"age": 0.0,
				"dur": 5.6,
			})
			sfx_requested.emit("overdrive", 1.28)
			label = "SINGULARITY"
		GameData.PickupType.NANO_MATRIX:
			col = Color(0.34, 1.0, 0.48)
			nano_regen_timer = 10.0
			if _pilot:
				reflective_charges = mini(2, reflective_charges + 1)
			label = "REGEN + MAGNET"

	if lights != null:
		lights.spawn_flash(pos, col, 1.35, 190.0, 0.25)
	if systems.daily == C.Daily.GLASS:
		reflective_charges = 0
	pickup_collected.emit(label, col)


func _spawn_shard(pos: Vector2, value: int) -> void:
	if _sh_count >= MAX_SHARDS:
		return
	var idx := _sh_count
	_sh_count += 1
	var ang := _rng.randf() * TAU
	var spd := _rng.randf_range(55.0, 175.0)
	_sh_pos[idx] = pos
	_sh_vel[idx] = Vector2(cos(ang) * spd, sin(ang) * spd - 55.0)
	_sh_val[idx] = value
	_sh_age[idx] = 0.0


func _remove_shard(idx: int) -> void:
	var last := _sh_count - 1
	if idx != last:
		_sh_pos[idx] = _sh_pos[last]
		_sh_vel[idx] = _sh_vel[last]
		_sh_val[idx] = _sh_val[last]
		_sh_age[idx] = _sh_age[last]
	_sh_count = last


func _update_shards(delta: float, full_screen_magnet: bool) -> void:
	var pull_r := 1400.0 if full_screen_magnet else magnet_radius
	var pull_r2 := pull_r * pull_r

	var i := 0
	while i < _sh_count:
		_sh_age[i] = _sh_age[i] + delta
		var sp := _sh_pos[i]
		var sv := _sh_vel[i]
		var d2 := sp.distance_squared_to(player_pos)

		if d2 <= 28.0 * 28.0:
			var val := _sh_val[i]
			run_shards_collected += val
			score += int(round(float(val * 35) * chain_mult))
			sfx_requested.emit("shard", 0.95 + minf(chain_mult * 0.04, 0.55))
			_remove_shard(i)
			continue

		if d2 <= pull_r2:
			var desired := (player_pos - sp).normalized() * (680.0 if full_screen_magnet else 580.0)
			sv = sv.lerp(desired, clampf(delta * 11.0, 0.0, 1.0))
		else:
			sv.x = move_toward(sv.x, 0.0, 160.0 * delta)
			sv.y = move_toward(sv.y, 135.0, 260.0 * delta)

		sp += sv * delta
		_sh_pos[i] = sp
		_sh_vel[i] = sv

		if sp.y > arena_rect.end.y + 65.0:
			_remove_shard(i)
			continue
		i += 1


func _update_transient_fx(delta: float) -> void:
	var k := _lightning_arcs.size() - 1
	while k >= 0:
		var la: Dictionary = _lightning_arcs[k]
		var age := float(la["age"]) + delta
		if age >= float(la["dur"]):
			_lightning_arcs.remove_at(k)
		else:
			la["age"] = age
		k -= 1

	k = _aoe_rings.size() - 1
	while k >= 0:
		var ar: Dictionary = _aoe_rings[k]
		var age_r := float(ar["age"]) + delta
		if age_r >= float(ar["dur"]):
			_aoe_rings.remove_at(k)
		else:
			ar["age"] = age_r
		k -= 1

	k = _dash_afterimages.size() - 1
	while k >= 0:
		var da: Dictionary = _dash_afterimages[k]
		var age_d := float(da["age"]) + delta
		if age_d >= float(da["dur"]):
			_dash_afterimages.remove_at(k)
		else:
			da["age"] = age_d
		k -= 1


func _get_drone_world_pos(drone_idx: int, total_drones: int) -> Vector2:
	if total_drones <= 1:
		return player_pos + Vector2(cos(_anim_time * 3.2) * 46.0, sin(_anim_time * 3.2) * 18.0 - 10.0)
	if drone_idx < 2:
		var side := -1.0 if drone_idx == 0 else 1.0
		var focus_pull := 0.62 if is_focusing else 1.0
		return player_pos + Vector2(side * 46.0 * focus_pull, 10.0 + sin(_anim_time * 4.0 + side) * 5.0)
	var orb_ang := _anim_time * 4.2 + float(drone_idx - 2) * TAU / float(total_drones - 2)
	return player_pos + Vector2(cos(orb_ang) * 58.0, sin(orb_ang) * 34.0)


# ==============================================================================
# PASS 1: Normal-Mapped & Specular-Mapped Lit 3D Hull Rendering
# ==============================================================================

func _redraw_flight() -> void:
	if not use_3d_renderer:
		_lit_layer.queue_redraw()
	_emissive_layer.queue_redraw()
	_wells.queue_redraw()
	_crystals.queue_redraw()
	_shots.queue_redraw()
	_beams.queue_redraw()


func _draw_lit_hulls(canvas: CanvasItem) -> void:
	if use_3d_renderer or not is_active or bakery == null:
		return

	# 0. Physical 3D Stage Gantry Bridges & Surface-Mounted Props (drawn BENEATH flying aircraft!)
	var gantry_tex := bakery.get_tex("prop_gantry")
	if gantry_tex != null:
		var sec_tint: Color = Color(0.88, 0.92, 1.0).lerp(GameData.SECTORS[sector_index]["secondary"], 0.20)
		for g in _stage_gantries:
			var gx := float(g["x"])
			var gy := float(g["y"])
			var gw := float(g["w"])
			canvas.draw_set_transform(Vector2(gx + gw * 0.5, gy), 0.0, Vector2.ONE)
			canvas.draw_texture_rect(gantry_tex, Rect2(Vector2(-gw * 0.5, -34.0), Vector2(gw, 68.0)), false, sec_tint)

	for e_s in enemies:
		var arch_s := int(e_s["arch"])
		if arch_s < 20:
			continue
		var pkey := "prop_turret" if arch_s == 20 else ("prop_rotor" if arch_s == 21 else "prop_crate")
		var ptex := bakery.get_tex(pkey)
		if ptex == null:
			continue
		var ep_s: Vector2 = e_s["pos"]
		var rot_s := float(e_s["rot"])
		var flash_s := float(e_s["flash"])
		var pmod := Color.WHITE.lerp(Color(1.42, 1.34, 1.28, 1.0), flash_s * 0.55)
		var psz := ptex.get_size() * (0.76 if arch_s == 21 else 0.72)
		canvas.draw_set_transform(ep_s, rot_s, Vector2.ONE)
		canvas.draw_texture_rect(ptex, Rect2(-psz * 0.5, psz), false, pmod)

	# 1. Flying Enemies, Crystal Asteroids & Tactical Set-Piece Pods
	for e in enemies:
		var arch := int(e["arch"])
		if arch >= 20:
			continue
		var tex_key := "enemy_%d" % arch
		if arch == 9:
			tex_key = "enemy_6"
		elif arch == 10:
			tex_key = "drone"
		elif arch == 11:
			tex_key = "enemy_8"
		var tex := bakery.get_tex(tex_key)
		if tex == null:
			continue
		var ep: Vector2 = e["pos"]
		var rot := float(e["rot"])
		var flash := float(e["flash"])
		var base_tint := Color.WHITE
		if arch == 9:
			base_tint = Color(0.45, 1.0, 0.92, 1.0)
		elif arch == 10:
			base_tint = Color(0.65, 0.85, 1.15, 1.0)
		elif arch == 11:
			base_tint = Color(0.75, 1.15, 0.45, 1.0)
		elif arch == 19:
			base_tint = Color(1.22, 1.12, 0.85, 1.0)
		if cryo_slow_timer > 0.0:
			base_tint = base_tint.lerp(Color(0.55, 1.15, 1.35, 1.0), 0.45)
		var mod := base_tint.lerp(Color(1.42, 1.34, 1.28, 1.0), flash * 0.55)
		var scale_e := 0.85 if arch == 10 else (0.78 if arch == 15 else (0.66 if arch == 18 else 0.70))
		var sz := tex.get_size() * scale_e
		canvas.draw_set_transform(ep, rot, Vector2.ONE)
		canvas.draw_texture_rect(tex, Rect2(-sz * 0.5, sz), false, mod)

	# 2. Colossal Sector Boss (Destructible Wing Sub-Modules + Main Titan Core)
	if boss_active:
		var wing_tex := bakery.get_tex("wing_%d" % boss_variant)
		if wing_tex != null:
			var wsz := wing_tex.get_size() * 0.76
			if boss_left_hp > 0.0:
				var lp := _get_boss_wing_pos(-1.0)
				var lmod := Color.WHITE.lerp(Color(1.32, 1.26, 1.22, 1.0), boss_left_flash * 0.42)
				canvas.draw_set_transform(lp, sin(_anim_time * 2.0) * 0.06, Vector2.ONE)
				canvas.draw_texture_rect(wing_tex, Rect2(-wsz * 0.5, wsz), false, lmod)
			if boss_right_hp > 0.0:
				var rp := _get_boss_wing_pos(1.0)
				var rmod := Color.WHITE.lerp(Color(1.32, 1.26, 1.22, 1.0), boss_right_flash * 0.42)
				canvas.draw_set_transform(rp, -sin(_anim_time * 2.0) * 0.06, Vector2.ONE)
				canvas.draw_texture_rect(wing_tex, Rect2(-wsz * 0.5, wsz), false, rmod)

		var boss_tex := bakery.get_tex("boss_%d" % boss_variant)
		if boss_tex != null:
			var bsz := boss_tex.get_size() * 0.88
			var bmod := Color.WHITE.lerp(Color(1.28, 1.22, 1.18, 1.0), boss_hit_flash * 0.36)
			if boss_phase == 2:
				bmod = bmod.lerp(Color(1.18, 0.82, 0.84, 1.0), 0.35)
			canvas.draw_set_transform(boss_pos, sin(_anim_time * 1.4) * 0.03, Vector2.ONE)
			canvas.draw_texture_rect(boss_tex, Rect2(-bsz * 0.5, bsz), false, bmod)

	# 3. Player Striker Ship & Autonomous Wingman Drones
	var ship_tex := bakery.get_tex("player_%d" % ship_type)
	if ship_tex != null:
		var blink_alpha := 1.0
		if invuln_timer > 0.0 and overdrive_timer <= 0.0 and dash_timer <= 0.0:
			blink_alpha = 0.48 + 0.52 * sin(_anim_time * 38.0)
		var bank_scale := Vector2(1.0 - absf(bank_tilt) * 0.14, 1.0)
		var ssz := ship_tex.get_size() * 0.67
		canvas.draw_set_transform(player_pos, bank_tilt * 0.11, bank_scale)
		canvas.draw_texture_rect(ship_tex, Rect2(-ssz * 0.5, ssz), false, Color(1.0, 1.0, 1.0, blink_alpha))

	var total_drones := drone_count
	if total_drones > 0:
		var d_tex := bakery.get_tex("drone")
		if d_tex != null:
			var dsz := d_tex.get_size() * 0.65
			for d_i in range(total_drones):
				var dp := _get_drone_world_pos(d_i, total_drones)
				canvas.draw_set_transform(dp, bank_tilt * 0.15, Vector2.ONE)
				canvas.draw_texture_rect(d_tex, Rect2(-dsz * 0.5, dsz), false, Color.WHITE)

	canvas.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)


# ==============================================================================
# PASS 2: Unshaded HDR (> 1.0) Weapons, Lasers, Shields, Thrusters & Pickups
# ==============================================================================

func _draw_emissive_fx(canvas: CanvasItem) -> void:
	if not is_active:
		return

	var s_info: Dictionary = GameData.SHIPS[ship_type]
	var ship_col: Color = s_info["color_primary"]

	# 1. Sector 4 Magma Thermal Vent Telegraphs & Eruptions
	# 0b. Holographic Slipstream Overclock Boost Conduits & Orbital Bombardment Target Reticles!
	for bl in _boost_lanes:
		var blx := float(bl["x"])
		var bly := float(bl["y"])
		var bw := float(bl["w"])
		var blen := float(bl["len"])
		var brect := Rect2(blx - bw * 0.5, bly - blen * 0.5, bw, blen)
		var b_col := Color(0.28, 1.95, 1.35)
		canvas.draw_rect(brect, Color(0.12, 1.25, 0.95, 0.13), true)
		canvas.draw_line(brect.position, Vector2(brect.position.x, brect.end.y), Color(b_col.r, b_col.g, b_col.b, 0.65), 2.4, true)
		canvas.draw_line(Vector2(brect.end.x, brect.position.y), brect.end, Color(b_col.r, b_col.g, b_col.b, 0.65), 2.4, true)
		# Animated upward speed chevrons inside Slipstream Conduit!
		for ch_i in range(6):
			var cy_off := fposmod(float(ch_i) * 72.0 - _anim_time * 340.0, blen - 32.0)
			var chev_y := brect.position.y + 16.0 + cy_off
			canvas.draw_line(Vector2(blx - bw * 0.30, chev_y + 14.0), Vector2(blx, chev_y - 6.0), Color(1.5, 2.25, 1.85, 0.72), 2.8, true)
			canvas.draw_line(Vector2(blx, chev_y - 6.0), Vector2(blx + bw * 0.30, chev_y + 14.0), Color(1.5, 2.25, 1.85, 0.72), 2.8, true)

	for bz in _bombard_zones:
		var bzp: Vector2 = bz["pos"]
		var bzr := float(bz["radius"])
		var bzk := clampf(float(bz["age"]) / maxf(float(bz["telegraph"]), 0.1), 0.0, 1.0)
		var bzc: Color = bz["col"]
		var flash_bz := 0.55 + 0.45 * sin(_anim_time * 28.0)
		canvas.draw_circle(bzp, bzr, Color(1.8, 0.32, 0.24, 0.12 + 0.14 * bzk))
		canvas.draw_arc(bzp, bzr, 0.0, TAU, 32, Color(2.1, 0.42, 0.28, 0.72 * flash_bz), 2.4, true)
		canvas.draw_arc(bzp, maxf(8.0, bzr * (1.0 - bzk)), 0.0, TAU, 28, Color(2.2, 1.65, 0.38, 0.92), 2.8, true)
		canvas.draw_line(bzp - Vector2(14.0, 0.0), bzp + Vector2(14.0, 0.0), Color(2.2, 0.85, 0.35, 0.85), 1.8)
		canvas.draw_line(bzp - Vector2(0.0, 14.0), bzp + Vector2(0.0, 14.0), Color(2.2, 0.85, 0.35, 0.85), 1.8)

	for g in _stage_gantries:
		var gx_e := float(g["x"])
		var gy_e := float(g["y"])
		var gw_e := float(g["w"])
		var tip_x := (gx_e + gw_e - 8.0) if bool(g["from_left"]) else (gx_e + 8.0)
		var beacon := 0.45 + 0.55 * sin(_anim_time * 12.0)
		canvas.draw_circle(Vector2(tip_x, gy_e - 22.0), 5.5, Color(2.2, 0.95, 0.22, 0.90 * beacon))
		canvas.draw_circle(Vector2(tip_x, gy_e + 22.0), 5.5, Color(2.2, 0.95, 0.22, 0.90 * beacon))

	if in_slipstream:
		# Wingtip Mach-Overclock Vapor Streams while riding a Slipstream Conduit!
		for s_w: float in [-1.0, 1.0]:
			var wt := player_pos + Vector2(s_w * 28.0, 8.0)
			canvas.draw_line(wt, wt + Vector2(s_w * 6.0, 44.0), Color(0.45, 2.2, 1.55, 0.78), 3.0, true)
	for v in _hazard_vents:
		var vx := float(v["x"])
		var age := float(v["age"])
		var tele := float(v["telegraph"])
		if age < tele:
			var pulse := 0.45 + 0.55 * sin(age * 24.0)
			canvas.draw_rect(Rect2(vx - 26.0, 0.0, 52.0, arena_rect.end.y), Color(1.4, 0.35, 0.1, 0.12 * pulse), true)
			canvas.draw_line(Vector2(vx - 26.0, 0.0), Vector2(vx - 26.0, arena_rect.end.y), Color(1.8, 0.5, 0.15, 0.55 * pulse), 2.0, true)
			canvas.draw_line(Vector2(vx + 26.0, 0.0), Vector2(vx + 26.0, arena_rect.end.y), Color(1.8, 0.5, 0.15, 0.55 * pulse), 2.0, true)

	# 1b. Interactive Set-Piece Hazards: Gravity Wells, Firewall Laser Gates, EMP Barriers & Mines/Spores!
	for fg in _firewall_gates:
		var gy := float(fg["y"])
		var gx := float(fg["gap_x"])
		var half_g := float(fg["gap_w"]) * 0.5
		var g_col := Color(0.32, 1.85, 0.78, 0.88)
		# Glowing green safe-passage gate posts!
		canvas.draw_circle(Vector2(gx - half_g, gy), 8.5, g_col)
		canvas.draw_circle(Vector2(gx + half_g, gy), 8.5, g_col)

	var emp_draw_map: Dictionary = {}
	for e in enemies:
		var ea := int(e["arch"])
		var ep_h: Vector2 = e["pos"]
		if ea == 9: # Sonar Depth Mine pulsing ring
			var pr9 := 22.0 + fposmod(_anim_time * 38.0, 26.0)
			canvas.draw_arc(ep_h, pr9, 0.0, TAU, 20, Color(0.20, 1.75, 1.55, 0.48), 1.8, true)
		elif ea == 11: # Volatile Bio-Spore aura
			canvas.draw_circle(ep_h, 28.0 + sin(_anim_time * 7.0) * 4.0, Color(0.85, 1.85, 0.32, 0.20))
		elif ea == 10: # Paired EMP Barrier Beam
			var pid := int(e.get("pair_id", 0))
			if pid > 0:
				if not emp_draw_map.has(pid):
					emp_draw_map[pid] = ep_h
				else:
					var pa: Vector2 = emp_draw_map[pid]
					var mid_emp := pa.lerp(ep_h, 0.5) + Vector2(0.0, sin(_anim_time * 55.0) * 7.0)
					canvas.draw_line(pa, ep_h, Color(0.35, 1.35, 2.1, 0.36), 11.0, true)
					canvas.draw_line(pa, mid_emp, Color(1.9, 2.1, 2.4, 0.95), 3.0, true)
					canvas.draw_line(mid_emp, ep_h, Color(1.9, 2.1, 2.4, 0.95), 3.0, true)

	# 2. Phase-Dash Holographic Ship Afterimages & Holo-Decoy Mirage Twin Wingman!
	if not use_3d_renderer:
		var ship_tex := bakery.get_tex("player_%d" % ship_type) if bakery != null else null
		if ship_tex != null:
			var ssz := ship_tex.get_size()
			for da in _dash_afterimages:
				var kd := 1.0 - float(da["age"]) / float(da["dur"])
				var dpos: Vector2 = da["pos"]
				var dbank := float(da["bank"])
				canvas.draw_set_transform(dpos, dbank * 0.11, Vector2(1.0 - absf(dbank) * 0.14, 1.0))
				canvas.draw_texture_rect(ship_tex.diffuse_texture, Rect2(-ssz * 0.5, ssz), false, Color(ship_col.r * 1.8, ship_col.g * 1.8, ship_col.b * 1.9, kd * 0.45))
			if holo_decoy_timer > 0.0:
				var h_flick := 0.56 + 0.16 * sin(_anim_time * 28.0)
				var hsz := ssz * 0.66
				canvas.draw_set_transform(holo_decoy_pos, -bank_tilt * 0.11, Vector2(1.0 - absf(bank_tilt) * 0.12, 1.0))
				canvas.draw_texture_rect(ship_tex.diffuse_texture, Rect2(-hsz * 0.5, hsz), false, Color(1.65, 0.72, 2.25, h_flick))
			canvas.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
	elif vfx_beam_tex != null and not _dash_afterimages.is_empty():
		# A pair of tapered ion trails leaves the roll and its endpoint clear.
		var origin: Vector2 = _dash_afterimages.front()["pos"]
		var length := origin.distance_to(player_pos)
		if length > 10.0:
			var fade := 1.0 - float(_dash_afterimages.back()["age"]) / float(_dash_afterimages.back()["dur"])
			canvas.draw_set_transform(origin, (player_pos - origin).angle(), Vector2.ONE)
			for side: float in [-1.0, 1.0]:
				canvas.draw_texture_rect(vfx_beam_tex, Rect2(-3, side * 18.0 - 10.0, length, 20), false, Color(ship_col, fade * .8))
			canvas.draw_texture_rect(vfx_beam_tex, Rect2(-4, -33, length, 66), false, Color(ship_col, fade * .36))
			canvas.draw_set_transform(Vector2.ZERO, 0, Vector2.ONE)

	if holo_decoy_timer > 0.0:
		canvas.draw_arc(holo_decoy_pos, 34.0, _anim_time * 3.0, _anim_time * 3.0 + PI * 1.4, 36, Color(1.75, 0.65, 2.2, 0.65), 2.2, true)
		canvas.draw_line(holo_decoy_pos + Vector2(0.0, 28.0), holo_decoy_pos + Vector2(0.0, 52.0), Color(1.8, 0.7, 2.3, 0.82), 4.0, true)

	# 2b. Friendly Singularity Vortex Bombs, Orbital Plasma Glaives & Nanite Repair Matrix!
	if glaive_timer > 0.0:
		canvas.draw_arc(player_pos, 68.0, 0.0, TAU, 56, Color(1.9, 1.1, 0.28, 0.22), 1.8, true)
		for g_i in range(3):
			var gp := _get_glaive_pos(g_i)
			var gang := _anim_time * 6.4 + float(g_i) * (TAU / 3.0)
			canvas.draw_arc(player_pos, 68.0, gang - 0.62, gang, 20, Color(2.1, 1.35, 0.35, 0.68), 3.4, true)
			if not use_3d_renderer and vfx_flare_tex == null:
				canvas.draw_circle(gp, 7.5, Color(2.1, 1.45, 0.38, 0.95))
			elif vfx_flare_tex != null:
				canvas.draw_texture_rect(vfx_flare_tex, Rect2(gp - Vector2(18.0, 18.0), Vector2(36.0, 36.0)), false, Color(2.1, 1.45, 0.40, 0.55))

	if nano_regen_timer > 0.0:
		var nr_pulse := 0.55 + 0.45 * sin(_anim_time * 7.0)
		canvas.draw_arc(player_pos, 46.0, 0.0, TAU, 48, Color(0.38, 1.95, 0.72, 0.38 * nr_pulse), 2.0, true)
		for n_i in range(4):
			var na := _anim_time * 2.8 + float(n_i) * (PI * 0.5)
			var np := player_pos + Vector2(cos(na), sin(na)) * 46.0
			canvas.draw_line(np - Vector2(5.0, 0.0), np + Vector2(5.0, 0.0), Color(0.55, 2.15, 0.85, 0.92), 2.4, true)
			canvas.draw_line(np - Vector2(0.0, 5.0), np + Vector2(0.0, 5.0), Color(0.55, 2.15, 0.85, 0.92), 2.4, true)

	# 3. Player High-Resolution Volumetric Twin Afterburner Mach-Diamond Plumes
	if not use_3d_renderer:
		var flame_len := (36.0 + 10.0 * sin(_anim_time * 48.0)) * (1.55 if dash_timer > 0.0 or overdrive_timer > 0.0 else 1.0)
		for side: float in [-1.0, 1.0]:
			var noz_x := side * (13.0 if ship_type == 0 else (10.5 if ship_type == 1 else 19.0)) * (1.0 - absf(bank_tilt) * 0.16)
			var noz := player_pos + Vector2(noz_x, 35.0)
			if vfx_beam_tex != null and vfx_flare_tex != null:
				canvas.draw_set_transform(noz + Vector2(0.0, flame_len * 0.45), PI * 0.5, Vector2.ONE)
				canvas.draw_texture_rect(vfx_beam_tex, Rect2(Vector2(-flame_len * 0.55, -9.0), Vector2(flame_len * 1.1, 18.0)), false, Color(ship_col.r * 1.85, ship_col.g * 1.85, ship_col.b * 1.95, 0.86))
				canvas.draw_texture_rect(vfx_beam_tex, Rect2(Vector2(-flame_len * 0.36, -4.5), Vector2(flame_len * 0.72, 9.0)), false, Color(2.2, 2.2, 2.4, 0.96))
				canvas.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
				canvas.draw_texture_rect(vfx_flare_tex, Rect2(noz - Vector2(13.0, 13.0), Vector2(26.0, 26.0)), false, Color(2.0, 2.1, 2.35, 0.88))
			else:
				canvas.draw_line(noz, noz + Vector2(0.0, flame_len), Color(ship_col.r * 1.7, ship_col.g * 1.7, ship_col.b * 1.8, 0.82), 5.0, true)

	# 4. Valkyrie Overdrive: SOLAR AEGIS LANCE Mega-Beam!
	if overdrive_timer > 0.0 and ship_type == GameData.ShipType.VALKYRIE:
		var pulse_w := 104.0 + 16.0 * sin(_anim_time * 34.0)
		var bx := player_pos.x
		var by := player_pos.y - 26.0
		# Helical plasma rings ascending the mega-beam
		for r_i in range(7):
			var ry := fposmod(by - float(r_i) * 135.0 - _anim_time * 920.0, maxf(by, 60.0))
			canvas.draw_set_transform(Vector2(bx, ry), 0.20, Vector2(1.0, 0.25))
			canvas.draw_arc(Vector2.ZERO, pulse_w * 0.55, 0.0, TAU, 32, Color(1.45, 1.24, 0.72, 0.64), 3.4, true)
		canvas.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)

	# 5. Continuous Volumetric Prism Lasers
	for lb in _active_lasers:
		var b: Vector2 = lb["b"]
		var lw := float(lb["w"])
		var lc: Color = lb["col"]
		canvas.draw_circle(b, lw * 1.6, Color(lc.r * 1.8, lc.g * 1.8, lc.b * 1.9, 0.55))
		canvas.draw_circle(b, lw * 0.7, Color(2.2, 2.2, 2.4, 0.95))

	# 6. Tesla Chain-Lightning & Graze Electric Arcs
	for la in _lightning_arcs:
		var p0: Vector2 = la["a"]
		var p3: Vector2 = la["b"]
		var kla := 1.0 - float(la["age"]) / float(la["dur"])
		var ac: Color = la["col"]
		var perp := (p3 - p0).orthogonal().normalized() * 14.0
		var p1 := p0.lerp(p3, 0.33) + perp * sin(_anim_time * 65.0)
		var p2 := p0.lerp(p3, 0.67) - perp * cos(_anim_time * 58.0)
		var hdr_c := Color(ac.r * 1.9, ac.g * 1.9, ac.b * 2.2, kla)
		canvas.draw_line(p0, p1, hdr_c, 2.8, true)
		canvas.draw_line(p1, p2, hdr_c, 2.8, true)
		canvas.draw_line(p2, p3, hdr_c, 2.8, true)

	# 7. AOE Plasma Shockwave Rings
	for ar in _aoe_rings:
		var kar := float(ar["age"]) / float(ar["dur"])
		var rad_a := lerpf(10.0, float(ar["max_r"]), 1.0 - pow(1.0 - kar, 2.4))
		var col_a: Color = ar["col"]
		var alpha_a := (1.0 - kar) * 0.47
		canvas.draw_circle(ar["pos"], rad_a * 0.75, Color(col_a.r * 1.4, col_a.g * 1.4, col_a.b * 1.4, alpha_a * 0.20))
		canvas.draw_arc(ar["pos"], rad_a, 0.0, TAU, 36, Color(col_a.r * 1.85, col_a.g * 1.85, col_a.b * 1.95, alpha_a), 4.0 * (1.0 - kar * 0.6), true)

	# 8. High-Resolution Volumetric Player Projectiles (256x64 Gaussian Beams & 256x256 Plasma Spheres!)
	for i in range(_pb_count):
		var pos := _pb_pos[i]
		var vel := _pb_vel[i]
		var kind := _pb_kind[i]
		var rad := _pb_rad[i]
		var dir := vel.normalized()
		var ang_b := dir.angle()

		match kind:
			PB_VULCAN, PB_VULCAN_HEAVY:
				var c := Color(0.22, 1.65, 1.98) if kind == PB_VULCAN else Color(2.05, 1.55, 0.40)
				var blen := 27.0 if kind == PB_VULCAN else 35.0
				var bw := rad * 2.3
				if vfx_beam_tex != null:
					canvas.draw_set_transform(pos - dir * (blen * 0.24), ang_b, Vector2.ONE)
					canvas.draw_texture_rect(vfx_beam_tex, Rect2(Vector2(-blen * 0.5, -bw * 0.5), Vector2(blen, bw)), false, Color(c.r, c.g, c.b, 0.88))
					canvas.draw_texture_rect(vfx_beam_tex, Rect2(Vector2(-blen * 0.34, -bw * 0.22), Vector2(blen * 0.68, bw * 0.44)), false, Color(2.2, 2.25, 2.4, 0.98))
				else:
					canvas.draw_line(pos - dir * 26.0, pos, c, rad, true)
			PB_PLASMA_HELIX, PB_PLASMA_MORTAR:
				canvas.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
				var pc := Color(0.28, 1.85, 0.95) if kind == PB_PLASMA_HELIX else Color(0.55, 2.05, 0.68)
				if vfx_orb_tex != null:
					var d_orb := rad * 3.4
					canvas.draw_texture_rect(vfx_orb_tex, Rect2(pos - Vector2(d_orb, d_orb) * 0.5, Vector2(d_orb, d_orb)), false, Color(pc.r, pc.g, pc.b, 0.95))
				else:
					canvas.draw_circle(pos, rad, pc)
			PB_RAIL_SLUG:
				if vfx_beam_tex != null:
					var rlen := 64.0
					var rw := rad * 2.5
					canvas.draw_set_transform(pos - dir * 18.0, ang_b, Vector2.ONE)
					canvas.draw_texture_rect(vfx_beam_tex, Rect2(Vector2(-rlen * 0.5, -rw * 0.5), Vector2(rlen, rw)), false, Color(0.58, 1.25, 2.2, 0.92))
					canvas.draw_texture_rect(vfx_beam_tex, Rect2(Vector2(-rlen * 0.38, -rw * 0.20), Vector2(rlen * 0.76, rw * 0.40)), false, Color(2.2, 2.25, 2.45, 0.99))
				else:
					canvas.draw_line(pos - dir * 48.0, pos, Color(0.55, 1.15, 2.1, 0.88), rad, true)
			PB_CHRONO_BLADE:
				canvas.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
				canvas.draw_arc(pos - dir * (rad * 0.45), rad * 1.35, ang_b - 1.15, ang_b + 1.15, 24, Color(2.1, 0.45, 1.75, 0.94), 4.2, true)
				canvas.draw_arc(pos - dir * (rad * 0.45), rad * 1.35, ang_b - 0.85, ang_b + 0.85, 18, Color(2.25, 1.95, 2.35, 0.98), 2.0, true)
			_: # PB_DRONE_BOLT
				if vfx_beam_tex != null:
					canvas.draw_set_transform(pos - dir * 6.0, ang_b, Vector2.ONE)
					canvas.draw_texture_rect(vfx_beam_tex, Rect2(Vector2(-14.0, -5.0), Vector2(28.0, 10.0)), false, Color(2.0, 1.65, 0.48, 0.94))
				else:
					canvas.draw_line(pos - dir * 16.0, pos + dir * 4.0, Color(1.9, 1.55, 0.45, 0.90), 4.0, true)
	canvas.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)

	# 9. Homing Seeker Micro-Missiles
	for m_i in range(_ms_count):
		var mp := _ms_pos[m_i]
		var md := _ms_vel[m_i].normalized()
		if vfx_beam_tex != null and vfx_flare_tex != null:
			canvas.draw_set_transform(mp - md * 11.0, md.angle(), Vector2.ONE)
			canvas.draw_texture_rect(vfx_beam_tex, Rect2(Vector2(-16.0, -6.0), Vector2(32.0, 12.0)), false, Color(1.9, 1.05, 0.38, 0.88))
			canvas.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
			canvas.draw_texture_rect(vfx_flare_tex, Rect2(mp - Vector2(10.0, 10.0), Vector2(20.0, 20.0)), false, Color(2.2, 1.75, 0.75, 0.96))
		else:
			canvas.draw_line(mp - md * 22.0, mp, Color(1.6, 0.85, 0.35, 0.48), 5.0, true)
			canvas.draw_circle(mp, 4.5, Color(2.1, 1.5, 0.55, 0.96))

	# 9b. Enemy Tactical Emissives: Sniper Sightlines, Frontal Riot-Shields, Pyro-Lance Beams & Muzzle Telegraphs!
	for e in enemies:
		var arch_t := int(e["arch"])
		var ep_t: Vector2 = e["pos"]
		var fcd_t := float(e["fire_cd"])
		if cryo_slow_timer > 0.0 and arch_t != 10:
			canvas.draw_arc(ep_t, float(e["radius"]) + 4.0, 0.0, TAU, 16, Color(0.42, 1.75, 2.1, 0.36), 1.6, true)
		if arch_t == 12 and float(e["age"]) >= 0.45: # Phantom Sniper Corvette laser lock sightline!
			if fcd_t > 0.0 and fcd_t <= 0.88:
				var locked12 := (fcd_t <= 0.28)
				var s_dir12 := Vector2.RIGHT.rotated(float(e["aim_ang"]))
				var s_col12 := Color(2.2, 1.55, 0.30, 0.95) if locked12 else Color(2.0, 0.24, 0.42, 0.55)
				canvas.draw_line(ep_t + s_dir12 * 18.0, ep_t + s_dir12 * 1050.0, s_col12, 2.8 if locked12 else 1.7, true)
				var muzzle := ep_t + s_dir12 * 36.0
				canvas.draw_circle(muzzle, 6.0 if locked12 else 4.0, s_col12)
				canvas.draw_circle(muzzle, 2.7, Color.WHITE)
		elif arch_t == 13: # Aegis Bulwark Vanguard Directional Frontal Energy Riot-Shield Arc!
			canvas.draw_arc(ep_t + Vector2(0.0, 4.0), 38.0, 0.16 * PI, 0.84 * PI, 20, Color(0.32, 1.75, 2.15, 0.78), 4.2, true)
			canvas.draw_arc(ep_t + Vector2(0.0, 4.0), 38.0, 0.22 * PI, 0.78 * PI, 16, Color(1.85, 2.2, 2.4, 0.92), 1.8, true)
		elif arch_t == 16: # Pyro-Lance Beamer Warning Sight & Vertical Molten Plasma Column!
			var bt16 := float(e["beam_timer"])
			if bt16 <= 0.0 and fcd_t > 0.0 and fcd_t <= 0.88 and float(e["age"]) >= 0.45:
				var p16 := 0.45 + 0.55 * sin(_anim_time * 28.0)
				canvas.draw_line(ep_t + Vector2(0.0, 18.0), Vector2(ep_t.x, arena_rect.end.y), Color(2.0, 0.65, 0.18, 0.62 * p16), 2.2, true)
				canvas.draw_circle(ep_t + Vector2(0.0, 18.0), 9.0 * p16, Color(2.1, 1.1, 0.25, 0.85))
		elif arch_t == 19: # Golden Aether Courier Sparkling Treasure Aura!
			var gr19 := 32.0 + 4.0 * sin(_anim_time * 9.0)
			canvas.draw_arc(ep_t, gr19, _anim_time * 3.5, _anim_time * 3.5 + PI * 1.5, 24, Color(2.2, 1.85, 0.45, 0.82), 2.4, true)
		elif arch_t == 21: # Rotating Laser Windmill Hub Radial HDR Laser Arms!
			var arms_d := clampi(int(e["slot"]), 2, 3)
			var rot_d := float(e["rot"])
			var active_mill := float(e["age"]) >= 1.15
			for arm_i in range(arms_d):
				var aang := rot_d + float(arm_i) * (TAU / float(arms_d))
				var adir := Vector2.RIGHT.rotated(aang)
				var astart := ep_t + adir * 18.0
				var aend := ep_t + adir * 172.0
				if not active_mill:
					canvas.draw_line(astart, aend, Color(2.1, 0.65, 0.22, 0.55), 2.2, true)
				else:
					canvas.draw_circle(aend, 5.8, Color(2.2, 1.5, 0.45, 0.92))
		elif e.has("crossfire") and fcd_t <= CROSSFIRE_WARMUP:
			var muzzle := ep_t + Vector2(0, 28)
			var charge := 1.0 - fcd_t / CROSSFIRE_WARMUP
			canvas.draw_arc(muzzle, 23 - 14 * charge, 0, TAU, 24, Color("ff753d"), 3.0, true)
			canvas.draw_circle(muzzle, 3 + 4 * charge, Color.WHITE)
		elif (arch_t >= 2 and arch_t <= 6) or arch_t == 14 or arch_t == 15 or arch_t == 17:
			if fcd_t > 0.0 and fcd_t <= 0.26 and float(e["age"]) >= 0.58:
				var k_t := 1.0 - (fcd_t / 0.26)
				canvas.draw_arc(ep_t + Vector2(0.0, 18.0), 22.0 * (1.0 - k_t * 0.55), 0.0, TAU, 20, Color(2.0, 0.55, 0.35, 0.65 * k_t), 2.2, true)

	# 10. Boss Emissive HDR Reactor Corona, Bespoke Tethers/Tentacles, Angled Mega-Beams & Sub-Module Arcs
	if boss_active:
		var b_acc: Color = GameData.SECTORS[boss_variant]["accent"]
		var core_pulse := 0.78 + 0.22 * sin(_anim_time * 7.5)
		var core_p := boss_pos + Vector2(0.0, 4.0)
		if vfx_flare_tex != null:
			var csz := 68.0 * core_pulse
			canvas.draw_texture_rect(vfx_flare_tex, Rect2(core_p - Vector2(csz, csz) * 0.5, Vector2(csz, csz)), false, Color(b_acc.r * 1.65, b_acc.g * 1.65, b_acc.b * 1.75, 0.42))
		else:
			canvas.draw_circle(core_p, 22.0 * core_pulse, Color(b_acc.r * 1.6, b_acc.g * 1.6, b_acc.b * 1.7, 0.30))
		if not use_3d_renderer:
			canvas.draw_circle(core_p, 12.5 * core_pulse, Color(2.1, 2.0, 2.2, 0.92))
		canvas.draw_arc(core_p, 42.0, _anim_time * 1.8, _anim_time * 1.8 + PI * 1.2, 36, Color(b_acc.r * 1.8, b_acc.g * 1.8, b_acc.b * 1.9, 0.55), 2.2, true)

		# Mark both ways to strip the core armor. Clear the marks as soon
		# as either wing breaks so the core becomes the focal point.
		if not boss_entering and boss_left_hp > 0.0 and boss_right_hp > 0.0:
			for side: float in [-1.0, 1.0]:
				var wing := _get_boss_wing_pos(side)
				var health := boss_left_hp / boss_left_max_hp if side < 0.0 else boss_right_hp / boss_right_max_hp
				canvas.draw_arc(wing, 42, PI * 0.2, PI * 0.8, 24, Color("061223"), 7.0, true)
				canvas.draw_arc(wing, 42, PI * 0.2, PI * (0.2 + 0.6 * health), 24, Color("ffcf51"), 3.5, true)

		# Kraken-VII Glowing Segmented Bio-Hydro Tentacles!
		if boss_variant == 2:
			for s_t: float in [-1.0, 1.0]:
				var hp_t := boss_left_hp if s_t < 0.0 else boss_right_hp
				if hp_t > 0.0:
					var wp_t := _get_boss_wing_pos(s_t)
					for seg_i in range(1, 5):
						var ft := float(seg_i) / 5.0
						var jt := boss_pos.lerp(wp_t, ft) + Vector2(sin(_anim_time * 4.5 + ft * 4.0) * 10.0 * s_t, 0.0)
						canvas.draw_circle(jt, lerpf(11.0, 6.5, ft), Color(0.18, 1.65, 1.50, 0.65))

		# Lithos Prime Rotating Prism Triangle Laser Tethers (Phase 2+)!
		if boss_variant == 3 and not boss_entering:
			var lat_alpha := 0.85 if boss_phase >= 2 else 0.28
			var lat_w := 4.2 if boss_phase >= 2 else 1.8
			if boss_left_hp > 0.0:
				var wlp := _get_boss_wing_pos(-1.0)
				canvas.draw_line(boss_pos, wlp, Color(0.25, 1.85, 1.25, lat_alpha * 0.42), lat_w * 2.4, true)
				canvas.draw_line(boss_pos, wlp, Color(1.65, 2.25, 1.95, lat_alpha), lat_w * 0.85, true)
			if boss_right_hp > 0.0:
				var wrp := _get_boss_wing_pos(1.0)
				canvas.draw_line(boss_pos, wrp, Color(0.25, 1.85, 1.25, lat_alpha * 0.42), lat_w * 2.4, true)
				canvas.draw_line(boss_pos, wrp, Color(1.65, 2.25, 1.95, lat_alpha), lat_w * 0.85, true)
			if boss_left_hp > 0.0 and boss_right_hp > 0.0 and boss_phase >= 2:
				canvas.draw_line(_get_boss_wing_pos(-1.0), _get_boss_wing_pos(1.0), Color(0.45, 1.85, 2.0, 0.55), 2.6, true)

		# Emperor Hyperion Celestial Dyson Crown Halo (Phase 3 & 4)!
		if boss_variant == 9 and boss_phase >= 3:
			var crown_r := 84.0 + 8.0 * sin(_anim_time * 6.0)
			for i in 8:
				var start := _anim_time * .62 + i * TAU / 8
				canvas.draw_arc(boss_pos, crown_r, start, start + .5, 8, Color(1.0, .86, .48, .72), 2.0, true)

	if boss_active and not boss_entering:
		# Generalized Angled / Scissoring / Sniper-Lock Boss Mega-Beams!
		for bb in _boss_beams:
			var bo: Vector2 = bb["world_origin"]
			var bang := float(bb["angle"])
			var bend := bo + Vector2.RIGHT.rotated(bang) * 1250.0
			var bage := float(bb["age"])
			var btele := float(bb["telegraph"])
			if bage < btele:
				var tpulse := 0.78 + 0.19 * sin(_anim_time * 19.0)
				var lock_locked := bool(bb["track_player"]) and (btele - bage) <= 0.34
				var sight_c := Color(2.2, 0.95, 0.25, 0.95) if lock_locked else Color(2.0, 0.25, 0.45, 0.78 * tpulse)
				canvas.draw_line(bo, bend, Color("200c26aa"), 6.0, true)
				canvas.draw_line(bo, bend, sight_c, 3.2 if lock_locked else 2.4, true)
				canvas.draw_dashed_line(bo, bend, Color(1, .93, .7, .92), 1.3, 16.0, false, true)

		for s: float in [-1.0, 1.0]:
			var hp := boss_left_hp if s < 0 else boss_right_hp
			if hp <= 0:
				continue
			var remaining := hp / maxf(1, boss_left_max_hp if s < 0 else boss_right_max_hp)
			var center := _get_boss_wing_pos(s)
			for k in 4:
				var start := k * PI * .5 + .33
				canvas.draw_arc(center, 46, start, start + .90, 10, Color("152243bf"), 5.0, true)
				var arc := clampf(remaining * 4 - k, 0, 1)
				if arc > 0:
					canvas.draw_arc(center, 46, start, start + arc * .90, 10, Color("82f7ff"), 2.0, true)

	# 12. Floating Tactical Power-Up Capsules (Framing the Rotating 3D Octahedral Crystal Core!)
	var font := preload("res://art/fonts/display.tres")
	for pu in pickups:
		var ptype := int(pu["type"])
		var pp: Vector2 = pu["pos"]
		var page := float(pu["age"])
		var pcol := Color(0.24, 0.95, 1.0)
		var glyph := "P"
		if ptype >= 0 and ptype < GameData.WEAPON_COUNT:
			pcol = GameData.WEAPONS[ptype]["color"]
			glyph = str(GameData.WEAPONS[ptype]["glyph"])
		elif GameData.PICKUP_CATALOG.has(ptype):
			var pinfo: Dictionary = GameData.PICKUP_CATALOG[ptype]
			pcol = pinfo["color"]
			glyph = str(pinfo["glyph"])

		if vfx_flare_tex != null:
			canvas.draw_texture_rect(vfx_flare_tex, Rect2(pp - Vector2(30.0, 30.0), Vector2(60.0, 60.0)), false, Color(pcol.r * 1.5, pcol.g * 1.5, pcol.b * 1.6, 0.36))
		# The recessed glyph stays legible against both pale ice and plasma.
		canvas.draw_circle(pp, 16.5, Color("14243ff5"))
		for corner in 6:
			var a := PI / 6 + corner * TAU / 6.0
			var v0 := pp + Vector2.from_angle(a) * 23
			var v1 := pp + Vector2.from_angle(a + TAU / 6) * 23
			canvas.draw_line(v0, v1, Color("0b1826"), 5.5, true)
			canvas.draw_line(v0, v1, pcol.lightened(.28), 2.7, true)
		canvas.draw_arc(pp, 26, page * 3.0, page * 3.0 + PI * .7, 16, pcol, 2.0, true)
		var gsz := font.get_string_size(glyph, HORIZONTAL_ALIGNMENT_LEFT, -1, 16)
		canvas.draw_string(font, pp + Vector2(-gsz.x * 0.5 + 1.0, 6.5), glyph, HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color(0.0, 0.01, 0.04, 0.95))
		canvas.draw_string(font, pp + Vector2(-gsz.x * 0.5, 5.5), glyph, HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color(1.9, 1.95, 2.05, 0.99))

	# 14. Player Smooth 64-Segment Fresnel Energy Forcefield & Focus-Mode Core Reticle
	if shield > 1.0 or shield_hit_flash > 0.01 or overdrive_timer > 0.0:
		var sh_alpha := 0.11 + shield_hit_flash * 0.62 + (0.35 if overdrive_timer > 0.0 else 0.0)
		var sh_col := Color("52e1ff") if reflective_charges <= 0 else Color("86ffce")
		var sh_rad := 49.0 * FLIGHT_ZOOM + shield_hit_flash * 5.0
		if shield_hit_flash > .01:
			for k in 7:
				var a := _anim_time * 1.2 + k * TAU / 7.0
				canvas.draw_arc(player_pos, sh_rad - 3.0, a, a + .75, 9, Color(sh_col, shield_hit_flash * .7), 7.0, true)
		canvas.draw_arc(player_pos, sh_rad, 0.0, TAU, 64, Color(sh_col.r, sh_col.g, sh_col.b, sh_alpha * 0.65), 1.8 + shield_hit_flash * 2.0, true)
		for arc_i in range(3):
			var sa0 := _anim_time * 1.4 + float(arc_i) * (TAU / 3.0)
			canvas.draw_arc(player_pos, sh_rad, sa0, sa0 + PI * 0.38, 20, Color(sh_col.r * 1.25, sh_col.g * 1.25, sh_col.b * 1.3, sh_alpha), 2.4 + shield_hit_flash * 1.8, true)


func _draw_wells() -> void:
	if not is_active:
		return
	for well in _gravity_wells:
		_draw_well(well, well["radius"], Color("ff8b3b"))
	for well in _player_vortices:
		_draw_well(well, 215.0, Color("47eaff"))


func _draw_well(well: Dictionary, radius: float, tint: Color) -> void:
	var age := float(well["age"])
	var size := Vector2.ONE * radius * 2.0
	tint.a = clampf(minf(age * 2.5, (well["dur"] - age) * 2.0), 0.0, 1.0)
	_wells.draw_rect(Rect2(well["pos"] - size * 0.5, size), tint)


func _draw_shards() -> void:
	if not is_active:
		return
	for i in _sh_count:
		var size := Vector2.ONE * (18.0 + 3.0 * mini(_sh_val[i], 4))
		_crystals.draw_rect(Rect2(_sh_pos[i] - size * 0.5, size), Color(Color.WHITE, fmod(_sh_age[i] + 0.37 * i, 1.0)))


func _draw_hostile_shots() -> void:
	if not is_active:
		return
	# Same material for all projectiles, including the white core and dark rim.
	for i in _eb_count:
		var kind := _eb_kind[i]
		var diameter := _eb_rad[i] * 4.2 * FLIGHT_ZOOM
		var tint := Color(_eb_col[i], 1.0 - 0.25 * kind)
		var size := Vector2.ONE * diameter
		if kind == EB_NEEDLE or kind == EB_STAR:
			if kind == EB_NEEDLE:
				size *= Vector2(1.85, 0.81)
			var angle := _eb_vel[i].angle() if kind == EB_NEEDLE else _eb_age[i] * 4.0
			_shots.draw_set_transform(_eb_pos[i], angle, Vector2.ONE)
			_shots.draw_rect(Rect2(-size * 0.5, size), tint)
			_shots.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
		else:
			_shots.draw_rect(Rect2(_eb_pos[i] - size * 0.5, size), tint)


func _beam(origin: Vector2, end: Vector2, width: float, tint: Color) -> void:
	var dir := end - origin
	_beams.draw_set_transform(origin, dir.angle(), Vector2.ONE)
	_beams.draw_rect(Rect2(0.0, -width, dir.length(), width * 2.0), tint)


func _draw_beams() -> void:
	if not is_active:
		return
	for gate in _firewall_gates:
		var y := float(gate["y"])
		var x := float(gate["gap_x"])
		var gap := float(gate["gap_w"]) * 0.5
		_beam(Vector2(arena_rect.position.x, y), Vector2(x - gap, y), 26, Color("ff3918"))
		_beam(Vector2(arena_rect.end.x, y), Vector2(x + gap, y), 26, Color("ff3918"))
	for e in enemies:
		var pos: Vector2 = e["pos"]
		if e["arch"] == 16 and e["beam_timer"] > 0:
			var width := 32.0 * clampf(e["beam_timer"] * 3.5, 0.0, 1.0)
			_beam(pos + Vector2(0, 16), Vector2(pos.x, arena_rect.end.y), width, Color("ff561f"))
		elif e["arch"] == 21 and e["age"] >= 1.15:
			var arms := clampi(e["slot"], 2, 3)
			for i in arms:
				var dir := Vector2.RIGHT.rotated(e["rot"] + i * TAU / arms)
				_beam(pos + dir * 18, pos + dir * 172, 18, Color("ff481d"))
	for vent in _hazard_vents:
		var age := float(vent["age"])
		if age >= float(vent["telegraph"]):
			var x := float(vent["x"])
			var heat := clampf((float(vent["dur"]) - age) * 2.0, 0.0, 1.0)
			_beam(Vector2(x, arena_rect.end.y), Vector2(x, 0), 52.0 * heat, Color("ff5014"))
	if overdrive_timer > 0.0 and ship_type == GameData.ShipType.VALKYRIE:
		_beam(player_pos - Vector2(0, 26), Vector2(player_pos.x, 0), 110, Color("4ce7ff"))
	for laser in _active_lasers:
		_beam(laser["a"], laser["b"], laser["w"] * 1.65, laser["col"])
	if boss_active and not boss_entering:
		for beam in _boss_beams:
			var age := float(beam["age"])
			if age >= float(beam["telegraph"]):
				var from: Vector2 = beam["world_origin"]
				var width := float(beam["width"]) * clampf((float(beam["dur"]) - age) * 3, 0.0, 1.0)
				_beam(from, from + Vector2.RIGHT.rotated(beam["angle"]) * 1250, width * 1.3, beam["col"])
