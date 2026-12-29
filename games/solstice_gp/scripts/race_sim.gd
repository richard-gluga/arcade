class_name RaceSim
extends RefCounted

## Core 120Hz Race Orchestrator for SOLSTICE GP (12-Circuit World Tour & Gran Turismo Career League)
## Supports Free-Play Modes (ARCADE GP, TIME TRIAL, DRIFT TRIAL, GRAND PRIX CUP) plus all 9
## Gran Turismo Career Event Formats:
## - STANDARD_CUP (Sunday Cup, Street PI Regulation Cup, Twin-Turbo & Widebody Aero Cups)
## - ONE_MAKE (6 identical-model supercars in bespoke metallic clearcoats)
## - TOUGE_DUEL (1v1 Rival Boss Showdown with live head-to-head split gap)
## - ELIMINATION (Periodic Knockout Eliminator removing last place every N seconds)
## - OVERTAKE_CHALLENGE (Rolling-Start Driving Mission vs 5 staggered ahead cars)
## - TIME_ATTACK (B/A/S Super-Lap License Test with Gold/Silver/Bronze targets + Ghost)
## - DRIFT_SHOWDOWN (Touge Drift GP Exhibition with Gold/Silver/Bronze style score targets)
## - ENDURANCE (5-Lap Grand Endurance Marathon)
## - CHAMPIONSHIP (Multi-Round GT Points Championship Series)

enum Mode {
	ARCADE_GP = 0,
	TIME_TRIAL = 1,
	DRIFT_TRIAL = 2,
	GRAND_PRIX_CUP = 3,
	CAREER = 4,
}

const MODE_NAMES: Array[String] = [
	"ARCADE GP (6 CARS)",
	"TIME TRIAL + GHOST",
	"DRIFT STYLE TRIAL",
	"GRAND PRIX CUP (4 RACES)",
	"CAREER GT LEAGUE",
]

const DIFFICULTY_NAMES: Array[String] = [
	"NOVICE",
	"ARCADE",
	"PRO",
]

const TOTAL_LAPS: int = 3
const FIXED_DT: float = 1.0 / 120.0
const GHOST_SAMPLE_STEP: int = 6 # Record ghost pose every 6 ticks (20 Hz -> ~1,000 samples/lap)

var track: TrackData
var mode: int = Mode.ARCADE_GP
var ai_difficulty: int = 1
var _base_ai_paces: Dictionary = {}
var career_event_id: int = -1
var event_format: int = CareerData.EventFormat.STANDARD_CUP
var total_laps: int = TOTAL_LAPS
var boss_name: String = ""
var target_medals: Array[float] = [] # [Gold, Silver, Bronze] lap time (sec) or drift pts
var rolling_start_kmh: float = 0.0
var elim_interval: float = 0.0
var elim_timer: float = 0.0
var elim_banner_timer: float = 0.0
var elim_banner_text: String = ""
var _elim_warn_sec: int = 4

var player_livery_id: int = 0
var player_upgrades: Dictionary = {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0}
var player_paint_id: int = 0
var player_underglow_id: int = 0
var cars: Array[CarPhysics] = []
var player: CarPhysics

var countdown: float = 3.2 # 3..2..1..GO!
var race_started: bool = false
var race_finished: bool = false
var finish_banner_timer: float = 0.0
var _finished_counter: int = 0

# Sector split delta HUD banner
var split_banner_timer: float = 0.0
var split_delta_sec: float = 0.0
var split_label: String = ""
var best_sector_times: Array[float] = [0.0, 0.0, 0.0]
var _cur_lap_sector_marks: Array[float] = [0.0, 0.0]

# Ghost Car Recording & Playback (Time Trial, License Super-Lap & Drift Trial)
var best_ghost_frames: Array = []   # Array of [s, lateral, rel_yaw_plus_slip]
var _cur_lap_ghost: Array = []
var _ghost_tick_counter: int = 0
var ghost_active: bool = false
var ghost_pos: Vector3 = Vector3.ZERO
var ghost_basis: Basis = Basis.IDENTITY

# Event queue for Audio & Haptics consumed each visual frame
var frame_events: Array[Dictionary] = []


func _init(shared_track: TrackData = null) -> void:
	track = shared_track if shared_track != null else TrackData.new()


func set_track(new_track: TrackData) -> void:
	track = new_track
	best_sector_times = [0.0, 0.0, 0.0]


func is_solo_format() -> bool:
	if mode == Mode.TIME_TRIAL or mode == Mode.DRIFT_TRIAL:
		return true
	if mode == Mode.CAREER and (event_format == CareerData.EventFormat.TIME_ATTACK or event_format == CareerData.EventFormat.DRIFT_SHOWDOWN):
		return true
	return false


func uses_ghost_car() -> bool:
	if mode == Mode.TIME_TRIAL or mode == Mode.DRIFT_TRIAL:
		return true
	if mode == Mode.CAREER and event_format == CareerData.EventFormat.TIME_ATTACK:
		return true
	return false


func get_active_car_count() -> int:
	var cnt := 0
	for c in cars:
		if not c.eliminated:
			cnt += 1
	return maxi(1, cnt)


func get_overtakes_completed() -> int:
	if player == null or cars.size() <= 1:
		return 0
	return clampi(cars.size() - get_player_place(), 0, cars.size() - 1)


func get_duel_gap_seconds() -> float:
	if player == null or cars.size() < 2:
		return 0.0
	var rival: CarPhysics = null
	for c in cars:
		if not c.is_player:
			rival = c
			break
	if rival == null:
		return 0.0
	var ref_spd := maxf(26.0, (maxf(0.0, player.speed) + maxf(0.0, rival.speed)) * 0.5)
	# Negative = Player is AHEAD of Boss; Positive = Player is BEHIND Boss
	return (rival.total_distance - player.total_distance) / ref_spd


