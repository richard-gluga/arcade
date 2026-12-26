import {captainOf} from './captains.js';
import {paintCaptainHull,paintCaptainPower} from './captain-effects.js';
import {InteriorDeck} from './interior.js';
import {machine,scanProbe,enemyField} from './flight-effects.js';
import {guided} from './tutorial.js';
import { UniverseScene } from './universe.js';
import { paintScene, paintSprite, destinationArt } from './art.js';
import { SYSTEMS, ENEMIES } from './content.js';
import { has, efficiency, maxHull } from './core.js';
const TAU=Math.PI*2;
const SHIP_STAGE=s=>[0,4,12,26,40].filter(n=>s.tech.length>=n).length-1;
const exteriorRooms={reactor:[480,240],engines:[220,240],shields:[625,285],weapons:[660,135],lab:[400,150],sensors:[748,235],support:[395,340],workshop:[570,340]};
export class Renderer {
  constructor(canvas){this.interior=new InteriorDeck();this.universe=new UniverseScene();this.canvas=canvas;this.ctx=canvas.getContext('2d');this.w=0;this.h=0;this.selected='reactor';this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;this.hitAreas=[];this.cutaway=false;this.effects=[];this.background=new Image();this.background.src=new URL('./assets/nebula.webp',import.meta.url).href;this.evolution=new Image();this.evolution.src=new URL('./assets/ship-evolution.webp',import.meta.url).href;this.sprite=new Image();this.sprite.src=new URL('./assets/peregrine.webp',import.meta.url).href;}
  resize(){const r=this.canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(r.width===this.w&&r.height===this.h)return;this.w=r.width;this.h=r.height;this.canvas.width=Math.round(this.w*d);this.canvas.height=Math.round(this.h*d);this.ctx.setTransform(d,0,0,d,0,0);}
  at(x,y){return this.hitAreas.find(a=>x>=a.x&&x<=a.x+a.w&&y>=a.y&&y<=a.y+a.h)?.id;}
  effect(type,data){this.universe.queue(type,data);if(['victory','discovery','arrival','missile','sector','salvage','research','ability','treasure','streak'].includes(type)){this.effects.push({type,data,start:this.universe.time});this.effects=this.effects.slice(-8);}}
  draw(s,time,running=true,rate=1){this.resize();this.universe.update(s,time,running,this.reduced,rate);time=this.universe.time;const c=this.ctx,w=this.w,h=this.h;if(!w||!h)return;
    if(this.reduced)time=0;
    c.clearRect(0,0,w,h);c.fillStyle='#060c1d';c.fillRect(0,0,w,h);
    if(this.background.complete&&this.background.naturalWidth){const fit=Math.max(w/this.background.width,h/this.background.height),bw=this.background.width*fit,bh=this.background.height*fit;c.globalAlpha=.86;c.drawImage(this.background,(w-bw)/2,(h-bh)/2,bw,bh);c.globalAlpha=1;}
    const shade=c.createLinearGradient(0,0,0,h);shade.addColorStop(0,'#060d2130');shade.addColorStop(.5,'#060d2100');shade.addColorStop(1,'#060d21cc');c.fillStyle=shade;c.fillRect(0,0,w,h);
    this.universe.background(c,w,h,s);
    const portrait=w<600,short=h<340,combat=!!s?.encounter;
    const cruise=Math.min(1,this.universe.speed/2),operating=!!s?.deck?.site||this.commandMode==='routes',deckMode=['crew','power','build'].includes(this.commandMode);
    const shake=this.reduced?0:(s.hit||0)*Math.sin(time*38)*2.5;
    const player={x:w*((short?(deckMode?.72:.28):operating&&!deckMode?.33:combat?.34:.43)-cruise*.035)+shake,y:h*(portrait?(guided(s)?.48:deckMode?.34:combat?.35:.46):short?(deckMode?.30:.50):.46)};
    const object={x:w*(portrait?.79:.80),y:h*(combat?(portrait?(guided(s)?.40:.26):short?.32:.34):(portrait?.37:short?.44:.57))};
    const size=Math.min(portrait?w/930:w/1100,(h-(portrait?185:short?40:140))/480)*(short?.88:portrait?1.04:.81);
    let scale=Math.max(.18,size)*(1-cruise*.085)*(operating&&!deckMode?.80:1);
    if(this.cutaway&&!combat&&!guided(s)&&!short){player.x=w*.48;player.y=h*(portrait?.45:.47);scale=Math.min(w/(portrait?780:1000),(h-(portrait?230:155))/480);}
    if(this.cutaway&&!combat&&!guided(s)&&short){player.x=w*.50;player.y=h*.43;}
    const ox=player.x-460*scale,oy=player.y-230*scale+(this.reduced?0:Math.sin(time*.6)*5);
    if(!s?.travel||combat){if(combat)this.enemy(s,object.x,object.y,Math.min(portrait?50:110,h*.20),time);else this.destination(s,object.x,object.y,Math.min(portrait?39:74,h*.16),time);}
    c.save();c.translate(ox,oy);c.scale(scale,scale);this.hitAreas=[];
    if(this.cutaway)this.ship(s,time,ox,oy,scale);else{this.exterior(s,time);for(const [id,[x,y]] of Object.entries(exteriorRooms)){const sz=Math.max(36,75*scale);this.hitAreas.push({id,x:ox+x*scale-sz/2,y:oy+y*scale-sz/2,w:sz,h:sz});}this.hitAreas.push({id:'ship',x:ox+150*scale,y:oy+40*scale,w:680*scale,h:390*scale});}
    paintCaptainHull(c,s);c.restore();
    this.geometry={w,h,player,object,scale,ox,oy,portrait,short,rooms:Object.fromEntries(Object.entries(SYSTEMS).map(([id,r])=>{const [x,y]=this.cutaway?[r.x+r.w/2,r.y+r.h/2]:exteriorRooms[id];return[id,{x:ox+x*scale,y:oy+y*scale}];}))};
    if(s?.job){const progress=1-s.job.remaining/s.job.total;for(let i=0;i<3;i++){const t=(time*.12+i/3)%1,x=player.x+(object.x-player.x)*t,y=player.y+(object.y-player.y)*t+Math.sin(t*Math.PI)*40;c.save();c.translate(x,y);c.rotate(Math.atan2(object.y-player.y,object.x-player.x));c.fillStyle='#8df5d6';c.shadowColor='#8df5d6';c.shadowBlur=10;machine(c,'probe:survey',{x:0,y:0},portrait?27:38,0,time);c.restore();}c.strokeStyle='#98f3d9';c.lineWidth=2;c.beginPath();c.arc(object.x,object.y,Math.min(portrait?39:74,h*.16)+12,-Math.PI/2,-Math.PI/2+TAU*progress);c.stroke();}
    this.universe.foreground(c,w,h,s,player,object,scale);
    paintCaptainPower(c,s,this.geometry,time,this.reduced);
    const now=this.universe.time;this.effects=this.effects.filter(e=>now-e.start<2.5);
    const sweep=18-s.ops.cooldowns.pulse;if(sweep>=0&&sweep<5&&s.nodes[s.location].searched)scanProbe(c,player,object,sweep/5,time,portrait?42:58,has(s,'probes'));
    for(const e of this.effects.filter(e=>!['victory','arrival','missile','sector'].includes(e.type)&&!(e.type==='ability'&&e.data?.id==='pulse'))){const t=(now-e.start)/2.5,x=e.type==='victory'?object.x:player.x,y=e.type==='victory'?object.y:player.y,color=e.type==='victory'?'#ffc38d':e.type==='discovery'?'#c6a2ff':'#93efde';c.save();c.globalAlpha=(1-t)*.65;c.strokeStyle=color;c.lineWidth=2;c.shadowColor=color;c.shadowBlur=15;if(!this.reduced){c.beginPath();c.arc(x,y,20+t*130,0,TAU);c.stroke();for(let i=0;i<24;i++){const a=i*2.399;c.fillStyle=color;c.fillRect(x+Math.cos(a)*t*190,y+Math.sin(a)*t*120,3,3);}}c.restore();}
  }

