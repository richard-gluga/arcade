shader_type spatial;
render_mode unshaded;
varying vec2 world;
uniform sampler2D swell : repeat_enable, filter_linear_mipmap;
uniform float clock;
void vertex(){
	world = (MODEL_MATRIX * vec4(VERTEX,1.0)).xz;
}
void fragment(){
	vec2 p = vec2(world.x-world.y,world.y+world.x);
	float a = texture(swell,p*vec2(.007,.055)+clock*.006).r;
	float b = texture(swell,p*vec2(.018,.19)-clock*.013).r;
	float d = max(max(world.x-26.,world.y-22.),max(-4.-world.x,-4.-world.y));
	float wall = clamp(d*.32,.24,1.);
	vec3 blue = mix(vec3(.003,.016,.038),vec3(.018,.085,.13),a*.8+b*.2);
	vec3 ice = vec3(.08,.29,.39) * smoothstep(.67,.86,a*.33+b*.67);
	// Reflections follow the lights on the two open edges. The same wave
	// field breaks up both the reflected lamps and the moving ice highlights.
	vec2 dist = world-vec2(26.,22.);
	float s = dist.x>dist.y ? world.y-1. : world.x-3.;
	float axis = s-d+(b-.50)*1.8;
	float column = max(0.,1.-abs(mod(axis+2.,4.)-2.));
	float glimmer = smoothstep(.46,.75,b)*exp(-max(0.,d)*.49);
	glimmer *= step(0.,min(world.x,world.y));
	vec3 glow = vec3(.04,.52,.78)*column*column;
	if (dist.x>dist.y) {
		float lamp = min(abs(axis-9.),min(abs(axis-16.),abs(axis-20.6)));
		glow += vec3(.83,.33,.08)*max(0.,1.-lamp*.6);
	}
	vec3 sea = blue*wall+ice+glimmer*glow;
	ALBEDO = OUTPUT_IS_SRGB ? sqrt(sea) : sea;
}