func get_live_medal_rank() -> int:
	if target_medals.size() < 3 or player == null:
		return 0
	if event_format == CareerData.EventFormat.TIME_ATTACK:
		var bl := player.best_lap_time
		if bl <= 0.0:
			return 0
		if bl <= target_medals[0]:
			return 1
		if bl <= target_medals[1]:
			return 2
		if bl <= target_medals[2]:
			return 3
		return 4
	elif event_format == CareerData.EventFormat.DRIFT_SHOWDOWN:
		var pts := float(player.drift_score) + (player.active_drift_points if player.is_drifting else 0.0)
		if pts >= target_medals[0]:
			return 1
		if pts >= target_medals[1]:
			return 2
		if pts >= target_medals[2]:
			return 3
		return 4
	return 0


static func difficulty_pace_mult(diff_id: int) -> float:
	match clampi(diff_id, 0, 2):
		0: return 0.92
		2: return 1.045
		_: return 1.000


func set_ai_difficulty(new_diff: int) -> void:
	ai_difficulty = clampi(new_diff, 0, 2)
	var d_mult := difficulty_pace_mult(ai_difficulty)
	for c in cars:
		if not c.is_player and _base_ai_paces.has(c.car_id):
			c.ai_pace = clampf(float(_base_ai_paces[c.car_id]) * d_mult, 0.80, 1.045)


