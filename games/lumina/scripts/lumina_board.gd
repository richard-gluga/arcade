class_name LuminaBoard
extends RefCounted

## Modern falling-prism puzzle engine with 7-Bag randomizer, Super Rotation System (SRS),
## 3-corner T-Spin & Mini T-Spin detection, 15-move Lock Delay, smooth row-collapse
## animation offsets, and Flow State / Overdrive momentum mechanics.

signal piece_moved(direction: int)
signal piece_rotated(clockwise: bool, kick_index: int)
signal piece_soft_dropped()
signal piece_hard_dropped(from_y: int, to_y: int, piece_type: int, cells: Array)
signal piece_held(piece_type: int)
signal piece_locked(piece_type: int, locked_cells: Array)
signal spawn_resolved()
signal lines_cleared(event: Dictionary)
signal flow_overdrive_started(duration: float)
signal flow_overdrive_ended()
signal level_changed(new_level: int)
signal tournament_stage_cleared(stage_num: int, stage_seconds: float, stage_lines: int, bonus_points: int)
signal tournament_victory_triggered(total_score: int, total_seconds: float)
signal blitz_finished(final_score: int)
signal zen_harmony_wave(purified_cells: Array)
signal game_over_triggered()

const COLS: int = 10
const VISIBLE_ROWS: int = 20
const BUFFER_ROWS: int = 4
const TOTAL_ROWS: int = 24

const LOCK_DELAY_SEC: float = 0.50
const MAX_LOCK_RESETS: int = 15
const BLITZ_DURATION_SEC: float = 180.0
const SCORE_STEPS := [5000, 20000, 50000, 100000]
const STREAK_CAP := 5

# Board grid stores PieceType (-1 for empty, 0..6 for occupied cell color/type)
var grid: Array = []
# Visual vertical pixel/cell drop animation offset per row (in cell units, decays smoothly to 0)
var row_drop_offsets: PackedFloat32Array = PackedFloat32Array()
# Recent lock flash intensity per cell (0..1)
var lock_flash_grid: Array = []

var active_type: int = TetrominoData.PieceType.NONE
var active_pos: Vector2i = Vector2i(3, 2)
var active_rot: int = 0

var hold_type: int = TetrominoData.PieceType.NONE
var hold_used_this_turn: bool = false

var next_queue: Array[int] = []
var _bag: Array[int] = []
var _rng: RandomNumberGenerator = RandomNumberGenerator.new()

# Mode, stats & scoring
var game_mode: int = PlayerProfile.GameMode.TOURNAMENT
var score: int = 0
var lines: int = 0
var start_level: int = 1
var level: int = 1
var stage_lines_progress: int = 0
var stage_lines_target: int = 10
var stage_elapsed_sec: float = 0.0
var run_elapsed_sec: float = 0.0
var blitz_time_left: float = BLITZ_DURATION_SEC
var tournament_victory_lap: bool = false
var combo: int = -1
var back_to_back: int = 0
var best_streak := 0
var quads := 0
var is_game_over: bool = false

# Flow State & Overdrive ("Zone") mechanics
var flow_index: float = 0.18     # 0.0 .. 1.0 drives adaptive music stems & background intensity
var flow_charge: float = 0.0     # 0.0 .. 1.0 resource meter for Flow Overdrive
var overdrive_active: bool = false
var overdrive_timer: float = 0.0
var overdrive_duration: float = 10.0
var overdrive_lines_cleared: int = 0

# Gravity & lock delay state
var _fall_accum: float = 0.0
var _lock_timer: float = 0.0
var _lock_resets: int = 0
var _lowest_y_reached: int = 0
var _last_action_was_rotation: bool = false
var _last_kick_index: int = 0
var spawn_pop_anim: float = 0.0
var queue_slide_anim: float = 0.0


func _init(seed_val: int = 0) -> void:
	if seed_val != 0:
		_rng.seed = seed_val
	else:
		_rng.randomize()
	reset()


