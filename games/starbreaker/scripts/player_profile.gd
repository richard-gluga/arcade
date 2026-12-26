class_name PlayerProfile
extends RefCounted

const Catalog = preload("res://scripts/flight_catalog.gd")

## Crash-safe persistent save-game, Hangar progression & mid-sortie auto-save manager
## for STARBREAKER: Vanguard (Anbernic RG477V Edition).
##
## Follows dev_notes/ANBERNIC_RG477V.md:
## - Atomic `.tmp` write + flush + `DirAccess.rename_absolute` for both profile & suspended runs
## - Tracks Aether Shards, unlocked Striker Ships, 8 Hangar Upgrade tiers (Lv 1..6),
##   unlocked Sectors (1..6), S/A/B/C Sector Medals, per-mode high scores, and preferences.

const PROFILE_PATH: String = "user://starbreaker_profile.cfg"
const AUTOSAVE_PREFIX: String = "user://starbreaker_autosave_mode_"

const RANK_ORDER: Dictionary = {
	"": 0,
	"C": 1,
	"B": 2,
	"A": 3,
	"S": 4,
}

var aether_shards: int = 85
var total_shards_earned: int = 85
var unlocked_sectors: int = 1
var campaign_cleared: bool = false
var selected_ship: int = GameData.ShipType.VALKYRIE
var selected_start_weapon: int = GameData.WeaponType.VULCAN

var unlocked_ships: Array[bool] = [true, false, false]
var upgrade_levels: Dictionary = {}
var sector_ranks: Dictionary = {}

var best_campaign_score: int = 0
var best_endless_score: int = 0
var best_boss_rush_score: int = 0
var total_kills: int = 0
var research := 0
var equipment: Array[int] = []
var cores: Array[int] = [0, 0, 0]
var discoveries := 0
var mastery := 0
var frame := 0
var paint := 0
var trail := 0
var daily_day := -1
var daily_best := 0
var daily_cleared := false
var daily_wins := 0

# Persisted user preferences & adaptive retry-assist tracking
var pref_last_mode: int = GameData.GameMode.CAMPAIGN
var pref_difficulty: int = GameData.Difficulty.VANGUARD
var pref_auto_fire: bool = true
var pref_audio_muted: bool = false
var pref_gyro_parallax: bool = true
var pref_haptics: bool = true
var pref_screen_shake: bool = true

# Per-sector consecutive failure counter (powers subtle anti-rage dynamic assist, reset on clear)
var sector_retry_streaks: Dictionary = {}

var _autosave_summaries: Dictionary = {}


func _init() -> void:
	_reset_defaults()


func _reset_defaults() -> void:
	unlocked_ships = [true, false, false]
	upgrade_levels.clear()
	for upg in GameData.UPGRADES:
		upgrade_levels[str(upg["id"])] = 1
	sector_ranks.clear()
	equipment.clear()


