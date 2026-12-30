extends SceneTree
## Regenerate the body atlases after changing a cel in ink.gd or the palettes.
const Ink = preload("ink.gd")
var page = SubViewport.new()
class Sheet extends Node2D:
	var index = 0
	func _draw():
		Ink.new().bake(self,index)

func _initialize():
	call_deferred("bake")

func bake():
	page.transparent_bg = true
	var args = OS.get_cmdline_user_args()
	var index = 2 if "--regent" in args else int("--second" in args)
	if "--trials" in args:
		index = 3
	page.size = Vector2i(Ink.ROW*Vector2(4,2*(Ink.PAGE_START[index+1]-Ink.PAGE_START[index])))
	page.msaa_2d = Viewport.MSAA_4X
	page.render_target_update_mode = SubViewport.UPDATE_ONCE
	root.add_child(page)
	var sheet = Sheet.new()
	sheet.index = index
	page.add_child(sheet)
	await RenderingServer.frame_post_draw
	var img = page.get_texture().get_image()
	img.fix_alpha_edges()
	quit(img.save_png(["res://art/kit.png","res://art/kit2.png","res://art/kit3.png","res://art/kit4.png"][index]))
