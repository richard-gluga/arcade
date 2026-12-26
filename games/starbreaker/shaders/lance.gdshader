shader_type canvas_item;
render_mode unshaded;

// Local X runs along the beam. The opaque core stays centered on the hit test.
void fragment() {
	float t = TIME * 8.0;
	float y = UV.y * 2.0 - 1.0;
	float phase = UV.x * 53.0 - t;
	float fold = sin(phase) * 0.07 + sin(phase * 2.4 + t) * 0.03;
	float sheath = abs(y + fold);
	float filament = 1.0 - smoothstep(0.0, 0.044, abs(sheath - 0.36));
	float core = 1.0 - smoothstep(0.055, 0.16, abs(y + fold * 0.32));
	float pulse = 0.82 + 0.18 * sin(phase * 0.62);
	float corona = exp(-6.8 * sheath * sheath);
	vec3 tint = min(COLOR.rgb, vec3(1.0));
	vec3 energy = mix(tint * pulse * 1.35, vec3(1.6, 1.42, 1.28), core);
	energy += tint * filament + vec3(0.22) * corona;
	COLOR = vec4(energy, max(core, min(1.0, 1.1 * corona + 0.50 * filament)));
}