  exterior(s,time){const c=this.ctx;
    // Layered metal hull, inset plating, bridge glass and luminous engine nozzles.
    for(const y of [104,365]){const drive=s?efficiency(s,'engines'):1;if(drive<=0)continue;const len=((95+Math.min(3,this.universe.speed)*72)*(s?.ops.boost>0?1.7:1)*Math.min(1.3,drive))+(Math.sin(time*14+y)*12),g=c.createLinearGradient(160,y,160-len,y);g.addColorStop(0,'#e5ffff');g.addColorStop(.15,'#79dcffbb');g.addColorStop(1,'#45a2ff00');c.fillStyle=g;c.beginPath();c.ellipse(155-len/2,y,len/2,22,0,0,TAU);c.fill();for(let i=0;i<5;i++){c.fillStyle='#b5f7ff';c.globalAlpha=.4-i*.06;c.fillRect(157-i*13,y-4-i*2,5,8+i*4);}c.globalAlpha=1;}
    if(s?.shield>2){c.save();c.strokeStyle='#9ddfff40';c.fillStyle='#85d7ff06';c.shadowColor='#68c6ff';c.shadowBlur=16;c.lineWidth=s.hit>0?4:1;c.beginPath();c.ellipse(458,233,376,232,0,0,TAU);c.fill();c.stroke();c.restore();}
    if(this.sprite.complete&&this.sprite.naturalWidth){const stage=s?SHIP_STAGE(s):0;if(stage&&this.evolution.complete&&this.evolution.naturalWidth){const rects=[[0,0,768,480],[768,0,768,480],[0,480,768,544],[768,456,768,568]],r=rects[stage-1],growth=.92+stage*.04;c.drawImage(this.evolution,...r,495-370*growth,237-227.5*growth,740*growth,455*growth);}else c.drawImage(this.sprite,125,10,740,455);c.save();c.globalCompositeOperation='screen';c.globalAlpha=(.15+Math.sin(time*2)*.06)*(s?efficiency(s,'reactor'):1);const glow=c.createRadialGradient(501,241,1,501,241,29);glow.addColorStop(0,'#b7fff3');glow.addColorStop(1,'#6afbe100');c.fillStyle=glow;c.fillRect(470,210,62,62);c.restore();this.upgrades(s,time);return;}
    const hull=[[152,183],[238,176],[281,40],[420,15],[592,54],[625,105],[741,137],[846,228],[752,288],[628,313],[590,407],[430,449],[286,413],[240,303],[152,291]];
    c.save();c.shadowBlur=40;c.shadowOffsetY=22;c.shadowColor='#000c';this.poly(hull,'#7b9fac','#a2d2de',2);c.restore();
    const metal=c.createLinearGradient(220,45,630,410);metal.addColorStop(0,'#e0f0e7');metal.addColorStop(.4,'#8aafb9');metal.addColorStop(1,'#305267');this.poly([[242,182],[286,49],[422,27],[585,63],[622,117],[727,148],[821,225],[740,278],[617,302],[583,396],[428,437],[294,402],[249,295]],metal,'#d8f5ed70',2);
    this.poly([[420,27],[585,63],[622,117],[727,148],[821,225],[739,231],[626,173],[481,118]],'#c6dfd9','#e8ffff50');
    this.poly([[249,295],[294,402],[428,437],[583,396],[617,302],[539,334],[379,349],[329,281]],'#315567','#96bdc5');
    this.poly([[294,402],[428,437],[583,396],[578,379],[431,412],[305,381]],'#5b8192','#6d9daa');
    this.poly([[286,49],[421,27],[481,118],[389,147],[261,149]],'#a9c9c9','#e1eee780');
    this.poly([[306,62],[413,43],[430,66],[325,91],[299,139],[282,138]],'#446f7f','#678c99');
    this.poly([[395,154],[496,133],[593,164],[632,229],[583,302],[467,325],[378,288],[356,224]],'#263e54','#91bacb',2);
    this.poly([[411,169],[492,152],[573,179],[599,227],[563,279],[473,303],[404,275],[379,224]],'#42687b','#79a4b6');
    const reactor=c.createRadialGradient(490,223,2,490,223,49);reactor.addColorStop(0,'#d8fff2');reactor.addColorStop(.2,'#6cf4d2');reactor.addColorStop(.5,'#2c9e9b');reactor.addColorStop(1,'#183b50');c.fillStyle=reactor;c.beginPath();c.arc(490,223,45,0,TAU);c.fill();c.strokeStyle='#a3e8dc';c.lineWidth=3;c.beginPath();c.arc(490,223,49,0,TAU);c.stroke();for(let i=0;i<8;i++){const a=i*TAU/8+time*.04;c.strokeStyle='#153144';c.lineWidth=6;c.beginPath();c.moveTo(490+Math.cos(a)*25,223+Math.sin(a)*25);c.lineTo(490+Math.cos(a)*40,223+Math.sin(a)*40);c.stroke();}
    // Angular blue bridge glazing and paired articulated batteries.
    this.poly([[654,169],[716,181],[762,218],[715,240],[648,218]],'#173c5c','#8ee7f1',2);this.poly([[664,174],[714,187],[749,216],[715,224],[659,205]],'#3aa8bf','#68d7df');c.strokeStyle='#a4f6e4';c.lineWidth=2;c.beginPath();c.moveTo(692,181);c.lineTo(692,218);c.moveTo(717,191);c.lineTo(718,224);c.stroke();
    for(const [x,y] of [[550,94],[555,348]]){this.box(x-30,y-14,70,28,9,'#31516a','#94b8c7',2);this.box(x+13,y-6,74,12,4,'#849fa7','#b4d9d8');c.fillStyle='#ffccaa';c.fillRect(x+79,y-7,7,14);c.fillStyle='#416376';c.beginPath();c.arc(x,y,16,0,TAU);c.fill();}
    for(const y of [142,323]){this.poly([[156,y-31],[259,y-32],[280,y-15],[264,y+32],[158,y+28]],'#314e63','#aac9ce',2);for(let i=0;i<6;i++){c.fillStyle=i%2?'#668e9b':'#233f55';c.fillRect(175+i*12,y-25,7,49);}c.save();c.shadowColor='#82e5ff';c.shadowBlur=18;c.fillStyle='#a4f6ff';c.fillRect(158,y-19,6,38);c.restore();}
    // Tiny hull seams, maintenance panels, warning stripes and portholes establish scale.
    c.lineWidth=1.4;c.strokeStyle='#25465b88';for(const [x,y,dx,dy] of [[310,121,58,-16],[326,316,50,22],[520,68,25,50],[640,256,58,0],[310,73,24,0],[450,379,85,-23]]){c.beginPath();c.moveTo(x,y);c.lineTo(x+dx,y+dy);c.stroke();}
    for(let i=0;i<5;i++){this.box(326+i*15,103-i*3,9,17,2,'#254257','#537889');c.fillStyle='#d5f8e8';c.fillRect(329+i*15,105-i*3,3,6);this.box(350+i*17,361+i*2,10,18,2,'#1e374b','#577f91');c.fillStyle='#e8d1a5';c.fillRect(353+i*17,364+i*2,4,8);}
    c.strokeStyle='#87e5ce';c.lineWidth=5;c.beginPath();c.moveTo(314,71);c.lineTo(420,49);c.moveTo(327,384);c.lineTo(428,414);c.stroke();this.text((captainOf(s)?.ship||'Peregrine').toUpperCase(),515,354,'#b3c9cc',12);this.text('01',322,237,'#d8eee6',25);
    this.upgrades(s,time);
  }
  upgrades(s,time){if(!s)return;const c=this.ctx;
    // Installed machinery remains readable on every hull form.
    if(has(s,'reinforce')||has(s,'alloy')){const metal=c.createLinearGradient(0,0,0,16);metal.addColorStop(0,'#dae7df');metal.addColorStop(.3,'#879da6');metal.addColorStop(1,'#20384b');for(const [x,y] of [[350,110],[365,363]]){c.save();c.translate(x,y);c.rotate(y>300?.16:-.16);this.poly([[0,0],[63,-6],[80,7],[66,16],[6,14]],metal,'#d5e3db88');c.strokeStyle='#263b47';c.lineWidth=1;for(let i=0;i<4;i++){c.beginPath();c.moveTo(15+i*13,-1);c.lineTo(20+i*13,12);c.stroke();}c.restore();}}
    if((has(s,'drones')||has(s,'swarmbots'))&&this.sprite.complete&&this.sprite.naturalWidth){for(let i=0;i<3;i++){const a=time*.23+i*.85,x=290+Math.cos(a)*65,y=140+i*95+Math.sin(a)*12;c.save();c.translate(x,y);c.rotate(.12*Math.sin(a));c.shadowColor='#81f9dc';c.shadowBlur=8;machine(c,'drone:repair',{x:0,y:0},36,0,time,{working:true});c.restore();}}
    if(has(s,'habitat')){for(let i=0;i<7;i++){const x=356+i*17,y=359+Math.sin(i*.4)*10;c.save();c.shadowColor='#b5f3ba';c.shadowBlur=5;this.box(x,y,10,4,1,'#9fd6af','#273d42');c.restore();}}
    if(has(s,'biosphere')){const glass=c.createRadialGradient(397,329,2,402,334,23);glass.addColorStop(0,'#ccf7c288');glass.addColorStop(.5,'#4e976a99');glass.addColorStop(1,'#17393199');c.fillStyle=glass;c.strokeStyle='#a4dbc199';c.lineWidth=1.5;c.beginPath();c.arc(402,334,23,0,TAU);c.fill();c.stroke();c.beginPath();c.ellipse(402,334,10,23,0,0,TAU);c.stroke();}
    if(has(s,'lance')){const metal=c.createLinearGradient(0,263,0,278);metal.addColorStop(0,'#c4d9d6');metal.addColorStop(.3,'#6c8c9b');metal.addColorStop(.6,'#213749');metal.addColorStop(1,'#728c94');this.box(753,263,115,11,3,metal,'#b0ced36b');for(let i=0;i<7;i++){c.fillStyle='#20313b';c.fillRect(760+i*13,265,3,7);}c.save();c.shadowBlur=16;c.shadowColor='#dcb3ff';c.fillStyle=efficiency(s,'weapons')>0?'#e0bfff':'#364854';c.fillRect(863,265,6,7);c.restore();}
    if(has(s,'graviton')){c.save();c.strokeStyle='#ca9aff88';c.lineWidth=3;for(const y of [104,365]){c.beginPath();c.ellipse(215,y,37,21,time*.12,0,TAU);c.stroke();}c.restore();}
    if(has(s,'graft')){c.strokeStyle='#a8df9766';c.lineWidth=5;for(let i=0;i<6;i++){c.beginPath();c.moveTo(370+i*44,320);c.quadraticCurveTo(385+i*44,351,364+i*44,373);c.stroke();}}
    for(let i=0;i<s.equipped.length;i++){const x=450+i*27;c.save();c.shadowColor='#ffd587';c.shadowBlur=10;c.fillStyle='#ffe1a7';c.beginPath();c.moveTo(x,330);c.lineTo(x+7,337);c.lineTo(x,344);c.lineTo(x-7,337);c.fill();c.restore();}
    // Hull scars are stable: they grow with damage instead of jumping each frame.
    const wounds=Math.floor((1-s.hull/maxHull(s))*18);
    for(let i=0;i<wounds;i++){const x=310+(i*89)%380,y=100+(i*67)%270;c.save();c.translate(x,y);c.rotate(i*2.399);c.fillStyle='#120e17b8';c.beginPath();c.ellipse(0,0,18+i%4*3,8,0,0,TAU);c.fill();c.strokeStyle='#f4a779aa';c.lineWidth=1.5;c.beginPath();c.moveTo(-19,0);c.lineTo(-5,-4);c.lineTo(3,3);c.lineTo(20,-2);c.stroke();c.restore();}
    for(const [id,[x,y]] of Object.entries(exteriorRooms)){
      const v=s.systems[id],failed=v.health<=12,off=efficiency(s,id)<=0,color=failed?'#ff786a':off?'#607287':v.health<50?'#ffbd72':SYSTEMS[id].color;
      c.save();if(off){c.fillStyle='#040b16b8';c.beginPath();c.ellipse(x,y,37,26,0,0,TAU);c.fill();}
      if(v.health<65){c.fillStyle='#170f20bb';c.beginPath();c.ellipse(x,y,27,18,-.5,0,TAU);c.fill();
        for(let i=0;i<5;i++){const t=this.reduced?.35:(time*.5+i*.2)%1;c.globalAlpha=(1-t)*.65;c.fillStyle=i%2&&v.health<40?'#ff9d4e':'#696575';c.beginPath();c.arc(x+Math.sin(i*2)*t*29,y-t*52,5+t*12,0,TAU);c.fill();}c.globalAlpha=1;}
      c.fillStyle=color;c.shadowColor=color;c.shadowBlur=off?0:9;c.beginPath();c.arc(x,y,failed?5:3,0,TAU);c.fill();c.shadowBlur=0;
      if(failed||this.selected===id){c.strokeStyle=color;c.lineWidth=1.5;c.beginPath();c.arc(x,y,24,0,TAU);c.stroke();this.text(failed?'OFFLINE':SYSTEMS[id].short,x,y+40,color,12);}
      else if(v.health<65){c.fillStyle='#2d293a';c.fillRect(x-19,y+19,38,3);c.fillStyle=color;c.fillRect(x-19,y+19,38*v.health/100,3);}
      c.restore();
    }
    const target=s.hullRepair&&s.hull<maxHull(s)?[435,286]:Object.entries(s.systems).find(([id,v])=>id===s.priority&&v.health<99.9)?exteriorRooms[s.priority]:exteriorRooms[Object.keys(s.systems).find(id=>s.systems[id].health<99.9)];
    if(target&&s.alloy>0&&efficiency(s,'workshop')>0){for(let i=0;i<(has(s,'drones')?3:2);i++){const a=time*1.3+i*TAU/3,x=target[0]+Math.cos(a)*42,y=target[1]+Math.sin(a)*26;c.save();c.strokeStyle='#8ff6d999';c.lineWidth=1.5;c.beginPath();c.moveTo(x,y);c.lineTo(...target);c.stroke();machine(c,'drone:repair',{x,y},28,0,time,{working:true});c.fillStyle='#dbfff1';c.fillRect(target[0]-2,target[1]-2,4,4);c.restore();}}
    if(s.ops.brace>0){c.save();c.strokeStyle='#b1ecffbb';c.lineWidth=4;c.shadowBlur=18;c.shadowColor='#80d9ff';c.beginPath();c.ellipse(480,230,375,222,0,0,TAU);c.stroke();c.restore();}
  }
  destination(s,x,y,r,time){const c=this.ctx,n=s?.nodes[s.location];if(!n)return;c.save();c.translate(x,y);
    if(paintScene(c,destinationArt(n),0,0,r*3)){c.strokeStyle='#b8e4ef30';c.lineWidth=1;c.beginPath();c.ellipse(0,0,r*1.35,r*.5,time*.03,0,TAU);c.stroke();c.restore();return;}
    if(n.type==='anomaly'||n.type==='gate'||n.type==='signal'){const color=n.type==='gate'?'#87e8d8':n.type==='signal'?'#f4ca82':'#c6a2ff';c.shadowColor=color;c.shadowBlur=18;for(let i=0;i<5;i++){c.strokeStyle=color+(i%2?'88':'44');c.lineWidth=i===2?3:1;c.beginPath();c.ellipse(0,0,r*(.55+i*.12),r*(.22+i*.05),time*(i%2?.15:-.1)+i*.7,0,TAU);c.stroke();}const g=c.createRadialGradient(0,0,0,0,0,r*.6);g.addColorStop(0,color+'aa');g.addColorStop(.3,color+'44');g.addColorStop(1,color+'00');c.fillStyle=g;c.beginPath();c.arc(0,0,r*.6,0,TAU);c.fill();if(n.type==='signal'){this.poly([[0,-r*.6],[r*.16,0],[0,r*.6],[-r*.16,0]],'#ffe8b9',color,2);}else{c.fillStyle='#09152a';c.beginPath();c.arc(0,0,r*.18,0,TAU);c.fill();}}
    else if(n.type==='haven'){c.rotate(-.25);c.strokeStyle='#98b7c6';c.lineWidth=r*.1;c.beginPath();c.ellipse(0,0,r,r*.48,0,0,TAU);c.stroke();c.strokeStyle='#65e6c6';c.lineWidth=2;c.beginPath();c.ellipse(0,0,r*1.05,r*.51,0,0,TAU);c.stroke();for(let i=0;i<6;i++){const a=i*TAU/6;c.strokeStyle='#7d9cab';c.lineWidth=r*.05;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*r,Math.sin(a)*r*.48);c.stroke();this.box(Math.cos(a)*r-7,Math.sin(a)*r*.48-6,14,12,2,'#60848d','#aed4d4');}this.box(-r*.22,-r*.33,r*.44,r*.66,5,'#c0d6ce','#e2f5dc');c.fillStyle='#53c9bb';c.fillRect(-r*.12,-r*.15,r*.24,r*.3);}
    else if(n.type==='resource'){for(let i=0;i<7;i++){const a=i*2.399,rr=r*(i===0?.42:.2+(i%3)*.06),xx=Math.cos(a)*r*(i===0?0:.7),yy=Math.sin(a)*r*.55;c.save();c.translate(xx,yy);c.rotate(time*.03+i);const points=Array.from({length:7},(_,j)=>{const rad=rr*(.8+.2*Math.sin(j*7+i));return[Math.cos(j*TAU/7)*rad,Math.sin(j*TAU/7)*rad];});this.poly(points,'#54637a','#a7b6bf',1.5);this.poly([[0,-rr*.7],[rr*.6,0],[0,rr*.7],[-rr*.3,0]],'#aa987d','#c7b39a');c.restore();}}
    else if(n.type==='salvage'){c.rotate(.4);this.poly([[-r,-r*.3],[-r*.3,-r*.55],[r*.4,-r*.4],[r*.8,0],[r*.1,r*.4],[-r*.3,r*.1]],'#3f506c','#91a1b4',2);for(let i=0;i<6;i++){c.fillStyle='#6c7d8f';c.fillRect(r*(.5+i*.1),Math.sin(i*7)*r*.5,5+i,5);}}
    c.restore();
  }
  enemy(s,x,y,r,time){const c=this.ctx,e=s.encounter,t=ENEMIES[e.kind];c.save();c.translate(x,y);c.rotate(-.2);c.shadowBlur=20;c.shadowColor=t.color+'66';
    c.scale(-1,1);const spriteReady=paintSprite(c,'enemy:'+e.kind,0,0,r*2.6);c.scale(-1,1);if(spriteReady){}
    else if(e.kind==='swarm'){for(let i=0;i<7;i++){const a=i*2.399+time*.09,xx=Math.cos(a)*r*.65,yy=Math.sin(a)*r*.55;this.poly([[xx-18,yy],[xx,yy-14],[xx+21,yy],[xx,yy+14]],'#5a416f',t.color,2);c.fillStyle='#f0daff';c.fillRect(xx-4,yy-3,8,6);}}
    else if(e.kind==='leech'){for(let i=0;i<7;i++){const a=i*TAU/7;c.strokeStyle=t.color;c.lineWidth=4;c.beginPath();c.moveTo(Math.cos(a)*r*.3,Math.sin(a)*r*.3);c.quadraticCurveTo(Math.cos(a+.4)*r*.9,Math.sin(a+.4)*r*.9,Math.cos(a+.2+Math.sin(time+i)*.1)*r,Math.sin(a+.2)*r);c.stroke();}const g=c.createRadialGradient(-r*.1,-r*.1,0,0,0,r*.5);g.addColorStop(0,'#ccf9a5');g.addColorStop(1,'#2a6354');c.fillStyle=g;c.beginPath();c.ellipse(0,0,r*.55,r*.4,-.3,0,TAU);c.fill();}
    else{const angular=e.kind==='wraith'||e.kind==='sentinel';this.poly(angular?[[-r,0],[r*.1,-r*.8],[r*.8,-r*.45],[r*.35,0],[r*.8,r*.45],[r*.1,r*.8]]:[[-r,0],[-r*.2,-r*.5],[r*.65,-r*.7],[r*.3,-r*.16],[r*.9,0],[r*.3,r*.16],[r*.65,r*.7],[-r*.2,r*.5]],'#3d4264',t.color,2);this.poly([[-r*.7,0],[r*.1,-r*.26],[r*.5,0],[r*.1,r*.26]],'#645172',t.color,2);c.fillStyle=t.color;c.beginPath();c.arc(0,0,r*.12,0,TAU);c.fill();if(e.kind==='titan'){c.strokeStyle=t.color;c.lineWidth=7;c.beginPath();c.arc(r*.1,0,r*.8,-1.3,1.3);c.stroke();}}
    c.restore();enemyField(c,e,x,y,r,time);c.save();c.textAlign='center';c.font='10px DM,system-ui';c.fillStyle=t.color;c.fillText(t.name,x,y-r-23);c.fillStyle='#121d35';c.fillRect(x-45,y-r-16,90,4);c.fillStyle=t.color;c.fillRect(x-45,y-r-16,90*Math.max(0,e.hp/e.maxHp),4);if(e.shield>0){c.fillStyle='#91bcff';c.fillRect(x-45,y-r-9,90*Math.min(1,e.shield/Math.max(1,t.shield)),2);}c.restore();
  }
  ship(s,time,ox,oy,scale){
    this.interior.speed=this.universe.speed;this.interior.draw(this.ctx,s,time,this.selected);
    for(const [id,r]of Object.entries(SYSTEMS))this.hitAreas.push({id,x:ox+r.x*scale,y:oy+r.y*scale,w:r.w*scale,h:r.h*scale});
  }
  box(x,y,w,h,r,fill,stroke,lw=1){const c=this.ctx;c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}}
  poly(points,fill,stroke,lw=1){const c=this.ctx;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}
  text(text,x,y,color,size){const c=this.ctx;c.textAlign='center';c.font=`${size}px ui-monospace,monospace`;c.fillStyle=color;c.fillText(text,x,y);}
}
