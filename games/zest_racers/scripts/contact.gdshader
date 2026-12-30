shader_type spatial;
render_mode unshaded, blend_mix, depth_draw_never;

uniform float lift = 0.0;

void fragment() {
	ALBEDO = vec3(0.055, 0.033, 0.115);
	ALPHA = (0.60 - 0.30 * lift) * (1.0 - smoothstep(0.2 - 0.2 * lift, 0.5, length(UV - vec2(0.5))));
}