func setup_race(
	new_mode: int,
	saved_best_lap: float = 0.0,
	saved_ghost: Array = [],
	p_livery_id: int = -1,
	p_upgrades: Dictionary = {},
	p_paint_id: int = 0,
	p_underglow_id: int = 0,
	p_career_event_id: int = -1,
	p_fixed_rival_liveries: Array[int] = [],
	p_ai_difficulty: int = 1
) -> void:
	mode = clampi(new_mode, 0, Mode.CAREER)
	ai_difficulty = clampi(p_ai_difficulty, 0, 2)
	_base_ai_paces.clear()
	var diff_mult := difficulty_pace_mult(ai_difficulty)
	career_event_id = p_career_event_id if mode == Mode.CAREER else -1
	if p_livery_id >= 0:
		player_livery_id = posmod(p_livery_id, PixelArt3D.CAR_LIVERIES.size())
	if not p_upgrades.is_empty():
		player_upgrades = p_upgrades.duplicate()
	else:
		player_upgrades = {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0}
	player_paint_id = maxi(0, p_paint_id)
	player_underglow_id = maxi(0, p_underglow_id)

	cars.clear()
	frame_events.clear()

	# Configure default rules, then override from Gran Turismo Career Event definition if active
	event_format = CareerData.EventFormat.STANDARD_CUP
	total_laps = TOTAL_LAPS
	boss_name = ""
	target_medals.clear()
	rolling_start_kmh = 0.0
	elim_interval = 0.0
	elim_timer = 0.0
	elim_banner_timer = 0.0
	elim_banner_text = ""
	_elim_warn_sec = 4

	var ev: Dictionary = {}
	if mode == Mode.CAREER and career_event_id >= 0:
		ev = CareerData.get_event(career_event_id)
		event_format = int(ev.get("format", CareerData.EventFormat.STANDARD_CUP))
		total_laps = maxi(1, int(ev.get("laps", TOTAL_LAPS)))
		boss_name = str(ev.get("boss_name", ""))
		rolling_start_kmh = float(ev.get("rolling_kmh", 0.0))
		elim_interval = float(ev.get("elim_interval", 0.0))
		elim_timer = elim_interval
		if ev.get("targets") is Array:
			for tv in (ev["targets"] as Array):
				target_medals.append(float(tv))

	var solo := is_solo_format()
	countdown = 1.6 if (solo or rolling_start_kmh > 0.0) else 2.6
	race_started = false
	race_finished = false
	finish_banner_timer = 0.0
	_finished_counter = 0
	split_banner_timer = 0.0
	_cur_lap_sector_marks = [0.0, 0.0]

	best_ghost_frames = saved_ghost.duplicate()
	_cur_lap_ghost.clear()
	_ghost_tick_counter = 0
	ghost_active = false

	if solo:
		player = CarPhysics.new()
		player.car_id = 0
		player.apply_car_model(player_livery_id)
		player.is_player = true
		player.apply_upgrade_levels(player_upgrades, player_paint_id, player_underglow_id)
		player.best_lap_time = saved_best_lap
		if mode == Mode.TIME_TRIAL or (mode == Mode.CAREER and event_format == CareerData.EventFormat.TIME_ATTACK):
			var fly_kmh := snappedf(clampf((CarPhysics.BASE_TOP_SPEED + player._top_speed_bonus) * 3.6 * 0.78, 165.0, 238.0), 5.0)
			rolling_start_kmh = fly_kmh
			player.setup_rolling_start(track, 0.0, 0.0, fly_kmh)
		else:
			player.reset_on_grid(track, 0, 1)
		cars.append(player)
		_update_ghost_pose()
		return

	# Resolve AI rival spec (Career Event spec vs Legacy Career fallback vs Free-Play upgrade-matched spec)
	var r_levels := {"engine": 0, "aero": 0, "chassis": 0, "nitro": 0}
	var r_pace_scale := 1.0
	var r_target_base_pi := int(CarCatalog.get_car(player_livery_id)["base_pi"])
	if mode == Mode.CAREER:
		if not ev.is_empty():
			r_levels = (ev["rival_levels"] as Dictionary).duplicate()
			r_pace_scale = float(ev.get("rival_pace", 0.97))
			r_target_base_pi = int(ev.get("rival_base_pi", 540))
		elif track != null:
			var fb_spec := CareerData.get_career_rival_spec(track.track_id)
			r_levels = (fb_spec["levels"] as Dictionary).duplicate()
			r_pace_scale = float(fb_spec["pace_scale"])

	# 1V1 TOUGE / WANGAN BOSS DUEL (2-Car Grid!)
	if mode == Mode.CAREER and event_format == CareerData.EventFormat.TOUGE_DUEL:
		var boss_liv := posmod(int(ev.get("boss_livery", 4)), CarCatalog.CAR_COUNT)
		var boss_paint := int(ev.get("boss_paint", 1))
		if boss_liv == player_livery_id and boss_paint == player_paint_id:
			boss_paint = (boss_paint % 5) + 1
		var boss_ug := int(ev.get("boss_underglow", 5))

		var boss := CarPhysics.new()
		boss.car_id = 1
		boss.apply_car_model(boss_liv)
		boss.is_player = false
		var boss_base_pace := clampf(r_pace_scale, 0.88, 1.02)
		_base_ai_paces[boss.car_id] = boss_base_pace
		boss.ai_pace = clampf(boss_base_pace * diff_mult, 0.80, 1.045)
		boss.ai_preferred_lane = -1.8
		boss.ai_lane_offset = -1.8
		boss.apply_upgrade_levels(r_levels, boss_paint, boss_ug)
		boss.reset_on_grid(track, 0, 2)
		cars.append(boss)

		player = CarPhysics.new()
		player.car_id = 0
		player.apply_car_model(player_livery_id)
		player.is_player = true
		player.apply_upgrade_levels(player_upgrades, player_paint_id, player_underglow_id)
		player.best_lap_time = saved_best_lap
		player.reset_on_grid(track, 1, 2)
		cars.append(player)
		return

	# 6-CAR PACK / ONE-MAKE / ELIMINATION / OVERTAKE MISSION / ENDURANCE / CHAMPIONSHIP
	var rival_liveries: Array[int] = []
	var is_onemake := (mode == Mode.CAREER and event_format == CareerData.EventFormat.ONE_MAKE)
	var onemake_liv := player_livery_id
	if is_onemake and not ev.is_empty():
		var reg: Dictionary = ev.get("reg", {})
		if reg.has("req_livery"):
			onemake_liv = posmod(int(reg["req_livery"]), CarCatalog.CAR_COUNT)
		for _i in range(5):
			rival_liveries.append(onemake_liv)
	elif p_fixed_rival_liveries.size() >= 5:
		for i in range(5):
			rival_liveries.append(posmod(p_fixed_rival_liveries[i], CarCatalog.CAR_COUNT))
	else:
		rival_liveries = CarCatalog.pick_rival_car_ids_for_tier(player_livery_id, r_target_base_pi, 5, mode != Mode.CAREER)

	var onemake_paints: Array[int] = []
	if is_onemake:
		for pid in range(CareerData.PAINT_FINISHES.size()):
			if pid != player_paint_id:
				onemake_paints.append(pid)
		if onemake_paints.size() < 5:
			onemake_paints = [1, 2, 3, 4, 5]

	var ai_paces: Array[float] = [0.964, 0.942, 0.922, 0.902, 0.882]
	if mode == Mode.CAREER:
		ai_paces = [0.984, 0.965, 0.946, 0.927, 0.908]
	var ai_lanes: Array[float] = [-2.2, 1.8, -0.6, 2.6, -2.8]
	var lead_offs: Array = ev.get("lead_offsets", [148.0, 114.0, 82.0, 50.0, 22.0]) if not ev.is_empty() else []
	var player_car_spec := CarCatalog.get_car(player_livery_id)
	var player_base_spd := float(player_car_spec["base_top_speed"])
	var player_base_trq := float(player_car_spec["torque_mult"])
	var player_base_grp := float(player_car_spec["grip_mult"])

	for i in range(5):
		var ai := CarPhysics.new()
		ai.car_id = i + 1
		ai.apply_car_model(rival_liveries[i % rival_liveries.size()])
		ai.is_player = false
		# In Free-Play Arcade GP & Grand Prix Cup, class-balance rival powertrain/grip & match tuning stage envelope
		# around player's machine so stock AND Stage-4 Works builds enjoy competitive Arcade GP battles!
		if mode != Mode.CAREER:
			ai.base_top_speed = clampf(ai.base_top_speed, player_base_spd - 2.0, player_base_spd + 1.0)
			ai._car_torque_mult = clampf(ai._car_torque_mult, player_base_trq - 0.06, player_base_trq + 0.04)
			ai._car_grip_mult = clampf(ai._car_grip_mult, player_base_grp - 0.05, player_base_grp + 0.04)
			var drop := 0 if i < 2 else (1 if i < 4 else 2)
			var fp_lv := {
				"engine": maxi(0, int(player_upgrades.get("engine", 0)) - drop),
				"aero": maxi(0, int(player_upgrades.get("aero", 0)) - drop),
				"chassis": maxi(0, int(player_upgrades.get("chassis", 0)) - drop),
				"nitro": maxi(0, int(player_upgrades.get("nitro", 0)) - drop),
			}
			var fp_paint := ((i + 1) % CareerData.PAINT_FINISHES.size()) if int(fp_lv["aero"]) >= 3 else 0
			var fp_ug := ((i % 5) + 1) if int(fp_lv["nitro"]) >= 2 else 0
			ai.apply_upgrade_levels(fp_lv, fp_paint, fp_ug)
		var raw_ai_pace := clampf(ai_paces[i] * r_pace_scale, 0.82, 1.025)
		_base_ai_paces[ai.car_id] = raw_ai_pace
		ai.ai_pace = clampf(raw_ai_pace * diff_mult, 0.80, 1.045)
		ai.ai_preferred_lane = ai_lanes[i]
		ai.ai_lane_offset = ai_lanes[i]

		if mode == Mode.CAREER:
			var lead_r := r_levels.duplicate()
			if i >= 3 and int(lead_r["aero"]) > 0 and not is_onemake:
				lead_r["aero"] = maxi(0, int(lead_r["aero"]) - 1)
				lead_r["nitro"] = maxi(0, int(lead_r["nitro"]) - 1)
			var r_paint := onemake_paints[i % onemake_paints.size()] if is_onemake else ((i + 1) if int(lead_r["aero"]) >= 3 else 0)
			var r_ug := ((i % 5) + 1) if int(lead_r["nitro"]) >= 2 else 0
			ai.apply_upgrade_levels(lead_r, r_paint, r_ug)

		if event_format == CareerData.EventFormat.OVERTAKE_CHALLENGE and rolling_start_kmh > 0.0:
			var off_m := float(lead_offs[i]) if i < lead_offs.size() else (145.0 - float(i) * 30.0)
			ai.setup_rolling_start(track, off_m, ai_lanes[i], rolling_start_kmh * 0.90)
		else:
			ai.reset_on_grid(track, i, 6)
		cars.append(ai)

	player = CarPhysics.new()
	player.car_id = 0
	player.apply_car_model(player_livery_id)
	player.is_player = true
	player.apply_upgrade_levels(player_upgrades, player_paint_id, player_underglow_id)
	player.best_lap_time = saved_best_lap
	if event_format == CareerData.EventFormat.OVERTAKE_CHALLENGE and rolling_start_kmh > 0.0:
		player.setup_rolling_start(track, -8.0, 1.8, rolling_start_kmh)
	else:
		player.reset_on_grid(track, 5, 6)
	cars.append(player)


