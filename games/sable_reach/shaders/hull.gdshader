shader_type spatial;
render_mode unshaded;
uniform bool livery = false;
uniform bool ore = false;
uniform bool stone = false;
uniform sampler2D relief : repeat_enable, filter_linear_mipmap;
global uniform vec4 pulse;
varying vec3 body;
varying vec3 world;
// Use model-space panel seams with antialiasing at grazing angles.
void vertex() {
	body = VERTEX;
	world = (MODEL_MATRIX * vec4(VERTEX,1.)).xyz;
}
float grooves(vec2 uv) {
	vec2 fw=max(fwidth(uv),vec2(.002));
	vec2 line=1.-smoothstep(vec2(.006),.014+fw,abs(fract(uv)-.5));
	line*=1.-smoothstep(vec2(.06),vec2(.29),fw);
	return max(line.x,line.y);
}
void fragment(){
	vec3 n = normalize((INV_VIEW_MATRIX * vec4(NORMAL,0.)).xyz);
	vec3 v = normalize((INV_VIEW_MATRIX * vec4(VIEW,0.)).xyz);
	vec3 l = normalize(vec3(.83,.54,-.36));
	float key = max(0.,dot(n,l));
	float rim = pow(1.-clamp(dot(n,v),0.,1.),3.);
	float spec = pow(max(0.,dot(n,normalize(l+v))),24.);
	vec3 base = COLOR.rgb;
	if(livery && UV2.x<.5) {
		if(max(max(base.r,base.g),base.b)>.56) base = vec3(1.,.44,.06);
		else base = mix(base,vec3(.12,.055,.24),.78);
	}
	vec3 c;
	if(stone) {
		vec2 uv=UV+body.xy*.26;
		float grit = texture(relief,uv).r;
		float fine = texture(relief,uv*3.41).r;
		vec2 step_uv = vec2(.004,0.);
		vec2 slope = vec2(texture(relief,uv+step_uv).r,texture(relief,uv+step_uv.yx).r)-grit;
		key = max(0.,dot(normalize(n+vec3(slope,-slope.x)*.93),l));
		c = mix(vec3(.055,.074,.129),vec3(.2,.23,.31),max(0.,n.y));
		c += vec3(.87,.59,.37)*key;
		c *= (.19+grit*.99+fine*.37)*base;
		c += vec3(.105,.155,.22)*rim;
		if(ore) {
			float vein = smoothstep(.65,.84,grit);
			c += vec3(.15,1.,.8)*(vein+.27*rim);
		}
	} else {
		vec2 plates=vec2(body.x+.21*body.y,body.z+.46*body.y);
		float seam=grooves(plates*vec2(1.32,.73));
		float brush=texture(relief,plates*.54).r;
		c = base*(vec3(.33,.42,.56)+vec3(.32,.34,.37)*max(0.,n.y)+vec3(.8,.68,.49)*key);
		c *= (1.-.34*seam)*(.90+.17*brush);
		c += vec3(.33,.42,.54)*rim + spec*vec3(1.,.88,.63)*.54;
		c = mix(c, base, UV2.x);
	}
	vec3 delta=pulse.xyz-world;
	float hot=max(0.,1.-length(delta)/max(.1,abs(pulse.w)));
	c += (pulse.w<0.?vec3(.06,.72,1.):vec3(1.,.45,.14))*hot*hot*(.32+max(0.,dot(n,normalize(delta))));
	ALBEDO = OUTPUT_IS_SRGB ? c : pow(max(c,vec3(0.)),vec3(2.2));
}
