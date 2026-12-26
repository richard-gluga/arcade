class_name RaceHud
extends Node2D

## Sleek High-Resolution 80s-Retro "Ridge Racer" Vector Motorsport Telemetry,
## Gran Turismo 5-League / 20-Event Career Hall, 3D Tuning Shop & Showroom, and Championship Visor UI.

const BASE_W: float = 1280.0
const BASE_H: float = 960.0

const FONT_ITALIC: FontFile = preload("res://art/NotoSansDisplay-BlackItalic.ttf")
const FONT_BOLD: FontFile = preload("res://art/NotoSansDisplay-Bold.ttf")

var paused: bool = false
var pause_index: int = 0
var pause_next_mode: int = 0
var pause_notice: String = ""
var results_index: int = 0
var results_next_mode: int = 0

# World Tour & Gran Turismo Career Hall State
var track_select_open: bool = false
var selected_cup: int = 0        # 0..2 Free-Play Cups (Sunset, Aurora, Solstice)
var selected_league: int = 0     # 0..4 Career GT Leagues (Sunday, Clubman, Special, Pro GT, Works)
var select_row: int = 0          # 0..3 = Events/Tracks, 4 = Mode, 5 = Machine, 6 = Garage, 7 = Launch
var selected_mode: int = 4       # Default Career GT League
var selected_livery: int = 0
var select_notice: String = ""

# 3D Car Dealership & 3D Tuning Shop State
var dealership_open: bool = false
var dealership_index: int = 0
var dealership_notice: String = ""

var garage_open: bool = false
var garage_row: int = 0          # 0..3 = Engine/Aero/Chassis/Nitro, 4 = Paint, 5 = Underglow, 6 = Garage Car, 7 = Exit
var preview_paint_id: int = 0
var preview_underglow_id: int = 0
var garage_notice: String = ""

var _view_w: float = BASE_W
var _view_h: float = BASE_H
var _ox: float = 0.0
var _ui_time: float = 0.0
var _aa_lines: bool = true

# Cached static circuit radar & radial tachometer vector polylines
var _map_cache_track_id: int = -1
var _map_cache_c: Vector2 = Vector2(-9999.0, -9999.0)
var _map_cache_r: float = -1.0
var _map_poly_bg: PackedVector2Array = PackedVector2Array()
var _map_poly_s1: PackedVector2Array = PackedVector2Array()
var _map_poly_s2: PackedVector2Array = PackedVector2Array()
var _map_poly_s3: PackedVector2Array = PackedVector2Array()
var _map_sf_2d: Vector2 = Vector2.ZERO

var _tach_cache_c: Vector2 = Vector2(-9999.0, -9999.0)
var _tach_bg_poly: PackedVector2Array = PackedVector2Array()
var _tach_ring_poly: PackedVector2Array = PackedVector2Array()
var _tach_seg_polys: Array[PackedVector2Array] = []

var touch_boxes: Array[Dictionary] = []


func _ready() -> void:
	texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR


func invalidate_minimap() -> void:
	_map_cache_track_id = -1
	_map_poly_bg.clear()


func get_highlighted_career_event_id() -> int:
	var row_in_lg := clampi(select_row, 0, CareerData.EVENTS_PER_LEAGUE - 1)
	return clampi(selected_league, 0, CareerData.LEAGUE_COUNT - 1) * CareerData.EVENTS_PER_LEAGUE + row_in_lg


func get_highlighted_track_id() -> int:
	if selected_mode == RaceSim.Mode.CAREER:
		var ev := CareerData.get_event(get_highlighted_career_event_id())
		return posmod(int(ev["track_id"]), TrackCatalog.TRACK_COUNT)
	var row_in_cup := clampi(select_row, 0, 3)
	return clampi(selected_cup, 0, TrackCatalog.CUP_COUNT - 1) * 4 + row_in_cup


func update_clock(delta: float, viewport_size: Vector2) -> void:
	_ui_time += delta
	if viewport_size.x >= 320.0 and viewport_size.y >= 240.0:
		_view_w = viewport_size.x
		_view_h = viewport_size.y
	_ox = (_view_w - BASE_W) * 0.5
	queue_redraw()


static func format_time(sec: float) -> String:
	if sec <= 0.0:
		return "--:--.--"
	var total_cs := maxi(0, roundi(sec * 100.0))
	var mins := total_cs / 6000
	var secs := (total_cs / 100) % 60
	var cs := total_cs % 100
	return "%d:%02d.%02d" % [mins, secs, cs]


static func place_label(place: int) -> String:
	match place:
		1: return "1ST"
		2: return "2ND"
		3: return "3RD"
		_: return "%dTH" % place


static func trophy_label(rank: int) -> String:
	match rank:
		1: return "GOLD CUP"
		2: return "SILVER CUP"
		3: return "BRONZE CUP"
		_: return ""


static func medal_color(place: int) -> Color:
	match place:
		1: return Color(1.00, 0.88, 0.24)
		2: return Color(0.82, 0.92, 1.00)
		3: return Color(0.96, 0.62, 0.34)
		_: return Color(0.68, 0.78, 0.92)


static func _draw_text_crisp(
	canvas: CanvasItem,
	font: Font,
	pos: Vector2,
	text: String,
	size: int,
	col: Color,
	align: int = HORIZONTAL_ALIGNMENT_LEFT,
	outline_px: int = 4
) -> void:
	var str_sz := font.get_string_size(text, HORIZONTAL_ALIGNMENT_LEFT, -1, size)
	var x := pos.x
	if align == HORIZONTAL_ALIGNMENT_CENTER:
		x -= str_sz.x * 0.5
	elif align == HORIZONTAL_ALIGNMENT_RIGHT:
		x -= str_sz.x
	var baseline := Vector2(x, pos.y + font.get_ascent(size))
	if outline_px > 0:
		canvas.draw_string_outline(font, baseline, text, HORIZONTAL_ALIGNMENT_LEFT, -1, size, outline_px, Color(0.02, 0.03, 0.09, 0.94))
	canvas.draw_string(font, baseline, text, HORIZONTAL_ALIGNMENT_LEFT, -1, size, col)


static func _draw_sleek_pod(
	canvas: CanvasItem,
	rect: Rect2,
	accent_a: Color,
	accent_b: Color,
	bg_alpha: float = 0.80,
	slant_ratio: float = 0.16,
	highlight: bool = false,
	aa: bool = true
) -> void:
	var sl := rect.size.y * slant_ratio
	var tl := Vector2(rect.position.x + sl, rect.position.y)
	var tr := Vector2(rect.end.x + sl * 0.35, rect.position.y)
	var br := Vector2(rect.end.x - sl * 0.65, rect.end.y)
	var bl := Vector2(rect.position.x, rect.end.y)

	var sh_off := Vector2(5.0, 6.0)
	var sh_pts := PackedVector2Array([tl + sh_off, tr + sh_off, br + sh_off, bl + sh_off])
	var sh_col := Color(0.01, 0.015, 0.05, bg_alpha * 0.65)
	canvas.draw_colored_polygon(sh_pts, sh_col)

	var c_top := Color(0.10, 0.14, 0.30, minf(0.96, bg_alpha + 0.08)) if highlight else Color(0.045, 0.065, 0.165, bg_alpha)
	var c_bot := Color(0.05, 0.08, 0.20, minf(0.96, bg_alpha + 0.08)) if highlight else Color(0.022, 0.032, 0.095, bg_alpha + 0.06)
	var pts := PackedVector2Array([tl, tr, br, bl])
	var cols := PackedColorArray([c_top, c_top, c_bot, c_bot])
	canvas.draw_polygon(pts, cols)

	var mid_l := tl.lerp(bl, 0.36)
	var mid_r := tr.lerp(br, 0.36)
	var sheen_pts := PackedVector2Array([tl, tr, mid_r, mid_l])
	var sheen_cols := PackedColorArray([
		Color(1.0, 1.0, 1.0, 0.10), Color(1.0, 1.0, 1.0, 0.05),
		Color(1.0, 1.0, 1.0, 0.0), Color(1.0, 1.0, 1.0, 0.01),
	])
	canvas.draw_polygon(sheen_pts, sheen_cols)

	canvas.draw_line(tl, tr, accent_a, 3.2, aa)
	canvas.draw_line(tl, bl, accent_a, 2.8, aa)
	canvas.draw_line(tr, br, accent_b.darkened(0.15), 2.2, aa)
	canvas.draw_line(bl, br, accent_b, 2.4, aa)


func render_all(
	canvas: CanvasItem,
	game: SolsticeGame,
	sim: RaceSim,
	world_view: WorldView3D,
	budget: FrameBudget,
	records: Dictionary,
	prefs: Dictionary
) -> void:
	touch_boxes.clear()
	if sim == null or sim.player == null:
		return
	_aa_lines = (world_view == null) or (world_view.quality_tier != FrameBudget.Tier.SW_PLAYTEST)

	if dealership_open:
		_draw_dealership_showroom(canvas, game)
		return

	if garage_open:
		_draw_garage_tuning_shop(canvas, game)
		return

	if track_select_open:
		_draw_track_select(canvas, game, sim, records)
		return

	_draw_driving_hud(canvas, game, sim, records)

	if paused:
		_draw_pause_menu(canvas, game, sim, world_view, budget, prefs)
	elif sim.race_finished:
		_draw_results_overlay(canvas, game, sim, records)