func step_tick(steer: float, throttle: float, brake: float, drift_btn: bool) -> void:
	if split_banner_timer > 0.0:
		split_banner_timer = maxf(0.0, split_banner_timer - FIXED_DT)
	if elim_banner_timer > 0.0:
		elim_banner_timer = maxf(0.0, elim_banner_timer - FIXED_DT)
	if race_finished:
		finish_banner_timer += FIXED_DT

	# 1. Starting Grid Lights Countdown (3.. 2.. 1.. GO!)
	if not race_started:
		var prev_sec := ceili(countdown)
		countdown = maxf(0.0, countdown - FIXED_DT)
		var new_sec := ceili(countdown)
		if new_sec != prev_sec and new_sec > 0:
			frame_events.append({"type": "countdown_beep", "num": new_sec})
		if countdown <= 0.0:
			race_started = true
			frame_events.append({"type": "countdown_go"})

	# 2. Apply Player Inputs (or AI Post-Finish / Post-Elimination Coast!)
	if not player.finished and not player.eliminated:
		player.steer_input = steer
		player.throttle_input = throttle
		player.brake_input = brake
		player.drift_input = drift_btn
	elif player.eliminated:
		player.steer_input = 0.0
		player.throttle_input = 0.0
		player.brake_input = 0.65
		player.drift_input = false
	else:
		_drive_ai_controller(player, 0.88)

	# 3. Drive AI Rivals + Compute Slipstream Aerodynamic Tow
	for c in cars:
		if not c.is_player:
			_drive_ai_controller(c, c.ai_pace)

	_update_slipstream_drafting()

	# 4. Step All Vehicle Physics at 120 Hz
	for c in cars:
		var ev := c.step(FIXED_DT, track, race_started)
		if c.is_player:
			_handle_player_events(ev)
		elif not c.eliminated and bool(ev["lap_completed"]) and c.lap > total_laps and not c.finished:
			c.finished = true
			_finished_counter += 1
			c.finish_place = _finished_counter

	# 5. Periodic Knockout Eliminator Countdown (Career Elimination Events!)
	if race_started and not race_finished and mode == Mode.CAREER and event_format == CareerData.EventFormat.ELIMINATION and elim_interval > 0.0:
		_step_elimination_knockout()

	# 6. Clean Bumper-to-Bumper Car-to-Car Separations (skipping eliminated cars)
	if cars.size() > 1:
		_resolve_car_collisions()

	# 7. Ghost Car Recording & Playback
	if race_started and not player.finished and not player.eliminated:
		_ghost_tick_counter += 1
		if _ghost_tick_counter >= GHOST_SAMPLE_STEP:
			_ghost_tick_counter = 0
			if _cur_lap_ghost.size() < 2400:
				_cur_lap_ghost.append([
					snappedf(player.s, 0.01),
					snappedf(player.lateral, 0.01),
					snappedf(player.rel_yaw + player.drift_slip, 0.002),
				])
	_update_ghost_pose()


