class_name FrameBudget
extends RefCounted

## Monotonic Frame-Interval Profiler & Optional Adaptive Quality Controller
## Designed for 60 FPS (16.67 ms) sustained gameplay target and 30 FPS (33.33 ms) floor on RG477V.
## Retains a fixed-size 600-frame ring buffer and computes percentiles off the gameplay hot path.

enum Tier {
	HD_960P = 0,     # Native 100% 3D Scale + 4x MSAA + ACES HDR Glow + Soft 2048px Shadows + Tunnel Lights + Smoke/Ribbons
	RETRO_480P = 1,  # 82% 3D Scale + 4x MSAA + ACES HDR Glow + Shadows + Tunnel Lights + Native 100% Vector HUD
	SAVER_480P = 2,  # 68% 3D Scale + 4x MSAA + Unshadowed + Glow Off + Streamlined Scenery + Native 100% Vector HUD
	SW_PLAYTEST = 3, # Automatic Desktop Software-Rasterizer (llvmpipe) Fast Profile: 50% 3D, 0x MSAA, Simplified Shaders, 100% HUD
}

const TIER_NAMES: Array[String] = [
	"ULTRA HD (100% 4X MSAA)",
	"ARCADE HIGH (82% 4X MSAA)",
	"TURBO SAVER (68%)",
	"PC SW PLAYTEST (FAST)",
]


static func is_software_rasterizer() -> bool:
	if OS.has_feature("android") or OS.has_feature("mobile"):
		return false
	var adapter := RenderingServer.get_video_adapter_name().to_lower()
	return (
		adapter.contains("llvmpipe")
		or adapter.contains("lavapipe")
		or adapter.contains("softpipe")
		or adapter.contains("swiftshader")
		or adapter.contains("software")
	)

const BUDGET_60_USEC: int = 16668
const BUDGET_30_USEC: int = 33334
const WINDOW_SEC: float = 0.50
const DROP_THRESHOLD_SEC: float = 0.0195
const RECOVER_THRESHOLD_SEC: float = 0.0135
const RECOVER_HOLD_SEC: float = 6.0
const HISTORY_SIZE: int = 600

var auto_enabled: bool = false
var tier: int = Tier.HD_960P

var _win_time: float = 0.0
var _win_frames: int = 0
var _win_late: int = 0
var _headroom_sec: float = 0.0

var _history: PackedInt64Array = PackedInt64Array()
var _cursor: int = 0
var _last_usec: int = 0
var _total_frames: int = 0
var _misses_60: int = 0
var _misses_30: int = 0
var _streak_30: int = 0
var _longest_30: int = 0
var _worst_usec: int = 0

var summary_line_a: String = "TIMING READY"
var summary_line_b: String = ""


func reset_stats() -> void:
	_last_usec = 0
	_history.clear()
	_cursor = 0
	_total_frames = 0
	_misses_60 = 0
	_misses_30 = 0
	_streak_30 = 0
	_longest_30 = 0
	_worst_usec = 0
	_win_time = 0.0
	_win_frames = 0
	_win_late = 0
	_headroom_sec = 0.0
	summary_line_a = "NO SAMPLES YET"
	summary_line_b = ""


func suspend_clock() -> void:
	_last_usec = 0
	_streak_30 = 0


func record_frame(now_usec: int, delta: float) -> bool:
	if _last_usec > 0:
		var iv := now_usec - _last_usec
		if iv > 0 and iv < 500000:
			_total_frames += 1
			_worst_usec = maxi(_worst_usec, iv)
			if iv > BUDGET_60_USEC:
				_misses_60 += 1
			if iv > BUDGET_30_USEC:
				_misses_30 += 1
				_streak_30 += 1
				_longest_30 = maxi(_longest_30, _streak_30)
			else:
				_streak_30 = 0
			if _history.size() < HISTORY_SIZE:
				_history.append(iv)
			else:
				_history[_cursor] = iv
			_cursor = (_cursor + 1) % HISTORY_SIZE
	_last_usec = now_usec

	if not auto_enabled or delta <= 0.0 or delta > 0.25:
		return false

	_win_time += delta
	_win_frames += 1
	if delta > DROP_THRESHOLD_SEC:
		_win_late += 1
	if _win_time < WINDOW_SEC or _win_frames < 6:
		return false

	var prev := tier
	var mean := _win_time / float(_win_frames)
	if _win_late * 4 >= _win_frames or mean > DROP_THRESHOLD_SEC:
		tier = mini(tier + 1, Tier.SAVER_480P)
		_headroom_sec = 0.0
	elif mean < RECOVER_THRESHOLD_SEC and _win_late == 0:
		_headroom_sec += _win_time
		if _headroom_sec >= RECOVER_HOLD_SEC:
			tier = maxi(tier - 1, Tier.HD_960P)
			_headroom_sec = 0.0
	else:
		_headroom_sec = 0.0

	_win_time = 0.0
	_win_frames = 0
	_win_late = 0
	return tier != prev


func compute_pause_summary(render_size: Vector2i) -> void:
	suspend_clock()
	var n := _history.size()
	if n == 0:
		summary_line_a = "3D %dx%d  %s" % [render_size.x, render_size.y, TIER_NAMES[tier]]
		summary_line_b = "NO FRAME SAMPLES RECORDED"
		return

	var sorted := _history.duplicate()
	sorted.sort()
	var sum_u: int = 0
	for v in sorted:
		sum_u += v
	var avg_fps := 1000000.0 * float(n) / float(maxi(1, sum_u))
	var med_ms := float(sorted[n >> 1]) / 1000.0
	var p99_ms := float(sorted[clampi(ceili(float(n) * 0.99) - 1, 0, n - 1)]) / 1000.0
	var worst_ms := float(sorted[n - 1]) / 1000.0

	summary_line_a = "%.1f FPS  MED %.1fMS  P99 %.1fMS  MAX %.1fMS" % [avg_fps, med_ms, p99_ms, worst_ms]
	summary_line_b = ">16.7MS %d/%d   >33.3MS %d (RUN %d)   3D %dx%d" % [
		_misses_60, _total_frames, _misses_30, _longest_30, render_size.x, render_size.y
	]