func _draw_driving_hud(canvas: CanvasItem, game: SolsticeGame, sim: RaceSim, records: Dictionary) -> void:
	var p := sim.player
	var cx := _view_w * 0.5
	var t_def := sim.track.definition
	var biome_acc: Color = t_def.get("accent", Color(0.24, 0.92, 1.0))
	var biome_sec: Color = t_def.get("secondary", Color(1.0, 0.24, 0.68))

	# 1. TOP-LEFT: ITALIC POSITION POD, SUPERCAR PI SPEC BADGE & DYNAMIC LAP CHEVRONS
	var tl := Rect2(_ox + 22.0, 18.0, 286.0, 108.0)
	var pos_num := sim.get_player_place()
	var pos_col := Color(1.0, 0.84, 0.22) if pos_num == 1 else (Color(0.24, 0.94, 1.0) if pos_num <= 3 else Color(1.0, 0.30, 0.66))
	_draw_sleek_pod(canvas, tl, pos_col, biome_acc, 0.78, 0.16, false, _aa_lines)

	var liv: Dictionary = CarCatalog.get_car(p.livery_id)
	var p_stats := CareerData.compute_stats({"engine": p.upg_engine, "aero": p.upg_aero, "chassis": p.upg_chassis, "nitro": p.upg_nitro}, p.livery_id)
	var car_badge := "#%s • %s (%d)" % [str(liv["num"]), str(p_stats["class_tag"]), int(p_stats["pi"])]
	if game.is_any_series_active():
		car_badge = "R%d/%d • #%s (%d)" % [game.get_series_current_round() + 1, game.get_series_total_rounds(), str(liv["num"]), int(p_stats["pi"])]

	var is_career_solo := (sim.mode == RaceSim.Mode.CAREER) and sim.is_solo_format()
	if not sim.is_solo_format():
		var active_cnt := sim.get_active_car_count()
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(tl.position.x + 24.0, tl.position.y + 4.0), place_label(pos_num), 46, pos_col, HORIZONTAL_ALIGNMENT_LEFT, 5)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(tl.position.x + 122.0, tl.position.y + 24.0), "/ %d" % active_cnt, 22, Color(0.78, 0.86, 0.98), HORIZONTAL_ALIGNMENT_LEFT, 3)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(tl.end.x - 8.0, tl.position.y + 12.0), car_badge, 13, Color(1.0, 0.78, 0.34) if int(p_stats["pi"]) > 500 else Color(1.0, 0.56, 0.76), HORIZONTAL_ALIGNMENT_RIGHT, 3)
	elif is_career_solo:
		var solo_hdr := "SUPER-LAP" if sim.event_format == CareerData.EventFormat.TIME_ATTACK else "DRIFT GP"
		var live_rk := sim.get_live_medal_rank()
		var rk_txt := CareerData.medal_label(live_rk) if (live_rk >= 1 and live_rk <= 3) else car_badge
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(tl.position.x + 22.0, tl.position.y + 10.0), solo_hdr, 28, Color(0.28, 0.94, 1.0) if sim.event_format == CareerData.EventFormat.TIME_ATTACK else Color(1.0, 0.36, 0.76), HORIZONTAL_ALIGNMENT_LEFT, 4)
		_draw_text_crisp(canvas, FONT_ITALIC if (live_rk >= 1 and live_rk <= 3) else FONT_BOLD, Vector2(tl.end.x - 10.0, tl.position.y + 14.0), rk_txt, 16 if (live_rk >= 1 and live_rk <= 3) else 13, medal_color(live_rk), HORIZONTAL_ALIGNMENT_RIGHT, 3)
	elif sim.mode == RaceSim.Mode.TIME_TRIAL:
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(tl.position.x + 24.0, tl.position.y + 12.0), "TIME ATTACK", 30, Color(0.28, 0.94, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 4)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(tl.end.x - 8.0, tl.position.y + 48.0), car_badge, 13, Color(1.0, 0.80, 0.32), HORIZONTAL_ALIGNMENT_RIGHT, 2)
	else:
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(tl.position.x + 24.0, tl.position.y + 12.0), "DRIFT TRIAL", 30, Color(1.0, 0.36, 0.72), HORIZONTAL_ALIGNMENT_LEFT, 4)

	var tot_laps := maxi(1, sim.total_laps)
	var disp_lap := mini(p.lap, tot_laps)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(tl.position.x + 18.0, tl.position.y + 70.0), "LAP  %d / %d" % [disp_lap, tot_laps], 20, Color(0.96, 0.98, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 3)

	var pip_area_w := 104.0
	var pip_step := pip_area_w / float(tot_laps)
	var pip_w := clampf(pip_step - 6.0, 12.0, 24.0)
	for lp_i in range(tot_laps):
		var pip_on := (lp_i < disp_lap)
		var pip_cur := (lp_i == disp_lap - 1) and not p.finished
		var pip_c := pos_col if pip_cur else (Color(0.24, 0.96, 0.62) if pip_on else Color(0.14, 0.20, 0.34, 0.85))
		var px := tl.end.x - pip_area_w - 8.0 + float(lp_i) * pip_step
		var py := tl.position.y + 77.0
		var pip_pts := PackedVector2Array([
			Vector2(px + 4.0, py), Vector2(px + pip_w + 4.0, py),
			Vector2(px + pip_w, py + 14.0), Vector2(px, py + 14.0),
		])
		canvas.draw_colored_polygon(pip_pts, pip_c)

	# 1B. CAREER GT EVENT LIVE TELEMETRY POD (Below Top-Left Position Pod!)
	if sim.mode == RaceSim.Mode.CAREER and sim.career_event_id >= 0:
		_draw_career_event_hud_pod(canvas, game, sim)

	# 2. TOP-CENTER: PRECISION DIGITAL STOPWATCH & SECTOR / KNOCKOUT ALERTS
	var tc := Rect2(cx - 190.0, 18.0, 380.0, 86.0)
	_draw_sleek_pod(canvas, tc, Color(1.0, 0.68, 0.20), biome_sec, 0.78, 0.14, false, _aa_lines)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(tc.position.x + 24.0, tc.position.y + 12.0), "LAP TIME", 16, Color(1.0, 0.78, 0.32), HORIZONTAL_ALIGNMENT_LEFT, 3)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(tc.end.x - 18.0, tc.position.y + 4.0), format_time(p.current_lap_time), 34, Color(1.0, 0.99, 0.96), HORIZONTAL_ALIGNMENT_RIGHT, 4)

	var best_lap := p.best_lap_time if p.best_lap_time > 0.0 else float(records.get("best_lap", 0.0))
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(tc.position.x + 18.0, tc.position.y + 52.0), "BEST LAP", 15, Color(0.42, 0.90, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 3)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(tc.end.x - 22.0, tc.position.y + 48.0), format_time(best_lap), 22, Color(0.76, 0.95, 1.0), HORIZONTAL_ALIGNMENT_RIGHT, 3)

	if p.speed < -2.2 or p.wrong_way_timer > 0.35:
		if int(_ui_time * 8.0) % 2 == 0:
			var ww_box := Rect2(cx - 196.0, 112.0, 392.0, 38.0)
			_draw_sleek_pod(canvas, ww_box, Color(1.0, 0.22, 0.36), Color(1.0, 0.82, 0.20), 0.94, 0.16, true, _aa_lines)
			var ww_txt := "<< REVERSE GEAR // CHECK DIRECTION >>" if p.speed < -1.5 else "<< CHECK TRACK DIRECTION >>"
			_draw_text_crisp(canvas, FONT_ITALIC, Vector2(cx, 116.0), ww_txt, 18, Color(1.0, 0.92, 0.36), HORIZONTAL_ALIGNMENT_CENTER, 4)
	elif sim.elim_banner_timer > 0.0 and not sim.elim_banner_text.is_empty():
		var eb_box := Rect2(cx - 220.0, 112.0, 440.0, 38.0)
		_draw_sleek_pod(canvas, eb_box, Color(1.0, 0.28, 0.44), Color(1.0, 0.82, 0.24), 0.92, 0.16, true, _aa_lines)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(cx, 116.0), sim.elim_banner_text, 19, Color(1.0, 0.92, 0.38), HORIZONTAL_ALIGNMENT_CENTER, 4)
	elif sim.split_banner_timer > 0.0:
		var sp_good := sim.split_delta_sec <= 0.0
		var sp_col := Color(0.24, 0.98, 0.62) if sp_good else Color(1.0, 0.32, 0.44)
		var sp_box := Rect2(cx - 116.0, 112.0, 232.0, 36.0)
		_draw_sleek_pod(canvas, sp_box, sp_col, sp_col.darkened(0.2), 0.88, 0.16, true, _aa_lines)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(cx, 115.0), sim.split_label, 22, sp_col, HORIZONTAL_ALIGNMENT_CENTER, 3)

	# 3. TOP-RIGHT: NEON CIRCUIT RADAR & PLAYER/RIVAL MARKERS
	var tr := Rect2(_ox + BASE_W - 208.0, 18.0, 186.0, 160.0)
	_draw_sleek_pod(canvas, tr, biome_acc, biome_sec, 0.74, 0.10, false, _aa_lines)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(tr.position.x + 20.0, tr.position.y + 6.0), sim.track.short_name, 13, biome_acc.lightened(0.25), HORIZONTAL_ALIGNMENT_LEFT, 2)

	var map_c := tr.get_center() + Vector2(2.0, 8.0)
	var map_r := 58.0
	if _map_cache_track_id != sim.track.track_id or map_c.distance_squared_to(_map_cache_c) > 0.25 or absf(map_r - _map_cache_r) > 0.25 or _map_poly_bg.is_empty():
		_rebuild_minimap_cache(sim.track, map_c, map_r)
	canvas.draw_polyline(_map_poly_bg, Color(0.02, 0.03, 0.10, 0.92), 7.5, _aa_lines)
	canvas.draw_polyline(_map_poly_s1, Color(0.26, 0.92, 1.0), 3.2, _aa_lines)
	canvas.draw_polyline(_map_poly_s2, Color(1.0, 0.80, 0.24), 3.2, _aa_lines)
	canvas.draw_polyline(_map_poly_s3, Color(1.0, 0.32, 0.68), 3.2, _aa_lines)

	canvas.draw_circle(_map_sf_2d, 5.0, Color(0.04, 0.05, 0.12))
	canvas.draw_circle(_map_sf_2d, 3.5, Color(1.0, 0.92, 0.32))

	if sim.ghost_active:
		var gp_2d := map_c + sim.track.world_to_minimap(sim.ghost_pos) * map_r
		canvas.draw_circle(gp_2d, 4.5, Color(0.28, 0.96, 1.0, 0.90))

	for c in sim.cars:
		if c.is_player or c.eliminated:
			continue
		var cp_2d := map_c + sim.track.world_to_minimap(c.world_pos) * map_r
		var lc: Color = CarUpgrades3D.resolve_car_colors(c.livery_id, c.paint_id)["body"]
		canvas.draw_circle(cp_2d, 4.8, Color(0.02, 0.03, 0.09))
		canvas.draw_circle(cp_2d, 3.4, lc)

	var pp_2d := map_c + sim.track.world_to_minimap(p.world_pos) * map_r
	canvas.draw_circle(pp_2d, 6.8, Color(1.0, 0.20, 0.44, 0.45))
	canvas.draw_circle(pp_2d, 5.2, Color(0.02, 0.03, 0.09))
	canvas.draw_circle(pp_2d, 3.8, Color(1.0, 0.98, 0.96))

	# 4. STARTING GRID COUNTDOWN SIGNAL GANTRY
	if not sim.race_started:
		var cd_box := Rect2(cx - 172.0, 144.0, 344.0, 84.0)
		_draw_sleek_pod(canvas, cd_box, Color(1.0, 0.22, 0.44), Color(1.0, 0.72, 0.20), 0.88, 0.14, false, _aa_lines)
		var lit_lamps := clampi(4 - ceili(sim.countdown), 1, 3)
		for l_i in range(3):
			var l_pos := Vector2(cx - 72.0 + float(l_i) * 72.0, 174.0)
			var l_on := (l_i < lit_lamps)
			canvas.draw_circle(l_pos, 15.0, Color(0.03, 0.04, 0.10))
			if l_on:
				canvas.draw_circle(l_pos, 18.0, Color(1.0, 0.18, 0.34, 0.34))
				canvas.draw_circle(l_pos, 12.5, Color(1.0, 0.20, 0.32))
				canvas.draw_circle(l_pos - Vector2(3.0, 3.0), 4.5, Color(1.0, 0.82, 0.82))
			else:
				canvas.draw_circle(l_pos, 12.0, Color(0.22, 0.10, 0.16))
		var cd_msg := ("ROLLING %.0f KM/H // GET READY" % sim.rolling_start_kmh) if sim.rolling_start_kmh > 0.0 else "GET READY  //  REV ENGINE"
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(cx, 198.0), cd_msg, 18, Color(1.0, 0.86, 0.36), HORIZONTAL_ALIGNMENT_CENTER, 3)
	elif p.total_race_time < 0.85 and p.lap == 1:
		var go_box := Rect2(cx - 110.0, 144.0, 220.0, 56.0)
		_draw_sleek_pod(canvas, go_box, Color(0.22, 1.0, 0.62), Color(0.24, 0.90, 1.0), 0.90, 0.18, true, _aa_lines)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(cx, 149.0), "GO!!", 38, Color(0.36, 1.0, 0.68), HORIZONTAL_ALIGNMENT_CENTER, 5)

	# 5. BOTTOM-LEFT: 3-CHAMBER NITRO OVERDRIVE GAUGE & CIRCUIT BADGE
	var bl := Rect2(_ox + 22.0, _view_h - 122.0, 336.0, 100.0)
	var tier := p.get_drift_tier()
	var nitro_col := biome_acc
	if p.boost_timer > 0.0:
		nitro_col = Color(1.0, 0.74, 0.18)
	elif tier == 2:
		nitro_col = Color(1.0, 0.78, 0.18)
	elif tier >= 3:
		nitro_col = Color(1.0, 0.24, 0.76)
	_draw_sleek_pod(canvas, bl, nitro_col, biome_sec, 0.80, 0.16, p.boost_timer > 0.0 or tier >= 2, _aa_lines)

	var status_txt := "DRIFT NITRO"
	if p.boost_timer > 0.0:
		status_txt = "<< NITRO OVERDRIVE >>"
	elif p.is_drifting:
		status_txt = "DRIFT  +%d PTS" % roundi(p.active_drift_points)
	elif p.slipstream_level > 0.35:
		status_txt = ">> SLIPSTREAM TOW <<"
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(bl.position.x + 22.0, bl.position.y + 8.0), status_txt, 20, nitro_col, HORIZONTAL_ALIGNMENT_LEFT, 3)

	var max_b_dur := 1.82 + float(p.upg_nitro) * 0.13
	var total_charge := (p.boost_timer / max_b_dur) * 3.0 if p.boost_timer > 0.0 else p.drift_charge
	var tank_cols: Array[Color] = [Color(0.24, 0.92, 1.0), Color(1.0, 0.76, 0.18), Color(1.0, 0.22, 0.76)]
	for t_i in range(3):
		var tx := bl.position.x + 20.0 + float(t_i) * 98.0
		var ty := bl.position.y + 42.0
		var tw := 88.0
		var th := 18.0
		var t_sl := 8.0
		var bg_t := PackedVector2Array([
			Vector2(tx + t_sl, ty), Vector2(tx + tw + t_sl, ty),
			Vector2(tx + tw, ty + th), Vector2(tx, ty + th),
		])
		canvas.draw_colored_polygon(bg_t, Color(0.08, 0.11, 0.22, 0.95))

		var fill := clampf(total_charge - float(t_i), 0.0, 1.0)
		if fill > 0.01:
			var fw := tw * fill
			var fg_t := PackedVector2Array([
				Vector2(tx + t_sl, ty), Vector2(tx + fw + t_sl, ty),
				Vector2(tx + fw, ty + th), Vector2(tx, ty + th),
			])
			canvas.draw_colored_polygon(fg_t, tank_cols[t_i])
			var gl_t := PackedVector2Array([
				Vector2(tx + t_sl, ty + 2.0), Vector2(tx + fw + t_sl - 1.0, ty + 2.0),
				Vector2(tx + fw + t_sl - 3.0, ty + 6.0), Vector2(tx + t_sl - 2.0, ty + 6.0),
			])
			canvas.draw_colored_polygon(gl_t, Color(1.0, 1.0, 1.0, 0.42))
		canvas.draw_polyline(PackedVector2Array([bg_t[0], bg_t[1], bg_t[2], bg_t[3], bg_t[0]]), tank_cols[t_i].darkened(0.35), 1.6, _aa_lines)

	var is_drift_focus := (sim.mode == RaceSim.Mode.DRIFT_TRIAL) or (sim.mode == RaceSim.Mode.CAREER and sim.event_format == CareerData.EventFormat.DRIFT_SHOWDOWN) or (p.drift_score > 0)
	var sub_txt := ("STYLE  %d PTS" % p.drift_score) if is_drift_focus else ("%02d // %s" % [sim.track.track_id + 1, sim.track.track_name])
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(bl.position.x + 16.0, bl.position.y + 68.0), sub_txt, 15, Color(0.86, 0.92, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 3)

	# 6. BOTTOM-RIGHT: SWEEPING RADIAL ARC TACHOMETER, NEEDLE, GEAR & ITALIC SPEEDOMETER!
	var br := Rect2(_ox + BASE_W - 332.0, _view_h - 146.0, 310.0, 124.0)
	var max_rpm := p.base_redline_rpm + float(p.upg_engine) * 185.0
	var redline := p.rpm >= (max_rpm - 550.0) and (int(_ui_time * 18.0) % 2 == 0)
	var tach_acc := Color(1.0, 0.20, 0.42) if redline else biome_acc
	_draw_sleek_pod(canvas, br, tach_acc, Color(1.0, 0.72, 0.20), 0.82, 0.14, redline, _aa_lines)

	var dial_c := Vector2(br.position.x + 76.0, br.position.y + 72.0)
	var dial_r := 50.0
	var a_start := deg_to_rad(145.0)
	var a_span := deg_to_rad(235.0)
	if dial_c.distance_squared_to(_tach_cache_c) > 0.25 or _tach_seg_polys.is_empty():
		_rebuild_tach_cache(dial_c, dial_r, a_start, a_span)

	canvas.draw_polyline(_tach_bg_poly, Color(0.10, 0.14, 0.28, 0.95), 11.0, _aa_lines)

	var rpm_norm := clampf((p.rpm - 1000.0) / (max_rpm - 1000.0), 0.0, 1.0)
	var seg_count := 24
	for s_i in range(seg_count):
		var f0 := float(s_i) / float(seg_count)
		var sc := Color(0.22, 0.94, 1.0) if s_i < 14 else (Color(1.0, 0.78, 0.18) if s_i < 19 else Color(1.0, 0.18, 0.44))
		var lit := f0 <= rpm_norm
		canvas.draw_polyline(_tach_seg_polys[s_i], sc if lit else Color(0.14, 0.18, 0.32, 0.65), 9.5, _aa_lines)

	var needle_ang := a_start + a_span * rpm_norm
	var needle_dir := Vector2(cos(needle_ang), sin(needle_ang))
	canvas.draw_line(dial_c + needle_dir * 18.0, dial_c + needle_dir * (dial_r + 5.0), Color(1.0, 0.96, 0.86), 3.2, _aa_lines)
	canvas.draw_circle(dial_c, 22.0, Color(0.05, 0.08, 0.18, 0.96))
	canvas.draw_polyline(_tach_ring_poly, Color(1.0, 0.78, 0.24, 0.85), 2.0, _aa_lines)

	var gear_str := "R" if p.speed < -0.5 else str(p.gear)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(dial_c.x, dial_c.y - 17.0), gear_str, 26, Color(1.0, 0.86, 0.26), HORIZONTAL_ALIGNMENT_CENTER, 3)

	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(br.end.x - 22.0, br.position.y + 12.0), str(p.get_speed_kmh()), 56, Color(1.0, 0.99, 0.96), HORIZONTAL_ALIGNMENT_RIGHT, 5)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(br.end.x - 24.0, br.position.y + 82.0), "KM/H", 18, Color(0.46, 0.90, 1.0), HORIZONTAL_ALIGNMENT_RIGHT, 3)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(br.position.x + 144.0, br.position.y + 84.0), "%d RPM" % roundi(p.rpm), 14, Color(0.76, 0.84, 0.96), HORIZONTAL_ALIGNMENT_LEFT, 2)


