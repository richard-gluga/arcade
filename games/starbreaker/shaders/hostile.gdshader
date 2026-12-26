shader_type canvas_item;
render_mode unshaded;

// All four hostile projectile shapes share a batch. The quad's alpha
// carries its kind. Opaque ink outside the hit radius survives bright FX.
void fragment() {
	vec2 p = UV * 2.0 - 1.0;
	float r = length(p);
	float star = step(0.42, COLOR.a) * (1.0 - step(0.6, COLOR.a));
	float heavy = 1.0 - step(0.42, COLOR.a);
	float ray = max(0.0, 1.0 - abs(p.x * p.y) * 22.0);
	r -= star * ray * 0.26;
	float feather = clamp(fwidth(r), 0.025, 0.145);
	float edge = 1.0 - smoothstep(0.55 - feather, 0.55 + feather, r);
	float body = 1.0 - smoothstep(0.45 - feather, 0.45 + feather, r);
	float hot = 1.0 - smoothstep(0.14, 0.31, r);
	float ring = heavy * (1.0 - smoothstep(0.0, 0.065, abs(r - 0.37)));
	vec3 tint = max(COLOR.rgb, vec3(0.035));
	vec3 ink = mix(tint, vec3(0.02, 0.004, 0.045), edge);
	vec3 core = mix(tint * 1.42, vec3(1.5, 1.36, 1.22), max(hot, ring));
	COLOR = vec4(mix(ink, core, body), max(edge, 0.52 * (1.0 - smoothstep(0.50, 1.0, r))));
}
