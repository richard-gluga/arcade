class_name FlightSystems
extends RefCounted

## Per-sortie rules. Equipment is locked at launch, even if the pilot changes
## the Hangar loadout between suspending and resuming the flight.
const C = preload("res://scripts/flight_catalog.gd")
const E = C.Evo
const T = C.Tech
const D = C.Daily
const Mode = GameData.GameMode
const CYAN := Color("72faff")
const AMBER := Color("ffbc58")
const GREEN := Color("79ffbe")

var a: CombatArena
var profile: PlayerProfile
var day := -1
var daily := -1
var seed_value := 0
var tech := 0
var frame := 0
var evolved := 0
var active_names: Array[String] = []
var last_weapon := -1
var last_count := -1
var perfect := false
var counter := false
var rewind_used := false
var stored_missiles := 0
var grazes := 0
var graze_window := 0.0
var clean := true
var clean_kills := 0
var clean_paid := 0
var boss_clean := true
var rare_pending := false
var echo_time := 0.0
var echo_cd := 0.0
var repair_delay := 0.0
var mirror_cd := 0.0
var drain_cd := 0.0
var orbital_cd := 4.0
var prototype_cd := 0.0
var hits := 0
var volleys := 0
var history: Array[Vector2] = []
var history_tick := 0.0
var notice := ""
var notice_time := 0.0
var notice_color := CYAN

var routes: Array[int] = []
var route := -1
var market_open := false
var prototype := 0
var temporary_tech := -1
var mission := -1
var mission_left := 0.0
var mission_hits := 0
var mission_tick := 0.0
var mission_wave := 0
var escort := Vector2.ZERO
const ROUTE_EVENTS := [C.Event.ROCKS, C.Event.CAPITAL, C.Event.CONVOY, C.Event.RESCUE, C.Event.ACE, C.Event.ROCKS]
var route_event := false
var event_seed := 0


func setup(arena: CombatArena, pilot: PlayerProfile, saved := {}) -> void:
	a = arena
	profile = pilot
	if a.game_mode == Mode.DAILY:
		day = int(saved.get("day", C.utc_day()))
		daily = C.challenge(day)
		seed_value = day * 1009
		a._rng.seed = seed_value
	else:
		seed_value = int(saved.get("seed_value", a._rng.randi()))
		for id in profile.equipment:
			tech |= 1 << id
		frame = clampi(int(saved.get("frame", profile.frame)), 0, 3)
		var equipped := int(saved.get("tech", tech)) & profile.research
		tech = 0
		for slot in 2:
			if equipped == 0:
				break
			var bit := equipped & -equipped
			tech |= bit
			equipped &= ~bit


func chassis_stats() -> void:
	match frame:
		1: a.max_shield = roundf(a.max_shield * 0.8)
		2:
			a.max_hull = roundf(a.max_hull * 1.35)
			a.move_speed *= 0.88
	if daily == D.GLASS:
		a.max_hull = 1
		a.max_shield = 0
		a.reflective_charges = 0
	elif frame == 3:
		a.max_hull = roundf(a.max_hull * 0.85)


func begin_sector() -> void:
	route = -1
	temporary_tech = -1
	prototype = 0
	routes.clear()
	market_open = false
	mission = -1
	mission_wave = 0
	mission_left = 0.0
	notice_time = 0.0
	echo_time = 0.0
	stored_missiles = 0
	boss_clean = true
	repair_delay = 0.0
	clean_paid = 0
	clean = true
	clean_kills = 0
	rare_pending = false
	last_count = -1
	evolved = 0
	active_names.clear()
	history.clear()
	grazes = 0
	event_seed = seed_value + a.sector_index * 179 + a.endless_cycle * 13
	if has_tech(T.REFLECT):
		a.reflective_charges = 2


func snapshot() -> Dictionary:
	return {
		"cleared": a._sector_clear_freeze > 0, "repair_delay": repair_delay,
		"seed_value": seed_value, "tech": tech, "frame": frame, "rewind_used": rewind_used,
		"perfect": perfect, "stored": stored_missiles, "boss_clean": boss_clean,
		"clean": clean, "clean_paid": clean_paid, "rare": rare_pending,
		"routes": routes.duplicate(), "route": route, "market": market_open,
		"prototype": prototype, "temporary": temporary_tech, "mission_wave": mission_wave,
		"mission": mission, "left": mission_left, "progress": mission_hits, "side": route_event,
		"damage": a.sector_damage_taken, "kills": a.sector_enemies_killed,
		"spawned": a.sector_enemies_spawned, "at_boss": a.boss_active or a.boss_warning_timer > 0.0,
	}