func _draw_career_event_hud_pod(canvas: CanvasItem, game: SolsticeGame, sim: RaceSim) -> void:
	var ev := CareerData.get_event(sim.career_event_id)
	var lg := CareerData.get_league(int(ev["league"]))
	var lg_acc: Color = lg.get("accent", Color(0.26, 0.94, 1.0))
	var pod := Rect2(_ox + 22.0, 134.0, 286.0, 56.0)
	var fmt := sim.event_format

	if fmt == CareerData.EventFormat.ELIMINATION:
		var active_cnt := sim.get_active_car_count()
		var pos_num := sim.get_player_place()
		var danger := (pos_num >= active_cnt and active_cnt > 1) or (sim.elim_timer <= 4.5)
		var pulse := danger and (int(_ui_time * 12.0) % 2 == 0)
		var ko_acc := Color(1.0, 0.24, 0.42) if danger else Color(1.0, 0.80, 0.22)
		_draw_sleek_pod(canvas, pod, ko_acc, lg_acc, 0.86, 0.14, pulse, _aa_lines)
		var safety_txt := "DANGER • LAST!" if (pos_num >= active_cnt and active_cnt > 1) else ("SAFE (%s/%d)" % [place_label(pos_num), active_cnt])
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(pod.position.x + 16.0, pod.position.y + 7.0), "KNOCKOUT  •  " + safety_txt, 13, ko_acc.lightened(0.2), HORIZONTAL_ALIGNMENT_LEFT, 2)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(pod.position.x + 16.0, pod.position.y + 26.0), "KO IN  %.1fS" % sim.elim_timer, 20, Color(1.0, 0.96, 0.86), HORIZONTAL_ALIGNMENT_LEFT, 3)
	elif fmt == CareerData.EventFormat.TOUGE_DUEL:
		var gap := sim.get_duel_gap_seconds()
		var ahead := gap <= 0.0
		var d_acc := Color(0.28, 1.0, 0.66) if ahead else Color(1.0, 0.30, 0.56)
		_draw_sleek_pod(canvas, pod, d_acc, lg_acc, 0.84, 0.14, false, _aa_lines)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(pod.position.x + 16.0, pod.position.y + 7.0), "1V1 // VS " + sim.boss_name, 13, Color(1.0, 0.86, 0.32), HORIZONTAL_ALIGNMENT_LEFT, 2)
		var gap_str := ("AHEAD  -%.2fS" % absf(gap)) if ahead else ("BEHIND  +%.2fS" % absf(gap))
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(pod.position.x + 16.0, pod.position.y + 26.0), gap_str, 19, d_acc, HORIZONTAL_ALIGNMENT_LEFT, 3)
	elif fmt == CareerData.EventFormat.OVERTAKE_CHALLENGE:
		var passed := sim.get_overtakes_completed()
		var total_riv := maxi(1, sim.cars.size() - 1)
		var all_done := passed >= total_riv
		var ov_acc := Color(0.28, 1.0, 0.66) if all_done else Color(0.26, 0.94, 1.0)
		_draw_sleek_pod(canvas, pod, ov_acc, lg_acc, 0.84, 0.14, all_done, _aa_lines)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(pod.position.x + 16.0, pod.position.y + 7.0), "OVERTAKE MISSION", 13, Color(1.0, 0.84, 0.34), HORIZONTAL_ALIGNMENT_LEFT, 2)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(pod.position.x + 16.0, pod.position.y + 26.0), "PASSED  %d / %d  CARS" % [passed, total_riv], 19, ov_acc, HORIZONTAL_ALIGNMENT_LEFT, 3)
	elif fmt == CareerData.EventFormat.TIME_ATTACK and sim.target_medals.size() >= 3:
		var mr := sim.get_live_medal_rank()
		_draw_sleek_pod(canvas, pod, medal_color(mr if mr > 0 else 1), lg_acc, 0.84, 0.14, mr == 1, _aa_lines)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(pod.position.x + 16.0, pod.position.y + 6.0), "GOLD  " + format_time(sim.target_medals[0]), 16, Color(1.0, 0.88, 0.26), HORIZONTAL_ALIGNMENT_LEFT, 3)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(pod.position.x + 16.0, pod.position.y + 30.0), "SLV %s  •  BRZ %s" % [format_time(sim.target_medals[1]), format_time(sim.target_medals[2])], 12, Color(0.78, 0.90, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 2)
	elif fmt == CareerData.EventFormat.DRIFT_SHOWDOWN and sim.target_medals.size() >= 3:
		var mr_d := sim.get_live_medal_rank()
		_draw_sleek_pod(canvas, pod, medal_color(mr_d if mr_d > 0 else 1), lg_acc, 0.84, 0.14, mr_d == 1, _aa_lines)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(pod.position.x + 16.0, pod.position.y + 6.0), "GOLD  %d PTS" % roundi(sim.target_medals[0]), 16, Color(1.0, 0.88, 0.26), HORIZONTAL_ALIGNMENT_LEFT, 3)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(pod.position.x + 16.0, pod.position.y + 30.0), "SLV %d  •  BRZ %d PTS" % [roundi(sim.target_medals[1]), roundi(sim.target_medals[2])], 12, Color(0.78, 0.90, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 2)
	elif fmt == CareerData.EventFormat.CHAMPIONSHIP:
		_draw_sleek_pod(canvas, pod, Color(1.0, 0.84, 0.24), lg_acc, 0.84, 0.14, false, _aa_lines)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(pod.position.x + 16.0, pod.position.y + 7.0), "GT SERIES  •  RACE %d / %d" % [game.get_series_current_round() + 1, game.get_series_total_rounds()], 13, Color(1.0, 0.86, 0.34), HORIZONTAL_ALIGNMENT_LEFT, 2)
		var p_pts := game.get_player_cup_points()
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(pod.position.x + 16.0, pod.position.y + 26.0), "STANDINGS: %s (%d PTS)" % [place_label(game.get_player_cup_rank()), p_pts], 17, Color(0.46, 0.98, 0.78), HORIZONTAL_ALIGNMENT_LEFT, 3)
	else:
		_draw_sleek_pod(canvas, pod, lg_acc, Color(1.0, 0.78, 0.24), 0.82, 0.14, false, _aa_lines)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(pod.position.x + 16.0, pod.position.y + 7.0), CareerData.format_badge(fmt) + "  •  " + str(lg["tab"]), 12, lg_acc.lightened(0.22), HORIZONTAL_ALIGNMENT_LEFT, 2)
		var ev_title := str(ev["name"])
		if ev_title.length() > 28:
			ev_title = ev_title.substr(0, 27) + "."
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(pod.position.x + 16.0, pod.position.y + 27.0), ev_title, 15, Color(1.0, 0.97, 0.90), HORIZONTAL_ALIGNMENT_LEFT, 3)


# ==============================================================================
# 3D CAR DEALERSHIP SHOWROOM UI (Unobstructed Left 3D Pedestal + 8-Car Catalog)
# ==============================================================================

func _draw_dealership_showroom(canvas: CanvasItem, game: SolsticeGame) -> void:
	canvas.draw_rect(Rect2(_ox + 668.0, 94.0, _view_w - (_ox + 668.0), _view_h - 94.0), Color(0.012, 0.015, 0.055, 0.64), true)

	var d_cid := clampi(dealership_index, 0, CarCatalog.CAR_COUNT - 1)
	var d_spec := CarCatalog.get_car(d_cid)
	var d_owned := CareerData.is_car_owned(game.career, d_cid)
	var d_build := game.get_build_for_car(d_cid)
	var d_stats := CareerData.compute_stats(d_build["equipped_levels"] as Dictionary, d_cid)

	var act_cid := game.get_active_car_id()
	var act_spec := CarCatalog.get_car(act_cid)
	var act_build := game.get_build_for_car(act_cid)
	var act_stats := CareerData.compute_stats(act_build["equipped_levels"] as Dictionary, act_cid)

	var wallet := int(game.career.get("credits", 0))
	var owned_count := CareerData.get_owned_car_ids(game.career).size()

	var nin := bool(game.prefs.get("nintendo_glyphs", false))
	var g_ok := InputSetup.glyph("confirm", nin)
	var g_back := InputSetup.glyph("cancel", nin)
	var g_gar := InputSetup.glyph("garage", nin)
	var g_deal := InputSetup.glyph("dealer", nin)
	var g_page := InputSetup.glyph("page", nin)

	# 1. TOP HEADER BAR: AUTO PLAZA TITLE, GARAGE FLEET COUNT & WALLET CREDITS
	var hdr := Rect2(_ox + 22.0, 14.0, 1236.0, 72.0)
	_draw_sleek_pod(canvas, hdr, Color(1.0, 0.80, 0.24), Color(1.0, 0.28, 0.76), 0.90, 0.12, false, _aa_lines)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(hdr.position.x + 24.0, hdr.position.y + 7.0), "SOLSTICE AUTO PLAZA  //  3D CAR DEALERSHIP", 28, Color(1.0, 0.88, 0.30), HORIZONTAL_ALIGNMENT_LEFT, 5)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(hdr.position.x + 24.0, hdr.position.y + 44.0), "FLEET OWNED: %d / %d   •   DRIVING: #%s %s (PI %d)   •   %s ROTATE 360°" % [
		owned_count, CarCatalog.CAR_COUNT, str(act_spec["num"]), str(act_spec["short_name"]), int(act_stats["pi"]), g_page
	], 13, Color(0.72, 0.92, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 3)

	var wal_box := Rect2(hdr.end.x - 288.0, hdr.position.y + 10.0, 268.0, 52.0)
	_draw_sleek_pod(canvas, wal_box, Color(0.24, 1.0, 0.64), Color(1.0, 0.82, 0.24), 0.94, 0.16, true, _aa_lines)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(wal_box.position.x + 18.0, wal_box.position.y + 5.0), "CAREER CREDITS", 12, Color(0.68, 0.98, 0.82), HORIZONTAL_ALIGNMENT_LEFT, 2)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(wal_box.end.x - 16.0, wal_box.position.y + 18.0), CareerData.format_credits(wallet), 24, Color(1.0, 0.92, 0.34), HORIZONTAL_ALIGNMENT_RIGHT, 4)

	# 2. SHOWROOM MARQUEE BADGE ABOVE THE 3D TURNTABLE
	if not dealership_notice.is_empty():
		var nb := Rect2(_ox + 22.0, 96.0, 626.0, 42.0)
		_draw_sleek_pod(canvas, nb, Color(0.28, 1.0, 0.68), Color(1.0, 0.84, 0.24), 0.90, 0.16, true, _aa_lines)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(nb.get_center().x, nb.position.y + 9.0), dealership_notice, 17, Color(1.0, 0.94, 0.42), HORIZONTAL_ALIGNMENT_CENTER, 3)
	else:
		var mb := Rect2(_ox + 22.0, 96.0, 626.0, 54.0)
		_draw_sleek_pod(canvas, mb, d_spec["stripe"] as Color, Color(1.0, 0.82, 0.26), 0.82, 0.14, false, _aa_lines)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(mb.position.x + 18.0, mb.position.y + 5.0), "#%s  %s" % [str(d_spec["num"]), str(d_spec["name"])], 21, Color(1.0, 0.96, 0.88), HORIZONTAL_ALIGNMENT_LEFT, 4)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(mb.end.x - 18.0, mb.position.y + 7.0), "%s • %s" % [str(d_spec["origin"]), str(d_spec["drivetrain"])], 17, Color(1.0, 0.86, 0.32), HORIZONTAL_ALIGNMENT_RIGHT, 3)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(mb.position.x + 18.0, mb.position.y + 31.0), "%s   •   %s" % [str(d_spec["category"]), str(d_spec["engine_spec"])], 12, Color(0.68, 0.92, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 2)

	# 3. LOWER-LEFT COMPARATIVE ENGINEERING SPEC & SCOUTING POD (Below the 3D Pedestal!)
	var spec_pod := Rect2(_ox + 22.0, 670.0, 636.0, 236.0)
	_draw_sleek_pod(canvas, spec_pod, Color(1.0, 0.80, 0.24), Color(0.24, 0.92, 1.0), 0.88, 0.07, false, _aa_lines)

	var pi_diff := int(d_stats["pi"]) - int(act_stats["pi"])
	var diff_str := ""
	if d_cid != act_cid:
		diff_str = ("  (+%d VS ACTIVE)" % pi_diff) if pi_diff >= 0 else ("  (%d VS ACTIVE)" % pi_diff)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(spec_pod.position.x + 18.0, spec_pod.position.y + 9.0), "PI %d (%s)%s" % [int(d_stats["pi"]), str(d_stats["class_tag"]), diff_str], 17, Color(0.36, 1.0, 0.72) if pi_diff > 0 else Color(1.0, 0.88, 0.32), HORIZONTAL_ALIGNMENT_LEFT, 3)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(spec_pod.end.x - 18.0, spec_pod.position.y + 11.0), "TOP %d KM/H  •  MAX PI %d  •  %d RPM" % [
		int(d_stats["top_kmh"]), int(d_stats["max_pi"]), int(d_stats["redline_rpm"])
	], 13, Color(0.84, 0.94, 1.0), HORIZONTAL_ALIGNMENT_RIGHT, 2)

	var bar_defs: Array[Array] = [
		["TOP SPEED", "speed", Color(1.0, 0.56, 0.22)],
		["ACCELERATION", "accel", Color(1.0, 0.84, 0.24)],
		["CORNERING GRIP", "handling", Color(0.24, 0.94, 1.0)],
		["TURN-IN & BRAKES", "braking", Color(0.34, 0.98, 0.66)],
		["DRIFT & NITRO", "nitro", Color(1.0, 0.30, 0.78)],
	]
	for b_i in range(bar_defs.size()):
		var by := spec_pod.position.y + 40.0 + float(b_i) * 28.0
		var b_key := str(bar_defs[b_i][1])
		var b_col: Color = bar_defs[b_i][2]
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(spec_pod.position.x + 18.0, by), str(bar_defs[b_i][0]), 13, Color(0.80, 0.90, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 2)
		var bx := spec_pod.position.x + 186.0
		var bw := 428.0
		var bh := 13.0
		canvas.draw_rect(Rect2(bx, by + 3.0, bw, bh), Color(0.08, 0.11, 0.22, 0.95), true)
		var d_v := float(d_stats[b_key])
		var a_v := float(act_stats[b_key])
		if d_v > a_v + 0.005:
			canvas.draw_rect(Rect2(bx, by + 3.0, bw * a_v, bh), b_col, true)
			canvas.draw_rect(Rect2(bx + bw * a_v, by + 3.0, bw * (d_v - a_v), bh), Color(0.26, 1.0, 0.60, 0.95), true)
		else:
			canvas.draw_rect(Rect2(bx, by + 3.0, bw * d_v, bh), b_col, true)
		if d_cid != act_cid:
			var mark_x := bx + bw * a_v
			canvas.draw_line(Vector2(mark_x, by + 1.0), Vector2(mark_x, by + bh + 5.0), Color(1.0, 1.0, 1.0, 0.92), 2.2, _aa_lines)
		canvas.draw_rect(Rect2(bx, by + 3.0, bw, bh), b_col.darkened(0.35), false, 1.3)

	# Split Engineering Scouting Blurb cleanly across 2 lines inside the Dossier Pod
	var blurb := str(d_spec["blurb"])
	var line_a := blurb
	var line_b := ""
	if blurb.length() > 62:
		var split_at := blurb.rfind(" ", 62)
		if split_at > 20:
			line_a = blurb.substr(0, split_at)
			line_b = blurb.substr(split_at + 1)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(spec_pod.position.x + 18.0, spec_pod.position.y + 185.0), line_a, 12, Color(0.96, 0.92, 0.76), HORIZONTAL_ALIGNMENT_LEFT, 2)
	if not line_b.is_empty():
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(spec_pod.position.x + 18.0, spec_pod.position.y + 205.0), line_b, 12, Color(0.96, 0.92, 0.76), HORIZONTAL_ALIGNMENT_LEFT, 2)

	# 4. RIGHT COLUMN: ALL 8 BESPOKE DEALERSHIP MACHINES + BUY / DRIVE & EXIT BUTTONS
	var rx := _ox + 678.0
	var rw := 578.0
	for i in range(CarCatalog.CAR_COUNT):
		var c := CarCatalog.get_car(i)
		var sel := (d_cid == i)
		var is_own := CareerData.is_car_owned(game.career, i)
		var is_act := (act_cid == i)
		var cb := game.get_build_for_car(i)
		var cst := CareerData.compute_stats(cb["equipped_levels"] as Dictionary, i)
		var c_cols := CarUpgrades3D.resolve_car_colors(i, int(cb["paint_id"]))
		var c_body: Color = c_cols["body"]
		var c_stripe: Color = c_cols["stripe"]

		var card := Rect2(rx, 96.0 + float(i) * 73.0, rw, 66.0)
		var border_a := Color(1.0, 0.86, 0.26) if sel else (Color(0.28, 0.94, 0.68) if is_act else Color(0.26, 0.36, 0.56))
		var border_b := c_stripe if sel else Color(0.20, 0.28, 0.46)
		_draw_sleek_pod(canvas, card, border_a, border_b, 0.93 if sel else 0.78, 0.12, sel, _aa_lines)

		var sw := Rect2(card.position.x + 14.0, card.position.y + 12.0, 22.0, 42.0)
		canvas.draw_rect(sw, c_body, true)
		canvas.draw_rect(Rect2(sw.position.x, sw.position.y + 15.0, sw.size.x, 11.0), c_stripe, true)
		canvas.draw_rect(sw, Color(1.0, 1.0, 1.0, 0.85), false, 1.5)

		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(card.position.x + 48.0, card.position.y + 7.0), "#%s  %s" % [str(c["num"]), str(c["name"])], 18, Color(1.0, 0.96, 0.88) if sel else Color(0.90, 0.95, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 3)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(card.position.x + 48.0, card.position.y + 37.0), "%s  •  %s  •  PI %d (MAX %d)" % [
			str(c["drivetrain"]), str(c["engine_spec"]), int(cst["pi"]), int(cst["max_pi"])
		], 12, Color(0.68, 0.88, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 2)

		var price := int(c["price"])
		var tag_txt := ""
		var tag_col := Color(1.0, 0.88, 0.28)
		if is_act:
			tag_txt = "DRIVING"
			tag_col = Color(0.32, 1.0, 0.70)
		elif is_own:
			tag_txt = "OWNED"
			tag_col = Color(0.36, 0.94, 1.0)
		else:
			tag_txt = CareerData.format_credits(price)
			tag_col = Color(1.0, 0.90, 0.30) if wallet >= price else Color(1.0, 0.42, 0.50)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(card.end.x - 16.0, card.position.y + 18.0), tag_txt, 18, tag_col, HORIZONTAL_ALIGNMENT_RIGHT, 3)

		touch_boxes.append({"rect": card, "kind": "dealership_row", "index": i})

	# Primary Buy / Drive / Tune Action Button
	var d_price := int(d_spec["price"])
	var can_buy := d_owned or (wallet >= d_price)
	var buy_box := Rect2(rx, 690.0, rw, 56.0)
	_draw_sleek_pod(canvas, buy_box, Color(0.26, 1.0, 0.68) if can_buy else Color(1.0, 0.38, 0.48), Color(1.0, 0.84, 0.24), 0.94, 0.14, can_buy, _aa_lines)
	var cta_txt := ""
	if d_cid == act_cid:
		cta_txt = "%s OPEN 3D TUNING SHOP FOR #%s %s >>" % [g_ok, str(d_spec["num"]), str(d_spec["short_name"])]
	elif d_owned:
		cta_txt = "%s GET IN & DRIVE #%s %s >>" % [g_ok, str(d_spec["num"]), str(d_spec["name"])]
	elif wallet >= d_price:
		cta_txt = "%s BUY #%s %s  (%s) >>" % [g_ok, str(d_spec["num"]), str(d_spec["short_name"]), CareerData.format_credits(d_price)]
	else:
		cta_txt = "NEED %s MORE CREDITS" % CareerData.format_credits(d_price - wallet)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(buy_box.get_center().x, buy_box.position.y + 13.0), cta_txt, 20, Color(0.38, 1.0, 0.74) if can_buy else Color(1.0, 0.68, 0.72), HORIZONTAL_ALIGNMENT_CENTER, 4)
	touch_boxes.append({"rect": buy_box, "kind": "dealership_buy", "index": d_cid})

	var back_box := Rect2(rx, 756.0, rw, 50.0)
	_draw_sleek_pod(canvas, back_box, Color(0.34, 0.74, 1.0), Color(0.24, 0.92, 1.0), 0.86, 0.14, false, _aa_lines)
	var deal_exit_lbl := "EXIT & RESUME RACE" if game._dealership_return_target == "pause" else ("BACK TO RESULTS" if game._dealership_return_target == "results" else "EXIT TO HUB")
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(back_box.get_center().x, back_box.position.y + 12.0), "<<  %s  %s     •     %s 3D TUNING SHOP" % [deal_exit_lbl, g_back, g_gar], 18, Color(0.92, 0.97, 1.0), HORIZONTAL_ALIGNMENT_CENTER, 3)
	touch_boxes.append({"rect": back_box, "kind": "dealership_back", "index": 0})

	_draw_text_crisp(canvas, FONT_BOLD, Vector2(_view_w * 0.5, 916.0), "%s BUY / SELECT CAR     [UP/DOWN] BROWSE 8 CARS     %s ROTATE 3D     %s TUNING SHOP     %s EXIT" % [g_ok, g_page, g_gar, g_back], 15, Color(1.0, 0.84, 0.36), HORIZONTAL_ALIGNMENT_CENTER, 3)


