class_name PlayerProfile
extends RefCounted

## Crash-safe persistent save-game & auto-save manager:
## 1. Meta-progression & settings (`user://lumina_profile.cfg`, written atomically via `.tmp` rename):
##    - Unlocked stages (1..10), S/A/B stage medals, Grand Champion flag
##    - Per-mode personal high scores (Tournament, Infinite, 3:00 Blitz, Zen lines)
##    - User settings (last selected mode, auto-realm progression, ghost guide, audio mute)
## 2. Per-Mode Mid-Run Auto-Save Slots (`user://lumina_autosave_mode_<0..3>.json`, written atomically):
##    - Allows suspending and resuming an active run in each of the 4 game modes independently
##      across app closes, sleep/wake cycles, or power loss on the Anbernic RG477V.

enum GameMode {
	TOURNAMENT = 0,
	INFINITE = 1,
	BLITZ = 2,
	ZEN = 3,
}

const MODE_COUNT: int = 4

const PROFILE_PATH: String = "user://lumina_profile.cfg"
const LEGACY_HIGHSCORE_PATH: String = "user://lumina_highscore.cfg"
const AUTOSAVE_PREFIX: String = "user://lumina_autosave_mode_"

const RANK_ORDER: Dictionary = {
	"": 0,
	"C": 1,
	"B": 2,
	"A": 3,
	"S": 4,
}

var unlocked_stages: int = 1
var tournament_champion: bool = false
var stage_ranks: Dictionary = {}

var best_tournament_score: int = 0
var best_infinite_score: int = 0
var best_blitz_score: int = 0
var total_zen_lines: int = 0

# Persisted user preferences
var pref_last_mode: int = GameMode.TOURNAMENT
var pref_auto_advance_worlds: bool = true
var pref_show_ghost: bool = true
var pref_audio_muted: bool = false
var pref_gyro_parallax: bool = true
var pref_haptics: bool = true
var pref_reduced_motion := false
var pref_detail := -1
var _saved_config := ""

# Cached summary metadata for each mode's suspended auto-save slot (mode_int -> Dictionary)
var _autosave_summaries: Dictionary = {}


func load_profile() -> void:
	var cfg := ConfigFile.new()
	if cfg.load(PROFILE_PATH) == OK:
		unlocked_stages = clampi(int(cfg.get_value("progression", "unlocked_stages", 1)), 1, TranceBackground.WORLD_COUNT)
		tournament_champion = bool(cfg.get_value("progression", "tournament_champion", false))
		stage_ranks.clear()
		for s in range(1, TranceBackground.WORLD_COUNT + 1):
			var rk := str(cfg.get_value("ranks", "stage_%d" % s, ""))
			if RANK_ORDER.has(rk) and not rk.is_empty():
				stage_ranks[s] = rk

		best_tournament_score = int(cfg.get_value("scores", "tournament", 0))
		best_infinite_score = int(cfg.get_value("scores", "infinite", 0))
		best_blitz_score = int(cfg.get_value("scores", "blitz", 0))
		total_zen_lines = int(cfg.get_value("scores", "zen_lines", 0))

		pref_last_mode = clampi(int(cfg.get_value("settings", "last_mode", GameMode.TOURNAMENT)), 0, MODE_COUNT - 1)
		pref_auto_advance_worlds = bool(cfg.get_value("settings", "auto_advance_worlds", true))
		pref_show_ghost = bool(cfg.get_value("settings", "show_ghost", true))
		pref_audio_muted = bool(cfg.get_value("settings", "audio_muted", false))
		pref_gyro_parallax = bool(cfg.get_value("settings", "gyro_parallax", true))
		pref_haptics = bool(cfg.get_value("settings", "haptics", true))
		pref_reduced_motion = bool(cfg.get_value("settings", "reduced_motion", false))
		pref_detail = clampi(int(cfg.get_value("settings", "detail", -1)), -1, FrameBudget.DETAIL.size() - 1)
	else:
		var legacy := ConfigFile.new()
		if legacy.load(LEGACY_HIGHSCORE_PATH) == OK:
			best_infinite_score = int(legacy.get_value("records", "high_score", 0))
			save_profile()

	refresh_autosave_summaries()


