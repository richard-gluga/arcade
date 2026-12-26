shader_type spatial;
render_mode diffuse_lambert;

uniform vec2 courier;
uniform float snowfall = 1.0;
uniform sampler2D frost : repeat_enable, filter_linear_mipmap;
varying vec3 world;
varying float top;
void vertex() {
	world = (MODEL_MATRIX*vec4(VERTEX,1.)).xyz;
	top = max(0.,(MODEL_NORMAL_MATRIX*NORMAL).y);
	if (!OUTPUT_IS_SRGB) {
		COLOR.rgb = mix(COLOR.rgb / 12.92, pow((COLOR.rgb+.055)/1.055,vec3(2.4)), step(vec3(.04045),COLOR.rgb));
	}
}
void fragment() {
	// A stippled opening through foreground cargo. Keep its shadow intact.
	vec3 offset = world - vec3(courier.x,.92,courier.y);
	if (!IN_SHADOW_PASS && offset.x+offset.z>0.) {
		vec2 delta = vec2(.707107*(offset.x-offset.z), .445*(offset.x+offset.z) - .777*offset.y);
		float noise = fract(52.982 * fract(dot(floor(FRAGCOORD.xy),vec2(0.06711,0.00584))));
		if (length(delta*vec2(1.,.74)) < .82 + noise * .38) discard;
	}
	// Wind-driven snow settles on the corrugations. Thin rain streaks on the sides.
	vec2 uv = mix(vec2(world.x+world.z, world.y*.25),world.xz,top);
	float wear = texture(frost,uv*.57).r;
	float drift = texture(frost,uv*.038).r;
	float grit = texture(frost,uv*2.3).r;
	float cap = top*smoothstep(1.95,2.02,world.y);
	float crust = smoothstep(.43,.635,.84*drift+.11*wear+.05*grit)*cap;
	float chipped = smoothstep(.64,.79,wear*.65+grit*.35);
	vec3 paint = COLOR.rgb*(.89+.2*wear+.1*(grit-.5));
	paint += vec3(.053,.071,.08)*chipped;
	vec3 snow = OUTPUT_IS_SRGB ? vec3(.78,.88,.94) : vec3(.58,.74,.91);
	ALBEDO = mix(paint,snow,crust*.70*snowfall);
	ROUGHNESS = mix(.54+.23*wear,.93,crust);
}
