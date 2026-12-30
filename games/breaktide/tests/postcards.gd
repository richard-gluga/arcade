extends SceneTree
## Bake a small texture strip for the picker so browsing only needs one
## full-size background at a time. Run after importing all stage paintings.
const Stages = preload("res://scripts/stages.gd")
func _initialize():
	var size = Stages.TILE
	var strip = Image.create_empty(size.x,size.y*Stages.MAPS.size(),false,Image.FORMAT_RGB8)
	for i in Stages.MAPS.size():
		var source = Image.new()
		var err = source.load_png_from_buffer(FileAccess.get_file_as_bytes(Stages.MAPS[i].path))
		if err!=OK:
			quit(1)
			return
		source.convert(Image.FORMAT_RGB8)
		var width = roundi(float(source.get_height())*size.x/size.y)
		var crop = Rect2i((source.get_width()-width)/2,0,width,source.get_height())
		var tile = source.get_region(crop)
		tile.resize(size.x,size.y,Image.INTERPOLATE_LANCZOS)
		strip.blit_rect(tile,Rect2i(Vector2i.ZERO,size),Vector2i(0,i*size.y))
	quit(strip.save_png(Stages.THUMBS))
