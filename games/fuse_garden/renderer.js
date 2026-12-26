import {SIZE,STAGES,WORLDS,CHARACTERS,POWERUPS} from './catalog.js';
const TAU=Math.PI*2,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
const ASSETS=[...CHARACTERS.map(c=>c.id),'props','floor','expansion-props','expansion-floor',...WORLDS.slice(3).map(w=>'enemies-'+w.id),'creatures','powerups','flames',...WORLDS.map(w=>'world-'+w.id)];
const facing=[3,2,0,1],powerupNames=Object.keys(POWERUPS);
const hash=(x,y)=>{const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n);};
export class GardenRenderer{
  constructor(canvas,{reduced=false}={}){
    this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:false});if(!this.ctx)throw Error('Canvas unavailable');
    this.reduced=reduced;this.assets={};this.loaded=false;this.game=null;this.particles=[];this.ripples=[];this.scorches=[];this.clock=0;this.shake=0;this.frames=0;this.floor=null;
    this.ready=Promise.all(ASSETS.map(async name=>{const img=new Image();img.src=new URL(`./assets/art/${name}.webp`,import.meta.url).href;await img.decode();this.assets[name]=img;})).then(()=>{this.loaded=true;this.floor=null;});
    this.observer=new ResizeObserver(()=>this.resize());this.observer.observe(canvas);this.resize();
  }
  resize(){const r=this.canvas.getBoundingClientRect();this.width=Math.max(1,r.width);this.height=Math.max(1,r.height);this.dpr=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(this.width*this.dpr);this.canvas.height=Math.round(this.height*this.dpr);this.tile=Math.min((this.width-16)/SIZE.w,(this.height-16)/SIZE.h);this.left=(this.width-this.tile*SIZE.w)/2;this.top=(this.height-this.tile*SIZE.h)/2;this.floor=null;}
  // Logical directions and screen directions are identical. Never rotate the board.
  screenPoint(x,y){return{x:this.left+(x+.5)*this.tile,y:this.top+(y+.5)*this.tile};}
  setGame(game){this.game=game;this.particles=[];this.ripples=[];this.scorches=[];this.shake=0;this.floor=null;this.resize();}
  atlas(name,index,cols,rows,x,y,w,h=w,ctx=this.ctx){const img=this.assets[name];if(!img)return;const sw=img.width/cols,sh=img.height/rows;ctx.drawImage(img,index%cols*sw,Math.floor(index/cols)*sh,sw,sh,x-w/2,y-h/2,w,h);}
  glow(x,y,r,color,opacity=1){const c=this.ctx;c.save();c.globalAlpha=opacity;const gradient=c.createRadialGradient(x,y,0,x,y,r);gradient.addColorStop(0,color);gradient.addColorStop(1,'transparent');c.fillStyle=gradient;c.fillRect(x-r,y-r,r*2,r*2);c.restore();}
  circle(x,y,r,color,width=0){const c=this.ctx;c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke();}else{c.fillStyle=color;c.fill();}}
  effect(e){
    if(!Number.isFinite(e.x)||!Number.isFinite(e.y))return;
    const color=e.type==='blast'?'#ffcf73':e.type==='hurt'?'#ff7289':e.type==='pickup'?(POWERUPS[e.powerup]?.color||'#ffefae'):e.type==='crate'?'#b68a56':'#a9ebd7';
    if(e.type==='blast'){this.scorches.push(...e.cells.map(p=>({x:p.x,y:p.y,life:3})));this.shake=this.reduced?0:.14;}
    if(['blast','pickup','enemy-down','shield','hurt'].includes(e.type))this.ripples.push({x:e.x,y:e.y,life:.55,max:.55,color});
    if(this.reduced)return;
    if(!['blast','crate','pickup','enemy-down','hurt','shield','plant'].includes(e.type))return;
    const count=e.type==='blast'?30:e.type==='crate'?10:16;
    for(let i=0;i<count;i++){const angle=Math.random()*TAU,speed=.4+Math.random()*(e.type==='blast'?4:2);this.particles.push({x:e.x,y:e.y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed-1,life:.35+Math.random()*.7,max:1,color,size:e.type==='crate'?.06+Math.random()*.05:.025+Math.random()*.04,wood:e.type==='crate',spin:angle});}
    if(this.particles.length>320)this.particles.splice(0,this.particles.length-320);if(this.scorches.length>100)this.scorches.splice(0,this.scorches.length-100);
  }
  makeFloor(world){
    const board=document.createElement('canvas');board.width=this.canvas.width;board.height=this.canvas.height;const c=board.getContext('2d');c.scale(this.dpr,this.dpr);const t=this.tile;
    c.shadowColor='#000b';c.shadowBlur=t*.4;c.shadowOffsetY=t*.15;c.fillStyle='#0b171c';c.fillRect(this.left-4,this.top-4,t*SIZE.w+8,t*SIZE.h+8);c.shadowBlur=0;c.shadowOffsetY=0;
    for(let y=0;y<SIZE.h;y++)for(let x=0;x<SIZE.w;x++){const p=this.screenPoint(x,y);c.save();c.translate(p.x,p.y);c.rotate(Math.floor(hash(x,y)*4)*Math.PI/2);this.atlas(world<3?'floor':'expansion-floor',world<3?world:world-3,world<3?3:2,world<3?1:2,0,0,t+.5,t+.5,c);c.fillStyle=`rgba(5,13,19,${.05+hash(x+2,y)*.16})`;c.fillRect(-t/2,-t/2,t,t);c.strokeStyle='#131c222a';c.lineWidth=.6;c.strokeRect(-t/2,-t/2,t,t);c.restore();}
    c.strokeStyle=WORLDS[world].accent+'88';c.lineWidth=2;c.strokeRect(this.left-3,this.top-3,t*SIZE.w+6,t*SIZE.h+6);this.floor=board;
  }
  drawGate(g,t){if(g.mode==='versus'||g.grid[g.exit.y][g.exit.x]!==0)return;const c=this.ctx,p=this.screenPoint(g.exit.x,g.exit.y),open=!g.enemies.length,col=open?'#c0ffe4':'#728278';this.glow(p.x,p.y,t*.9,col,open?.5:.12);c.save();c.translate(p.x,p.y);c.rotate(this.reduced?0:this.clock*.3);for(let i=0;i<8;i++){c.rotate(TAU/8);c.fillStyle=open?'#caf4bba8':'#6e917166';c.beginPath();c.ellipse(t*.22,0,t*.2,t*.09,0,0,TAU);c.fill();}this.circle(0,0,t*.28,'#caffd9',1.5);c.restore();this.circle(p.x,p.y,t*.13,open?'#ecffd5':'#435850');}
  drawHazards(g,world,t){
    const c=this.ctx,colors={root:'#bcf39f',sand:'#ffd075',star:'#dfbaff',chill:'#a7edff',ice:'#a7edff',lava:'#ffab55',water:'#74efe1',current:'#9afff1',electric:'#a6d7ff'};
    for(const h of g.hazards||[]){const p=this.screenPoint(h.x,h.y),col=colors[h.kind],warning=h.delay>0;c.save();
      c.fillStyle=col+(warning?'24':'55');c.fillRect(p.x-t*.46,p.y-t*.46,t*.92,t*.92);c.strokeStyle=col;c.lineWidth=warning?1.5:2.5;c.strokeRect(p.x-t*.44,p.y-t*.44,t*.88,t*.88);
      if(warning){this.circle(p.x,p.y,t*.3,col+'88',1);c.beginPath();c.lineWidth=3;c.arc(p.x,p.y,t*.31,-Math.PI/2,-Math.PI/2+TAU*clamp(1-h.delay/h.warning));c.stroke();c.fillStyle=col;c.font=`bold ${t*.28}px DM,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(h.damage?'!':h.kind==='current'?(h.dx>0?'→':'←'):'❄',p.x,p.y);}
      else if(h.kind==='current'){c.font=`${t*.52}px DM,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(h.dx>0?'→':'←',p.x,p.y);}
      else if(h.kind==='chill'){this.glow(p.x,p.y,t*.45,col,.24);c.font=`${t*.48}px serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText('❄',p.x,p.y);}
      else{this.glow(p.x,p.y,t*.7,col,.4);if(world>=3)this.atlas('enemies-'+WORLDS[world].id,3,2,2,p.x,p.y,t*.96);else{this.circle(p.x,p.y,t*.3,col+'cc');this.circle(p.x,p.y,t*.17,'#fff4d6');}}
      c.restore();
    }
  }
  drawWeather(g,world,t){
    const c=this.ctx,w=this.width,h=this.height,active=g.weather?.active,time=this.clock;if(!active&&world<3)return;c.save();
    const intensity=active?1:.25;
    if(world===3){const a=c.createLinearGradient(0,0,w,h*.3);a.addColorStop(0,'#43e1c000');a.addColorStop(.45,`rgba(66,235,191,${.13*intensity})`);a.addColorStop(.75,`rgba(139,110,255,${.1*intensity})`);a.addColorStop(1,'#438fff00');c.fillStyle=a;c.fillRect(0,0,w,h);}
    if(world===5){for(let i=0;i<5;i++){const x=(.15+i*.19)*w+Math.sin(time*.4+i)*t;c.save();c.translate(x,0);c.rotate(-.2);const beam=c.createLinearGradient(0,0,0,h);beam.addColorStop(0,'#a1fff914');beam.addColorStop(1,'#6cece700');c.fillStyle=beam;c.fillRect(0,0,t*.6,h*1.3);c.restore();}}
    if(this.reduced){c.restore();return;}
    const count=active?64:18;
    for(let i=0;i<count;i++){const v=hash(i,world+20),speed=world===6?145:world===3?35:12;let x=(hash(i,2)*w+time*(world===3?16:world===6?-45:5)+w*100)%w,y=(hash(i,5)*h+time*speed*(world===4||world===5?-1:1)+h*100)%h;
      c.globalAlpha=(.2+v*.4)*intensity;
      if(world===6){c.strokeStyle='#b1d9ff';c.lineWidth=.8;c.beginPath();c.moveTo(x,y);c.lineTo(x-4,y+12);c.stroke();}
      else if(world===5){this.circle(x,y,1.5+v*3,'#b2fff3',.8);}
      else{c.fillStyle=world===4?'#ffb269':world===3?'#e3fbff':world===2?'#d0c0ff':world===1?'#edd0a4':'#e6ec99';c.beginPath();c.ellipse(x,y,world===3?1+v*1.5:1.5,world===4?3:1.5,world===4?-.4:0,0,TAU);c.fill();}
    }
    c.restore();
  }
  render(now,dt=0,{paused=false,lobby=false}={}){
    const c=this.ctx,g=this.game,w=this.width,h=this.height,t=this.tile;c.setTransform(this.dpr,0,0,this.dpr,0,0);c.fillStyle='#081b20';c.fillRect(0,0,w,h);if(!g||!this.loaded||t<=0)return;
    const step=paused?0:Math.min(dt,.05);this.clock+=step;const time=this.clock,world=STAGES[g.stage].world;
    const bg=this.assets['world-'+WORLDS[world].id],scale=Math.max(w/bg.width,h/bg.height);c.drawImage(bg,(w-bg.width*scale)/2,(h-bg.height*scale)/2,bg.width*scale,bg.height*scale);
    if(!this.floor)this.makeFloor(world);c.save();this.shake=Math.max(0,this.shake-step);if(this.shake&&!this.reduced)c.translate(Math.sin(time*79)*this.shake*t*.25,Math.cos(time*61)*this.shake*t*.18);c.drawImage(this.floor,0,0,w,h);
    for(const s of this.scorches){s.life-=step;const p=this.screenPoint(s.x,s.y);this.glow(p.x,p.y,t*.48,'#080b11',clamp(s.life/3)*.75);}this.scorches=this.scorches.filter(s=>s.life>0);this.drawGate(g,t);this.drawHazards(g,world,t);
    if(g.mode==='versus'&&g.time<36){const ring=Math.min(4,Math.max(1,1+Math.floor((36-g.time)/6)));for(let y=1;y<10;y++)for(let x=1;x<12;x++)if(g.tile(x,y)===0&&(x<=ring||x>=12-ring||y<=ring||y>=10-ring)){const p=this.screenPoint(x,y);c.fillStyle=`rgba(247,57,86,${this.reduced?.42:.25+Math.sin(time*6)*.12})`;c.fillRect(p.x-t*.48,p.y-t*.48,t*.96,t*.96);c.strokeStyle='#ff9b9b';c.lineWidth=1;c.strokeRect(p.x-t*.4,p.y-t*.4,t*.8,t*.8);}}
    for(const it of g.items){if(it.born>g.elapsed)continue;const p=this.screenPoint(it.x,it.y),bounce=this.reduced?0:Math.sin(time*3+it.x)*t*.035;this.glow(p.x,p.y,t*.6,POWERUPS[it.type].color,.24);this.circle(p.x,p.y+t*.28,t*.24,'#0005');this.atlas('powerups',powerupNames.indexOf(it.type),4,2,p.x,p.y+bounce,t*.94);}
    const things=[];
    for(let y=0;y<SIZE.h;y++)for(let x=0;x<SIZE.w;x++)if(g.grid[y][x])things.push({kind:'block',x,y,tile:g.grid[y][x]});
    for(const b of g.bombs)things.push({kind:'bomb',x:b.x,y:b.y,data:b});
    for(const e of [...g.enemies,...g.players.filter(p=>p.alive)]){const f=clamp(1-e.cooldown/e.duration);things.push({kind:typeof e.id==='number'?'hero':'enemy',x:e.fromX+(e.x-e.fromX)*f,y:e.fromY+(e.y-e.fromY)*f,data:e});}
    things.sort((a,b)=>a.y-b.y||(a.kind==='block'?-1:1));
    for(const thing of things){const p=this.screenPoint(thing.x,thing.y),e=thing.data;
      if(thing.kind==='block'){this.atlas(world<3?'props':'expansion-props',(world<3?world:world-3)+(thing.tile===2?(world<3?3:4):0),world<3?3:4,2,p.x,p.y-t*.04,t*1.15,t*1.1);continue;}
      if(thing.kind==='bomb'){const danger=e.owner<0?'#ff6678':e.remote?'#cf9dff':'#f7d28a',pulse=this.reduced?1:1+Math.sin(time*(e.fuse<1?28:10))*(e.fuse<1?.06:.02);this.glow(p.x,p.y,t*.55,danger,.25);this.atlas('creatures',7,4,2,p.x,p.y-t*.02,t*.83*pulse);c.strokeStyle=danger;c.lineWidth=Math.max(2,t*.045);c.beginPath();c.arc(p.x,p.y,t*.35,-Math.PI/2,-Math.PI/2+TAU*clamp(e.fuse/(e.remote?7:2.5)));c.stroke();this.glow(p.x+t*.14,p.y-t*.29,t*.21,'#ffcf69',.9);continue;}
      const hero=thing.kind==='hero',bob=this.reduced?0:Math.sin(time*(e.cooldown>0?17:3)+thing.x)*t*(e.cooldown>0?.025:.012);
      c.save();if(e.invincible>0&&!this.reduced)c.globalAlpha=.65+.35*Math.abs(Math.sin(time*14));
      if(hero){const color=e.id?'#ffc387':'#adffe0';this.glow(p.x,p.y,t*.48,color,.2);c.save();c.translate(p.x,p.y+t*.26);c.scale(1,.48);this.circle(0,0,t*.31,color,Math.max(2,t*.035));c.restore();const frame=e.cooldown>0&&!this.reduced&&Math.sin(time*18)>0?1:0;this.atlas(e.character,(facing[e.facing]??0)+frame*4,4,2,p.x,p.y-t*.07+bob,t*1.02);c.fillStyle=color;c.beginPath();c.moveTo(p.x,p.y-t*.48);c.lineTo(p.x-t*.055,p.y-t*.57);c.lineTo(p.x+t*.055,p.y-t*.57);c.fill();c.font=`bold ${Math.max(9,t*.18)}px DM, sans-serif`;c.textAlign='center';c.fillText(String(e.id+1),p.x,p.y-t*.61);
        if(e.shield){const grad=c.createRadialGradient(p.x-t*.15,p.y-t*.2,t*.02,p.x,p.y,t*.44);grad.addColorStop(0,'#bcefff35');grad.addColorStop(.8,'#a6dfff05');grad.addColorStop(1,'#a6dfff65');this.circle(p.x,p.y,t*.46,grad);this.circle(p.x,p.y,t*.46,'#a6e8ffcc',1.4);}
      }else{const boss=e.kind==='guardian',index=boss?(world<3?4+world:2):(world<3?['slime','hunter','ghost','bomber'].indexOf(e.kind):WORLDS[world].enemies.indexOf(e.kind));
        if(boss){this.glow(p.x,p.y,t*.95,e.enraged?'#ff665a':WORLDS[world].accent,.25);this.circle(p.x,p.y,t*.4,e.enraged?'#ff9d7f':'#ffe0a9',2);}
        this.atlas(world<3?'creatures':'enemies-'+WORLDS[world].id,Math.max(0,index),world<3?4:2,2,p.x,p.y-t*(boss?.15:.025)+bob,t*(boss?1.65:.94));
        if(!boss&&e.maxHp>1)for(let n=0;n<e.maxHp;n++)this.circle(p.x+(n-.5)*t*.14,p.y-t*.46,t*.032,n<e.hp?'#ffda9e':'#493d4a');}
      c.restore();
    }
    // Exact simulation cells determine the hot core; only soft light spills beyond it.
    const occupied=new Set(g.flames.map(f=>`${f.x},${f.y}`));
    for(const f of g.flames){const p=this.screenPoint(f.x,f.y),alpha=clamp(f.ttl/.14),frame=Math.min(3,Math.floor((.58-f.ttl)/.145));c.save();this.glow(p.x,p.y,t*.86,'#ff7d27',alpha*.42);c.globalAlpha=alpha;
      for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]])if(occupied.has(`${f.x+dx},${f.y+dy}`)){c.save();c.translate(p.x+dx*t*.3,p.y+dy*t*.3);if(dx)c.rotate(Math.PI/2);this.atlas('flames',4+frame,4,2,0,0,t*.95,t*.95);c.restore();}
      this.atlas('flames',frame,4,2,p.x,p.y,t*.9);c.restore();}
    for(const r of this.ripples){r.life-=step;const p=this.screenPoint(r.x,r.y);c.save();c.globalAlpha=clamp(r.life/r.max);this.circle(p.x,p.y,t*(.25+(1-r.life/r.max)*1.1),r.color,t*.035);c.restore();}this.ripples=this.ripples.filter(r=>r.life>0);
    if(!this.reduced){for(const v of this.particles){v.life-=step;v.x+=v.vx*step;v.y+=v.vy*step;v.vy+=step*2;const p=this.screenPoint(v.x,v.y);c.save();c.globalAlpha=clamp(v.life/.3);c.translate(p.x,p.y);c.rotate(v.spin+time*3);c.fillStyle=v.color;if(v.wood)c.fillRect(-t*v.size,-t*v.size/2,t*v.size*2,t*v.size);else{c.beginPath();c.ellipse(0,0,t*v.size,t*v.size*.45,0,0,TAU);c.fill();}c.restore();}this.particles=this.particles.filter(v=>v.life>0);
      // Sparse fireflies remain outside the walkable routes.
      for(let i=0;i<16;i++){const x=this.left+(i%2?SIZE.w+.18:-.18)*t+Math.sin(time*.4+i)*t*.12,y=this.top+hash(i,12)*SIZE.h*t+Math.sin(time*.7+i)*t*.2;this.glow(x,y,t*.12,WORLDS[world].accent,.45+.25*Math.sin(time+i));}}
    c.restore();this.drawWeather(g,world,t);this.frames++;
  }
  dispose(){this.observer.disconnect();this.particles=[];}
}
