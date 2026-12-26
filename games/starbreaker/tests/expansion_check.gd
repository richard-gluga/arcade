extends SceneTree

const C = preload("res://scripts/flight_catalog.gd")
const Mode = GameData.GameMode
const M = GameData.Module
const W = GameData.WeaponType
const T = C.Tech
const E = C.Evo
const Target := Vector2(640, 410)
const DT := 1.0 / 30.0

var a: CombatArena
var p := PlayerProfile.new()


func _initialize() -> void:
	_run.call_deferred()


func _run() -> void:
	if not OS.get_user_data_dir().begins_with("/tmp/starbreaker-check."):
		quit(1)
		return
	a = CombatArena.new()
	root.add_child(a)
	a._rng.seed = 477
	_recipes()
	_precision()
	_routes()
	_encounters()
	_hangar()
	_daily()
	_daily_boss_runs()
	print("Checked evolutions, timing, routes, encounters, research and dailies")
	quit()


func _start(weapon := W.VULCAN, mods := []) -> void:
	a.start_new_sortie(p, Mode.CAMPAIGN, 0)
	a.weapon_type = weapon
	a.refits.assign(mods)
	a.systems.refresh_evolutions()


func _save_resume() -> void:
	assert(p.save_active_session(a.game_mode, a.serialize_session()))
	a.restore_session(p, p.load_active_session(a.game_mode))


func _recipes() -> void:
	assert(C.RECIPES.size() == 20)
	for i in C.RECIPES.size():
		var rule: Array = C.RECIPES[i]
		var mods := [rule[2]]
		if rule[3] >= 0:
			mods.append(rule[3])
		_start(maxi(0, rule[1]), mods)
		assert(a.systems.has(i))
		assert(not C.recipe_matches(i, a.weapon_type, []))
		assert(C.ingredients(i, false).ends_with("???"))
		assert(not C.ingredients(i, true).ends_with("???"))
	var loaded := PlayerProfile.new()
	loaded.load_profile()
	assert(loaded.discoveries == (1 << 20) - 1 and loaded.finish_unlocked(1))
	_start(W.LASER, [M.WINGMAN])
	a._spawn_enemy(3, Target, 5, 0, false)
	var hp: float = a.enemies[0]["hp"]
	a.systems.prism(DT, false)
	assert(a._active_lasers.size() == 1 and a.enemies[0]["hp"] < hp)
	a.cycle_primary_weapon()
	a.systems.refresh_evolutions()
	assert(not a.systems.has(E.PRISM))
	_start(W.RAIL, [M.SURGE])
	a._spawn_enemy(3, Target, 5, 0, false)
	a._spawn_enemy(3, Target + Vector2.RIGHT * 80, 5, 1, false)
	assert(a.trigger_chrono())
	a._on_player_projectile_impact(a.PB_RAIL_SLUG, Target, 10, 2, "enemy", 0)
	assert(a.enemies[0]["frozen"] > 0 and a.enemies[1]["frozen"] > 0)
	_start(W.VULCAN, [M.STRETCH, M.SEEKERS])
	a._spawn_enemy(3, Target, 5, 0, false)
	a._missile_cd = 0
	assert(a.trigger_chrono())
	a._update_player_weapons(DT, true)
	assert(a.systems.stored_missiles == 6 and a._ms_count == 0)
	_save_resume()
	a._chrono_step(a.chrono_timer)
	assert(a.systems.stored_missiles == 0 and a._ms_count == 6)
	_start(W.PLASMA, [M.REPAIR])
	a.hull = 10
	a.systems.on_impact(a.PB_PLASMA_HELIX, Target, 5)
	assert(a.hull > 10)
	_start(W.VULCAN, [M.WINGMAN, M.BREAKER])
	a.trigger_phase_dash(Vector2.UP)
	a.systems.update(DT, DT, true)
	# Quickdraw supplies nine shots before the two Phantom Squadron bolts.
	assert(a.systems.echo_time > 2.9 and a._pb_count == 11)
	assert(a._pb_kind[9] == a.PB_DRONE_BOLT and a._pb_kind[10] == a.PB_DRONE_BOLT)
	assert(a._pb_pos[9].x < a.player_pos.x and a._pb_pos[10].x > a.player_pos.x)