# ==============================================================================
# 3D TUNING SHOP & GARAGE SHOWROOM UI (Unobstructed Left 3D Turntable + Right Shop)
# ==============================================================================

func _draw_garage_tuning_shop(canvas: CanvasItem, game: SolsticeGame) -> void:
	# Right-column subtle backdrop only — keep left 54% completely transparent for the 3D Showroom Turntable!
	canvas.draw_rect(Rect2(_ox + 668.0, 96.0, _view_w - (_ox + 668.0), _view_h - 96.0), Color(0.01, 0.015, 0.06, 0.58), true)

	var eq_levels := game.get_equipped_upgrades()
	var liv_idx := posmod(int(game.prefs.get("livery_id", game.get_active_car_id())), CarCatalog.CAR_COUNT)
	var liv: Dictionary = CarCatalog.get_car(liv_idx)
	var cur_stats := CareerData.compute_stats(eq_levels, liv_idx)
	var prev_spec := game.get_garage_preview_spec()
	var prev_stats := CareerData.compute_stats(prev_spec["levels"] as Dictionary, int(prev_spec["livery_id"]))
	var wallet := int(game.career.get("credits", 0))

	var nin_g := bool(game.prefs.get("nintendo_glyphs", false))
	var gg_ok := InputSetup.glyph("confirm", nin_g)
	var gg_back := InputSetup.glyph("cancel", nin_g)
	var gg_deal := InputSetup.glyph("dealer", nin_g)
	var gg_page := InputSetup.glyph("page", nin_g)

	# 1. TOP HEADER BAR: GARAGE TITLE, MACHINE RATING & WALLET CREDITS
	var hdr := Rect2(_ox + 22.0, 14.0, 1236.0, 72.0)
	_draw_sleek_pod(canvas, hdr, Color(0.24, 0.96, 1.0), Color(1.0, 0.28, 0.78), 0.88, 0.12, false, _aa_lines)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(hdr.position.x + 24.0, hdr.position.y + 7.0), "SOLSTICE WORKS  //  3D TUNING SHOP", 30, Color(1.0, 0.86, 0.28), HORIZONTAL_ALIGNMENT_LEFT, 5)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(hdr.position.x + 24.0, hdr.position.y + 44.0), "#%s %s   •   %s   •   PI %d   •   %s ROTATE TURNTABLE" % [
		str(liv["num"]), str(liv["name"]), str(cur_stats["class_tag"]), int(cur_stats["pi"]), gg_page
	], 14, Color(0.68, 0.92, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 3)

	var wal_box := Rect2(hdr.end.x - 288.0, hdr.position.y + 10.0, 268.0, 52.0)
	_draw_sleek_pod(canvas, wal_box, Color(0.24, 1.0, 0.64), Color(1.0, 0.82, 0.24), 0.94, 0.16, true, _aa_lines)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(wal_box.position.x + 18.0, wal_box.position.y + 5.0), "CAREER CREDITS", 12, Color(0.68, 0.98, 0.82), HORIZONTAL_ALIGNMENT_LEFT, 2)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(wal_box.end.x - 16.0, wal_box.position.y + 18.0), CareerData.format_credits(wallet), 24, Color(1.0, 0.92, 0.34), HORIZONTAL_ALIGNMENT_RIGHT, 4)

	# 2. LOWER-LEFT COMPACT DYNO PERFORMANCE TELEMETRY POD (Below the 3D Turntable!)
	var dyno := Rect2(_ox + 22.0, 692.0, 636.0, 212.0)
	_draw_sleek_pod(canvas, dyno, Color(0.26, 0.92, 1.0), Color(1.0, 0.68, 0.22), 0.86, 0.08, false, _aa_lines)
	var pi_delta := int(prev_stats["pi"]) - int(cur_stats["pi"])
	var pi_txt := "PI %d (%s)" % [int(cur_stats["pi"]), str(cur_stats["class_tag"])]
	if pi_delta > 0:
		pi_txt = "PI %d >> %d (+%d)" % [int(cur_stats["pi"]), int(prev_stats["pi"]), pi_delta]
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(dyno.position.x + 20.0, dyno.position.y + 11.0), "DYNO // " + pi_txt, 17, Color(0.32, 1.0, 0.72) if pi_delta > 0 else Color(1.0, 0.88, 0.32), HORIZONTAL_ALIGNMENT_LEFT, 3)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(dyno.end.x - 20.0, dyno.position.y + 13.0), "TOP: %d KM/H  (NITRO %d)" % [int(prev_stats["top_kmh"]), int(prev_stats["boost_kmh"])], 14, Color(0.82, 0.94, 1.0), HORIZONTAL_ALIGNMENT_RIGHT, 2)

	var bar_defs: Array[Array] = [
		["TOP SPEED", "speed", Color(1.0, 0.56, 0.22)],
		["ACCELERATION", "accel", Color(1.0, 0.84, 0.24)],
		["AERO GRIP", "handling", Color(0.24, 0.94, 1.0)],
		["BRAKES & STANCE", "braking", Color(0.34, 0.98, 0.66)],
		["NITRO OVERDRIVE", "nitro", Color(1.0, 0.30, 0.78)],
	]
	for b_i in range(bar_defs.size()):
		var by := dyno.position.y + 46.0 + float(b_i) * 31.0
		var b_key := str(bar_defs[b_i][1])
		var b_col: Color = bar_defs[b_i][2]
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(dyno.position.x + 20.0, by), str(bar_defs[b_i][0]), 14, Color(0.80, 0.90, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 2)
		var bx := dyno.position.x + 188.0
		var bw := 422.0
		var bh := 14.0
		canvas.draw_rect(Rect2(bx, by + 3.0, bw, bh), Color(0.08, 0.11, 0.22, 0.95), true)
		var cur_v := float(cur_stats[b_key])
		var prv_v := float(prev_stats[b_key])
		if prv_v > cur_v + 0.002:
			canvas.draw_rect(Rect2(bx, by + 3.0, bw * prv_v, bh), Color(0.26, 1.0, 0.58, 0.92), true)
		canvas.draw_rect(Rect2(bx, by + 3.0, bw * cur_v, bh), b_col, true)
		canvas.draw_rect(Rect2(bx, by + 3.0, bw, bh), b_col.darkened(0.35), false, 1.4)

	if not garage_notice.is_empty():
		var nb := Rect2(_ox + 22.0, 98.0, 620.0, 38.0)
		_draw_sleek_pod(canvas, nb, Color(1.0, 0.84, 0.24), Color(0.24, 0.96, 1.0), 0.86, 0.16, true, _aa_lines)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(nb.get_center().x, nb.position.y + 7.0), garage_notice, 17, Color(1.0, 0.94, 0.42), HORIZONTAL_ALIGNMENT_CENTER, 3)
	elif garage_row < 4:
		var pk := CareerData.UPGRADE_KEYS[garage_row]
		var p_own := int((game.career["owned_levels"] as Dictionary).get(pk, 0))
		if p_own < CareerData.MAX_LEVEL:
			var p_tree: Dictionary = CareerData.UPGRADE_TREES[pk]
			var pb := Rect2(_ox + 22.0, 98.0, 560.0, 36.0)
			_draw_sleek_pod(canvas, pb, p_tree["accent"], Color(0.24, 1.0, 0.66), 0.78, 0.16, false, _aa_lines)
			_draw_text_crisp(canvas, FONT_BOLD, Vector2(pb.position.x + 16.0, pb.position.y + 7.0), "3D LIVE PREVIEW:  " + str((p_tree["visual_desc"] as Array)[p_own + 1]), 14, Color(0.72, 1.0, 0.86), HORIZONTAL_ALIGNMENT_LEFT, 2)

	# 3. RIGHT COLUMN: 4 ENGINEERING UPGRADE CARDS + PAINT / UNDERGLOW / CHASSIS / EXIT
	var rx := _ox + 680.0
	var rw := 576.0
	for u_i in range(4):
		var uk := CareerData.UPGRADE_KEYS[u_i]
		var tree: Dictionary = CareerData.UPGRADE_TREES[uk]
		var acc: Color = tree["accent"]
		var own_lv := int((game.career["owned_levels"] as Dictionary).get(uk, 0))
		var eq_lv := int((game.career["equipped_levels"] as Dictionary).get(uk, 0))
		var sel := (garage_row == u_i)
		var card := Rect2(rx, 98.0 + float(u_i) * 124.0, rw, 114.0)
		_draw_sleek_pod(canvas, card, acc if sel else Color(0.26, 0.36, 0.56), Color(0.24, 1.0, 0.66) if sel else acc.darkened(0.3), 0.92 if sel else 0.80, 0.10, sel, _aa_lines)

		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(card.position.x + 18.0, card.position.y + 8.0), str(tree["title"]), 20, acc.lightened(0.2) if sel else Color(0.92, 0.96, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 3)

		for p_i in range(4):
			var pip_x := card.position.x + 292.0 + float(p_i) * 32.0
			var pip_y := card.position.y + 13.0
			var is_eq := (p_i < eq_lv)
			var is_own := (p_i < own_lv)
			var is_prv := sel and (own_lv < 4) and (p_i == own_lv)
			var pc := acc if is_eq else (Color(0.26, 1.0, 0.62, 0.78) if is_prv else (Color(0.45, 0.55, 0.72) if is_own else Color(0.12, 0.16, 0.28)))
			var ppts := PackedVector2Array([
				Vector2(pip_x + 4.0, pip_y), Vector2(pip_x + 26.0, pip_y),
				Vector2(pip_x + 22.0, pip_y + 14.0), Vector2(pip_x, pip_y + 14.0),
			])
			canvas.draw_colored_polygon(ppts, pc)

		var price_txt := "MAX WORKS"
		var price_col := Color(0.36, 1.0, 0.70)
		if own_lv < CareerData.MAX_LEVEL:
			var cost := int((tree["costs"] as Array)[own_lv + 1])
			price_txt = gg_ok + " " + CareerData.format_credits(cost)
			price_col = Color(1.0, 0.90, 0.30) if wallet >= cost else Color(1.0, 0.38, 0.48)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(card.end.x - 16.0, card.position.y + 8.0), price_txt, 18, price_col, HORIZONTAL_ALIGNMENT_RIGHT, 3)

		var shown_lv := mini(own_lv + 1, 4) if (sel and own_lv < 4) else eq_lv
		var d_copy := CareerData.get_dynamic_upgrade_copy(liv_idx, uk, shown_lv)
		var tier_label := ("NEXT -> " if (sel and own_lv < 4) else "ACTIVE: ") + str(d_copy["tier"])
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(card.position.x + 18.0, card.position.y + 42.0), tier_label, 14, Color(1.0, 0.96, 0.86), HORIZONTAL_ALIGNMENT_LEFT, 2)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(card.position.x + 18.0, card.position.y + 65.0), str(d_copy["perf"]), 13, Color(0.68, 0.90, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 2)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(card.position.x + 18.0, card.position.y + 86.0), str(d_copy["vis"]), 13, Color(0.46, 0.98, 0.74) if shown_lv > 0 else Color(0.58, 0.68, 0.84), HORIZONTAL_ALIGNMENT_LEFT, 2)

		touch_boxes.append({"rect": card, "kind": "garage_row", "index": u_i})

	var pid := clampi(preview_paint_id if garage_row == 4 else int(game.career.get("paint_id", 0)), 0, CareerData.PAINT_FINISHES.size() - 1)
	var pf: Dictionary = CareerData.PAINT_FINISHES[pid]
	var p_owned := (game.career["owned_paints"] as Array).has(pid)
	var p_tag := ("OWNED" if p_owned else CareerData.format_credits(int(pf["cost"])))

	var uid := clampi(preview_underglow_id if garage_row == 5 else int(game.career.get("underglow_id", 0)), 0, CareerData.UNDERGLOW_PRESETS.size() - 1)
	var up: Dictionary = CareerData.UNDERGLOW_PRESETS[uid]
	var u_owned := (game.career["owned_underglows"] as Array).has(uid)
	var u_tag := ("OWNED" if u_owned else CareerData.format_credits(int(up["cost"])))

	var owned_cnt := CareerData.get_owned_car_ids(game.career).size()
	var garage_car_lbl := ("< #%s %s >  (%d/%d)" % [str(liv["num"]), str(liv["name"]), owned_cnt, CarCatalog.CAR_COUNT]) if owned_cnt > 1 else ("#%s %s  (%s DEALERSHIP)" % [str(liv["num"]), str(liv["short_name"]), gg_ok])
	var custom_rows: Array[Array] = [
		["CLEARCOAT:", "< " + str(pf["name"]) + " >   [" + p_tag + "]", pf["body"] as Color],
		["UNDERGLOW:", "< " + str(up["name"]) + " >   [" + u_tag + "]", up["col"] as Color],
		["GARAGE CAR:", garage_car_lbl, liv["stripe"] as Color],
	]
	for c_i in range(3):
		var r_idx := 4 + c_i
		var c_sel := (garage_row == r_idx)
		var cr_box := Rect2(rx, 600.0 + float(c_i) * 58.0, rw, 50.0)
		var sw_c: Color = custom_rows[c_i][2]
		_draw_sleek_pod(canvas, cr_box, sw_c if c_sel else Color(0.28, 0.38, 0.58), Color(0.24, 0.94, 1.0), 0.92 if c_sel else 0.80, 0.14, c_sel, _aa_lines)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(cr_box.position.x + 18.0, cr_box.position.y + 13.0), str(custom_rows[c_i][0]), 16, Color(0.74, 0.88, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 2)
		canvas.draw_rect(Rect2(cr_box.position.x + 136.0, cr_box.position.y + 13.0, 26.0, 24.0), sw_c, true)
		canvas.draw_rect(Rect2(cr_box.position.x + 136.0, cr_box.position.y + 13.0, 26.0, 24.0), Color.WHITE, false, 1.6)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(cr_box.end.x - 16.0, cr_box.position.y + 12.0), str(custom_rows[c_i][1]), 17, Color(1.0, 0.92, 0.34) if c_sel else Color(0.95, 0.98, 1.0), HORIZONTAL_ALIGNMENT_RIGHT, 3)
		touch_boxes.append({"rect": cr_box, "kind": "garage_row", "index": r_idx})

	var ex_sel := (garage_row == 7)
	var ex_box := Rect2(rx, 782.0, rw, 62.0)
	_draw_sleek_pod(canvas, ex_box, Color(0.24, 1.0, 0.66) if ex_sel else Color(0.28, 0.56, 0.72), Color(0.24, 0.92, 1.0), 0.94 if ex_sel else 0.84, 0.14, ex_sel, _aa_lines)
	var gar_exit_txt := "<<  SAVE TUNING & BACK TO HUB"
	if game._garage_return_target == "pause":
		gar_exit_txt = "<<  SAVE TUNING & RESUME RACE"
	elif game._garage_return_target == "results":
		gar_exit_txt = "<<  SAVE TUNING & BACK TO RESULTS"
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(ex_box.get_center().x, ex_box.position.y + 14.0), gar_exit_txt, 24, Color(0.38, 1.0, 0.72) if ex_sel else Color(0.94, 0.98, 1.0), HORIZONTAL_ALIGNMENT_CENTER, 4)
	touch_boxes.append({"rect": ex_box, "kind": "garage_back", "index": 7})

	_draw_text_crisp(canvas, FONT_BOLD, Vector2(_view_w * 0.5, 916.0), "%s BUY / INSTALL     [UP/DOWN] PART     [LEFT/RIGHT] PAINT / DETUNE     %s CAR DEALERSHIP     %s EXIT" % [gg_ok, gg_deal, gg_back], 15, Color(1.0, 0.84, 0.36), HORIZONTAL_ALIGNMENT_CENTER, 3)


