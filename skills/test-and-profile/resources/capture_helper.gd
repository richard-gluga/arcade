class_name CaptureHelper
extends RefCounted

## Linear-HDR-safe viewport screenshot helper for Godot 4 visual review scripts.

static func save_viewport_png(viewport: Viewport, output_path: String) -> Vector2i:
	var img := viewport.get_texture().get_image()
	if img.get_format() >= Image.FORMAT_RF:
		img.convert(Image.FORMAT_RGBA8)
		img.linear_to_srgb()
	DirAccess.make_dir_recursive_absolute(output_path.get_base_dir())
	var err := img.save_png(output_path)
	assert(err == OK, "Failed to write screenshot: " + output_path)
	return Vector2i(img.get_width(), img.get_height())
