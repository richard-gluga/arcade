shader_type canvas_item;
render_mode unshaded;

// A triple spiral in polar coordinates. Blue marks friendly fields and
// amber marks gravitational pull. Keep the core below the weapons layer.
void fragment() {
	vec2 p = 2.0 * UV - 1.0;
	float r = length(p);
	float phase = atan(p.y, p.x + 0.00001) * 3.0 + sqrt(r) * 32.0 + TIME * 7.0;
	float streak = 0.5 + 0.5 * cos(phase);
	float dust = 0.5 + 0.5 * sin(phase * 4.0 + r * 47.0 + TIME * 2.0);
	float rim = abs(r - 0.124);
	float halo = 1.0 / (1.0 + 720.0 * rim * rim);
	float disc = 1.0 - smoothstep(0.10, 0.98, r);
	float rotation = (0.15 + streak * streak * (0.68 + 0.35 * dust)) * disc;
	float glint = max(0.0, 1.0 - abs(p.y + p.x * 0.24) * 44.0) * disc;
	vec3 gas = mix(vec3(0.32, 0.09, 0.90), COLOR.rgb, halo + 0.33 * streak);
	vec3 light = gas * (rotation + halo + glint) + vec3(1.28, 1.05, 0.89) * (1.0 - smoothstep(0.002, 0.016, rim));
	float outside = smoothstep(0.105, 0.125, r);
	float opacity = min(1.0, rotation * 0.62 + halo + glint);
	COLOR = vec4(mix(vec3(0.012, 0.008, 0.035), light, outside), mix(0.92, opacity, outside) * COLOR.a);
}
