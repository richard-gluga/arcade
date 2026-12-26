extends RefCounted

# A Mobile HDR viewport returns linear RGBH. Convert to display colors before
# PNG output, leaving ordinary 8-bit sRGB viewports unchanged.
static func display_frame(viewport: Viewport) -> Image:
	var frame := viewport.get_texture().get_image()
	if frame.get_format() in [Image.FORMAT_RGBH, Image.FORMAT_RGBAH, Image.FORMAT_RGBF, Image.FORMAT_RGBAF]:
		frame.convert(Image.FORMAT_RGBA8)
		frame.linear_to_srgb()
	return frame
