class_name SolsticeGame
extends Node2D

## Main Orchestrator, Fixed-120Hz Physics Accumulator, 12-Circuit Career World Tour,
## 3D Tuning Shop & Garage, 3-Cup Championship, RG477V Lifecycle & Atomic Save Controller.

const AUTOSAVE_INTERVAL_SEC: float = 10.0
const CUP_POINTS_TABLE: Array[int] = [10, 6, 4, 3, 2, 1]

var save_path: String = "user://solstice_gp.save"
var headless_test: bool = false

var track: TrackData
var art: PixelArt3D
var sim: RaceSim
var world_view: WorldView3D
var hud: RaceHud
var audio: RaceAudio
var budget: FrameBudget

var current_track_id: int = 0
var current_career_event_id: int = 0
var cup_active: bool = false
var cup_id: int = 0
var cup_round: int = 0
var career_series_active: bool = false
var career_series_tracks: Array[int] = []
var career_series_round: int = 0
var series_rival_liveries: Array[int] = []
var cup_points: Dictionary = {} # Entrant-keyed ("P", "R1".."R5") -> int championship points
var _cup_round_scored: bool = false
var _race_payout_awarded: bool = false
var last_payout: Dictionary = {}

var career: Dictionary = CareerData.make_default_state()
var _track_select_return_to_pause: bool = false
var _paused_race_backup: Dictionary = {}
var _pending_abort_race_confirm: bool = false
var _pending_buy_car_id: int = -1
var _pending_buy_garage_key: String = ""
var _garage_return_target: String = "select"
var _dealership_return_target: String = "select"
var _pending_autofit_event_id: int = -1

var records: Dictionary = {
	"best_lap": 0.0,
	"best_race": 0.0,
	"best_drift": 0,
	"ghost": [],
	"tracks": {},
	"cup_trophies": {},
	"career": {},
}
var prefs: Dictionary = {
	"mode": RaceSim.Mode.CAREER,
	"track_id": 0,
	"career_event_id": 0,
	"cup_id": 0,
	"livery_id": 0,
	"camera": 0,
	"quality_auto": false,
	"quality_tier": FrameBudget.Tier.HD_960P,
	"quality_user_set": false,
	"gyro": false,
	"sound": true,
	"haptics": true,
	"nintendo_glyphs": false,
	"ai_difficulty": 1,
}

var _phys_accum: float = 0.0
var _autosave_timer: float = 0.0
var _elapsed_time: float = 0.0


class _HudLayer extends Node2D:
	var game: SolsticeGame
	func _ready() -> void:
		texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR
	func _draw() -> void:
		if game != null and game.hud != null:
			game.hud.render_all(self, game, game.sim, game.world_view, game.budget, game.records, game.prefs)


var _hud_canvas: _HudLayer


func _ready() -> void:
	get_tree().set_auto_accept_quit(false)
	InputSetup.configure()
	prefs["nintendo_glyphs"] = OS.has_feature("android") or OS.has_feature("mobile")
	PixelFont.ensure_built()

	if headless_test:
		prefs["mode"] = RaceSim.Mode.ARCADE_GP

	budget = FrameBudget.new()
	track = TrackData.new(0)
	current_track_id = 0
	art = PixelArt3D.new()
	art.build_shared_assets()

	sim = RaceSim.new(track)

	world_view = WorldView3D.new()
	add_child(world_view)
	world_view.setup(track, art, _get_window_vec())
	world_view.apply_viewport_and_quality(_get_window_vec(), world_view.quality_tier, _get_physical_window_vec())

	hud = RaceHud.new()
	add_child(hud)

	_hud_canvas = _HudLayer.new()
	_hud_canvas.game = self
	_hud_canvas.z_index = 10
	add_child(_hud_canvas)

	audio = RaceAudio.new()
	audio.headless_silent = headless_test
	add_child(audio)
	audio.set_music_theme(int(track.definition.get("music", 0)))

	var resumed_suspended := _load_profile_and_resume()
	var cli_info := _apply_cli_overrides()
	var had_cli_quality := bool(cli_info["has_quality"])
	var had_cli_event := bool(cli_info["has_event"])
	var force_select := bool(cli_info["force_select"])
	var force_garage := bool(cli_info["force_garage"])
	var force_dealership := bool(cli_info["force_dealership"])

	if not had_cli_quality and FrameBudget.is_software_rasterizer() and not bool(prefs.get("quality_user_set", false)):
		budget.auto_enabled = false
		budget.tier = FrameBudget.Tier.SW_PLAYTEST
		world_view.apply_viewport_and_quality(_get_window_vec(), budget.tier, _get_physical_window_vec())

	if force_dealership:
		open_dealership("select")
	elif force_garage:
		open_garage("select")
	elif force_select or (not headless_test and not had_cli_event and not resumed_suspended):
		open_track_select(false)

	_apply_fps_policy()


func _get_window_vec() -> Vector2:
	var vp := get_viewport_rect().size
	if vp.x >= 320.0 and vp.y >= 240.0:
		return vp
	return Vector2(1280.0, 960.0)


func _get_physical_window_vec() -> Vector2:
	var win := get_window()
	if win != null and win.size.x >= 320 and win.size.y >= 240:
		return Vector2(float(win.size.x), float(win.size.y))
	return _get_window_vec()


func get_track_record(t_id: int) -> Dictionary:
	if not (records.get("tracks") is Dictionary):
		records["tracks"] = {}
	var tracks_dict: Dictionary = records["tracks"]
	var key := str(posmod(t_id, TrackCatalog.TRACK_COUNT))
	if not (tracks_dict.get(key) is Dictionary):
		tracks_dict[key] = {
			"best_lap": 0.0,
			"best_race": 0.0,
			"best_drift": 0,
			"best_place": 0,
			"ghost": [],
		}
	return tracks_dict[key]


func _mirror_active_track_records() -> void:
	var tr := get_track_record(current_track_id)
	records["best_lap"] = float(tr.get("best_lap", 0.0))
	records["best_race"] = float(tr.get("best_race", 0.0))
	records["best_drift"] = int(tr.get("best_drift", 0))
	records["ghost"] = tr.get("ghost", [])


func switch_track(new_track_id: int) -> void:
	var tid := posmod(new_track_id, TrackCatalog.TRACK_COUNT)
	current_track_id = tid
	prefs["track_id"] = tid
	prefs["cup_id"] = tid / 4
	if track == null or track.track_id != tid:
		track = TrackData.new(tid)
		sim.set_track(track)
		world_view.load_track(track)
		if audio != null:
			audio.set_music_theme(int(track.definition.get("music", 0)))
		if hud != null:
			hud.invalidate_minimap()
	_mirror_active_track_records()


func _parse_track_arg(val: String) -> int:
	if val.is_valid_int():
		return posmod(int(val), TrackCatalog.TRACK_COUNT)
	var low := val.to_lower()
	var all := TrackCatalog.get_all_tracks()
	for d in all:
		if str(d["slug"]).to_lower() == low or str(d["biome"]).to_lower() == low:
			return int(d["id"])
	return 0


func _parse_event_arg(val: String) -> int:
	if val.is_valid_int():
		return clampi(int(val), 0, CareerData.TOTAL_EVENTS - 1)
	var low := val.to_lower()
	for ev in CareerData.CAREER_EVENTS:
		if str(ev["slug"]).to_lower() == low or str(ev["short_code"]).to_lower() == low:
			return int(ev["id"])
	return 0


func _apply_cli_overrides() -> Dictionary:
	var has_q := false
	var has_event := false
	var force_select := false
	var force_garage := false
	var force_dealership := false
	var cli_track := -1
	var cli_mode := -1
	var cli_career_ev := -1
	var cli_car := -1

	var env_tier := OS.get_environment("SOLSTICE_QUALITY")
	if not env_tier.is_empty():
		apply_quality_override(env_tier)
		has_q = true

	var env_track := OS.get_environment("SOLSTICE_TRACK")
	if not env_track.is_empty():
		cli_track = _parse_track_arg(env_track)
		has_event = true

	for arg in OS.get_cmdline_user_args():
		if arg.begins_with("--quality="):
			apply_quality_override(arg.trim_prefix("--quality="))
			has_q = true
		elif arg.begins_with("--track="):
			cli_track = _parse_track_arg(arg.trim_prefix("--track="))
			has_event = true
		elif arg.begins_with("--event="):
			cli_career_ev = _parse_event_arg(arg.trim_prefix("--event="))
			cli_mode = RaceSim.Mode.CAREER
			has_event = true
		elif arg.begins_with("--mode="):
			cli_mode = clampi(int(arg.trim_prefix("--mode=")), 0, RaceSim.Mode.CAREER)
			has_event = true
		elif arg.begins_with("--livery=") or arg.begins_with("--car="):
			var raw_c := arg.trim_prefix("--livery=") if arg.begins_with("--livery=") else arg.trim_prefix("--car=")
			var cid := CarCatalog.parse_car_arg(raw_c)
			cli_car = cid
			prefs["livery_id"] = cid
			if CareerData.is_car_owned(career, cid):
				CareerData.select_active_car(career, cid)
			has_event = true
		elif arg == "--select":
			force_select = true
		elif arg == "--garage":
			force_garage = true
		elif arg == "--dealership":
			force_dealership = true

	if has_event:
		if cli_career_ev >= 0:
			start_career_event(cli_career_ev)
		else:
			var target_m := cli_mode if cli_mode >= 0 else int(prefs.get("mode", 0))
			if cli_mode < 0 and cli_car >= 0 and target_m == RaceSim.Mode.CAREER and not CareerData.is_car_owned(career, cli_car):
				target_m = RaceSim.Mode.ARCADE_GP
			var target_t := cli_track if cli_track >= 0 else current_track_id
			start_new_event(target_m, target_t)

	return {
		"has_quality": has_q,
		"has_event": has_event,
		"force_select": force_select,
		"force_garage": force_garage,
		"force_dealership": force_dealership,
	}


func apply_quality_override(name_or_idx: String) -> void:
	var low := name_or_idx.to_lower()
	world_view.debug_disable_msaa = false
	if low == "auto":
		budget.auto_enabled = true
		prefs["quality_auto"] = true
		if budget.tier == FrameBudget.Tier.SW_PLAYTEST:
			budget.tier = FrameBudget.Tier.HD_960P
	elif low == "debug":
		budget.auto_enabled = false
		prefs["quality_auto"] = false
		if FrameBudget.is_software_rasterizer():
			budget.tier = FrameBudget.Tier.SW_PLAYTEST
		else:
			budget.tier = FrameBudget.Tier.SAVER_480P
			world_view.debug_disable_msaa = true
		prefs["quality_tier"] = budget.tier
	else:
		budget.auto_enabled = false
		prefs["quality_auto"] = false
		if low == "ultra" or low == "hd" or low == "960p" or low == "1080p" or low == "high" or low == "0":
			budget.tier = FrameBudget.Tier.HD_960P
		elif low == "arcade" or low == "82" or low == "retro" or low == "480p" or low == "1":
			budget.tier = FrameBudget.Tier.RETRO_480P
		elif low == "saver" or low == "low" or low == "68" or low == "2":
			budget.tier = FrameBudget.Tier.SAVER_480P
		elif low == "sw" or low == "pc" or low == "fast" or low == "software" or low == "3":
			budget.tier = FrameBudget.Tier.SW_PLAYTEST
		prefs["quality_tier"] = budget.tier
	world_view.apply_viewport_and_quality(_get_window_vec(), budget.tier, _get_physical_window_vec())