func _precision() -> void:
	for sign_y in [-1, 1]:
		_start()
		a.invuln_timer = 0
		a._spawn_enemy_bullet(a.player_pos + Vector2.UP * 40, Vector2.DOWN * sign_y * 320, a.EB_ORB, Color.WHITE, 4)
		assert(a.trigger_chrono())
		assert(a.chrono_timer == (4.0 if sign_y > 0 else 3.0))
		a._chrono_step(a.chrono_timer)
		assert(a.chrono_cd == (6.0 if sign_y > 0 else 12.0))
	_start()
	a._spawn_enemy_bullet(a.player_pos + Vector2.RIGHT * 23, Vector2.DOWN, a.EB_ORB, Color.WHITE, 3)
	a.trigger_phase_dash(Vector2.RIGHT)
	a.step_simulation(DT, Vector2.RIGHT, false, false)
	assert(a.systems.counter and a._pb_count == 10)
	a.systems.phase_counter(Target)
	assert(a._pb_count == 10)
	_start()
	for i in 5:
		a._spawn_enemy_bullet(a.player_pos + Vector2.RIGHT * (a.graze_radius - 1), Vector2.ZERO, a.EB_ORB, Color.WHITE, 3)
	a._update_enemy_bullets(DT, DT)
	assert(a.hyper_timer == 3 and a.systems.grazes == 0)
	a.wave_index = 1
	a.systems.clean_kills = 1
	a.systems.end_wave()
	assert(a.run_shards_collected == 2 and a.systems.rare_pending)
	a.wave_index = 2
	a.systems.damage_taken()
	a.systems.clean_kills = 1
	a.systems.end_wave()
	assert(a.run_shards_collected == 2)


func _routes() -> void:
	_start()
	a._spawn_sector_boss(0)
	a._on_boss_defeated()
	assert(p.cores[0] == 1 and p.mastery == 1 and p.finish_unlocked(3))
	_save_resume()
	a.step_simulation(0.3, Vector2.ZERO, false, false)
	assert(a.sector_index == 1 and a.awaiting_choice() and p.cores[0] == 1)
	var offers := a.systems.routes.duplicate()
	_save_resume()
	assert(a.systems.routes == offers)
	var seen := {}
	for sector in range(1, 10):
		a._begin_sector_waves(sector)
		a.systems.plan_routes()
		for id in a.systems.routes:
			seen[id] = true
	assert(seen.size() == 6)
	for dest in C.ROUTES.size():
		a._begin_sector_waves(1)
		a.systems.routes.assign([dest, (dest + 1) % 6])
		a.run_shards_collected = 21
		a.hull = 3
		assert(a.systems.choose_route(0))
		assert(a.systems.scenery_sector() == C.ROUTES[dest][4])
		match dest:
			C.Route.PORT: assert(a.hull == a.max_hull)
			C.Route.MARKET:
				_save_resume()
				assert(a.systems.market_open and not a.systems.buy_prototype(2))
				assert(a.systems.buy_prototype(1))
				_save_resume()
				assert(a.run_shards_collected == 1 and a.systems.prototype == 1)
				a.systems.update(DT, DT, true)
				assert(a._pb_count == 1 and a._pb_kind[0] == a.PB_PLASMA_MORTAR)
			C.Route.LAB: assert(a.systems.temporary_tech >= 0)
			C.Route.RIFT: assert(a.damage_mult > 1.35)
		a._deploy_wave()
		var mission := a.systems.mission
		assert(mission >= 0)
		_save_resume()
		assert(a.systems.mission == mission)
		a.systems._finish_mission(true)
		if dest == C.Route.PIRATES:
			assert(a.systems.has_tech(T.ORBITAL) and a.run_shards_collected == 76)
		if dest == C.Route.RESCUE:
			assert(a.systems.has_tech(T.MEDIC) and a.run_shards_collected == 61)
	a._begin_sector_waves(1)
	a._spawn_sector_boss(1)
	a.invuln_timer = 0
	a._damage_player(18, Target)
	a._on_boss_defeated()
	assert(p.mastery == 1 and p.cores[1] >= 1)


func _encounters() -> void:
	for id in C.MISSIONS.size():
		_start()
		a.wave_index = 5
		a.systems._start_mission(id, false)
		if id in [C.Event.ROCKS, C.Event.RESCUE]:
			a.systems._update_mission(9.1)
		else:
			for i in range(a.enemies.size() - 1, -1, -1):
				if a.enemies[i].has("objective"):
					a.enemies[i]["pos"] = Target
					a._damage_enemy(i, 99999, Target, Color.WHITE, false)
		assert(a.systems.mission < 0 and a.run_shards_collected >= 18)
		_start()
		a.systems._start_mission(id, false)
		if id == C.Event.ROCKS:
			a.systems.damage_taken()
		elif id == C.Event.RESCUE:
			for i in 3:
				a._spawn_enemy(18, a.systems.escort, 1, 0, false)
				a.enemies.back()["interceptor"] = true
			a._update_enemies(DT, DT)
		else:
			a.systems._update_mission(9.1)
		assert(a.systems.mission < 0 and a.run_shards_collected == 0)