func save_profile() -> void:
	var cfg := ConfigFile.new()
	cfg.set_value("progression", "unlocked_stages", unlocked_stages)
	cfg.set_value("progression", "tournament_champion", tournament_champion)
	for s in range(1, TranceBackground.WORLD_COUNT + 1):
		var rk: String = str(stage_ranks.get(s, ""))
		if not rk.is_empty():
			cfg.set_value("ranks", "stage_%d" % s, rk)

	cfg.set_value("scores", "tournament", best_tournament_score)
	cfg.set_value("scores", "infinite", best_infinite_score)
	cfg.set_value("scores", "blitz", best_blitz_score)
	cfg.set_value("scores", "zen_lines", total_zen_lines)

	cfg.set_value("settings", "last_mode", pref_last_mode)
	cfg.set_value("settings", "auto_advance_worlds", pref_auto_advance_worlds)
	cfg.set_value("settings", "show_ghost", pref_show_ghost)
	cfg.set_value("settings", "audio_muted", pref_audio_muted)
	cfg.set_value("settings", "gyro_parallax", pref_gyro_parallax)
	cfg.set_value("settings", "haptics", pref_haptics)
	cfg.set_value("settings", "reduced_motion", pref_reduced_motion)
	cfg.set_value("settings", "detail", pref_detail)

	# A stage record, new high score and checkpoint may share one frame.
	var contents := cfg.encode_to_text()
	if contents == _saved_config:
		return

	# Atomic write via temporary file rename to prevent corruption on sudden handheld power-off
	var tmp_path := PROFILE_PATH + ".tmp"
	if cfg.save(tmp_path) == OK:
		var abs_tmp := ProjectSettings.globalize_path(tmp_path)
		var abs_dst := ProjectSettings.globalize_path(PROFILE_PATH)
		if DirAccess.rename_absolute(abs_tmp, abs_dst) == OK:
			_saved_config = contents
	else:
		cfg.save(PROFILE_PATH)


# --- Per-Mode Suspended Session Auto-Save API ---

static func get_autosave_path(mode: int) -> String:
	return "%s%d.json" % [AUTOSAVE_PREFIX, clampi(mode, 0, MODE_COUNT - 1)]


func save_active_session(board: LuminaBoard, active_world_idx: int) -> bool:
	if board == null or board.is_game_over:
		return false
	var mode := clampi(board.game_mode, 0, MODE_COUNT - 1)
	var payload := {
		"saved_unix": int(Time.get_unix_time_from_system()),
		"world_index": posmod(active_world_idx, TranceBackground.WORLD_COUNT),
		"board": board.serialize_state(),
	}
	var json_text := JSON.stringify(payload)
	var dst_path := get_autosave_path(mode)
	var tmp_path := dst_path + ".tmp"

	var f := FileAccess.open(tmp_path, FileAccess.WRITE)
	if f == null:
		return false
	f.store_string(json_text)
	f.flush()
	f = null

	var abs_tmp := ProjectSettings.globalize_path(tmp_path)
	var abs_dst := ProjectSettings.globalize_path(dst_path)
	var err := DirAccess.rename_absolute(abs_tmp, abs_dst)
	if err != OK:
		# Fallback direct write if filesystem doesn't support rename overwrite
		var f2 := FileAccess.open(dst_path, FileAccess.WRITE)
		if f2 == null:
			return false
		f2.store_string(json_text)
		f2.flush()

	_autosave_summaries[mode] = _extract_summary(payload)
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
	if not dict.has("board") or typeof(dict["board"]) != TYPE_DICTIONARY:
		return {}
	return dict