# ==============================================================================
# 3D Tuning Shop & Garage Showroom Controls + Upgrade Purchasing
# ==============================================================================

func get_active_car_id() -> int:
	return clampi(int(career.get("active_car_id", CarCatalog.STARTER_CAR_ID)), 0, CarCatalog.CAR_COUNT - 1)


func get_build_for_car(car_id: int) -> Dictionary:
	if CareerData.is_car_owned(career, car_id):
		return CareerData.get_car_build(career, car_id)
	return CareerData.make_empty_car_build()


func get_equipped_upgrades() -> Dictionary:
	var owned: Dictionary = career.get("owned_levels", {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0})
	var eq: Dictionary = career.get("equipped_levels", {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0})
	var out := {}
	for k in CareerData.UPGRADE_KEYS:
		var ov := clampi(int(owned.get(k, 0)), 0, CareerData.MAX_LEVEL)
		out[k] = clampi(int(eq.get(k, 0)), 0, ov)
	return out


func cycle_owned_garage_car(dir: int) -> int:
	var owned := CareerData.get_owned_car_ids(career)
	var cur := get_active_car_id()
	var idx := owned.find(cur)
	if idx < 0:
		idx = 0
	var nxt_cid := owned[posmod(idx + dir, owned.size())]
	CareerData.select_active_car(career, nxt_cid)
	prefs["livery_id"] = nxt_cid
	hud.selected_livery = nxt_cid
	records["career"] = career
	return nxt_cid


# ==============================================================================
# 3D Car Dealership Showroom (Browse All 8 Unique Cars, Compare Specs & Buy!)
# ==============================================================================

func open_dealership(return_target: String = "select") -> void:
	_dealership_return_target = return_target
	_pending_buy_car_id = -1
	CareerData.sync_active_build_to_garage(career)
	hud.paused = false
	hud.track_select_open = false
	hud.garage_open = false
	hud.dealership_open = true
	hud.dealership_index = clampi(get_active_car_id(), 0, CarCatalog.CAR_COUNT - 1)
	hud.dealership_notice = ""
	world_view.preview_orbit = false
	world_view.set_dealership_mode(true)
	_sync_dealership_preview_car()
	world_view.sync_scene(sim, 0.016, _elapsed_time)
	_apply_fps_policy()
	_hud_canvas.queue_redraw()


func _can_apply_live_garage_to_active_race(candidate_car_id: int, from_pause: bool) -> bool:
	if not from_pause or sim == null or sim.race_finished:
		return true
	if is_any_series_active() and candidate_car_id != sim.player_livery_id:
		return false
	if sim.mode == RaceSim.Mode.CAREER and sim.career_event_id >= 0:
		var chk := CareerData.check_event_regulation(sim.career_event_id, career, candidate_car_id, bool(prefs.get("nintendo_glyphs", false)))
		return bool(chk["ok"])
	return true


func close_dealership() -> void:
	hud.dealership_open = false
	world_view.set_dealership_mode(false)
	var act_cid := get_active_car_id()
	prefs["livery_id"] = act_cid
	hud.selected_livery = act_cid
	var from_pause := (_dealership_return_target == "pause")

	if sim != null and sim.player != null:
		if _can_apply_live_garage_to_active_race(act_cid, from_pause):
			sim.player_livery_id = act_cid
			sim.player.apply_car_model(act_cid)
			sim.player_upgrades = get_equipped_upgrades()
			sim.player_paint_id = int(career.get("paint_id", 0))
			sim.player_underglow_id = int(career.get("underglow_id", 0))
			sim.player.apply_upgrade_levels(sim.player_upgrades, sim.player_paint_id, sim.player_underglow_id)
			world_view.rebuild_car_rigs(sim.cars)
		elif from_pause:
			hud.pause_notice = "SAVED TO GARAGE — ACTIVE EVENT LOCKED TO REGULATION SPEC!"

	commit_save(not sim.race_finished and _dealership_return_target == "pause")

	if _dealership_return_target == "pause":
		world_view.sync_scene(sim, 0.016, _elapsed_time)
		set_paused(true)
	elif _dealership_return_target == "results" and sim != null and sim.race_finished:
		world_view.sync_scene(sim, 0.016, _elapsed_time)
		_apply_fps_policy()
		_hud_canvas.queue_redraw()
	else:
		open_track_select(false)


func _sync_dealership_preview_car() -> void:
	var cid := clampi(hud.dealership_index, 0, CarCatalog.CAR_COUNT - 1)
	var b := get_build_for_car(cid)
	world_view.update_dealership_preview(
		cid,
		b["equipped_levels"] as Dictionary,
		int(b["paint_id"]),
		int(b["underglow_id"])
	)


func purchase_or_select_dealership_car(require_confirm: bool = false) -> bool:
	var cid := clampi(hud.dealership_index, 0, CarCatalog.CAR_COUNT - 1)
	var cspec := CarCatalog.get_car(cid)
	if CareerData.is_car_owned(career, cid):
		_pending_buy_car_id = -1
		if get_active_car_id() != cid:
			CareerData.select_active_car(career, cid)
			prefs["livery_id"] = cid
			hud.selected_livery = cid
			records["career"] = career
			hud.dealership_notice = "NOW DRIVING #%s %s!" % [str(cspec["num"]), str(cspec["name"])]
			world_view.trigger_dealership_rev_burst()
			audio.trigger_event({"type": "autofit", "pitch": float(cspec.get("audio_pitch", 1.0))})
			_sync_dealership_preview_car()
			commit_save(false)
			return true
		open_garage(_dealership_return_target)
		return true

	var price := int(cspec["price"])
	var wallet := int(career.get("credits", 0))
	if wallet < price:
		_pending_buy_car_id = -1
		hud.dealership_notice = "NEED %s MORE — WIN CAREER EVENTS!" % CareerData.format_credits(price - wallet)
		return false

	if require_confirm and price > 0 and _pending_buy_car_id != cid:
		_pending_buy_car_id = cid
		var g_ok := InputSetup.glyph("confirm", bool(prefs.get("nintendo_glyphs", false)))
		hud.dealership_notice = "BUY #%s %s FOR %s? PRESS %s AGAIN TO CONFIRM!" % [
			str(cspec["num"]), str(cspec["short_name"]), CareerData.format_credits(price), g_ok
		]
		audio.trigger_event({"type": "menu_tick"})
		return false

	_pending_buy_car_id = -1
	career["credits"] = wallet - price
	CareerData.unlock_and_select_car(career, cid)
	prefs["livery_id"] = cid
	hud.selected_livery = cid
	records["career"] = career
	hud.dealership_notice = "PURCHASED #%s %s — DELIVERED TO GARAGE!" % [str(cspec["num"]), str(cspec["name"])]
	world_view.trigger_dealership_rev_burst()
	audio.trigger_event({"type": "purchase_car", "pitch": float(cspec.get("audio_pitch", 1.0))})
	_pulse_haptics(45, 0.85)
	_sync_dealership_preview_car()
	commit_save(false)
	return true


func open_garage(return_target: String = "select") -> void:
	_garage_return_target = return_target
	_pending_buy_garage_key = ""
	var act_cid := get_active_car_id()
	CareerData.select_active_car(career, act_cid)
	prefs["livery_id"] = act_cid
	hud.selected_livery = act_cid
	hud.paused = false
	hud.track_select_open = false
	hud.dealership_open = false
	hud.garage_open = true
	hud.garage_row = 0
	hud.garage_notice = ""
	hud.preview_paint_id = int(career.get("paint_id", 0))
	hud.preview_underglow_id = int(career.get("underglow_id", 0))
	world_view.preview_orbit = false
	world_view.set_garage_mode(true)
	_sync_garage_preview_car()
	world_view.sync_scene(sim, 0.016, _elapsed_time)
	_apply_fps_policy()
	_hud_canvas.queue_redraw()


func close_garage() -> void:
	hud.garage_open = false
	hud.preview_paint_id = int(career.get("paint_id", 0))
	hud.preview_underglow_id = int(career.get("underglow_id", 0))
	world_view.set_garage_mode(false)

	CareerData.sync_active_build_to_garage(career)
	var from_pause := (_garage_return_target == "pause")
	# Apply any newly equipped parts/paint/underglow directly to the active player car ONLY if legal for active race!
	if sim != null and sim.player != null:
		var new_liv := posmod(int(prefs.get("livery_id", get_active_car_id())), CarCatalog.CAR_COUNT)
		if _can_apply_live_garage_to_active_race(new_liv, from_pause):
			sim.player_livery_id = new_liv
			sim.player.apply_car_model(new_liv)
			sim.player_upgrades = get_equipped_upgrades()
			sim.player_paint_id = int(career.get("paint_id", 0))
			sim.player_underglow_id = int(career.get("underglow_id", 0))
			sim.player.apply_upgrade_levels(sim.player_upgrades, sim.player_paint_id, sim.player_underglow_id)
			world_view.rebuild_car_rigs(sim.cars)
		elif from_pause:
			hud.pause_notice = "SAVED TO GARAGE — ACTIVE EVENT LOCKED TO REGULATION SPEC!"

	commit_save(not sim.race_finished and _garage_return_target == "pause")

	if _garage_return_target == "pause":
		world_view.sync_scene(sim, 0.016, _elapsed_time)
		set_paused(true)
	elif _garage_return_target == "results" and sim != null and sim.race_finished:
		world_view.sync_scene(sim, 0.016, _elapsed_time)
		_apply_fps_policy()
		_hud_canvas.queue_redraw()
	else:
		open_track_select(false)


func get_garage_preview_spec() -> Dictionary:
	var act_cid := get_active_car_id()
	prefs["livery_id"] = act_cid
	var preview_lv := get_equipped_upgrades()
	if hud.garage_row >= 0 and hud.garage_row < 4:
		var k := CareerData.UPGRADE_KEYS[hud.garage_row]
		var own_lv := int((career["owned_levels"] as Dictionary).get(k, 0))
		if own_lv < CareerData.MAX_LEVEL:
			preview_lv[k] = own_lv + 1
	var p_paint := hud.preview_paint_id if hud.garage_row == 4 else int(career.get("paint_id", 0))
	var p_ug := hud.preview_underglow_id if hud.garage_row == 5 else int(career.get("underglow_id", 0))
	return {
		"levels": preview_lv,
		"paint_id": p_paint,
		"underglow_id": p_ug,
		"livery_id": act_cid,
	}