func _step_elimination_knockout() -> void:
	if _finished_counter > 0:
		return
	var active: Array[CarPhysics] = []
	for c in cars:
		if not c.eliminated:
			active.append(c)
	if active.size() <= 1:
		return

	elim_timer = maxf(0.0, elim_timer - FIXED_DT)
	var cur_sec := ceili(elim_timer)
	if elim_timer <= 3.0 and cur_sec < _elim_warn_sec and cur_sec > 0:
		_elim_warn_sec = cur_sec
		frame_events.append({"type": "elim_tick", "sec": cur_sec})

	if elim_timer > 0.0:
		return

	# Find last-place active car (lowest total_distance among non-finished cars)
	var victim: CarPhysics = null
	for c in active:
		if c.finished:
			continue
		if victim == null or c.total_distance < victim.total_distance:
			victim = c
	if victim == null:
		return

	var ko_place := active.size()
	victim.eliminated = true
	victim.finished = true
	victim.finish_place = ko_place

	var v_liv: Dictionary = PixelArt3D.CAR_LIVERIES[victim.livery_id % PixelArt3D.CAR_LIVERIES.size()]
	frame_events.append({"type": "elimination_ko", "is_player": victim.is_player, "place": ko_place})

	if victim.is_player:
		elim_banner_text = "KNOCKED OUT IN %s PLACE!" % RaceHud.place_label(ko_place)
		elim_banner_timer = 3.2
		race_finished = true
		finish_banner_timer = 0.0
		frame_events.append({"type": "race_finish", "place": ko_place})
		return

	var remaining := active.size() - 1
	if remaining <= 1 and not player.finished:
		# Player outlasted every rival on track!
		player.finished = true
		player.finish_place = 1
		race_finished = true
		finish_banner_timer = 0.0
		elim_banner_text = "LAST MACHINE STANDING — 1ST PLACE!!"
		elim_banner_timer = 3.5
		frame_events.append({"type": "race_finish", "place": 1})
		return

	elim_banner_text = "ELIMINATED: #%s %s  (%d REMAIN)" % [str(v_liv["num"]), str(v_liv["name"]), remaining]
	elim_banner_timer = 2.6
	elim_timer = elim_interval
	_elim_warn_sec = 4


func _handle_player_events(ev: Dictionary) -> void:
	if bool(ev["upshift"]):
		frame_events.append({"type": "upshift"})
	var bst := int(ev["boost_release"])
	if bst > 0:
		frame_events.append({"type": "boost", "tier": bst})
	var wh := float(ev["wall_hit"])
	if wh > 0.05:
		frame_events.append({"type": "wall_hit", "strength": wh})

	var split_idx := int(ev["sector_split"])
	if split_idx >= 0 and split_idx < 2:
		var sec_time := player.current_lap_time if split_idx == 0 else (player.current_lap_time - _cur_lap_sector_marks[0])
		_cur_lap_sector_marks[split_idx] = player.current_lap_time
		if best_sector_times[split_idx] > 0.0:
			split_delta_sec = sec_time - best_sector_times[split_idx]
			split_label = "S%d %s%.2fS" % [split_idx + 1, "+" if split_delta_sec >= 0.0 else "", split_delta_sec]
			split_banner_timer = 2.2
		if best_sector_times[split_idx] <= 0.0 or sec_time < best_sector_times[split_idx]:
			best_sector_times[split_idx] = sec_time

	if bool(ev["lap_completed"]):
		var s3_time := player.last_lap_time - _cur_lap_sector_marks[1]
		if best_sector_times[2] <= 0.0 or (s3_time > 1.0 and s3_time < best_sector_times[2]):
			best_sector_times[2] = s3_time
		_cur_lap_sector_marks = [0.0, 0.0]

		# Save ghost if this completed lap set a new personal best!
		if absf(player.last_lap_time - player.best_lap_time) < 0.001 and _cur_lap_ghost.size() > 40:
			best_ghost_frames = _cur_lap_ghost.duplicate()
		_cur_lap_ghost.clear()
		_ghost_tick_counter = 0

		if player.lap > total_laps and not player.finished:
			# Bank any active final-corner drift points across the finish line!
			if player.is_drifting and player.active_drift_points > 0.0:
				player.drift_score += roundi(player.active_drift_points)
				player.active_drift_points = 0.0
				player.is_drifting = false

			player.finished = true
			if mode == Mode.CAREER and (event_format == CareerData.EventFormat.TIME_ATTACK or event_format == CareerData.EventFormat.DRIFT_SHOWDOWN):
				var medal_rk := get_live_medal_rank()
				player.finish_place = medal_rk if medal_rk > 0 else 4
			else:
				_finished_counter += 1
				player.finish_place = _finished_counter
			race_finished = true
			finish_banner_timer = 0.0
			frame_events.append({"type": "race_finish", "place": player.finish_place})
		else:
			frame_events.append({"type": "lap_complete", "lap": player.lap, "time": player.last_lap_time})