static func get_tournament_stage_target(stage_num: int) -> int:
	# Stage 1 = 10 lines, Stage 2 = 12 lines ... Stage 10 = 28 lines
	return 10 + maxi(0, stage_num - 1) * 2


func score_tier() -> int:
	return SCORE_STEPS.bsearch(score, false)


func score_multiplier() -> float:
	return 1.0 + .25 * score_tier()


# Old saves count links between clears, starting at -1 before the first clear.
func clear_streak() -> int:
	return combo + 1


func streak_multiplier(next_clear := false) -> float:
	return 1.0 + .5 * clampi(combo + int(next_clear), 0, STREAK_CAP - 1)


func concert_energy() -> float:
	# Keep headroom for streaks even once all five Flow stems are playing.
	var links := clampi(combo, 0, STREAK_CAP - 1)
	return minf(1., .10 * score_tier() + .18 * links + (.12 if back_to_back > 1 else 0.))


func reset(starting_level: int = 1, mode: int = PlayerProfile.GameMode.TOURNAMENT) -> void:
	game_mode = mode
	start_level = clampi(starting_level, 1, 20)
	grid.clear()
	lock_flash_grid.clear()
	row_drop_offsets.resize(TOTAL_ROWS)
	for r in range(TOTAL_ROWS):
		var row := []
		var flash_row := []
		row.resize(COLS)
		flash_row.resize(COLS)
		row.fill(TetrominoData.PieceType.NONE)
		flash_row.fill(0.0)
		grid.append(row)
		lock_flash_grid.append(flash_row)
		row_drop_offsets[r] = 0.0

	_bag.clear()
	next_queue.clear()
	_refill_queue()

	hold_type = TetrominoData.PieceType.NONE
	hold_used_this_turn = false
	score = 0
	lines = 0
	level = start_level
	stage_lines_progress = 0
	stage_lines_target = get_tournament_stage_target(level) if game_mode == PlayerProfile.GameMode.TOURNAMENT else 10
	stage_elapsed_sec = 0.0
	run_elapsed_sec = 0.0
	blitz_time_left = BLITZ_DURATION_SEC
	tournament_victory_lap = false
	combo = -1
	back_to_back = 0
	best_streak = 0
	quads = 0
	is_game_over = false

	flow_index = 0.20
	flow_charge = 0.25
	overdrive_active = false
	overdrive_timer = 0.0
	overdrive_lines_cleared = 0

	_spawn_next_piece()
	spawn_pop_anim = 0.0
	queue_slide_anim = 0.0


func step(delta: float, soft_dropping: bool) -> void:
	if is_game_over:
		return

	stage_elapsed_sec += delta
	run_elapsed_sec += delta
	if game_mode == PlayerProfile.GameMode.BLITZ:
		blitz_time_left = maxf(0.0, blitz_time_left - delta)
		if blitz_time_left <= 0.0:
			is_game_over = true
			blitz_finished.emit(score)
			return

	# Decay visual animations
	spawn_pop_anim = move_toward(spawn_pop_anim, 0.0, delta * 5.5)
	queue_slide_anim = move_toward(queue_slide_anim, 0.0, delta * 6.0)
	for r in range(TOTAL_ROWS):
		if row_drop_offsets[r] > 0.0001:
			row_drop_offsets[r] = move_toward(row_drop_offsets[r], 0.0, delta * (14.0 + row_drop_offsets[r] * 6.0))
		var frow: Array = lock_flash_grid[r]
		for c in range(COLS):
			var fv: float = float(frow[c])
			if fv > 0.0:
				frow[c] = maxf(0.0, fv - delta * 3.2)

	# Flow decay & Overdrive timer
	if overdrive_active:
		overdrive_timer -= delta
		flow_index = move_toward(flow_index, 1.0, delta * 0.8)
		if overdrive_timer <= 0.0:
			overdrive_active = false
			overdrive_timer = 0.0
			flow_overdrive_ended.emit()
	else:
		# Gentle breathing decay keeps player comfortably in flow without harsh drops
		var floor_flow := clampf(0.14 + float(level - 1) * 0.025, 0.14, 0.42)
		if flow_index > floor_flow:
			flow_index = maxf(floor_flow, flow_index - delta * 0.017)

	# Gravity calculation (Guideline curve, slowed during Flow Overdrive, relaxed in Zen)
	var grav_interval := get_gravity_interval()
	if game_mode == PlayerProfile.GameMode.ZEN:
		grav_interval = maxf(grav_interval, 0.34)
	if overdrive_active:
		grav_interval *= 2.6
	if soft_dropping:
		grav_interval = minf(grav_interval, 0.038)
		# A partially elapsed slow gravity step earns at most one immediate
		# row when Down is pressed. Never replay it as dozens of soft drops.
		if _fall_accum >= grav_interval:
			_fall_accum = maxf(0., grav_interval - delta)

	_fall_accum += delta
	while _fall_accum >= grav_interval:
		_fall_accum -= grav_interval
		if _try_move(Vector2i(0, 1), false):
			if soft_dropping:
				score += 1
				piece_soft_dropped.emit()
		else:
			_fall_accum = 0.0
			break

	# Grounded Lock Delay check
	if is_active_grounded():
		_lock_timer += delta
		if _lock_timer >= LOCK_DELAY_SEC:
			_lock_active_piece()
	else:
		_lock_timer = 0.0