func _sync_garage_preview_car() -> void:
	var spec := get_garage_preview_spec()
	world_view.update_garage_preview(
		int(spec["livery_id"]),
		spec["levels"] as Dictionary,
		int(spec["paint_id"]),
		int(spec["underglow_id"])
	)


func purchase_or_equip_garage_row(require_confirm: bool = false) -> bool:
	var row := hud.garage_row
	if row >= 0 and row < 4:
		var k := CareerData.UPGRADE_KEYS[row]
		var tree: Dictionary = CareerData.UPGRADE_TREES[k]
		var owned: Dictionary = career["owned_levels"]
		var equipped: Dictionary = career["equipped_levels"]
		var cur_own := int(owned.get(k, 0))
		if cur_own >= CareerData.MAX_LEVEL:
			_pending_buy_garage_key = ""
			equipped[k] = CareerData.MAX_LEVEL
			hud.garage_notice = str(tree["short"]) + " AT MAX WORKS STAGE 4!"
			_sync_garage_preview_car()
			return false
		var nxt := cur_own + 1
		var cost := int((tree["costs"] as Array)[nxt])
		var wallet := int(career.get("credits", 0))
		if wallet < cost:
			_pending_buy_garage_key = ""
			hud.garage_notice = "NEED %s MORE — WIN RACES TO EARN CREDITS!" % CareerData.format_credits(cost - wallet)
			return false
		var confirm_key := "%s_%d" % [k, nxt]
		if require_confirm and cost >= 9500 and _pending_buy_garage_key != confirm_key:
			_pending_buy_garage_key = confirm_key
			var g_ok := InputSetup.glyph("confirm", bool(prefs.get("nintendo_glyphs", false)))
			hud.garage_notice = "INSTALL %s (%s)? PRESS %s AGAIN!" % [
				str((tree["tiers"] as Array)[nxt]), CareerData.format_credits(cost), g_ok
			]
			audio.trigger_event({"type": "menu_tick"})
			return false
		_pending_buy_garage_key = ""
		career["credits"] = wallet - cost
		owned[k] = nxt
		equipped[k] = nxt
		CareerData.clear_active_pre_restrictor(career)
		CareerData.sync_active_build_to_garage(career)
		records["career"] = career
		hud.garage_notice = "INSTALLED %s!" % str((tree["tiers"] as Array)[nxt])
		world_view.trigger_garage_rev_burst()
		audio.trigger_event({"type": "purchase_upgrade", "pitch": float(CarCatalog.get_car(get_active_car_id()).get("audio_pitch", 1.0))})
		_pulse_haptics(36, 0.7)
		_sync_garage_preview_car()
		commit_save(false)
		return true

	elif row == 4:
		var pid := clampi(hud.preview_paint_id, 0, CareerData.PAINT_FINISHES.size() - 1)
		var owned_p: Array = career["owned_paints"]
		var pf: Dictionary = CareerData.PAINT_FINISHES[pid]
		if owned_p.has(pid):
			career["paint_id"] = pid
			CareerData.sync_active_build_to_garage(career)
			hud.garage_notice = "EQUIPPED PAINT: " + str(pf["name"])
			_sync_garage_preview_car()
			commit_save(false)
			return true
		var cost_p := int(pf["cost"])
		var wallet_p := int(career.get("credits", 0))
		if wallet_p < cost_p:
			hud.garage_notice = "NEED %s MORE FOR %s!" % [CareerData.format_credits(cost_p - wallet_p), str(pf["name"])]
			return false
		career["credits"] = wallet_p - cost_p
		owned_p.append(pid)
		career["paint_id"] = pid
		CareerData.sync_active_build_to_garage(career)
		records["career"] = career
		hud.garage_notice = "SPRAYED CLEARCOAT: " + str(pf["name"]) + "!"
		world_view.trigger_garage_rev_burst()
		audio.trigger_event({"type": "purchase_upgrade", "pitch": float(CarCatalog.get_car(get_active_car_id()).get("audio_pitch", 1.0))})
		_sync_garage_preview_car()
		commit_save(false)
		return true

	elif row == 5:
		var uid := clampi(hud.preview_underglow_id, 0, CareerData.UNDERGLOW_PRESETS.size() - 1)
		var owned_u: Array = career["owned_underglows"]
		var up: Dictionary = CareerData.UNDERGLOW_PRESETS[uid]
		if owned_u.has(uid):
			career["underglow_id"] = uid
			CareerData.sync_active_build_to_garage(career)
			hud.garage_notice = "EQUIPPED UNDERGLOW: " + str(up["name"])
			_sync_garage_preview_car()
			commit_save(false)
			return true
		var cost_u := int(up["cost"])
		var wallet_u := int(career.get("credits", 0))
		if wallet_u < cost_u:
			hud.garage_notice = "NEED %s MORE FOR %s!" % [CareerData.format_credits(cost_u - wallet_u), str(up["name"])]
			return false
		career["credits"] = wallet_u - cost_u
		owned_u.append(uid)
		career["underglow_id"] = uid
		CareerData.sync_active_build_to_garage(career)
		records["career"] = career
		hud.garage_notice = "INSTALLED UNDERGLOW: " + str(up["name"]) + "!"
		world_view.trigger_garage_rev_burst()
		audio.trigger_event({"type": "purchase_upgrade", "pitch": float(CarCatalog.get_car(get_active_car_id()).get("audio_pitch", 1.0))})
		_sync_garage_preview_car()
		commit_save(false)
		return true

	elif row == 6:
		if CareerData.get_owned_car_ids(career).size() <= 1:
			open_dealership(_garage_return_target)
			return true
		var nxt_cid := cycle_owned_garage_car(1)
		hud.preview_paint_id = int(career.get("paint_id", 0))
		hud.preview_underglow_id = int(career.get("underglow_id", 0))
		var cliv := CarCatalog.get_car(nxt_cid)
		hud.garage_notice = "SWITCHED TO OWNED #%s %s" % [str(cliv["num"]), str(cliv["name"])]
		_sync_garage_preview_car()
		commit_save(false)
		return true

	elif row == 7:
		close_garage()
		return true
	return false


func _adjust_garage_row(dir: int) -> void:
	var row := hud.garage_row
	if row >= 0 and row < 4:
		var k := CareerData.UPGRADE_KEYS[row]
		var own_lv := int((career["owned_levels"] as Dictionary).get(k, 0))
		if own_lv > 0:
			var eq: Dictionary = career["equipped_levels"]
			eq[k] = clampi(int(eq.get(k, own_lv)) + dir, 0, own_lv)
			CareerData.clear_active_pre_restrictor(career)
			CareerData.sync_active_build_to_garage(career)
			hud.garage_notice = "%s SET TO STAGE %d / %d" % [k.to_upper(), int(eq[k]), own_lv]
			_sync_garage_preview_car()
		else:
			world_view.garage_yaw = fposmod(world_view.garage_yaw + float(dir) * 0.42, TAU)
	elif row == 4:
		hud.preview_paint_id = posmod(hud.preview_paint_id + dir, CareerData.PAINT_FINISHES.size())
		if (career["owned_paints"] as Array).has(hud.preview_paint_id):
			career["paint_id"] = hud.preview_paint_id
			CareerData.sync_active_build_to_garage(career)
			hud.garage_notice = "EQUIPPED: " + str(CareerData.PAINT_FINISHES[hud.preview_paint_id]["name"])
		else:
			var g_buy_p := InputSetup.glyph("confirm", bool(prefs.get("nintendo_glyphs", false)))
			hud.garage_notice = "PREVIEW: " + str(CareerData.PAINT_FINISHES[hud.preview_paint_id]["name"]) + " — " + g_buy_p + " TO BUY"
		_sync_garage_preview_car()
	elif row == 5:
		hud.preview_underglow_id = posmod(hud.preview_underglow_id + dir, CareerData.UNDERGLOW_PRESETS.size())
		if (career["owned_underglows"] as Array).has(hud.preview_underglow_id):
			career["underglow_id"] = hud.preview_underglow_id
			CareerData.sync_active_build_to_garage(career)
			hud.garage_notice = "EQUIPPED: " + str(CareerData.UNDERGLOW_PRESETS[hud.preview_underglow_id]["name"])
		else:
			var g_buy_u := InputSetup.glyph("confirm", bool(prefs.get("nintendo_glyphs", false)))
			hud.garage_notice = "PREVIEW: " + str(CareerData.UNDERGLOW_PRESETS[hud.preview_underglow_id]["name"]) + " — " + g_buy_u + " TO BUY"
		_sync_garage_preview_car()
	elif row == 6:
		cycle_owned_garage_car(dir)
		hud.preview_paint_id = int(career.get("paint_id", 0))
		hud.preview_underglow_id = int(career.get("underglow_id", 0))
		_sync_garage_preview_car()


# ==============================================================================
# World Tour, Career Progression & Grand Prix Cup Orchestration
# ==============================================================================

func is_any_series_active() -> bool:
	return cup_active or career_series_active


func get_series_total_rounds() -> int:
	return maxi(1, career_series_tracks.size()) if career_series_active else 4


func get_series_current_round() -> int:
	return career_series_round if career_series_active else cup_round


func get_series_title() -> String:
	if career_series_active:
		return str(CareerData.get_event(current_career_event_id)["name"])
	return TrackCatalog.CUP_NAMES[clampi(cup_id, 0, TrackCatalog.CUP_COUNT - 1)]


func _capture_paused_race_backup() -> void:
	if sim == null:
		_paused_race_backup.clear()
		return
	_paused_race_backup = {
		"sim": sim.snapshot(),
		"track_id": current_track_id,
		"career_event_id": current_career_event_id,
		"cup_active": cup_active,
		"cup_id": cup_id,
		"cup_round": cup_round,
		"career_series_active": career_series_active,
		"career_series_tracks": career_series_tracks.duplicate(),
		"career_series_round": career_series_round,
		"series_rival_liveries": series_rival_liveries.duplicate(),
		"cup_points": cup_points.duplicate(),
		"cup_scored": _cup_round_scored,
		"payout_awarded": _race_payout_awarded,
		"mode": sim.mode,
		"livery_id": sim.player_livery_id,
		"career_snap": career.duplicate(true),
	}


