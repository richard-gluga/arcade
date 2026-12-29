shader_type spatial;
render_mode unshaded;
uniform sampler2D surface_map : repeat_enable, filter_linear_mipmap;
void fragment(){
	vec3 n = normalize((INV_VIEW_MATRIX * vec4(NORMAL,0.)).xyz);
	float light = dot(n, normalize(vec3(.94,.48,.18)));
	float edge = 1.-max(dot(VIEW,NORMAL),0.);
	vec3 tex = texture(surface_map,UV).rgb;
	vec3 c = mix(vec3(.016,.042,.093) + tex*.083, tex*vec3(1.02,1.,.98), smoothstep(-.12,.75,light));
	c += vec3(.09,.36,.54)*pow(edge,2.4)*smoothstep(-.6,.5,light);
	c += vec3(.3,.74,1.)*pow(edge,6.)*smoothstep(-.87,.1,light);
	ALBEDO = OUTPUT_IS_SRGB ? c : pow(c,vec3(2.2));
}
