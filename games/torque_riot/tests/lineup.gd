extends SceneTree
## Compare the silhouettes, weapons and prices from the real garage builds.
const Game = preload("res://scripts/game.gd")

class Lineup extends "res://scripts/hud.gd":
	var pages: Array[Garage] = []

	func _draw():
		draw_rect(Rect2(0,0,1280,960),Color("080b20"))
		label(Vector2(30,61),"TORQUE RIOT",48,GOLD)
		label(Vector2(358,61),"PLANET CARS",48)
		label(Vector2(1248,55),"10 UNLOCKS   /   5 PLANETS",24,ICE,HEAD,1)
		for k in 2:
			label(Vector2(446+540*k,105),"FINISH THE FIRST RACE" if k==0 else "WIN THE BOSS RACE",23,PALE,HEAD,.5)
		for world in Tour.WORLDS.size():
			var theme: Dictionary = Tour.WORLDS[world]
			var tint := Color(theme.color)
			var y := 123+world*165
			draw_rect(Rect2(28,y,1224,155),Color("151b35"))
			draw_rect(Rect2(28,y,6,155),tint)
			var orb := orbs.get_child(world)
			orb.size = Vector2(133,133)
			orb.position = Vector2(39,y-3)
			label(Vector2(105,y+140),theme.name.to_upper(),24,tint,HEAD,.5)
			for i in 2:
				var x := 177+538*i
				var car: Dictionary = Vehicles.ALL[Vehicles.first(world+1)+i]
				draw_rect(Rect2(x,y,3,155),Color("080b20"))
				slab(x+10,y+9,234,137,Color(tint,.065),43)
				draw_set_transform(Vector2(x+128,y+117),0,Vector2(1,.23))
				draw_circle(Vector2.ZERO,102,Color("090c1b"),true,-1,true)
				draw_set_transform(Vector2.ZERO)
				var src := Rect2(i*Garage.CELL.x,0,Garage.CELL.x,Garage.CELL.y)
				draw_texture_rect_region(pages[world].get_texture(),Rect2(x+14,y-1,228,159),src)
				label(Vector2(x+247,y+44),car.name,32)
				label(Vector2(x+518,y+43),"$%d"%car.price,25,tint,HEAD,1)
				label(Vector2(x+248,y+72),car.class_name,19,PALE,FONT)
				label(Vector2(x+248,y+107),"FIRE",17,tint,HEAD)
				label(Vector2(x+320,y+107),car.weapon,21,Color.WHITE,FONT)
				label(Vector2(x+248,y+134),"SKILL",17,tint,HEAD)
				label(Vector2(x+320,y+134),car.skill,21,Color.WHITE,FONT)

func _initialize():
	call_deferred("review")

func review():
	var out := OS.get_environment("CAPTURE_DIR")
	if out.is_empty():
		quit(1)
		return
	DirAccess.make_dir_recursive_absolute(out)
	var game := Game.new()
	game.can_save = false
	game.sound.silent = true
	root.add_child(game)
	game.set_physics_process(false)
	var gallery := Lineup.new()
	root.add_child(gallery)
	gallery.setup(null)
	gallery.orbs.show()
	for world in 5:
		var page := Game.Garage.new()
		gallery.add_child(page)
		page.msaa_3d = root.msaa_3d
		var paint: int = [0,2,3,1,0][world]
		page.prepare(paint,Game.Race.PALETTE[paint],game.world.mat,{},world+1)
		gallery.pages.append(page)
	await process_frame
	await RenderingServer.frame_post_draw
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	if img.get_format()>=Image.FORMAT_RF:
		img.convert(Image.FORMAT_RGBA8)
		img.linear_to_srgb()
	quit(img.save_png(out+"/planet-cars.png"))
