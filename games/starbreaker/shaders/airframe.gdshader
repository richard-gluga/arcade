shader_type spatial;
render_mode diffuse_burley, specular_schlick_ggx;

// Vertex alpha identifies the finish. All opaque surfaces share one draw.
uniform sampler2D panels : source_color, filter_linear_mipmap, repeat_enable;
uniform sampler2D relief : hint_normal, filter_linear_mipmap, repeat_enable;
instance uniform vec4 livery = vec4(0.0);
instance uniform float impact = 0.0;

void fragment() {
	float finish = round(COLOR.a * 3.0);
	float alloy = float(finish == 1.0);
	float glass = float(finish == 2.0);
	float lamp = float(finish == 3.0);
	vec3 paint = pow(max(COLOR.rgb, vec3(0.0)), vec3(2.2));
	float brightness = max(paint.r, max(paint.g, paint.b));
	// Preserve the panel highlights, dark alloy, lamps and cockpit glazing.
	paint = mix(paint, livery.rgb * brightness, livery.a * (1.0 - glass - lamp) * smoothstep(0.08, 0.52, brightness));
	float plating = texture(panels, UV * 0.58).r;
	vec3 base = paint * mix(plating, 1.0, glass + lamp);
	ALBEDO = base * (1.0 - lamp);
	NORMAL_MAP = texture(relief, UV * 0.58).rgb;
	NORMAL_MAP_DEPTH = 0.21 * (1.0 - glass - lamp);
	METALLIC = 0.42 + alloy * 0.29 + glass * 0.12;
	ROUGHNESS = mix(0.32 + (1.0 - plating) * 0.25, 0.095, glass);
	SPECULAR = 0.52;

	// Broad reflections from the horizon and a narrow sunlit strip on the canopy.
	float edge = 1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0);
	vec3 ray = reflect(-VIEW, NORMAL);
	float strip = ray.y - 0.24 * ray.x + 0.10 * sin(TIME * 1.6);
	float cloud = smoothstep(-0.22, 0.10, strip) * (1.0 - smoothstep(0.14, 0.64, strip));
	float glint = 1.0 - smoothstep(0.0, 0.055, abs(strip - 0.24));
	vec3 sky = vec3(0.28, 0.63, 1.0) * (edge * edge * 0.75 + cloud * 0.16);
	float sunset = 1.0 - smoothstep(0.0, 0.22, abs(strip + 0.48));
	float rim = smoothstep(0.48, 0.94, edge);
	vec3 copper = vec3(1.0, 0.43, 0.16) * (sunset * 0.18 + rim * 0.54);
	vec3 enamel = base * 0.33 + sky + copper + vec3(0.85, 0.94, 1.0) * glint * 0.16;
	vec3 visor = paint * (0.18 + 1.8 * cloud) + sky * 1.7 + copper * 2.0 + vec3(0.65, 0.95, 1.0) * glint;
	EMISSION = mix(mix(enamel, visor, glass), paint * 2.65, lamp);
	EMISSION += vec3(1.0, 0.37, 0.14) * impact * (0.12 + edge * 1.9 + base.r * 0.5);
}