func get_gravity_interval() -> float:
	# Standard exponential arcade fall-speed curve: (0.8 - ((level - 1) * 0.007))^(level - 1)
	var lv := clampi(level, 1, 20)
	var base := pow(0.8 - float(lv - 1) * 0.007, float(lv - 1))
	return clampf(base, 0.016, 0.85)


func get_lock_progress() -> float:
	if not is_active_grounded():
		return 0.0
	return clampf(_lock_timer / LOCK_DELAY_SEC, 0.0, 1.0)


func move_horizontal(dir: int) -> bool:
	if is_game_over or active_type == TetrominoData.PieceType.NONE:
		return false
	if _try_move(Vector2i(dir, 0), true):
		_last_action_was_rotation = false
		piece_moved.emit(dir)
		return true
	return false


func rotate_piece(rot_delta: int) -> bool:
	if is_game_over or active_type == TetrominoData.PieceType.NONE:
		return false
	var target_rot := posmod(active_rot + rot_delta, 4)
	var kicks := TetrominoData.get_kicks(active_type, active_rot, target_rot)
	for k_idx in range(kicks.size()):
		var offset: Vector2i = kicks[k_idx]
		var candidate_pos := active_pos + offset
		if is_valid_position(active_type, candidate_pos, target_rot):
			active_pos = candidate_pos
			active_rot = target_rot
			_last_action_was_rotation = true
			_last_kick_index = k_idx
			_on_active_adjusted()
			piece_rotated.emit(rot_delta > 0, k_idx)
			return true
	return false


func hard_drop() -> int:
	if is_game_over or active_type == TetrominoData.PieceType.NONE:
		return 0
	var start_y := active_pos.y
	var dropped := 0
	while is_valid_position(active_type, active_pos + Vector2i(0, 1), active_rot):
		active_pos.y += 1
		dropped += 1
	if dropped > 0:
		_last_action_was_rotation = false
		score += dropped * 2
	var world_cells := get_active_world_cells()
	piece_hard_dropped.emit(start_y, active_pos.y, active_type, world_cells)
	_lock_active_piece()
	return dropped


func hold() -> bool:
	if is_game_over or hold_used_this_turn or active_type == TetrominoData.PieceType.NONE:
		return false
	hold_used_this_turn = true
	var prev_hold := hold_type
	hold_type = active_type
	piece_held.emit(hold_type)
	if prev_hold == TetrominoData.PieceType.NONE:
		_spawn_next_piece()
	else:
		_spawn_specific_piece(prev_hold)
	return true