func restore(saved: Dictionary) -> void:
	repair_delay = float(saved.get("repair_delay", 0))
	rewind_used = saved.get("rewind_used", false)
	perfect = saved.get("perfect", false)
	stored_missiles = clampi(int(saved.get("stored", 0)), 0, 24)
	boss_clean = saved.get("boss_clean", true)
	clean = saved.get("clean", true)
	clean_paid = int(saved.get("clean_paid", 0))
	rare_pending = saved.get("rare", false)
	for id in saved.get("routes", []):
		if routes.size() < 2 and int(id) >= 0 and int(id) < C.ROUTES.size():
			routes.append(int(id))
	route = clampi(int(saved.get("route", -1)), -1, C.ROUTES.size() - 1)
	market_open = bool(saved.get("market", false))
	prototype = int(saved.get("prototype", 0))
	temporary_tech = int(saved.get("temporary", -1))
	mission_wave = int(saved.get("mission_wave", 0))
	mission = clampi(int(saved.get("mission", -1)), -1, C.MISSIONS.size() - 1)
	mission_left = float(saved.get("left", 0))
	mission_hits = int(saved.get("progress", 0))
	route_event = bool(saved.get("side", false))
	a.sector_damage_taken = int(saved.get("damage", 0))
	a.sector_enemies_killed = int(saved.get("kills", 0))
	a.sector_enemies_spawned = int(saved.get("spawned", 0))
	if mission >= 0:
		_spawn_objective()
	refresh_evolutions(false)


func has_tech(id: int) -> bool:
	return (tech & (1 << id)) != 0 or temporary_tech == id


func has(id: int) -> bool:
	return (evolved & (1 << id)) != 0


func award(text: String, color := AMBER, sound := "upgrade") -> void:
	notice = text
	notice_time = 2.1
	notice_color = color
	a.sfx_requested.emit(sound, 1.14)
	a.haptics_requested.emit(25, 0.42)


func refresh_evolutions(announce := true) -> void:
	if last_weapon == a.weapon_type and last_count == a.refits.size():
		return
	last_weapon = a.weapon_type
	last_count = a.refits.size()
	evolved = 0
	active_names.clear()
	var unlocked := 0
	for id in C.RECIPES.size():
		if daily == D.DRONES and C.RECIPES[id][1] >= 0:
			continue
		if C.recipe_matches(id, a.weapon_type, a.refits):
			evolved |= 1 << id
			active_names.append(C.RECIPES[id][0])
			if (profile.discoveries & (1 << id)) == 0:
				profile.discoveries |= 1 << id
				unlocked += 1
				if announce:
					award("EVOLVED   /   " + str(C.RECIPES[id][0]).to_upper())
	if unlocked > 0:
		profile.save_profile()


func hint(mod: int) -> String:
	var mods := a.refits.duplicate()
	mods.append(mod)
	for id in range(C.RECIPES.size() - 1, -1, -1):
		if daily == D.DRONES and C.RECIPES[id][1] >= 0:
			continue
		if not has(id) and C.recipe_matches(id, a.weapon_type, mods):
			return "Evolves   /   " + str(C.RECIPES[id][0])
	for recipe: Array in C.RECIPES:
		if recipe[1] >= 0 and recipe[2] == mod and daily != D.DRONES:
			return "Try with " + str(GameData.WEAPONS[recipe[1]]["short"])
	return "Combine with a second refit"


