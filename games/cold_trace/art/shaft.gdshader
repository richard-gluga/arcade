shader_type spatial;
render_mode unshaded, blend_add, depth_draw_never, cull_disabled;

// Tapered single sheet under the shade. Fade both side edges and the foot.
void fragment() {
	float side = max(0.,1.-pow(abs(UV.x*2.-1.),4.));
	float falloff = pow(1.-UV.y,2.);
	ALBEDO = vec3(1.,.48,.125);
	ALPHA = side*falloff*.32;
}
