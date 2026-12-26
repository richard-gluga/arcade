/* NEON STRIKE — atlas-batched WebGL renderer with a Canvas 2D fallback.
   All artwork is local. Texture uploads happen once, never during combat. */
(() => {
  'use strict';
  const W = 600, H = 880, TAU = Math.PI * 2;
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const surface = (w, h = w) => Object.assign(document.createElement('canvas'), { width:w, height:h });
  const colors = new Map();
  function rgba(hex, alpha = 1) {
    let rgb = colors.get(hex);
    if (!rgb) { const s = hex.slice(1), n = parseInt(s.length === 3 ? [...s].map(c=>c+c).join('') : s,16); rgb = [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]; colors.set(hex,rgb); }
    return [rgb[0],rgb[1],rgb[2],alpha];
  }
  const image = src => new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('Could not load '+src));img.src=src;});
  function tile(img, index, size, trim = true, bounds = null) {
    const cell=Math.ceil(img.width/2),[sx,sy,sw,sh]=bounds||[index%2*cell,Math.floor(index/2)*cell,cell,cell];
    const half=Math.max(sw,sh),temp=surface(half),c=temp.getContext('2d',{willReadFrequently:true});
    c.drawImage(img,sx,sy,sw,sh,(half-sw)/2,(half-sh)/2,sw,sh);
    let x0=0,y0=0,x1=half,y1=half;
    if(trim){
      const data=c.getImageData(0,0,half,half).data;x0=y0=half;x1=y1=0;
      for(let y=0;y<half;y+=2)for(let x=0;x<half;x+=2)if(data[(y*half+x)*4+3]>18){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}
      x0=Math.max(0,x0-8);y0=Math.max(0,y0-8);x1=Math.min(half,x1+8);y1=Math.min(half,y1+8);
    }
    const cw=Math.max(1,x1-x0),ch=Math.max(1,y1-y0),dest=surface(size),d=dest.getContext('2d');
    const s=(size-4)/Math.max(cw,ch);d.drawImage(temp,x0,y0,cw,ch,(size-cw*s)/2,(size-ch*s)/2,cw*s,ch*s);return dest;
  }
  function makeShape(size, paint) { const s=surface(size),c=s.getContext('2d');paint(c,size);return s; }
  function makeGlow(){return makeShape(96,(c,s)=>{const g=c.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);g.addColorStop(0,'#ffffff');g.addColorStop(.12,'#ffffffd0');g.addColorStop(.4,'#ffffff40');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,s,s);});}
  function makeRing(){return makeShape(128,(c,s)=>{c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(s/2,s/2,s*.45,0,TAU);c.stroke();c.strokeStyle='#ffffff40';c.lineWidth=6;c.stroke();});}
  function makeBeam(){const s=surface(32,128),c=s.getContext('2d');const g=c.createLinearGradient(0,0,32,0);g.addColorStop(0,'#ffffff00');g.addColorStop(.35,'#ffffff35');g.addColorStop(.46,'#ffffffff');g.addColorStop(.54,'#ffffffff');g.addColorStop(.65,'#ffffff35');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,32,128);c.globalCompositeOperation='destination-in';const a=c.createLinearGradient(0,0,0,128);a.addColorStop(0,'#ffffff00');a.addColorStop(.15,'#fff');a.addColorStop(.65,'#ffffffff');a.addColorStop(1,'#ffffff00');c.fillStyle=a;c.fillRect(0,0,32,128);return s;}
  function makeOrb(){return makeShape(48,(c,s)=>{const g=c.createRadialGradient(24,24,0,24,24,23);g.addColorStop(0,'#fff');g.addColorStop(.22,'#fff');g.addColorStop(.35,'#ffffffdd');g.addColorStop(.53,'#ffffff99');g.addColorStop(.62,'#151a2fff');g.addColorStop(.72,'#151a2fbb');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,s,s);});}
  function makeProjectile(color){return makeShape(48,c=>{const glow=c.createRadialGradient(24,24,4,24,24,24);glow.addColorStop(0,color+'cc');glow.addColorStop(.55,color+'45');glow.addColorStop(1,color+'00');c.fillStyle=glow;c.fillRect(0,0,48,48);c.fillStyle='#101423';c.beginPath();c.arc(24,24,13,0,TAU);c.fill();const core=c.createRadialGradient(22,22,1,24,24,11);core.addColorStop(0,'#ffffff');core.addColorStop(.32,'#fff9e9');core.addColorStop(.55,color);core.addColorStop(1,color+'b0');c.fillStyle=core;c.beginPath();c.arc(24,24,11,0,TAU);c.fill();});}
  function makeBolt(color){const s=surface(40,160),c=s.getContext('2d'),g=c.createLinearGradient(0,0,40,0);g.addColorStop(0,color+'00');g.addColorStop(.24,color+'20');g.addColorStop(.4,color+'aa');g.addColorStop(.47,'#efffff');g.addColorStop(.53,'#efffff');g.addColorStop(.6,color+'aa');g.addColorStop(.76,color+'20');g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(0,0,40,160);c.globalCompositeOperation='destination-in';const a=c.createLinearGradient(0,0,0,160);a.addColorStop(0,'#fff0');a.addColorStop(.12,'#ffff');a.addColorStop(.44,'#ffff');a.addColorStop(1,'#fff0');c.fillStyle=a;c.fillRect(0,0,40,160);return s;}
  function makePickup(label){return makeShape(96,(c,s)=>{c.translate(s/2,s/2);c.beginPath();for(let i=0;i<6;i++){const a=TAU*i/6+Math.PI/6;c.lineTo(Math.cos(a)*34,Math.sin(a)*34);}c.closePath();c.fillStyle='#101f35';c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.stroke();c.strokeStyle='#ffffff35';c.lineWidth=7;c.stroke();c.fillStyle='#fff';c.font='bold 37px monospace';c.textAlign='center';c.textBaseline='middle';c.fillText(label,0,2);});}
  function makeSpark(){return makeShape(32,(c,s)=>{c.fillStyle='#fff';c.beginPath();c.moveTo(16,0);c.lineTo(19,12);c.lineTo(32,16);c.lineTo(19,19);c.lineTo(16,32);c.lineTo(13,19);c.lineTo(0,16);c.lineTo(13,12);c.closePath();c.fill();});}
  function buildAtlas(entries){
    const atlas=surface(2048),c=atlas.getContext('2d'),frames={};let x=2,y=2,row=0;
    for(const [name,img] of Object.entries(entries).sort((a,b)=>b[1].height-a[1].height)){
      if(x+img.width+2>2048){x=2;y+=row+4;row=0;}
      if(y+img.height+2>2048)throw new Error('Sprite atlas capacity exceeded.');
      c.drawImage(img,x,y);frames[name]={x,y,w:img.width,h:img.height,u:x/2048,v:y/2048,uw:img.width/2048,vh:img.height/2048};
      x+=img.width+4;row=Math.max(row,img.height);
    }
    return{atlas,frames};
  }

  class GLBatch {
    constructor(canvas,atlas){
      const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance',premultipliedAlpha:false,preserveDrawingBuffer:false});
      if(!gl)throw new Error('WebGL unavailable');this.gl=gl;this.canvas=canvas;this.atlas=atlas;this.vertices=new Float32Array(6*9*4096);this.used=0;this.additive=false;this.drawCalls=0;
      this.init();
    }
    program(vs,fs){const gl=this.gl,p=gl.createProgram();for(const [type,source]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));gl.attachShader(p,s);gl.deleteShader(s);}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));return p;}
    init(){
      const gl=this.gl;
      this.prog=this.program(`attribute vec2 a_pos;attribute vec2 a_uv;attribute vec4 a_color;attribute float a_mode;varying vec2 v_uv;varying vec4 v_color;varying float v_mode;uniform vec2 u_camera;uniform float u_zoom;void main(){vec2 p=(a_pos+u_camera)*u_zoom/vec2(600.,880.);gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);v_uv=a_uv;v_color=a_color;v_mode=a_mode;}`,`precision mediump float;uniform sampler2D u_atlas;uniform float u_time;varying vec2 v_uv;varying vec4 v_color;varying float v_mode;void main(){vec4 t=texture2D(u_atlas,v_uv);if(v_mode>.5){float water=smoothstep(.015,.065,t.g-t.r)*smoothstep(.36,.12,t.r);vec2 offset=vec2(sin(v_uv.y*660.+u_time*.8),cos(v_uv.x*570.-u_time*.65))*.00032*water;t=texture2D(u_atlas,v_uv+offset);float ripple=pow(max(0.,sin(v_uv.y*1180.+u_time*1.8)*sin(v_uv.x*680.-u_time*.9)),7.);t.rgb+=vec3(.004,.012,.016)*ripple*water;}gl_FragColor=t*v_color;}`);
      this.post=this.program(`attribute vec2 a_pos;varying vec2 v_uv;void main(){gl_Position=vec4(a_pos,0.,1.);v_uv=(a_pos+1.)*.5;}`,`precision mediump float;uniform sampler2D u_scene;uniform vec2 u_pixel;uniform vec4 u_shock;uniform float u_bloom;varying vec2 v_uv;vec3 bright(vec2 p){vec3 c=texture2D(u_scene,p).rgb;return max(c-.62,0.);}void main(){vec2 uv=v_uv;vec2 delta=uv-u_shock.xy;float d=length(delta*vec2(.682,1.));float wave=exp(-pow((d-u_shock.z)*52.,2.))*u_shock.w;uv+=normalize(delta+vec2(.0001))*wave*.009;vec3 col=texture2D(u_scene,uv).rgb;if(u_bloom>.5){vec2 p=u_pixel*2.5;vec3 bloom=bright(uv+vec2(p.x,0.))+bright(uv-vec2(p.x,0.))+bright(uv+vec2(0.,p.y))+bright(uv-vec2(0.,p.y));col+=bloom*.13;}float vig=1.-.23*pow(length((v_uv-.5)*1.4),1.7);col*=vig;col=pow(clamp(col*1.04,0.,1.),vec3(.97));gl_FragColor=vec4(col,1.);}`);
      this.buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);gl.bufferData(gl.ARRAY_BUFFER,this.vertices.byteLength,gl.DYNAMIC_DRAW);
      this.texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this.texture);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,this.atlas);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      this.scene=gl.createTexture();this.fbo=gl.createFramebuffer();this.screen=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.screen);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
      this.locations={pos:gl.getAttribLocation(this.prog,'a_pos'),uv:gl.getAttribLocation(this.prog,'a_uv'),color:gl.getAttribLocation(this.prog,'a_color'),mode:gl.getAttribLocation(this.prog,'a_mode')};
      this.camUniform=gl.getUniformLocation(this.prog,'u_camera');this.zoomUniform=gl.getUniformLocation(this.prog,'u_zoom');this.timeUniform=gl.getUniformLocation(this.prog,'u_time');
      this.postPos=gl.getAttribLocation(this.post,'a_pos');this.postPixel=gl.getUniformLocation(this.post,'u_pixel');this.postShock=gl.getUniformLocation(this.post,'u_shock');this.postBloom=gl.getUniformLocation(this.post,'u_bloom');
      gl.disable(gl.DEPTH_TEST);this.resize(this.canvas.width,this.canvas.height);
    }
    resize(w,h){const gl=this.gl;this.canvas.width=w;this.canvas.height=h;gl.bindTexture(gl.TEXTURE_2D,this.scene);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const key of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.LINEAR);for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);gl.bindFramebuffer(gl.FRAMEBUFFER,this.fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,this.scene,0);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw new Error('Render target unavailable');}
    begin(time,cameraX,cameraY,zoom=1){this.camera={x:cameraX,y:cameraY,zoom};const gl=this.gl;this.used=0;this.drawCalls=0;this.additive=false;gl.bindFramebuffer(gl.FRAMEBUFFER,this.fbo);gl.viewport(0,0,this.canvas.width,this.canvas.height);gl.clearColor(.02,.045,.075,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(this.prog);gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);gl.bindTexture(gl.TEXTURE_2D,this.texture);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);for(const [key,size,offset]of[['pos',2,0],['uv',2,8],['color',4,16],['mode',1,32]]){const loc=this.locations[key];gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,36,offset);}gl.uniform2f(this.camUniform,cameraX,cameraY);gl.uniform1f(this.zoomUniform,zoom);gl.uniform1f(this.timeUniform,time);}
    blend(additive){if(additive===this.additive)return;this.flush();this.additive=additive;const gl=this.gl;gl.blendFunc(gl.SRC_ALPHA,additive?gl.ONE:gl.ONE_MINUS_SRC_ALPHA);}
    quad(f,x,y,w,h,rotation=0,color=[1,1,1,1],mode=0,flip=false){
      if(color[3]<=.001)return;if(this.used+54>=this.vertices.length)this.flush();
      const c=Math.cos(rotation),s=Math.sin(rotation),hw=w*.5,hh=h*.5;
      const xs=[-hw,hw,-hw,-hw,hw,hw],ys=[-hh,-hh,hh,hh,-hh,hh],us=[0,1,0,0,1,1],vs=[0,0,1,1,0,1];
      let n=this.used;for(let i=0;i<6;i++){const a=this.vertices;a[n++]=x+xs[i]*c-ys[i]*s;a[n++]=y+xs[i]*s+ys[i]*c;a[n++]=f.u+us[i]*f.uw;a[n++]=f.v+(flip?1-vs[i]:vs[i])*f.vh;a[n++]=color[0];a[n++]=color[1];a[n++]=color[2];a[n++]=color[3];a[n++]=mode;}this.used=n;
    }
    flush(){if(!this.used)return;const gl=this.gl;gl.bufferSubData(gl.ARRAY_BUFFER,0,this.vertices.subarray(0,this.used));gl.drawArrays(gl.TRIANGLES,0,this.used/9);this.drawCalls++;this.used=0;}
    end(g,bloom){this.flush();const gl=this.gl;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.disable(gl.BLEND);gl.useProgram(this.post);for(const l of Object.values(this.locations))gl.disableVertexAttribArray(l);gl.bindBuffer(gl.ARRAY_BUFFER,this.screen);gl.enableVertexAttribArray(this.postPos);gl.vertexAttribPointer(this.postPos,2,gl.FLOAT,false,8,0);gl.bindTexture(gl.TEXTURE_2D,this.scene);gl.uniform2f(this.postPixel,1/this.canvas.width,1/this.canvas.height);const b=g.bombFlash,c=this.camera;gl.uniform4f(this.postShock,(g.player.x+c.x)*c.zoom/W,1-(g.player.y+c.y)*c.zoom/H,(1-b)*1.1*c.zoom,b);gl.uniform1f(this.postBloom,bloom?1:0);gl.drawArrays(gl.TRIANGLES,0,6);this.drawCalls++;}
  }

  class CanvasBatch {
    constructor(canvas,atlas,software=false){this.canvas=canvas;this.atlas=atlas;this.ctx=canvas.getContext('2d',{alpha:false,desynchronized:true,willReadFrequently:software});this.drawCalls=0;this.tints=new Map();}
    resize(w,h){this.canvas.width=w;this.canvas.height=h;}
    begin(time,x,y,zoom=1){const c=this.ctx;c.setTransform(this.canvas.width/W,0,0,this.canvas.height/H,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.fillStyle='#081722';c.fillRect(0,0,W,H);c.scale(zoom,zoom);c.translate(x,y);this.drawCalls=0;}
    blend(add){this.ctx.globalCompositeOperation=add?'lighter':'source-over';}
    quad(f,x,y,w,h,rotation=0,color=[1,1,1,1],mode=0,flip=false){
      const c=this.ctx;if(color[3]<=.001)return;let source=this.atlas,sx=f.x,sy=f.y;
      if(color[0]<.999||color[1]<.999||color[2]<.999){
        const key=[f.x,f.y,f.w,f.h,...color.slice(0,3)].join(',');let tinted=this.tints.get(key);
        if(!tinted){tinted=surface(f.w,f.h);const tc=tinted.getContext('2d');tc.drawImage(this.atlas,f.x,f.y,f.w,f.h,0,0,f.w,f.h);tc.globalCompositeOperation='multiply';tc.fillStyle=`rgb(${Math.round(color[0]*255)},${Math.round(color[1]*255)},${Math.round(color[2]*255)})`;tc.fillRect(0,0,f.w,f.h);tc.globalCompositeOperation='destination-in';tc.drawImage(this.atlas,f.x,f.y,f.w,f.h,0,0,f.w,f.h);this.tints.set(key,tinted);}
        source=tinted;sx=sy=0;
      }
      c.save();c.translate(x,y);c.rotate(rotation);if(flip)c.scale(1,-1);c.globalAlpha=color[3];c.drawImage(source,sx,sy,f.w,f.h,-w/2,-h/2,w,h);c.restore();this.drawCalls++;
    }
    end(){}
    trail(points,width,color,alpha){if(points.length<2)return;const c=this.ctx;c.save();c.strokeStyle=color;c.globalAlpha=alpha;c.lineWidth=width;c.lineCap='round';c.beginPath();c.moveTo(points[0].x,points[0].y);for(let i=1;i<points.length;i++)c.lineTo(points[i].x,points[i].y);c.stroke();c.restore();this.drawCalls++;}
  }

  class StrikeRenderer {
    constructor(canvas,options={}){
      this.camera={x:0,y:0,zoom:1};this.canvas=canvas;this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;this.quality=1;this.options=options;this.ready=false;this.lost=false;this.stats={backend:'loading',drawCalls:0,renderMs:0,scale:1};
      this.readyPromise=this.load();
      this.resizePending=true;new ResizeObserver(()=>{this.resizePending=true;}).observe(canvas);
      canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();this.lost=true;window.dispatchEvent(new Event('strike-renderer-lost'));});
      canvas.addEventListener('webglcontextrestored',()=>{this.backend.init();this.lost=false;this.resizePending=true;});
    }
    async load(){
      const paths=['assets/battlefield.webp','assets/players-hd.webp','assets/enemies-hd.webp','assets/effects-hd.webp','assets/frostline.webp','assets/borealis.webp','assets/fighters-hd.webp'];
      if(location.protocol==='file:')await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='assets/offline-textures.js';s.onload=resolve;s.onerror=reject;document.head.append(s);});
      const [terrain,players,enemies,vfx,frozen,borealis,fighters]=await Promise.all(paths.map(path=>image(window.STRIKE_OFFLINE_TEXTURES?.[path]||path)));
      const ground=surface(600,900);ground.getContext('2d').drawImage(terrain,0,0,600,900);
      this.environment=new StrikeEnvironment(ground);
      const ice=surface(600,900);ice.getContext('2d').drawImage(frozen,0,0,600,900);
      const entries={terrain:ground,frostline:ice};
      for(const [i,name] of ['borealisHull','borealisPod','borealisReactor','borealisCore'].entries())entries[name]=tile(borealis,i,i===0?320:192);
      for(let i=0;i<4;i++)entries['player'+i]=tile(players,i,256);
      entries.cargo=entries.player3;
      for(let i=3;i<6;i++)entries['player'+i]=tile(fighters,i-3,256);
      entries.blade=tile(fighters,3,128);
      Object.assign(entries,StrikeFighterArt.textures());
      const enemyBounds=[[0,0,627,548],[627,0,627,548],[0,548,627,706],[627,548,627,706]];
      for(let i=0;i<4;i++)entries['enemy'+i]=tile(enemies,i,i===3?512:256,true,enemyBounds[i]);
      entries.fire=tile(vfx,0,256);entries.smoke=tile(vfx,1,256);entries.flame=tile(vfx,2,128);entries.cloud=tile(vfx,3,256);
      entries.glow=makeGlow();entries.ring=makeRing();entries.beam=makeBeam();entries.orb=makeOrb();entries.spark=makeSpark();entries.white=makeShape(4,(c)=>{c.fillStyle='#fff';c.fillRect(0,0,4,4);});
      for(const color of ['#ffc279','#ff8297','#ffd17b','#ff8bb5','#ff667f'])entries['bullet'+color]=makeProjectile(color);
      for(const color of StrikeFighters.ships.map(s=>s.color))entries['bolt'+color]=makeBolt(color);
      for(const [key,text]of[['power','P'],['heal','+'],['bomb','B']])entries[key]=makePickup(text);
      // A single glyph strip avoids uploading a separate texture for every score pop-up.
      const glyphs=surface(512,48),gc=glyphs.getContext('2d');gc.fillStyle='#fff';gc.font='600 28px monospace';gc.textAlign='center';gc.textBaseline='middle';this.charset='0123456789+× CHAIN';[...this.charset].forEach((ch,i)=>gc.fillText(ch,i*28+14,24));entries.glyphs=glyphs;
      Object.assign(entries,StrikeEnvironment.textures());
      Object.assign(entries,StrikeWeather.textures());
      for(const d of StrikeProgression.droneTypes)entries['drone-'+d.id]=StrikeDrones.texture(d.id);
      const {atlas,frames}=buildAtlas(entries);this.atlas=atlas;this.frames=frames;this.sources=entries;
      const probe=surface(1).getContext('webgl'),debug=probe?.getExtension('WEBGL_debug_renderer_info');
      const device=debug?probe.getParameter(debug.UNMASKED_RENDERER_WEBGL):'';
      const software=/swiftshader|llvmpipe|softpipe|software/i.test(device);probe?.getExtension('WEBGL_lose_context')?.loseContext();
      this.stats.device=device;this.software=software;
      try{if(this.options.forceCanvas||(software&&!this.options.forceWebgl))throw new Error('Using native Canvas acceleration');this.backend=new GLBatch(this.canvas,atlas);this.stats.backend='webgl';}
      catch(error){this.backend=new CanvasBatch(this.canvas,atlas,software);if(!this.backend.ctx)throw error;this.stats.backend='canvas2d';}
      this.ready=true;this.resize();return this;
    }
    resize(){if(!this.ready)return;const rect=this.canvas.getBoundingClientRect();if(rect.width<1)return;const ratio=Math.min(devicePixelRatio||1,1.6);const scale=clamp(Math.min(rect.width/W*ratio,this.software?1:1.75)*this.quality,.65,1.75);const width=Math.round(W*scale),height=Math.round(H*scale);if(this.canvas.width!==width||this.canvas.height!==height)this.backend.resize(width,height);this.stats.scale=scale;this.resizePending=false;}
    sprite(name,x,y,w,h=w,rotation=0,color='#ffffff',alpha=1,mode=0,flip=false){const f=this.frames[name];if(f)this.backend.quad(f,x,y,w,h,rotation,rgba(color,alpha),mode,flip);}
    line(x1,y1,x2,y2,width,color,alpha=1){const dx=x2-x1,dy=y2-y1;this.sprite('beam',(x1+x2)/2,(y1+y2)/2,width,Math.hypot(dx,dy)+5,-Math.atan2(dx,dy),color,alpha);}
    label(text,x,y,size,color,alpha){const f=this.frames.glyphs;let offset=x-text.length*size*.3;for(const ch of text){const index=this.charset.indexOf(ch);if(index>=0)this.backend.quad({...f,u:f.u+index*28/2048,uw:28/2048,x:f.x+index*28,w:28},offset,y,size*.64,size*1.1,0,rgba(color,alpha));offset+=size*.6;}}
    portrait(canvas,type,time=0,selected=false){if(!this.ready)return;const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);c.save();c.translate(w/2,h*.46);const pulse=1+Math.sin(time*2)*.015;c.scale(pulse,pulse);c.rotate(-.14+Math.sin(time*.7)*.025);const color=StrikeFighters.ships[type].color;c.globalAlpha=selected?.4:.18;c.drawImage(this.sources.glow,-w*.47,-h*.42,w*.94,h*.94);c.globalAlpha=1;c.strokeStyle=color+'40';c.lineWidth=1;c.beginPath();c.arc(0,0,w*.35,time*.15,time*.15+Math.PI*1.4);c.stroke();c.globalCompositeOperation='lighter';for(const ex of[-1,1]){c.globalAlpha=.75;c.drawImage(this.sources.flame,ex*w*.085-w*.04,h*.13,w*.08,h*.28);}c.globalCompositeOperation='source-over';c.globalAlpha=1;c.drawImage(this.sources['player'+type],-w*.39,-h*.42,w*.78,w*.78);c.restore();}
    engine(x,y,width,length,color,time,down=true){const a=down?0:Math.PI;this.sprite('glow',x,y,width*3,width*3,0,color,.52);this.sprite('flame',x,y+(down?1:-1)*length*.34,width,length,a,color,.85);this.sprite('beam',x,y+(down?1:-1)*length*.2,width*.45,length*.78,a,'#e2ffff',.8+.2*Math.sin(time*65));}
    screenToWorld(x,y){const c=this.camera;return{x:x/c.zoom-c.x,y:y/c.zoom-c.y};}
    worldToScreen(x,y){const c=this.camera;return{x:(x+c.x)*c.zoom,y:(y+c.y)*c.zoom};}
    draw(g){
      if(!this.ready||this.lost)return;const started=performance.now();if(this.resizePending)this.resize();const b=this.backend,t=g.time;
      const focus=g.focus?.visual||0,zoom=1+focus*.5;
      const shake=this.reduced?0:g.shake*.43*(1-focus*.7);
      // Clamp the camera to the battlefield while keeping the fighter in view.
      const camX=-clamp(g.player.x-W/(2*zoom),0,W-W/zoom)+Math.sin(t*109)*shake;
      const camY=-clamp(g.player.y-H*.68/zoom,0,H-H/zoom)+Math.cos(t*127)*shake;
      this.camera={x:camX,y:camY,zoom};
      b.begin(this.reduced?0:t,camX,camY,zoom);b.blend(false);
      const parallax=(g.player.x-W/2)*-.022;
      if(g.foundry)StrikeFoundry.ground(this,g,parallax);else this.environment.drawGround(this,g,parallax);
      const craft=g.enemies.filter(e=>!e.mounted&&!e.relay&&!e.foundryBoss);
      const enemySize={scout:66,striker:88,gunship:125,cargo:78,boss:286};
      const enemySprite={scout:'enemy0',striker:'enemy1',gunship:'enemy2',cargo:'cargo',boss:'enemy3'};
      // Ground shadows are separate from the sprites, creating a floating silhouette.
      for(const e of craft){const size=enemySize[e.type];this.sprite(enemySprite[e.type],e.x+16,e.y+27,size*1.04,size*1.04,e.bank||0,'#071423',.37);}
      if(g.player.hp>0)this.sprite('player'+g.shipIndex,g.player.x+15,g.player.y+25,100,100,g.player.bank,'#001522',.45);
      for(const fx of g.fx||[])if(fx.kind==='smoke'&&fx.age>=0){const a=fx.age/fx.duration;this.sprite('smoke',fx.x,fx.y,fx.size*(.6+a),fx.size*(.6+a),fx.rotation+a*.25,'#9caabf',Math.sin(Math.PI*a)*.4);}
      b.blend(true);
      for(const e of craft){const size=enemySize[e.type];if(e.type==='cargo')continue;for(const side of[-1,1])this.engine(e.x+side*size*.19,e.y-size*.29,size*.10,size*.38,e.type==='boss'?'#c16aff':'#ff527f',t,false);}
      const p=g.player,shipColor=g.ship.color,engineX=g.shipIndex===2?23:g.shipIndex===1?13:17;
      if(p.hp>0){
        const boost=1+Math.abs(p.bank)*2;
        for(const side of[-1,1])this.engine(p.x+side*engineX,p.y+25,13,58*boost,shipColor,t);
        for(const trail of g.contrails||[]){const fade=1-trail.age/trail.duration;this.sprite('glow',trail.x,trail.y,trail.size,trail.size*2,0,shipColor,fade*.13);}
      }
      b.blend(false);
      for(const e of craft){
        const size=enemySize[e.type],bank=e.bank||0,bob=e.type==='cargo'?Math.sin(t*3)*3:0;
        this.sprite(enemySprite[e.type],e.x,e.y+bob,size,size,bank);
        if(e.hit>0){b.blend(true);this.sprite(enemySprite[e.type],e.x,e.y+bob,size,size,bank,'#ffffff',.5);b.blend(false);}
      }
      if(g.foundry){StrikeFoundry.drawBoss(this,g);StrikeFoundry.drawRelays(this,g);}
      if(p.hp>0){const blink=p.invuln>0?.6+.4*Math.sin(t*24):1;this.sprite('player'+g.shipIndex,p.x,p.y,98*(1-Math.abs(p.bank)*.4),98,p.bank,'#ffffff',blink);}
      for(const debris of g.debris||[]){const life=1-debris.age/debris.duration,f=this.frames[debris.sprite],u=debris.part%2,v=Math.floor(debris.part/2);const fragment={...f,u:f.u+u*f.uw*.5,v:f.v+v*f.vh*.5,uw:f.uw*.5,vh:f.vh*.5,x:f.x+u*f.w*.5,y:f.y+v*f.h*.5,w:f.w*.5,h:f.h*.5};this.backend.quad(fragment,debris.x,debris.y,debris.size,debris.size,debris.rotation,rgba('#b3aaa4',life*.8));}
      // Floating supply cores rotate inside orbiting rings, with a beam of light underneath.
      for(const item of g.pickups){const color=item.type==='power'?'#ba91ff':item.type==='heal'?'#65ffd6':'#ffbb69';b.blend(true);this.sprite('glow',item.x,item.y,75,75,0,color,.3);this.sprite('beam',item.x,item.y+30,15,100,0,color,.25);this.sprite('ring',item.x,item.y,42+Math.sin(t*4)*3,42+Math.sin(t*4)*3,item.age,color,.75);b.blend(false);this.sprite(item.type,item.x,item.y+Math.sin(item.age*4)*3,42,42,Math.sin(item.age*2)*.08,color,1);}
      b.blend(true);
      for(const e of craft){
        if(e.type==='boss'){
          const reactor=e.phase?'#ff487b':'#b887ff';this.sprite('glow',e.x,e.y,88,88,0,reactor,.5+Math.sin(t*7)*.13);this.sprite('ring',e.x,e.y,35,35,t,reactor,.8);this.sprite('ring',e.x,e.y,46,46,-t*.6,reactor,.4);
          if(e.fire<.22){const charge=1-e.fire/.22;for(const s of[-1,1]){this.sprite('glow',e.x+s*71,e.y+40,45*charge,45*charge,0,'#ffb570',.8);this.sprite('spark',e.x+s*71,e.y+40,30*charge,30*charge,t,'#fff7d0',charge);}}
        }
      }
      for(const shot of g.shots){
        const a=Math.atan2(shot.vy,shot.vx)+Math.PI/2;
        if(shot.kind==='missile'){
          const pts=shot.trail;if(b.trail)b.trail(pts,2.5,'#ffb76c',.55);else for(let i=1;i<pts.length;i+=2)this.line(pts[Math.max(0,i-2)].x,pts[Math.max(0,i-2)].y,pts[i].x,pts[i].y,(1-i/pts.length)*9,'#ffb76c',(1-i/pts.length)*.55);
          this.sprite('glow',shot.x,shot.y,23,23,0,'#ffb55f',.8);this.sprite('beam',shot.x,shot.y,7,20,a,'#fff8df',1);
        }else if(shot.kind==='blade'){
          StrikeFighterArt.blade(this,shot);
        }else if(shot.kind==='lightning'){
          StrikeFighterArt.bolt(this,shot,this.reduced?0:t);
        }else{
          const laser=shot.kind==='laser',length=laser?96:34;
          this.sprite('bolt'+shot.color,shot.x,shot.y+length*.25,laser?shot.r*5:22,length,a,'#ffffff',1);
        }
      }
      for(const beam of g.beams||[])StrikeFighterArt.beam(this,beam,this.reduced?0:t);
      if(p.hp>0){
        if(g.shipIndex>=3)StrikeFighterArt.mounts(this,g.shipIndex,p.x,p.y,98,p.bank,this.reduced?0:t,clamp(g.muzzle||0,0,1));
        const flash=clamp(g.muzzle||0,0,1);if(flash>0&&g.shipIndex<3)for(const side of[-1,1]){this.sprite('spark',p.x+side*13,p.y-28,21*flash,36*flash,0,shipColor,flash);this.sprite('glow',p.x+side*13,p.y-28,45*flash,45*flash,0,shipColor,.35*flash);}
        this.sprite('glow',p.x,p.y+4,15,15,0,shipColor,.65);this.sprite('orb',p.x,p.y+4,5,5,0,'#ffffff',1);
        if(p.invuln>0){this.sprite('ring',p.x,p.y,90,90,t*.8,shipColor,.22);this.sprite('ring',p.x,p.y,94,94,-t,shipColor,.1);}
        if(g.focus?.active)this.sprite('ring',p.x,p.y,17,17,0,'#ffffff',.9);
      }
      // Installed systems remain readable beneath hostile rounds in both rendering paths.
      if(p.hp>0&&p.maxShield>0){
        const brightness=p.shield>0?.24+p.shield/p.maxShield*.12:.06;
        this.sprite('ring',p.x,p.y,112,112,-t*.35,'#89e5ff',brightness+(p.shieldFlash||0)*.65);
        if(p.shield>0)this.sprite('glow',p.x,p.y,117,117,0,'#63baff',.06);
      }
      if(p.hp>0&&g.mods?.includes('chrono'))this.sprite('ring',p.x,p.y,270,270,t*.12,'#b69bff',.09);
      for(const drone of g.drones||[]){
        this.sprite('glow',drone.x,drone.y,38,38,0,shipColor,.42);
        this.sprite('player'+g.shipIndex,drone.x,drone.y,29,29,Math.sin(t*2)*.1,'#c6e6f5',1);
        this.sprite('beam',drone.x,drone.y+18,5,19,0,shipColor,.8);
      }
      StrikeDrones.draw(this,g);
      for(const arc of g.arcs||[]){
        if(g.shipIndex===4&&arc.color===shipColor){StrikeFighterArt.arc(this,arc,this.reduced?0:t);continue;}
        const color=arc.color||'#b69bff',fade=clamp(arc.life/(arc.maxLife||.18),0,1),dx=arc.tx-arc.x,dy=arc.ty-arc.y,len=Math.hypot(dx,dy)||1;
        let previous={x:arc.x,y:arc.y};
        for(let i=1;i<=5;i++){const u=i/5,jitter=i===5?0:Math.sin(i*12.3+(this.reduced?0:t*12))*10,next={x:arc.x+dx*u-dy/len*jitter,y:arc.y+dy*u+dx/len*jitter};this.line(previous.x,previous.y,next.x,next.y,(arc.width||4)*2,color,fade*.2);this.line(previous.x,previous.y,next.x,next.y,arc.width||4,color,fade*.8);this.line(previous.x,previous.y,next.x,next.y,1.2,'#eafaff',fade);previous=next;}
        this.sprite('glow',arc.tx,arc.ty,26,26,0,color,fade*.5);
      }
      for(const enemy of g.enemies)if(enemy.burn>0){this.sprite('glow',enemy.x,enemy.y,enemy.r*2.5,enemy.r*2.5,0,'#ff7248',.22);this.sprite('spark',enemy.x,enemy.y,enemy.r,enemy.r,t,'#ffce77',.35);}
      // Multi-stage explosions: white flash, textured fire bloom, embers, then lingering smoke.
      for(const fx of g.fx||[]){
        if(fx.kind==='smoke'||fx.age<0)continue;const a=fx.age/fx.duration;
        if(fx.kind==='explosion'){
          const growth=1-Math.exp(-a*12),size=fx.size*(.35+growth*.8),fade=Math.pow(1-a,1.4);
          this.sprite('glow',fx.x,fx.y,size*2.3,size*2.3,0,'#ff8b40',fade*.44);
          this.sprite('fire',fx.x,fx.y,size,size,fx.rotation+a*.25,'#ffffff',fade);
          this.sprite('fire',fx.x-4,fx.y+3,size*.65,size*.65,-fx.rotation-a*.4,'#ffc16c',fade*.5);
          if(a<.22){this.sprite('glow',fx.x,fx.y,size*1.2,size*1.2,0,'#ffffff',(1-a/.22)*.8);this.sprite('spark',fx.x,fx.y,size*.8,size*.8,.5,'#fff2d0',1-a/.22);}
        }else if(fx.kind==='impact'){const fade=1-a;this.sprite('spark',fx.x,fx.y,fx.size*(1+a),fx.size*(1+a),fx.rotation,fx.color,fade);this.sprite('glow',fx.x,fx.y,fx.size*3,fx.size*3,0,fx.color,fade*.38);}
      }
      for(const a of g.particles){const fade=a.life/a.maxLife;this.line(a.x,a.y,a.x-a.vx*.035,a.y-a.vy*.035,a.size*2.2,a.color,fade);if(a.size>3)this.sprite('glow',a.x,a.y,a.size*5,a.size*5,0,a.color,fade*.35);}
      for(const ring of g.rings)this.sprite('ring',ring.x,ring.y,ring.r*2,ring.r*2,0,ring.color,ring.life/ring.maxLife*.55);
      b.blend(false);
      if(g.foundry)StrikeFoundry.atmosphere(this,g);else this.environment.drawAtmosphere(this,g,parallax);
      StrikeWeather.draw(this,g);
      if(g.foundry)StrikeFoundry.drawHazards(this,g);
      // Hostile rounds are deliberately the top layer and retain a dark separation rim.
      for(const bullet of g.bullets)this.sprite('bullet'+bullet.color,bullet.x,bullet.y,bullet.r*4.3,bullet.r*4.3);
      b.blend(true);
      for(const f of g.floats)this.label(f.text,f.x,f.y,f.size,f.color,Math.min(1,f.life*2));
      if(g.bombFlash>0)this.sprite('glow',p.x,p.y,1400*(1-g.bombFlash)+150,1400*(1-g.bombFlash)+150,0,'#bffff5',g.bombFlash*(this.reduced?.12:.32));
      if(g.flash>0&&!this.reduced)this.sprite('white',W/2,H/2,W,H,0,'#ff8c7e',g.flash*.2);
      b.end(g,this.quality>.7&&!this.reduced);this.stats.drawCalls=b.drawCalls;this.stats.renderMs=performance.now()-started;
    }
    adapt(frameMs){if(frameMs>18.5&&frameMs<100)this.slowFrames=(this.slowFrames||0)+1;else this.slowFrames=Math.max(0,(this.slowFrames||0)-.25);if(this.slowFrames>55&&this.quality>.65){this.quality=Math.max(.65,this.quality-.15);this.resizePending=true;this.slowFrames=0;}}
  }
  window.StrikeRenderer=StrikeRenderer;
})();
