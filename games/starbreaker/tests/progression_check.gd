extends SceneTree

const Module = GameData.Module
const Mode = GameData.GameMode
const DT := 1.0 / 60.0

var arena: CombatArena
var profile := PlayerProfile.new()
var collected := 0


func _initialize() -> void:
	_run.call_deferred()


func _run() -> void:
	if not OS.get_user_data_dir().begins_with("/tmp/starbreaker-check."):
		quit(1)
		return
	arena = CombatArena.new()
	root.add_child(arena)
	arena.pickup_collected.connect(func(_label, _color): collected += 1)
	_check_precision_and_damage()
	_check_telegraphs()
	_check_boss_armor()
	_check_opening_balance()
	_check_chrono()
	_check_refits()
	_check_shop()
	_check_route(Mode.CAMPAIGN, 0, false)
	for sector in GameData.SECTOR_COUNT:
		_check_route(Mode.CAMPAIGN, sector, true)
	_check_route(Mode.ENDLESS, 0, true)
	_check_route(Mode.BOSS_RUSH, 0, true)
	print("Checked progression, saves and Chrono")
	quit()


func _check_precision_and_damage() -> void:
	for hz in [30, 60, 120]:
		var dt := 1.0 / float(hz)
		arena.start_new_sortie(profile, Mode.CAMPAIGN, 0)
		arena._update_player_movement(dt, Vector2.RIGHT, false)
		var start := arena.player_pos
		arena._update_player_movement(dt, Vector2.LEFT, true)
		var stop := arena.player_pos
		assert(stop.x < start.x and start.x - stop.x < arena.move_speed * dt * 0.5)
		arena._update_player_movement(dt, Vector2.ZERO, true)
		assert(arena.player_pos == stop)

		# Damage is per contact, independent of frame length. An overlapping
		# hazard cannot deal a second hit during the grace period.
		arena.invuln_timer = 0
		arena._spawn_sector_boss(0)
		arena.boss_entering = false
		arena.boss_pos = arena.boss_target_pos
		arena._spawn_boss_beam("core", Vector2.ZERO, PI / 2, 0, 0.5, 1, 22, Color.WHITE)
		arena._update_hazards(0.49)
		assert(arena.shield == arena.max_shield)
		for i in 3:
			arena._update_hazards(dt)
		assert(arena.sector_damage_taken == 26)
		arena._boss_beams.clear()
		arena._hazard_vents.append({"x": stop.x, "age": 1.0, "telegraph": 1.0, "dur": 2.0, "fired": true})
		arena._update_hazards(dt)
		assert(arena.sector_damage_taken == 26)
		arena.invuln_timer = 0
		arena._update_hazards(dt)
		assert(arena.sector_damage_taken == 48)
		arena.invuln_timer = 0
		arena._spawn_enemy(16, Vector2(stop.x, 200), 1, 0, false)
		arena.enemies[0]["beam_timer"] = 0.7
		arena._update_enemies(dt, dt)
		assert(arena.sector_damage_taken == 68)


func _check_boss_armor() -> void:
	arena.start_new_sortie(profile, Mode.CAMPAIGN, 0)
	arena._spawn_sector_boss(0)
	arena.boss_entering = false
	arena.boss_pos = arena.boss_target_pos
	var start := arena.boss_hp
	arena._damage_boss_part("boss_core", 100, arena.boss_pos, Color.WHITE)
	assert(is_equal_approx(start - arena.boss_hp, 45))
	arena._damage_boss_part("boss_left", arena.boss_left_hp, arena.boss_pos, Color.WHITE)
	start = arena.boss_hp
	arena._spawn_player_bullet(arena.boss_pos, Vector2.UP * 1000, CombatArena.PB_VULCAN_HEAVY, 100, 8, 0, 3)
	arena._update_player_bullets(DT)
	assert(arena._pb_count == 0 and is_equal_approx(start - arena.boss_hp, 100))


func _check_telegraphs() -> void:
	for difficulty in GameData.DIFFICULTY_COUNT:
		var pilot := PlayerProfile.new()
		pilot.pref_difficulty = difficulty
		arena._rng.seed = 477
		arena.start_new_sortie(pilot, Mode.CAMPAIGN, 0)
		arena.wave_index = 2
		arena._deploy_wave()
		if difficulty == GameData.Difficulty.PILOT:
			assert(arena._bombard_zones.is_empty())
			continue
		arena.invuln_timer = 0
		var target := arena.player_pos
		assert(arena._bombard_zones.size() == 1)
		for frame in 85:
			arena._update_player_movement(DT, Vector2.RIGHT if frame < 30 else Vector2.ZERO, true)
			arena._update_stage_dynamics(DT)
			if frame < 75:
				assert(arena._bombard_zones[0]["pos"] == target)
		assert(arena._bombard_zones.is_empty() and arena.sector_damage_taken == 0)