# ==============================================================================
# GRAN TURISMO 5-LEAGUE CAREER HALL & 12-CIRCUIT WORLD TOUR ATLAS
# ==============================================================================

func _draw_track_select(canvas: CanvasItem, game: SolsticeGame, sim: RaceSim, records: Dictionary) -> void:
	canvas.draw_rect(Rect2(0.0, 0.0, _ox + 566.0, _view_h), Color(0.01, 0.015, 0.06, 0.56), true)
	canvas.draw_rect(Rect2(_ox + 566.0, _view_h - 492.0, _view_w - (_ox + 566.0), 492.0), Color(0.01, 0.015, 0.06, 0.44), true)

	var is_career_mode := (selected_mode == RaceSim.Mode.CAREER)
	var nin_t := bool(game.prefs.get("nintendo_glyphs", false))
	var hi_eid := get_highlighted_career_event_id()
	var hi_ev := CareerData.get_event(hi_eid)
	var hi_tid := get_highlighted_track_id()
	var hi_def := TrackCatalog.get_track_def(hi_tid)
	var t_acc: Color = hi_def.get("accent", Color(0.24, 0.92, 1.0))
	var t_sec: Color = hi_def.get("secondary", Color(1.0, 0.24, 0.68))
	var sel_car_id := posmod(selected_livery, CarCatalog.CAR_COUNT)
	var sel_build := game.get_build_for_car(sel_car_id)
	var eq_stats := CareerData.compute_stats(sel_build["equipped_levels"] as Dictionary, sel_car_id)
	var wallet := int(game.career.get("credits", 0))
	var owned_fleet := CareerData.get_owned_car_ids(game.career).size()

	var banner_acc: Color = (CareerData.get_league(selected_league)["accent"] as Color) if is_career_mode else TrackCatalog.CUP_ACCENTS[clampi(selected_cup, 0, 2)]

	# 1. TOP BANNER: WALLET, MACHINE RATING, CAREER MEDALS & 5 GT LEAGUE TABS (or 3 FREE-PLAY CUP TABS)
	var hdr := Rect2(_ox + 22.0, 14.0, 1236.0, 76.0)
	_draw_sleek_pod(canvas, hdr, banner_acc, t_acc, 0.88, 0.12, false, _aa_lines)

	var hdr_title := "SOLSTICE GP  //  GT CAREER HALL" if is_career_mode else "SOLSTICE GP  //  WORLD TOUR ATLAS"
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(hdr.position.x + 22.0, hdr.position.y + 8.0), hdr_title, 24, Color(1.0, 0.88, 0.30), HORIZONTAL_ALIGNMENT_LEFT, 5)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(hdr.position.x + 22.0, hdr.position.y + 44.0), "%s   •   PI %d (%s)   •   FLEET %d/%d   •   MEDALS %d/%d" % [
		CareerData.format_credits(wallet), int(eq_stats["pi"]), str(eq_stats["class_tag"]),
		owned_fleet, CarCatalog.CAR_COUNT,
		CareerData.total_career_medals(game.career), CareerData.TOTAL_EVENTS
	], 13, Color(0.46, 0.98, 0.76), HORIZONTAL_ALIGNMENT_LEFT, 3)

	if is_career_mode:
		for l_i in range(CareerData.LEAGUE_COUNT):
			var lg := CareerData.get_league(l_i)
			var l_sel := (selected_league == l_i)
			var l_acc: Color = lg["accent"]
			var l_unlocked := CareerData.is_league_unlocked(game.career, l_i)
			var l_rect := Rect2(_ox + 522.0 + float(l_i) * 145.0, 23.0, 138.0, 58.0)
			_draw_sleek_pod(canvas, l_rect, l_acc if l_sel else Color(0.28, 0.38, 0.58), l_acc.darkened(0.22), 0.94 if l_sel else 0.74, 0.13, l_sel, _aa_lines)
			_draw_text_crisp(canvas, FONT_ITALIC if l_sel else FONT_BOLD, Vector2(l_rect.get_center().x, l_rect.position.y + 6.0), str(lg["tab"]), 16, l_acc if l_sel else (Color(0.84, 0.90, 0.99) if l_unlocked else Color(0.56, 0.62, 0.74)), HORIZONTAL_ALIGNMENT_CENTER, 3)
			var l_medals := CareerData.count_league_medals(game.career, l_i)
			var l_golds := CareerData.count_league_golds(game.career, l_i)
			var l_sub := ""
			var l_col := Color(0.76, 0.90, 1.0)
			if not l_unlocked:
				l_sub = "LOCK (%d MED)" % int(lg["req_medals"])
				l_col = Color(1.0, 0.46, 0.48)
			elif l_golds == 4:
				l_sub = "4/4 GOLD"
				l_col = Color(1.0, 0.90, 0.28)
			else:
				l_sub = "MEDALS %d/4" % l_medals
			_draw_text_crisp(canvas, FONT_BOLD, Vector2(l_rect.get_center().x, l_rect.position.y + 33.0), l_sub, 11, l_col, HORIZONTAL_ALIGNMENT_CENTER, 2)
			touch_boxes.append({"rect": l_rect, "kind": "select_league", "index": l_i})
	else:
		var cup_trophies: Dictionary = records.get("cup_trophies", {}) if (records.get("cup_trophies") is Dictionary) else {}
		for c_i in range(TrackCatalog.CUP_COUNT):
			var c_sel := (selected_cup == c_i)
			var c_rect := Rect2(_ox + 546.0 + float(c_i) * 234.0, 23.0, 222.0, 58.0)
			var ca: Color = TrackCatalog.CUP_ACCENTS[c_i]
			_draw_sleek_pod(canvas, c_rect, ca if c_sel else Color(0.28, 0.38, 0.58), ca.darkened(0.2), 0.94 if c_sel else 0.72, 0.14, c_sel, _aa_lines)
			_draw_text_crisp(canvas, FONT_ITALIC if c_sel else FONT_BOLD, Vector2(c_rect.get_center().x, c_rect.position.y + 6.0), TrackCatalog.CUP_NAMES[c_i], 17, ca if c_sel else Color(0.80, 0.88, 0.98), HORIZONTAL_ALIGNMENT_CENTER, 3)
			var tr_rank := int(cup_trophies.get(str(c_i), 0))
			var sub_cup := trophy_label(tr_rank) if tr_rank > 0 else ("TRACKS %02d-%02d" % [c_i * 4 + 1, c_i * 4 + 4])
			_draw_text_crisp(canvas, FONT_BOLD, Vector2(c_rect.get_center().x, c_rect.position.y + 33.0), sub_cup, 12, Color(0.76, 0.90, 1.0), HORIZONTAL_ALIGNMENT_CENTER, 2)
			touch_boxes.append({"rect": c_rect, "kind": "select_cup", "index": c_i})

	# 2. LEFT COLUMN: 4 GRAN TURISMO CAREER EVENT CARDS (or 4 FREE-PLAY CIRCUIT CARDS)
	if is_career_mode:
		var lg_eids := CareerData.get_league_event_ids(selected_league)
		var lg_unlocked := CareerData.is_league_unlocked(game.career, selected_league)
		for r_i in range(4):
			var eid := lg_eids[r_i]
			var ev := CareerData.get_event(eid)
			var ev_tid := int(ev["track_id"])
			var td := TrackCatalog.get_track_def(ev_tid)
			var is_row_sel := (select_row == r_i)
			var is_ev_active := (hi_eid == eid)
			var card := Rect2(_ox + 26.0, 102.0 + float(r_i) * 160.0, 524.0, 146.0)
			var ca: Color = td.get("accent", Color(0.24, 0.92, 1.0)) if lg_unlocked else Color(0.45, 0.48, 0.58)
			var cb: Color = td.get("secondary", Color(1.0, 0.24, 0.68)) if lg_unlocked else Color(0.35, 0.30, 0.42)
			_draw_sleek_pod(canvas, card, ca if is_ev_active else Color(0.26, 0.36, 0.56), cb if is_row_sel else Color(0.20, 0.28, 0.46), 0.92 if is_ev_active else 0.76, 0.11, is_row_sel, _aa_lines)

			var badge := Rect2(card.position.x + 16.0, card.position.y + 14.0, 72.0, 48.0)
			_draw_sleek_pod(canvas, badge, ca, cb, 0.95, 0.14, is_ev_active, _aa_lines)
			var code_txt := str(ev["short_code"]) if lg_unlocked else "LOCK"
			_draw_text_crisp(canvas, FONT_ITALIC, Vector2(badge.get_center().x, badge.position.y + 10.0), code_txt, 18, ca, HORIZONTAL_ALIGNMENT_CENTER, 3)

			var best_plc := CareerData.get_event_best_place(game.career, eid)
			if best_plc >= 1 and best_plc <= 3:
				_draw_text_crisp(canvas, FONT_ITALIC, Vector2(card.end.x - 16.0, card.position.y + 13.0), CareerData.medal_label(best_plc), 14, medal_color(best_plc), HORIZONTAL_ALIGNMENT_RIGHT, 3)

			_draw_text_crisp(canvas, FONT_ITALIC, Vector2(card.position.x + 98.0, card.position.y + 12.0), str(ev["name"]), 19, Color(1.0, 0.98, 0.92) if lg_unlocked else Color(0.62, 0.68, 0.78), HORIZONTAL_ALIGNMENT_LEFT, 4)
			_draw_text_crisp(canvas, FONT_BOLD, Vector2(card.position.x + 98.0, card.position.y + 41.0), str(ev["subtitle"]), 12, ca.lightened(0.22), HORIZONTAL_ALIGNMENT_LEFT, 2)

			var fmt := int(ev["format"])
			var track_line := "%02d %s  •  %d LAPS  •  %s" % [ev_tid + 1, str(td["short_name"]), int(ev["laps"]), CareerData.format_badge(fmt)]
			if fmt == CareerData.EventFormat.CHAMPIONSHIP and (ev.get("series_tracks") is Array):
				var st_arr: Array = ev["series_tracks"]
				track_line = "3-RACE SERIES: %s -> %s -> %s" % [
					str(TrackCatalog.get_track_def(int(st_arr[0]))["short_name"]),
					str(TrackCatalog.get_track_def(int(st_arr[1]))["short_name"]),
					str(TrackCatalog.get_track_def(int(st_arr[2]))["short_name"]),
				]
			_draw_text_crisp(canvas, FONT_BOLD, Vector2(card.position.x + 18.0, card.position.y + 72.0), track_line, 12, Color(0.78, 0.90, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 2)

			var reg_chk := CareerData.check_event_regulation(eid, game.career, selected_livery, nin_t)
			var reg_lbl := ""
			var reg_col := Color(0.46, 0.98, 0.72)
			if not lg_unlocked:
				var req_m := int(CareerData.get_league(selected_league)["req_medals"])
				reg_lbl = "LOCKED • EARN %d CAREER MEDALS" % req_m
				reg_col = Color(1.0, 0.50, 0.48)
			elif bool(reg_chk["ok"]):
				reg_lbl = "[OK] " + CareerData.describe_event_regulation(eid)
				reg_col = Color(0.42, 0.98, 0.72)
			elif bool(reg_chk["can_autofit"]):
				reg_lbl = "[AUTO-FIT] " + CareerData.describe_event_regulation(eid)
				reg_col = Color(1.0, 0.86, 0.32)
			else:
				reg_lbl = "[SHOP] " + CareerData.describe_event_regulation(eid)
				reg_col = Color(1.0, 0.46, 0.54)
			if reg_lbl.length() > 40:
				reg_lbl = reg_lbl.substr(0, 39) + "."
			_draw_text_crisp(canvas, FONT_BOLD, Vector2(card.position.x + 18.0, card.position.y + 105.0), reg_lbl, 12, reg_col, HORIZONTAL_ALIGNMENT_LEFT, 3)

			var p0 := int((ev["purses"] as Array)[0])
			var purse_str := "1ST " + CareerData.format_credits(p0)
			if fmt == CareerData.EventFormat.CHAMPIONSHIP and (ev.get("series_bonus") is Array):
				purse_str = "+" + CareerData.format_credits(int((ev["series_bonus"] as Array)[0])) + " CUP"
			_draw_text_crisp(canvas, FONT_ITALIC, Vector2(card.end.x - 16.0, card.position.y + 101.0), purse_str, 16, Color(1.0, 0.90, 0.32), HORIZONTAL_ALIGNMENT_RIGHT, 3)

			touch_boxes.append({"rect": card, "kind": "select_track", "index": r_i})
	else:
		var cup_tids := TrackCatalog.get_cup_track_ids(selected_cup)
		for r_i in range(4):
			var tid := cup_tids[r_i]
			var td := TrackCatalog.get_track_def(tid)
			var is_row_sel := (select_row == r_i)
			var is_track_active := (hi_tid == tid)
			var card := Rect2(_ox + 26.0, 102.0 + float(r_i) * 160.0, 524.0, 146.0)
			var ca: Color = td.get("accent", Color(0.24, 0.92, 1.0))
			var cb: Color = td.get("secondary", Color(1.0, 0.24, 0.68))
			_draw_sleek_pod(canvas, card, ca if is_track_active else Color(0.26, 0.36, 0.56), cb if is_row_sel else Color(0.20, 0.28, 0.46), 0.92 if is_track_active else 0.76, 0.11, is_row_sel, _aa_lines)

			var badge := Rect2(card.position.x + 18.0, card.position.y + 15.0, 66.0, 50.0)
			_draw_sleek_pod(canvas, badge, ca, cb, 0.95, 0.14, is_track_active, _aa_lines)
			_draw_text_crisp(canvas, FONT_ITALIC, Vector2(badge.get_center().x, badge.position.y + 6.0), "%02d" % (tid + 1), 26, ca, HORIZONTAL_ALIGNMENT_CENTER, 3)

			_draw_text_crisp(canvas, FONT_ITALIC, Vector2(card.position.x + 98.0, card.position.y + 13.0), str(td["name"]), 22, Color(1.0, 0.98, 0.92), HORIZONTAL_ALIGNMENT_LEFT, 4)
			_draw_text_crisp(canvas, FONT_BOLD, Vector2(card.position.x + 98.0, card.position.y + 45.0), str(td["subtitle"]), 13, ca.lightened(0.22), HORIZONTAL_ALIGNMENT_LEFT, 2)

			var trec := game.get_track_record(tid)
			var blap := float(trec.get("best_lap", 0.0))
			var bplc := int(trec.get("best_place", 0))
			var plc_badge := ("BEST: %s PLACE" % place_label(bplc)) if bplc > 0 else ("ROUTE " + str(td["route_num"]) + "  •  3 LAPS")
			var plc_col := Color(1.0, 0.84, 0.24) if bplc == 1 else Color(0.70, 0.84, 0.98)

			_draw_text_crisp(canvas, FONT_BOLD, Vector2(card.position.x + 20.0, card.position.y + 102.0), plc_badge, 14, plc_col, HORIZONTAL_ALIGNMENT_LEFT, 3)
			_draw_text_crisp(canvas, FONT_ITALIC, Vector2(card.end.x - 18.0, card.position.y + 98.0), "LAP " + format_time(blap), 18, Color(0.74, 0.96, 1.0) if blap > 0.0 else Color(0.54, 0.66, 0.82), HORIZONTAL_ALIGNMENT_RIGHT, 3)

			touch_boxes.append({"rect": card, "kind": "select_track", "index": r_i})

	# 3. UPPER-RIGHT: OPEN LIVE 3D HELICOPTER FLYOVER VIEWPORT RETICLE
	var fly := Rect2(_ox + 572.0, 102.0, 682.0, 352.0)
	var cr := 26.0
	for corner in [
		[fly.position, Vector2(cr, 0), Vector2(0, cr)],
		[Vector2(fly.end.x, fly.position.y), Vector2(-cr, 0), Vector2(0, cr)],
		[fly.end, Vector2(-cr, 0), Vector2(0, -cr)],
		[Vector2(fly.position.x, fly.end.y), Vector2(cr, 0), Vector2(0, -cr)],
	]:
		var p0: Vector2 = corner[0]
		canvas.draw_line(p0, p0 + (corner[1] as Vector2), t_acc, 3.4, _aa_lines)
		canvas.draw_line(p0, p0 + (corner[2] as Vector2), t_sec, 3.4, _aa_lines)

	var live_txt := ("%s // %s  •  %s" % [
		str(CareerData.get_league(selected_league)["name"]),
		CareerData.format_badge(int(hi_ev["format"])),
		str(hi_def["short_name"]),
	]) if is_career_mode else ("LIVE 3D PREVIEW  •  " + str(hi_def["short_name"]))
	var live_tag := Rect2(fly.position.x + 12.0, fly.position.y + 10.0, 490.0, 34.0)
	_draw_sleek_pod(canvas, live_tag, t_acc, t_sec, 0.78, 0.16, false, _aa_lines)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(live_tag.position.x + 16.0, live_tag.position.y + 6.0), live_txt, 14, Color(1.0, 0.96, 0.86), HORIZONTAL_ALIGNMENT_LEFT, 3)

	if not select_notice.is_empty():
		var sn_box := Rect2(fly.position.x + 16.0, fly.end.y - 54.0, fly.size.x - 32.0, 42.0)
		_draw_sleek_pod(canvas, sn_box, Color(1.0, 0.42, 0.44), Color(1.0, 0.78, 0.24), 0.94, 0.14, true, _aa_lines)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(sn_box.get_center().x, sn_box.position.y + 9.0), select_notice, 16, Color(1.0, 0.92, 0.42), HORIZONTAL_ALIGNMENT_CENTER, 3)

	# 4. LOWER-RIGHT: GLOWING 3-SECTOR 2D CIRCUIT MAP & GRAN TURISMO EVENT DOSSIER POD
	var info := Rect2(_ox + 572.0, 468.0, 682.0, 266.0)
	_draw_sleek_pod(canvas, info, t_acc, t_sec, 0.88, 0.08, false, _aa_lines)

	var map_c := Vector2(info.position.x + 140.0, info.get_center().y + 6.0)
	var map_r := 94.0
	if _map_cache_track_id != sim.track.track_id or map_c.distance_squared_to(_map_cache_c) > 0.25 or absf(map_r - _map_cache_r) > 0.25 or _map_poly_bg.is_empty():
		_rebuild_minimap_cache(sim.track, map_c, map_r)
	canvas.draw_polyline(_map_poly_bg, Color(0.015, 0.025, 0.08, 0.95), 11.0, _aa_lines)
	canvas.draw_polyline(_map_poly_s1, Color(0.26, 0.94, 1.0), 4.8, _aa_lines)
	canvas.draw_polyline(_map_poly_s2, Color(1.0, 0.80, 0.22), 4.8, _aa_lines)
	canvas.draw_polyline(_map_poly_s3, Color(1.0, 0.30, 0.70), 4.8, _aa_lines)
	canvas.draw_circle(_map_sf_2d, 7.0, Color(0.03, 0.04, 0.12))
	canvas.draw_circle(_map_sf_2d, 4.8, Color(1.0, 0.92, 0.28))

	var tx_l := info.position.x + 278.0
	var hi_rec := game.get_track_record(hi_tid)
	var specs: Array[Array] = []

	if is_career_mode:
		var fmt := int(hi_ev["format"])
		var laps := int(hi_ev["laps"])
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(tx_l, info.position.y + 15.0), str(hi_ev["name"]), 21, t_acc.lightened(0.22), HORIZONTAL_ALIGNMENT_LEFT, 4)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(tx_l, info.position.y + 45.0), "%s  •  %02d %s" % [CareerData.format_badge(fmt), hi_tid + 1, str(hi_def["name"])], 13, Color(0.98, 0.82, 0.36), HORIZONTAL_ALIGNMENT_LEFT, 3)

		var fmt_detail := "%d LAPS • 6-CAR GT PACK" % laps
		if fmt == CareerData.EventFormat.CHAMPIONSHIP:
			fmt_detail = "3 RACES × %d LAPS (POINTS CUP)" % laps
		elif fmt == CareerData.EventFormat.TOUGE_DUEL:
			fmt_detail = "%d LAPS • 1V1 VS %s" % [laps, str(hi_ev.get("boss_name", "BOSS"))]
		elif fmt == CareerData.EventFormat.ELIMINATION:
			fmt_detail = "%d LAPS • KO EVERY %.1fS" % [laps, float(hi_ev.get("elim_interval", 17.5))]
		elif fmt == CareerData.EventFormat.OVERTAKE_CHALLENGE:
			fmt_detail = "%d LAPS • ROLLING %.0f KM/H" % [laps, float(hi_ev.get("rolling_kmh", 145.0))]
		elif fmt == CareerData.EventFormat.ENDURANCE:
			fmt_detail = "5-LAP ENDURANCE (%.2f KM)" % ((sim.track.total_length * 5.0) / 1000.0)
		elif fmt == CareerData.EventFormat.ONE_MAKE:
			fmt_detail = "%d LAPS • 6 IDENTICAL CARS" % laps
		elif fmt == CareerData.EventFormat.TIME_ATTACK or fmt == CareerData.EventFormat.DRIFT_SHOWDOWN:
			fmt_detail = "%d-LAP SOLO MEDAL TRIAL" % laps

		var r_chk := CareerData.check_event_regulation(hi_eid, game.career, selected_livery, nin_t)
		var r_tag := " [OK]" if bool(r_chk["ok"]) else (" [AUTO]" if bool(r_chk["can_autofit"]) else " [SHOP]")
		var reg_val := CareerData.describe_event_regulation(hi_eid) + r_tag
		if reg_val.length() > 36:
			reg_val = CareerData.describe_event_regulation(hi_eid).substr(0, 28) + "." + r_tag

		var r_base_pi := int(hi_ev.get("rival_base_pi", 540))
		var r_cid := CarCatalog.pick_rival_car_ids_for_tier(-1, r_base_pi, 1)[0]
		if fmt == CareerData.EventFormat.TOUGE_DUEL:
			r_cid = int(hi_ev.get("boss_livery", 4))
		elif fmt == CareerData.EventFormat.ONE_MAKE and (hi_ev.get("reg") is Dictionary) and (hi_ev["reg"] as Dictionary).has("req_livery"):
			r_cid = int((hi_ev["reg"] as Dictionary)["req_livery"])
		var r_stats := CareerData.compute_stats(hi_ev["rival_levels"] as Dictionary, r_cid)
		var target_val := "RIVALS PI %d vs YOU PI %d" % [int(r_stats["pi"]), int(eq_stats["pi"])]
		if fmt == CareerData.EventFormat.TIME_ATTACK and (hi_ev.get("targets") is Array):
			var tgts: Array = hi_ev["targets"]
			target_val = "GOLD %s / SILV %s" % [format_time(float(tgts[0])), format_time(float(tgts[1]))]
		elif fmt == CareerData.EventFormat.DRIFT_SHOWDOWN and (hi_ev.get("targets") is Array):
			var dtgts: Array = hi_ev["targets"]
			target_val = "GOLD %d / SILV %d PTS" % [roundi(float(dtgts[0])), roundi(float(dtgts[1]))]
		elif fmt == CareerData.EventFormat.OVERTAKE_CHALLENGE:
			target_val = "PASS ALL 5 CARS FOR GOLD"

		var p0 := int((hi_ev["purses"] as Array)[0])
		var fmb := int(hi_ev.get("first_medal_bonus", 2500))
		var purse_val := "%s (+%s BONUS)" % [CareerData.format_credits(p0), CareerData.format_credits(fmb)]
		if fmt == CareerData.EventFormat.CHAMPIONSHIP and (hi_ev.get("series_bonus") is Array):
			purse_val = "%s/R + %s CUP" % [CareerData.format_credits(p0), CareerData.format_credits(int((hi_ev["series_bonus"] as Array)[0]))]

		var best_ev_plc := CareerData.get_event_best_place(game.career, hi_eid)
		var blap_ev := float(hi_rec.get("best_lap", 0.0))
		var trophy_val := "UNRACED (LAP %s)" % format_time(blap_ev)
		if best_ev_plc >= 1 and best_ev_plc <= 3:
			trophy_val = "%s TROPHY (LAP %s)" % [CareerData.medal_label(best_ev_plc), format_time(blap_ev)]
		elif best_ev_plc > 3:
			trophy_val = "%s PLACE (LAP %s)" % [place_label(best_ev_plc), format_time(blap_ev)]

		specs = [
			["FORMAT", fmt_detail],
			["REGULATION", reg_val],
			["TARGET / PI", target_val],
			["GOLD PURSE", purse_val],
			["YOUR STATUS", trophy_val],
		]
	else:
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(tx_l, info.position.y + 15.0), str(hi_def["name"]), 23, t_acc.lightened(0.2), HORIZONTAL_ALIGNMENT_LEFT, 4)
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(tx_l, info.position.y + 46.0), TrackCatalog.CUP_NAMES[selected_cup] + "  •  BIOME: " + str(hi_def["biome"]).to_upper(), 14, Color(0.98, 0.80, 0.36), HORIZONTAL_ALIGNMENT_LEFT, 3)
		specs = [
			["CIRCUIT LENGTH", "%.2f KM  (3 LAPS = %.2f KM)" % [sim.track.total_length / 1000.0, (sim.track.total_length * 3.0) / 1000.0]],
			["ELEVATION RELIEF", "%.1f M  VERTICAL CLIMB" % sim.track.elevation_span],
			["YOUR MACHINE", "PI %d (%s)" % [int(eq_stats["pi"]), str(eq_stats["class_tag"])]],
			["BEST SINGLE LAP", format_time(float(hi_rec.get("best_lap", 0.0)))],
			["BEST DRIFT STYLE", "%d PTS" % int(hi_rec.get("best_drift", 0))],
		]

	for sp_i in range(specs.size()):
		var sy := info.position.y + 82.0 + float(sp_i) * 32.0
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(tx_l, sy), str(specs[sp_i][0]), 13, Color(0.70, 0.84, 0.98), HORIZONTAL_ALIGNMENT_LEFT, 2)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(info.end.x - 18.0, sy - 2.0), str(specs[sp_i][1]), 15, Color(1.0, 0.97, 0.90), HORIZONTAL_ALIGNMENT_RIGHT, 3)

	# 5. BOTTOM CONTROL DECK: MODE, GARAGE CAR, 3D CAR DEALERSHIP, 3D TUNING SHOP & LAUNCH EVENT
	var mode_sel := (select_row == 4)
	var car_sel := (select_row == 5)
	var deal_sel := (select_row == 6)
	var gar_sel := (select_row == 7)
	var go_sel := (select_row == 8)

	var m_box := Rect2(_ox + 26.0, 750.0, 524.0, 56.0)
	_draw_sleek_pod(canvas, m_box, Color(0.26, 0.96, 1.0) if mode_sel else Color(0.28, 0.40, 0.62), t_sec, 0.92 if mode_sel else 0.80, 0.14, mode_sel, _aa_lines)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(m_box.position.x + 18.0, m_box.position.y + 15.0), "MODE:", 17, Color(0.72, 0.88, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 3)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(m_box.end.x - 18.0, m_box.position.y + 13.0), "<  " + RaceSim.MODE_NAMES[clampi(selected_mode, 0, 4)] + "  >", 19, Color(1.0, 0.92, 0.34) if mode_sel else Color(0.96, 0.98, 1.0), HORIZONTAL_ALIGNMENT_RIGHT, 3)
	touch_boxes.append({"rect": m_box, "kind": "select_mode", "index": 0})

	var c_box := Rect2(_ox + 26.0, 818.0, 524.0, 56.0)
	var cliv: Dictionary = CarCatalog.get_car(sel_car_id)
	var c_cols := CarUpgrades3D.resolve_car_colors(sel_car_id, int(sel_build["paint_id"]))
	var cbody: Color = c_cols["body"]
	var cstripe: Color = c_cols["stripe"]
	_draw_sleek_pod(canvas, c_box, cstripe if car_sel else Color(0.28, 0.40, 0.62), cbody, 0.92 if car_sel else 0.80, 0.14, car_sel, _aa_lines)
	var car_row_lbl := ("GARAGE (%d):" % owned_fleet) if is_career_mode else "MACHINE:"
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(c_box.position.x + 16.0, c_box.position.y + 16.0), car_row_lbl, 15, Color(0.72, 0.88, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 3)
	var sw_rect := Rect2(c_box.position.x + 132.0, c_box.position.y + 14.0, 32.0, 28.0)
	canvas.draw_rect(sw_rect, cbody, true)
	canvas.draw_rect(Rect2(sw_rect.position.x, sw_rect.position.y + 10.0, sw_rect.size.x, 8.0), cstripe, true)
	canvas.draw_rect(sw_rect, Color(1.0, 1.0, 1.0, 0.85), false, 2.0)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(c_box.end.x - 16.0, c_box.position.y + 13.0), "< #%s %s >" % [str(cliv["num"]), str(cliv["name"])], 18, Color(1.0, 0.92, 0.34) if car_sel else Color(0.96, 0.98, 1.0), HORIZONTAL_ALIGNMENT_RIGHT, 3)
	touch_boxes.append({"rect": c_box, "kind": "select_car", "index": 0})

	# 3-Card Right Action Deck: CAR DEALERSHIP | TUNING SHOP | ENTER EVENT
	var gt_ok := InputSetup.glyph("confirm", nin_t)
	var gt_back := InputSetup.glyph("cancel", nin_t)
	var gt_gar := InputSetup.glyph("garage", nin_t)
	var gt_deal := InputSetup.glyph("dealer", nin_t)
	var gt_nav := InputSetup.glyph("nav", nin_t)
	var gt_page := InputSetup.glyph("page", nin_t)

	var deal_box := Rect2(_ox + 572.0, 750.0, 218.0, 124.0)
	_draw_sleek_pod(canvas, deal_box, Color(1.0, 0.84, 0.24) if deal_sel else Color(1.0, 0.56, 0.22), Color(1.0, 0.28, 0.72), 0.94 if deal_sel else 0.84, 0.11, deal_sel, _aa_lines)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(deal_box.get_center().x, deal_box.position.y + 14.0), "DEALERSHIP", 23, Color(1.0, 0.90, 0.32), HORIZONTAL_ALIGNMENT_CENTER, 4)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(deal_box.get_center().x, deal_box.position.y + 52.0), "BUY 8 CARS  " + gt_deal, 13, Color(0.86, 0.96, 1.0), HORIZONTAL_ALIGNMENT_CENTER, 2)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(deal_box.get_center().x, deal_box.position.y + 82.0), "OWNED %d / %d" % [owned_fleet, CarCatalog.CAR_COUNT], 18, Color(0.38, 1.0, 0.74), HORIZONTAL_ALIGNMENT_CENTER, 3)
	touch_boxes.append({"rect": deal_box, "kind": "select_dealership", "index": 0})

	var gar_box := Rect2(_ox + 800.0, 750.0, 218.0, 124.0)
	_draw_sleek_pod(canvas, gar_box, Color(0.26, 0.96, 1.0) if gar_sel else Color(0.88, 0.36, 0.78), Color(0.24, 0.94, 1.0), 0.94 if gar_sel else 0.84, 0.11, gar_sel, _aa_lines)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(gar_box.get_center().x, gar_box.position.y + 14.0), "TUNING SHOP", 23, Color(0.42, 0.96, 1.0), HORIZONTAL_ALIGNMENT_CENTER, 4)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(gar_box.get_center().x, gar_box.position.y + 52.0), "3D UPGRADES  " + gt_gar, 13, Color(0.86, 0.96, 1.0), HORIZONTAL_ALIGNMENT_CENTER, 2)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(gar_box.get_center().x, gar_box.position.y + 82.0), CareerData.format_credits(wallet), 18, Color(1.0, 0.90, 0.32), HORIZONTAL_ALIGNMENT_CENTER, 3)
	touch_boxes.append({"rect": gar_box, "kind": "select_garage", "index": 0})

	var go_box := Rect2(_ox + 1028.0, 750.0, 226.0, 124.0)
	var hi_unlocked := (not is_career_mode) or CareerData.is_event_unlocked(game.career, hi_eid)
	var hi_reg_chk := CareerData.check_event_regulation(hi_eid, game.career, selected_livery, nin_t) if is_career_mode else {"ok": true, "can_autofit": false}
	var hi_ready := hi_unlocked and (bool(hi_reg_chk["ok"]) or bool(hi_reg_chk["can_autofit"]))
	var go_hi := (go_sel or (select_row <= 3)) and hi_ready
	_draw_sleek_pod(canvas, go_box, Color(0.24, 1.0, 0.66) if go_hi else Color(0.45, 0.48, 0.58), t_acc, 0.94 if go_hi else 0.82, 0.11, go_sel, _aa_lines)

	var launch_headline := "ENTER >>"
	var launch_sub := ""
	if selected_mode == RaceSim.Mode.GRAND_PRIX_CUP:
		launch_headline = "START CUP >>"
		launch_sub = "4-RACE SERIES"
	elif is_career_mode:
		if not hi_unlocked:
			launch_headline = "LOCKED"
			launch_sub = "WIN MORE MEDALS"
		elif not bool(hi_reg_chk["ok"]) and not bool(hi_reg_chk["can_autofit"]):
			launch_headline = "REG REQ"
			launch_sub = "SHOP %s / DEALER %s" % [gt_gar, gt_deal]
		elif not bool(hi_reg_chk["ok"]) and bool(hi_reg_chk["can_autofit"]):
			launch_headline = "AUTO-FIT >>"
			launch_sub = "EVENT %02d/20" % (hi_eid + 1)
		else:
			launch_headline = "RACE >>"
			launch_sub = "EVENT %02d/20 • %s" % [hi_eid + 1, str(hi_ev["short_code"])]
	else:
		launch_headline = "RACE >>"
		launch_sub = str(hi_def["short_name"])

	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(go_box.get_center().x, go_box.position.y + 22.0), launch_headline, 26, Color(0.36, 1.0, 0.72) if go_hi else Color(0.86, 0.70, 0.74), HORIZONTAL_ALIGNMENT_CENTER, 5)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(go_box.get_center().x, go_box.position.y + 74.0), launch_sub, 13, Color(0.96, 0.92, 0.78), HORIZONTAL_ALIGNMENT_CENTER, 3)
	touch_boxes.append({"rect": go_box, "kind": "select_go", "index": 0})

	var resume_prefix := (gt_back + " RESUME RACE     ") if game._track_select_return_to_pause else ""
	var footer_hint := resume_prefix + ("%s ENTER EVENT     %s DEALERSHIP     %s TUNING SHOP     %s SELECT     %s SWITCH LEAGUE" % [gt_ok, gt_deal, gt_gar, gt_nav, gt_page] if is_career_mode else "%s RACE     %s DEALERSHIP     %s TUNING SHOP     %s SELECT     %s SWITCH CUP" % [gt_ok, gt_deal, gt_gar, gt_nav, gt_page])
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(_view_w * 0.5, 904.0), footer_hint, 15, Color(1.0, 0.84, 0.36), HORIZONTAL_ALIGNMENT_CENTER, 3)


