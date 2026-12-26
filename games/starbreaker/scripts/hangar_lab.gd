class_name HangarLab
extends RefCounted

## Lives inside the Hangar so Start, Android Back and touch still use its
## normal pause / return path. Tab zero is the existing upgrade shop.
const C = preload("res://scripts/flight_catalog.gd")
const TABS := ["Shop", "Research", "Chassis & paint", "Evolutions"]
const COLORS := [Color("ffb44c"), Color("6bffbe"), Color("75eaff")]
const WHITE := Color("f3f8ff")
const MUTED := Color("b9d2ef")
var tab := 0
var cursor := 0
var result := ""
var g
var p: PlayerProfile
var ox: float


func setup(game) -> void:
	g = game
	p = g.profile


func change(page: int) -> void:
	tab = posmod(page, TABS.size())
	cursor = 0
	result = ""
	g.audio.play_sfx("ui_move", 1.1)


func handle(event: InputEvent) -> bool:
	if event.is_action_pressed("cycle_weapon"):
		change(tab + 1)
		return true
	if tab == 0:
		return false
	if event.is_action_pressed("cancel_ui") or event.is_action_pressed("pause_game"):
		change(0)
		return true
	if event.is_action_pressed("focus_mode") or event.is_action_pressed("phase_dash"):
		change(tab + (-1 if event.is_action_pressed("focus_mode") else 1))
		return true
	if event.is_action_pressed("confirm_ui"):
		activate(cursor)
		return true
	var dx := int(event.is_action_pressed("ui_nav_right")) - int(event.is_action_pressed("ui_nav_left"))
	var dy := int(event.is_action_pressed("ui_nav_down")) - int(event.is_action_pressed("ui_nav_up"))
	if dx == 0 and dy == 0:
		return true
	match tab:
		1: cursor = posmod(cursor / 3 + dx, 3) * 3 + posmod(cursor % 3 + dy, 3)
		2:
			if cursor < 5:
				cursor = posmod(cursor + dx, 4) if dx else cursor + dy
				if cursor == 4:
					cursor = 5
				elif cursor < 0:
					cursor = 10
			else:
				var row := posmod(cursor / 5 + dy, 3)
				cursor = row * 5 + posmod(cursor % 5 + dx, 5) if row else (3 if dy < 0 else 0)
		3: cursor = posmod(cursor + dy + dx * 10, C.RECIPES.size())
	result = ""
	g.audio.play_sfx("ui_move", 1.04)
	return true


func activate(id: int) -> void:
	cursor = id
	if tab == 1:
		result = p.research_action(id)
	elif tab == 2:
		var option := cursor % 5
		if cursor < 5:
			if not p.frame_unlocked(option):
				result = "Unlock tier 2 of " + C.BRANCHES[option - 1]
				return
			p.frame = option
		else:
			if not p.finish_unlocked(option):
				result = C.FINISH_HINTS[option]
				return
			if cursor < 10:
				p.paint = option
			else:
				p.trail = option
		p.save_profile()
		result = "Loadout saved"
	g.audio.play_sfx("ui_confirm", 1.0)


func label(c: CanvasItem, x: float, y: float, text: String, size: int, color := WHITE, width := -1.0, align := HORIZONTAL_ALIGNMENT_LEFT) -> void:
	g._label(c, Vector2(ox + x, y), text, size, color, width, align)


func panel(c: CanvasItem, rect: Rect2, col: Color, active: bool, id: int) -> void:
	rect.position.x += ox
	g._draw_chamfer_panel(c, rect, col, 0.99, active, 12, active)
	g._touch_targets.append({"rect": rect, "id": "lab_item", "arg": id})


func draw(c: CanvasItem) -> void:
	ox = g._ui_offset_x
	var ink := Color("071327fa")
	if tab == 2:
		# Keep the rotating airframe visible inside the existing 3D carrier bay.
		var bay := Rect2(ox + 55, 194, 432, 274)
		c.draw_rect(Rect2(0, 0, g._view_w, bay.position.y), ink)
		c.draw_rect(Rect2(0, bay.end.y, g._view_w, g._view_h - bay.end.y), ink)
		c.draw_rect(Rect2(0, bay.position.y, bay.position.x, bay.size.y), ink)
		c.draw_rect(Rect2(bay.end.x, bay.position.y, g._view_w - bay.end.x, bay.size.y), ink)
		c.draw_rect(bay, COLORS[2], false, 2)
	else:
		c.draw_rect(Rect2(0, 0, g._view_w, g._view_h), ink)
	label(c, 52, 69, "CARRIER HANGAR", 37)
	label(c, 690, 64, "AETHER SHARDS     ◆ %d" % p.aether_shards, 24, COLORS[2], 540, HORIZONTAL_ALIGNMENT_RIGHT)
	for i in 4:
		var box := Rect2(ox + 53 + i * 296, 102, 288, 64)
		g._band(c, box, 12, COLORS[2] if tab == i else Color("223852"))
		label(c, 53 + i * 296, 143, TABS[i].to_upper(), 24, Color("071327") if tab == i else WHITE, 288, HORIZONTAL_ALIGNMENT_CENTER)
		g._touch_targets.append({"rect": box, "id": "lab_tab", "arg": i})
	match tab:
		1: _research(c)
		2: _customize(c)
		3: _archive(c)
	label(c, 54, 922, "Y / Tab    Change page       •       D-pad    Select       •       South / Enter    Confirm       •       East / Esc    Shop", 21, MUTED)