func _check_opening_balance() -> void:
	# Compare identical starter loadouts with real damage and no respawns.
	var idle_wins := 0
	var active_wins := 0
	for n in range(477, 482):
		idle_wins += int(_fly_opening(n, false))
		active_wins += int(_fly_opening(n, true))
	print("Vanguard Sector 1 wins in five seeds | stationary ", idle_wins, " | active ", active_wins)
	assert(idle_wins < 3 and active_wins >= 4)


func _fly_opening(seed_value: int, active: bool) -> bool:
	arena._rng.seed = seed_value
	arena.start_new_sortie(profile, Mode.CAMPAIGN, 0)
	var elapsed := 0.0
	var boss_start := 0.0
	while arena.is_active and arena._sector_clear_freeze <= 0 and elapsed < 150:
		if arena.awaiting_choice():
			assert(arena.install_refit(0))
		var move := 0.0
		var focus := false
		if active:
			move = 0.95 * cos(elapsed * 1.82)
			if arena.boss_active:
				if boss_start == 0:
					boss_start = elapsed
				var offset := arena.boss_pos.x - arena.player_pos.x
				move = clampf(offset / 55.0 + 0.65 * cos(elapsed * 4.0), -1, 1)
				focus = absf(offset) < 65
				if elapsed - boss_start > 1.6 and arena.overdrive_charge >= 50:
					arena.trigger_overdrive()
			if arena._eb_count >= 9 and arena.chrono_cd == 0:
				arena.trigger_chrono()
		arena.step_simulation(DT, Vector2(move, 0), true, focus)
		elapsed += DT
	return arena._sector_clear_freeze > 0


func _check_chrono() -> void:
	arena.start_new_sortie(profile, Mode.BOSS_RUSH, 0)
	arena._spawn_sector_boss(0)
	arena.boss_entering = false
	arena._spawn_boss_beam("core", Vector2.ZERO, PI / 2, 0, 1, 1, 22, Color.WHITE)
	arena._spawn_enemy_bullet(Vector2(400, 300), Vector2(0, 100), CombatArena.EB_ORB, Color.RED, 6)
	arena._spawn_enemy(0, Vector2(700, 200), 1, 0, false)
	arena._spawn_player_bullet(Vector2(800, 600), Vector2(0, -100), 0, 2, 2, 0, 1)
	var start := arena.player_pos
	assert(arena.trigger_chrono() and not arena.trigger_chrono())
	arena.cryo_slow_timer = 0.8
	for i in 30:
		arena.step_simulation(DT, Vector2.RIGHT, false, false)
	assert(arena.player_pos.x > start.x + 200)
	assert(absf(arena._pb_pos[0].y - 550.0) < 0.1)
	assert(absf(arena._eb_pos[0].y - 315.0) < 0.1)
	assert(is_equal_approx(arena.enemies[0]["age"], 0.15))
	assert(is_equal_approx(arena.boss_pattern_timer, 0.15))
	assert(is_equal_approx(arena._boss_beams[0]["age"], 0.15))
	_round_trip()
	assert(is_equal_approx(arena.chrono_timer, 2.5))
	arena.invuln_timer = 30.0
	for i in 151:
		arena.step_simulation(DT, Vector2.ZERO, false, false)
	assert(arena.chrono_timer == 0.0 and absf(arena.chrono_cd - 12.0) < 0.02)
	_round_trip()
	assert(not arena.trigger_chrono())
	arena.invuln_timer = 30.0
	for i in 720:
		arena.step_simulation(DT, Vector2.ZERO, false, false)
	assert(arena.trigger_chrono())


func _round_trip() -> void:
	assert(profile.save_active_session(arena.game_mode, arena.serialize_session()))
	arena.restore_session(profile, profile.load_active_session(arena.game_mode))
	profile.clear_active_session(arena.game_mode)


