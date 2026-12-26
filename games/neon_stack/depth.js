import {WORLD_FRAGMENT} from './worlds.js';
// GPU-rendered tunnel, polar landscape and solar system. The game remains an undistorted
// foreground layer; unsupported/lost WebGL falls back to the canvas atmosphere.
const VERTEX=`
attribute vec2 position;
void main(){gl_Position=vec4(position,0.0,1.0);}
`;
const FRAGMENT=`
precision highp float;
uniform vec2 resolution;
uniform vec2 center;
uniform vec2 pointer;
uniform float time;
uniform float travel;
uniform float intensity;
uniform float pulse;
uniform float theme;
uniform float burst;
const float TAU=6.2831853;
mat2 rotation(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 spectrum(float phase){return .53+.47*cos(TAU*(phase+vec3(0.0,.333,.667)));}
${WORLD_FRAGMENT}
vec2 section(vec3 p){
  vec2 bend=vec2(sin(p.z*.19),cos(p.z*.14))*(.16+intensity*.15);
  return rotation(p.z*.115+sin(p.z*.23-time*.09)*.23)*(p.xy-bend);
}
float surface(vec3 p){
  vec2 q=section(p);float angle=atan(q.y,q.x);
  float radius=2.85+(.12+intensity*.13)*sin(angle*6.0+p.z*.62)
    +(.055+intensity*.07)*cos(angle*12.0-p.z*.35);
  return radius-length(q);
}
void main(){
  vec2 uv=(gl_FragCoord.xy-resolution*.5)/resolution.y-center;
  if(theme>.5){
    vec2 sky=(gl_FragCoord.xy-resolution*.5)/resolution.y+pointer*.026;
    vec3 color=theme<1.5?auroraWorld(sky):solarWorld(sky);
    float vignette=1.0-smoothstep(.45,1.3,length(sky))*.24;
    gl_FragColor=vec4((1.0-exp(-color*1.55))*vignette,1.0);return;
  }
  vec3 origin=vec3(pointer*.24,travel);
  vec3 ray=normalize(vec3(uv*1.85-pointer*.045,1.45));
  // Intersect the base cylinder analytically, then refine the sculpted wall.
  // This keeps the depth effect inexpensive even on software WebGL renderers.
  float radialSpeed=max(.0001,dot(ray.xy,ray.xy));
  float b=dot(origin.xy,ray.xy);
  float distance=(-b+sqrt(max(0.0,b*b-radialSpeed*(dot(origin.xy,origin.xy)-8.1225))))/radialSpeed;
  vec3 point=origin+ray*distance;
  if(distance<54.0){
    for(int i=0;i<8;i++){
      point=origin+ray*distance;
      float wall=surface(point);
      float slope=max(.06,dot(normalize(point.xy),ray.xy));
      distance+=clamp(wall/slope,-1.5,1.5)*.72;
    }
    point=origin+ray*distance;
  }
  vec3 color=vec3(.008,.013,.028);
  if(distance<54.0){
    vec2 q=section(point);float angle=atan(q.y,q.x);
    float depth=point.z;
    vec3 prism=spectrum(depth*.033+angle/TAU*.8-time*.012+intensity*.21);
    float rings=pow(.5+.5*cos(depth*2.55),22.0);
    float strands=pow(.5+.5*cos(angle*12.0+depth*.42),28.0);
    float braid=pow(.5+.5*sin(angle*6.0-depth*.74+sin(depth*.2)*2.0),14.0);
    float facets=.5+.5*cos(angle*12.0+sin(depth*.6));
    vec3 normal=normalize(vec3(-q,.18*cos(depth*.62+angle*6.0)));
    vec3 light=normalize(vec3(-.55,.85,-.45));
    float diffuse=.26+.74*max(0.0,dot(normal,light));
    float specular=pow(max(0.0,dot(reflect(-light,normal),-ray)),20.0);
    color=prism*(.095+intensity*.12)*diffuse*(.7+facets*.4);
    color+=prism*(rings*.35+strands*.25+braid*.14)*(.42+intensity*.85);
    color+=spectrum(depth*.038+.22)*(specular*.24+facets*.022);
    // A slow rolling wave follows clears, never a whole-screen flash.
    float wave=exp(-pow(mod(depth-travel+time*.12,16.0)-5.0,2.0)*.22);
    color+=prism*wave*pulse*.16;
    float fog=exp(-distance*.036);
    color=mix(vec3(.008,.01,.025),color,fog);
  }
  float vignette=1.0-smoothstep(.35,1.45,length(uv))*.48;
  color*=vignette;
  gl_FragColor=vec4(1.0-exp(-color*1.28),1.0);
}
`;