func load_profile() -> void:
	_reset_defaults()
	var cfg := ConfigFile.new()
	if cfg.load(PROFILE_PATH) == OK:
		aether_shards = maxi(0, int(cfg.get_value("progression", "aether_shards", 85)))
		total_shards_earned = maxi(aether_shards, int(cfg.get_value("progression", "total_shards_earned", aether_shards)))
		unlocked_sectors = clampi(int(cfg.get_value("progression", "unlocked_sectors", 1)), 1, GameData.SECTOR_COUNT)
		campaign_cleared = bool(cfg.get_value("progression", "campaign_cleared", false))
		selected_ship = clampi(int(cfg.get_value("progression", "selected_ship", 0)), 0, GameData.SHIP_COUNT - 1)
		selected_start_weapon = clampi(int(cfg.get_value("progression", "selected_start_weapon", 0)), 0, GameData.WEAPON_COUNT - 1)

		research = int(cfg.get_value("lab", "research", 0)) & 511
		discoveries = int(cfg.get_value("lab", "discoveries", 0)) & ((1 << Catalog.RECIPES.size()) - 1)
		mastery = int(cfg.get_value("lab", "mastery", 0)) & 1023
		for i in 3:
			cores[i] = maxi(0, int(cfg.get_value("lab", "core_%d" % i, 0)))
		for id in cfg.get_value("lab", "equipment", []):
			if has_tech(int(id)) and equipment.size() < 2 and not equipment.has(int(id)):
				equipment.append(int(id))
		frame = clampi(int(cfg.get_value("lab", "frame", 0)), 0, 3)
		if not frame_unlocked(frame):
			frame = 0
		daily_wins = maxi(0, int(cfg.get_value("daily", "wins", 0)))
		daily_day = int(cfg.get_value("daily", "day", -1))
		daily_best = maxi(0, int(cfg.get_value("daily", "best", 0)))
		daily_cleared = bool(cfg.get_value("daily", "clear", false))
		paint = int(cfg.get_value("lab", "paint", 0))
		trail = int(cfg.get_value("lab", "trail", 0))
		if not finish_unlocked(paint):
			paint = 0
		if not finish_unlocked(trail):
			trail = 0

		for s_i in range(GameData.SHIP_COUNT):
			unlocked_ships[s_i] = bool(cfg.get_value("ships", "ship_%d" % s_i, s_i == 0))
		unlocked_ships[0] = true
		if not unlocked_ships[selected_ship]:
			selected_ship = 0

		for upg in GameData.UPGRADES:
			var uid := str(upg["id"])
			upgrade_levels[uid] = clampi(int(cfg.get_value("upgrades", uid, 1)), 1, GameData.MAX_UPGRADE_LEVEL)

		for sec in range(1, GameData.SECTOR_COUNT + 1):
			var rk := str(cfg.get_value("ranks", "sector_%d" % sec, ""))
			if RANK_ORDER.has(rk) and not rk.is_empty():
				sector_ranks[sec] = rk

		best_campaign_score = maxi(0, int(cfg.get_value("scores", "campaign", 0)))
		best_endless_score = maxi(0, int(cfg.get_value("scores", "endless", 0)))
		best_boss_rush_score = maxi(0, int(cfg.get_value("scores", "boss_rush", 0)))
		total_kills = maxi(0, int(cfg.get_value("scores", "total_kills", 0)))

		pref_last_mode = clampi(int(cfg.get_value("settings", "last_mode", 0)), 0, GameData.MODE_COUNT - 1)
		pref_difficulty = clampi(int(cfg.get_value("settings", "difficulty", GameData.Difficulty.VANGUARD)), 0, GameData.DIFFICULTY_COUNT - 1)
		pref_auto_fire = bool(cfg.get_value("settings", "auto_fire", true))
		pref_audio_muted = bool(cfg.get_value("settings", "audio_muted", false))
		pref_gyro_parallax = bool(cfg.get_value("settings", "gyro_parallax", true))
		pref_haptics = bool(cfg.get_value("settings", "haptics", true))
		pref_screen_shake = bool(cfg.get_value("settings", "screen_shake", true))

		sector_retry_streaks.clear()
		for sec_r in range(1, GameData.SECTOR_COUNT + 1):
			var st := int(cfg.get_value("assist", "retry_%d" % sec_r, 0))
			if st > 0:
				sector_retry_streaks[sec_r] = mini(st, 4)

	refresh_autosave_summaries()


