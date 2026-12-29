shader_type sky;
uniform sampler2D panorama : source_color, repeat_enable, filter_linear_mipmap;
uniform float yaw = 0.;
uniform vec3 tint = vec3(1.);
void sky(){
	vec3 d = normalize(EYEDIR);
	vec2 uv = vec2(0.5 + atan(d.x, -d.z)/TAU, 0.5 - asin(d.y)/PI);
	COLOR = textureLod(panorama, uv+vec2(yaw,0.), 0.0).rgb*tint;
}
