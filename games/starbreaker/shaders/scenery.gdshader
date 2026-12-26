shader_type spatial;
render_mode unshaded, fog_disabled;

// Distant silhouettes use a vertex-lit daylight ramp. Do not shade the
// scenery with the fleet's forward lights or full-resolution panel maps.
uniform int sector;
uniform float clock;
uniform vec3 mist : source_color;
varying vec3 light;

void vertex() {
	float phase = clock * 2.1 + float(INSTANCE_ID);
	if (sector == 2) {
		float tail = max(0.0, -VERTEX.y);
		VERTEX.x += tail * sin(phase + tail * 3.4) * 0.106;
	}
	float lamp = step(0.94, COLOR.a);
	vec3 normal = normalize(MODELVIEW_NORMAL_MATRIX * NORMAL);
	float sun = max(0.0, dot(normal, vec3(-0.60,0.64,0.48)));
	vec3 paint = COLOR.rgb * COLOR.rgb;
	vec3 fog = vec3(0.018, 0.027, 0.057) + mist * 0.041;
	light = mix(fog, paint * (0.28 + 0.52 * sun) + fog, 0.64);
	light += lamp * paint * (0.13 + 0.04 * sin(phase));
	light += vec3(0.062,0.046,0.036) * sun * sun;
}

void fragment() {
	ALBEDO = light;
}
