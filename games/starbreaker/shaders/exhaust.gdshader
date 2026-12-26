shader_type spatial;
render_mode blend_add, unshaded, cull_disabled, depth_draw_never, fog_disabled;
uniform vec3 fuel : source_color;
uniform float thrust = 1.0;

void fragment() {
	float y = UV.y;
	float x = abs(UV.x * 2.0 - 1.0);
	float flicker = sin(y * 29.0 - TIME * 36.0);
	float taper = max(0.05, 1.0 - y * (1.12 - thrust * 0.12));
	float d = x / (taper * (1.0 + 0.12 * flicker));
	float core = exp(-d*d*46.0) * smoothstep(0.0, 0.07, y);
	float jet = exp(-d*d*10.0) * (0.82 + 0.18 * flicker);
	// Alternating pressure diamonds and a soft, wide heat plume.
	float diamond = max(0.0, 1.0 - abs(fract(y * 5.2 + 0.48) - 0.5) * 2.0 - d * 2.8);
	jet *= 0.82 + 0.6 * diamond;
	float veil = exp(-x*x*4.5) * 0.37;
	ALBEDO = fuel * (jet * 1.75 + veil) + vec3(1.0, 0.96, 0.89) * (core * 1.2 + diamond * 2.4);
	ALPHA = (1.0 - smoothstep(0.04, 1.0, y)) * smoothstep(0.0, 0.03, y);
}
