import {capitalBase,capitalHead} from './render-capital-art.js';
import {invasionHull} from './render-invasion.js';
import {WEAPONS,ENEMIES,seeded} from './core.js';
const TAU=Math.PI*2;
export const path=(c,points)=>{c.beginPath();for(let i=0;i<points.length;i++)i?c.lineTo(...points[i]):c.moveTo(...points[i]);c.closePath();};
export const cut=(x,y,w,h,n=3)=>[[x+n,y],[x+w-n,y],[x+w,y+n],[x+w,y+h-n],[x+w-n,y+h],[x+n,y+h],[x,y+h-n],[x,y+n]];
export function metal(c,points,{top='#a1b3c1',mid='#526b7e',bottom='#1c3042',depth=3,edge='#a5c2d0'}={}){
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),left=Math.min(...xs),right=Math.max(...xs),up=Math.min(...ys),down=Math.max(...ys);
 c.save();c.translate(1.5,depth);path(c,points);c.fillStyle='#050d17';c.fill();c.restore();
 const g=c.createLinearGradient(left,up,right,down);g.addColorStop(0,top);g.addColorStop(.28,mid);g.addColorStop(.76,bottom);g.addColorStop(1,'#111f2b');path(c,points);c.fillStyle=g;c.fill();c.strokeStyle='#07111c';c.lineWidth=1;c.stroke();
 c.save();c.clip();c.beginPath();c.moveTo(left,up+.7);c.lineTo(right,up+.7);c.moveTo(left+.7,up);c.lineTo(left+.7,down);c.strokeStyle=edge;c.lineWidth=1.1;c.stroke();c.restore();
}
export function vent(c,x,y,w,h,color='#07131d'){
 c.fillStyle=color;c.fillRect(x,y,w,h);c.fillStyle='#7993a24d';for(let j=2;j<h;j+=3)c.fillRect(x+1,y+j,w-2,.7);
}
export function light(c,x,y,w,h,color){c.fillStyle='#07121c';c.fillRect(x-1,y-1,w+2,h+2);c.fillStyle=color;c.fillRect(x,y,w,h);c.fillStyle='#edffff';c.globalAlpha=.65;c.fillRect(x,y,w,Math.min(h,1));c.globalAlpha=1;}
function sprite(size,paint,density=3){const canvas=document.createElement('canvas');canvas.width=canvas.height=size*density;const c=canvas.getContext('2d');c.scale(density,density);c.translate(size/2,size/2);paint(c);return {canvas,size};}
function cylinder(c,x,y,w,h,color='#9babb5'){
 const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'#0e1b28');g.addColorStop(.28,color);g.addColorStop(.48,'#c7d3d9');g.addColorStop(.67,'#586b78');g.addColorStop(1,'#192c3b');c.fillStyle=g;c.fillRect(x,y,w,h);c.strokeStyle='#07111c';c.lineWidth=.8;c.strokeRect(x,y,w,h);for(let yy=y+4;yy<y+h;yy+=5){c.fillStyle='#07111c90';c.fillRect(x,yy,w,1);}
}
function ring(c,r,color='#849eaf',width=2){c.strokeStyle='#07101a';c.lineWidth=width+2;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();c.strokeStyle=color;c.lineWidth=width;c.stroke();}
export class ArtBank {
 constructor(){this.cache=new Map();this.portraits=new Map();this.glows=new Map();}
 get(key,size,paint){if(!this.cache.has(key))this.cache.set(key,sprite(size,paint));return this.cache.get(key);}
 tile(mask,variant=0){return this.get(`tile:${mask}:${variant}`,76,c=>{
  // The dark underframe joins modules into a single continuous vessel.
  metal(c,cut(-27,-26,54,57,7),{top:'#485968',mid:'#263c4d',bottom:'#0b1c2b',depth:5});
  for(const [bit,x,y,w,h]of [[1,-14,-29,28,11],[2,20,-13,11,28],[4,-14,20,28,11],[8,-30,-13,11,28]])if(mask&bit){c.fillStyle='#314a5a';c.fillRect(x,y,w,h);c.fillStyle='#6c8693';c.fillRect(x,y,w,1);}
  metal(c,cut(-23,-24,46,46,5),{top:'#95aab6',mid:'#617b8a',bottom:'#2b4252',depth:2});
  metal(c,cut(-18,-20,36,37,5),{top:'#435d70',mid:'#253e51',bottom:'#142b3d',depth:1,edge:'#7893a3'});
  c.strokeStyle='#a1bac733';c.lineWidth=.6;path(c,cut(-15,-17,30,30,4));c.stroke();
  for(const [x,y]of [[-20,-18],[20,-18],[-20,18],[20,18]]){c.fillStyle='#07111c';c.beginPath();c.arc(x,y,1.5,0,TAU);c.fill();c.fillStyle='#a4b5bc';c.fillRect(x-.7,y-1,1.1,1.4);}
  for(const [bit,angle]of [[1,0],[2,Math.PI/2],[4,Math.PI],[8,-Math.PI/2]])if(!(mask&bit)){c.save();c.rotate(angle);metal(c,[[-22,-26],[22,-26],[18,-30],[-18,-30]],{top:'#b3c0bd',mid:'#788993',bottom:'#344454',depth:2});vent(c,-10,-25,20,4);light(c,-19,-28,5,1,'#e6c58a');light(c,14,-28,5,1,'#e6c58a');c.restore();}
  c.strokeStyle='#bdc6be45';c.lineWidth=.6;for(let i=0;i<4;i++){const x=-12+(i*7+variant*5)%25;c.beginPath();c.moveTo(x,19);c.lineTo(x+3,16);c.stroke();}
  light(c,-17,20,9,1.3,'#69c5da');light(c,11,20,6,1.3,'#69c5da');
 });}
 core(){return this.get('core',86,c=>{
  metal(c,[[-14,22],[-19,8],[-14,-24],[0,-33],[14,-24],[19,8],[14,22]],{top:'#c0c8bf',mid:'#86999e',bottom:'#3f5867',depth:6});
  for(const x of [-16,10]){cylinder(c,x,-4,6,24,'#87949c');vent(c,x-1,2,8,14);light(c,x+1,18,3,3,'#ffb478');}
  metal(c,[[-10,10],[-12,-17],[0,-26],[12,-17],[10,10]],{top:'#d1d2c1',mid:'#91a8aa',bottom:'#4d6a76',depth:3});
  const g=c.createLinearGradient(-8,-20,8,-3);g.addColorStop(0,'#d7fff1');g.addColorStop(.18,'#7ad4dd');g.addColorStop(.6,'#258198');g.addColorStop(1,'#12384f');path(c,[[-9,-15],[0,-23],[9,-15],[7,-5],[-7,-5]]);c.fillStyle=g;c.fill();c.strokeStyle='#e4ede1';c.lineWidth=.7;c.stroke();c.strokeStyle='#173b4d';c.beginPath();c.moveTo(0,-22);c.lineTo(0,-5);c.moveTo(-8,-12);c.lineTo(8,-12);c.stroke();
  vent(c,-8,1,16,9);light(c,-6,14,12,2,'#ebbd7b');c.fillStyle='#c8d7d5';c.font='3px monospace';c.textAlign='center';c.fillText('AEGIS · 07',0,21);
  cylinder(c,-22,-14,2,18);cylinder(c,20,-14,2,18);light(c,-22,-16,2,2,'#eab78a');light(c,20,-16,2,2,'#84edec');
 });}
 base(type){if(WEAPONS[type].size)return this.get('base:'+type,WEAPONS[type].size*54+20,c=>capitalBase(c,WEAPONS[type],{metal,cut,vent,light}));return this.get('base:'+type,54,c=>{const color=WEAPONS[type].color;const g=c.createRadialGradient(-5,-6,0,0,0,18);g.addColorStop(0,'#a5b3ba');g.addColorStop(.65,'#4d687d');g.addColorStop(1,'#172e42');c.fillStyle='#030b14';c.beginPath();c.ellipse(1,4,19,18,0,0,TAU);c.fill();c.fillStyle=g;c.beginPath();c.arc(0,0,17,0,TAU);c.fill();ring(c,16,'#a9b9bf',.8);ring(c,12,'#172a38',1.4);for(let i=0;i<16;i++){const a=i/16*TAU;c.save();c.rotate(a);c.fillStyle=i%4===0?color:'#122536';c.fillRect(-1,-17,2,i%4===0?4:2);c.restore();}});}
 hotHead(type){const head=this.head(type),size=head.size;return this.get('hot-head:'+type,size,c=>{c.drawImage(head.canvas,-size/2,-size/2,size,size);c.globalCompositeOperation='source-atop';c.fillStyle='#ff4215';c.fillRect(-size/2,-size/2,size,size);});}
 head(type){if(WEAPONS[type].size)return this.get('head:'+type,WEAPONS[type].size*54+20,c=>capitalHead(c,type,WEAPONS[type],{metal,cut,vent,light}));return this.get('head:'+type,92,c=>{const w=WEAPONS[type],color=w.color;
  const body=(width=23,height=22)=>metal(c,cut(-width/2,-7,width,height,4),{top:'#c1cbc8',mid:'#7f94a0',bottom:'#314a60',depth:3});
  const rail=(x,y,h)=>{cylinder(c,x,y,5,h,'#abbac5');light(c,x+1,y+2,2,h-5,color);};
  if(type==='pulse'){
   for(const x of [-5,0,5])cylinder(c,x-1.5,-31,3,28);body();metal(c,cut(-8,-12,16,15,3));c.fillStyle='#344d62';c.fillRect(-10,-24,20,5);light(c,-6,0,12,3,color);vent(c,-9,7,18,5);c.fillStyle='#d5c199';c.fillRect(-13,-2,3,13);
  }else if(type==='flak'){
   for(const x of [-10,5]){cylinder(c,x,-31,6,30);metal(c,cut(x-2,-34,10,8,2),{top:'#a9b2ae',mid:'#637d88',bottom:'#203746'});c.fillStyle='#07111c';c.fillRect(x,-35,6,2);}body(29,24);for(const x of [-17,12]){metal(c,cut(x,-7,5,20,1));for(let y=-4;y<11;y+=4)light(c,x+1,y,3,2,'#c9a56d');}light(c,-7,2,14,3,color);
  }else if(type==='rail'||type==='siege'){
   const big=type==='siege',h=big?43:37;for(const x of big?[-12,7]:[-7,2])rail(x,-h,h);body(big?31:25,24);metal(c,cut(-7,-18,14,24,3));for(let y=-29;y<-5;y+=7){c.fillStyle='#3f5e75';c.fillRect(big?-12:-7,y,big?24:14,2);light(c,-2,y,4,2,color);}light(c,-7,8,14,3,color);vent(c,-12,12,24,4);
  }else if(type==='missile'){
   body(28,27);for(const x of [-15,3]){metal(c,cut(x,-18,12,32,3));for(const y of [-12,-3,6]){c.fillStyle='#07121b';c.beginPath();c.arc(x+6,y,3.8,0,TAU);c.fill();c.fillStyle='#9bafb6';c.beginPath();c.arc(x+6,y,2.7,0,TAU);c.fill();light(c,x+5,y-2,2,2,color);}}vent(c,-2,-9,4,20);
  }else if(type==='cooler'){
   body(31,29);for(const x of [-15,8]){cylinder(c,x,-17,7,33,'#b8dfe3');light(c,x+2,-13,3,25,color);}cylinder(c,-5,-32,10,27,'#dce9df');metal(c,cut(-8,-35,16,9,2),{top:'#e0f3ec',mid:'#87bbc4',bottom:'#2a5d76'});c.fillStyle='#17374b';c.fillRect(-6,-36,12,3);light(c,-4,0,8,8,'#e9fff8');c.fillStyle='#2e7f98';c.fillRect(-1,1,2,6);c.fillRect(-3,3,6,2);
  }else if(type==='drones'){
   metal(c,cut(-20,-21,40,41,5),{top:'#c4cbc1',mid:'#748f98',bottom:'#294358',depth:4});for(const x of [-16,3]){c.fillStyle='#06131e';c.fillRect(x,-16,13,29);for(let y=-12;y<12;y+=7)light(c,x-1,y,1,3,color);metal(c,cut(x+2,-13,9,25,2),{top:'#678b93',mid:'#35566c',bottom:'#162d42'});light(c,x+4,-10,5,1,'#81c7c8');}light(c,-13,16,26,2,color);vent(c,-4,-19,8,3);
  }else if(type==='tesla'){
   body(24,23);cylinder(c,-3,-26,6,27);for(const [x,y]of [[-14,-9],[14,-9],[0,11]]){cylinder(c,x-4,y-8,8,15,'#8c829d');for(let yy=y-6;yy<y+6;yy+=3)light(c,x-4,yy,8,1,color);c.fillStyle='#d7d5e5';c.beginPath();c.arc(x,y-8,4.5,0,TAU);c.fill();}light(c,-3,-28,6,3,color);
  }else if(type==='gravity'){
   metal(c,cut(-17,-17,34,34,6));ring(c,14,'#9aa2bd',3);ring(c,10,color,1.8);const g=c.createRadialGradient(-2,-3,0,0,0,8);g.addColorStop(0,'#040615');g.addColorStop(.75,'#151631');g.addColorStop(1,color);c.fillStyle=g;c.beginPath();c.arc(0,0,8,0,TAU);c.fill();for(let i=0;i<4;i++){c.save();c.rotate(i*Math.PI/2);metal(c,cut(-3,-21,6,10,2));light(c,-1,-19,2,5,color);c.restore();}
  }else if(type==='beam'||type==='cryo'){
   body(26,25);for(const x of [-13,8])cylinder(c,x,-24,5,31,'#8faab5');metal(c,[[-7,8],[-9,-17],[0,-34],[9,-17],[7,8]],{top:'#d6d8df',mid:'#9daabc',bottom:'#414d74'});const g=c.createLinearGradient(-5,-25,5,7);g.addColorStop(0,'#ffffff');g.addColorStop(.3,color);g.addColorStop(1,'#203d60');path(c,[[0,-30],[5,-17],[4,4],[0,8],[-4,4],[-5,-17]]);c.fillStyle=g;c.fill();for(let y=-18;y<5;y+=7){c.fillStyle='#243e55';c.fillRect(-10,y,20,2);}light(c,-6,13,12,2,color);
  }else if(type==='nanites'){
   metal(c,cut(-18,-18,36,36,6),{top:'#c8d7ca',mid:'#698d85',bottom:'#25494f'});ring(c,12,'#a4c8bc',2);c.fillStyle='#123943';c.beginPath();c.arc(0,0,9,0,TAU);c.fill();light(c,-2,-7,4,14,color);light(c,-7,-2,14,4,color);for(const x of [-17,13]){cylinder(c,x,-10,4,20,'#b4c5b8');light(c,x,-6,4,10,color);}
  }else if(type==='interceptor'){
   for(const x of [-8,-3,2,7])cylinder(c,x-1.5,-27,3,26,'#9cb8ae');body(26,23);ring(c,7,'#4d776c',2);light(c,-4,-1,8,4,color);c.fillStyle='#738e94';c.fillRect(-17,-6,4,19);c.fillRect(13,-6,4,19);
  }else if(type==='plasma'||type==='artillery'){
   const big=type==='artillery';body(big?33:29,28);cylinder(c,-8,-(big?39:27),16,big?36:25,'#9faeb2');metal(c,cut(-11,big?-39:-29,22,10,3));const g=c.createRadialGradient(0,big?-37:-26,0,0,big?-37:-26,7);g.addColorStop(0,big?'#050c15':'#fff9c9');g.addColorStop(.4,big?'#14273b':color);g.addColorStop(1,'#152c41');c.fillStyle=g;c.beginPath();c.ellipse(0,big?-35:-25,7,4,0,0,TAU);c.fill();for(const x of [-17,12]){cylinder(c,x,-8,5,24,'#788d98');light(c,x+1,3,3,10,color);}vent(c,-9,8,18,7);
  }
 });}
 enemy(type){return this.get('enemy:'+type,180,c=>{
  const palettes={drone:['#bdc2be','#697582','#303344'],skimmer:['#bfb3a0','#77616d','#312c40'],armor:['#c5a5a6','#7b5c6a','#30283c'],bomber:['#b7a6a8','#695164','#302a3d'],shield:['#aaa3d1','#635985','#302a50'],carrier:['#9f9aac','#5e506e','#252a40'],boss:['#bda6a3','#6b4d5e','#282a3b'],rammer:['#d5b99a','#95634f','#382b31'],splitter:['#c8adc9','#795775','#33283e'],wraith:['#b8d8e3','#507c99','#15273c'],mender:['#bed6c1','#5b8d7b','#183a38'],minelayer:['#d4c298','#8e7a53','#35302c'],lancer:['#d4b6c6','#896579','#342639'],shard:['#dfbbd3','#9c7194','#3f2b46'],brood:['#cab4dd','#7d5b9b','#292039'],eclipse:['#c8d3e1','#647d9e','#1e304d'],harvester:['#bba3cd','#655077','#21182f']},[top,mid,bottom]=palettes[type]||['#c0ced6','#65758e','#25273e'];
  const scale={drone:.75,skimmer:.83,armor:1.05,bomber:1.02,shield:1,carrier:1.4,boss:1.65,rammer:1,splitter:1,wraith:1,mender:1,minelayer:1.1,lancer:1.1,shard:.55,brood:1.6,eclipse:1.6,harvester:1.6}[type]??(ENEMIES[type].boss?1.6:1.05);c.scale(scale,scale);const hull=points=>metal(c,points,{top,mid,bottom,edge:'#d1bbb0',depth:4}),accent=ENEMIES[type].color;
  // All cached silhouettes face up. The battlefield rotates hostile craft south.
  if(invasionHull(c,type,{hull,light,ring,cylinder,vent,accent})){}else if(type==='drone'){
   hull([[-25,18],[-17,-9],[0,-28],[17,-9],[25,18],[9,12],[0,19],[-9,12]]);hull([[-6,13],[-8,-7],[0,-22],[8,-7],[6,13]]);for(const x of [-18,12]){cylinder(c,x,2,6,21,'#948b91');vent(c,x+1,8,4,9);}light(c,-3,-11,6,9,accent);
  }else if(type==='skimmer'){
   hull([[-30,24],[-17,-2],[-9,-8],[0,-39],[9,-8],[17,-2],[30,24],[10,13],[0,25],[-10,13]]);for(const x of [-15,9])cylinder(c,x,5,6,26,'#927d87');hull([[-5,16],[-6,-11],[0,-33],[6,-11],[5,16]]);light(c,-2,-12,4,12,accent);
  }else if(type==='armor'){
   hull([[-32,17],[-34,-7],[-22,-25],[0,-32],[22,-25],[34,-7],[32,17],[17,28],[-17,28]]);for(const sign of [-1,1]){c.save();c.scale(sign,1);hull([[7,-21],[22,-21],[29,-6],[25,15],[13,20],[9,3]]);vent(c,14,-12,9,13);for(let y=-17;y<19;y+=10)light(c,26,y,2,5,accent);c.restore();}hull([[-8,22],[-10,-20],[0,-28],[10,-20],[8,22]]);light(c,-4,-15,8,10,accent);vent(c,-5,2,10,15);
  }else if(type==='bomber'){
   hull([[-36,16],[-30,-7],[-13,-17],[0,-34],[13,-17],[30,-7],[36,16],[20,26],[9,16],[-9,16],[-20,26]]);for(const x of [-27,16]){hull(cut(x,-8,11,31,3));for(let y=-3;y<18;y+=6){c.fillStyle='#150d20';c.beginPath();c.arc(x+5.5,y,3.5,0,TAU);c.fill();light(c,x+4,y-1,3,2,accent);}}hull([[-7,15],[-8,-17],[0,-29],[8,-17],[7,15]]);light(c,-3,-16,6,9,accent);
  }else if(type==='rammer'){
   hull([[0,-43],[13,-17],[24,21],[10,28],[0,13],[-10,28],[-24,21],[-13,-17]]);
   for(const x of [-19,12]){cylinder(c,x,-4,7,35,'#b99679');light(c,x+1,9,5,14,accent);}
   hull([[-6,8],[0,-36],[6,8]]);light(c,-2,-16,4,20,accent);vent(c,-6,12,12,8);
  }else if(type==='splitter'){
   for(const [x,y,a]of [[-20,1,-.25],[20,1,.25],[0,-9,0]]){c.save();c.translate(x,y);c.rotate(a);hull([[-10,19],[-12,-9],[0,-27],[12,-9],[10,19],[0,25]]);vent(c,-6,-4,12,15);light(c,-2,-13,4,8,accent);c.restore();}
   hull(cut(-10,7,20,18,4));light(c,-5,10,10,3,accent);
  }else if(type==='wraith'){
   for(const sign of [-1,1]){c.save();c.scale(sign,1);hull([[4,-20],[20,-33],[37,-15],[25,17],[11,31],[17,5],[13,-9]]);light(c,23,-12,2,19,accent);c.restore();}
   hull([[0,-30],[8,-9],[5,18],[0,25],[-5,18],[-8,-9]]);light(c,-2,-16,4,22,accent);
  }else if(type==='mender'){
   hull(cut(-13,-31,26,61,5));hull(cut(-34,-8,68,23,6));
   for(const [x,y]of [[-24,2],[24,2],[0,-20]]){c.save();c.translate(x,y);ring(c,9,'#9cbbae',3);light(c,-2,-5,4,10,accent);light(c,-5,-2,10,4,accent);c.restore();}
   vent(c,-7,13,14,12);light(c,-4,27,8,2,accent);
  }else if(type==='minelayer'){
   hull(cut(-28,-28,56,60,8));hull(cut(-9,-35,18,52,4));light(c,-4,-27,8,13,accent);
   for(const x of [-20,20])for(const y of [-15,1,17]){c.save();c.translate(x,y);ring(c,6,'#b5a481',2);c.fillStyle='#101622';c.beginPath();c.arc(0,0,4,0,TAU);c.fill();light(c,-1,-2,2,4,accent);c.restore();}vent(c,-8,21,16,7);
  }else if(type==='lancer'){
   hull([[0,-45],[11,-22],[22,13],[13,31],[-13,31],[-22,13],[-11,-22]]);
   for(const x of [-9,5]){cylinder(c,x,-35,4,55,'#b8a6b7');light(c,x+1,-30,2,37,accent);}
   hull(cut(-11,3,22,21,4));light(c,-3,-38,6,11,accent);vent(c,-7,10,14,10);
  }else if(type==='shard'){
   hull([[0,-27],[17,18],[0,11],[-17,18]]);cylinder(c,-3,-1,6,23);light(c,-2,-14,4,14,accent);
  }else if(type==='brood'){
   for(const sign of [-1,1]){c.save();c.scale(sign,1);hull([[5,-32],[22,-34],[39,-12],[37,24],[20,36],[12,15],[23,-1],[13,-18]]);
    for(const y of [-12,8,25]){c.save();c.translate(27,y);ring(c,6,'#9f87bc',2);const g=c.createRadialGradient(-2,-2,0,0,0,5);g.addColorStop(0,'#f5cbff');g.addColorStop(.35,accent);g.addColorStop(1,'#3d264e');c.fillStyle=g;c.beginPath();c.arc(0,0,5,0,TAU);c.fill();c.restore();}c.restore();}
   hull([[0,-42],[12,-15],[9,28],[0,35],[-9,28],[-12,-15]]);light(c,-3,-22,6,19,accent);vent(c,-6,4,12,20);
  }else if(type==='eclipse'){
   hull(cut(-30,-30,60,60,12));ring(c,35,'#9fb2cf',5);ring(c,29,accent,1.5);
   for(let i=0;i<8;i++){c.save();c.rotate(i/8*TAU);hull(cut(-5,-43,10,17,3));light(c,-2,-40,4,8,accent);c.restore();}
   hull([[0,-30],[14,-9],[11,22],[0,32],[-11,22],[-14,-9]]);ring(c,10,'#afc4e1',3);light(c,-4,-7,8,14,accent);vent(c,-5,18,10,9);
  }else if(type==='harvester'){
   hull([[0,-42],[15,-15],[12,29],[0,41],[-12,29],[-15,-15]]);
   for(const sign of [-1,1]){c.save();c.scale(sign,1);hull([[10,-8],[24,-27],[37,-39],[32,-8],[41,20],[26,31],[18,10]]);cylinder(c,25,-22,5,45,'#a59ab9');light(c,26,-20,3,35,accent);vent(c,20,16,13,10);c.restore();}
   for(const [x,y]of [[0,-29],[-29,-31],[29,-31]]){c.save();c.translate(x,y);ring(c,5,'#bdb0d3',2);light(c,-2,-3,4,6,accent);c.restore();}light(c,-3,-14,6,30,accent);vent(c,-7,22,14,10);
  }else if(type==='shield'){
   hull([[0,-36],[15,-20],[29,-9],[34,16],[17,23],[0,17],[-17,23],[-34,16],[-29,-9],[-15,-20]]);ring(c,19,'#887caa',4);ring(c,15,accent,1);hull([[-8,13],[-9,-11],[0,-26],[9,-11],[8,13]]);light(c,-3,-12,6,12,accent);for(const x of [-25,20])cylinder(c,x,-2,5,20,'#9990b1');
  }else{
   const boss=type==='boss';hull([[-29,28],[-35,7],[-29,-22],[-17,-31],[-10,-24],[0,-39],[10,-24],[17,-31],[29,-22],[35,7],[29,28],[13,33],[-13,33]]);
   for(const sign of [-1,1]){c.save();c.scale(sign,1);hull([[11,-27],[21,-35],[31,-22],[33,16],[25,34],[12,27]]);metal(c,cut(16,-18,11,39,2),{top:'#503e52',mid:'#282a40',bottom:'#101b2c'});for(let y=-12;y<22;y+=7){light(c,17,y,8,2,accent);if(boss){cylinder(c,30,y-4,3,11,'#8e727a');light(c,30,y-4,3,2,'#ffa27b');}}vent(c,12,22,14,6);c.restore();}
   hull([[-8,28],[-12,-12],[0,-33],[12,-12],[8,28]]);hull(cut(-7,-11,14,24,3));light(c,-4,-9,8,5,accent);vent(c,-5,0,10,10);for(const y of [15,22])light(c,-3,y,6,2,accent);if(boss){hull([[-8,-16],[0,-35],[8,-16],[0,-8]]);light(c,-2,-25,4,12,'#ffb88d');}
  }
  const r=seeded(type.length*912);c.fillStyle='#c8bab480';for(let i=0;i<18;i++){const x=(r()-.5)*36,y=(r()-.5)*39;c.fillRect(x,y,1,.6);}c.fillStyle='#f5c7a5';c.font='2.5px monospace';c.textAlign='center';c.fillText(type==='boss'?'DREADNOUGHT':'VX / '+type.toUpperCase(),0,24);
 });}
 glow(color){if(!this.glows.has(color)){const canvas=document.createElement('canvas');canvas.width=canvas.height=64;const c=canvas.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,color);g.addColorStop(.12,color+'e0');g.addColorStop(.4,color+'50');g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(0,0,64,64);this.glows.set(color,canvas);}return this.glows.get(color);}
 enemyPortrait(type){const key='enemy:'+type;if(!this.portraits.has(key)){const canvas=document.createElement('canvas');canvas.width=canvas.height=144;const c=canvas.getContext('2d');c.translate(72,72);c.drawImage(this.glow(ENEMIES[type].color),-65,-65,130,130);c.globalCompositeOperation='source-over';c.rotate(Math.PI);const factor=ENEMIES[type].boss?1:1.5,size=180*factor;c.drawImage(this.enemy(type).canvas,-size/2,-size/2,size,size);this.portraits.set(key,canvas.toDataURL('image/png'));}return this.portraits.get(key);}
 portrait(type){if(!this.portraits.has(type)){const canvas=document.createElement('canvas');canvas.width=canvas.height=144;const c=canvas.getContext('2d');c.scale(2,2);c.translate(36,44);const g=c.createRadialGradient(0,0,3,0,0,34);g.addColorStop(0,WEAPONS[type].color+'25');g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(-36,-44,72,72);const base=this.base(type),head=this.head(type);if(WEAPONS[type].size){c.translate(0,-8);c.scale(64/base.size,64/base.size);}c.drawImage(base.canvas,-base.size/2,-base.size/2,base.size,base.size);c.drawImage(head.canvas,-head.size/2,-head.size/2,head.size,head.size);this.portraits.set(type,canvas.toDataURL('image/png'));}return this.portraits.get(type);}
}
export const art=new ArtBank();
export function weaponPortrait(type){return `<img class="weapon-portrait" src="${art.portrait(type)}" alt="" draggable="false">`;}

export function enemyPortrait(type){return `<img class="enemy-portrait" src="${art.enemyPortrait(type)}" alt="" draggable="false">`;}