func chrono_started() -> void:
	perfect = false
	# A near miss must be on a collision course, not just close or receding.
	if a.invuln_timer <= 0 and a.overdrive_timer <= 0:
		for i in a._eb_count:
			var rel := a.player_pos - a._eb_pos[i]
			var vel := a._eb_vel[i]
			var eta := rel.dot(vel) / maxf(vel.length_squared(), 1.0)
			if eta > 0 and eta <= 0.18 and (rel - vel * eta).length() <= a.hitbox_radius + a._eb_rad[i] * 0.72:
				perfect = true
				award("PERFECT CHRONO   /   HALF COOLDOWN", CYAN, "overdrive")
				break
	if has_tech(T.ECHO):
		a.holo_decoy_pos = a.player_pos
		a.holo_decoy_timer = maxf(a.holo_decoy_timer, a.chrono_duration + 2)
	if has(E.ECLIPSE):
		a._player_vortices.append({"pos": a.player_pos, "target": Vector2(a.player_pos.x, 270), "age": 0.0, "dur": 5.6})


func chrono_ended() -> void:
	if stored_missiles > 0:
		for i in stored_missiles:
			a._spawn_missile(a.player_pos, Vector2.from_angle(-PI + (i + 0.5) * PI / stored_missiles) * 420, 39 * a.damage_mult)
		stored_missiles = 0
		award("TEMPORAL BARRAGE", CYAN, "missile")
	if has(E.AFTERBURN):
		a.hyper_timer = maxf(a.hyper_timer, 4.0)


func dash_started() -> void:
	counter = false
	if has(E.QUICKDRAW):
		for i in 9:
			a._spawn_player_bullet(a.player_pos, Vector2.UP.rotated((i - 4) * 0.18) * 1050, a.PB_VULCAN_HEAVY, 34 * a.damage_mult, 9, 0, 3)
	if has(E.SQUADRON):
		echo_time = 3.0
		echo_cd = 0.0


func phase_counter(pos: Vector2) -> void:
	if counter:
		return
	counter = true
	award("PHASE COUNTER", CYAN, "shield_reflect")
	a._trigger_aoe_blast(pos, 170, 120 * a.damage_mult, CYAN)
	for i in 10:
		a._spawn_player_bullet(pos, Vector2.RIGHT.rotated(i * TAU / 10.0) * 740, a.PB_CHRONO_BLADE, 24 * a.damage_mult, 8, 0, 1)


func graze() -> void:
	grazes = (grazes + 1) if graze_window > 0 else 1
	graze_window = 2.0
	if grazes >= 5:
		grazes = 0
		a.hyper_timer = maxf(a.hyper_timer, 3.0)
		award("ADRENALINE   /   OVERCLOCK", GREEN, "powerup")


func rewind() -> bool:
	if not has_tech(T.REWIND) or rewind_used:
		return false
	rewind_used = true
	if not history.is_empty():
		a.player_pos = history.front()
	a.hull = a.max_hull * 0.45
	a.shield = a.max_shield
	a.invuln_timer = 2.0
	a._cancel_enemy_bullets_to_shards(a.player_pos, 540, false)
	award("TIME REVERSAL", CYAN, "overdrive")
	return true


func on_volley() -> void:
	volleys += 1
	if has(E.SCATTER) and volleys % 3 == 0:
		for side in [-1, 1]:
			a._spawn_missile(a.player_pos, Vector2(side * 270, -180), 22 * a.damage_mult)
	if has(E.BULWARK) and volleys % 5 == 0:
		var center := a.player_pos + Vector2.UP * 125
		a._cancel_enemy_bullets_to_shards(center, 90, false)
		a._aoe_rings.append({"pos": center, "max_r": 90, "age": 0.0, "dur": 0.2, "col": GREEN})


func on_impact(kind: int, pos: Vector2, damage: float, ignore_idx := -1) -> void:
	hits += 1
	if has_tech(T.RICOCHET) and hits % 4 == 0:
		a._discharge_chain_lightning(pos, damage * 0.6, 2, ignore_idx)
	if has_tech(T.CRITICAL) and hits % 6 == 0:
		a._trigger_aoe_blast(pos, 95, damage * 1.25, AMBER)
	if kind == a.PB_RAIL_SLUG and has(E.COIL):
		a.chrono_cd = maxf(0, a.chrono_cd - 0.12)
	if kind == a.PB_PLASMA_HELIX and has(E.PULSAR):
		a._trigger_aoe_blast(pos, 78, damage * 0.72, GREEN)
	if kind in [a.PB_PLASMA_HELIX, a.PB_PLASMA_MORTAR] and has(E.VAMPIRE) and drain_cd <= 0:
		drain_cd = 0.33
		a.hull = minf(a.max_hull, a.hull + 1.5)
		a._lightning_arcs.append({"a": pos, "b": a.player_pos, "col": GREEN, "age": 0.0, "dur": 0.16})