func _draw_pause_menu(
	canvas: CanvasItem,
	game: SolsticeGame,
	sim: RaceSim,
	world_view: WorldView3D,
	budget: FrameBudget,
	prefs: Dictionary
) -> void:
	canvas.draw_rect(Rect2(0.0, 0.0, _view_w, _view_h), Color(0.015, 0.02, 0.07, 0.74), true)
	var cx := _view_w * 0.5
	var cy := _view_h * 0.5
	var panel := Rect2(cx - 374.0, cy - 418.0, 748.0, 836.0)
	var t_acc: Color = sim.track.definition.get("accent", Color(0.24, 0.92, 1.0))
	var t_sec: Color = sim.track.definition.get("secondary", Color(1.0, 0.22, 0.68))
	_draw_sleek_pod(canvas, panel, t_acc, t_sec, 0.92, 0.04)

	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(cx, panel.position.y + 10.0), "SOLSTICE GP  //  RACE VISOR", 32, Color(1.0, 0.84, 0.28), HORIZONTAL_ALIGNMENT_CENTER, 5)
	var wallet_str := CareerData.format_credits(int(game.career.get("credits", 0)))
	var owned_fleet_p := CareerData.get_owned_car_ids(game.career).size()
	var ev_lbl := str(CareerData.get_event(sim.career_event_id)["name"]) if (sim.mode == RaceSim.Mode.CAREER and sim.career_event_id >= 0) else ("%02d // %s" % [sim.track.track_id + 1, sim.track.track_name])
	var sub_hdr := pause_notice if not pause_notice.is_empty() else ("%s   •   WALLET: %s" % [ev_lbl, wallet_str])
	var sub_col := Color(1.0, 0.88, 0.34) if not pause_notice.is_empty() else t_acc.lightened(0.25)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(cx, panel.position.y + 50.0), sub_hdr, 15, sub_col, HORIZONTAL_ALIGNMENT_CENTER, 3)

	var nin_p := bool(prefs.get("nintendo_glyphs", false))
	var q_label := "AUTO (" + FrameBudget.TIER_NAMES[budget.tier] + ")" if budget.auto_enabled else FrameBudget.TIER_NAMES[world_view.quality_tier]
	var cam_label := "CHASE CAM" if world_view.camera_mode == 0 else "HOOD CAM"
	var glyph_lbl := "RG477V (B/A/Y/X)" if nin_p else "XBOX (A/B/X/Y)"
	var diff_lbl := RaceSim.DIFFICULTY_NAMES[clampi(int(prefs.get("ai_difficulty", 1)), 0, 2)]
	var shown_p_mode := clampi(pause_next_mode, 0, 4)
	var items: Array[String] = [
		"RESUME RACE",
		"RESTART CURRENT EVENT",
		"CAR DEALERSHIP & AUTO PLAZA  (OWNED %d/%d)" % [owned_fleet_p, CarCatalog.CAR_COUNT],
		"TUNING SHOP & 3D GARAGE  (" + wallet_str + ")",
		"GT CAREER HALL & WORLD TOUR  (20 EVENTS / 12 TRACKS)",
		"SWITCH MODE:   <  " + RaceSim.MODE_NAMES[shown_p_mode] + "  >   " + (InputSetup.glyph("confirm", nin_p) if shown_p_mode != sim.mode else ""),
		"CAMERA:   <  " + cam_label + "  >",
		"QUALITY:   <  " + q_label + "  >",
		"GYRO STEER:   <  " + ("ON" if bool(prefs.get("gyro", false)) else "OFF") + "  >",
		"AUDIO:   <  " + ("ON" if bool(prefs.get("sound", true)) else "MUTED") + "  >",
		"HAPTICS:   <  " + ("ON" if bool(prefs.get("haptics", true)) else "OFF") + "  >",
		"PAD LABELS:   <  " + glyph_lbl + "  >",
		"AI DIFFICULTY:   <  " + diff_lbl + "  >",
	]

	for i in range(items.size()):
		var sel := (pause_index == i)
		var ry := panel.position.y + 78.0 + float(i) * 41.5
		var rr := Rect2(panel.position.x + 34.0, ry, panel.size.x - 68.0, 35.0)
		var rc_a := Color(1.0, 0.82, 0.24) if (i == 2 or i == 3) else (Color(0.26, 0.98, 0.66) if (i == 0 or i == 4) else t_acc)
		var rc_b := t_sec if sel else Color(0.24, 0.34, 0.56)
		_draw_sleek_pod(canvas, rr, rc_a if sel else Color(0.28, 0.38, 0.60), rc_b, 0.90 if sel else 0.72, 0.14, sel)
		var prefix := ">>  " if sel else "    "
		_draw_text_crisp(canvas, FONT_ITALIC if sel else FONT_BOLD, Vector2(rr.position.x + 18.0, rr.position.y + 5.0), prefix + items[i], 16, Color(1.0, 0.98, 0.92) if sel else Color(0.76, 0.86, 0.98), HORIZONTAL_ALIGNMENT_LEFT, 3)
		touch_boxes.append({"rect": rr, "kind": "pause", "index": i})

	var diag := Rect2(panel.position.x + 34.0, panel.end.y - 98.0, panel.size.x - 68.0, 54.0)
	_draw_sleek_pod(canvas, diag, Color(0.46, 0.76, 1.0), Color(0.76, 0.36, 0.86), 0.84, 0.10)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(cx, diag.position.y + 5.0), budget.summary_line_a, 15, Color(0.90, 0.96, 1.0), HORIZONTAL_ALIGNMENT_CENTER, 3)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(cx, diag.position.y + 28.0), budget.summary_line_b, 12, Color(0.68, 0.84, 0.98), HORIZONTAL_ALIGNMENT_CENTER, 2)

	_draw_text_crisp(canvas, FONT_BOLD, Vector2(cx, panel.end.y - 32.0), "%s CONFIRM     %s ADJUST     %s / START RESUME" % [InputSetup.glyph("confirm", nin_p), InputSetup.glyph("nav", nin_p), InputSetup.glyph("cancel", nin_p)], 15, Color(1.0, 0.82, 0.36), HORIZONTAL_ALIGNMENT_CENTER, 3)