func _hangar() -> void:
	p.aether_shards = 2200
	p.cores.assign([0, 0, 0])
	for branch in 3:
		var base := branch * 3
		p.research_action(base + 1)
		assert(not p.has_tech(base + 1))
		p.research_action(base)
		p.research_action(base + 1)
		p.research_action(base + 2)
		assert(p.frame_unlocked(branch + 1) and not p.has_tech(base + 2))
		p.cores[branch] = 1
		p.research_action(base + 2)
		assert(p.cores[branch] == 0)
	assert(p.research == 511 and p.equipment == [0, 1])
	p.research_action(T.CLOCK)
	assert(p.equipment == [0, 1])
	p.research_action(0)
	p.research_action(1)
	p.research_action(T.CLOCK)
	p.research_action(T.REWIND)
	p.frame = 3
	p.paint = 3
	p.trail = 1
	p.save_profile()
	var loaded := PlayerProfile.new()
	loaded.load_profile()
	assert(loaded.equipment == [T.CLOCK, T.REWIND] and loaded.frame == 3)
	assert(loaded.trail == 1 and loaded.paint == 3)
	_start()
	assert(a.chrono_duration == 4 and a.chrono_recharge == 10)
	a.invuln_timer = 0
	a.shield = 0
	a._damage_player(500, Target)
	assert(a.systems.rewind_used and a.hull > 0)
	p.equipment.clear()
	p.frame = 0
	_save_resume()
	assert(a.systems.rewind_used and not a.systems.rewind())
	assert(a.chrono_duration == 4 and a.chrono_recharge == 10)
	p.equipment.assign([T.MEDIC, T.REFLECT])
	_start()
	assert(a.reflective_charges == 2)
	a.reflective_charges = 0
	_save_resume()
	assert(a.reflective_charges == 0)
	a.hull = 20
	a.systems.damage_taken()
	a.systems.update(4.9, 4.9, false)
	assert(a.hull == 20)
	a.systems.update(0.2, 0.2, false)
	assert(a.hull > 20)


func _daily() -> void:
	var day := C.utc_day()
	p.selected_ship = 2
	p.frame = 3
	p.pref_difficulty = GameData.Difficulty.ACE
	a.start_new_sortie(p, Mode.DAILY, 8)
	assert(a.ship_type == 0 and a.sector_index == 0 and a.difficulty_level == 1)
	assert(a.systems.frame == 0 and a.systems.tech == 0)
	var initial := a.serialize_session()
	a._deploy_wave()
	var spawn := a.enemies.duplicate(true)
	a.score += 10000
	_save_resume()
	assert(a.score == 0)
	a._deploy_wave()
	assert(a.enemies == spawn)
	for rule in 4:
		initial["day"] = 20000 + rule
		a.restore_session(p, initial)
		assert(a.systems.daily == rule)
		match rule:
			C.Daily.LORD: assert(a.chrono_recharge == 6)
			C.Daily.GLASS:
				assert(a.max_hull == 1 and a.max_shield == 0 and a.damage_mult == 3.0)
				a.invuln_timer = 0
				a.overdrive_charge = 100
				a._damage_player(1, Target)
				assert(not a.is_active)
			C.Daily.DRONES:
				a._update_player_weapons(DT, true)
				assert(a._pb_count == 6)
				for i in 6:
					assert(a._pb_kind[i] == a.PB_DRONE_BOLT)
			C.Daily.HELL:
				a._spawn_enemy_bullet(a.player_pos + Vector2.RIGHT * (a.graze_radius - 1), Vector2.DOWN, a.EB_ORB, Color.WHITE, 3)
				assert(a._eb_count == 2)
				a._update_enemy_bullets(DT, DT)
				assert(a.score >= 510)
	initial["day"] = day - 1
	assert(p.save_active_session(Mode.DAILY, initial))
	assert(not p.has_autosave(Mode.DAILY) and p.load_active_session(Mode.DAILY).is_empty())
	var before := p.aether_shards
	assert(p.record_daily(day, 800, false) == 0)
	assert(p.record_daily(day, 700, true) == 120)
	assert(p.record_daily(day, 850, true) == 0)
	assert(p.daily_best == 850 and p.aether_shards == before + 120 and p.finish_unlocked(2))


func _daily_boss_runs() -> void:
	# Use the same pilot and 30 Hz inputs with a long spawn shield. Check that
	# every ruleset can reach, damage and defeat the boss with its own weapons.
	for rule in 4:
		var flight := CombatArena.new()
		root.add_child(flight)
		var result := {"won": false}
		flight.campaign_victory_triggered.connect(func(): result["won"] = true)
		flight.start_new_sortie(p, Mode.DAILY, 0)
		var loadout := flight.serialize_session()
		loadout["day"] = 20000 + rule
		loadout.erase("hull")
		loadout.erase("shield")
		flight.is_active = false
		flight.restore_session(p, loadout)
		flight.invuln_timer = 400
		var peak := 0
		for frame in 9000:
			if flight.awaiting_choice():
				assert(flight.refit_offers.size() == 3)
				assert(flight.install_refit(0))
			if frame % 465 == 272:
				flight.trigger_chrono()
			var x := flight.boss_pos.x if flight.boss_active else 640 + sin(frame * 0.051) * 220
			var target := Vector2(x, 760)
			flight.step_simulation(DT, (target - flight.player_pos).limit_length(1), true, false)
			peak = maxi(peak, flight._eb_count)
			if result["won"]:
				print(C.DAILY[rule][0], " clear at %.1f s, peak hostile shots %d" % [frame * DT, peak])
				break
		assert(result["won"] and flight.refits.size() == 2 and flight.sector_index == 0)
		flight.free()