func activate_flow_overdrive() -> bool:
	if is_game_over or overdrive_active or flow_charge < 0.50:
		return false
	overdrive_active = true
	overdrive_duration = lerpf(7.5, 13.0, clampf(flow_charge, 0.5, 1.0))
	overdrive_timer = overdrive_duration
	overdrive_lines_cleared = 0
	flow_charge = 0.0
	flow_index = 1.0
	flow_overdrive_started.emit(overdrive_duration)
	return true


func get_ghost_y() -> int:
	if active_type == TetrominoData.PieceType.NONE:
		return active_pos.y
	var gy := active_pos.y
	while is_valid_position(active_type, Vector2i(active_pos.x, gy + 1), active_rot):
		gy += 1
	return gy


func get_active_world_cells(override_y: int = -999) -> Array[Vector2i]:
	var py := active_pos.y if override_y == -999 else override_y
	var result: Array[Vector2i] = []
	for cell in TetrominoData.get_cells(active_type, active_rot):
		var c: Vector2i = cell
		result.append(Vector2i(active_pos.x + c.x, py + c.y))
	return result


func is_active_grounded() -> bool:
	if active_type == TetrominoData.PieceType.NONE:
		return false
	return not is_valid_position(active_type, active_pos + Vector2i(0, 1), active_rot)


func is_valid_position(p_type: int, pos: Vector2i, rot: int) -> bool:
	for cell in TetrominoData.get_cells(p_type, rot):
		var c: Vector2i = cell
		var gx := pos.x + c.x
		var gy := pos.y + c.y
		if gx < 0 or gx >= COLS or gy < 0 or gy >= TOTAL_ROWS:
			return false
		if int(grid[gy][gx]) != TetrominoData.PieceType.NONE:
			return false
	return true


# --- Internal Helpers ---

func _try_move(offset: Vector2i, allow_lock_reset: bool) -> bool:
	var next_p := active_pos + offset
	if is_valid_position(active_type, next_p, active_rot):
		active_pos = next_p
		if offset.y > 0 and active_pos.y > _lowest_y_reached:
			_lowest_y_reached = active_pos.y
			_lock_resets = 0
			_lock_timer = 0.0
		elif allow_lock_reset:
			_on_active_adjusted()
		return true
	return false


func _on_active_adjusted() -> void:
	if _lock_resets < MAX_LOCK_RESETS:
		_lock_timer = 0.0
		if is_active_grounded():
			_lock_resets += 1


func _lock_active_piece() -> void:
	var locked_cells := get_active_world_cells()
	var tspin_kind := _detect_tspin() # 0 = none, 1 = mini, 2 = full T-Spin

	var all_above_visible := true
	for wc in locked_cells:
		if wc.y >= BUFFER_ROWS:
			all_above_visible = false
		if wc.y >= 0 and wc.y < TOTAL_ROWS and wc.x >= 0 and wc.x < COLS:
			grid[wc.y][wc.x] = active_type
			lock_flash_grid[wc.y][wc.x] = 1.0

	piece_locked.emit(active_type, locked_cells)

	if all_above_visible:
		if game_mode == PlayerProfile.GameMode.ZEN:
			_zen_purify_bottom_rows(8)
			hold_used_this_turn = false
			_spawn_next_piece()
			return
		is_game_over = true
		game_over_triggered.emit()
		return

	_evaluate_and_clear_lines(tspin_kind)
	hold_used_this_turn = false
	_spawn_next_piece()


func _detect_tspin() -> int:
	if active_type != TetrominoData.PieceType.T or not _last_action_was_rotation:
		return 0
	var corners := [Vector2i(0, 0), Vector2i(2, 0), Vector2i(0, 2), Vector2i(2, 2)]
	var occupied := 0
	for corner in corners:
		var c: Vector2i = corner
		var gx := active_pos.x + c.x
		var gy := active_pos.y + c.y
		if gx < 0 or gx >= COLS or gy < 0 or gy >= TOTAL_ROWS:
			occupied += 1
		elif int(grid[gy][gx]) != TetrominoData.PieceType.NONE:
			occupied += 1
	if occupied < 3:
		return 0

	var front: Array = TetrominoData.T_FRONT_CORNERS[posmod(active_rot, 4)]
	var front_occupied := 0
	for fc in front:
		var c2: Vector2i = fc
		var fx := active_pos.x + c2.x
		var fy := active_pos.y + c2.y
		if fx < 0 or fx >= COLS or fy < 0 or fy >= TOTAL_ROWS or int(grid[fy][fx]) != TetrominoData.PieceType.NONE:
			front_occupied += 1

	if front_occupied == 2 or _last_kick_index == 4:
		return 2 # Full T-Spin
	return 1 # Mini T-Spin


