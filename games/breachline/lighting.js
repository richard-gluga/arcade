export const vertex = `#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec4 normal;
layout(location=2) in vec4 origin;
layout(location=3) in vec4 span;
layout(location=4) in vec4 paint;
uniform vec4 cam, axes;
uniform vec3 eye;
uniform bool depthPass;
out vec3 position, n, local;
out vec4 tint;
out vec3 shadow;
out float wear;
void main(){
 float a=origin.w;
 mat2 rotation=mat2(cos(a),sin(a),-sin(a),cos(a));
 vec3 v=point*span.xyz;
 n=normalize(normal.xyz/span.xyz);
 if(span.w==1.){v.yz=vec2(v.z,-v.y);n.yz=vec2(n.z,-n.y);}
 else if(span.w==2.){v.xz=vec2(v.z,-v.x);n.xz=vec2(n.z,-n.x);}
 else if(span.w>3.){
  float p=span.w-10.;
  mat2 elev=mat2(cos(p),sin(p),-sin(p),cos(p));
  v.xz=elev*v.xz;
  n.xz=elev*n.xz;
 }
 local=v+span.xyz*.79;
 wear=normal.w;
 n.xy=rotation*n.xy;
 position=origin.xyz+vec3(rotation*v.xy,v.z);
 vec2 delta=position.xy-eye.xy;
 vec2 plane=mat2(axes.x,axes.y,-axes.y,axes.x)*delta;
 shadow=vec3(((position.xy-eye.xy*cam.w)+position.z*vec2(.92,-.37))/eye.z,.5-position.z*.05);
 gl_Position=depthPass?vec4(shadow,1.):vec4(plane.x*cam.x,(position.z*axes.w-plane.y*axes.z)*cam.y,-(plane.y*axes.w+position.z*axes.z)*.009,1.);
 tint=paint;
}`

