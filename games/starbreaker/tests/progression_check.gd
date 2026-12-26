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
