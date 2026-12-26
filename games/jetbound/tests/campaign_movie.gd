# A silent gallery of controller runs at 120 simulation ticks per second.
# The cuts are reached from spawn, keeping pickup, timer and enemy state.
extends SceneTree
const Tour = preload("res://tests/tour.gd")
const Game = preload("res://scripts/game.gd")
var game: Game
var cuts := []
var idx := 0
var frame := 0


class Caption:
	extends "res://scripts/ink.gd"
	var title := ""

	func _draw():
		if not title:
			return
		var span := F.get_string_size(title, HORIZONTAL_ALIGNMENT_LEFT, -1, 32).x + 58
		polygon(
			[Vector2(40, 836), Vector2(40 + span, 836), Vector2(25 + span, 898), Vector2(25, 898)],
			Color("142044ed")
		)
		draw_line(Vector2(27, 898), Vector2(27 + span, 898), GOLD, 6)
		label(title, 56, 878, 32, WHITE)


var card := Caption.new()


func _initialize():
	set_up.call_deferred()


func set_up():
	game = Game.new()
	game.headless_test = true
	game.profile = "user://jetbound-preview-%d" % OS.get_process_id()
	root.add_child(game)
	game.set_physics_process(false)
	game.active = false
	root.add_child(card)
	for level in range(2, 11):
		for kind in 3:
			var id := level * 2 - (1 if kind != 2 else 0)
			var r := Tour.Race.new(id)
			for i in 120 * 124:
				Tour.advance(r, 2)
				if kind == 0 and r.pos.x > r.course.stage.forks[0].x - 430:
					break
				if kind == 1 and r.pos.x > r.course.loops[0].x - 103:
					break
				if kind == 2 and r.arena:
					break
			assert(not r.finished and not r.recover)
			cuts.append(
				[
					r,
					[246, 156, 198][kind],
					("%02d    " % level + Game.Journey.ACTS[level - 1][2].to_upper()) if kind == 0 else ""
				]
			)


func _physics_process(_dt):
	if cuts.is_empty():
		return false
	if idx >= cuts.size():
		return true
	if not frame:
		game.install(cuts[idx][0])
		card.title = cuts[idx][2]
		card.queue_redraw()
		print("Cut ", idx, " x ", int(game.race.pos.x))
	Tour.advance(game.race, 2)
	game.queue_scene()
	frame += 1
	if frame >= cuts[idx][1]:
		idx += 1
		frame = 0
	return false