export const fragment = `#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 position,n,shadow,local;
in vec4 tint;
in float wear;
uniform sampler2D terrain, atlas;
uniform sampler2DShadow sun;
uniform vec4 cam, axes;
uniform vec3 eye;
uniform vec2 env;
uniform vec4 bursts[4];
uniform bool depthPass;
out vec4 frag;
vec3 tile(vec2 p,vec2 corner){
 vec2 uv=1.-abs(fract(.5*p)*2.-1.);
 return textureGrad(atlas,corner+.009+uv*.482,dFdx(p)*.482,dFdy(p)*.482).rgb;
}
vec3 facets(vec3 p,vec3 N,vec2 q){
 vec3 w=N*N;w*=w;w/=dot(w,vec3(1.));
 return tile(p.xy,q)*w.z+tile(p.yz,q)*w.x+tile(p.xz,q)*w.y;
}
float luma(vec3 c){return dot(c,vec3(.27,.58,.15));}
void main(){
 if(depthPass){frag=vec4(1.);return;}
 vec3 albedo=tint.rgb,N=normalize(n);
 vec3 V=vec3(axes.y*axes.w,axes.x*axes.w,axes.z);
 vec3 L=normalize(vec3(-.92,.37,1.));
 vec2 p=position.xy;
 float ao=.76+.24*smoothstep(-.1,.85,position.z);
 float shine=.13, gloss=29.,bump=.0,edge=0.;
 float mat=tint.a;
 if(mat== -1. || mat<=-8.){
   vec4 ground=texture(terrain,(p+32.)/176.);
   vec3 turf=tile(p*.138,vec2(0.));
   vec3 tar=tile((p+vec2(.31,-.6))*vec2(.104,.117),vec2(.5,0.));
   vec3 dirt=tile(p*.18+vec2(.23,.37),vec2(.5,0.));
   vec3 meadow=mix(turf,vec3(luma(turf)),.48+env.y*.22);
   vec3 soil=ground.rgb*mix(meadow*2.26+.14,dirt*2.+.1,.32+env.y*.25);
   vec3 road=ground.rgb*(.22+tar*1.61+dirt*.4);
   float asphalt=smoothstep(.26,.83,ground.a+(.34-luma(turf))*.59);
   albedo=mix(soil,road,asphalt);
   if(mat<=-8.)albedo*=1.+.437*(mat+8.);
   bump=mix(turf.g*.74,tar.r*.6,asphalt);
   shine=.055+.078*asphalt;ao=1.;
 }else if(mat== -2.){
   vec3 rock=facets(position*.144,N,vec2(0.,.5));
   float grit=tile((p+position.z*.66)*.49,vec2(.5,0.)).r;
   albedo*=rock*1.88+.04;
   albedo*=.74+.61*grit;
   ao=.57+.43*smoothstep(.02,2.1,position.z);
   float crest=smoothstep(.56,.94,N.z+luma(rock)*.36);
   albedo=mix(albedo,vec3(.82,.89,.94)*(.405+grit*.449+rock.r*.584),step(1.5,env.y)*crest*.865);
   shine=.052;bump=rock.r*1.55+grit*.4;
 }else if(mat== -3.){
   float sprig=tile(p*.86+position.z*.26,vec2(0.)).g;
   albedo*=(.536+wear*.47+sprig*1.24)*(.753+.351*smoothstep(0.,3.,position.z));
   N=normalize(N*.51+vec3(0.,0.,.77));
   shine=.014;
 }else if(mat== -4.){
   vec2 uv=p*vec2(.12,.35);
   float r=tile(uv-env.x*vec2(.025,.163),vec2(.5,.5)).r;
   float b=tile(uv.yx+.03*env.x,vec2(.5,0.)).r;
   N=normalize(vec3((r-.48)*2.,b-.45,1.));
   albedo=mix(vec3(.055,.21,.24),vec3(.29,.64,.68),smoothstep(.37,.97,b*r*2.5));
   shine=.7;gloss=68.;
 }else if(mat== -6.){
   float sky=reflect(-V,N).z;
   albedo=mix(vec3(.012,.04,.071),vec3(.22,.67,.8),smoothstep(-.24,.78,sky));
   albedo+=.26*smoothstep(.49,.55,sky);
   shine=1.;gloss=126.;
 }else{
   vec3 scuff=facets(local*.58,N,vec2(.5));
   float g=scuff.r;
   if(mat== -7.){
    float cement=tile((local.xy+local.z)*.25,vec2(.5,0.)).r;
    albedo*=.12+.87*cement+g*.98;shine=.045;bump=cement*.47;
   }else{
    float speck=tile((local.xy-local.z)*1.4,vec2(.5,0.)).g;
    float chip=smoothstep(.165,.31,abs(g-.47)+abs(speck-.45)*.37);
    float damage=chip*(.27+wear*.69);
    albedo=mix(albedo,vec3(.29,.277,.254),damage);
    albedo*=.35+g*1.14+.21*speck;
    edge=wear*(.09+.2*chip);
    shine=.31+damage*.5;gloss=53.;bump=g*.26;
    if(mat== -5.){shine=.22;gloss=8.;}
   }
 }
 // Perturb the surface in screen tangent directions, keeping texture detail
 // in the contact shadows without displacing the collision mesh.
 N=normalize(N-(vec3(axes.x,-axes.y,0.)*dFdx(bump)+vec3(-axes.y*axes.z,-axes.x*axes.z,axes.w)*dFdy(bump)));
 vec3 uv=shadow*.5+.5;
 float texel=1./float(textureSize(sun,0).x);
 uv.xy+=n.xy*texel*1.92;
 uv.z-=.00038+.059*eye.z*texel*(1.51-abs(n.z));
 float lit=texture(sun,uv);
 if(eye.z<60.){
  vec2 a=vec2(1.08,.43)*texel,b=vec2(-a.y,a.x);
  lit=(lit*2.+texture(sun,uv+vec3(a,0.))+texture(sun,uv-vec3(a,0.))+texture(sun,uv+vec3(b,0.))+texture(sun,uv-vec3(b,0.)))/6.;
 }
 float d=max(dot(N,L),0.);
 float f=pow(1.-max(0.,dot(N,V)),3.);
 float hemi=.66+.34*N.z;
 vec3 fill=vec3(.5,.608,.765)*hemi+vec3(.14,.115,.078)*max(0.,N.x-N.y*.46);
 vec3 key=vec3(.867,.745,.549);
 float rim=pow(max(dot(N,normalize(vec3(.7,-.92,.4))),0.),3.);
 if(cam.w==0.){
  key=vec3(1.,.94,.79);
  fill+=vec3(.112,.133,.167);
  rim+=pow(max(dot(N,normalize(vec3(.72,.72,.27))),0.),4.);
 }
 float spec=pow(max(0.,dot(N,normalize(V+L))),gloss);
 vec3 col=albedo*ao*(fill+lit*d*key);
 col+=shine*(key*lit*spec*1.75+vec3(.32,.64,.88)*(rim*.61+f*(.41+.8*rim)));
 col+=vec3(1.,.965,.88)*edge*(.18+.65*lit*d+f*.5);
 if(cam.w==0.)col*=1.-.86*smoothstep(2.4,6.15,length(p));
 for(int i=0;i<4;i++){
   vec3 delta=bursts[i].xyz-position;
   float factor=bursts[i].w/(1.+dot(delta,delta)*.49);
   col+=factor*vec3(1.,.383,.064)*(.32+albedo)*(.52+.48*max(0.,dot(N,normalize(delta))));
 }
 col=mix(col,albedo*1.31,max(0.,mat));
 float fog=smoothstep(cam.z*.69,cam.z+6.,length(p-eye.xy));
 col=mix(col,vec3(.089,.146,.18),fog*.9*cam.w);
 frag=vec4(col,clamp(mat,0.,1.));
}`

