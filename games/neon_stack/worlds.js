// Authored procedural environments. No textures, network assets or gameplay state.
// The GPU paints distant light/materials; the canvas supplies crisp foreground
// geometry and a complete scene when WebGL is unavailable.
export const WORLD_FRAGMENT=`
float hash21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+1.0),f.x),f.y);}
float clouds(vec2 p){return noise2(p)*.57+noise2(p*2.03+7.1)*.28+noise2(p*4.07-3.2)*.15;}
vec3 starfield(vec2 p){
  vec3 light=vec3(0);
  for(int i=0;i<3;i++){
    float f=float(i),scale=64.0+f*51.0;vec2 q=p*scale+vec2(f*73.0,time*.012*(f+1.0));
    vec2 id=floor(q),cell=fract(q)-.5;float seed=hash21(id+f),d=length(cell);
    float star=pow(max(0.0,1.0-d*7.0),4.0)*step(.86,seed);
    float twinkle=.72+.28*sin(time*(.35+seed)+seed*81.0);
    light+=mix(vec3(.38,.6,1),vec3(1,.78,.46),seed)*star*twinkle*(.2+seed*.45);
  }
  return light;
}
vec3 polarLights(vec2 p){
  vec3 light=vec3(0);
  for(int i=0;i<5;i++){
    float f=float(i),x=p.x*(1.0+f*.18)+pointer.x*.012*f;
    float fold=sin(x*3.1+f*1.9+time*.15)*.11+sin(x*7.7-f+time*.075)*.025;
    float base=.045+f*.071+fold,altitude=p.y-base;
    float veil=smoothstep(-.016,.023,altitude)*exp(-max(0.0,altitude)*(7.0+f));
    float filaments=.55+.45*pow(.5+.5*sin(x*115.0+clouds(vec2(x*5.0,time*.08+f))*15.0),3.0);
    float flow=.7+.3*sin(x*4.0-time*.23+f*2.0);
    vec3 tint=mix(vec3(.04,1.0,.63),vec3(.52,.18,.95),smoothstep(.02,.22,altitude));
    tint=mix(tint,vec3(.08,.62,1.0),f*.095);
    light+=tint*veil*filaments*flow*(.23+intensity*.16+burst*.18);
    light+=vec3(.22,1.0,.78)*exp(-abs(altitude)*190.0)*(.11+burst*.09);
  }
  return light;
}
float ridge(float x,float layer){
  float peaks=1.0-abs(fract(x*1.7+layer*.37)*2.0-1.0);
  float spurs=1.0-abs(fract(x*5.3-layer*.19)*2.0-1.0);
  return -.235+layer*.036+peaks*.105+spurs*.034+noise2(vec2(x*31.0,layer))*.012;
}
vec3 auroraWorld(vec2 p){
  float aa=1.3/resolution.y;
  vec3 color=mix(vec3(.008,.014,.049),vec3(.025,.095,.14),clamp(.5-p.y,0.0,1.0));
  color+=vec3(.07,.1,.24)*clouds(p*3.7+vec2(time*.008,0))*.32;
  color+=starfield(p)+polarLights(p);
  // Small shaded moon, with terrain mottling and a soft atmospheric halo.
  vec2 moon=p-vec2(resolution.x/resolution.y*.34,.32);float md=length(moon),mr=.047;
  color+=vec3(.18,.44,.61)*exp(-md*21.0)*.22;
  if(md<mr+aa){vec2 q=moon/mr;float z=sqrt(max(0.0,1.0-dot(q,q))),shade=max(.06,dot(vec3(q,z),normalize(vec3(-.6,.4,1))));vec3 moonColor=mix(vec3(.13,.23,.36),vec3(.71,.91,1),shade)*(.74+clouds(q*9.0)*.26);color=mix(color,moonColor,1.0-smoothstep(mr-aa,mr+aa,md));}
  // Layered ridges have different normals, snowlines and aerial perspective.
  for(int i=0;i<3;i++){
    float f=float(i),x=p.x+pointer.x*.013*(f+1.0),h=ridge(x,f)-f*.054;
    if(p.y<h+aa){float slope=(ridge(x+.006,f)-ridge(x-.006,f))/.012;
      float snow=1.0-smoothstep(.015,.047+noise2(vec2(x*70.0,f))*.024,h-p.y);
      vec3 rock=mix(vec3(.019,.054,.1),vec3(.045,.14,.2),clamp(.5-slope*.45,0.0,1.0));
      vec3 terrain=mix(rock,mix(vec3(.12,.31,.4),vec3(.28,.48,.56),clamp(.6-slope,0.0,1.0)),snow)*(.8-f*.15);
      terrain*=.86+noise2(vec2(x*140.0,p.y*90.0))*.14;
      terrain+=vec3(.015,.055,.07)*exp(-abs(p.y-h)*30.0);
      color=mix(color,terrain,1.0-smoothstep(h-aa,h+aa,p.y));
    }
  }
  // A perspective ice lake reflects the curtains; moving ripples stretch them.
  if(p.y<-.31){float v=-p.y-.31,depth=.18/(v+.027);vec2 ice=vec2(p.x*depth,depth-time*.025);
    vec2 reflected=vec2(p.x+sin(v*180.0+time*.65)*(.002+v*.023),-.31+v*3.2);
    vec3 reflection=polarLights(reflected)*(.38+intensity*.13);
    float ripple=.78+.22*sin(v*240.0+noise2(ice*3.0)*7.0+time*.5);
    vec2 seam=abs(fract(ice*vec2(2.3,.85)+vec2(sin(ice.y*2.0)*.3,sin(ice.x*3.0)*.2))-.5);
    float cracks=pow(max(seam.x,seam.y)*2.0,80.0)*smoothstep(.01,.17,v);
    color=vec3(.012,.035,.065)+reflection*ripple+vec3(.08,.29,.37)*cracks*.2;
    color+=vec3(.05,.2,.28)*exp(-v*27.0)*.4;
  }
  return color;
}
vec3 solarWorld(vec2 p){
  float aa=1.3/resolution.y,aspect=resolution.x/resolution.y;vec2 sun=vec2(aspect*.34,.18),q=p-sun;
  float d=length(q),angle=atan(q.y,q.x),r=.127;
  vec2 nebula=rotation(-.36)*p;
  float cloud=clouds(nebula*3.1+vec2(time*.013,-time*.006));
  float silk=pow(max(0.0,1.0-abs(nebula.y+sin(nebula.x*2.0+cloud*2.0)*.13)*2.4),3.0);
  vec3 color=vec3(.028,.009,.048)+mix(vec3(.15,.023,.13),vec3(.3,.07,.065),cloud)*silk*cloud*.7;
  color+=starfield(p)*vec3(1.2,.92,.73);
  color+=vec3(.7,.24,.065)*exp(-d*5.7)*(.23+intensity*.08);
  // The star is a lit, rotating sphere with granules and flowing plasma cells.
  if(d<r+aa){vec2 xy=q/max(r,d);float z=sqrt(max(0.0,1.0-dot(xy,xy)));vec2 uv=vec2(atan(xy.x,z),asin(xy.y));
    float plasma=clouds(uv*5.2+vec2(time*.07,time*.018));float cells=noise2(uv*48.0+plasma*5.0);
    float veins=pow(1.0-abs(plasma-.51)*2.0,13.0);
    vec3 surface=mix(vec3(.84,.14,.023),vec3(1.7,.88,.24),plasma)*(.43+.57*z)+vec3(.6,.38,.13)*veins+cells*.09;
    color=mix(color,surface,1.0-smoothstep(r-aa,r+aa,d));
  }
  float corona=exp(-abs(d-r*1.04)*55.0)*step(r,d);
  float lobes=sin(angle*9.0+time*.18+sin(angle*3.0-time*.1))*sin(angle*5.0-time*.11);
  float arc=r*(1.12+.18*lobes),loops=exp(-abs(d-arc)*270.0)*step(r,d);
  color+=vec3(1,.38,.065)*(corona*(.26+burst*.24)+loops*.24);
  // Engraved orbital lanes cross at different inclinations; the sun occludes
  // their far halves. The canvas places shaded objects along these same lanes.
  for(int i=0;i<4;i++){
    float f=float(i);vec2 lane=rotation(.25+f*.21)*q;float orbit=length(lane*vec2(1,2.6-f*.18));
    float radius=.22+f*.077;
    float bands=exp(-abs(orbit-radius)*330.0)+exp(-abs(orbit-radius-.008)*440.0)*.25;
    float ticks=pow(.5+.5*sin(atan(lane.y*2.3,lane.x)*92.0+f),22.0);
    float marked=exp(-abs(orbit-radius-.017)*500.0)*ticks;
    if(d>r||lane.y<0.0)color+=mix(vec3(.84,.46,.12),vec3(.64,.2,.43),f/4.0)*(bands*.16+marked*.08)*(1.0+pulse*.3+burst*.5);
  }
  // A second world gives scale: shaded cloud bands, violet night side, gold rim.
  vec2 planet=p-vec2(-aspect*.36,-.34);float radius=.17,pd=length(planet);
  color+=vec3(.23,.045,.22)*exp(-abs(pd-radius)*55.0)*.21;
  if(pd<radius+aa){vec2 xy=planet/max(radius,pd);float z=sqrt(max(0.0,1.0-dot(xy,xy)));vec3 n=vec3(xy,z);float light=max(0.0,dot(n,normalize(vec3(.9,.55,.65))));
    float bands=clouds(vec2(xy.x*3.0+time*.009,xy.y*14.0+sin(xy.x*4.0)*.5));
    vec3 surface=mix(vec3(.055,.022,.11),vec3(.45,.13,.2),bands)*(.18+light*.82);
    surface+=vec3(1,.44,.19)*pow(1.0-z,3.0)*pow(light,.7)*.6;
    color=mix(color,surface,1.0-smoothstep(radius-aa,radius+aa,pd));
  }
  return color;
}
`;