func _evaluate_and_clear_lines(tspin_kind: int) -> void:
	var cleared_rows: Array[int] = []
	var cleared_cells_snapshot: Array[Dictionary] = []

	for r in range(TOTAL_ROWS):
		var full := true
		for c in range(COLS):
			if int(grid[r][c]) == TetrominoData.PieceType.NONE:
				full = false
				break
		if full:
			cleared_rows.append(r)
			for c in range(COLS):
				cleared_cells_snapshot.append({
					"grid": Vector2i(c, r),
					"type": int(grid[r][c]),
				})

	var count := cleared_rows.size()
	if count == 0 and tspin_kind == 0:
		combo = -1
		# Small rhythmic flow reward for steady placement
		flow_index = clampf(flow_index + 0.015, 0.0, 1.0)
		return

	# Collapse rows and compute exact smooth visual drop distance for every surviving row!
	if count > 0:
		var new_grid: Array = []
		var new_flash: Array = []
		var new_offsets := PackedFloat32Array()
		new_offsets.resize(TOTAL_ROWS)

		# Add empty rows at top
		for i in range(count):
			var erow := []
			var frow := []
			erow.resize(COLS)
			frow.resize(COLS)
			erow.fill(TetrominoData.PieceType.NONE)
			frow.fill(0.0)
			new_grid.append(erow)
			new_flash.append(frow)
			new_offsets[i] = 0.0

		var write_r := count
		for r in range(TOTAL_ROWS):
			if cleared_rows.has(r):
				continue
			# Count how many cleared rows were strictly BELOW row r
			var dropped_by := 0
			for cr in cleared_rows:
				if cr > r:
					dropped_by += 1
			new_grid.append(grid[r])
			new_flash.append(lock_flash_grid[r])
			new_offsets[write_r] = row_drop_offsets[r] + float(dropped_by)
			write_r += 1

		grid = new_grid
		lock_flash_grid = new_flash
		row_drop_offsets = new_offsets

	# Check Perfect Clear (entire board empty after clear)
	var perfect_clear := false
	if count > 0:
		perfect_clear = true
		for r in range(TOTAL_ROWS):
			for c in range(COLS):
				if int(grid[r][c]) != TetrominoData.PieceType.NONE:
					perfect_clear = false
					break
			if not perfect_clear:
				break

	# Guideline Scoring + B2B + Combo + Flow Progression
	var base_pts := 0
	var difficult := false
	var label := ""

	if tspin_kind == 2:
		difficult = count > 0
		match count:
			0:
				base_pts = 400
				label = "T-SPIN"
			1:
				base_pts = 800
				label = "T-SPIN SINGLE!"
			2:
				base_pts = 1200
				label = "T-SPIN DOUBLE!"
			_:
				base_pts = 1600
				label = "T-SPIN TRIPLE!"
	elif tspin_kind == 1:
		difficult = count > 0
		base_pts = 100 if count == 0 else (200 * count)
		label = "MINI T-SPIN" if count == 0 else "MINI T-SPIN ×%d" % count
	else:
		match count:
			1:
				base_pts = 100
				label = "SINGLE"
			2:
				base_pts = 300
				label = "DOUBLE"
			3:
				base_pts = 500
				label = "TRIPLE"
			_:
				base_pts = 800 + 300 * (count - 4)
				label = "QUAD" if count == 4 else "%d LINES" % count
				difficult = true

	var b2b_triggered := false
	if count > 0:
		combo += 1
		best_streak = maxi(best_streak, clear_streak())
		if count >= 4:
			quads += 1
		if difficult:
			if back_to_back > 0:
				base_pts = int(round(float(base_pts) * 1.5))
				b2b_triggered = true
			back_to_back += 1
		else:
			back_to_back = 0
	else:
		combo = -1

	var combo_pts := maxi(0, combo) * 50
	var pc_pts := 2000 if perfect_clear else 0
	# Price the lock once. Milestones and level-ups earned here affect later clears.
	var mult := float(level) * (2.5 if overdrive_active else 1.0)
	if count > 0:
		mult *= score_multiplier() * streak_multiplier()
	var total_pts := int(round(float(base_pts + combo_pts + pc_pts) * mult))
	score += total_pts

	var stage_bonus := 0
	if count > 0:
		lines += count
		if overdrive_active:
			overdrive_lines_cleared += count

		if game_mode == PlayerProfile.GameMode.TOURNAMENT and not tournament_victory_lap and level <= TranceBackground.WORLD_COUNT:
			stage_lines_progress += count
			while stage_lines_progress >= stage_lines_target:
				var completed_stage := level
				var clear_sec := stage_elapsed_sec
				var target_done := stage_lines_target
				var bonus := 1000 * completed_stage
				score += bonus
				stage_bonus += bonus
				flow_charge = clampf(flow_charge + 0.35, 0.0, 1.0)
				tournament_stage_cleared.emit(completed_stage, clear_sec, target_done, bonus)

				if completed_stage >= TranceBackground.WORLD_COUNT:
					stage_lines_progress = target_done
					tournament_victory_triggered.emit(score, run_elapsed_sec)
					break
				else:
					stage_lines_progress -= stage_lines_target
					level += 1
					stage_lines_target = get_tournament_stage_target(level)
					stage_elapsed_sec = 0.0
					level_changed.emit(level)
		else:
			stage_lines_progress = posmod(lines, 10)
			stage_lines_target = 10
			var new_level := start_level + int(lines / 10)
			if new_level != level:
				level = new_level
				level_changed.emit(level)

	# Boost Flow Index & Flow Overdrive Charge (1.5x faster charge in Blitz mode!)
	var flow_gain := float(count) * 0.072 + (0.14 if difficult else 0.0) + float(maxi(0, combo)) * 0.042 + (0.07 if b2b_triggered else 0.0) + (0.25 if perfect_clear else 0.0)
	flow_index = clampf(flow_index + flow_gain, 0.0, 1.0)
	if not overdrive_active:
		var charge_mult := 1.5 if game_mode == PlayerProfile.GameMode.BLITZ else 1.0
		var raw_charge := (float(count) * 0.085 + (0.16 if difficult else 0.0) + float(maxi(0, combo)) * 0.03) * charge_mult
		flow_charge = clampf(flow_charge + raw_charge, 0.0, 1.0)

	lines_cleared.emit({
		"rows": cleared_rows,
		"cells": cleared_cells_snapshot,
		"count": count,
		"tspin": tspin_kind,
		"b2b": b2b_triggered,
		"combo": combo,
		"perfect_clear": perfect_clear,
		"points": total_pts,
		"stage_bonus": stage_bonus,
		"label": label,
	})