export const screenVertex = `#version 300 es
out vec2 uv;
void main(){
 uv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 gl_Position=vec4(uv*2.-1.,0.,1.);
}`
// Orthographic depths are already linear. Opposing samples cancel the
// camera slope on flat ground. Ignore geometry beyond the local radius.
export const resolve = `#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D scene,zbuf;
uniform vec2 stepSize;
uniform float pixels;

out vec4 frag;
float valley(vec2 q,float depth,float reach){
 float dz=(depth-texture(zbuf,q).r)*222.2222;
 return clamp(dz/reach,-1.,1.)*(1.-smoothstep(1.15,3.6,abs(dz)/reach));
}
void main(){
 vec4 center=texture(scene,uv);
 float z=texture(zbuf,uv).r;
 float cavity=0.;
 vec3 glow=vec3(0.);
 vec2 ray=vec2(.891,.454);
 for(int i=0;i<6;i++){
  float r=(float(i)+.8)/6.;
  float reach=max(1.6/pixels,r*r*.85);
  vec2 s=reach*pixels*stepSize*ray;
  cavity+=max(0.,valley(uv+s,z,reach)+valley(uv-s,z,reach)-.12);
  vec4 e=texture(scene,uv+ray*stepSize*min(10.,pixels*.15)*r);
  glow+=e.a*e.rgb;
  ray=mat2(.131,.991,-.991,.131)*ray;
 }
 vec3 c=center.rgb*(1.-clamp(cavity*.099,0.,.52)*(1.-center.a))+.079*glow;
 // A narrow reconstruction filter keeps subpixel railings legible.
 vec2 tap=stepSize*.55;
 vec3 a=texture(scene,uv+tap).rgb,b=texture(scene,uv-tap).rgb;
 tap.x=-tap.x;
 vec3 d=texture(scene,uv+tap).rgb,e=texture(scene,uv-tap).rgb;
 vec3 mean=(a+b+d+e)*.25;
 c=mix(c,mean,.22*smoothstep(.04,.37,length(center.rgb-mean)));
 float vig=dot(uv-.5,uv-.5);
 c=(c-.3)*1.082+.302;
 c*=1.-vig*.59;
 frag=vec4(c,1.);
}`