func _drive_ai_controller(c: CarPhysics, base_pace: float) -> void:
	var look_near := track.sample_at_s(c.s + maxf(14.0, c.speed * 0.47))
	var look_far := track.sample_at_s(c.s + maxf(34.0, c.speed * 0.95))
	var curv_near := float(look_near["curvature"])
	var curv_far := float(look_far["curvature"])
	var hw := float(look_near["half_width"])

	if c.eliminated:
		var park_side := 1.0 if c.lateral >= 0.0 else -1.0
		var park_lat := park_side * (hw + TrackData.APRON_EXTRA - 1.35)
		c.steer_input = clampf((park_lat - c.lateral) * 0.14 - c.rel_yaw * 2.0, -0.75, 0.75)
		c.throttle_input = 0.0
		c.brake_input = 0.65 if c.speed > 0.5 else 1.0
		c.drift_input = false
		return

	# Shift toward inside apex (+hw for right turn curv > 0, -hw for left turn curv < 0)
	var apex_target := clampf(curv_near * 290.0, -1.0, 1.0) * (hw - 2.8)
	var blended_lane := lerpf(c.ai_preferred_lane, apex_target, clampf(absf(curv_near) * 110.0, 0.0, 0.92))

	# Traffic Awareness & Slipstream Overtaking: detect slower car / braking player ahead & pull out to pass!
	var blocker: CarPhysics = null
	var blocker_ds := 999.0
	if not c.is_player:
		for other in cars:
			if other == c or other.eliminated:
				continue
			var ahead_ds := fposmod(other.s - c.s, track.total_length)
			if ahead_ds > 0.35 and ahead_ds < 24.0 and ahead_ds < blocker_ds:
				if absf(other.lateral - c.lateral) < 2.40:
					blocker = other
					blocker_ds = ahead_ds

	if blocker != null and c.speed > blocker.speed - 2.5:
		var safe_edge := maxf(2.0, hw - 1.35)
		var left_cand := clampf(blocker.lateral - 3.0, -safe_edge, safe_edge)
		var right_cand := clampf(blocker.lateral + 3.0, -safe_edge, safe_edge)
		var left_room := absf(left_cand - blocker.lateral)
		var right_room := absf(right_cand - blocker.lateral)
		var pass_lane := right_cand if (right_room > left_room + 0.25 or (absf(right_room - left_room) <= 0.25 and c.ai_preferred_lane >= 0.0)) else left_cand
		blended_lane = lerpf(blended_lane, pass_lane, 0.88)

	c.ai_lane_offset = lerpf(c.ai_lane_offset, blended_lane, FIXED_DT * (4.6 if blocker != null else 2.4))

	var lat_err := c.ai_lane_offset - c.lateral
	var desired_yaw := clampf(lat_err * 0.075, -0.48, 0.48) + curv_near * 5.2
	c.steer_input = clampf((desired_yaw - c.rel_yaw) * 2.6, -1.0, 1.0)

	# Mild arcade rubber-banding in standard pack races (disabled in Rolling Overtake Missions so pacing is pure!)
	var pace := base_pace
	if event_format != CareerData.EventFormat.OVERTAKE_CHALLENGE and player != null and not c.is_player and not player.finished:
		var gap := player.total_distance - c.total_distance
		var max_rb_pace := 1.045 if ai_difficulty == 2 else (0.985 if ai_difficulty == 0 else 1.02)
		pace = clampf(base_pace + clampf(gap * 0.00030, -0.018, 0.040), 0.80, max_rb_pace)

	var max_corner_k := maxf(absf(curv_near), absf(curv_far) * 0.92)
	var ai_top := (CarPhysics.BASE_TOP_SPEED + c._top_speed_bonus + 4.0) * pace
	var safe_spd := ai_top
	if max_corner_k > 0.0035:
		var ai_lat_g := 23.5 * c._aero_grip_mult
		safe_spd = minf(safe_spd, sqrt(ai_lat_g / max_corner_k) * pace)

	# Modulate speed if still boxed in directly behind a slower car so AI doesn't plow blindly like a train!
	if blocker != null and blocker_ds < 9.0 and absf(blocker.lateral - c.lateral) < 1.65:
		safe_spd = minf(safe_spd, maxf(12.0, blocker.speed - 0.8))

	if c.speed > safe_spd + 3.5:
		c.throttle_input = 0.0
		c.brake_input = clampf((c.speed - safe_spd) * 0.09, 0.15, 0.88)
	elif c.speed > safe_spd:
		c.throttle_input = 0.35
		c.brake_input = 0.0
	else:
		c.throttle_input = minf(pace, 1.0)
		c.brake_input = 0.0

	# Ridge-Racer Flair: Track-adaptive curvature threshold so AI rivals power-slide signature hairpins on all 12 circuits!
	# Pro drivers start the slide earlier to build boost on the exit.
	var slide_enter_k := clampf(track.peak_curvature * 0.80, 0.028, 0.058)
	if ai_difficulty == 2:
		slide_enter_k *= 0.80
	var slide_exit_k := slide_enter_k * 0.55
	var want_ai_slide := (not c.is_player) and (blocker == null) and (c.surface == CarPhysics.SURFACE_TARMAC) and (c.speed > 27.0) and (absf(curv_near) > slide_enter_k)
	if c.is_drifting:
		if absf(curv_near) < slide_exit_k or c.surface == CarPhysics.SURFACE_OFFTRACK or (c.get_drift_tier() >= 2 and absf(curv_near) < slide_enter_k * 0.82):
			c.drift_input = false
			c.steer_input = -c.drift_dir * 0.72 # Clean counter-steer straightening to release Drift-Nitro!
		else:
			c.drift_input = true
			var yaw_err_d := desired_yaw - c.rel_yaw
			var steer_into := clampf(yaw_err_d * c.drift_dir * 2.8, -0.45, 0.92)
			c.steer_input = clampf(c.drift_dir * steer_into, -1.0, 1.0)
	else:
		c.drift_input = want_ai_slide
		if want_ai_slide:
			c.steer_input = signf(curv_near) * 0.76


func _update_slipstream_drafting() -> void:
	for i in range(cars.size()):
		var follower := cars[i]
		if follower.eliminated:
			follower.slipstream_level = 0.0
			continue
		var in_draft := false
		if follower.speed > 32.0:
			for j in range(cars.size()):
				if i == j or cars[j].eliminated:
					continue
				var leader := cars[j]
				var ahead_ds := fposmod(leader.s - follower.s, track.total_length)
				if ahead_ds > 4.2 and ahead_ds < 29.0 and absf(leader.lateral - follower.lateral) < 2.25:
					in_draft = true
					break
		var target_draft := 1.0 if in_draft else 0.0
		follower.slipstream_level = move_toward(follower.slipstream_level, target_draft, FIXED_DT * (0.95 if in_draft else 1.4))


