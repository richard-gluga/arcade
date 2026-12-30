extends SceneTree
## Review all the route silhouettes together using the actual tour charts.
class Atlas extends "res://scripts/hud.gd":
	func _draw():
		draw_rect(Rect2(0,0,1280,960),Color("080b20"))
		label(Vector2(32,57),"TORQUE RIOT",44,GOLD)
		label(Vector2(328,57),"PLANET TOUR",44)
		label(Vector2(1248,52),"25 CIRCUITS    /    3 LAPS EACH",22,PALE,HEAD,1)
		for i in Tour.SIZE:
			var title := "BOSS RACE" if i==4 else "QUALIFIER %d"%(i+1)
			label(Vector2(311+i*210,100),title,18,GOLD if i==4 else PALE,HEAD,.5)
		for world in Tour.WORLDS.size():
			var theme: Dictionary = Tour.WORLDS[world]
			var tint := Color(theme.color)
			var y := 113+world*165
			draw_rect(Rect2(27,y,1226,157),Color("121932"))
			draw_rect(Rect2(27,y,6,157),tint)
			var orb := orbs.get_child(world)
			orb.size = Vector2(116,116)
			orb.position = Vector2(61,y-2)
			label(Vector2(119,y+122),theme.name.to_upper(),24,tint,HEAD,.5)
			label(Vector2(119,y+144),"%d PTS TO QUALIFY"%Tour.target(world),15,PALE,FONT,.5)
			for i in Tour.SIZE:
				var id := world*Tour.SIZE+i
				var road := Road.new(id)
				var x := 311+i*210
				draw_rect(Rect2(x-105,y,2,157),Color("080b20"))
				if Tour.boss(id):
					draw_rect(Rect2(x-103,y,205,157),Color(tint,.1))
				var line := chart(road,Vector2(x,y+58),Vector2(160,83),true)
				draw_polyline(line,Color("070a17"),12,true)
				draw_polyline(line,tint,4,true)
				draw_circle(line[0],5,Color.WHITE,true,-1,true)
				label(Vector2(x,y+125),"%02d   %s"%[id+1,Tour.NAMES[id].to_upper()],16 if id==0 else 17,Color.WHITE,HEAD,.5)
				var text := "%d m"%roundi(road.length)
				if Tour.boss(id): text += "    /    "+theme.boss.to_upper()
				label(Vector2(x,y+145),text,15,tint,FONT,.5)

func _initialize():
	call_deferred("review")

func review():
	var out := OS.get_environment("CAPTURE_DIR")
	if out.is_empty():
		quit(1)
		return
	DirAccess.make_dir_recursive_absolute(out)
	var atlas := Atlas.new()
	root.add_child(atlas)
	atlas.setup(null)
	atlas.orbs.show()
	await process_frame
	await RenderingServer.frame_post_draw
	var image := root.get_texture().get_image()
	if image.get_format()>=Image.FORMAT_RF:
		image.convert(Image.FORMAT_RGBA8)
		image.linear_to_srgb()
	quit(image.save_png(out+"/tour-atlas.png"))