func save_profile() -> void:
	var cfg := ConfigFile.new()
	cfg.set_value("lab", "research", research)
	cfg.set_value("lab", "equipment", equipment)
	cfg.set_value("lab", "discoveries", discoveries)
	cfg.set_value("lab", "mastery", mastery)
	cfg.set_value("lab", "frame", frame)
	cfg.set_value("lab", "paint", paint)
	cfg.set_value("lab", "trail", trail)
	for i in 3:
		cfg.set_value("lab", "core_%d" % i, cores[i])
	cfg.set_value("daily", "wins", daily_wins)
	cfg.set_value("daily", "day", daily_day)
	cfg.set_value("daily", "best", daily_best)
	cfg.set_value("daily", "clear", daily_cleared)
	cfg.set_value("progression", "aether_shards", aether_shards)
	cfg.set_value("progression", "total_shards_earned", total_shards_earned)
	cfg.set_value("progression", "unlocked_sectors", unlocked_sectors)
	cfg.set_value("progression", "campaign_cleared", campaign_cleared)
	cfg.set_value("progression", "selected_ship", selected_ship)
	cfg.set_value("progression", "selected_start_weapon", selected_start_weapon)

	for s_i in range(GameData.SHIP_COUNT):
		cfg.set_value("ships", "ship_%d" % s_i, unlocked_ships[s_i])

	for upg in GameData.UPGRADES:
		var uid := str(upg["id"])
		cfg.set_value("upgrades", uid, get_upgrade_level_by_key(uid))

	for sec in range(1, GameData.SECTOR_COUNT + 1):
		var rk := str(sector_ranks.get(sec, ""))
		if not rk.is_empty():
			cfg.set_value("ranks", "sector_%d" % sec, rk)

	cfg.set_value("scores", "campaign", best_campaign_score)
	cfg.set_value("scores", "endless", best_endless_score)
	cfg.set_value("scores", "boss_rush", best_boss_rush_score)
	cfg.set_value("scores", "total_kills", total_kills)

	cfg.set_value("settings", "last_mode", pref_last_mode)
	cfg.set_value("settings", "difficulty", pref_difficulty)
	cfg.set_value("settings", "auto_fire", pref_auto_fire)
	cfg.set_value("settings", "audio_muted", pref_audio_muted)
	cfg.set_value("settings", "gyro_parallax", pref_gyro_parallax)
	cfg.set_value("settings", "haptics", pref_haptics)
	cfg.set_value("settings", "screen_shake", pref_screen_shake)

	for sec_r in range(1, GameData.SECTOR_COUNT + 1):
		var st := int(sector_retry_streaks.get(sec_r, 0))
		if st > 0:
			cfg.set_value("assist", "retry_%d" % sec_r, st)

	var tmp_path := PROFILE_PATH + ".tmp"
	if cfg.save(tmp_path) == OK:
		var abs_tmp := ProjectSettings.globalize_path(tmp_path)
		var abs_dst := ProjectSettings.globalize_path(PROFILE_PATH)
		if DirAccess.rename_absolute(abs_tmp, abs_dst) != OK:
			cfg.save(PROFILE_PATH)
	else:
		cfg.save(PROFILE_PATH)


# --- Upgrade & Ship Workshop Helpers ---

func get_upgrade_level(upgrade_idx: int) -> int:
	var info: Dictionary = GameData.UPGRADES[clampi(upgrade_idx, 0, GameData.UPGRADE_COUNT - 1)]
	return get_upgrade_level_by_key(str(info["id"]))


func get_upgrade_level_by_key(uid: String) -> int:
	return clampi(int(upgrade_levels.get(uid, 1)), 1, GameData.MAX_UPGRADE_LEVEL)


func can_purchase_upgrade(upgrade_idx: int) -> bool:
	var lv := get_upgrade_level(upgrade_idx)
	if lv >= GameData.MAX_UPGRADE_LEVEL:
		return false
	var cost := GameData.get_upgrade_cost(upgrade_idx, lv)
	return aether_shards >= cost


func purchase_upgrade(upgrade_idx: int) -> bool:
	if not can_purchase_upgrade(upgrade_idx):
		return false
	var lv := get_upgrade_level(upgrade_idx)
	var cost := GameData.get_upgrade_cost(upgrade_idx, lv)
	var info: Dictionary = GameData.UPGRADES[clampi(upgrade_idx, 0, GameData.UPGRADE_COUNT - 1)]
	aether_shards -= cost
	upgrade_levels[str(info["id"])] = lv + 1
	save_profile()
	return true


