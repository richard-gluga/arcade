shader_type spatial;
render_mode cull_back, ambient_light_disabled, specular_disabled;
uniform sampler2D grit : filter_linear_mipmap, repeat_enable;
varying vec3 world;
varying vec3 norm;
varying vec3 eye;

void vertex(){
	world = (MODEL_MATRIX * vec4(VERTEX,1.0)).xyz;
	norm = MODEL_NORMAL_MATRIX * NORMAL;
	eye = INV_VIEW_MATRIX[2].xyz;
}

// Mesh colors are authored in display space. Light facets like painted
// miniatures, including a cool sky reflection and a hot bevel on the enamel.
vec3 output_color(vec3 c) {
	if (OUTPUT_IS_SRGB) return c;
	return pow(max(c,vec3(0.0)),vec3(2.2));
}

void fragment() {
	vec3 n = normalize(norm);
	float id = floor(UV.x + 0.5);
	float sun = max(0.,dot(n,normalize(vec3(-0.54,0.83,0.18))));
	vec3 light = vec3(0.51,0.55,0.68) + clamp(n.y,0.,1.) * vec3(.15,.145,.1) + sun * vec3(.46,.41,.28);
	vec3 paint = COLOR.rgb;
	float ao = UV.y;
	if (id == 5.0 || id == 6.0 || id == 7.0 || id == 8.0) {
		vec2 uv = (world.xz + vec2(world.y * .53, -world.y)) * 0.082;
		float pebble = texture(grit,uv*2.48).r-.5;
		float dirt = texture(grit,uv*.28).r-.5;
		float weather = texture(grit,uv*.045).r-.5;
		if (id == 5.0) {
			float side = abs(UV.y);
			float verge = smoothstep(5.3,8.6,side);
			float rubber = exp(-pow(abs(side-2.9)*0.69,2.0));
			paint += vec3(pebble*.203 + dirt*.094 + weather*.082 - rubber*.038);
			paint = mix(paint,vec3(.58,.33,.22),verge*clamp(.25+dirt+pebble,0.,.66));
			ao = 1. - .63*smoothstep(7.1,8.65,side);
		} else if (id == 8.0) {
			paint *= clamp(1.18+pebble*.9+dirt,0.32,1.0);
		} else {
			paint += (pebble*.12 + dirt*.16 + weather*.24) * vec3(1.,.79,.59);
			if (id == 7.0) paint *= .95 + .05*sin(world.y*6.0+dirt*1.5+world.x*.24);
		}
	}
	if(id==9.0){
		vec2 uv = world.xz*.35;
		float flow = sin(uv.x+1.6*sin(.6*uv.y)) + sin(uv.y*1.12+sin(uv.x*.71));
		flow += .36*(texture(grit,uv*.008+vec2(.0008*TIME,0.)).r-.5);
		float seam = 1.-smoothstep(.045,.42,abs(flow-.14));
		paint = mix(vec3(.21,.075,.137),vec3(1.,.19,.035),seam);
		paint += vec3(.42,.56,.07)*pow(seam,5.);
	} else if(id==10.0){
		vec2 p=world.xz*.57;
		vec2 cell=floor(p);
		float rnd=fract(sin(dot(cell,vec2(23.411,52.131)))*131.431);
		float star=step(.85,rnd)*(1.-smoothstep(.004,.055,length(fract(p)-vec2(rnd,.35))));
		paint += vec3(.20,.047,.33)*texture(grit,world.xz*.014).r+vec3(star);
	}
	vec3 base = paint*light;
	if (id == 1.0 || id == 2.0 || id == 3.0) {
		vec3 r = reflect(-eye,n);
		float fresnel = pow(1.0-clamp(dot(n,eye),0.,1.),3.0);
		float strip = smoothstep(.16,.29,r.y) * (1.-smoothstep(.33,.41,r.y));
		float glint = pow(max(dot(r,normalize(vec3(-.87,.42,.21))),0.),12.);
		if (id == 3.0){
			base = mix(vec3(.018,.027,.065),vec3(.15,.45,.65),smoothstep(-.28,.8,r.y));
			base += vec3(.31,.61,.81)*strip*.69;
		} else {
			base += vec3(.34,.40,.5) * (fresnel + strip*.59) + vec3(1.,.87,.63)*glint*.54;
			if (id == 1.0) base *= 0.78+smoothstep(-.4,.4,r.y)*.29;
		}
	}
	if (id == 4.0){
		ALBEDO = vec3(0.);
		EMISSION = output_color(paint*1.18);
	} else {
		ALBEDO = output_color(base * ao);
	}
}

void light() {
	vec3 shade = output_color(vec3(.52,.58,.72));
	DIFFUSE_LIGHT += mix(shade,vec3(1.),ATTENUATION);
}