func prism(delta: float, hit: bool) -> void:
	if hit and has(E.SIPHON):
		a.shield = minf(a.max_shield, a.shield + delta * 5.0)
	if has(E.LANCE):
		var start := a.player_pos - Vector2(0, 22)
		a._active_lasers.append({"a": start, "b": Vector2(start.x, 0), "w": 8.0, "col": AMBER})
		a._damage_targets_in_beam_column(start.x, start.y, 15, 180 * a.damage_mult * delta)
	if has(E.PRISM):
		for i in mini(3, a.drone_count):
			var p := a._get_drone_world_pos(i, a.drone_count)
			var target := -1
			var distance := INF
			for j in a.enemies.size():
				var ep: Vector2 = a.enemies[j]["pos"]
				var d := ep.distance_squared_to(p)
				if ep.y > 28 and d < distance:
					target = j
					distance = d
			var end := a.boss_pos
			var dmg := 88 * delta * a.damage_mult
			if target >= 0:
				end = a.enemies[target]["pos"]
				a._damage_enemy(target, dmg, end, CYAN, false)
			elif a.boss_active and not a.boss_entering:
				a._damage_boss_part("boss_core", dmg, end, CYAN, false)
			else:
				continue
			a._active_lasers.append({"a": p, "b": end, "w": 5.5, "col": CYAN})


func update(delta: float, world_dt: float, firing: bool) -> void:
	refresh_evolutions()
	notice_time -= delta
	graze_window -= delta
	drain_cd -= delta
	mirror_cd -= delta
	if has_tech(T.REWIND) and not rewind_used:
		history_tick -= delta
		if history_tick <= 0:
			history_tick = 0.1
			history.append(a.player_pos)
			if history.size() > 20:
				history.pop_front()
	repair_delay -= delta
	if has_tech(T.MEDIC) and repair_delay <= 0:
		a.hull = minf(a.max_hull, a.hull + delta * 2.0)
	if has_tech(T.ORBITAL):
		orbital_cd -= delta
		if orbital_cd <= 0:
			var target := a._find_nearest_hostile_pos(a.player_pos)
			if target.y >= 28:
				orbital_cd = 5.0
				a._active_lasers.append({"a": Vector2(target.x, 0), "b": target, "w": 34.0, "col": AMBER})
				a._trigger_aoe_blast(target, 155, 320 * a.damage_mult, AMBER)
				a.explosion_triggered.emit(target, 120, AMBER, false)
				a.sfx_requested.emit("railgun", 0.7)
	if echo_time > 0:
		echo_time -= delta
		echo_cd -= delta
		if echo_cd <= 0:
			echo_cd = 0.125
			for side in [-1, 1]:
				a._spawn_player_bullet(echo_pos(side), Vector2.UP * 1040, a.PB_DRONE_BOLT, 24 * a.damage_mult, 7, 0, 2)
	if a.dash_timer > 0 and has(E.COMET) and drain_cd <= 0:
		drain_cd = 0.075
		a._trigger_aoe_blast(a.player_pos, 85, 56 * a.damage_mult, GREEN)
	if prototype > 0 and firing:
		prototype_cd -= delta
		if prototype_cd <= 0:
			prototype_cd = 0.8 if prototype == 1 else 0.35
			a._spawn_player_bullet(a.player_pos, Vector2.UP * 790, a.PB_PLASMA_MORTAR if prototype == 1 else a.PB_CHRONO_BLADE, 80 * a.damage_mult, 12, 125, 1)
	if mission >= 0:
		_update_mission(world_dt)


func echo_pos(side: int) -> Vector2:
	var x := clampf(a.player_pos.x + side * 104, a.arena_rect.position.x + 32, a.arena_rect.end.x - 32)
	return Vector2(x, a.player_pos.y + sin(a._anim_time * 5) * 18)


func end_wave() -> void:
	if clean and clean_kills > 0 and a.wave_index > clean_paid:
		clean_paid = a.wave_index
		a.run_shards_collected += 2
		rare_pending = true
		if notice_time <= 0:
			award("CLEAN WAVE" if daily >= 0 else "CLEAN WAVE   /   +2 SHARDS", GREEN, "ui_move")
	clean = true
	clean_kills = 0


