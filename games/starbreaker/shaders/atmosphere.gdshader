shader_type spatial;
render_mode unshaded, cull_disabled, blend_add, depth_draw_never, fog_disabled;

// Static instances carry a seed and depth. Flight speed moves every layer on
// the GPU. Motes stay behind the fleet, with a quieter strip down the middle.
uniform float distance_flown;
uniform float stretch;
uniform float wind;
uniform vec3 tint : source_color;
uniform float pulse;
varying float opacity;

void vertex() {
	vec4 seed = INSTANCE_CUSTOM;
	float z = seed.z;
	float t = fract(seed.y + distance_flown * (0.22 + z * 0.48));
	float x = seed.x * 2.0 - 1.0;
	float y = 1.0 - 2.0 * t;
	float streak = 1.0 + stretch * z;
	VERTEX.xy *= vec2(0.062, 0.094 * streak) * (0.64 + seed.w);
	VERTEX.x += 16.0 * x + wind * (y + VERTEX.y / 12.0);
	VERTEX.y += 13.0 * y;
	VERTEX.z -= 2.6 + 7.5 * (1.0 - z);
	opacity = (0.25 + 0.75 * z) * smoothstep(0.01, 0.09, t) * (1.0 - smoothstep(0.91, 0.99, t));
	opacity *= mix(0.23, 1.0, smoothstep(0.15, 0.53, abs(x)));
}

void fragment() {
	vec2 p = UV * 2.0 - 1.0;
	float fade = max(0.0, 1.0 - dot(p, p));
	ALBEDO = mix(tint, vec3(1.0), 0.40);
	ALPHA = fade * fade * opacity * (0.6 + pulse * 0.25);
}