func clear_active_session(mode: int) -> void:
	var m := clampi(mode, 0, MODE_COUNT - 1)
	_autosave_summaries.erase(m)
	var path := get_autosave_path(m)
	if FileAccess.file_exists(path):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(path))
	var tmp_path := path + ".tmp"
	if FileAccess.file_exists(tmp_path):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(tmp_path))


func clear_all_autosaves() -> void:
	for m in range(MODE_COUNT):
		clear_active_session(m)


func has_autosave(mode: int) -> bool:
	return _autosave_summaries.has(clampi(mode, 0, MODE_COUNT - 1))


func get_autosave_summary(mode: int) -> Dictionary:
	return _autosave_summaries.get(clampi(mode, 0, MODE_COUNT - 1), {})


func refresh_autosave_summaries() -> void:
	_autosave_summaries.clear()
	for m in range(MODE_COUNT):
		var data := load_active_session(m)
		if not data.is_empty():
			_autosave_summaries[m] = _extract_summary(data)


func _extract_summary(payload: Dictionary) -> Dictionary:
	var b: Dictionary = payload.get("board", {})
	return {
		"world_index": posmod(int(payload.get("world_index", 0)), TranceBackground.WORLD_COUNT),
		"level": int(b.get("level", 1)),
		"score": int(b.get("score", 0)),
		"lines": int(b.get("lines", 0)),
		"blitz_time_left": float(b.get("blitz_time_left", 180.0)),
	}


# --- Progression & High Score Helpers ---

func is_stage_unlocked(stage_num: int) -> bool:
	return stage_num >= 1 and stage_num <= unlocked_stages


func get_stage_rank(stage_num: int) -> String:
	return str(stage_ranks.get(stage_num, ""))


func record_tournament_stage_clear(stage_num: int, stage_seconds: float, stage_lines_cleared: int) -> Dictionary:
	var lpm := (float(maxi(stage_lines_cleared, 1)) / maxf(stage_seconds, 1.0)) * 60.0
	var rank := "B"
	if lpm >= 26.0:
		rank = "S"
	elif lpm >= 16.0:
		rank = "A"

	var prev_rank := get_stage_rank(stage_num)
	var is_new_best := int(RANK_ORDER.get(rank, 0)) > int(RANK_ORDER.get(prev_rank, 0))
	if is_new_best:
		stage_ranks[stage_num] = rank

	var newly_unlocked := -1
	if stage_num >= unlocked_stages and unlocked_stages < TranceBackground.WORLD_COUNT:
		unlocked_stages = mini(stage_num + 1, TranceBackground.WORLD_COUNT)
		newly_unlocked = unlocked_stages

	var champion_now := false
	if stage_num >= TranceBackground.WORLD_COUNT:
		champion_now = not tournament_champion
		tournament_champion = true
		unlocked_stages = TranceBackground.WORLD_COUNT

	# The same lock commits the stage, score and next piece together on spawn.
	return {
		"newly_unlocked": newly_unlocked,
		"rank": rank,
		"is_new_best_rank": is_new_best,
		"champion_now": champion_now,
	}


func update_mode_record(mode: int, score_val: int, lines_delta: int = 0, commit := true) -> bool:
	var improved := false
	match mode:
		GameMode.TOURNAMENT:
			if score_val > best_tournament_score:
				best_tournament_score = score_val
				improved = true
		GameMode.INFINITE:
			if score_val > best_infinite_score:
				best_infinite_score = score_val
				improved = true
		GameMode.BLITZ:
			if score_val > best_blitz_score:
				best_blitz_score = score_val
				improved = true
		GameMode.ZEN:
			if lines_delta > 0:
				total_zen_lines += lines_delta
				improved = true
	if improved and commit:
		save_profile()
	return improved


func get_mode_best_value(mode: int) -> int:
	match mode:
		GameMode.TOURNAMENT:
			return best_tournament_score
		GameMode.INFINITE:
			return best_infinite_score
		GameMode.BLITZ:
			return best_blitz_score
		GameMode.ZEN:
			return total_zen_lines
	return 0
