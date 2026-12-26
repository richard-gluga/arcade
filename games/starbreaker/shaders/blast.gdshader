shader_type canvas_item;
render_mode unshaded;

// R8 noise is baked once at startup and shared by every expanding blast.
varying vec4 flash;
void vertex() { flash = COLOR; }

void fragment() {
	vec2 p = UV * 2.0 - 1.0;
	float r = length(p);
	float age = flash.a;
	vec2 st = p * (0.48 - age * 0.16) + 0.5;
	float n = texture(TEXTURE, st).r;
	float clouds = texture(TEXTURE, fract(st * 2.8 + 0.08 * n)).r;
	float front = r * 1.18 + (n - 0.5) * 0.43 + (clouds - 0.5) * 0.22;
	float flame = smoothstep(0.0, 0.38, 0.95 - front);
	float heat = clamp(1.23 - front - age * 0.83 + clouds * 0.40, 0.0, 1.0);
	vec3 gas = mix(vec3(0.065,0.035,0.094), flash.rgb, smoothstep(0.16, 0.52, heat));
	gas = mix(gas, vec3(1.6, 0.56, 0.095), smoothstep(0.43, 0.73, heat));
	gas = mix(gas, vec3(1.9, 1.45, 0.85), smoothstep(0.76, 1.0, heat));
	float flare = exp(-abs(p.y) * 39.0) * (1.0 - r) * (1.0 - age);
	float shock = 1.0 - smoothstep(0.0, 0.036, abs(r - 0.86 + n * 0.05));
	COLOR = vec4(gas + flash.rgb * (shock + flare), max(flame, max(0.55 * shock, flare)) * (1.0 - smoothstep(0.08, 1.0, age)));
}