export class DepthScene {
  constructor(canvas){
    this.canvas=canvas;this.gl=null;this.program=null;this.available=false;
    this.pointer={x:0,y:0};this.camera={x:0,y:0};this.travel=0;this.previousTime=0;
    this.theme='circuit';this.burst=0;this.slowFrames=0;this.quality=1;this.averageFrame=16.7;
    try{this.gl=canvas.getContext('webgl',{alpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power',preserveDrawingBuffer:false});}catch{}
    if(this.gl)this.initialize();
    canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();this.available=false;canvas.style.visibility='hidden';});
    canvas.addEventListener('webglcontextrestored',()=>{this.initialize();canvas.style.visibility='';});
    window.addEventListener('pointermove',event=>{this.pointer.x=(event.clientX/innerWidth-.5)*2;this.pointer.y=-(event.clientY/innerHeight-.5)*2;},{passive:true});
    document.documentElement.addEventListener('pointerleave',()=>{this.pointer.x=0;this.pointer.y=0;});
    this.resize();
  }
  initialize(){
    const gl=this.gl;
    const compile=(type,source)=>{const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){gl.deleteShader(shader);return null;}return shader;};
    const vertex=compile(gl.VERTEX_SHADER,VERTEX),fragment=compile(gl.FRAGMENT_SHADER,FRAGMENT);
    if(!vertex||!fragment){if(vertex)gl.deleteShader(vertex);if(fragment)gl.deleteShader(fragment);return;}
    const program=gl.createProgram();gl.attachShader(program,vertex);gl.attachShader(program,fragment);gl.linkProgram(program);gl.deleteShader(vertex);gl.deleteShader(fragment);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return;}
    this.program=program;gl.useProgram(program);
    const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const attribute=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(attribute);gl.vertexAttribPointer(attribute,2,gl.FLOAT,false,0,0);
    this.uniforms=Object.fromEntries(['resolution','center','pointer','time','travel','intensity','pulse','theme','burst'].map(name=>[name,gl.getUniformLocation(program,name)]));
    this.available=true;this.canvas.dataset.renderer='webgl';this.resize();
  }
  resetEffects(){this.burst=0;}
  clear(count){this.burst=Math.max(this.burst,count===4?1:count*.14);}
  setTheme(theme){if(this.theme!==theme){this.theme=theme;this.travel=0;this.previousTime=0;this.burst=0;}this.canvas.dataset.theme=theme;}
  resize(){
    if(!this.gl)return;
    const maxPixels=(innerWidth<700?130000:240000)*this.quality;
    const scale=Math.min(devicePixelRatio||1,1,Math.sqrt(maxPixels/(innerWidth*innerHeight)));
    this.canvas.width=Math.max(1,Math.round(innerWidth*scale));this.canvas.height=Math.max(1,Math.round(innerHeight*scale));
    this.gl.viewport(0,0,this.canvas.width,this.canvas.height);
    this.anchor=document.getElementById('board-frame').getBoundingClientRect();
  }
  trackFrame(dt,enabled){
    if(!enabled||!this.available)return;
    this.averageFrame+=(dt-this.averageFrame)*.07;
    this.slowFrames=this.averageFrame>29?this.slowFrames+1:Math.max(0,this.slowFrames-2);
    if(this.slowFrames>36&&this.quality>.4){this.quality=Math.max(.4,this.quality*.72);this.slowFrames=0;this.resize();}
  }
  draw(time,flow,{enabled,motion,playing,idle}){
    this.canvas.hidden=!enabled;
    const dt=Math.max(0,Math.min(.15,time-this.previousTime));this.previousTime=time;
    if(!this.available)return;const gl=this.gl;
    if(!enabled){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);return;}
    if(motion&&(playing||idle)){
      this.burst=Math.max(0,this.burst-dt*.24);
      this.travel+=dt*(.5+flow.intensity*1.1);
      const ease=1-Math.exp(-dt*2.5);this.camera.x+=(this.pointer.x-this.camera.x)*ease;this.camera.y+=(this.pointer.y-this.camera.y)*ease;
    }
    const u=this.uniforms,a=this.anchor;gl.useProgram(this.program);
    gl.uniform2f(u.resolution,this.canvas.width,this.canvas.height);
    gl.uniform2f(u.center,(a.left+a.width*.5-innerWidth*.5)/innerHeight,-(a.top+a.height*.53-innerHeight*.5)/innerHeight);
    gl.uniform2f(u.pointer,motion?this.camera.x:0,motion?this.camera.y:0);
    gl.uniform1f(u.burst,motion?this.burst:0);gl.uniform1f(u.theme,this.theme==='aurora'?1:this.theme==='solar'?2:0);gl.uniform1f(u.time,time);gl.uniform1f(u.travel,this.travel);gl.uniform1f(u.intensity,flow.intensity);gl.uniform1f(u.pulse,flow.pulse);
    gl.drawArrays(gl.TRIANGLES,0,3);
  }
}