func _restore_paused_race_backup() -> void:
	_track_select_return_to_pause = false
	_pending_abort_race_confirm = false
	_pending_autofit_event_id = -1
	hud.track_select_open = false
	world_view.preview_orbit = false
	if not _paused_race_backup.is_empty():
		career = (_paused_race_backup["career_snap"] as Dictionary).duplicate(true)
		records["career"] = career
		var b_tid := int(_paused_race_backup["track_id"])
		switch_track(b_tid)
		current_career_event_id = int(_paused_race_backup["career_event_id"])
		prefs["career_event_id"] = current_career_event_id
		prefs["mode"] = int(_paused_race_backup["mode"])
		prefs["livery_id"] = int(_paused_race_backup["livery_id"])
		hud.selected_livery = int(_paused_race_backup["livery_id"])
		cup_active = bool(_paused_race_backup["cup_active"])
		cup_id = int(_paused_race_backup["cup_id"])
		cup_round = int(_paused_race_backup["cup_round"])
		career_series_active = bool(_paused_race_backup["career_series_active"])
		career_series_tracks.clear()
		for tv in (_paused_race_backup["career_series_tracks"] as Array):
			career_series_tracks.append(int(tv))
		career_series_round = int(_paused_race_backup["career_series_round"])
		series_rival_liveries.clear()
		for rv in (_paused_race_backup["series_rival_liveries"] as Array):
			series_rival_liveries.append(int(rv))
		cup_points = (_paused_race_backup["cup_points"] as Dictionary).duplicate()
		_cup_round_scored = bool(_paused_race_backup["cup_scored"])
		_race_payout_awarded = bool(_paused_race_backup["payout_awarded"])
		var tr := get_track_record(current_track_id)
		sim.restore(_paused_race_backup["sim"] as Dictionary, float(tr.get("best_lap", 0.0)), tr.get("ghost", []), series_rival_liveries)
		world_view.rebuild_car_rigs(sim.cars)
		_paused_race_backup.clear()
	world_view.sync_scene(sim, 0.016, _elapsed_time)
	set_paused(true)


func open_track_select(from_pause: bool = false) -> void:
	_track_select_return_to_pause = from_pause
	_pending_abort_race_confirm = false
	if from_pause:
		_capture_paused_race_backup()
	else:
		_paused_race_backup.clear()
	_pending_autofit_event_id = -1
	hud.paused = false
	hud.garage_open = false
	hud.dealership_open = false
	hud.track_select_open = true
	hud.select_notice = ""
	hud.selected_mode = int(prefs.get("mode", RaceSim.Mode.CAREER))
	if hud.selected_mode == RaceSim.Mode.CAREER:
		prefs["livery_id"] = get_active_car_id()
	hud.selected_livery = int(prefs.get("livery_id", get_active_car_id()))
	world_view.set_dealership_mode(false)
	if hud.selected_mode == RaceSim.Mode.CAREER:
		current_career_event_id = clampi(int(prefs.get("career_event_id", current_career_event_id)), 0, CareerData.TOTAL_EVENTS - 1)
		hud.selected_league = current_career_event_id / CareerData.EVENTS_PER_LEAGUE
		hud.select_row = current_career_event_id % CareerData.EVENTS_PER_LEAGUE
		hud.selected_cup = current_track_id / 4
		preview_career_event_in_selector(current_career_event_id)
		_apply_fps_policy()
		return
	hud.selected_cup = current_track_id / 4
	hud.select_row = current_track_id % 4
	world_view.set_garage_mode(false)
	world_view.preview_orbit = true
	world_view.sync_scene(sim, 0.016, _elapsed_time)
	_apply_fps_policy()
	_hud_canvas.queue_redraw()


func preview_career_event_in_selector(event_id: int) -> void:
	var eid := clampi(event_id, 0, CareerData.TOTAL_EVENTS - 1)
	current_career_event_id = eid
	prefs["career_event_id"] = eid
	_pending_autofit_event_id = -1
	_pending_abort_race_confirm = false
	hud.select_notice = ""
	if CareerData.restore_unrestricted_build_if_applicable(career, eid):
		hud.select_notice = "AUTO-RESTORED FULL GARAGE POWER (PI %d)!" % int(CareerData.compute_stats(get_equipped_upgrades(), get_active_car_id())["pi"])
	var ev := CareerData.get_event(eid)
	var tid := posmod(int(ev["track_id"]), TrackCatalog.TRACK_COUNT)
	if tid != current_track_id:
		switch_track(tid)
	var tr := get_track_record(current_track_id)
	var b_prev := get_build_for_car(hud.selected_livery)
	sim.setup_race(
		RaceSim.Mode.CAREER,
		float(tr.get("best_lap", 0.0)),
		tr.get("ghost", []),
		hud.selected_livery,
		b_prev["equipped_levels"] as Dictionary,
		int(b_prev["paint_id"]),
		int(b_prev["underglow_id"]),
		eid,
		[],
		int(prefs.get("ai_difficulty", 1))
	)
	world_view.set_dealership_mode(false)
	world_view.set_garage_mode(false)
	world_view.rebuild_car_rigs(sim.cars)
	world_view.preview_orbit = true
	world_view.sync_scene(sim, 0.016, _elapsed_time)
	_hud_canvas.queue_redraw()


func preview_track_in_selector(t_id: int) -> void:
	_pending_autofit_event_id = -1
	_pending_abort_race_confirm = false
	if hud.selected_mode == RaceSim.Mode.CAREER:
		preview_career_event_in_selector(hud.get_highlighted_career_event_id())
		return
	var tid := posmod(t_id, TrackCatalog.TRACK_COUNT)
	hud.select_notice = ""
	CareerData.restore_unrestricted_build_if_applicable(career, -1)
	if tid != current_track_id:
		switch_track(tid)
	var tr := get_track_record(current_track_id)
	var b_fp := get_build_for_car(hud.selected_livery)
	sim.setup_race(
		hud.selected_mode,
		float(tr.get("best_lap", 0.0)),
		tr.get("ghost", []),
		hud.selected_livery,
		b_fp["equipped_levels"] as Dictionary,
		int(b_fp["paint_id"]),
		int(b_fp["underglow_id"]),
		-1,
		[],
		int(prefs.get("ai_difficulty", 1))
	)
	world_view.rebuild_car_rigs(sim.cars)
	world_view.preview_orbit = true
	world_view.sync_scene(sim, 0.016, _elapsed_time)
	_hud_canvas.queue_redraw()


func launch_from_track_select(require_abort_confirm: bool = false) -> bool:
	prefs["livery_id"] = posmod(hud.selected_livery, PixelArt3D.CAR_LIVERIES.size())
	var chosen_mode := clampi(hud.selected_mode, 0, RaceSim.Mode.CAREER)

	if require_abort_confirm and _track_select_return_to_pause and not _paused_race_backup.is_empty():
		var snap_sim: Dictionary = _paused_race_backup.get("sim", {})
		if bool(snap_sim.get("started", false)) and not bool(snap_sim.get("finished", false)) and not _pending_abort_race_confirm:
			_pending_abort_race_confirm = true
			var g_ok := InputSetup.glyph("confirm", bool(prefs.get("nintendo_glyphs", false)))
			var g_back := InputSetup.glyph("cancel", bool(prefs.get("nintendo_glyphs", false)))
			hud.select_notice = "ACTIVE RACE PAUSED — PRESS %s AGAIN TO ABORT (%s RESUMES RACE)!" % [g_ok, g_back]
			audio.trigger_event({"type": "menu_tick"})
			_hud_canvas.queue_redraw()
			return false

	if chosen_mode == RaceSim.Mode.CAREER:
		var chosen_ev_id := hud.get_highlighted_career_event_id()
		var ev := CareerData.get_event(chosen_ev_id)
		if not CareerData.is_event_unlocked(career, chosen_ev_id):
			_pending_autofit_event_id = -1
			hud.select_notice = CareerData.league_unlock_requirement_text(career, int(ev["league"]))
			_hud_canvas.queue_redraw()
			return false

		var nin_l := bool(prefs.get("nintendo_glyphs", false))
		var reg_chk := CareerData.check_event_regulation(chosen_ev_id, career, hud.selected_livery, nin_l)
		if not bool(reg_chk["ok"]):
			if bool(reg_chk["can_autofit"]) and _pending_autofit_event_id == chosen_ev_id:
				var af := CareerData.autofit_for_event(chosen_ev_id, career, hud.selected_livery, nin_l)
				if bool(af["ok"]):
					hud.selected_livery = int(af["livery_id"])
					prefs["livery_id"] = hud.selected_livery
					records["career"] = career
					_pending_autofit_event_id = -1
					audio.trigger_event({"type": "autofit"})
				else:
					hud.select_notice = str(reg_chk["fail_reason"])
					_hud_canvas.queue_redraw()
					return false
			else:
				_pending_autofit_event_id = chosen_ev_id if bool(reg_chk["can_autofit"]) else -1
				hud.select_notice = str(reg_chk["fail_reason"])
				_hud_canvas.queue_redraw()
				return false

		_pending_autofit_event_id = -1
		_pending_abort_race_confirm = false
		_track_select_return_to_pause = false
		_paused_race_backup.clear()
		start_career_event(chosen_ev_id)
		commit_save(false)
		return true

	_pending_abort_race_confirm = false
	_track_select_return_to_pause = false
	_paused_race_backup.clear()
	var chosen_track := hud.get_highlighted_track_id()
	if chosen_mode == RaceSim.Mode.GRAND_PRIX_CUP:
		start_grand_prix_cup(hud.selected_cup)
	else:
		start_new_event(chosen_mode, chosen_track)
	commit_save(false)
	return true


func _launch_current_track_race(m: int, p_career_ev_id: int = -1) -> void:
	_mirror_active_track_records()
	_race_payout_awarded = false
	last_payout.clear()
	var tr := get_track_record(current_track_id)
	var pliv := posmod(int(prefs.get("livery_id", get_active_car_id())), CarCatalog.CAR_COUNT)
	if m == RaceSim.Mode.CAREER:
		pliv = get_active_car_id()
		CareerData.select_active_car(career, pliv)
		CareerData.restore_unrestricted_build_if_applicable(career, p_career_ev_id)
		prefs["livery_id"] = pliv
		hud.selected_livery = pliv
	else:
		CareerData.restore_unrestricted_build_if_applicable(career, -1)
	var car_b := CareerData.get_car_build(career, pliv) if m == RaceSim.Mode.CAREER else get_build_for_car(pliv)
	var ceid := p_career_ev_id if m == RaceSim.Mode.CAREER else -1
	var fixed_rivs: Array[int] = []
	if is_any_series_active():
		fixed_rivs = series_rival_liveries
	sim.setup_race(
		m,
		float(tr.get("best_lap", 0.0)),
		tr.get("ghost", []),
		pliv,
		car_b["equipped_levels"] as Dictionary,
		int(car_b["paint_id"]),
		int(car_b["underglow_id"]),
		ceid,
		fixed_rivs,
		int(prefs.get("ai_difficulty", 1))
	)
	world_view.set_dealership_mode(false)
	world_view.set_garage_mode(false)
	world_view.preview_orbit = false
	world_view.clear_transient_fx()
	world_view.rebuild_car_rigs(sim.cars)
	world_view.sync_scene(sim, 0.016, _elapsed_time)
	budget.reset_stats()
	hud.paused = false
	hud.track_select_open = false
	hud.garage_open = false
	hud.dealership_open = false
	hud.results_index = 0
	_phys_accum = 0.0
	_autosave_timer = 0.0
	_apply_fps_policy()
	_hud_canvas.queue_redraw()