func get_total_spent_upgrade_shards() -> int:
	var spent := 0
	for idx in range(GameData.UPGRADE_COUNT):
		var lv := get_upgrade_level(idx)
		for step in range(1, lv):
			spent += GameData.get_upgrade_cost(idx, step)
	return spent


func refund_all_upgrades() -> int:
	var refund := get_total_spent_upgrade_shards()
	if refund <= 0:
		return 0
	for upg in GameData.UPGRADES:
		upgrade_levels[str(upg["id"])] = 1
	aether_shards += refund
	save_profile()
	return refund


func is_ship_unlocked(ship_idx: int) -> bool:
	if ship_idx <= 0 or ship_idx >= GameData.SHIP_COUNT:
		return ship_idx == 0
	return unlocked_ships[ship_idx]


func can_unlock_ship(ship_idx: int) -> bool:
	if ship_idx < 0 or ship_idx >= GameData.SHIP_COUNT:
		return false
	if unlocked_ships[ship_idx]:
		return false
	var cost := int(GameData.SHIPS[ship_idx]["unlock_cost"])
	return aether_shards >= cost


func unlock_ship(ship_idx: int) -> bool:
	if not can_unlock_ship(ship_idx):
		return false
	var cost := int(GameData.SHIPS[ship_idx]["unlock_cost"])
	aether_shards -= cost
	unlocked_ships[ship_idx] = true
	selected_ship = ship_idx
	save_profile()
	return true


func add_shards(amount: int) -> void:
	if amount <= 0:
		return
	aether_shards += amount
	total_shards_earned += amount


func is_sector_unlocked(sector_num_1based: int) -> bool:
	return sector_num_1based >= 1 and sector_num_1based <= unlocked_sectors


func get_sector_rank(sector_num_1based: int) -> String:
	return str(sector_ranks.get(sector_num_1based, ""))


func record_sector_failure(sector_num_1based: int) -> void:
	var prev := int(sector_retry_streaks.get(sector_num_1based, 0))
	sector_retry_streaks[sector_num_1based] = mini(prev + 1, 4)


func get_sector_retry_streak(sector_num_1based: int) -> int:
	return clampi(int(sector_retry_streaks.get(sector_num_1based, 0)), 0, 4)


func record_sector_clear(sector_num_1based: int, damage_taken: int, enemies_killed: int, enemies_spawned: int) -> Dictionary:
	sector_retry_streaks.erase(sector_num_1based)
	var kill_ratio := float(enemies_killed) / float(maxi(enemies_spawned, 1))
	var rank := "B"
	if damage_taken <= 25 and kill_ratio >= 0.80:
		rank = "S"
	elif damage_taken <= 75 and kill_ratio >= 0.62:
		rank = "A"
	elif damage_taken > 160:
		rank = "C"

	var prev_rank := get_sector_rank(sector_num_1based)
	var is_new_best := int(RANK_ORDER.get(rank, 0)) > int(RANK_ORDER.get(prev_rank, 0))
	if is_new_best:
		sector_ranks[sector_num_1based] = rank

	var newly_unlocked_sector := -1
	if sector_num_1based >= unlocked_sectors and unlocked_sectors < GameData.SECTOR_COUNT:
		unlocked_sectors = mini(sector_num_1based + 1, GameData.SECTOR_COUNT)
		newly_unlocked_sector = unlocked_sectors

	var newly_unlocked_ship := -1
	for sh_i in range(1, GameData.SHIP_COUNT):
		if not unlocked_ships[sh_i] and sector_num_1based == int(GameData.SHIPS[sh_i]["unlock_sector"]):
			unlocked_ships[sh_i] = true
			newly_unlocked_ship = sh_i

	var champion_now := false
	if sector_num_1based >= GameData.SECTOR_COUNT:
		champion_now = not campaign_cleared
		campaign_cleared = true
		unlocked_sectors = GameData.SECTOR_COUNT

	var diff_shard_mult: float = float(GameData.DIFFICULTY_PROFILES[pref_difficulty]["shard_mult"])
	var base_bonus := 38 + sector_num_1based * 20 + (30 if rank == "S" else (18 if rank == "A" else 8))
	var shard_bonus := int(round(float(base_bonus) * diff_shard_mult))
	add_shards(shard_bonus)
	save_profile()

	return {
		"rank": rank,
		"is_new_best": is_new_best,
		"newly_unlocked_sector": newly_unlocked_sector,
		"newly_unlocked_ship": newly_unlocked_ship,
		"champion_now": champion_now,
		"shard_bonus": shard_bonus,
	}


