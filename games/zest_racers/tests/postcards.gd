extends SceneTree
## Re-render the Tour's printed track cards with the actual race environment.
const Race = preload("res://scripts/race.gd")
const World = preload("res://scripts/world.gd")
func _initialize():
	call_deferred("shoot")

func shoot():
	var dest := OS.get_environment("CAPTURE_DIR")
	if dest.is_empty() or not "--test" in OS.get_cmdline_user_args():
		quit(1)
		return
	DirAccess.make_dir_recursive_absolute(dest)
	for i in 12:
		var r := Race.new(0,0,0,i,1,false,942,{"mode":Race.BATTLE if i>=10 else Race.SINGLE})
		var w := World.new()
		root.add_child(w)
		w.build(r,"full")
		for n in (3 if "--scout" in OS.get_cmdline_user_args() else 1):
			var idx: int = n if "--scout" in OS.get_cmdline_user_args() else [0,1,0,1,1,1,1,1,2,1,0,2][i]
			var s: float = 0 if r.arena else [r.track.cut.start-49,r.track.zones[0].s-31,r.track.length*0.73][idx]
			r.time = 9.6
			r.cars[0].s = s
			w.update(r)
			for kart in w.karts:
				kart.hide()
			var cam := w.camera
			cam.fov = 42
			cam.position = Vector3(-22+idx*22,12,30) if r.arena else r.track.pose(s,-4.2).origin+Vector3.UP*8.3
			cam.look_at(Vector3(0,2,-9) if r.arena else r.track.pose(s+31).origin+Vector3.UP*3.3)
			for j in 3:
				await process_frame
			await RenderingServer.frame_post_draw
			var pic := root.get_texture().get_image()
			pic.resize(672,280,Image.INTERPOLATE_LANCZOS)
			pic.save_jpg(dest+"/track%02d%s.jpg"%[i,("-"+str(idx)) if "--scout" in OS.get_cmdline_user_args() else ""],0.95)
		w.free()
	await create_timer(0.25).timeout
	quit()
