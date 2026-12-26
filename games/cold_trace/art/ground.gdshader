shader_type spatial;
render_mode diffuse_lambert, specular_schlick_ggx;
uniform sampler2D frost : repeat_enable, filter_linear_mipmap;
uniform int region;
varying vec2 p;
void vertex() {
	p = (MODEL_MATRIX * vec4(VERTEX, 1.)).xz;
}
void fragment() {
	vec2 cell = abs(fract(p*.5)-.5);
	float grain = texture(frost,p*.45).r;
	float flecks = texture(frost,p*1.9).r;
	float cloud = texture(frost,p*.052).r;
	float seam = smoothstep(.482,.498,max(cell.x,cell.y));
	float trim = smoothstep(.475,.482,max(cell.x,cell.y))-seam;
	float bolt = 1.-smoothstep(.012,.024,length(cell-.43));
	vec3 color = vec3(.1,.12,.145);
	float rough = .54;
	if (region==1) {
		float ridge = smoothstep(.34,.47,abs(fract((p.x+p.y)*3.6)-.5));
		color=mix(vec3(.089,.085,.10),vec3(.235,.11,.069),smoothstep(.32,.89,cloud+.07*grain));
		color+=ridge*.019;
	} else if (region==2) {
		color=mix(vec3(.135,.23,.2),vec3(.32,.365,.245),grain);
		float moss=smoothstep(.48,.7,cloud*.66+flecks*.22+grain*.27);
		color=mix(color,vec3(.05,.141,.068),moss);
		rough=.64;
	} else if (region==3) {
		color=vec3(.095,.10,.186)*(.57+cloud*.76);
		rough=.24+.44*grain;
	} else {
		color=mix(vec3(.102,.22,.265),vec3(.36,.56,.68),smoothstep(.33,.82,cloud*.77+grain*.22+flecks*.11));
		seam*=.48;
		rough=.26;
	}
	color *= (.74+.32*grain+.21*flecks-.41*seam+.16*trim-.41*bolt);
	ALBEDO = OUTPUT_IS_SRGB ? sqrt(color) : color;
	ROUGHNESS=rough;
}
