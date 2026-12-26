shader_type canvas_item;
render_mode unshaded;

// Faceted Aether crystal, the same diamond as the currency counter.
void fragment() {
	vec2 p = UV * 2.0 - 1.0;
	float d = abs(p.x * 1.4) + abs(p.y);
	float stone = 1.0 - smoothstep(0.44, 0.56, d);
	float edge = 1.0 - smoothstep(0.01, 0.10, abs(d - 0.44));
	float gleam = 0.5 + 0.5 * sin(TIME * 9.0 + COLOR.a * 15.0);
	float sparkle = max(0.0, 1.0 - abs(p.x * p.y) * 36.0) * (1.0 - length(p)) * gleam;
	vec3 cyan = vec3(0.035, 0.82, 1.6);
	vec3 facets = cyan * (0.45 + step(p.x, 0.0) * 0.45 + step(p.y, 0.0) * 0.38);
	vec3 light = mix(cyan, facets, stone) + vec3(0.85) * (edge + sparkle);
	COLOR = vec4(light, max(stone, 0.46 * max(0.0, 1.0 - d) + sparkle));
}
