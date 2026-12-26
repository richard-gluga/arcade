class_name FrameBudget
extends RefCounted

## Leave headroom for 60 Hz and track the 33.3 ms floor. Track sustained load in
## short windows, so a single checkpoint, focus change or GC pause is ignored.
const DETAIL := ["Full", "Balanced", "Light", "Minimum"]
const WINDOW := 0.45
const SLOW := 0.019
const FAST := 0.0175
const RECOVERY := 6.0

var tier := 0
var _time := 0.0
var _frames := 0
var _late := 0
var _headroom := 0.0


# Wall-clock intervals between game updates include waits for the renderer and
# display. Retain a fixed-size history and only compute percentiles on pause.
const HISTORY_SIZE := 600
var _history := PackedInt64Array()
var _cursor := 0
var _last_frame := 0
var readout := ""
var run_readout := ""
var _count := 0
var _misses := 0
var _streak := 0
var _longest := 0
var _worst := 0


func sample(delta: float) -> bool:
	if delta <= 0 or delta > 1.0:
		return false
	_time += delta
	_frames += 1
	if delta > SLOW:
		_late += 1
	if _time < WINDOW or _frames < 4:
		return false

	var previous := tier
	if _late * 4 >= _frames or _time / _frames > SLOW:
		tier = mini(tier + 1, DETAIL.size() - 1)
		_headroom = 0.0
	elif _time / _frames < FAST and _late == 0:
		_headroom += _time
		if _headroom >= RECOVERY:
			tier = maxi(tier - 1, 0)
			_headroom = 0.0
	else:
		_headroom = 0.0
	_time = 0.0
	_frames = 0
	_late = 0
	return tier != previous


func reset_sample() -> void:
	_time = 0
	_late = 0
	_frames = 0
	_headroom = 0


func reset_history() -> void:
	reset_sample()
	_last_frame = 0
	_history.clear()
	_cursor = 0
	readout = ""
	run_readout = ""
	_count = 0
	_misses = 0
	_streak = 0
	_longest = 0
	_worst = 0


func update(now_usec: int, automatic: bool) -> bool:
	var changed := automatic and _last_frame > 0 and sample((now_usec - _last_frame) * 0.000001)
	record_frame(now_usec)
	return changed


func record_frame(now_usec: int) -> void:
	if _last_frame > 0:
		var interval := now_usec - _last_frame
		_count += 1
		_worst = maxi(interval, _worst)
		# Round up to the next microsecond to avoid counting clock rounding.
		if interval > 33334:
			_misses += 1
			_streak += 1
			_longest = maxi(_longest, _streak)
		else:
			_streak = 0
		if _history.size() < HISTORY_SIZE:
			_history.append(interval)
		else:
			_history[_cursor] = interval
		_cursor = (_cursor + 1) % HISTORY_SIZE
	_last_frame = now_usec


func pause_recording() -> void:
	reset_sample()
	_last_frame = 0
	_streak = 0
	var count := _history.size()
	if count == 0:
		return
	var times := _history.duplicate()
	times.sort()
	var total := 0
	for t in times:
		total += t
	readout = "%d FRAMES     %.1f FPS AVG     P99 %.1f ms     WORST %.1f ms     %s" % [
		count, 1000000.0 * count / maxi(1, total), times[ceili(count * 0.99) - 1] / 1000.0,
		times[-1] / 1000.0, DETAIL[tier].to_upper()]
	run_readout = "RUN    %d / %d OVER 33.33 ms    LONGEST STREAK %d    WORST %.1f ms" % [
		_misses, _count, _longest, _worst / 1000.0]