func _spawn_next_piece() -> void:
	_refill_queue()
	var nxt: int = next_queue.pop_front()
	queue_slide_anim = 1.0
	_refill_queue()
	_spawn_specific_piece(nxt)


func _spawn_specific_piece(p_type: int) -> void:
	active_type = p_type
	active_rot = 0
	active_pos = Vector2i(3, 2)
	_fall_accum = 0.0
	_lock_timer = 0.0
	_lock_resets = 0
	_last_action_was_rotation = false
	_last_kick_index = 0
	spawn_pop_anim = 1.0

	if not is_valid_position(active_type, active_pos, active_rot):
		# Try spawning 1 row higher in buffer before declaring top-out
		if is_valid_position(active_type, Vector2i(3, 1), active_rot):
			active_pos = Vector2i(3, 1)
		elif game_mode == PlayerProfile.GameMode.ZEN:
			_zen_purify_bottom_rows(8)
			active_pos = Vector2i(3, 2)
		else:
			is_game_over = true
			game_over_triggered.emit()
	_lowest_y_reached = active_pos.y
	spawn_resolved.emit()


## Serializes complete in-progress board, piece, queue, bag, timer, and flow state for mid-run auto-save.
func serialize_state() -> Dictionary:
	var grid_copy: Array = []
	for r in range(TOTAL_ROWS):
		var row_arr: Array = []
		for c in range(COLS):
			row_arr.append(int(grid[r][c]))
		grid_copy.append(row_arr)

	var queue_copy: Array = []
	for q in next_queue:
		queue_copy.append(int(q))

	var bag_copy: Array = []
	for b_item in _bag:
		bag_copy.append(int(b_item))

	return {
		"version": 1,
		"game_mode": game_mode,
		"score": score,
		"lines": lines,
		"start_level": start_level,
		"level": level,
		"stage_lines_progress": stage_lines_progress,
		"stage_lines_target": stage_lines_target,
		"stage_elapsed_sec": stage_elapsed_sec,
		"run_elapsed_sec": run_elapsed_sec,
		"blitz_time_left": blitz_time_left,
		"tournament_victory_lap": tournament_victory_lap,
		"combo": combo,
		"back_to_back": back_to_back,
		"best_streak": best_streak,
		"quads": quads,
		"flow_index": flow_index,
		"flow_charge": flow_charge,
		"overdrive_active": overdrive_active,
		"overdrive_timer": overdrive_timer,
		"overdrive_duration": overdrive_duration,
		"overdrive_lines_cleared": overdrive_lines_cleared,
		"active_type": active_type,
		"active_pos_x": active_pos.x,
		"active_pos_y": active_pos.y,
		"active_rot": active_rot,
		"hold_type": hold_type,
		"hold_used_this_turn": hold_used_this_turn,
		"next_queue": queue_copy,
		"bag": bag_copy,
		"grid": grid_copy,
	}