func _research(c: CanvasItem) -> void:
	for b in 3:
		var x := 58 + b * 397
		var color: Color = COLORS[b]
		label(c, x, 225, C.BRANCHES[b].to_upper(), 28, color)
		label(c, x, 223, "%s core    ×%d" % [C.CORES[b], p.cores[b]], 19, MUTED, 364, HORIZONTAL_ALIGNMENT_RIGHT)
		for tier in 3:
			var id := b * 3 + tier
			var y := 250 + tier * 112
			var own := p.has_tech(id)
			var fitted := p.equipment.has(id)
			if tier > 0:
				c.draw_line(Vector2(ox + x + 181, y - 22), Vector2(ox + x + 181, y), color if p.has_tech(id - 1) else Color("395372"), 4)
			panel(c, Rect2(x, y, 364, 90), color, id == cursor, id)
			g._draw_vector_emblem(c, Vector2(ox + x + 37, y + 44), [0, 4, 7, 2, 3, 1, 8, 5, 6][id], color)
			label(c, x + 71, y + 39, C.PROJECTS[id][0], 25)
			var status := "FITTED" if fitted else "UNLOCKED"
			if not own:
				status = "◆ %d" % C.COSTS[tier]
				if tier == 2:
					status += "   +   1 %s core" % C.CORES[b]
				if tier > 0 and not p.has_tech(id - 1):
					status += "    /    LOCKED"
			label(c, x + 71, y + 67, status, 18, color)
	var branch := cursor / 3
	var tier := cursor % 3
	var action := "Remove" if p.equipment.has(cursor) else ("Fit" if p.has_tech(cursor) else "Research")
	label(c, 58, 630, C.PROJECTS[cursor][1], 25)
	var hint := "Tier 2 unlocks a chassis. Fitted research applies on your next launch."
	if tier == 2:
		hint = "%s cores drop from bosses in sectors %s." % [C.CORES[branch], ["1, 4, 7 and 10", "2, 5 and 8", "3, 6 and 9"][branch]]
	label(c, 58, 672, hint, 21, MUTED)
	label(c, 58, 738, "EQUIPMENT   /   %d OF 2" % p.equipment.size(), 21, COLORS[2])
	for i in 2:
		var name := "Empty"
		if i < p.equipment.size():
			name = C.PROJECTS[p.equipment[i]][0]
		label(c, 375 + i * 380, 738, "%02d    %s" % [i + 1, name], 22)
	label(c, 58, 828, result if result else action + "   /   " + C.PROJECTS[cursor][0], 28, COLORS[0])


func _customize(c: CanvasItem) -> void:
	label(c, 521, 211, "CHASSIS    /    ALL AIRFRAMES", 21, COLORS[2])
	for j in 4:
		var y := 228 + 62 * j
		var color: Color = COLORS[j - 1] if j else WHITE
		panel(c, Rect2(519, y, 700, 54), color, j == cursor, j)
		g._draw_vector_emblem(c, Vector2(ox + 555, y + 27), [1, 0, 2, 8][j], color)
		label(c, 588, y + 35, C.FRAMES[j][0], 24)
		var status: String = "ACTIVE" if p.frame == j else ("EQUIP" if p.frame_unlocked(j) else C.BRANCHES[j - 1].to_upper() + " II")
		label(c, 925, y + 34, status, 18, color, 266, HORIZONTAL_ALIGNMENT_RIGHT)
	for row in range(1, 3):
		var y := 510 + 122 * (row - 1)
		label(c, 58, y, "HULL PAINT" if row == 1 else "ENGINE TRAIL", 21, MUTED)
		for j in 5:
			var id := row * 5 + j
			var x := 58 + j * 236
			var color: Color = C.PAINTS[j]
			panel(c, Rect2(x, y + 14, 217, 79), color, id == cursor, id)
			g._draw_vector_emblem(c, Vector2(ox + x + 37, y + 54), 5 if row == 1 else 7, color)
			label(c, x + 70, y + 49, C.FINISHES[j], 23)
			var active := (p.paint if row == 1 else p.trail) == j
			label(c, x + 70, y + 74, "ACTIVE" if active else ("EQUIP" if p.finish_unlocked(j) else "LOCKED"), 16, color)
	var hint: String = C.FRAMES[cursor][1] if cursor < 5 else "Preview   /   " + C.FINISH_HINTS[cursor % 5]
	label(c, 58, 767, hint, 23)
	label(c, 866, 767, result, 20, COLORS[1], 345, HORIZONTAL_ALIGNMENT_RIGHT)
	label(c, 58, 816, "MASTERY    /    Defeat the campaign boss without taking damage", 22, COLORS[0])
	for i in 10:
		var mastered := (p.mastery & (1 << i)) != 0
		label(c, 65 + i * 116, 861, ("★ " if mastered else "·  ") + "%02d" % (i + 1), 26, COLORS[0] if mastered else MUTED)


func _archive(c: CanvasItem) -> void:
	var count := 0
	for i in C.RECIPES.size():
		if p.discoveries & (1 << i):
			count += 1
	label(c, 58, 217, "DISCOVERED    %02d / 20" % count, 23, COLORS[0])
	label(c, 438, 217, "Switch weapons in flight to test a recipe with your refits.", 21, MUTED)
	for i in C.RECIPES.size():
		var x := 57 + (i / 10) * 598
		var y := 243 + (i % 10) * 52
		var known := (p.discoveries & (1 << i)) != 0
		panel(c, Rect2(x, y, 565, 44), COLORS[2], i == cursor, i)
		label(c, x + 16, y + 29, "%02d" % (i + 1), 19, MUTED)
		label(c, x + 62, y + 29, C.RECIPES[i][0], 21, WHITE if known else MUTED)
		label(c, x + 264, y + 29, C.ingredients(i, known), 19, COLORS[1] if known else COLORS[2], 281, HORIZONTAL_ALIGNMENT_RIGHT)
	label(c, 58, 829, C.RECIPES[cursor][4], 24)

