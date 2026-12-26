extends "res://tests/check.gd"

# Render with the fixed 30 Hz Movie Maker clock. This uses the same fixture
# and isolated profile as the visual regression tests. Later realm jumps
# are staged here to show different light programmes in a short clip.
func run() -> void:
	g = load("res://scenes/main.tscn").instantiate()
	root.add_child(g)
	g.set_process_unhandled_input(false)
	g.board._rng.seed = 477
	g.vfx._rng.seed = 92
	g.start_new_game()
	if OS.get_environment("SHOWCASE") == "streak":
		await streak_demo()
		g.queue_free()
		await process_frame
		quit()
		return
	fixture()
	g.board.next_queue.assign([1,4,5,2,3,6,0,1,4,5,3,2,6,0])
	g.profile.unlocked_stages = 10
	print("Movie clock ", OS.has_feature("movie"), "  Worker ", g.music._worker.is_started())
	for frame in 630:
		match frame:
			15, 21, 129, 134, 139, 144, 416, 422, 428, 508, 514, 520, 526, 587, 592:
				key_press(KEY_LEFT)
			34, 70, 191, 196, 201, 206, 258, 264, 314, 320, 326, 382, 387:
				key_press(KEY_RIGHT)
			39, 186, 252, 307, 582:
				key_press(KEY_X)
			58, 376:
				key_press(KEY_Z)
			84:
				key_press(KEY_E)
			104, 164, 237, 293, 343, 368, 398, 478, 553, 611:
				key_press(KEY_SPACE)
			117, 178, 250, 306, 352, 370, 407, 498, 575:
				Input.action_press("soft_drop")
			124, 185, 257, 313, 360, 377, 414, 505, 581:
				Input.action_release("soft_drop")
			228:
				g._switch_world(2)
			333:
				g._switch_world(4)
			452:
				g._switch_world(8)
			549:
				g._switch_world(9)
		if frame % 30 == 0:
			print(frame, "  beat ", g.music.song_beat, "  track ", g.bg.get_active_world(), "  lines ", g.board.lines)
		await process_frame
	if g.board.lines == 15 and g.state == g.GameState.PLAYING:
		print("LUMINA checks passed")
	else:
		push_error("Unexpected final board in the showcase")
	g.queue_free()
	await process_frame
	quit()


func streak_demo() -> void:
	streak_fixture(g.board)
	g.displayed_score = g.board.score
	for frame in 510:
		match frame:
			15, 71, 298, 372:
				key_press(KEY_X)
			24, 32, 178, 222, 229:
				key_press(KEY_LEFT)
			80, 87, 126, 307, 381:
				key_press(KEY_RIGHT)
			38, 91, 139, 186, 235, 315, 395:
				Input.action_press("soft_drop")
			44, 98, 146, 193, 242, 326, 407:
				Input.action_release("soft_drop")
			286:
				key_press(KEY_E)
			56, 109, 158, 204, 252, 334, 416, 488:
				key_press(KEY_SPACE)
				print(frame, "   streak ", g.board.clear_streak(), "   score ", g.board.score, "   BPM ", roundi(g.music.bpm))
		await process_frame
	assert(g.board.lines == 14 and g.board.quads == 2 and g.board.best_streak == 7)
	assert(g.board.clear_streak() == 0 and g.state == g.GameState.PLAYING)
	print("LUMINA checks passed")