func _resolve_car_collisions() -> void:
	var n := cars.size()
	for i in range(n):
		if cars[i].eliminated:
			continue
		for j in range(i + 1, n):
			if cars[j].eliminated:
				continue
			var a := cars[i]
			var b := cars[j]
			var ds := a.s - b.s
			if ds > track.total_length * 0.5:
				ds -= track.total_length
			elif ds < -track.total_length * 0.5:
				ds += track.total_length

			var dlat := a.lateral - b.lateral
			if absf(ds) < 4.15 and absf(dlat) < 1.92:
				var pen_s := 4.15 - absf(ds)
				var pen_lat := 1.92 - absf(dlat)
				if pen_lat < pen_s:
					var push_dir := 1.0 if dlat >= 0.0 else -1.0
					var wall_a := float(track.sample_at_s(a.s)["half_width"]) + TrackData.APRON_EXTRA - 1.05
					var wall_b := float(track.sample_at_s(b.s)["half_width"]) + TrackData.APRON_EXTRA - 1.05
					a.lateral = clampf(a.lateral + push_dir * pen_lat * 0.52, -wall_a, wall_a)
					b.lateral = clampf(b.lateral - push_dir * pen_lat * 0.52, -wall_b, wall_b)
					var rel_lat := (sin(a.rel_yaw) * a.speed - sin(b.rel_yaw) * b.speed)
					a.rel_yaw += push_dir * 0.04
					b.rel_yaw -= push_dir * 0.04
					var bump := clampf(absf(rel_lat) * 0.08 + 0.25, 0.2, 0.85)
					a.bump_impulse = maxf(a.bump_impulse, bump)
					b.bump_impulse = maxf(b.bump_impulse, bump)
					if (a.is_player or b.is_player) and a._bump_sfx_cd <= 0.0 and b._bump_sfx_cd <= 0.0:
						a._bump_sfx_cd = 0.26
						b._bump_sfx_cd = 0.26
						frame_events.append({"type": "car_bump", "strength": bump})
				else:
					var leader := a if ds >= 0.0 else b
					var trailer := b if ds >= 0.0 else a
					var ev_lead := leader.apply_collision_shift_s(pen_s * 0.5, track)
					trailer.apply_collision_shift_s(-pen_s * 0.5, track)
					if leader.is_player:
						_handle_player_events(ev_lead)
					elif not leader.eliminated and bool(ev_lead["lap_completed"]) and leader.lap > total_laps and not leader.finished:
						leader.finished = true
						_finished_counter += 1
						leader.finish_place = _finished_counter
					if trailer.speed > leader.speed:
						var impact_dv := trailer.speed - leader.speed
						# Separate with low restitution. Scale feedback with closing speed.
						var impulse := impact_dv * 0.56
						leader.speed += impulse
						trailer.speed -= impulse
						var strength := clampf(impact_dv / 18.0, 0.0, 1.0)
						leader.bump_impulse = maxf(leader.bump_impulse, strength)
						trailer.bump_impulse = maxf(trailer.bump_impulse, strength)
						if strength > 0.10 and (a.is_player or b.is_player) and a._bump_sfx_cd <= 0.0 and b._bump_sfx_cd <= 0.0:
							a._bump_sfx_cd = 0.26
							b._bump_sfx_cd = 0.26
							frame_events.append({"type": "car_bump", "strength": strength})


func _update_ghost_pose() -> void:
	if not uses_ghost_car() or best_ghost_frames.size() < 4 or player == null:
		ghost_active = false
		return
	ghost_active = true
	var frame_f := player.current_lap_time / (FIXED_DT * float(GHOST_SAMPLE_STEP))
	var idx0 := clampi(int(floorf(frame_f)), 0, best_ghost_frames.size() - 1)
	var idx1 := mini(idx0 + 1, best_ghost_frames.size() - 1)
	var frac := clampf(frame_f - float(idx0), 0.0, 1.0)

	var f0: Array = best_ghost_frames[idx0]
	var f1: Array = best_ghost_frames[idx1]
	var gs0 := float(f0[0]); var gs1 := float(f1[0])
	if gs1 - gs0 < -track.total_length * 0.5:
		gs1 += track.total_length
	var gs := track.wrap_s(lerpf(gs0, gs1, frac))
	var glat := lerpf(float(f0[1]), float(f1[1]), frac)
	var gyaw := lerp_angle(float(f0[2]), float(f1[2]), frac)

	var smp := track.sample_at_s(gs)
	var tf: Vector3 = smp["forward"]
	var tr: Vector3 = smp["right"]
	var tn: Vector3 = smp["normal"]
	ghost_pos = (smp["pos"] as Vector3) + tr * glat
	ghost_basis = Basis(tr, tn, -tf).orthonormalized() * Basis(Vector3.UP, -gyaw)


func get_player_place() -> int:
	if player == null:
		return 1
	if player.finished and player.finish_place > 0:
		return player.finish_place
	if is_solo_format():
		var mr := get_live_medal_rank()
		return mr if mr > 0 else 1
	var place := 1
	for c in cars:
		if c == player or c.eliminated:
			continue
		if c.finished:
			place += 1
		elif c.total_distance > player.total_distance:
			place += 1
	return place