## Restores complete mid-run state from a dictionary created by `serialize_state()`.
func deserialize_state(data: Dictionary) -> bool:
	if data.is_empty() or not data.has("grid") or not data.has("active_type"):
		return false
	var saved_grid: Array = data.get("grid", [])
	if saved_grid.size() != TOTAL_ROWS:
		return false

	reset(int(data.get("start_level", 1)), int(data.get("game_mode", PlayerProfile.GameMode.TOURNAMENT)))

	for r in range(TOTAL_ROWS):
		var srow: Array = saved_grid[r]
		if srow.size() != COLS:
			return false
		for c in range(COLS):
			grid[r][c] = clampi(int(srow[c]), TetrominoData.PieceType.NONE, TetrominoData.PieceType.L)
			lock_flash_grid[r][c] = 0.0
		row_drop_offsets[r] = 0.0

	score = maxi(0, int(data.get("score", 0)))
	lines = maxi(0, int(data.get("lines", 0)))
	start_level = clampi(int(data.get("start_level", 1)), 1, 20)
	level = maxi(1, int(data.get("level", start_level)))
	stage_lines_progress = maxi(0, int(data.get("stage_lines_progress", 0)))
	stage_lines_target = maxi(1, int(data.get("stage_lines_target", 10)))
	stage_elapsed_sec = maxf(0.0, float(data.get("stage_elapsed_sec", 0.0)))
	run_elapsed_sec = maxf(0.0, float(data.get("run_elapsed_sec", 0.0)))
	blitz_time_left = clampf(float(data.get("blitz_time_left", BLITZ_DURATION_SEC)), 0.1, BLITZ_DURATION_SEC)
	tournament_victory_lap = bool(data.get("tournament_victory_lap", false))
	combo = maxi(-1, int(data.get("combo", -1)))
	back_to_back = maxi(0, int(data.get("back_to_back", 0)))
	best_streak = maxi(clear_streak(), int(data.get("best_streak", 0)))
	quads = maxi(0, int(data.get("quads", 0)))

	flow_index = clampf(float(data.get("flow_index", 0.20)), 0.0, 1.0)
	flow_charge = clampf(float(data.get("flow_charge", 0.0)), 0.0, 1.0)
	overdrive_active = bool(data.get("overdrive_active", false))
	overdrive_timer = maxf(0.0, float(data.get("overdrive_timer", 0.0)))
	overdrive_duration = maxf(1.0, float(data.get("overdrive_duration", 10.0)))
	overdrive_lines_cleared = maxi(0, int(data.get("overdrive_lines_cleared", 0)))

	active_type = clampi(int(data.get("active_type", TetrominoData.PieceType.T)), 0, 6)
	active_pos = Vector2i(int(data.get("active_pos_x", 3)), int(data.get("active_pos_y", 2)))
	active_rot = posmod(int(data.get("active_rot", 0)), 4)
	hold_type = clampi(int(data.get("hold_type", TetrominoData.PieceType.NONE)), -1, 6)
	hold_used_this_turn = bool(data.get("hold_used_this_turn", false))

	next_queue.clear()
	for q_item in data.get("next_queue", []):
		next_queue.append(clampi(int(q_item), 0, 6))
	_bag.clear()
	for b_item in data.get("bag", []):
		_bag.append(clampi(int(b_item), 0, 6))
	_refill_queue()

	if not is_valid_position(active_type, active_pos, active_rot):
		active_pos = Vector2i(3, 2)
	_lowest_y_reached = active_pos.y
	_fall_accum = 0.0
	_lock_timer = 0.0
	_lock_resets = 0
	is_game_over = false
	return true