func update_mode_record(mode: int, score_val: int) -> bool:
	var improved := false
	match mode:
		GameData.GameMode.CAMPAIGN:
			if score_val > best_campaign_score:
				best_campaign_score = score_val
				improved = true
		GameData.GameMode.ENDLESS:
			if score_val > best_endless_score:
				best_endless_score = score_val
				improved = true
		GameData.GameMode.BOSS_RUSH:
			if score_val > best_boss_rush_score:
				best_boss_rush_score = score_val
				improved = true
	if improved:
		save_profile()
	return improved


func get_mode_best_score(mode: int) -> int:
	match mode:
		GameData.GameMode.CAMPAIGN:
			return best_campaign_score
		GameData.GameMode.ENDLESS:
			return best_endless_score
		GameData.GameMode.BOSS_RUSH:
			return best_boss_rush_score
		GameData.GameMode.DAILY:
			return daily_best if daily_day == Catalog.utc_day() else 0
	return 0


# --- Per-Mode Atomic Suspended Sortie Auto-Save ---

static func get_autosave_path(mode: int) -> String:
	return "%s%d.json" % [AUTOSAVE_PREFIX, clampi(mode, 0, GameData.MODE_COUNT - 1)]


func save_active_session(mode: int, session_dict: Dictionary) -> bool:
	if session_dict.is_empty():
		return false
	var m := clampi(mode, 0, GameData.MODE_COUNT - 1)
	var payload := {
		"saved_unix": int(Time.get_unix_time_from_system()),
		"mode": m,
		"state": session_dict,
	}
	var json_text := JSON.stringify(payload)
	var dst_path := get_autosave_path(m)
	var tmp_path := dst_path + ".tmp"

	var f := FileAccess.open(tmp_path, FileAccess.WRITE)
	if f == null:
		return false
	f.store_string(json_text)
	f.flush()
	f = null

	var abs_tmp := ProjectSettings.globalize_path(tmp_path)
	var abs_dst := ProjectSettings.globalize_path(dst_path)
	if DirAccess.rename_absolute(abs_tmp, abs_dst) != OK:
		var f2 := FileAccess.open(dst_path, FileAccess.WRITE)
		if f2 == null:
			return false
		f2.store_string(json_text)
		f2.flush()

	_autosave_summaries[m] = _extract_summary(payload)
	return true


func load_active_session(mode: int) -> Dictionary:
	var path := get_autosave_path(mode)
	if not FileAccess.file_exists(path):
		return {}
	var txt := FileAccess.get_file_as_string(path)
	if txt.is_empty():
		return {}
	var parsed = JSON.parse_string(txt)
	if typeof(parsed) != TYPE_DICTIONARY:
		return {}
	var dict: Dictionary = parsed
	if not dict.has("state") or typeof(dict["state"]) != TYPE_DICTIONARY:
		return {}
	if mode == GameData.GameMode.DAILY and int(dict["state"].get("day", -1)) != Catalog.utc_day():
		return {}
	return dict["state"]