func _check_refits() -> void:
	for id in GameData.MODULES:
		arena.start_new_sortie(profile, Mode.CAMPAIGN, 0)
		var base := arena.damage_mult
		var regen := arena.shield_regen_rate
		arena.wave_index = 3
		arena.shield = 0
		arena.hull = 50
		arena.refit_offers.append(id)
		assert(arena.install_refit(0) and not arena.install_refit(0))
		assert(arena.wave_index == 4)
		match id:
			Module.AMPLIFIER:
				assert(is_equal_approx(arena.damage_mult, base * 1.3))
				assert(is_equal_approx(arena.shield_regen_rate, regen * 0.75))
			Module.WINGMAN: assert(arena.drone_count == 1)
			Module.SEEKERS: assert(arena.missile_count == 3)
			Module.RELAY:
				assert(arena.shield == arena.max_shield and is_equal_approx(arena.shield_regen_rate, regen * 1.7))
			Module.REPAIR:
				arena.enemies[0]["pos"] = Vector2(400, 200)
				arena._damage_enemy(0, 10000.0, Vector2.ZERO, Color.WHITE, false)
				assert(arena.hull == 72)
			Module.BREAKER:
				arena._spawn_enemy_bullet(arena.player_pos, Vector2.ZERO, 0, Color.RED, 6)
				assert(arena.trigger_phase_dash(Vector2.UP) and arena._eb_count == 0)
				assert(is_equal_approx(arena.dash_cd, 0.99))
			Module.RECHARGE: assert(arena.chrono_recharge == 8)
			Module.STRETCH: assert(arena.trigger_chrono() and arena.chrono_timer == 4.5)
			Module.SURGE:
				assert(arena.trigger_chrono() and is_equal_approx(arena.damage_mult, base * 1.6))
				assert(arena.overdrive_charge == 35.0)
		_round_trip()
		assert(arena.refits.size() == 1 and arena.refits[0] == id)
		arena._begin_sector_waves(1)
		assert(arena.refits.is_empty() and arena.damage_mult == base and arena.shield_regen_rate == regen)
	# Old saves have neither modules nor an ability clock.
	arena.restore_session(profile, {"wave_index": 3})
	assert(arena.refits.is_empty() and arena.chrono_cd == 0)
	arena._update_wave_director(1.0)
	var offers := arena.refit_offers.duplicate()
	assert(offers.size() == 3)
	_round_trip()
	assert(arena.refit_offers == offers and arena.wave_index == 3)
	assert(arena.install_refit(2))
	_round_trip()
	_round_trip()
	assert(arena.wave_index == 3 and arena.refit_offers.is_empty() and arena.refits[0] == offers[2])
	arena._update_wave_director(1.0)
	assert(arena.wave_index == 4 and arena.refit_offers.is_empty())
	# Replaying wave one must not award another homing power core.
	arena.start_new_sortie(profile, Mode.CAMPAIGN, 0)
	for i in 180:
		arena.step_simulation(DT, Vector2.ZERO, false, false)
	assert(arena.weapon_power == 2)
	_round_trip()
	for i in 180:
		arena.step_simulation(DT, Vector2.ZERO, false, false)
	assert(arena.weapon_power == 2 and arena.pickups.is_empty())


func _check_shop() -> void:
	var bank := 10000
	profile.aether_shards = bank
	var previous := 0.0
	for lv in range(2, GameData.MAX_UPGRADE_LEVEL + 1):
		assert(profile.purchase_upgrade(GameData.UpgradeId.DRONES))
		arena.start_new_sortie(profile, Mode.CAMPAIGN, 0)
		assert(arena.drone_count * arena.drone_damage > previous)
		previous = arena.drone_count * arena.drone_damage
	var saved := PlayerProfile.new()
	saved.load_profile()
	assert(saved.get_upgrade_level(GameData.UpgradeId.DRONES) == GameData.MAX_UPGRADE_LEVEL)
	assert(saved.refund_all_upgrades() > 0 and saved.aether_shards == bank)
	profile = PlayerProfile.new()
	profile.save_profile()


func _check_route(mode: int, sector: int, fire: bool) -> void:
	arena._rng.seed = 477 + sector
	arena.start_new_sortie(profile, mode, sector)
	arena.invuln_timer = 240.0
	collected = 0
	var elapsed := 0.0
	var first := 0.0
	var choices := 0
	var peak := 0
	while not arena.boss_active and elapsed < 180.0:
		arena.step_simulation(1.0 / 30.0, Vector2(sin(elapsed * 2.0), 0), fire, false)
		elapsed += 1.0 / 30.0
		peak = maxi(peak, arena.enemies.size())
		if collected > 0 and first == 0:
			first = elapsed
		if not arena.refit_offers.is_empty():
			assert(arena.refit_offers.size() == 3)
			assert(arena.wave_index == (3 if choices == 0 else (arena.wave_count() >> 1) + 1))
			var frozen := arena.threat_time
			arena.step_simulation(5, Vector2.LEFT, true, true)
			assert(arena.threat_time == frozen and not arena.trigger_chrono())
			for id in arena.refit_offers:
				assert(not arena.refits.has(id))
			assert(arena.install_refit((choices + sector) % 3))
			choices += 1
	assert(arena.boss_active)
	if mode == Mode.BOSS_RUSH:
		assert(choices == 0 and elapsed < 4.0 and collected == 0)
	else:
		assert(first <= 3.0 and arena._last_supply_wave == arena.wave_count())
		assert(choices == arena.refit_limit() and arena.wave_index == arena.wave_count())
		if mode == Mode.CAMPAIGN:
			assert(elapsed >= 55.0 and collected >= 4)
		else:
			assert(arena.wave_index == 7)
	print("Mode %d sector %02d fire %s | first %.1fs | boss %.1fs | pickups %d | peak enemies %d" %
		[mode, sector + 1, fire, first, elapsed, collected, peak])
