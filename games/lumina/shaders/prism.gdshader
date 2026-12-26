shader_type canvas_item;
render_mode unshaded;

uniform float clock;
uniform float pulse;
uniform vec2 tilt;
uniform vec3 accent;
varying vec3 facet;
varying vec2 local;
varying flat vec4 ink;
varying float height;
varying float sheen;

void vertex() {
	// Each bit describes one joined edge in clockwise order. Extend the
	// adjoining profiles to a common plane, leaving a fine division at each cell.
	ink = INSTANCE_CUSTOM;
	int mask = int(floor(ink.w / 8.));
	ink.w -= float(mask) * 8. + 1.;
	bool join_x = (mask & (VERTEX.x < 0. ? 8 : 2)) != 0;
	bool join_y = (mask & (VERTEX.y < 0. ? 1 : 4)) != 0;
	local = VERTEX;
	facet = COLOR.rgb * 2. - 1.;
	height = UV.x;
	// Oblique projection of the extrusion, keeping the footprint on-grid.
	float active = step(1.5, ink.w);
	vec2 slope = vec2(.092, .177) + tilt * .062;
	VERTEX = VERTEX * vec2(.99, .92) + slope * (.53 - height) * (1. + active * .16);
	if (join_x) {
		VERTEX.x = sign(local.x) * .489;
		facet.x = 0.;
		local.x = sign(local.x) * .5;
	}
	if (join_y) {
		VERTEX.y = sign(local.y) * .489;
		facet.y = 0.;
		local.y = sign(local.y) * .5;
	}
	if (dot(facet,facet) < .02) {
		facet = vec3(0.,0.,1.);
	}
	float beat = sin(clock * .785398);
	vec3 light = normalize(vec3(-.55 + .38 * beat, -.82, .65));
	sheen = max(dot(light, facet), 0.);
}

void fragment() {
	vec3 n = normalize(facet);
	vec3 dye = ink.rgb;
	float active = step(1.5, ink.w);
	float flash = clamp(ink.w,0.,1.) * (1. - active);
	vec2 p = local;
	// Reflections from two long, moving strips of stage lighting.
	float line = (FRAGCOORD.x + FRAGCOORD.y * .35) * .010 - clock * .78;
	float beam = smoothstep(.71, 1., cos(line + n.x * 1.7));
	float streak = smoothstep(-.045,.035,sin((FRAGCOORD.y + FRAGCOORD.x*.40)*.073 - clock*.15));
	float reflection = smoothstep(.82,.97,cos(line * 2.2 + .22 * sin(p.x * 8.)));
	float bevel = 1. - smoothstep(.89,1.,n.z);
	float rim = smoothstep(.86,.955,height) * (1. - smoothstep(.982,1.,height));
	float band = 1. - smoothstep(.015,.092,abs(height - .29));
	float under = 1. - smoothstep(.68,.83,height);
	vec3 glass = dye * (.69 + .22 * p.y + .15 * beam + .08 * pulse);
	glass += vec3(.054,.054,.076) * streak + dye * .12 * streak;
	float edge = max(abs(p.x),abs(p.y));
	glass += dye * (.26 * smoothstep(.16,.37,edge));
	glass += vec3(.12,.19,.24) * reflection + .10 * accent * beam;
	vec3 side = dye * (.24 + .43 * sheen + .25 * height + .50 * band);
	side += accent * (.05 + .12 * beam);
	vec3 lit = mix(glass, side, max(bevel, under));
	lit += (vec3(.70) + .65 * dye) * (rim * (.21 + .69 * sheen) + .13 * band);
	lit += .58 * pow(sheen, 9.) * (.42 + beam);
	lit += dye * beam * .095;
	vec3 lock_color = mix(vec3(1.), vec3(1.,.78,.26), clamp(ink.w - 2.,0.,1.));
	lit += active * (.10 * dye + lock_color * (.74 * rim + .18 * band + .18 * bevel));
	lit *= 1. - .28 * smoothstep(.435,.497,edge);
	lit = mix(lit, vec3(1.), flash * .54);
	if (ink.w < -.5) {
		lit = mix(lit,vec3(.14,.21,.31),.64);
	}
	COLOR = vec4(lit,1.);
}