func _zen_purify_bottom_rows(rows_to_clear: int) -> void:
	combo = -1
	var n_clear := clampi(rows_to_clear, 2, VISIBLE_ROWS)
	var start_r := TOTAL_ROWS - n_clear
	var purified: Array[Dictionary] = []
	for r in range(start_r, TOTAL_ROWS):
		for c in range(COLS):
			var pt := int(grid[r][c])
			if pt != TetrominoData.PieceType.NONE:
				purified.append({"grid": Vector2i(c, r), "type": pt})

	var new_grid: Array = []
	var new_flash: Array = []
	var new_offsets := PackedFloat32Array()
	new_offsets.resize(TOTAL_ROWS)

	for i in range(n_clear):
		var erow := []
		var frow := []
		erow.resize(COLS)
		frow.resize(COLS)
		erow.fill(TetrominoData.PieceType.NONE)
		frow.fill(0.0)
		new_grid.append(erow)
		new_flash.append(frow)
		new_offsets[i] = 0.0

	for r in range(0, start_r):
		new_grid.append(grid[r])
		new_flash.append(lock_flash_grid[r])
		new_offsets[r + n_clear] = row_drop_offsets[r] + float(n_clear)

	grid = new_grid
	lock_flash_grid = new_flash
	row_drop_offsets = new_offsets
	flow_index = clampf(flow_index + 0.18, 0.0, 1.0)
	zen_harmony_wave.emit(purified)


func _refill_queue() -> void:
	while next_queue.size() < 7:
		if _bag.is_empty():
			_bag = [
				TetrominoData.PieceType.I,
				TetrominoData.PieceType.O,
				TetrominoData.PieceType.T,
				TetrominoData.PieceType.S,
				TetrominoData.PieceType.Z,
				TetrominoData.PieceType.J,
				TetrominoData.PieceType.L,
			]
			# Fisher-Yates shuffle
			for i in range(_bag.size() - 1, 0, -1):
				var j := _rng.randi_range(0, i)
				var tmp := _bag[i]
				_bag[i] = _bag[j]
				_bag[j] = tmp
		next_queue.append(_bag.pop_back())
