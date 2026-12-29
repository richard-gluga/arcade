shader_type spatial;
render_mode unshaded;
uniform sampler2D bands : repeat_enable, filter_linear_mipmap;
varying vec3 sphere;
void vertex(){sphere = normalize(VERTEX);}
void fragment(){
	vec3 n=normalize(sphere);
	float tilt=n.y+n.x*.14;
	vec2 p=vec2(UV.x*4.,tilt*1.3);
	float warp=texture(bands,p*vec2(.52,.69)).r-.5;
	float v=tilt+.088*warp+.013*sin(16.*p.x+warp*5.);
	float filaments=texture(bands,vec2(p.x*.68,v*5.)).r;
	float s=.37*sin(v*25.)+.16*sin(v*46.+.9)+filaments;
	vec3 cloud=mix(vec3(.19,.115,.32),vec3(.88,.56,.47),smoothstep(-.2,.75,s));
	cloud=mix(cloud,vec3(1.,.89,.69),smoothstep(.61,1.1,s));
	cloud+=.083*sin(v*139.+6.*filaments);
	float day=smoothstep(-.27,.87,dot(n,normalize(vec3(-.83,.37,.22))));
	vec3 c = mix(vec3(.048,.027,.12)+cloud*.098,cloud,day);
	float rim=1.-max(0.,dot(NORMAL,VIEW));
	c+=vec3(.55,.32,.76)*pow(rim,3.)+vec3(.88,.64,.33)*pow(rim,9.);
	ALBEDO=OUTPUT_IS_SRGB ? c : pow(max(c,vec3(0.)),vec3(2.2));
}