func _find_career_event_for_track(t_id: int) -> int:
	var tid := posmod(t_id, TrackCatalog.TRACK_COUNT)
	# Prefer unlocked Standard Cup / Open events on that circuit first, else any event on that circuit
	for pass_idx in range(2):
		for ev in CareerData.CAREER_EVENTS:
			if int(ev["track_id"]) != tid:
				continue
			if pass_idx == 0 and int(ev["format"]) != CareerData.EventFormat.STANDARD_CUP:
				continue
			return int(ev["id"])
	return 0


func start_career_event(event_id: int) -> void:
	var eid := clampi(event_id, 0, CareerData.TOTAL_EVENTS - 1)
	current_career_event_id = eid
	prefs["career_event_id"] = eid
	prefs["mode"] = RaceSim.Mode.CAREER
	cup_active = false
	_cup_round_scored = false

	var ev := CareerData.get_event(eid)
	if int(ev["format"]) == CareerData.EventFormat.CHAMPIONSHIP and (ev.get("series_tracks") is Array):
		career_series_active = true
		career_series_tracks.clear()
		for tv in (ev["series_tracks"] as Array):
			career_series_tracks.append(int(tv))
		career_series_round = 0
		series_rival_liveries.clear()
		switch_track(career_series_tracks[0])
		_launch_current_track_race(RaceSim.Mode.CAREER, eid)
		_init_series_entrants_and_points()
		return

	career_series_active = false
	career_series_tracks.clear()
	career_series_round = 0
	series_rival_liveries.clear()
	switch_track(int(ev["track_id"]))
	_launch_current_track_race(RaceSim.Mode.CAREER, eid)


func start_new_event(new_mode: int, target_track_id: int = -1) -> void:
	var m := clampi(new_mode, 0, RaceSim.Mode.CAREER)
	prefs["mode"] = m
	if m == RaceSim.Mode.CAREER:
		var ev_id := _find_career_event_for_track(target_track_id) if target_track_id >= 0 else current_career_event_id
		start_career_event(ev_id)
		return
	if target_track_id >= 0:
		switch_track(target_track_id)
	if m == RaceSim.Mode.GRAND_PRIX_CUP:
		start_grand_prix_cup(current_track_id / 4)
		return
	cup_active = false
	career_series_active = false
	_cup_round_scored = false
	_launch_current_track_race(m, -1)


func start_grand_prix_cup(p_cup_id: int) -> void:
	cup_active = true
	career_series_active = false
	cup_id = clampi(p_cup_id, 0, TrackCatalog.CUP_COUNT - 1)
	prefs["cup_id"] = cup_id
	prefs["mode"] = RaceSim.Mode.GRAND_PRIX_CUP
	cup_round = 0
	_cup_round_scored = false
	series_rival_liveries.clear()
	var cup_tracks := TrackCatalog.get_cup_track_ids(cup_id)
	switch_track(cup_tracks[0])
	_launch_current_track_race(RaceSim.Mode.GRAND_PRIX_CUP, -1)
	_init_series_entrants_and_points()


func _init_series_entrants_and_points() -> void:
	series_rival_liveries.clear()
	cup_points.clear()
	cup_points["P"] = 0
	var r_slot := 1
	for c in sim.cars:
		if not c.is_player and r_slot <= 5:
			series_rival_liveries.append(c.livery_id)
			cup_points["R%d" % r_slot] = 0
			r_slot += 1


func advance_cup_race() -> void:
	if career_series_active:
		advance_career_stage()
		return
	if not cup_active:
		start_new_event(sim.mode)
		return
	if cup_round + 1 < 4:
		cup_round += 1
		_cup_round_scored = false
		var cup_tracks := TrackCatalog.get_cup_track_ids(cup_id)
		switch_track(cup_tracks[cup_round])
		_launch_current_track_race(RaceSim.Mode.GRAND_PRIX_CUP, -1)
		commit_save(true)
	else:
		cup_active = false
		open_track_select(false)


func advance_career_stage() -> void:
	if career_series_active:
		if career_series_round + 1 < career_series_tracks.size():
			career_series_round += 1
			_cup_round_scored = false
			switch_track(career_series_tracks[career_series_round])
			_launch_current_track_race(RaceSim.Mode.CAREER, current_career_event_id)
			commit_save(true)
			return
		career_series_active = false
		open_track_select(false)
		return

	var nxt_eid := current_career_event_id + 1
	if nxt_eid < CareerData.TOTAL_EVENTS and CareerData.is_event_unlocked(career, nxt_eid):
		var chk := CareerData.check_event_regulation(nxt_eid, career, int(prefs.get("livery_id", 0)), bool(prefs.get("nintendo_glyphs", false)))
		if bool(chk["ok"]):
			start_career_event(nxt_eid)
			commit_save(false)
			return
	# Highlight next event in Career Hall if locked or needs regulation tuning!
	if nxt_eid < CareerData.TOTAL_EVENTS:
		current_career_event_id = nxt_eid
		prefs["career_event_id"] = nxt_eid
	open_track_select(false)


func _award_race_credits_if_needed() -> void:
	if _race_payout_awarded or sim == null or sim.player == null:
		return
	_race_payout_awarded = true

	var p := sim.player
	var place := sim.get_player_place()
	var tr := get_track_record(current_track_id)
	var prev_best_lap := float(tr.get("best_lap", 0.0))
	var is_new_rec := (p.best_lap_time > 0.0) and (prev_best_lap <= 0.0 or p.best_lap_time <= prev_best_lap + 0.001)

	var is_career := (sim.mode == RaceSim.Mode.CAREER)
	if is_career and sim.career_event_id >= 0:
		var eid := sim.career_event_id
		var em: Dictionary = career["event_medals"]
		var ekey := str(eid)
		var prev_ev_plc := int(em.get(ekey, 0))

		var is_series_mid_round := career_series_active and (career_series_round < career_series_tracks.size() - 1)
		var is_series_finale := career_series_active and (career_series_round >= career_series_tracks.size() - 1)
		var final_medal_place := get_player_cup_rank() if is_series_finale else place

		var first_medal := false
		if not is_series_mid_round:
			first_medal = (final_medal_place >= 1 and final_medal_place <= 3) and (prev_ev_plc <= 0 or prev_ev_plc > 3)
			if prev_ev_plc <= 0 or final_medal_place < prev_ev_plc:
				em[ekey] = final_medal_place

		# Also mirror into legacy stage_places for per-circuit stats
		var sp: Dictionary = career["stage_places"]
		var tkey := str(current_track_id)
		var prev_st_plc := int(sp.get(tkey, 0))
		if prev_st_plc <= 0 or place < prev_st_plc:
			sp[tkey] = place

		last_payout = CareerData.compute_event_payout(
			eid,
			place,
			p.drift_score,
			is_new_rec,
			first_medal,
			final_medal_place if is_series_finale else 0
		)
	else:
		last_payout = CareerData.compute_race_payout(
			false,
			current_track_id,
			place,
			p.drift_score,
			is_new_rec,
			false
		)

	var earned := int(last_payout.get("total_cr", 0))
	career["credits"] = int(career.get("credits", 0)) + earned
	career["total_earned"] = int(career.get("total_earned", 0)) + earned
	records["career"] = career


func _score_cup_round_if_needed() -> void:
	if (not cup_active and not career_series_active) or _cup_round_scored or sim == null:
		return
	_cup_round_scored = true
	if not cup_points.has("P"):
		_init_series_entrants_and_points()
	var ordered := sim.get_ordered_standings()
	for rank_i in range(ordered.size()):
		var c := ordered[rank_i]
		var pts := CUP_POINTS_TABLE[mini(rank_i, CUP_POINTS_TABLE.size() - 1)]
		var k := "P" if c.is_player else ("R%d" % clampi(c.car_id, 1, 5))
		cup_points[k] = int(cup_points.get(k, 0)) + pts

	if cup_active and cup_round >= 3:
		var p_rank := get_player_cup_rank()
		if p_rank >= 1 and p_rank <= 3:
			if not (records.get("cup_trophies") is Dictionary):
				records["cup_trophies"] = {}
			var ct: Dictionary = records["cup_trophies"]
			var prev_best := int(ct.get(str(cup_id), 99))
			if p_rank < prev_best:
				ct[str(cup_id)] = p_rank


func get_player_cup_points() -> int:
	if cup_points.has("P"):
		return int(cup_points.get("P", 0))
	var pliv := sim.player_livery_id if (sim != null) else posmod(int(prefs.get("livery_id", 0)), CarCatalog.CAR_COUNT)
	return int(cup_points.get(str(pliv), 0))


func get_sorted_cup_standings() -> Array[Dictionary]:
	var pliv := sim.player_livery_id if (sim != null) else posmod(int(prefs.get("livery_id", 0)), CarCatalog.CAR_COUNT)
	var rows: Array[Dictionary] = []
	if cup_points.has("P"):
		rows.append({
			"livery_id": pliv,
			"points": int(cup_points.get("P", 0)),
			"is_player": true,
		})
		for r_i in range(5):
			var r_key := "R%d" % (r_i + 1)
			var r_liv := series_rival_liveries[r_i] if r_i < series_rival_liveries.size() else posmod(pliv + r_i + 1, CarCatalog.CAR_COUNT)
			rows.append({
				"livery_id": posmod(r_liv, CarCatalog.CAR_COUNT),
				"points": int(cup_points.get(r_key, 0)),
				"is_player": false,
			})
	else:
		var keys := cup_points.keys()
		if keys.is_empty():
			for cid in range(6):
				keys.append(str(cid))
		for k in keys:
			var lid := posmod(int(str(k)), CarCatalog.CAR_COUNT)
			rows.append({
				"livery_id": lid,
				"points": int(cup_points.get(str(k), 0)),
				"is_player": (lid == pliv),
			})
	rows.sort_custom(func(a: Dictionary, b: Dictionary) -> bool:
		var pa := int(a["points"])
		var pb := int(b["points"])
		if pa != pb:
			return pa > pb
		if bool(a["is_player"]) != bool(b["is_player"]):
			return bool(a["is_player"])
		return int(a["livery_id"]) < int(b["livery_id"])
	)
	return rows


func get_player_cup_rank() -> int:
	var rows := get_sorted_cup_standings()
	for i in range(rows.size()):
		if bool(rows[i]["is_player"]):
			return i + 1
	return 1