const TAU=Math.PI*2;
const random=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const path=(c,points)=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();};
function glow(c,x,y,r,color,alpha){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`hsla(${color},95%,72%,${alpha})`);g.addColorStop(.24,`hsla(${color},95%,52%,${alpha*.32})`);g.addColorStop(1,`hsla(${color},95%,30%,0)`);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
function crystal(c,x,y,size,angle,hue,alpha=1){
  c.save();c.translate(x,y);c.rotate(angle);
  path(c,[[0,-size],[-size*.31,-size*.32],[-size*.2,size*.38],[0,size*.61],[size*.29,size*.18],[size*.22,-size*.37]]);
  const g=c.createLinearGradient(-size*.4,-size,size*.3,size*.6);g.addColorStop(0,`hsla(${hue},85%,83%,${alpha*.7})`);g.addColorStop(.45,`hsla(${hue},75%,42%,${alpha*.45})`);g.addColorStop(1,`hsla(${hue+30},80%,15%,${alpha*.5})`);c.fillStyle=g;c.fill();c.strokeStyle=`hsla(${hue},90%,78%,${alpha*.55})`;c.lineWidth=.7;c.stroke();
  path(c,[[0,-size],[0,size*.61],[-size*.2,size*.38],[-size*.31,-size*.32]]);c.fillStyle=`hsla(${hue},70%,70%,${alpha*.2})`;c.fill();
  c.beginPath();c.moveTo(0,-size);c.lineTo(-size*.04,-size*.15);c.lineTo(size*.29,size*.18);c.moveTo(-size*.31,-size*.32);c.lineTo(-size*.04,-size*.15);c.lineTo(0,size*.61);c.strokeStyle=`hsla(${hue},90%,88%,${alpha*.65})`;c.stroke();c.restore();
}
export class WorldAtmosphere{
  constructor(){this.flare=0;this.events=[];}
  reset(){this.flare=0;this.events=[];}
  clear(count){this.flare=Math.max(this.flare,count===4?1:count*.16);this.events.push({age:0,power:count/4});this.events=this.events.slice(-4);}
  draw(c,w,h,t,energy,depthAvailable,camera,theme,seconds){
    this.flare=Math.max(0,this.flare-seconds*.24);for(const event of this.events)event.age+=seconds;this.events=this.events.filter(e=>e.age<4);
    const polar=theme==='aurora',flare=this.flare;
    c.save();c.globalCompositeOperation='source-over';
    if(!depthAvailable)this.backdrop(c,w,h,t,energy,camera,polar);
    if(polar)this.ice(c,w,h,t,camera,energy,flare);else this.orbits(c,w,h,t,camera,energy,flare);
    c.globalCompositeOperation='screen';
    // Deterministic depth layers: tiny distant motes, crisp midground crystals,
    // then soft nearby flakes/embers. Drift differs from forward tunnel travel.
    for(let i=0;i<(w<700?64:128);i++){
      const depth=random(i+16),speed=8+depth*24,phase=random(i+500),x=((random(i)*w+t*(polar?4:-7)*(depth+.3)+Math.sin(t*.13+i)*18)%w+w)%w;
      const yy=(phase*h+t*speed)%(h+70)-35,y=polar?yy:h-yy,size=.5+depth*2.4,alpha=.14+depth*.36;
      if(depth>.82&&i%3===0){crystal(c,x-camera.x*depth*9,y-camera.y*depth*7,size*2.5,t*.14+phase*TAU,polar?190+phase*45:24+phase*25,alpha);}
      else{c.fillStyle=polar?`rgba(183,232,255,${alpha})`:`rgba(255,${160+Math.round(depth*70)},130,${alpha})`;c.beginPath();c.ellipse(x,y,size*(polar?1:.55),size*(polar?1:1.7),-.3,0,TAU);c.fill();if(depth>.95)glow(c,x,y,size*7,polar?195:34,alpha*.5);}
    }
    for(const event of this.events){
      const alpha=(1-event.age/4)*event.power,origin=polar?[w*.5,h*.73]:[w*.84,h*.32];
      c.save();c.translate(...origin);c.scale(1,polar?.25:.7);c.rotate(polar?0:-.35);
      for(let band=0;band<3;band++){
        const radius=(event.age*150+band*18+30)*(1+event.power*.4);c.beginPath();
        for(let k=0;k<=120;k++){const a=k/120*TAU,r=radius*(1+Math.sin(a*(polar?6:9)+event.age)*.045);const x=Math.cos(a)*r,y=Math.sin(a)*r;k?c.lineTo(x,y):c.moveTo(x,y);}
        c.strokeStyle=`hsla(${polar?172+band*28:35-band*14},95%,75%,${alpha*(band?.14:.42)})`;c.lineWidth=band?1:1.8;c.stroke();
      }c.restore();
    }
    c.restore();
  }
  ice(c,w,h,t,camera,energy,flare){
    // Grounded clusters create silhouettes and material detail at the edges.
    for(let cluster=0;cluster<7;cluster++){
      const side=cluster<4?0:1,x=w*(side?.91+(cluster-5)*.075:.035+cluster*.062)-camera.x*(12+cluster*2),y=h*(.91+random(cluster+61)*.08)-camera.y*8;
      for(let shard=0;shard<3;shard++){
        const size=Math.min(w,h)*(.042+random(cluster*9+shard+40)*.075),angle=(shard-1)*.31+(random(cluster)-.5)*.25;
        crystal(c,x+(shard-1)*size*.21,y,size,angle,185+random(cluster+shard)*35,.7);
      }
      glow(c,x,y-h*.027,55+energy*15,177,.1+flare*.16);
    }
    // Filament constellations trace long arcs above the frozen lake.
    c.globalCompositeOperation='screen';
    for(let ribbon=0;ribbon<2;ribbon++){
      c.beginPath();for(let j=0;j<=90;j++){const x=j/90*w,y=h*(.16+ribbon*.10)+Math.sin(j/90*5+t*.075+ribbon)*h*.085; j?c.lineTo(x,y):c.moveTo(x,y);if(j%9===0){c.fillStyle=`rgba(161,255,225,${.16+flare*.23})`;c.fillRect(x-1,y-1,2,2);}}
      c.strokeStyle=`rgba(133,243,224,${.07+flare*.08})`;c.lineWidth=.6;c.stroke();
    }
  }
  orbits(c,w,h,t,camera,energy,flare){
    const sx=w*.84-camera.x*h*.026,sy=h*.32-camera.y*h*.026,unit=h*.127;
    for(let i=0;i<46;i++){
      const lane=i%4,angle=random(i+90)*TAU+t*(.028+lane*.013),radius=unit*(1.73+lane*.61),tilt=-.25-lane*.21;
      const xx=Math.cos(angle)*radius,yy=Math.sin(angle)*radius/(2.6-lane*.18),x=sx+xx*Math.cos(tilt)-yy*Math.sin(tilt),y=sy+xx*Math.sin(tilt)+yy*Math.cos(tilt),z=Math.sin(angle),size=(2+random(i+100)*5)*(1+z*.22);
      if(Math.hypot(x-sx,y-sy)<unit&&z<0)continue;
      crystal(c,x,y,size*1.6,angle+t*.035,28+lane*16,.35+(z+1)*.18);if(i%7===0)glow(c,x,y,size*5,38,.19+flare*.15);
    }
    // Twisted translucent solar petals rotate independently in three dimensions.
    c.globalCompositeOperation='screen';
    for(let petal=0;petal<9;petal++){
      const a=petal/9*TAU+t*.025,spread=.15+energy*.02;const points=[];
      for(let j=0;j<=32;j++){const f=j/32,ang=a+Math.sin(f*TAU)*spread,r=unit*(1.5+Math.sin(f*Math.PI)*1.7),xx=Math.cos(ang)*r,yy=Math.sin(ang)*r*.67;points.push([sx+xx,sy+yy]);}
      path(c,points);const g=c.createLinearGradient(sx-unit*3,sy-unit,sx+unit*3,sy+unit);g.addColorStop(0,'#e871ae03');g.addColorStop(.5,`rgba(255,192,106,${.04+flare*.055})`);g.addColorStop(1,'#d275e31a');c.fillStyle=g;c.fill();c.strokeStyle=`rgba(255,196,128,${.07+energy*.045+flare*.07})`;c.lineWidth=.7;c.stroke();
    }
  }
  backdrop(c,w,h,t,energy,camera,polar){
    const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,polar?'#051027':'#190d25');g.addColorStop(.6,polar?'#0d283c':'#281022');g.addColorStop(1,polar?'#061625':'#0e0b20');c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let i=0;i<180;i++){const x=random(i+711)*w,y=random(i+200)*h;c.fillStyle=`rgba(200,222,255,${.18+random(i+131)*.32})`;c.fillRect(x,y,random(i)>.96?2:1,random(i)>.96?2:1);}
    if(polar){
      for(let layer=0;layer<5;layer++){
        const base=h*(.18+layer*.065),ribbon=c.createLinearGradient(0,base-h*.17,0,base+h*.13);ribbon.addColorStop(0,'#8568d000');ribbon.addColorStop(.4,'#a78dff28');ribbon.addColorStop(.83,'#58dfba44');ribbon.addColorStop(1,'#b6ffe500');
        for(let j=0;j<110;j++){const x=j/110*w,y=base+Math.sin(x/w*6+t*.12+layer*1.2)*h*.075+Math.sin(x/w*17+layer)*h*.014;c.fillStyle=ribbon;c.globalAlpha=.4+random(j+layer*110)*.6;c.fillRect(x-camera.x*layer*2,y-h*.18,w/110+1,h*.19);}c.globalAlpha=1;
        c.beginPath();for(let j=0;j<=100;j++){const x=j/100*w,y=base+Math.sin(x/w*6+t*.12+layer*1.2)*h*.075+Math.sin(x/w*17+layer)*h*.014;j?c.lineTo(x,y):c.moveTo(x,y);}c.strokeStyle='#79eac957';c.lineWidth=1.2;c.stroke();
      }
      glow(c,w*.84,h*.18,h*.1,195,.21);c.fillStyle='#c7e8ed';c.beginPath();c.arc(w*.84,h*.18,h*.038,0,TAU);c.fill();
      for(let layer=0;layer<3;layer++){const points=[[0,h]];for(let i=0;i<=42;i++)points.push([i/42*w,h*(.7+layer*.055)-Math.abs(Math.sin(i*.43+layer))*h*.095-random(i+layer*33)*h*.025]);points.push([w,h]);path(c,points);c.fillStyle=['#17384c','#10283c','#091e31'][layer];c.fill();c.strokeStyle=['#8bd5db44','#79cbde33','#b7e5ea22'][layer];c.lineWidth=1;c.stroke();}
      const lake=c.createLinearGradient(0,h*.8,0,h);lake.addColorStop(0,'#113645aa');lake.addColorStop(1,'#061424');c.fillStyle=lake;c.fillRect(0,h*.8,w,h*.2);
      for(let i=0;i<24;i++){const y=h*(.81+i*.008);c.strokeStyle=`rgba(95,226,215,${.04+(1-i/24)*.06})`;c.beginPath();c.moveTo(w*(.18+Math.sin(i+t*.12)*.08),y);c.lineTo(w*(.84+Math.sin(i*2+t*.12)*.05),y);c.stroke();}
    }else{
      const x=w*.84-camera.x*h*.026,y=h*.32-camera.y*h*.026,r=h*.127;glow(c,x,y,r*3.6,30,.38);const sun=c.createRadialGradient(x-r*.32,y-r*.38,0,x,y,r);sun.addColorStop(0,'#ffe6a6');sun.addColorStop(.5,'#efa853');sun.addColorStop(.85,'#d9622f');sun.addColorStop(1,'#722c2b');c.fillStyle=sun;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
      c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();for(let i=0;i<90;i++){const px=x+(random(i)*2-1)*r,py=y+(random(i+90)*2-1)*r;c.strokeStyle=i%2?'#ffdf8c30':'#96491c30';c.lineWidth=1+random(i)*3;c.beginPath();c.ellipse(px,py,5+random(i)*10,2+random(i+3)*6,t*.03+i,0,TAU);c.stroke();}c.restore();
      for(let i=0;i<4;i++){c.save();c.translate(x,y);c.rotate(-.25-i*.21);c.beginPath();c.ellipse(0,0,r*(1.73+i*.61),r*(1.73+i*.61)/(2.6-i*.18),0,0,TAU);c.strokeStyle='#f8b86444';c.lineWidth=1;c.stroke();c.restore();}
      const px=w*.14,py=h*.84,pr=h*.17;glow(c,px,py,pr*1.2,295,.14);const planet=c.createRadialGradient(px+pr*.5,py-pr*.6,0,px,py,pr);planet.addColorStop(0,'#b97789');planet.addColorStop(.4,'#63394f');planet.addColorStop(1,'#0c0c24');c.fillStyle=planet;c.beginPath();c.arc(px,py,pr,0,TAU);c.fill();
    }
  }
}