func _draw_results_overlay(canvas: CanvasItem, game: SolsticeGame, sim: RaceSim, records: Dictionary) -> void:
	canvas.draw_rect(Rect2(0.0, 0.0, _view_w, _view_h), Color(0.015, 0.02, 0.07, 0.72), true)
	var p := sim.player
	var cx := _view_w * 0.5
	var cy := _view_h * 0.5
	var show_series := game.is_any_series_active()
	var show_class := (not show_series) and (not sim.is_solo_format())
	var classification: Array[Dictionary] = []
	if show_class:
		classification = sim.get_results_classification()
	var panel_h := 774.0 if show_series else ((628.0 + float(classification.size()) * 24.0) if show_class else 678.0)
	var panel := Rect2(cx - 374.0, cy - panel_h * 0.5, 748.0, panel_h)

	var place := sim.get_player_place()
	var headline := "1ST PLACE — GOLD TROPHY!" if place == 1 else ("%s PLACE FINISH" % place_label(place))
	var acc := medal_color(place) if place <= 3 else Color(0.36, 0.76, 1.0)

	if sim.mode == RaceSim.Mode.CAREER and sim.career_event_id >= 0:
		if sim.event_format == CareerData.EventFormat.TIME_ATTACK or sim.event_format == CareerData.EventFormat.DRIFT_SHOWDOWN:
			if place == 1:
				headline = "GOLD LICENSE TROPHY!"
			elif place == 2:
				headline = "SILVER LICENSE TROPHY!"
			elif place == 3:
				headline = "BRONZE LICENSE TROPHY!"
			else:
				headline = "MEDAL TARGET MISSED"
				acc = Color(1.0, 0.42, 0.50)
		elif sim.event_format == CareerData.EventFormat.TOUGE_DUEL:
			headline = ("BOSS DEFEATED // " + sim.boss_name + "!") if place == 1 else ("DEFEATED BY " + sim.boss_name)
		elif sim.event_format == CareerData.EventFormat.ELIMINATION and p.eliminated:
			headline = "KNOCKED OUT — %s PLACE" % place_label(place)
			acc = Color(1.0, 0.36, 0.48) if place > 3 else medal_color(place)
	elif sim.mode == RaceSim.Mode.TIME_TRIAL:
		headline = "TIME TRIAL COMPLETE!"
	elif sim.mode == RaceSim.Mode.DRIFT_TRIAL:
		headline = "DRIFT TRIAL COMPLETE!"

	if show_series and game.get_series_current_round() >= game.get_series_total_rounds() - 1:
		var cup_rank := game.get_player_cup_rank()
		var s_title := game.get_series_title()
		headline = ("%s CHAMPION!" % s_title) if cup_rank == 1 else ("%s COMPLETE (%s)" % [s_title, place_label(cup_rank)])
		acc = medal_color(cup_rank) if cup_rank <= 3 else Color(0.28, 0.94, 1.0)

	_draw_sleek_pod(canvas, panel, acc, Color(1.0, 0.22, 0.68), 0.92, 0.05)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(cx, panel.position.y + 14.0), headline, 32, acc, HORIZONTAL_ALIGNMENT_CENTER, 5)

	var sub_line := ""
	if show_series:
		sub_line = "%s  •  RACE %d / %d  •  %s" % [game.get_series_title(), game.get_series_current_round() + 1, game.get_series_total_rounds(), sim.track.track_name]
	elif sim.mode == RaceSim.Mode.CAREER and sim.career_event_id >= 0:
		var ev_done := CareerData.get_event(sim.career_event_id)
		sub_line = "%s  •  %s  •  %s" % [str(ev_done["name"]), CareerData.format_badge(sim.event_format), sim.track.track_name]
	else:
		sub_line = "%02d // %s   •   %s" % [sim.track.track_id + 1, sim.track.track_name, RaceSim.MODE_NAMES[sim.mode]]
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(cx, panel.position.y + 58.0), sub_line, 14, Color(0.82, 0.92, 1.0), HORIZONTAL_ALIGNMENT_CENTER, 3)

	var stats: Array[Array] = [
		["RACE TIME / BEST LAP", format_time(p.total_race_time) + "   //   " + format_time(p.best_lap_time)],
		["CIRCUIT RECORD LAP", format_time(float(records.get("best_lap", p.best_lap_time)))],
		["DRIFT STYLE SCORE", "%d PTS" % p.drift_score],
	]
	for s_i in range(stats.size()):
		var sy := panel.position.y + 92.0 + float(s_i) * 31.0
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(panel.position.x + 42.0, sy), str(stats[s_i][0]), 16, Color(0.74, 0.86, 0.98), HORIZONTAL_ALIGNMENT_LEFT, 3)
		_draw_text_crisp(canvas, FONT_ITALIC, Vector2(panel.end.x - 42.0, sy - 2.0), str(stats[s_i][1]), 19, Color(1.0, 0.96, 0.86), HORIZONTAL_ALIGNMENT_RIGHT, 3)

	# Career Prize Purse & Credits Breakdown Pod!
	var pay_box := Rect2(panel.position.x + 38.0, panel.position.y + 190.0, panel.size.x - 76.0, 62.0)
	_draw_sleek_pod(canvas, pay_box, Color(0.24, 1.0, 0.64), Color(1.0, 0.84, 0.24), 0.90, 0.12, true, _aa_lines)
	var earned := int(game.last_payout.get("total_cr", 0))
	var wallet_now := int(game.career.get("credits", 0))
	var pay_parts := "PURSE +%d  •  STYLE +%d" % [int(game.last_payout.get("base_cr", 0)), int(game.last_payout.get("drift_cr", 0))]
	if int(game.last_payout.get("series_cr", 0)) > 0:
		pay_parts += "  •  SERIES CUP +%d" % int(game.last_payout.get("series_cr", 0))
	if int(game.last_payout.get("milestone_cr", 0)) > 0:
		pay_parts += "  •  MEDAL BONUS +%d" % int(game.last_payout.get("milestone_cr", 0))
	if int(game.last_payout.get("record_cr", 0)) > 0:
		pay_parts += "  •  LAP REC +%d" % int(game.last_payout.get("record_cr", 0))
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(pay_box.position.x + 18.0, pay_box.position.y + 6.0), "EARNED  +" + CareerData.format_credits(earned), 21, Color(0.38, 1.0, 0.72), HORIZONTAL_ALIGNMENT_LEFT, 3)
	_draw_text_crisp(canvas, FONT_ITALIC, Vector2(pay_box.end.x - 18.0, pay_box.position.y + 8.0), "WALLET:  " + CareerData.format_credits(wallet_now), 19, Color(1.0, 0.90, 0.32), HORIZONTAL_ALIGNMENT_RIGHT, 3)
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(pay_box.position.x + 18.0, pay_box.position.y + 37.0), pay_parts, 12, Color(0.76, 0.92, 1.0), HORIZONTAL_ALIGNMENT_LEFT, 2)

	var opts_y := panel.position.y + 270.0
	if show_series:
		var standings := game.get_sorted_cup_standings()
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(panel.position.x + 42.0, panel.position.y + 262.0), "CHAMPIONSHIP STANDINGS", 14, Color(1.0, 0.82, 0.34), HORIZONTAL_ALIGNMENT_LEFT, 2)
		for r_i in range(standings.size()):
			var row: Dictionary = standings[r_i]
			var lid := int(row["livery_id"])
			var is_pl := bool(row["is_player"])
			var sliv: Dictionary = CarCatalog.get_car(lid)
			var ry := panel.position.y + 285.0 + float(r_i) * 24.0
			var rcol := Color(1.0, 0.90, 0.30) if is_pl else Color(0.80, 0.88, 0.98)
			var tag_pl := "  << YOU" if is_pl else ""
			_draw_text_crisp(canvas, FONT_ITALIC if is_pl else FONT_BOLD, Vector2(panel.position.x + 48.0, ry), "%d.  #%s %s%s" % [r_i + 1, str(sliv["num"]), str(sliv["name"]), tag_pl], 15, rcol, HORIZONTAL_ALIGNMENT_LEFT, 2)
			_draw_text_crisp(canvas, FONT_ITALIC, Vector2(panel.end.x - 48.0, ry), "%d PTS" % int(row["points"]), 16, rcol, HORIZONTAL_ALIGNMENT_RIGHT, 2)
		opts_y = panel.position.y + 444.0
	elif show_class and not classification.is_empty():
		_draw_text_crisp(canvas, FONT_BOLD, Vector2(panel.position.x + 42.0, panel.position.y + 260.0), "RACE CLASSIFICATION  //  SPLIT GAPS", 14, Color(1.0, 0.82, 0.34), HORIZONTAL_ALIGNMENT_LEFT, 2)
		for r_i in range(classification.size()):
			var crow: Dictionary = classification[r_i]
			var clid := int(crow["livery_id"])
			var cpid := int(crow["paint_id"])
			var cis_pl := bool(crow["is_player"])
			var celim := bool(crow["eliminated"])
			var cliv_d: Dictionary = CarCatalog.get_car(clid)
			var ccols := CarUpgrades3D.resolve_car_colors(clid, cpid)
			var ry := panel.position.y + 282.0 + float(r_i) * 24.0
			var rcol := Color(1.0, 0.92, 0.30) if cis_pl else (Color(1.0, 0.44, 0.52) if celim else Color(0.82, 0.90, 0.99))
			canvas.draw_rect(Rect2(panel.position.x + 44.0, ry + 3.0, 14.0, 15.0), ccols["body"] as Color, true)
			canvas.draw_rect(Rect2(panel.position.x + 44.0, ry + 3.0, 14.0, 15.0), Color(1.0, 1.0, 1.0, 0.78), false, 1.2)
			var role_tag := "  << YOU" if cis_pl else (("  // " + sim.boss_name) if (sim.event_format == CareerData.EventFormat.TOUGE_DUEL and not sim.boss_name.is_empty()) else "")
			_draw_text_crisp(canvas, FONT_ITALIC if cis_pl else FONT_BOLD, Vector2(panel.position.x + 66.0, ry), "%d.  #%s %s%s" % [int(crow["place"]), str(cliv_d["num"]), str(cliv_d["name"]), role_tag], 15, rcol, HORIZONTAL_ALIGNMENT_LEFT, 2)
			_draw_text_crisp(canvas, FONT_BOLD, Vector2(panel.end.x - 168.0, ry + 1.0), "PI %d" % int(crow["pi"]), 12, Color(0.62, 0.84, 0.98), HORIZONTAL_ALIGNMENT_RIGHT, 2)
			_draw_text_crisp(canvas, FONT_ITALIC, Vector2(panel.end.x - 44.0, ry), str(crow["time_or_gap"]), 15, rcol, HORIZONTAL_ALIGNMENT_RIGHT, 2)
		opts_y = panel.position.y + 296.0 + float(classification.size()) * 24.0

	var opts: Array[String] = []
	var owned_res := CareerData.get_owned_car_ids(game.career).size()
	var dealer_btn_txt := "CAR DEALERSHIP  (OWNED %d/%d • %s)" % [owned_res, CarCatalog.CAR_COUNT, CareerData.format_credits(wallet_now)]
	var garage_btn_txt := "TUNING SHOP & 3D GARAGE  (" + CareerData.format_credits(wallet_now) + ")"
	if game.cup_active:
		if game.cup_round < 3:
			var nxt_tid := TrackCatalog.get_cup_track_ids(game.cup_id)[game.cup_round + 1]
			var nxt_name := str(TrackCatalog.get_track_def(nxt_tid)["short_name"])
			opts = [
				"NEXT CUP RACE (%d/4: %s) >>" % [game.cup_round + 2, nxt_name],
				dealer_btn_txt,
				garage_btn_txt,
				"RESTART CUP FROM RACE 1",
				"WORLD TOUR CIRCUIT SELECT (12 TRACKS)",
			]
		else:
			opts = [
				"COMPLETE CUP  •  RETURN TO WORLD TOUR >>",
				dealer_btn_txt,
				garage_btn_txt,
				"RACE " + TrackCatalog.CUP_NAMES[game.cup_id] + " AGAIN",
				"WORLD TOUR CIRCUIT SELECT (12 TRACKS)",
			]
	elif game.career_series_active:
		var tot_r := game.get_series_total_rounds()
		if game.career_series_round < tot_r - 1:
			var nxt_cs_tid := game.career_series_tracks[game.career_series_round + 1]
			var nxt_cs_name := str(TrackCatalog.get_track_def(nxt_cs_tid)["short_name"])
			opts = [
				"NEXT SERIES RACE (%d/%d: %s) >>" % [game.career_series_round + 2, tot_r, nxt_cs_name],
				dealer_btn_txt,
				garage_btn_txt,
				"RESTART SERIES FROM RACE 1",
				"RETURN TO GT CAREER HALL",
			]
		else:
			opts = [
				"COMPLETE SERIES  •  GT CAREER HALL >>",
				dealer_btn_txt,
				garage_btn_txt,
				"RACE THIS CHAMPIONSHIP AGAIN",
				"RETURN TO GT CAREER HALL",
			]
	elif sim.mode == RaceSim.Mode.CAREER:
		var nxt_eid := game.current_career_event_id + 1
		var can_next := (nxt_eid < CareerData.TOTAL_EVENTS) and CareerData.is_event_unlocked(game.career, nxt_eid)
		var next_lbl := "GT CAREER EVENT HALL >>"
		if can_next:
			var nxt_ev := CareerData.get_event(nxt_eid)
			var chk_n := CareerData.check_event_regulation(nxt_eid, game.career, int(game.prefs.get("livery_id", 0)), bool(game.prefs.get("nintendo_glyphs", false)))
			if bool(chk_n["ok"]):
				next_lbl = "NEXT EVENT (%s) >>" % str(nxt_ev["name"])
			else:
				next_lbl = "VIEW NEXT EVENT IN GT HALL >>"
		opts = [
			next_lbl,
			dealer_btn_txt,
			garage_btn_txt,
			"RACE THIS EVENT AGAIN",
			"GT CAREER EVENT HALL (20 EVENTS)",
		]
	else:
		opts = [
			"RACE AGAIN",
			dealer_btn_txt,
			garage_btn_txt,
			"SELECT CIRCUIT / CUP  (12 TRACKS)",
			"SWITCH MODE:   <  " + RaceSim.MODE_NAMES[clampi(results_next_mode, 0, 4)] + "  >",
		]

	for o_i in range(opts.size()):
		var sel := (results_index == o_i)
		var ory := opts_y + float(o_i) * 47.0
		var orr := Rect2(panel.position.x + 42.0, ory, panel.size.x - 84.0, 40.0)
		var oa := Color(1.0, 0.82, 0.24) if (o_i == 1 or o_i == 2) else Color(0.26, 0.98, 0.66)
		_draw_sleek_pod(canvas, orr, oa if sel else Color(0.28, 0.38, 0.60), Color(0.26, 0.90, 1.0), 0.90, 0.14, sel)
		_draw_text_crisp(canvas, FONT_ITALIC if sel else FONT_BOLD, Vector2(cx, orr.position.y + 8.0), (">>  " if sel else "") + opts[o_i], 17, Color(1.0, 0.98, 0.92), HORIZONTAL_ALIGNMENT_CENTER, 3)
		touch_boxes.append({"rect": orr, "kind": "results", "index": o_i})

	var nin_r := bool(game.prefs.get("nintendo_glyphs", false))
	_draw_text_crisp(canvas, FONT_BOLD, Vector2(cx, panel.end.y - 32.0), "%s CONFIRM     %s SELECT" % [InputSetup.glyph("confirm", nin_r), InputSetup.glyph("nav", nin_r)], 15, Color(1.0, 0.82, 0.36), HORIZONTAL_ALIGNMENT_CENTER, 3)


