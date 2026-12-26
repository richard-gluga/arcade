shader_type spatial;
render_mode diffuse_lambert, specular_schlick_ggx;
uniform vec2 extent = vec2(26.,22.);
uniform sampler2D frost : repeat_enable, filter_linear_mipmap;
varying vec2 p;
void vertex() {
	p = (MODEL_MATRIX*vec4(VERTEX,1.)).xz;
}

// The camera never rotates. Stretch broken highlights along the dock lamps'
// view direction, with the same spacing as the fixtures on the warehouse.
vec3 glints(float fleck, float grain, float snow) {
	float ripple = texture(frost, vec2(p.x-p.y, p.x+p.y)*vec2(.10,.47)).r;
	float stripe = abs(mod(p.y-p.x+.47,4.)-2.);
	float across = max(0.,1.-stripe*1.38);
	float reach = max(0.,1.-abs(p.x-2.3)*.39);
	float wet = smoothstep(.43,.68,.6*ripple+.23*fleck+.17*grain)*(1.-.6*snow);
	float reflection = across*across*reach*reach*wet;
	// Flush blue edge lights shine onto the quay from either open side.
	vec2 lamps = abs(mod(p-vec2(1.,3.),4.)-2.);
	vec2 edge = max(vec2(0.),1.-(extent.yx-p.yx)*.47);
	vec2 bright = max(vec2(0.),1.-lamps*1.12)*edge;
	return vec3(.59,.29,.09)*reflection
		+ vec3(.018,.29,.44)*dot(bright,bright)*(.38+.62*wet);
}

void fragment() {
	float fleck = texture(frost,p*0.14).r;
	float drift = texture(frost,p*0.019).r;
	float grain = texture(frost,p*1.52).r;
	vec2 tile = abs(fract(p / 2.)-0.5);
	float seam = max(tile.x,tile.y);
	float joint = smoothstep(.490,.5,seam);
	float rim = smoothstep(.479,.49,seam)-joint;
	float rivet = 1.-smoothstep(.009,.019,length(tile-.445));
	float snow = smoothstep(.50,.79, drift*.87+fleck*.11+grain*.065);
	vec3 steel = vec3(.091,.167,.25)*(.84+fleck*.28+grain*.14);
	steel += (rim*.033-joint*.072-rivet*.043)*(1.-snow*.8);
	vec2 lane = abs(p-vec2(10.6,12.));
	float road = min(lane.x,lane.y);
	float track = 1.-smoothstep(.08,.155,abs(road-.73));
	float grip = smoothstep(.25,.43,abs(fract((lane.x+lane.y)*5.)-.5));
	snow *= (.85-.62*track)*(.5+.5*min(1.,road*.62));
	steel *= 1.-track*(.05+grip*.08);
	vec3 base = mix(steel, vec3(.29,.42,.55), snow*(.77+.18*grain));
	vec3 shine = glints(fleck,grain,snow);
	ALBEDO = OUTPUT_IS_SRGB ? sqrt(base) : base;
	EMISSION = OUTPUT_IS_SRGB ? shine*1.4 : shine;
	ROUGHNESS = mix(.30,.84,snow);
}