func _apply_fps_policy() -> void:
	if headless_test:
		Engine.max_fps = 0
		return
	if hud != null and (hud.paused or hud.track_select_open or hud.garage_open or hud.dealership_open or (sim != null and sim.race_finished)):
		Engine.max_fps = 60
	elif OS.get_name() == "Linux" and DisplayServer.window_get_vsync_mode() == DisplayServer.VSYNC_DISABLED:
		Engine.max_fps = 60
	else:
		Engine.max_fps = 0


func _notification(what: int) -> void:
	if hud == null:
		return
	var in_front_menu := hud.track_select_open or hud.garage_open or hud.dealership_open
	if what == NOTIFICATION_APPLICATION_PAUSED:
		if not in_front_menu:
			set_paused(true)
		commit_save(not in_front_menu and not sim.race_finished)
	elif what == NOTIFICATION_APPLICATION_FOCUS_OUT:
		if not in_front_menu:
			set_paused(true)
		commit_save(not in_front_menu and not sim.race_finished)
	elif what == NOTIFICATION_WM_GO_BACK_REQUEST:
		if hud.dealership_open:
			close_dealership()
		elif hud.garage_open:
			close_garage()
		elif hud.track_select_open:
			if _track_select_return_to_pause:
				_restore_paused_race_backup()
		else:
			set_paused(not hud.paused)
			commit_save(not sim.race_finished)
	elif what == NOTIFICATION_WM_CLOSE_REQUEST:
		commit_save(not in_front_menu and not sim.race_finished)
		if not headless_test:
			get_tree().quit()


func set_paused(should_pause: bool) -> void:
	if hud.track_select_open or hud.garage_open or hud.dealership_open or (sim != null and sim.race_finished):
		hud.paused = false
		return
	hud.paused = should_pause
	if should_pause:
		hud.pause_index = 0
		hud.pause_next_mode = sim.mode if sim != null else int(prefs.get("mode", 0))
		budget.compute_pause_summary(world_view.internal_size)
	else:
		hud.pause_notice = ""
		budget.suspend_clock()
	_apply_fps_policy()
	_hud_canvas.queue_redraw()


func commit_save(include_suspended_race: bool) -> bool:
	_sync_records_from_sim()
	CareerData.sync_active_build_to_garage(career)
	records["career"] = career
	var susp_dict := {}
	if include_suspended_race and sim != null and not sim.race_finished and not hud.track_select_open and not hud.garage_open and not hud.dealership_open:
		susp_dict = sim.snapshot()
		susp_dict["cup_active"] = cup_active
		susp_dict["cup_id"] = cup_id
		susp_dict["cup_round"] = cup_round
		susp_dict["cs_active"] = career_series_active
		susp_dict["cs_tracks"] = career_series_tracks.duplicate()
		susp_dict["cs_round"] = career_series_round
		susp_dict["sr_livs"] = series_rival_liveries.duplicate()
		susp_dict["ceid"] = current_career_event_id
		susp_dict["cup_points"] = cup_points.duplicate()
		susp_dict["cup_scored"] = _cup_round_scored
	var payload := {
		"version": 5,
		"records": records,
		"prefs": prefs,
		"suspended": susp_dict,
	}
	return SaveStore.save_atomic(save_path, payload)


func _load_profile_and_resume() -> bool:
	var data := SaveStore.load_json(save_path)
	if data.is_empty():
		records["career"] = career
		start_new_event(int(prefs["mode"]), 0)
		return false

	if data.has("records") and data["records"] is Dictionary:
		var rec: Dictionary = data["records"]
		if rec.get("tracks") is Dictionary:
			records["tracks"] = (rec["tracks"] as Dictionary).duplicate(true)
		if rec.get("cup_trophies") is Dictionary:
			records["cup_trophies"] = (rec["cup_trophies"] as Dictionary).duplicate(true)
		career = CareerData.sanitize_state(rec.get("career", {}))
		records["career"] = career

		var leg_lap := float(rec.get("best_lap", 0.0))
		var leg_race := float(rec.get("best_race", 0.0))
		var leg_drift := int(rec.get("best_drift", 0))
		if (leg_lap > 0.0 or leg_race > 0.0 or leg_drift > 0) and not (records["tracks"] as Dictionary).has("0"):
			var t0 := get_track_record(0)
			t0["best_lap"] = leg_lap
			t0["best_race"] = leg_race
			t0["best_drift"] = leg_drift
			if rec.get("ghost", []) is Array:
				t0["ghost"] = rec["ghost"]

	if data.has("prefs") and data["prefs"] is Dictionary:
		var pr: Dictionary = data["prefs"]
		for k in prefs.keys():
			if pr.has(k):
				prefs[k] = pr[k]

	audio.enabled = bool(prefs["sound"])
	world_view.camera_mode = clampi(int(prefs["camera"]), 0, 1)
	budget.auto_enabled = bool(prefs["quality_auto"])
	var max_saved_tier := FrameBudget.Tier.SW_PLAYTEST if FrameBudget.is_software_rasterizer() else FrameBudget.Tier.SAVER_480P
	budget.tier = clampi(int(prefs["quality_tier"]), 0, max_saved_tier)
	world_view.apply_viewport_and_quality(_get_window_vec(), budget.tier, _get_physical_window_vec())

	var susp: Variant = data.get("suspended", {})
	if susp is Dictionary and not (susp as Dictionary).is_empty():
		var s_dict: Dictionary = susp
		var s_tid := posmod(int(s_dict.get("track_id", int(prefs.get("track_id", 0)))), TrackCatalog.TRACK_COUNT)
		switch_track(s_tid)
		var tr := get_track_record(current_track_id)
		var saved_sr_livs: Array[int] = []
		if s_dict.get("sr_livs") is Array:
			for rv in (s_dict["sr_livs"] as Array):
				saved_sr_livs.append(int(rv))
		if sim.restore(s_dict, float(tr.get("best_lap", 0.0)), tr.get("ghost", []), saved_sr_livs):
			current_career_event_id = clampi(int(s_dict.get("ceid", int(prefs.get("career_event_id", 0)))), 0, CareerData.TOTAL_EVENTS - 1)
			cup_active = bool(s_dict.get("cup_active", false))
			cup_id = clampi(int(s_dict.get("cup_id", 0)), 0, TrackCatalog.CUP_COUNT - 1)
			cup_round = clampi(int(s_dict.get("cup_round", 0)), 0, 3)
			career_series_active = bool(s_dict.get("cs_active", false))
			career_series_tracks.clear()
			if s_dict.get("cs_tracks") is Array:
				for tv in (s_dict["cs_tracks"] as Array):
					career_series_tracks.append(int(tv))
			career_series_round = maxi(0, int(s_dict.get("cs_round", 0)))
			series_rival_liveries = saved_sr_livs
			_cup_round_scored = bool(s_dict.get("cup_scored", false))
			if s_dict.get("cup_points") is Dictionary:
				cup_points = (s_dict["cup_points"] as Dictionary).duplicate()
			world_view.set_garage_mode(false)
			world_view.preview_orbit = false
			world_view.clear_transient_fx()
			world_view.rebuild_car_rigs(sim.cars)
			world_view.sync_scene(sim, 0.016, 0.0)
			set_paused(true)
			return true

	current_career_event_id = clampi(int(prefs.get("career_event_id", 0)), 0, CareerData.TOTAL_EVENTS - 1)
	if int(prefs["mode"]) == RaceSim.Mode.CAREER:
		start_career_event(current_career_event_id)
	else:
		start_new_event(int(prefs["mode"]), int(prefs.get("track_id", 0)))
	return false


func _sync_records_from_sim() -> void:
	if sim == null or sim.player == null:
		return
	var p := sim.player
	var tr := get_track_record(current_track_id)
	if p.best_lap_time > 0.0:
		var cur_best := float(tr.get("best_lap", 0.0))
		if cur_best <= 0.0 or p.best_lap_time < cur_best:
			tr["best_lap"] = p.best_lap_time
			if sim.best_ghost_frames.size() > 20:
				tr["ghost"] = sim.best_ghost_frames.duplicate()
	if p.finished:
		var cur_race := float(tr.get("best_race", 0.0))
		if cur_race <= 0.0 or p.total_race_time < cur_race:
			tr["best_race"] = p.total_race_time
		if sim.mode == RaceSim.Mode.ARCADE_GP or sim.mode == RaceSim.Mode.GRAND_PRIX_CUP or sim.mode == RaceSim.Mode.CAREER:
			var plc := sim.get_player_place()
			var prev_plc := int(tr.get("best_place", 0))
			if prev_plc <= 0 or plc < prev_plc:
				tr["best_place"] = plc
	if p.drift_score > int(tr.get("best_drift", 0)):
		tr["best_drift"] = p.drift_score
	_mirror_active_track_records()


func _pulse_haptics(duration_ms: int, strength: float) -> void:
	if headless_test or not bool(prefs.get("haptics", true)):
		return
	var amp := clampf(strength, 0.1, 1.0)
	if OS.has_feature("android") or OS.has_feature("mobile"):
		Input.vibrate_handheld(duration_ms, amp)
	for pad in Input.get_connected_joypads():
		Input.start_joy_vibration(pad, amp * 0.6, amp, float(duration_ms) / 1000.0)


func _process(delta: float) -> void:
	var win_sz := _get_window_vec()
	_elapsed_time += delta

	var phys_sz := _get_physical_window_vec()
	var active_tier := budget.tier if (budget.auto_enabled or world_view.quality_tier == FrameBudget.Tier.SW_PLAYTEST) else int(prefs["quality_tier"])
	if not hud.paused and not hud.track_select_open and not hud.garage_open and not hud.dealership_open and not sim.race_finished:
		var tier_changed := budget.record_frame(Time.get_ticks_usec(), delta)
		if tier_changed:
			world_view.apply_viewport_and_quality(win_sz, budget.tier, phys_sz)
		else:
			world_view.apply_viewport_and_quality(win_sz, active_tier, phys_sz)
	else:
		world_view.apply_viewport_and_quality(win_sz, active_tier, phys_sz)

	if hud.dealership_open:
		world_view.set_dealership_mode(true)
		world_view.sync_scene(sim, delta, _elapsed_time)
		audio.update_from_car(sim.player, false, true)
		hud.update_clock(delta, win_sz)
		_hud_canvas.queue_redraw()
		return

	if hud.garage_open:
		world_view.set_garage_mode(true)
		world_view.sync_scene(sim, delta, _elapsed_time)
		audio.update_from_car(sim.player, false, true)
		hud.update_clock(delta, win_sz)
		_hud_canvas.queue_redraw()
		return

	if hud.track_select_open:
		world_view.preview_orbit = true
		world_view.sync_scene(sim, delta, _elapsed_time)
		audio.update_from_car(sim.player, false, true)
		hud.update_clock(delta, win_sz)
		_hud_canvas.queue_redraw()
		return

	if Input.is_action_just_pressed("pause"):
		if sim.race_finished:
			if cup_active:
				advance_cup_race()
			elif sim.mode == RaceSim.Mode.CAREER:
				advance_career_stage()
			else:
				start_new_event(sim.mode)
		else:
			set_paused(not hud.paused)
			if hud.paused:
				commit_save(true)
		return

	if not hud.paused:
		if Input.is_action_just_pressed("camera_toggle"):
			world_view.camera_mode = 1 - world_view.camera_mode
			prefs["camera"] = world_view.camera_mode

		var steer := InputSetup.read_steer(bool(prefs.get("gyro", false)))
		var throttle := Input.get_action_strength("accelerate")
		var brake := Input.get_action_strength("brake")
		var drift_btn := Input.is_action_pressed("drift")

		_phys_accum = minf(_phys_accum + delta, 0.12)
		while _phys_accum >= RaceSim.FIXED_DT:
			sim.step_tick(steer, throttle, brake, drift_btn)
			_phys_accum -= RaceSim.FIXED_DT

		_consume_feedback_events()
		world_view.sync_scene(sim, delta, _elapsed_time)

		if not sim.race_finished:
			_autosave_timer += delta
			if _autosave_timer >= AUTOSAVE_INTERVAL_SEC:
				_autosave_timer = 0.0
				commit_save(true)

	audio.update_from_car(sim.player, hud.paused, sim.race_finished)
	audio.update_rival_from_sim(sim)
	hud.update_clock(delta, win_sz)
	_hud_canvas.queue_redraw()