func on_kill(enemy: Dictionary, pos: Vector2) -> void:
	clean_kills += 1
	if has(E.CAPACITOR) and a.total_run_kills % 5 == 0:
		a._cancel_enemy_bullets_to_shards(a.player_pos, 185, false)
		a.shield = minf(a.max_shield, a.shield + 8)
		a._aoe_rings.append({"pos": a.player_pos, "max_r": 185, "age": 0.0, "dur": 0.3, "col": GREEN})
	if mission >= 0 and enemy.get("objective", -1) == mission:
		mission_hits += 1
		if mission_hits >= (3 if mission == C.Event.CONVOY else 1):
			_finish_mission(true)
	if rare_pending and bool(enemy["drops_powerup"]):
		rare_pending = false
		if a._rng.randf() < 0.33:
			a._spawn_pickup(pos, a._rng.randi_range(GameData.PickupType.ORBITAL_GLAIVES, GameData.PickupType.NANO_MATRIX))


func boss_reward() -> void:
	if a.game_mode != Mode.CAMPAIGN:
		return
	var core := a.sector_index % 3
	profile.cores[core] += 1
	if boss_clean:
		profile.mastery |= 1 << a.sector_index
	var title := "BOSS MASTERY   /   " if boss_clean else ""
	award(title + C.CORES[core].to_upper() + " CORE", AMBER, "upgrade")


func scenery_sector() -> int:
	if route >= 0 and a.wave_index <= 3:
		return C.ROUTES[route][4]
	return a.sector_index


func plan_routes() -> void:
	var index := posmod(event_seed, 3)
	var safe: int = [C.Route.PORT, C.Route.MARKET, C.Route.LAB][index]
	var risk: int = [C.Route.PIRATES, C.Route.RESCUE, C.Route.RIFT][posmod(seed_value / 7 + a.sector_index, 3)]
	routes.assign([safe, risk])


func offered_tech() -> int:
	for i in C.PROJECTS.size():
		var id := posmod(event_seed + i, C.PROJECTS.size())
		if (tech & (1 << id)) == 0:
			return id
	return T.ORBITAL


func loadout_summary() -> String:
	if daily >= 0:
		return C.DAILY[daily][0] + "   /   " + C.DAILY[daily][1]
	var items: Array[String] = [C.FRAMES[frame][0]]
	for id in C.PROJECTS.size():
		if has_tech(id):
			items.append(C.PROJECTS[id][0])
	if prototype > 0:
		items.append(C.MARKET[prototype][0])
	return "    /    ".join(items)


func choose_route(slot: int) -> bool:
	if slot < 0 or slot >= routes.size():
		return false
	route = routes[slot]
	routes.clear()
	match route:
		C.Route.PORT:
			a.hull = a.max_hull
			a.shield = a.max_shield
		C.Route.LAB:
			temporary_tech = offered_tech()
			if temporary_tech == T.REFLECT:
				a.reflective_charges = 2
			award("PROTOTYPE   /   " + C.PROJECTS[temporary_tech][0].to_upper())
		C.Route.MARKET:
			market_open = true
	a.checkpoint_reached.emit()
	return true


func buy_prototype(slot: int) -> bool:
	if not market_open or slot < 0 or slot >= C.MARKET.size():
		return false
	var price: int = C.MARKET[slot][1]
	if a.run_shards_collected < price:
		return false
	prototype = slot
	a.run_shards_collected -= price
	market_open = false
	a.checkpoint_reached.emit()
	return true


func begin_wave() -> void:
	# The encounter is selected separately from particle, combat and loot RNG.
	if a.wave_index <= mission_wave:
		return
	if a.wave_index == 1 and route >= 0:
		var objective: int = ROUTE_EVENTS[route]
		_start_mission(objective, true)
	elif a.wave_index == 5:
		var pick := posmod(event_seed / 7, C.MISSIONS.size())
		if route >= 0 and pick == ROUTE_EVENTS[route]:
			pick = (pick + 1) % C.MISSIONS.size()
		_start_mission(pick, false)