func _rebuild_minimap_cache(track: TrackData, map_c: Vector2, map_r: float) -> void:
	_map_cache_track_id = track.track_id
	_map_cache_c = map_c
	_map_cache_r = map_r
	var mpts := track.minimap_pts
	var n_mp := mpts.size() - 1
	if n_mp < 3:
		return
	var i1 := n_mp / 3
	var i2 := (n_mp * 2) / 3

	_map_poly_bg.clear()
	_map_poly_s1.clear()
	_map_poly_s2.clear()
	_map_poly_s3.clear()

	for i in range(mpts.size()):
		var pt := map_c + mpts[i] * map_r
		_map_poly_bg.append(pt)
		if i <= i1:
			_map_poly_s1.append(pt)
		if i >= i1 and i <= i2:
			_map_poly_s2.append(pt)
		if i >= i2:
			_map_poly_s3.append(pt)

	var sf_3d: Vector3 = track.sample_at_s(track.start_s)["pos"]
	_map_sf_2d = map_c + track.world_to_minimap(sf_3d) * map_r


func _rebuild_tach_cache(dial_c: Vector2, dial_r: float, a_start: float, a_span: float) -> void:
	_tach_cache_c = dial_c
	_tach_bg_poly.clear()
	for i in range(29):
		var a := a_start + a_span * (float(i) / 28.0)
		_tach_bg_poly.append(dial_c + Vector2(cos(a), sin(a)) * dial_r)

	_tach_ring_poly.clear()
	for i in range(21):
		var a := TAU * (float(i) / 20.0)
		_tach_ring_poly.append(dial_c + Vector2(cos(a), sin(a)) * 22.0)

	_tach_seg_polys.clear()
	for s_i in range(24):
		var f0 := float(s_i) / 24.0
		var f1 := float(s_i + 0.72) / 24.0
		var sa0 := a_start + a_span * f0
		var sa1 := a_start + a_span * f1
		var seg := PackedVector2Array()
		for k in range(4):
			var ak := lerpf(sa0, sa1, float(k) / 3.0)
			seg.append(dial_c + Vector2(cos(ak), sin(ak)) * dial_r)
		_tach_seg_polys.append(seg)