func _consume_feedback_events() -> void:
	if sim.frame_events.is_empty():
		return
	for ev in sim.frame_events:
		audio.trigger_event(ev)
		var t := str(ev.get("type", ""))
		if t == "boost":
			_pulse_haptics(32, 0.65)
		elif t == "wall_hit" or t == "car_bump":
			_pulse_haptics(28, float(ev.get("strength", 0.5)))
		elif t == "race_finish":
			hud.results_next_mode = sim.mode
			_score_cup_round_if_needed()
			_award_race_credits_if_needed()
			_pulse_haptics(45, 0.75)
			_apply_fps_policy()
			commit_save(false)
		elif t == "lap_complete":
			_sync_records_from_sim()
	sim.frame_events.clear()


func force_visual_sync() -> void:
	var win_sz := _get_window_vec()
	var active_tier := budget.tier if (budget.auto_enabled or world_view.quality_tier == FrameBudget.Tier.SW_PLAYTEST) else int(prefs["quality_tier"])
	world_view.apply_viewport_and_quality(win_sz, active_tier, _get_physical_window_vec())
	if hud.dealership_open:
		_sync_dealership_preview_car()
	elif hud.garage_open:
		_sync_garage_preview_car()
	world_view.sync_scene(sim, 0.016, _elapsed_time)
	hud.update_clock(0.016, win_sz)
	_hud_canvas.queue_redraw()


func _unhandled_input(event: InputEvent) -> void:
	InputSetup.track_input_device(event)
	if not hud.paused and not hud.track_select_open and not hud.garage_open and not hud.dealership_open and not sim.race_finished:
		return
	if InputSetup.is_diagonal_stick_bleed(event):
		return

	# Touchscreen / mouse tap support across Garage, Circuit Select, Pause Visor & Results
	if (event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT) or (event is InputEventScreenTouch and event.pressed):
		var p_tap: Vector2 = event.position
		for tb in hud.touch_boxes:
			var r: Rect2 = tb["rect"]
			if r.has_point(p_tap):
				var kind := str(tb["kind"])
				var idx := int(tb["index"])
				if kind == "pause":
					hud.pause_index = idx
					activate_pause_option(1)
				elif kind == "results":
					hud.results_index = idx
					activate_results_option(1)
				elif kind == "select_league":
					hud.selected_league = idx
					if hud.select_row > 3:
						hud.select_row = 0
					preview_career_event_in_selector(hud.get_highlighted_career_event_id())
				elif kind == "select_cup":
					hud.selected_cup = idx
					if hud.select_row > 3:
						hud.select_row = 0
					preview_track_in_selector(hud.get_highlighted_track_id())
				elif kind == "select_track":
					if hud.select_row == idx:
						launch_from_track_select(true)
					else:
						hud.select_row = idx
						preview_track_in_selector(hud.get_highlighted_track_id())
				elif kind == "select_mode":
					hud.select_row = 4
					hud.selected_mode = posmod(hud.selected_mode + 1, 5)
					preview_track_in_selector(hud.get_highlighted_track_id())
				elif kind == "select_car":
					hud.select_row = 5
					if hud.selected_mode == RaceSim.Mode.CAREER:
						if CareerData.get_owned_car_ids(career).size() <= 1:
							open_dealership("select")
							get_viewport().set_input_as_handled()
							return
						cycle_owned_garage_car(1)
					else:
						hud.selected_livery = posmod(hud.selected_livery + 1, CarCatalog.CAR_COUNT)
						prefs["livery_id"] = hud.selected_livery
					preview_track_in_selector(hud.get_highlighted_track_id())
				elif kind == "select_dealership":
					open_dealership("select")
				elif kind == "select_garage":
					open_garage("select")
				elif kind == "select_go":
					launch_from_track_select(true)
				elif kind == "dealership_row":
					if hud.dealership_index == idx:
						purchase_or_select_dealership_car(true)
					else:
						hud.dealership_index = idx
						_pending_buy_car_id = -1
						hud.dealership_notice = ""
						_sync_dealership_preview_car()
				elif kind == "dealership_buy":
					purchase_or_select_dealership_car(true)
				elif kind == "dealership_back":
					close_dealership()
				elif kind == "garage_row":
					if hud.garage_row == idx:
						if idx >= 4 and idx <= 6:
							_adjust_garage_row(1)
						else:
							purchase_or_equip_garage_row(true)
					else:
						hud.garage_row = idx
						hud.garage_notice = ""
						_pending_buy_garage_key = ""
						hud.preview_paint_id = int(career.get("paint_id", 0))
						hud.preview_underglow_id = int(career.get("underglow_id", 0))
						_sync_garage_preview_car()
				elif kind == "garage_buy":
					purchase_or_equip_garage_row(true)
				elif kind == "garage_back":
					close_garage()
				get_viewport().set_input_as_handled()
				_hud_canvas.queue_redraw()
				return

	if hud.dealership_open:
		_handle_dealership_input(event)
		get_viewport().set_input_as_handled()
		return

	if hud.garage_open:
		_handle_garage_input(event)
		get_viewport().set_input_as_handled()
		return

	if hud.track_select_open:
		_handle_track_select_input(event)
		get_viewport().set_input_as_handled()
		return

	if hud.paused:
		var pause_count := 13
		if event.is_action_pressed("menu_cancel"):
			set_paused(false)
		elif event.is_action_pressed("menu_up"):
			hud.pause_index = posmod(hud.pause_index - 1, pause_count)
			audio.trigger_event({"type": "menu_tick"})
		elif event.is_action_pressed("menu_down"):
			hud.pause_index = posmod(hud.pause_index + 1, pause_count)
			audio.trigger_event({"type": "menu_tick"})
		elif event.is_action_pressed("menu_left"):
			audio.trigger_event({"type": "menu_tick"})
			activate_pause_option(-1, true)
		elif event.is_action_pressed("menu_right"):
			audio.trigger_event({"type": "menu_tick"})
			activate_pause_option(1, true)
		elif event.is_action_pressed("menu_confirm"):
			activate_pause_option(1, false)
	elif sim.race_finished:
		var res_count := 5
		if event.is_action_pressed("menu_up"):
			hud.results_index = posmod(hud.results_index - 1, res_count)
			audio.trigger_event({"type": "menu_tick"})
		elif event.is_action_pressed("menu_down"):
			hud.results_index = posmod(hud.results_index + 1, res_count)
			audio.trigger_event({"type": "menu_tick"})
		elif event.is_action_pressed("menu_left"):
			audio.trigger_event({"type": "menu_tick"})
			activate_results_option(-1, true)
		elif event.is_action_pressed("menu_right"):
			audio.trigger_event({"type": "menu_tick"})
			activate_results_option(1, true)
		elif event.is_action_pressed("menu_confirm"):
			activate_results_option(1, false)


func _handle_dealership_input(event: InputEvent) -> void:
	if event.is_action_pressed("menu_cancel"):
		close_dealership()
		return
	if event.is_action_pressed("menu_garage"):
		var cur_cid := clampi(hud.dealership_index, 0, CarCatalog.CAR_COUNT - 1)
		if CareerData.is_car_owned(career, cur_cid):
			CareerData.select_active_car(career, cur_cid)
			prefs["livery_id"] = cur_cid
		open_garage(_dealership_return_target)
		return
	if event.is_action_pressed("menu_page_prev") or event.is_action_pressed("menu_left"):
		world_view.dealership_yaw = fposmod(world_view.dealership_yaw - 0.55, TAU)
	elif event.is_action_pressed("menu_page_next") or event.is_action_pressed("menu_right"):
		world_view.dealership_yaw = fposmod(world_view.dealership_yaw + 0.55, TAU)
	elif event.is_action_pressed("menu_up"):
		hud.dealership_index = posmod(hud.dealership_index - 1, CarCatalog.CAR_COUNT)
		_pending_buy_car_id = -1
		hud.dealership_notice = ""
		_sync_dealership_preview_car()
		audio.trigger_event({"type": "menu_tick"})
	elif event.is_action_pressed("menu_down"):
		hud.dealership_index = posmod(hud.dealership_index + 1, CarCatalog.CAR_COUNT)
		_pending_buy_car_id = -1
		hud.dealership_notice = ""
		_sync_dealership_preview_car()
		audio.trigger_event({"type": "menu_tick"})
	elif event.is_action_pressed("menu_confirm"):
		purchase_or_select_dealership_car(true)
	_hud_canvas.queue_redraw()


func _handle_garage_input(event: InputEvent) -> void:
	if event.is_action_pressed("menu_cancel"):
		close_garage()
		return
	if event.is_action_pressed("menu_dealership"):
		open_dealership(_garage_return_target)
		return
	if event.is_action_pressed("menu_page_prev"):
		world_view.garage_yaw = fposmod(world_view.garage_yaw - 0.55, TAU)
	elif event.is_action_pressed("menu_page_next"):
		world_view.garage_yaw = fposmod(world_view.garage_yaw + 0.55, TAU)
	elif event.is_action_pressed("menu_up"):
		hud.garage_row = posmod(hud.garage_row - 1, 8)
		hud.garage_notice = ""
		_pending_buy_garage_key = ""
		hud.preview_paint_id = int(career.get("paint_id", 0))
		hud.preview_underglow_id = int(career.get("underglow_id", 0))
		_sync_garage_preview_car()
		audio.trigger_event({"type": "menu_tick"})
	elif event.is_action_pressed("menu_down"):
		hud.garage_row = posmod(hud.garage_row + 1, 8)
		hud.garage_notice = ""
		_pending_buy_garage_key = ""
		hud.preview_paint_id = int(career.get("paint_id", 0))
		hud.preview_underglow_id = int(career.get("underglow_id", 0))
		_sync_garage_preview_car()
		audio.trigger_event({"type": "menu_tick"})
	elif event.is_action_pressed("menu_left") or event.is_action_pressed("menu_right"):
		var dir := 1 if event.is_action_pressed("menu_right") else -1
		_pending_buy_garage_key = ""
		_adjust_garage_row(dir)
		audio.trigger_event({"type": "menu_tick"})
	elif event.is_action_pressed("menu_confirm"):
		purchase_or_equip_garage_row(true)
	_hud_canvas.queue_redraw()