func _start_mission(id: int, side: bool) -> void:
	mission = id
	mission_wave = a.wave_index
	route_event = side
	mission_left = 9.0
	mission_hits = 0
	_spawn_objective()
	award(C.MISSIONS[mission][1].to_upper(), AMBER, "warning")


func _spawn_objective() -> void:
	mission_tick = 0
	var cx := a.arena_rect.get_center().x
	var hp_scale := float(GameData.SECTOR_CURVE[a.sector_index]["hp_mult"]) * (1 + 0.55 * a.endless_cycle)
	match mission:
		C.Event.CAPITAL:
			a._spawn_enemy(3, Vector2(cx, -95), 4.2 * hp_scale, 0, true)
			a.enemies.back()["radius"] = 78.0
			a.enemies.back()["objective"] = mission
			for side in [-1, 1]:
				a._spawn_enemy(1, Vector2(cx + side * 235, -55), hp_scale, 1, false)
		C.Event.CONVOY:
			for i in range(mission_hits, 3):
				a._spawn_enemy(22, Vector2(cx + (i - 1) * 205, -40 - 48 * i), 1.6 * hp_scale, i, true)
				a.enemies.back()["objective"] = mission
		C.Event.ACE:
			a._spawn_enemy(2, Vector2(cx, -55), 5.4 * hp_scale, 1, true)
			a.enemies.back()["objective"] = mission
			a.enemies.back()["radius"] = 37.0
		C.Event.RESCUE:
			escort = Vector2(cx, 578)


func _update_mission(dt: float) -> void:
	mission_left -= dt
	mission_tick -= dt
	var cx := a.arena_rect.get_center().x
	if mission == C.Event.RESCUE:
		escort.x = cx + sin((9 - mission_left) * 0.96) * 184
	if mission_tick <= 0:
		match mission:
			C.Event.ROCKS:
				mission_tick = 0.62
				var x := clampf(a.player_pos.x + a._rng.randf_range(-120, 120), cx - 370, cx + 370)
				a._spawn_enemy(8, Vector2(x, -45), 1.1, 2, false)
			C.Event.RESCUE:
				mission_tick = 1.45
				if mission_left > 2.0:
					a._spawn_enemy(18, Vector2(escort.x, -40), 1.8, 0, false)
					a.enemies.back()["interceptor"] = true
			C.Event.CAPITAL, C.Event.ACE:
				mission_tick = 1.2
				for e in a.enemies:
					if e.get("objective", -1) == mission and e["pos"].y >= 60:
						var p: Vector2 = e["pos"]
						for i in range(-2, 3):
							a._spawn_enemy_bullet(p, p.direction_to(a.player_pos).rotated(i * 0.24) * 232, a.EB_STAR, AMBER, 7)
	if mission_left <= 0:
		_finish_mission(mission in [C.Event.ROCKS, C.Event.RESCUE])


func _finish_mission(won: bool) -> void:
	var name: String = C.MISSIONS[mission][0].to_upper()
	for i in range(a.enemies.size() - 1, -1, -1):
		var enemy: Dictionary = a.enemies[i]
		if enemy.get("objective", -1) == mission:
			enemy["escaping"] = true
			enemy.erase("objective")
	mission = -1
	if not won:
		award(name + "   /   LOST", Color("ff7994"), "hull_hit")
		return
	var bounty := 18
	var extra := ""
	if route_event:
		match route:
			C.Route.PIRATES:
				bounty = 55
				temporary_tech = T.ORBITAL
				extra = "   /   ORBITAL"
			C.Route.RESCUE:
				bounty = 40
				temporary_tech = T.MEDIC
				extra = "   /   MEDIC"
			C.Route.LAB:
				profile.cores[a.sector_index % 3] += 1
				extra = "   /   CORE"
	a.run_shards_collected += bounty
	a.score += 3500
	if route_event and route == C.Route.LAB:
		a.checkpoint_reached.emit()
	if daily >= 0:
		award(name + "   /   +3,500 PTS", GREEN)
	else:
		award("%s   /   +%d SHARDS%s" % [name, bounty, extra], GREEN)


func damage_taken() -> void:
	repair_delay = 5.0
	clean = false
	grazes = 0
	if a.boss_active:
		boss_clean = false
	if mission == C.Event.ROCKS:
		_finish_mission(false)

