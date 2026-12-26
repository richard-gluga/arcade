import { AREAS, WIDTH, HEIGHT, clamp } from './core.js';
import { advanceGait } from './animation.js';
import { BattleVisuals } from './battle-visuals.js';
import { worldPoints,worldPresentation } from './world.js';
import { LOCAL_CAPACITY,OPTICS,opticsAligned } from './observatory.js';
const loadImage = src => new Promise((resolve,reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = reject; image.src = src; });
const TAU = Math.PI * 2;
export class Renderer {
  constructor(canvas) {
    this.canvas = canvas; this.ctx = canvas.getContext('2d', { alpha:false }); this.images = {}; this.sprites = []; this.effects = []; this.loaded = false; this.time = 0; this.reduced = false;
    this.camera = { x:768, y:550, scale:1 }; this.width = 1; this.height = 1;
    this.action=null;this.gaits=new Map();this.footfalls=[];this.battleVisuals=new BattleVisuals(this);this.pendingImages=new Map();
    this.ready = Promise.all(['market','characters','walk-v2'].map(key=>this.load(key))).then(() => { this.prepareSprites(); this.loaded = true; });
    this.resize(); this.observer = new ResizeObserver(() => this.resize()); this.observer.observe(canvas);
  }
  resize() { const rect = this.canvas.getBoundingClientRect(); this.width = rect.width; this.height = rect.height; this.dpr = Math.min(window.devicePixelRatio || 1, 2); this.canvas.width = Math.round(rect.width*this.dpr); this.canvas.height = Math.round(rect.height*this.dpr); }
  load(key){
    if(this.images[key])return Promise.resolve(this.images[key]);
    if(!this.pendingImages.has(key))this.pendingImages.set(key,loadImage('./assets/'+key+'.webp').then(image=>this.images[key]=image).catch(error=>{this.pendingImages.delete(key);throw error;}));
    return this.pendingImages.get(key);
  }
  async loadArea(area,profile=null){
    const atlas={clinic:['elin-june',8],switchyard:['tamsin-pell',10],brinewake:['sela-edda',16],glassroot:['iona-nemi',24]}[area];
    await Promise.all([this.ready,this.load(AREAS[area].background??area),...(area==='market'&&profile?.journey.events.includes('broadcast_sent')?[this.load(profile.journey.events.includes('ending_settled')?'lantern-morning':'lantern-prepares')]:[]),...(atlas?[this.load(atlas[0])]:[]),...(area==='station_carriage'?[this.load('conductor')]:[]),...(area==='station_platform'?[this.load('echo-train')]:[]),...(['brinewake','flood_passage'].includes(area)?[this.load('dock-crew')]:[]),...(area==='brinewake'?[this.load('brinewake-restored')]:[]),...(area==='flood_vault'?[this.load('dredger')]:[]),...(area==='glassroot'?['glassroot-restored','glassroot-garden-food','glassroot-garden-rehab'].map(id=>this.load(id)):[]),...(area==='observatory_regulator'?[this.load('glasshart'),this.load('glasshart-roots')]:[]),...(area==='memorial_platform'?[this.load('memorial-keeper')]:[]),...(area==='crownward'?[this.load('sen-daro'),this.load('joss-veya')]:[]),...(['archive_records','spire_echoes'].includes(area)?[this.load('director-voss')]:[]),...(area==='archive_enforcement'?[this.load('adjudicator'),this.load('adjudicator-seals')]:[]),...(['spire_echoes','spire_crown'].includes(area)?[this.load('requiem-seals')]:[]),...(area==='spire_crown'?[this.load('requiem-engine')]:[])]);
    if(atlas&&!this.sprites[atlas[1]])this.prepareAtlas(this.images[atlas[0]],1,2).forEach((sprite,i)=>{this.sprites[atlas[1]+i]=sprite;});
    if(['brinewake','flood_passage'].includes(area)&&!this.sprites[22])this.prepareAtlas(this.images['dock-crew'],1,2).forEach((sprite,i)=>{this.sprites[22+i]=sprite;});
    if(area==='crownward')for(const [id,start]of [['sen-daro',36],['joss-veya',38]])if(!this.sprites[start])this.prepareAtlas(this.images[id],1,2).forEach((sprite,i)=>{this.sprites[start+i]=sprite;});
    if(['archive_records','spire_echoes'].includes(area)&&!this.sprites[40])this.sprites[40]=this.prepareAtlas(this.images['director-voss'],1,1)[0];
    if(['spire_echoes','spire_crown'].includes(area))this.prepareEngineSeals();
    if(area==='spire_crown')this.prepareEngine();
    if(area==='archive_enforcement')this.prepareAdjudicator();
    if(area==='memorial_platform')this.prepareKeeper();
    if(area==='observatory_regulator')this.prepareGlasshart();
    if(area==='flood_vault')this.prepareDredger();
    if(area==='station_carriage')this.prepareConductor();
  }
  prepareEngineSeals(){if(this.engineSealSprites)return;this.engineSealSprites=this.prepareAtlas(this.images['requiem-seals'],1,2);this.engineSealSprites.forEach((sprite,i)=>this.sprites[51+i]=sprite);this.prepareMasks(this.engineSealSprites);}
  prepareEngine(){if(this.engineSprites)return;this.engineSprites=this.prepareAtlas(this.images['requiem-engine'],2,2);this.engineSprites.forEach((sprite,i)=>{sprite.unit=this.engineSprites[0].height;this.sprites[47+i]=sprite;});this.prepareMasks(this.engineSprites);}
  prepareAdjudicator(){
    if(this.adjudicatorSprites)return;this.adjudicatorSprites=this.prepareAtlas(this.images.adjudicator,2,2);
    this.adjudicatorSprites.forEach((sprite,i)=>{sprite.unit=this.adjudicatorSprites[0].height;this.sprites[41+i]=sprite;});
    this.sealSprites=this.prepareAtlas(this.images['adjudicator-seals'],1,2);this.sealSprites.forEach((sprite,i)=>this.sprites[45+i]=sprite);this.prepareMasks([...this.adjudicatorSprites,...this.sealSprites]);
  }
  prepareKeeper(){
    if(this.keeperSprites)return;this.keeperSprites=this.prepareAtlas(this.images['memorial-keeper'],2,2);
    this.keeperSprites.forEach((sprite,i)=>{sprite.unit=this.keeperSprites[0].height;this.sprites[32+i]=sprite;});this.prepareMasks(this.keeperSprites);
  }
  prepareConductor(){
    if(this.conductorSprites)return;this.conductorSprites=this.prepareAtlas(this.images.conductor,2,2);
    this.conductorSprites.forEach((sprite,i)=>{sprite.unit=this.conductorSprites[0].height;this.sprites[12+i]=sprite;});this.prepareMasks(this.conductorSprites);
  }
  prepareDredger(){
    if(this.dredgerSprites)return;this.dredgerSprites=this.prepareAtlas(this.images.dredger,2,2);
    this.dredgerSprites.forEach((sprite,i)=>{sprite.unit=this.dredgerSprites[0].height;this.sprites[18+i]=sprite;});this.prepareMasks(this.dredgerSprites);
  }
  prepareGlasshart(){
    if(this.glasshartSprites)return;this.glasshartSprites=this.prepareAtlas(this.images.glasshart,2,2);
    this.glasshartSprites.forEach((sprite,i)=>{sprite.unit=this.glasshartSprites[0].height;this.sprites[26+i]=sprite;});
    this.rootSprites=this.prepareAtlas(this.images['glasshart-roots'],1,2);this.rootSprites.forEach((sprite,i)=>{this.sprites[30+i]=sprite;});this.prepareMasks([...this.glasshartSprites,...this.rootSprites]);
  }
  async loadBattle(encounterId){
    await Promise.all(['battle','combat-heroes','combat-enemies',...(encounterId==='conductor'?['conductor']:[]),...(encounterId==='dredger'?['dredger']:[]),...(encounterId==='glasshart'?['glasshart','glasshart-roots']:[]),...(encounterId==='memorial_keeper'?['memorial-keeper']:[]),...(encounterId==='adjudicator'?['adjudicator','adjudicator-seals']:[]),...(encounterId==='distribution_sentry'?['spire-distribution']:[]),...(encounterId==='echo_sentry'?['spire-echoes','requiem-seals']:[]),...(encounterId==='requiem_engine'?['spire-crown','requiem-engine','requiem-seals']:[])].map(key=>this.load(key)));
    if(['echo_sentry','requiem_engine'].includes(encounterId))this.prepareEngineSeals();
    if(encounterId==='requiem_engine')this.prepareEngine();
    if(encounterId==='adjudicator')this.prepareAdjudicator();
    if(encounterId==='memorial_keeper')this.prepareKeeper();
    if(encounterId==='glasshart')this.prepareGlasshart();
    if(encounterId==='dredger')this.prepareDredger();
    if(encounterId==='conductor')this.prepareConductor();
    if(this.combatHeroes)return;
    this.combatHeroes=this.prepareAtlas(this.images['combat-heroes'],4);
    this.combatEnemies=this.prepareAtlas(this.images['combat-enemies'],3);
    // Match head scale to the standing roster; crouches must reduce body height.
    this.combatHeroes.forEach((sprite,i)=>sprite.unit*=Math.floor(i/4)%2===0?1.33:1.15);
    this.prepareMasks([...this.combatHeroes,...this.combatEnemies]);
  }
  prepareSprites() {
    // Chroma-key at render load: source artwork stays intact and its edge alpha is retained in memory.
    const sheet = document.createElement('canvas'); sheet.width = 1536; sheet.height = 1024;
    const ctx = sheet.getContext('2d', {willReadFrequently:true}); ctx.drawImage(this.images.characters,0,0,1536,1024);
    const pixels = ctx.getImageData(0,0,1536,1024), p = pixels.data;
    for (let i=0;i<p.length;i+=4) {
      const magenta = Math.min(p[i],p[i+2])-p[i+1];
      if (magenta > 25) {
        const alpha = clamp(1-(magenta-25)/80,0,1); p[i+3] = Math.round(alpha*255);
        if (alpha>0) { p[i]=Math.min(p[i],p[i+1]+10); p[i+2]=Math.min(p[i+2],p[i+1]+16); }
      }
    }
    ctx.putImageData(pixels,0,0);
    const anchors = [235,192,197,195,194,204,194,193];
    for (let i=0;i<8;i++) { const tile=document.createElement('canvas'); tile.width=384;tile.height=512;tile.getContext('2d').drawImage(sheet,(i%4)*384,Math.floor(i/4)*512,384,512,0,0,384,512);this.sprites.push({image:tile,anchor:anchors[i],foot:i===6?456:505}); }
    this.walkSprites=this.prepareAtlas(this.images['walk-v2'],4);
    this.prepareMasks([...this.sprites,...this.walkSprites]);
  }
  prepareMasks(sprites){
    for(const sprite of sprites){
      const mask=document.createElement('canvas');mask.width=sprite.image.width;mask.height=sprite.image.height;
      const context=mask.getContext('2d');context.drawImage(sprite.image,0,0);context.globalCompositeOperation='source-in';context.fillStyle='#f8ffe9';context.fillRect(0,0,mask.width,mask.height);sprite.mask=mask;
    }
  }
  prepareAtlas(source,rows,columns=4){
    // Follow connected alpha silhouettes instead of hard-cropping a cell: a
    // sword or coat can extend into a gutter without appearing in its neighbor.
    const width=source.width,height=source.height,sw=width/columns,sh=height/rows;
    const sheet=document.createElement('canvas');sheet.width=width;sheet.height=height;
    const context=sheet.getContext('2d',{willReadFrequently:true});context.drawImage(source,0,0);
    const pixels=context.getImageData(0,0,width,height).data,seen=new Uint8Array(width*height),owners=new Uint8Array(width*height),queue=new Int32Array(width*height);
    const bounds=Array.from({length:rows*columns},()=>({left:width,right:0,top:height,bottom:0}));
    for(let seed=0;seed<seen.length;seed++){
      if(seen[seed]||pixels[seed*4+3]<12)continue;
      let tail=1,sumX=0,sumY=0;queue[0]=seed;seen[seed]=1;
      for(let head=0;head<tail;head++){
        const k=queue[head],x=k%width,y=Math.floor(k/width);sumX+=x;sumY+=y;
        for(const next of [x>0?k-1:-1,x<width-1?k+1:-1,y>0?k-width:-1,y<height-1?k+width:-1]){
          if(next>=0&&!seen[next]&&pixels[next*4+3]>=12){seen[next]=1;queue[tail++]=next;}
        }
      }
      if(tail<20)continue;
      const col=clamp(Math.floor(sumX/tail/sw),0,columns-1),row=clamp(Math.floor(sumY/tail/sh),0,rows-1),owner=row*columns+col,b=bounds[owner];
      for(let i=0;i<tail;i++){const k=queue[i],x=k%width,y=Math.floor(k/width);owners[k]=owner+1;b.left=Math.min(b.left,x);b.right=Math.max(b.right,x);b.top=Math.min(b.top,y);b.bottom=Math.max(b.bottom,y);}
    }
    const sprites=bounds.map((b,i)=>{
      const tile=document.createElement('canvas');tile.width=Math.max(1,b.right-b.left+1);tile.height=Math.max(1,b.bottom-b.top+1);
      const tc=tile.getContext('2d'),data=tc.createImageData(tile.width,tile.height);let sum=0,weight=0;
      for(let y=b.top;y<=b.bottom;y++)for(let x=b.left;x<=b.right;x++){
        const k=y*width+x;if(owners[k]!==i+1)continue;
        const dest=((y-b.top)*tile.width+x-b.left)*4;data.data.set(pixels.subarray(k*4,k*4+4),dest);
        if(y>b.bottom-sh*.075&&pixels[k*4+3]>150){sum+=(x-b.left)*pixels[k*4+3];weight+=pixels[k*4+3];}
      }
      tc.putImageData(data,0,0);
      return {image:tile,anchor:weight?sum/weight:tile.width/2,foot:tile.height-1,unit:tile.height,height:tile.height};
    });
    for(let row=0;row<rows;row++){
      const group=sprites.slice(row*columns,row*columns+columns),heights=group.map(s=>s.height).sort((a,b)=>a-b),unit=(heights[Math.floor((columns-1)/2)]+heights[Math.floor(columns/2)])/2;
      group.forEach(s=>s.unit=Math.max(1,unit));
    }
    return sprites;
  }
  portrait(canvas, id, full = false) {
    if (!this.loaded || !canvas) return;
    const ctx=canvas.getContext('2d'), tile=this.sprites[id]?.image;if(!tile)return;ctx.imageSmoothingQuality='high';
    ctx.clearRect(0,0,canvas.width,canvas.height);
    if(id>=8){ctx.drawImage(tile,0,0,tile.width,tile.height*.62,0,0,canvas.width,canvas.height);return;}
    if (full) ctx.drawImage(tile,40,0,320,420,0,0,canvas.width,canvas.height);
    else { const faces = [[170,0,175,235],[85,0,190,235],[115,0,180,235],[90,0,225,260],[62,0,235,275],[86,0,230,280],[30,80,320,320],[20,0,340,360]];ctx.drawImage(tile,...faces[id],0,0,canvas.width,canvas.height); }
  }
  project(x,y) { return { x:(x-this.camera.x)*this.camera.scale+this.width/2, y:(y-this.camera.y)*this.camera.scale+this.height/2 }; }
  unproject(x,y) { return { x:(x-this.width/2)/this.camera.scale+this.camera.x, y:(y-this.height/2)/this.camera.scale+this.camera.y }; }
  circle(x,y,rx,ry,color) { const c=this.ctx;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=color;c.fill(); }
  sprite(id,x,y,height,{flip=false,walk=0,glow=false,opacity=1,phase=0,gait=null,back=false,frame=null,angle=0,scaleY=1,flash=0,shadow=true}={}) {
    let sprite=frame||this.sprites[id];
    const cycle=(gait?.distance||0)/21,row=id===2&&back?3:id;
    if(!frame&&gait&&[0,1,2].includes(id)&&(gait.blend>.08||id===2&&back))sprite=this.walkSprites[row*4+Math.floor(cycle)%4];
    if(!sprite||opacity<=0)return;const c=this.ctx,s=height/(sprite.unit||512);
    const step=this.reduced?0:Math.sin(cycle*TAU/4)*(gait?.blend||0),breath=this.reduced?0:Math.sin(this.time*1.9+phase+id*.8)*.0035;
    if(shadow){c.save();c.globalAlpha=opacity;this.circle(x,y+1,height*.17,height*.04,'#020d169c');c.restore();}
    if(glow){c.strokeStyle='#b9efcf99';c.lineWidth=1.1;c.beginPath();c.ellipse(x,y,height*.20,height*.065,0,0,TAU);c.stroke();}
    c.save();c.globalAlpha=opacity;c.translate(x,y-Math.abs(step)*height*.012);c.rotate(angle+step*.014);c.scale(flip?-s:s,s*(scaleY+breath));
    c.drawImage(sprite.image,-sprite.anchor,-sprite.foot);
    if(flash>0&&sprite.mask){c.globalAlpha=opacity*flash;c.drawImage(sprite.mask,-sprite.anchor,-sprite.foot);}
    c.restore();
  }
  getPoints(profile) { return worldPoints(profile); }
  render(state,dt) {
    this.time += this.reduced?0:dt;const c=this.ctx,w=this.width,h=this.height;c.setTransform(this.dpr,0,0,this.dpr,0,0);c.imageSmoothingQuality='high';c.fillStyle='#0b1b24';c.fillRect(0,0,w,h);if(!this.loaded)return;
    for(const e of this.effects)e.age+=dt;this.effects=this.effects.filter(e=>e.age<1.25);
    if(state.mode==='battle'||state.mode==='result'){if(state.combat)this.battleVisuals.draw(state.combat);}else this.world(state,dt);
  }
  world({profile,mode,player,companion,moving},dt) {
    const c=this.ctx,w=this.width,h=this.height,title=mode==='title',area=title?'market':profile.area;
    const scale = Math.max(w/WIDTH,h/HEIGHT)*(title?1.05:w<600?1.38:1.05);
    const visibleX=w/scale/2,visibleY=h/scale/2;
    const replay=area==='station_platform'&&!!this.echoTrain;
    const tx=clamp(replay?1270:title?790:w<600?player.x:player.x*.42+768*.58,visibleX,WIDTH-visibleX),ty=clamp(replay?420:title?480:w<600?player.y-70:player.y*.3+535*.7,visibleY,HEIGHT-visibleY);
    const ease=dt>0&&this.reduced&&(replay||this.echoCamera)?1:1-Math.exp(-dt*5);this.echoCamera=replay;this.camera.x+=(tx-this.camera.x)*ease;this.camera.y+=(ty-this.camera.y)*ease;this.camera.scale=scale;
    c.save();c.translate(w/2,h/2);c.scale(scale,scale);c.translate(-this.camera.x,-this.camera.y);c.drawImage(this.images[area==='market'&&profile.journey.events.includes('ending_settled')&&this.images['lantern-morning']?'lantern-morning':area==='market'&&profile.journey.events.includes('broadcast_sent')&&this.images['lantern-prepares']?'lantern-prepares':area==='brinewake'&&profile.journey.events.includes('floodworks_restored')?'brinewake-restored':area==='glassroot'&&profile.journey.events.includes('garden_restored')?'glassroot-garden-'+profile.journey.choices.garden_use:area==='glassroot'&&profile.journey.events.includes('regulator_proven')?'glassroot-restored':AREAS[area].background??area],0,0,WIDTH,HEIGHT);
    if(area==='station_platform'&&this.echoTrain&&this.images['echo-train']){
      this.echoTrain.age+=dt;const age=this.echoTrain.age,alpha=Math.min(1,age/.7)*Math.max(0,1-(age-5)/2);
      if(alpha>0){c.save();c.globalAlpha=alpha*.68;c.translate(1270+(this.reduced?0:Math.max(0,1-age/2)*160),490);c.rotate(-.35);c.drawImage(this.images['echo-train'],-240,-190,480,320);c.restore();}else if(age>7)this.echoTrain=null;
    }
    const presentation=worldPresentation(profile),lit=presentation.clinicLight==='steady';
    this.personalDetails(area,presentation);
    if(area==='glassroot'){
      const measured=profile.journey.events.includes('regulator_proven'),preview=this.capacityPreview,load=preview?.load??(measured?LOCAL_CAPACITY.essential:0);
      c.save();c.translate(810,285);c.fillStyle='#1a2924ef';c.fillRect(-100,-75,200,90);c.strokeStyle='#bfa66a';c.strokeRect(-100,-75,200,90);c.textAlign='center';c.fillStyle='#eadcb9';c.font='bold 11px sans-serif';c.fillText(preview?'CONTROLLED LOAD TEST':measured?'LOCAL CAPACITY · 72':'NOT CALIBRATED',0,-55);c.font='10px sans-serif';c.fillText(preview?'Test load '+load+' / ceiling 72':measured?'Essential 60 · Margin 12':'No verified output',0,-35);c.fillStyle='#658d82';c.fillRect(-80,-18,160*load/100,8);c.fillStyle='#f2d18f';if(preview||measured)c.fillRect(-80+160*.72,-22,2,16);c.restore();
    }
    if(area==='observatory_greenhouse'){
      c.save();c.fillStyle='#192822';c.fillRect(760,275,155,28);c.strokeStyle='#c1a56e';c.strokeRect(760,275,155,28);c.font='bold 12px sans-serif';c.textAlign='center';c.fillStyle='#f0dfb7';c.fillText('ROOTS · '+profile.journey.puzzles.roots.toUpperCase(),837,294);c.restore();
    }
    if(area==='observatory_lens'){
      const nodes=[[375,270],[795,220],[1150,310],[1290,445]],settings=profile.journey.puzzles.lenses;let connected=true;
      c.save();c.lineWidth=3;for(let i=0;i<3;i++){connected=connected&&settings[i]===OPTICS[i].solution;c.strokeStyle=connected?'#e8e2a6b0':'#80979455';c.setLineDash(connected?[]:[5,6]);c.beginPath();c.moveTo(...nodes[i]);c.lineTo(...nodes[i+1]);c.stroke();}
      c.setLineDash([]);c.font='bold 10px sans-serif';c.textAlign='center';for(const [i,[x,y]]of [[380,390],[800,350],[1160,420]].entries()){const text=OPTICS[i].settings[settings[i]]+' ('+settings[i]+')';c.fillStyle='#172620ec';c.fillRect(x-58,y-17,116,24);c.fillStyle='#ebd8aa';c.fillText(text,x,y);}
      c.fillStyle='#ebd8aa';c.fillText(opticsAligned(profile)?'SERVICE PATH ALIGNED':'SERVICE PATH INCOMPLETE',750,550);c.restore();
    }
    if(area==='flood_pumps'){
      const water=profile.journey.puzzles.water,labels=['HIGH · HOLD','LOW · SERVICE','BYPASS · RELEASED'];
      c.save();c.translate(1020,245);c.fillStyle='#483821';c.fillRect(-94,-78,188,72);c.strokeStyle='#b69b66';c.strokeRect(-94,-78,188,72);c.font='bold 13px sans-serif';c.textAlign='center';c.fillStyle='#f3e2b5';c.fillText('SERVICE WATER',0,-57);c.fillText(labels[water],0,-36);c.fillStyle='#70b6c5';c.fillRect(-78,-24,156*(1-water*.3),7);c.restore();
      // A fixed gauge staff beside the recessed channel shows the measured
      // level without painting a barrier over the dry return route.
      c.save();c.translate(1280,585);c.fillStyle='#d7c69c';c.fillRect(-4,0,8,115);c.strokeStyle='#5d4b32';c.lineWidth=2;for(let y=10;y<115;y+=10){c.beginPath();c.moveTo(-4,y);c.lineTo(3,y);c.stroke();}const level=[15,55,95][water];c.fillStyle='#71c6d2';c.beginPath();c.moveTo(9,level);c.lineTo(20,level-6);c.lineTo(20,level+6);c.closePath();c.fill();c.restore();
    }
    if(area==='brinewake'&&presentation.bathhouseShutoff==='manual'){
      c.save();c.translate(865,360);c.fillStyle='#73522d';c.fillRect(-18,-45,36,45);c.strokeStyle='#edd6a1';c.lineWidth=3;c.beginPath();c.moveTo(-13,-27);c.lineTo(13,-27);c.stroke();this.circle(0,-27,5,5,'#cda66e');c.font='bold 8px sans-serif';c.fillStyle='#ffe7bc';c.textAlign='center';c.fillText('OPEN',0,-8);c.restore();
    }
    if(area==='switchyard'&&profile.journey.events.includes('tram_restored')){
      const fixed=presentation.workshopLamp==='live-warning',color=fixed?'#ffd38a':'#92d9b3';
      c.save();c.translate(570,480);c.fillStyle='#59432b';c.fillRect(-18,-56,36,56);c.strokeStyle='#b89c65';c.lineWidth=2;c.strokeRect(-18,-56,36,56);
      c.shadowColor=color;c.shadowBlur=fixed?18:5;this.circle(0,-43,7,7,color);c.shadowBlur=0;
      if(fixed){c.strokeStyle=color;c.beginPath();c.moveTo(0,-31);c.lineTo(-9,-15);c.lineTo(9,-15);c.closePath();c.stroke();}
      c.fillStyle='#efdfb8';c.font='bold 7px sans-serif';c.textAlign='center';c.fillText(fixed?'LIVE':'READY',0,-5);c.restore();
    }
    if(area==='market'&&presentation.marketLight==='steady'){
      for(const [x,y] of [[652,590],[350,470],[755,223],[1340,506]]){const glow=c.createRadialGradient(x,y,8,x,y,180);glow.addColorStop(0,'#ffdc852f');glow.addColorStop(1,'#ffdc8500');c.fillStyle=glow;c.fillRect(x-180,y-180,360,360);}
    }
    if(area==='clinic'&&!lit){c.fillStyle=presentation.clinicLight==='emergency'?'#07162585':'#07162545';c.fillRect(0,0,WIDTH,HEIGHT);}
    if(area==='clinic'&&lit){const light=c.createRadialGradient(800,430,20,800,430,420);light.addColorStop(0,'#ffd89b26');light.addColorStop(1,'#ffd89b00');c.fillStyle=light;c.fillRect(300,200,1000,650);}
    if(area==='clinic'&&presentation.familyArrangement!=='none'){
      // The family arranges familiar objects, not a machine that cures memory.
      c.save();c.translate(1110,640);this.circle(3,12,37,9,'#050d1673');
      const shape=(nodes,fill)=>{c.beginPath();nodes.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();};
      for(const [x,y] of [[-27,-13],[-7,-5],[33,-16]])shape([[x,y],[x+4,y],[x+2,y+24],[x-1,y+24]],'#493622');
      shape([[-35,-22],[18,-33],[43,-18],[-12,-7]],'#977149');shape([[-35,-22],[-12,-7],[43,-18],[43,-14],[-12,-3],[-35,-18]],'#4e3927');
      c.strokeStyle='#c29c6466';c.lineWidth=.7;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-26+i*12,-24-i*2);c.lineTo(-8+i*12,-13-i*2);c.stroke();}
      this.circle(-14,-22,8,3,'#4e3827');c.fillStyle='#b09a76';c.fillRect(-19,-34,10,12);for(let y=-31;y<-23;y+=2){c.strokeStyle='#826b54';c.beginPath();c.moveTo(-19,y);c.lineTo(-9,y);c.stroke();}this.circle(-14,-34,8,3,'#d0b684');
      if(presentation.familyArrangement==='label'){shape([[2,-25],[20,-29],[30,-22],[11,-17]],'#e5d2a9');c.strokeStyle='#6e695b';for(let i=0;i<2;i++){c.beginPath();c.moveTo(8+i*3,-24+i*3);c.lineTo(21+i*3,-27+i*3);c.stroke();}}
      else {shape([[4,-29],[20,-33],[30,-26],[13,-22]],'#b08851');shape([[4,-29],[13,-22],[30,-26],[30,-18],[13,-14],[4,-21]],'#695034');c.strokeStyle='#d8bc7e';c.lineWidth=.7;c.beginPath();c.moveTo(7,-28);c.lineTo(14,-24);c.lineTo(26,-27);c.stroke();}
      c.restore();
    }
    if(area==='reactor'&&profile.campaign?.power!=='off'){
      const lift=profile.campaign.power==='lift',nodes=lift?[[766,566],[930,440],[1240,375]]:[[766,566],[900,475],[1115,400]];
      c.save();c.strokeStyle=lift?'#e8c37caa':'#92d9c5aa';c.lineWidth=3;c.setLineDash([9,8]);c.lineDashOffset=this.reduced?0:-this.time*12;c.beginPath();nodes.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.restore();
    }
    if(area==='reactor_gallery'&&presentation.containment==='independent'){c.save();c.strokeStyle='#a4dfcd';c.lineWidth=2;c.beginPath();c.ellipse(970,420,34,12,0,0,TAU);c.stroke();c.restore();}
    const pulse=.6+Math.sin(this.time*1.4)*.15;
    for(const [x,y,r] of area==='market'?[[755,223,95],[1340,506,78]]:[[1170,185,125],[763,569,60]]){
      const grad=c.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,`rgba(142,255,214,${pulse*.07})`);grad.addColorStop(1,'#8fffd500');c.fillStyle=grad;c.fillRect(x-r,y-r,r*2,r*2);
    }
    const actors = this.getPoints({...profile,area}).filter(p=>p.sprite!==null).map(p=>({...p,height:['warden','conductor','dredger','glasshart','memorial_keeper','adjudicator','requiem_engine'].includes(p.id)?142:99,opacity:1}));
    if(!title){actors.push({key:'kai',x:player.x,y:player.y,sprite:player.back?1:0,height:111,flip:player.flip,walk:moving?1:0,glow:true});if(profile.quest>=1)actors.push({key:'lyra',x:companion.x,y:companion.y,sprite:2,height:104,walk:companion.moving?1:0,back:companion.back,phase:1.5,flip:companion.flip});}
    else {actors.push({x:932,y:799,sprite:0,height:135});actors.push({x:1045,y:747,sprite:2,height:122});}
    for(const a of actors){if(!a.key)continue;const previous=this.gaits.get(a.key),step=previous?Math.floor(previous.distance/37):0;
      a.gait=advanceGait(previous,a.x,a.y,!!a.walk,dt);this.gaits.set(a.key,a.gait);
      if(!this.reduced&&Math.floor(a.gait.distance/37)!==step)this.footfalls.push({x:a.x+(step%2?4:-4),y:a.y,born:this.time,area});
    }
    this.footfalls=this.footfalls.filter(p=>this.time-p.born<.75);
    if(!this.reduced)for(const p of this.footfalls){if(p.area!==area)continue;const age=(this.time-p.born)/.75;c.strokeStyle=area==='market'?`rgba(192,219,210,${(1-age)*.27})`:`rgba(144,211,186,${(1-age)*.17})`;c.lineWidth=.7;c.beginPath();c.ellipse(p.x,p.y,3+age*12,1+age*4,0,0,TAU);c.stroke();}
    for(const a of actors.sort((a,b)=>a.y-b.y))this.sprite(a.sprite,a.x,a.y,a.height,a);
    if(statePointer(this.pointer,area)&&!title){const p=this.pointer,age=this.time-p.born;if(age<.9){c.globalAlpha=1-age/.9;c.strokeStyle='#bde6d4';c.lineWidth=1.2;c.beginPath();c.ellipse(p.x,p.y,12+age*18,5+age*8,0,0,TAU);c.stroke();c.globalAlpha=1;}}
    if(!this.reduced){
      if(area==='market'&&!profile.journey.events.includes('ending_settled')){
        c.strokeStyle='#aacfd425';c.lineWidth=.65;
        for(let i=0;i<95;i++){const x=(i*191.7-this.time*40)%1700,y=(i*113.1+this.time*370)%1130;c.beginPath();c.moveTo(x,y);c.lineTo(x-5,y+14);c.stroke();}
        for(let i=0;i<14;i++){const x=460+(i*93)%810,y=480+(i*79)%430,t=(this.time*.65+i*.4)%1;c.strokeStyle=`rgba(179,211,208,${(1-t)*.11})`;c.beginPath();c.ellipse(x,y,2+t*13,1+t*4,0,0,TAU);c.stroke();}
      }else if(area!=='market')for(let i=0;i<40;i++){const x=200+(i*131.7)%1100+Math.sin(this.time*.3+i)*10,y=950-(i*29+this.time*(8+i%7))%800;this.circle(x,y,1.2,1.2,`rgba(157,246,204,${.12+Math.sin(i+this.time)*.1})`);}
    }
    c.restore();
  }
  personalDetails(area,state){
    const c=this.ctx;
    // Small physical notices complement the painting. Their full contents live
    // in the accessible conversations and journal, never in tiny canvas text.
    const board=(x,y)=>{
      c.save();c.translate(x,y);this.circle(0,5,31,7,'#07151955');
      c.fillStyle='#493d30';c.fillRect(-23,-22,4,28);c.fillRect(22,-25,4,28);
      c.transform(1,-.12,.12,1,0,0);
      const wood=c.createLinearGradient(0,-29,0,-3);wood.addColorStop(0,'#8d7654');wood.addColorStop(1,'#4b4032');
      c.fillStyle=wood;c.fillRect(-32,-30,64,28);c.strokeStyle='#b4a17b77';c.strokeRect(-32,-30,64,28);
      c.fillStyle='#c5b991';c.fillRect(-25,-26,25,19);c.fillStyle='#9bab9a';c.fillRect(5,-25,20,17);
      c.strokeStyle='#655e4b99';c.lineWidth=1;for(let row=0;row<4;row++){c.beginPath();c.moveTo(-21,-22+row*4);c.lineTo(-5+(row%2)*3,-22+row*4);c.stroke();}
      this.circle(15,-17,3,3,'#526c62');c.restore();
    };
    if(state.districtMobilization&&state.districtMobilization!=='quiet'){
      const point=AREAS[area].points.find(p=>p.id==='city_notice');
      if(point&&area==='market'){
        c.save();c.translate(point.x,point.y-8);this.circle(0,10,52,13,'#06101777');
        const shape=(nodes,fill)=>{c.beginPath();nodes.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();};
        shape([[-42,-17],[-35,-15],[-36,14],[-41,14]],'#443627');shape([[32,-21],[39,-22],[36,9],[31,10]],'#443627');
        shape([[-52,-30],[24,-44],[51,-24],[-25,-9]],'#9c7850');shape([[-52,-30],[-25,-9],[51,-24],[51,-19],[-25,-4],[-52,-25]],'#5e432c');
        shape([[-32,-29],[-1,-35],[14,-25],[-17,-19]],'#dfd0a5');shape([[3,-35],[21,-38],[33,-29],[15,-26]],'#b8c9bc');
        c.strokeStyle='#82734d';c.lineWidth=1;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-27+i*4,-28+i*2);c.lineTo(-5+i*4,-32+i*2);c.stroke();}
        this.circle(30,-25,4,2,state.districtMobilization==='alert'?'#ba9460':'#7bb6a1');c.restore();
      }else if(point)board(point.x,point.y+12);
    }
    if(area==='archive_enforcement'&&state.resetQueue!=='held')board(1280,540);
    if(area==='crownward'&&state.archiveApproach!=='none')board(800,340);
    if(area==='archive_exhibits'&&state.galleryRecord==='corrected')board(1300,520);
    if(area==='clinic'&&state.clinicRecord!=='none')board(650,510);
    if(area==='market'&&state.reliefCounter!=='none'){
      c.save();c.translate(420,560);c.fillStyle='#6e5235';c.fillRect(-28,-23,56,27);c.strokeStyle='#b28e53';c.strokeRect(-28,-23,56,27);c.beginPath();c.moveTo(-22,-20);c.lineTo(22,1);c.moveTo(22,-20);c.lineTo(-22,1);c.stroke();c.fillStyle='#b9c3a8';c.fillRect(-20,-28,33,9);c.restore();
      board(350,465);
    }
    if(area==='market'&&state.checkpoint!=='none')board(1220,535);
    if(area==='switchyard'&&state.tomasPlace!=='none'){
      board(615,390);
      c.save();c.translate(615,403);if(state.tomasPlace==='farewell'){this.circle(0,-3,10,5,'#d8b575');c.fillStyle='#1d302f';c.fillRect(-23,-18,46,10);}else{c.fillStyle='#665038';c.fillRect(-23,-22,46,28);c.fillStyle='#8fc7bb';c.fillRect(-15,-17,30,13);c.fillStyle='#e6d8b0';c.font='6px sans-serif';c.textAlign='center';c.fillText('PAUSE',0,2);}c.restore();
    }
    if(area==='brinewake'&&state.registerDisplay!=='none')board(580,345);
    if(area==='glassroot'&&state.hospicePanel==='accessible'){
      c.save();c.translate(680,590);c.fillStyle='#5b4830';c.fillRect(-28,-43,56,44);c.strokeStyle='#d2bb87';c.strokeRect(-28,-43,56,44);c.fillStyle='#e8dfbd';c.font='bold 7px sans-serif';c.textAlign='center';c.fillText('LOW FLOW',0,-29);c.fillText('ISOLATED',0,-17);c.fillStyle='#ba8a49';c.fillRect(-21,-9,42,5);c.restore();
    }
    if(area==='glassroot'&&state.garden!=='none')board(1110,675);
  }
  unitPosition(side,index,boss=false,enemy=null) {
    const w=this.width,h=this.height,mobile=w<600,short=h<580&&w>600;
    if(mobile&&this.engineArena){
      const floor=this.engineArena.floor,headroom=Math.max(60,floor-this.engineArena.top);
      if(side==='hero')return {x:w*(index===0?.16:.34),y:floor+(index===0?0:8),height:Math.min(headroom,w*.36)*(index===0?1:.92)};
      if(enemy?.kind==='requiem_engine')return {x:w*.75,y:floor-7,height:Math.min(headroom,w*.34)};
      if(enemy?.support)return {x:w*(index===1?.53:.91),y:floor+8,height:Math.min(headroom*.45,w*.14)};
    }
    if(side==='hero')return {x:w*(mobile?(index===0?.19:.32):(index===0?.235:.36)),y:h*(mobile?(index===0?.50:.58):short?(index===0?.60:.69):(index===0?.61:.70)),height:Math.min(h*(mobile?.205:.29),short?150:290)};
    if(['glasshart','adjudicator','requiem_engine'].includes(enemy?.kind))return {x:w*(mobile?.73:.76),y:h*(mobile?(['adjudicator','requiem_engine'].includes(enemy.kind)?.49:.405):short?.58:.56),height:Math.min(h*(mobile?.20:.29),280)};
    if(enemy?.support)return {x:w*(mobile?(index===1?.48:.84):(index===1?.62:.90)),y:h*(mobile?.54:short?.72:.70),height:Math.min(h*(mobile?.13:.20),190)};
    if(mobile&&enemy?.kind==='memorial_keeper')return {x:w*.70,y:h*.50,height:Math.min(h*.205,w*.50,170)};
    if(mobile&&enemy?.kind==='dredger')return {x:w*.66,y:h*.49,height:Math.min(h*.19,170)};
    const track=enemy?.kind==='conductor'?(enemy.track?1:-1):0;
    return {x:w*((boss?.745:index===0?.70:.845)+track*.035),y:h*((mobile?(boss?.55:index===0?.52:.43):short?(boss?.67:index===0?.63:.54):(boss?.70:index===0?.67:.57))-Math.max(0,track)*.035),height:Math.min(h*(boss?(mobile?.27:.38):(mobile?.17:.24)),boss?340:240)};
  }
  effect(event) { this.effects.push({...event,age:0,sourceSide:event.sourceSide??(event.side==='enemy'?'hero':'enemy')}); }
  minimap(canvas,profile,player) {
    const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height,s=.115;c.clearRect(0,0,w,h);c.save();c.translate(15,0);c.scale(s,s);
    for(const poly of AREAS[profile.area].polygons){c.beginPath();poly.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle='#79afa512';c.strokeStyle='#a7c8b566';c.lineWidth=6;c.fill();c.stroke();}
    for(const poly of AREAS[profile.area].obstacles??[]){c.beginPath();poly.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle='#081820';c.fill();}
    for(const point of this.getPoints(profile)){c.fillStyle=point.color;c.beginPath();c.arc(point.x,point.y,11,0,TAU);c.fill();}
    c.fillStyle='#eaf9e5';c.beginPath();c.arc(player.x,player.y,17,0,TAU);c.fill();c.strokeStyle='#b5e6d54d';c.lineWidth=9;c.beginPath();c.arc(player.x,player.y,29,0,TAU);c.stroke();c.restore();
  }
}
function statePointer(pointer,area){return pointer&&pointer.area===area;}