func _handle_track_select_input(event: InputEvent) -> void:
	if event.is_action_pressed("menu_cancel"):
		if _track_select_return_to_pause:
			_restore_paused_race_backup()
		return

	if event.is_action_pressed("menu_dealership"):
		open_dealership("select")
		return

	if event.is_action_pressed("menu_garage"):
		open_garage("select")
		return

	if event.is_action_pressed("menu_page_prev"):
		audio.trigger_event({"type": "menu_tick"})
		if hud.selected_mode == RaceSim.Mode.CAREER:
			hud.selected_league = posmod(hud.selected_league - 1, CareerData.LEAGUE_COUNT)
			preview_career_event_in_selector(hud.get_highlighted_career_event_id())
		else:
			hud.selected_cup = posmod(hud.selected_cup - 1, TrackCatalog.CUP_COUNT)
			preview_track_in_selector(hud.get_highlighted_track_id())
	elif event.is_action_pressed("menu_page_next"):
		audio.trigger_event({"type": "menu_tick"})
		if hud.selected_mode == RaceSim.Mode.CAREER:
			hud.selected_league = posmod(hud.selected_league + 1, CareerData.LEAGUE_COUNT)
			preview_career_event_in_selector(hud.get_highlighted_career_event_id())
		else:
			hud.selected_cup = posmod(hud.selected_cup + 1, TrackCatalog.CUP_COUNT)
			preview_track_in_selector(hud.get_highlighted_track_id())
	elif event.is_action_pressed("menu_up"):
		hud.select_row = posmod(hud.select_row - 1, 9)
		audio.trigger_event({"type": "menu_tick"})
		if hud.select_row <= 3:
			preview_track_in_selector(hud.get_highlighted_track_id())
	elif event.is_action_pressed("menu_down"):
		hud.select_row = posmod(hud.select_row + 1, 9)
		audio.trigger_event({"type": "menu_tick"})
		if hud.select_row <= 3:
			preview_track_in_selector(hud.get_highlighted_track_id())
	elif event.is_action_pressed("menu_left") or event.is_action_pressed("menu_right"):
		var dir := 1 if event.is_action_pressed("menu_right") else -1
		audio.trigger_event({"type": "menu_tick"})
		if hud.select_row <= 3:
			if hud.selected_mode == RaceSim.Mode.CAREER:
				hud.selected_league = posmod(hud.selected_league + dir, CareerData.LEAGUE_COUNT)
				preview_career_event_in_selector(hud.get_highlighted_career_event_id())
			else:
				hud.selected_cup = posmod(hud.selected_cup + dir, TrackCatalog.CUP_COUNT)
				preview_track_in_selector(hud.get_highlighted_track_id())
		elif hud.select_row == 4:
			hud.selected_mode = posmod(hud.selected_mode + dir, 5)
			if hud.selected_mode == RaceSim.Mode.CAREER and not CareerData.is_car_owned(career, hud.selected_livery):
				hud.selected_livery = get_active_car_id()
				prefs["livery_id"] = hud.selected_livery
			preview_track_in_selector(hud.get_highlighted_track_id())
		elif hud.select_row == 5:
			if hud.selected_mode == RaceSim.Mode.CAREER:
				cycle_owned_garage_car(dir)
			else:
				hud.selected_livery = posmod(hud.selected_livery + dir, CarCatalog.CAR_COUNT)
				prefs["livery_id"] = hud.selected_livery
			preview_track_in_selector(hud.get_highlighted_track_id())
		elif hud.select_row >= 6 and hud.select_row <= 8:
			hud.select_row = 6 + posmod((hud.select_row - 6) + dir, 3)
	elif event.is_action_pressed("menu_confirm"):
		if hud.select_row == 4:
			audio.trigger_event({"type": "menu_tick"})
			hud.selected_mode = posmod(hud.selected_mode + 1, 5)
			if hud.selected_mode == RaceSim.Mode.CAREER and not CareerData.is_car_owned(career, hud.selected_livery):
				hud.selected_livery = get_active_car_id()
				prefs["livery_id"] = hud.selected_livery
			preview_track_in_selector(hud.get_highlighted_track_id())
		elif hud.select_row == 5:
			audio.trigger_event({"type": "menu_tick"})
			if hud.selected_mode == RaceSim.Mode.CAREER:
				if CareerData.get_owned_car_ids(career).size() <= 1:
					open_dealership("select")
					return
				cycle_owned_garage_car(1)
			else:
				hud.selected_livery = posmod(hud.selected_livery + 1, CarCatalog.CAR_COUNT)
				prefs["livery_id"] = hud.selected_livery
			preview_track_in_selector(hud.get_highlighted_track_id())
		elif hud.select_row == 6:
			open_dealership("select")
		elif hud.select_row == 7:
			open_garage("select")
		else:
			launch_from_track_select(true)
	_hud_canvas.queue_redraw()


func activate_pause_option(dir: int = 1, arrow_only: bool = false) -> void:
	match hud.pause_index:
		0:
			if not arrow_only:
				set_paused(false)
		1:
			if not arrow_only:
				if cup_active:
					_cup_round_scored = false
					_launch_current_track_race(RaceSim.Mode.GRAND_PRIX_CUP, -1)
				elif career_series_active:
					_cup_round_scored = false
					_launch_current_track_race(RaceSim.Mode.CAREER, current_career_event_id)
				elif sim.mode == RaceSim.Mode.CAREER:
					start_career_event(current_career_event_id)
				else:
					start_new_event(sim.mode)
				commit_save(false)
		2:
			if not arrow_only:
				open_dealership("pause")
		3:
			if not arrow_only:
				open_garage("pause")
		4:
			if not arrow_only:
				open_track_select(true)
		5:
			if arrow_only:
				hud.pause_next_mode = posmod(hud.pause_next_mode + dir, 5)
				hud.pause_notice = "PRESS %s TO LAUNCH %s" % [InputSetup.glyph("confirm", bool(prefs.get("nintendo_glyphs", false))), RaceSim.MODE_NAMES[hud.pause_next_mode]]
			else:
				start_new_event(hud.pause_next_mode)
				commit_save(false)
		6:
			world_view.camera_mode = 1 - world_view.camera_mode
			prefs["camera"] = world_view.camera_mode
			world_view.sync_scene(sim, 0.016, _elapsed_time)
			commit_save(true)
		7:
			var slot_count := 5 if FrameBudget.is_software_rasterizer() else 4
			var cur_slot := 0 if budget.auto_enabled else (world_view.quality_tier + 1)
			var nxt_slot := posmod(cur_slot + dir, slot_count)
			prefs["quality_user_set"] = true
			world_view.debug_disable_msaa = false
			if nxt_slot == 0:
				budget.auto_enabled = true
				prefs["quality_auto"] = true
				if budget.tier == FrameBudget.Tier.SW_PLAYTEST:
					budget.tier = FrameBudget.Tier.HD_960P
			else:
				budget.auto_enabled = false
				prefs["quality_auto"] = false
				budget.tier = nxt_slot - 1
				prefs["quality_tier"] = budget.tier
			world_view.apply_viewport_and_quality(_get_window_vec(), budget.tier, _get_physical_window_vec())
			budget.compute_pause_summary(world_view.internal_size)
			commit_save(true)
		8:
			prefs["gyro"] = not bool(prefs.get("gyro", false))
			commit_save(true)
		9:
			prefs["sound"] = not bool(prefs.get("sound", true))
			audio.enabled = bool(prefs["sound"])
			commit_save(true)
		10:
			prefs["haptics"] = not bool(prefs.get("haptics", true))
			if bool(prefs["haptics"]):
				_pulse_haptics(22, 0.5)
			commit_save(true)
		11:
			prefs["nintendo_glyphs"] = not bool(prefs.get("nintendo_glyphs", false))
			InputSetup.using_joypad = true
			commit_save(true)
		12:
			prefs["ai_difficulty"] = posmod(int(prefs.get("ai_difficulty", 1)) + dir, 3)
			if sim != null:
				sim.set_ai_difficulty(int(prefs["ai_difficulty"]))
			commit_save(true)
	_hud_canvas.queue_redraw()


func activate_results_option(dir: int = 1, arrow_only: bool = false) -> void:
	if cup_active:
		match hud.results_index:
			0:
				if not arrow_only:
					advance_cup_race()
			1:
				if not arrow_only:
					open_dealership("results")
			2:
				if not arrow_only:
					open_garage("results")
			3:
				if not arrow_only:
					start_grand_prix_cup(cup_id)
			4:
				if not arrow_only:
					open_track_select(false)
	elif career_series_active:
		match hud.results_index:
			0:
				if not arrow_only:
					advance_career_stage()
			1:
				if not arrow_only:
					open_dealership("results")
			2:
				if not arrow_only:
					open_garage("results")
			3:
				if not arrow_only:
					start_career_event(current_career_event_id)
			4:
				if not arrow_only:
					career_series_active = false
					open_track_select(false)
	elif sim.mode == RaceSim.Mode.CAREER:
		match hud.results_index:
			0:
				if not arrow_only:
					advance_career_stage()
			1:
				if not arrow_only:
					open_dealership("results")
			2:
				if not arrow_only:
					open_garage("results")
			3:
				if not arrow_only:
					start_career_event(current_career_event_id)
			4:
				if not arrow_only:
					open_track_select(false)
	else:
		match hud.results_index:
			0:
				if not arrow_only:
					start_new_event(sim.mode)
			1:
				if not arrow_only:
					open_dealership("results")
			2:
				if not arrow_only:
					open_garage("results")
			3:
				if not arrow_only:
					open_track_select(false)
			4:
				if arrow_only:
					hud.results_next_mode = posmod(hud.results_next_mode + dir, 5)
					prefs["mode"] = hud.results_next_mode
				else:
					if hud.results_next_mode == RaceSim.Mode.CAREER:
						open_track_select(false)
					else:
						start_new_event(hud.results_next_mode)
	_hud_canvas.queue_redraw()