func get_ordered_standings() -> Array[CarPhysics]:
	var ordered: Array[CarPhysics] = cars.duplicate()
	ordered.sort_custom(func(a: CarPhysics, b: CarPhysics) -> bool:
		var a_fin := a.finished and not a.eliminated
		var b_fin := b.finished and not b.eliminated
		if a_fin and b_fin:
			return a.finish_place < b.finish_place
		if a_fin != b_fin:
			return a_fin
		if a.eliminated != b.eliminated:
			return not a.eliminated
		if a.eliminated and b.eliminated:
			return a.finish_place < b.finish_place
		return a.total_distance > b.total_distance
	)
	return ordered


func get_results_classification() -> Array[Dictionary]:
	var ordered := get_ordered_standings()
	var out: Array[Dictionary] = []
	if ordered.is_empty():
		return out
	var w := ordered[0]
	var finish_dist := float(maxi(1, total_laps)) * track.total_length
	var w_time := w.total_race_time
	if not w.finished or w_time <= 0.0:
		var p_ref := player.total_race_time if player != null else w.total_race_time
		var w_rem := maxf(0.0, finish_dist - w.total_distance) / maxf(30.0, w.speed)
		w_time = maxf(0.05, p_ref - w_rem) if (player != null and player != w and w.total_distance > player.total_distance) else maxf(0.05, p_ref)

	for idx in range(ordered.size()):
		var c := ordered[idx]
		var gap_str := ""
		if c.eliminated:
			var ko_p := c.finish_place if c.finish_place > 0 else (idx + 1)
			gap_str = "KO (%s)" % RaceHud.place_label(ko_p)
		elif idx == 0:
			gap_str = RaceHud.format_time(w_time)
		else:
			var gap_sec := 0.0
			if c.finished and w.finished and c.total_race_time >= w_time:
				gap_sec = c.total_race_time - w_time
			else:
				var dist_behind := maxf(0.10, w.total_distance - c.total_distance)
				var ref_v := clampf((maxf(28.0, w.speed) + maxf(28.0, c.speed)) * 0.5, 30.0, 72.0)
				gap_sec = dist_behind / ref_v
				if w.finished and not c.finished and player != null and player.finished:
					gap_sec = maxf(gap_sec, (player.total_race_time - w_time) + (maxf(0.0, player.total_distance - c.total_distance) / ref_v))
			gap_str = "+%.2fS" % maxf(0.02, gap_sec)

		var c_pi := int(CareerData.compute_stats({
			"engine": c.upg_engine, "aero": c.upg_aero,
			"chassis": c.upg_chassis, "nitro": c.upg_nitro,
		}, c.livery_id)["pi"])
		out.append({
			"place": idx + 1,
			"car_id": c.car_id,
			"livery_id": c.livery_id,
			"paint_id": c.paint_id,
			"is_player": c.is_player,
			"eliminated": c.eliminated,
			"pi": c_pi,
			"time_or_gap": gap_str,
		})
	return out


func snapshot() -> Dictionary:
	var car_snaps: Array = []
	for c in cars:
		car_snaps.append(c.snapshot())
	return {
		"track_id": track.track_id if track != null else 0,
		"mode": mode,
		"aid": ai_difficulty,
		"ceid": career_event_id,
		"etmr": elim_timer,
		"pliv": player_livery_id,
		"pupg": player_upgrades.duplicate(),
		"ppid": player_paint_id,
		"puid": player_underglow_id,
		"cd": countdown,
		"started": race_started,
		"finished": race_finished,
		"fc": _finished_counter,
		"cars": car_snaps,
		"bst": best_sector_times,
		"csm": _cur_lap_sector_marks,
		"clg": _cur_lap_ghost.duplicate(true),
		"gtc": _ghost_tick_counter,
	}


func restore(data: Dictionary, saved_best_lap: float, saved_ghost: Array, p_fixed_rival_liveries: Array[int] = []) -> bool:
	if not data.has("cars") or not data.has("mode"):
		return false
	var pliv := int(data.get("pliv", player_livery_id))
	var pupg: Dictionary = data.get("pupg", player_upgrades) if (data.get("pupg") is Dictionary) else player_upgrades
	var ppid := int(data.get("ppid", player_paint_id))
	var puid := int(data.get("puid", player_underglow_id))
	var ceid := int(data.get("ceid", -1))
	var aid := int(data.get("aid", ai_difficulty))
	setup_race(int(data["mode"]), saved_best_lap, saved_ghost, pliv, pupg, ppid, puid, ceid, p_fixed_rival_liveries, aid)
	if data.has("etmr"):
		elim_timer = float(data["etmr"])
	countdown = float(data.get("cd", 0.0))
	race_started = bool(data.get("started", true))
	race_finished = bool(data.get("finished", false))
	_finished_counter = int(data.get("fc", 0))

	var car_snaps: Array = data["cars"]
	if car_snaps.size() != cars.size():
		return false
	for i in range(cars.size()):
		if car_snaps[i] is Dictionary:
			cars[i].restore(car_snaps[i], track)
	if data.has("bst") and data["bst"] is Array and (data["bst"] as Array).size() == 3:
		for k in range(3):
			best_sector_times[k] = float(data["bst"][k])
	if data.has("csm") and data["csm"] is Array and (data["csm"] as Array).size() == 2:
		for k in range(2):
			_cur_lap_sector_marks[k] = float(data["csm"][k])
	if data.get("clg") is Array:
		_cur_lap_ghost = (data["clg"] as Array).duplicate(true)
	_ghost_tick_counter = maxi(0, int(data.get("gtc", 0)))
	_update_ghost_pose()
	return true