func clear_active_session(mode: int) -> void:
	var m := clampi(mode, 0, GameData.MODE_COUNT - 1)
	_autosave_summaries.erase(m)
	var path := get_autosave_path(m)
	if FileAccess.file_exists(path):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(path))
	var tmp_path := path + ".tmp"
	if FileAccess.file_exists(tmp_path):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(tmp_path))


func has_autosave(mode: int) -> bool:
	if mode == GameData.GameMode.DAILY:
		return int(get_autosave_summary(mode).get("day", -1)) == Catalog.utc_day()
	return _autosave_summaries.has(clampi(mode, 0, GameData.MODE_COUNT - 1))


func get_autosave_summary(mode: int) -> Dictionary:
	return _autosave_summaries.get(clampi(mode, 0, GameData.MODE_COUNT - 1), {})


func refresh_autosave_summaries() -> void:
	_autosave_summaries.clear()
	for m in range(GameData.MODE_COUNT):
		var path := get_autosave_path(m)
		if not FileAccess.file_exists(path):
			continue
		var txt := FileAccess.get_file_as_string(path)
		var parsed = JSON.parse_string(txt)
		if typeof(parsed) == TYPE_DICTIONARY and (parsed as Dictionary).has("state"):
			_autosave_summaries[m] = _extract_summary(parsed)


func _extract_summary(payload: Dictionary) -> Dictionary:
	var s: Dictionary = payload.get("state", {})
	return {
		"day": int(s.get("day", -1)),
		"sector_index": clampi(int(s.get("sector_index", 0)), 0, GameData.SECTOR_COUNT - 1),
		# The checkpoint stores completed waves. Display the wave the pilot resumes.
		"wave_index": int(s.get("wave_index", 0)) + 1,
		"score": int(s.get("score", 0)),
		"ship_type": int(s.get("ship_type", 0)),
		"weapon_type": int(s.get("weapon_type", 0)),
		"weapon_power": int(s.get("weapon_power", 1)),
	}

func has_tech(id: int) -> bool:
	return id >= 0 and id < Catalog.PROJECTS.size() and (research & (1 << id)) != 0


func frame_unlocked(id: int) -> bool:
	return id == 0 or has_tech((id - 1) * 3 + 1)


func finish_unlocked(id: int) -> bool:
	match id:
		0: return true
		1: return discoveries != 0
		2: return daily_wins > 0
		3: return mastery != 0
		4: return mastery == (1 << GameData.SECTOR_COUNT) - 1
	return false


func research_action(id: int) -> String:
	if id < 0 or id >= Catalog.PROJECTS.size():
		return "Unknown project"
	if has_tech(id):
		if equipment.has(id):
			equipment.erase(id)
			save_profile()
			return "Module removed"
		if equipment.size() == 2:
			return "Remove a fitted module first"
		equipment.append(id)
		save_profile()
		return "Module fitted"
	var tier := id % 3
	var branch := id / 3
	if tier > 0 and not has_tech(id - 1):
		return "Research the previous tier first"
	if tier == 2 and cores[branch] < 1:
		return "Missing %s core" % Catalog.CORES[branch]
	if aether_shards < Catalog.COSTS[tier]:
		return "More shards needed"
	aether_shards -= Catalog.COSTS[tier]
	if tier == 2:
		cores[branch] -= 1
	research |= 1 << id
	if equipment.size() < 2:
		equipment.append(id)
	save_profile()
	return "Researched and fitted" if equipment.has(id) else "Researched • both slots full"


func record_daily(day: int, points: int, victory: bool) -> int:
	if daily_day != day:
		daily_day = day
		daily_best = 0
		daily_cleared = false
	daily_best = maxi(daily_best, points)
	var reward := 0
	if victory and not daily_cleared:
		daily_cleared = true
		daily_wins += 1
		reward = 120
		add_shards(reward)
	save_profile()
	return reward

