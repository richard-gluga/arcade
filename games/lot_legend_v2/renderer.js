import {partyFor,PARTNERS,specialCar} from './expansion.js';
import {complaintStory} from './customer-fallout.js';
import {salesperson} from './characters.js';
import {walkingPose} from './walking.js';
import {lifestyleFor} from './lifestyle.js';
import {coffeeActive} from './sales-tools.js';
import {lotThings} from './lot-life.js';
import {displayCars,familyOf} from './inventory.js';
import {CARS,TYPES,NAMES,RIVALS,WORLD,DISPLAYS,STAFF_BAY} from './content.js';
import {chaosIs,chaosCar,complaint} from './shenanigans.js';
const skin=['#efc5a2','#c58e64','#86573f','#dcac86','#aa7355'];
const ink='#254d46',paper='#fff1d2';
const rr=(g,x,y,w,h,r=8)=>{g.beginPath();g.roundRect(x,y,w,h,r);};
function box(g,x,y,w,h,color,r=8){g.fillStyle=color;rr(g,x,y,w,h,r);g.fill();}
function line(g,x,y,a,b,color,width=2){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke();}
function label(g,text,x,y,size=12,color=ink,weight=700,align='center'){g.fillStyle=color;g.font=`${weight} ${size}px "Trebuchet MS", sans-serif`;g.textAlign=align;g.textBaseline='middle';g.fillText(text,x,y);}
function ellipse(g,x,y,rx,ry,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}
function poly(g,points,color){g.fillStyle=color;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();}
function gradient(g,x,y,a,b,stops){const c=g.createLinearGradient(x,y,a,b);stops.forEach(([p,v])=>c.addColorStop(p,v));return c;}
function shadow(g,x,y,w,h,r=10){box(g,x+12,y+14,w,h,'#153f3b12',r);box(g,x+6,y+8,w,h,'#153f3b12',r);}
function plant(g,x,y,size=22,palm=false){ellipse(g,x+12,y+15,size*1.3,size*.6,'#254b3c20');box(g,x-size*.55,y-4,size*1.1,18,'#aa7760',4);box(g,x-size*.63,y-9,size*1.26,9,'#d5aa7e',3);if(palm){line(g,x,y,x,y-size*1.6,'#9a7853',7);for(let i=0;i<7;i++){const a=i*Math.PI*2/7;g.strokeStyle=i%2?'#47745c':'#658e65';g.lineWidth=9;g.beginPath();g.moveTo(x,y-size*1.6);g.quadraticCurveTo(x+Math.cos(a)*size*.6,y-size*2.1+Math.sin(a)*size*.5,x+Math.cos(a)*size*1.6,y-size*1.6+Math.sin(a)*size*.8);g.stroke();}}else{ellipse(g,x,y-17,size,size*.8,'#3c6f59');ellipse(g,x-8,y-25,size*.65,size*.6,'#619475');ellipse(g,x+8,y-30,size*.56,size*.5,'#8cb284');for(let i=0;i<4;i++)ellipse(g,x-13+i*8,y-16-(i%2)*10,3,2,'#b5c69b');}}
function chair(g,x,y,color='#658f86'){shadow(g,x-14,y-12,28,23,7);box(g,x-14,y-12,28,23,'#335f57',7);box(g,x-12,y-14,24,20,color,6);box(g,x-14,y-16,28,8,'#a0b3a0',4);line(g,x-8,y+11,x-9,y+16,'#7c7560',2);line(g,x+8,y+11,x+9,y+16,'#7c7560',2);}
function desk(g,x,y,w=120){shadow(g,x,y,w,51);box(g,x,y,w,51,'#96765a',6);box(g,x,y-4,w,48,gradient(g,x,y,x,y+45,[[0,'#d8b88b'],[1,'#c39c6d']]),6);line(g,x+6,y+38,x+w-6,y+38,'#e8cba2',1);box(g,x+16,y+4,36,20,'#284d4c',3);box(g,x+19,y+6,30,14,'#79a4a4',2);line(g,x+25,y+11,x+43,y+11,'#c5e2c9',1);box(g,x+20,y+27,31,7,'#eee4cf',2);box(g,x+w-43,y+10,24,21,'#fff4d9',1);for(let i=0;i<3;i++)line(g,x+w-39,y+15+i*4,x+w-23,y+15+i*4,'#9caca0',1);ellipse(g,x+w-12,y+11,5,5,'#eee6d0');ellipse(g,x+w-12,y+10,3,3,'#76513d');chair(g,x+36,y+64);}

export function drawCar(g,x,y,color,style=0,scale=1,angle=0){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale);
 const w=[32,36,35,39,40,37][style]||35,h=[61,77,71,66,80,79][style]||70;
 ellipse(g,12,18,w+12,h+3,'#153d3923');ellipse(g,5,10,w+8,h,'#153d3920');
 for(const side of [-1,1])for(const yy of [-h*.55,h*.57]){box(g,side*w-5,yy-12,10,26,'#203631',4);line(g,side*w-3,yy-7,side*w-3,yy+9,'#68766c',2);}
 box(g,-w,-h,w*2,h*2,'#3b5952',style===3?19:14);
 box(g,-w+1,-h-4,w*2-2,h*2,color,style===3?19:13);
 const paint=gradient(g,-w,0,w,0,[[0,'#ffffff09'],[.18,'#ffffff45'],[.44,'#ffffff0a'],[.83,'#173c3924'],[1,'#173c3950']]);box(g,-w+2,-h-3,w*2-4,h*2-3,paint,13);
 line(g,-w+7,-h+15,-w+7,h-14,'#ffffff66',1.5);line(g,w-6,-h+16,w-6,h-16,'#153d3938',1.5);
 // Glass cabin, side windows and painted roof: each body has its own proportions.
 const cy=style===4?-25:style===0?-2:-4,ch=style===4?48:style===1?91:style===5?94:78;
 box(g,-w+7,cy-ch/2,w*2-14,ch,'#213e40',11);
 box(g,-w+11,cy-ch/2+4,w*2-22,21,gradient(g,0,-40,30,-10,[[0,'#bad8d4'],[.4,'#79a8ae'],[1,'#477781']]),5);
 poly(g,[[-w+12,cy-ch/2+5],[-10,cy-ch/2+5],[12,cy-ch/2+24],[-5,cy-ch/2+24]],'#e7f5de55');
 box(g,-w+12,cy-14,w*2-24,36,color,7);box(g,-w+13,cy-13,w*2-26,33,paint,6);
 box(g,-w+11,cy+ch/2-16,w*2-22,12,'#729ba3',4);line(g,-w+14,cy+ch/2-12,w-14,cy+ch/2-12,'#b8d3ce99',1);
 for(const side of [-1,1]){line(g,side*(w-7),cy-10,side*(w-7),cy+15,'#e3f1e366',2);box(g,side*(w+2)-4,cy-25,8,13,color,3);box(g,side*(w-4)-2,cy+9,4,8,'#f4f0dc',1);}
 if(style===4){box(g,-w+8,4,w*2-16,61,'#324b43',5);box(g,-w+11,7,w*2-22,55,'#4f685c',3);for(let k=0;k<5;k++)line(g,-22+k*11,10,-22+k*11,57,'#344e44',2);line(g,-w+8,65,w-8,65,'#bac4a4',2);}
 if(style===3){box(g,-7,-h+5,5,22,'#fff1cb',1);box(g,2,-h+5,5,22,'#fff1cb',1);box(g,-6,40,12,17,'#f5e5b8',1);box(g,-w-2,h-10,w*2+4,7,'#354e47',2);line(g,-w+3,h-11,w-3,h-11,'#fcdea477',1);}
 if(style===1){line(g,-w+12,-31,-w+12,25,'#d8ded0',2);line(g,w-12,-31,w-12,25,'#d8ded0',2);}
 if(style===2){box(g,-17,-11,34,22,'#355e6099',5);label(g,'ϟ',0,-1,20,'#d0e8da');}
 if(style===5){box(g,-20,-14,40,29,'#334e4f',7);poly(g,[[-17,-11],[0,-11],[15,10],[-3,10]],'#83b2b35c');line(g,-w+5,-h+12,w-5,-h+12,'#f9e8b6',2);}
 for(const side of [-1,1]){box(g,side<0?-w+6:w-24,-h+4,18,7,'#fff1b6',3);box(g,side<0?-w+6:w-19,h-11,13,6,'#bd5647',2);box(g,side<0?-w+6:w-19,h-11,13,2,'#f89c71',1);}
 line(g,-w+12,-h+17,w-12,-h+17,'#ffffff55',1);box(g,-12,h-9,24,6,'#f9ead2',1);line(g,-7,h-6,7,h-6,'#a48c6d',1);g.restore();
}
export function carSVG(car){const i=car.base??CARS.indexOf(car),roof=i===4?'M22 31 34 13h29l8 19 27 3v13H9V38Z':i===3?'M8 39 27 32 42 18h27l23 17 11 5v10H7Z':'M9 38 24 31 35 13h39l15 21 13 6v11H7V43Z';return `<svg viewBox="0 0 110 64" aria-hidden="true"><ellipse cx="55" cy="53" rx="49" ry="6" fill="#183c3020"/><path d="${roof}" fill="${car.color}" stroke="#294c44" stroke-width="2"/><path d="m39 18-9 14h${i===4?35:51}l-${i===4?6:9}-14Z" fill="#496f76"/><path d="m43 19-7 11h12l14-11Z" fill="#accdcb" opacity=".7"/><path d="M54 17v15M12 42h85" stroke="#fff0c8" stroke-width="2" opacity=".6"/><path d="M17 36h12M89 38h11" stroke="#fff5c7" stroke-width="4"/>${car.edition?`<path d="M12 39h85" stroke="${car.edition===2?'#f9deb0':'#fff9e7'}" stroke-width="${car.edition===2?5:3}"/><circle cx="73" cy="39" r="4" fill="#244d46"/>`:''}${Number.isInteger(car.unique)?oneoffDecal(car.unique):''}${[29,84].map(x=>`<circle cx="${x}" cy="49" r="10" fill="#263d36"/><circle cx="${x}" cy="49" r="6" fill="#a5b5aa"/><circle cx="${x}" cy="49" r="2" fill="#4a655d"/>`).join('')}</svg>`;}
function oneoffDecal(id){return [
 '<path d="m38 32 14 8 17-8M52 40v9" fill="none" stroke="#fff7e2" stroke-width="3"/><circle cx="52" cy="40" r="3" fill="#dd988d"/>',
 '<path d="m45 36 2 4 5 1-4 3 1 4-4-2-4 2 1-4-4-3 5-1Z" fill="#fff2a6"/><path d="M65 39h10m-5-5v10" stroke="#fff1d6" stroke-width="2"/>',
 '<path d="M83 31V15m-5 8h10" stroke="#304b47" stroke-width="2"/><rect x="80" y="11" width="6" height="12" rx="3" fill="#e9d3a1" stroke="#304b47"/>',
 '<circle cx="46" cy="40" r="5" fill="#f0cc6f"/><path d="m58 37-3 6h4l-2 6 8-9h-5l2-3Z" fill="#f5edcf"/>',
 '<ellipse cx="53" cy="44" rx="5" ry="4" fill="#f5e5c4"/><g fill="#f5e5c4"><circle cx="47" cy="39" r="2"/><circle cx="52" cy="37" r="2"/><circle cx="57" cy="39" r="2"/></g>',
 '<path d="M48 38q-4-5-7 0t8 10q12-7 9-10t-6 0l-2 4 2 3" fill="#f2d5c3" stroke="#4c8070" stroke-width="1"/>'
 ][id];}
export function portraitSVG(p,expression='neutral',outfit=null){const t=TYPES[p.type],tone=skin[p.skin??1],hair=['#4c362d','#322c2b','#916b4e','#e1c59a'][p.name%4];return `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="${t.color}"/><circle cx="48" cy="15" r="24" fill="#fff2cf30"/><path d="M7 65v-9q3-18 25-18t25 18v9" fill="${outfit?.jacket||'#284e46'}"/><path d="m24 40 8 10 8-10-8 21Z" fill="#f7e9cd"/><rect x="27" y="34" width="10" height="11" rx="4" fill="${tone}"/><ellipse cx="32" cy="27" rx="16" ry="18" fill="${tone}"/><path d="M16 28Q8 3 31 6q26-2 18 26l-4-15q-12 7-25 0Z" fill="${hair}"/><circle cx="26" cy="28" r="1.8" fill="#382e29"/><circle cx="38" cy="28" r="1.8" fill="#382e29"/><path d="${expression==='wary'?'M27 36q5-4 10 0':['keen','sold'].includes(expression)?'M26 34q6 10 12 0Z':expression==='sales'?'M27 35h10':'M28 35q4 3 8 0'}" fill="${['keen','sold'].includes(expression)?'#f9ead2':'none'}" stroke="#915d48" stroke-width="1.5"/>${expression==='wary'?'<path d="m22 23 7 2m6 0 7-2" stroke="#553d32" stroke-width="1.6"/>':expression!=='neutral'?'<path d="m22 22 7-1m6 0 7 1" stroke="#553d32" stroke-width="1.5"/>':''}${outfit?`<path d="m30 49 4 0 2 15h-8Z" fill="${outfit.tie}"/>${outfit.leader?'<circle cx="18" cy="53" r="4" fill="#e7c15a"/>':''}`:''}${p.type===4?'<path d="M19 25h26l-3 7h-8l-2-5-2 5h-8Z" fill="#2c4242"/>':''}${p.type===5?'<path d="M14 17q0-15 18-15t18 15Z" fill="#ecc361"/>':''}</svg>`;}
function person(g,p,t,color,isPlayer=false,look=null,pose=null){
 const moving=isPlayer?!!pose?.moving:Math.hypot(p.x-p.tx,p.y-p.ty)>12,step=isPlayer?pose?.step||0:moving?Math.sin(t*12+(p.id??0))*3.6:Math.sin(t*2+(p.id||0))*.4,variant=p.name%4||0;
 const identity=isPlayer&&look?.persona>=0?salesperson({persona:look.persona}):null,tone=isPlayer&&look?.skin?look.skin:skin[p.skin??1],hair=identity?.hair|| (isPlayer?'#614638':['#564033','#302b29','#916f50','#d8bd8e'][variant]);
 ellipse(g,p.x+5,p.y+8,15,7,'#254c3d30');g.save();g.translate(p.x,p.y);
 if(isPlayer){g.strokeStyle='#ffd284';g.lineWidth=3;g.beginPath();g.ellipse(0,8,21,10,0,0,Math.PI*2);g.stroke();ellipse(g,0,8,17,7,'#ffda7a22');}
 box(g,-9,-4+step,7,16,'#304e49',3);box(g,2,-4-step,7,16,'#304e49',3);box(g,-10,8+step,9,5,look?.shoes||'#243e37',2);box(g,2,8-step,9,5,look?.shoes||'#243e37',2);
 if(isPlayer)g.translate(0,-(pose?.bob||0));
 box(g,-13,-25,26,27,color,7);box(g,-12,-24,7,23,'#ffffff26',5);box(g,-18,-22-step,6,19,color,3);box(g,12,-22+step,6,19,color,3);ellipse(g,-15,-3-step,3,4,tone);ellipse(g,15,-3+step,3,4,tone);
 poly(g,[[-6,-25],[0,-16],[6,-25],[0,-9]],'#f0e7d3');box(g,-2,-20,4,14,look?.tie||'#47645c',1);box(g,5,-20,6,4,'#fff3ce',1);
 if(look?.tier){line(g,-8,-24,-4,-8,look.trim,look.tier>=3?2:1);line(g,8,-24,4,-8,look.trim,look.tier>=3?2:1);if(look.tier>=2){box(g,12,-6+step,6,4,look.trim,1);ellipse(g,15,-4+step,2,2,'#f3e1ae');}if(look.tier>=3){box(g,6,-20,5,3,look.trim,1);box(g,-18,-6-step,5,3,look.trim,1);}}
 if(look?.leader){ellipse(g,-8,-18,3.5,3.5,'#f0ce66');label(g,'1',-8,-18,5,'#725431');}
 if(identity?.style==='bob')box(g,-13,-43,28,26,hair,9);if(identity?.style==='bun')ellipse(g,7,-46,8,8,hair);if(identity?.style==='pony')ellipse(g,14,-34,7,17,hair);
 ellipse(g,1,-32,11,12,tone);if(identity?.style!=='bald')ellipse(g,-1,-39,11,6,hair);
 if(identity?.style==='curls')for(let i=0;i<5;i++)ellipse(g,-10+i*5,-40-Math.sin(i/4*Math.PI)*4,4.5,4.5,hair);
 if(identity?.accessory==='beard'){g.beginPath();g.arc(1,-31,10,0,Math.PI);g.fillStyle=hair;g.fill();}
 if(variant===1&&!isPlayer)box(g,-10,-37,5,17,'#332d2b',3);ellipse(g,-3,-31,1.3,1.4,'#3f362e');ellipse(g,5,-31,1.3,1.4,'#3f362e');line(g,-2,-26,3,-26,'#a16751',1);
 if(p.type===4||identity?.accessory==='glasses'){box(g,-9,-34,8,5,'#304644',2);box(g,1,-34,8,5,'#304644',2);line(g,-1,-32,1,-32,'#304644');}
 if(identity?.accessory==='earrings'){ellipse(g,-11,-28,2,3,'#f3ce78');ellipse(g,13,-28,2,3,'#f3ce78');}if(identity?.accessory==='watch'){box(g,12,-6+step,6,4,'#eaca76',1);}
 if(p.type===5){box(g,-13,-43,26,9,'#e9bf65',3);ellipse(g,0,-44,10,6,'#f0cc78');}if(p.type===3){box(g,14,-12,10,15,'#e5d4a6',2);line(g,15,-12,21,-17,'#c4b080');}g.restore();
}
function pennants(g,x,y,w,t){g.strokeStyle='#6c7760';g.lineWidth=1.4;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+w/2,y+55,x+w,y);g.stroke();for(let i=0;i<w/36;i++){const px=x+12+i*36,py=y+27*Math.sin((px-x)/w*Math.PI);poly(g,[[px,py],[px+23,py],[px+12+Math.sin(t*2+i)*3,py+23]],['#cf775d','#edc376','#5e9588','#f1e7c5'][i%4]);}}

export class Renderer{
 constructor(canvas){this.canvas=canvas;this.g=canvas.getContext('2d');this.w=1;this.h=1;this.scale=1;this.cx=820;this.cy=560;this.overview=false;this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;this.particles=[];this.mapRect=null;this.cache=null;}
 resize(){const r=this.canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(this.w!==r.width||this.h!==r.height||this.canvas.width!==Math.round(r.width*d)){this.w=r.width;this.h=r.height;this.canvas.width=Math.round(r.width*d);this.canvas.height=Math.round(r.height*d);}this.dpr=d;}
 project(x,y){return {x:(x-this.cx)*this.scale+this.w/2,y:(y-this.cy)*this.scale+this.h/2};}
 unproject(x,y){return {x:(x-this.w/2)/this.scale+this.cx,y:(y-this.h/2)/this.scale+this.cy};}
 mapPoint(x,y){const r=this.mapRect;return r&&x>=r.x&&y>=r.y&&x<=r.x+r.w&&y<=r.y+r.h?{x:(x-r.x)/r.w*WORLD.w,y:(y-r.y)/r.h*WORLD.h}:null;}
 celebrate(x,y){for(let i=0;i<48;i++)this.particles.push({x,y,vx:(Math.random()-.5)*240,vy:-100-Math.random()*140,life:1.2+Math.random(),color:['#f4bb55','#dd8263','#86b1a6','#d5b9d8'][i%4]});}
 draw(s,t,dt=.016){
 if(this.walkActor!==s?.player){this.walkActor=s?.player;this.playerGait=null;}if(s?.player)this.playerGait=walkingPose(this.playerGait,s.player,this.reduced);
 this.resize();const g=this.g,anim=this.reduced?0:t,look=lifestyleFor(s);this.playerLook=look;g.setTransform(this.dpr,0,0,this.dpr,0,0);g.clearRect(0,0,this.w,this.h);g.fillStyle='#a4b791';g.fillRect(0,0,this.w,this.h);
 const fit=Math.min(this.w/WORLD.w,this.h/WORLD.h),px=s?.player.x??820,py=s?.player.y??630;
 this.scale=this.overview?fit:Math.max(fit,this.w<700?.88:Math.min(1.04,Math.max(.82,this.h/860)));
 const clamp=(v,half,max)=>max<half*2?max/2:Math.max(half,Math.min(max-half,v));
 const targetX=this.overview?WORLD.w/2:clamp(px,this.w/2/this.scale,WORLD.w),targetY=this.overview?WORLD.h/2:clamp(py-65,this.h/2/this.scale,WORLD.h);
 this.cx+=(targetX-this.cx)*Math.min(1,dt*9);this.cy+=(targetY-this.cy)*Math.min(1,dt*9);
 g.save();g.translate(this.w/2-this.cx*this.scale,this.h/2-this.cy*this.scale);g.scale(this.scale,this.scale);
 if(!this.cache){this.cache=document.createElement('canvas');this.cache.width=WORLD.w*1.5;this.cache.height=WORLD.h*1.5;const cg=this.cache.getContext('2d');cg.scale(1.5,1.5);this.floor(cg);this.building(cg);this.furniture(cg);}g.drawImage(this.cache,0,0,WORLD.w,WORLD.h);
 this.ambient(g,anim,s);
 const trainee=s?.customers.find(c=>c.id===this.tutorialTarget);
 if(trainee){g.strokeStyle='#ffe5a0';g.lineWidth=4;g.beginPath();g.ellipse(trainee.x,trainee.y+3,31,16,0,0,Math.PI*2);g.stroke();}
 if(s&&!s.dialog&&Math.hypot(s.player.x-s.player.tx,s.player.y-s.player.ty)>35){const p=s.player;g.strokeStyle='#f4d18baa';g.lineWidth=2;g.beginPath();g.ellipse(p.tx,p.ty,18,10,0,0,Math.PI*2);g.stroke();ellipse(g,p.tx,p.ty,4,2,'#f6d48b');}
 const objects=displayCars(s).map((d,i)=>({...d,kind:'car',sort:d.y+64,index:i}));
 objects.push({kind:'personal',x:STAFF_BAY.x,y:STAFF_BAY.y,sort:STAFF_BAY.y+64});
 for(const p of s?.customers||[]){objects.push({...p,kind:'customer',sort:p.y});const party=partyFor(s,p);if(party&&['browsing','talking','rival'].includes(p.status))objects.push({...p,x:p.x+28,y:p.y+7,tx:p.tx+28,ty:p.ty+7,name:(p.name+1)%24,skin:(p.skin+1)%5,type:[1,6,5,4][party.role],kind:'companion',role:party.role,sort:p.y+7});}for(const p of s?.rivals||[])objects.push({...p,kind:'rival',sort:p.y});objects.push({...(s?.player||{x:650,y:710,tx:650,ty:710}),kind:'player',sort:py});
 objects.sort((a,b)=>a.sort-b.sort);
 for(const p of objects){if(p.kind==='car'&&p.index===11&&s?.expansion){const car=specialCar(s),q=s.expansion.special;if(!q.sold&&q.offer!==3)drawCar(g,p.x,p.y,car.color,car.base??1,.95);else label(g,q.sold?'SOLD':'OFFER PASSED',p.x,p.y,12,'#8a987e');box(g,p.x-80,p.y+85,160,38,'#f6e5ba',5);label(g,'ONE OF ONE · TAP TO INSPECT',p.x,p.y+96,8,'#a17742');label(g,car.name,p.x,p.y+112,8,'#486550');if(q.hold){box(g,p.x-34,p.y-103,68,20,'#38634f',4);label(g,'DEB’S KEYS',p.x,p.y-93,8,paper);}else if(q.inspected&&q.condition&&!q.repaired&&!q.sold){label(g,'⚒',p.x+43,p.y-72,23,'#c8814e');}continue;}if(p.kind==='car'){const car=CARS[p.car],stock=s?.daily.stock[p.car]??3,visible=stock>(p.index>=6?1:0);if(chaosIs(s,0)&&p.car===chaosCar(s)){g.strokeStyle='#e8ba60';g.lineWidth=5;g.beginPath();g.ellipse(p.x,p.y+8,95,96,0,0,Math.PI*2);g.stroke();box(g,p.x-64,p.y-112,128,22,'#e9b95d',5);label(g,'GOLDEN KEY +$300',p.x,p.y-101,10,'#59472e');}if(visible){drawCar(g,p.x,p.y,car.color,familyOf(p.car),p.zone==='premium'?1.08:1);if(car.edition){box(g,p.x-7,p.y+25,14,30,car.edition===2?'#f5d39c':'#fff3db',3);label(g,car.edition===2?'II':'I',p.x,p.y+40,10,ink);}if(p.zone==='premium'){g.save();g.globalAlpha=.18;ellipse(g,p.x-18+Math.sin(anim*.5)*9,p.y-53,5,2,'#ffffff');g.restore();}}else label(g,'RESERVED',p.x,p.y,13,'#8a9b8b');box(g,p.x-76,p.y+88,152,28,'#285a4b',5);box(g,p.x-75,p.y+87,150,26,'#fff2d5',5);label(g,car.name.toUpperCase(),p.x,p.y+100,car.name.length>15?9:11,ink);label(g,stock>0?`${stock} AVAILABLE · $${Math.round(car.price/1000)}K`:'SOLD OUT',p.x,p.y+124,8,'#677f6e');if(visible){box(g,p.x+24,p.y-64,24,24,'#f7ce7e',3);label(g,'$',p.x+36,p.y-52,14,'#886a36');}continue;}
  if(p.kind==='personal'){drawCar(g,p.x,p.y,look.carColor,look.carStyle,.84);if(look.tier===0){line(g,p.x-20,p.y+31,p.x-13,p.y+28,'#9b7056',3);line(g,p.x+12,p.y-33,p.x+19,p.y-30,'#9b7056',3);}if(look.tier===4){line(g,p.x-25,p.y+49,p.x+25,p.y+49,'#dab95e',4);}box(g,p.x-76,p.y+84,152,22,'#faf0ce',5);label(g,look.car,p.x,p.y+95,9,'#516750');continue;}
  person(g,p,anim,p.kind==='player'?look.jacket:p.kind==='rival'?RIVALS[p.id].color:TYPES[p.type].color,p.kind==='player',p.kind==='player'?look:null,p.kind==='player'?this.playerGait:null);
 }
 // A small, nonverbal beat follows the actual customer while their reply arrives.
 // This is presentation only: never advance saved actors, patience or sales RNG.
 const considering=s?.customers.find(p=>p.id===this.thinkingCustomer);
 if(considering){const x=considering.x+48,y=considering.y-85;box(g,x-23,y-13,46,26,'#fff5dc',11);for(let i=0;i<3;i++)ellipse(g,x-10+i*10,y-(this.reduced?0:Math.max(0,Math.sin(anim*4-i*.7))*3),2.6,2.6,'#5a7857');}
 // Labels stay above the scene instead of disappearing behind a foreground car.
 for(const p of objects.filter(p=>!['car','personal'].includes(p.kind))){
  if(p.kind==='companion'){box(g,p.x-13,p.y-65,26,20,'#f5deac',6);label(g,PARTNERS[p.role].icon,p.x,p.y-55,12,'#8c6e48');continue;}if(p.kind==='player'){const name=(look.leader?'#1 · ':'')+salesperson(s).short.toUpperCase(),width=Math.max(48,name.length*7+12);box(g,p.x-width/2,p.y-70,width,20,'#244e40',6);label(g,name,p.x,p.y-60,10,'#ffe3a4');}
  else if(p.kind==='rival'){box(g,p.x-25,p.y-64,50,18,'#e6e7d4e8',5);label(g,RIVALS[p.id].name,p.x,p.y-55,10,'#6d6854');if(p.target){const target=s.customers.find(c=>c.id===p.target);if(target){g.save();g.setLineDash([4,7]);line(g,p.x,p.y+8,target.x,target.y+8,'#ad76524a',1.5);g.restore();}}if((s.expansion?.office.bonds[p.id]||0)<0)label(g,'!',p.x+29,p.y-55,13,'#b8704b');}
  else {const selected=p.id===s?.player.target||p.id===s?.dialog?.customer,near=Math.hypot(p.x-px,p.y-py)<105;
   if(['browsing','talking'].includes(p.status)){if(selected){ellipse(g,p.x,p.y+9,29,14,'#f5c97430');g.strokeStyle='#efbb68';g.lineWidth=2;g.beginPath();g.ellipse(p.x,p.y+9,29+Math.sin(anim*3)*2,14,0,0,Math.PI*2);g.stroke();}box(g,p.x-31,p.y-68,62,22,selected||near?'#285543':'#fff5dc',6);label(g,NAMES[p.name],p.x,p.y-58,11,selected||near?'#fff1cc':ink);box(g,p.x-24,p.y-43,48,4,'#526a5830',2);box(g,p.x-24,p.y-43,48*p.patience/100,4,p.patience<30?'#d87552':'#5e9d85',2);if(coffeeActive(s,p)){box(g,p.x-18,p.y-93,36,20,'#fff1d2',5);label(g,'☕',p.x,p.y-83,15,'#765634');}if(p.id===s?.expansion?.story.customer){box(g,p.x-46,p.y-117,92,20,'#b58a4d',5);label(g,'★ FINALE BUYER',p.x,p.y-107,9,paper);}if(p.memory){ellipse(g,p.x+36,p.y-58,11,11,complaint(p)?'#c67a55':'#7e9e68');label(g,complaint(p)?'!':'★',p.x+36,p.y-58,14,paper);}else if(p.visits){ellipse(g,p.x+35,p.y-58,9,9,'#dfad5a');label(g,'↩',p.x+35,p.y-58,12,paper);}if(!selected&&!near&&(Math.floor(anim/4)+p.id)%5===0){const words=['Just browsing…','What’s the catch?','Smells expensive.','Is Chad real?'];box(g,p.x-52,p.y-99,104,23,'#fff8eaeF',8);label(g,p.memory?(complaint(p)?complaintStory(p)?.quip||'We need to talk.':'Brought my cousin!'):words[p.thought],p.x,p.y-87,10,'#6b7865',500);}}
   else if(p.status==='rival'){box(g,p.x-37,p.y-68,74,21,'#e6d8c5',5);label(g,'With '+RIVALS[p.owner].name,p.x,p.y-57,10,'#8e6652');}
   else if(p.status==='sold'){box(g,p.x-43,p.y-66,86,22,'#3f8060',6);label(g,'KEYS ACQUIRED',p.x,p.y-55,9,paper);}
  }
 }
 if(trainee){const lx=Math.max(this.cx-this.w/2/this.scale+48,Math.min(trainee.x,this.cx+this.w/2/this.scale-48));box(g,lx-42,trainee.y-112,84,22,'#fff0c2',6);label(g,'START HERE ↓',lx,trainee.y-101,9,'#4b6044');}
 this.frontDecor(g,anim);this.chaosDecor(g,s,anim);
 if(this.lotEnabled)for(const o of lotThings(s)){
  const selected=o.id===this.lotFocus;if(!selected&&!this.overview&&Math.hypot(o.x-px,o.y-py)>240)continue;
  const x=o.x+(o.kind==='car'||o.kind==='tradein'?57:0),y=o.y-o.ry-12;
  box(g,x-13,y-10,26,20,selected?'#e9b965':'#fff4dce8',7);label(g,selected?'E':'···',x,y,selected?11:15,'#45614a',800);
  poly(g,[[x-5,y+9],[x-1,y+15],[x+4,y+9]],selected?'#e9b965':'#fff4dce8');
 }
 if(s?.time>135){g.fillStyle=`rgba(250,159,83,${(s.time-135)/850})`;g.fillRect(0,0,WORLD.w,WORLD.h);}
 for(const p of this.particles){if(!this.reduced){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=180*dt;p.life-=dt;g.globalAlpha=Math.max(0,Math.min(1,p.life));box(g,p.x,p.y,5,9,p.color,1);}}g.globalAlpha=1;this.particles=this.reduced?[]:this.particles.filter(p=>p.life>0);g.restore();
 // A gentle vignette gives the miniature set depth without tinting the controls.
 const vignette=g.createRadialGradient(this.w/2,this.h/2,Math.min(this.w,this.h)*.2,this.w/2,this.h/2,Math.max(this.w,this.h)*.67);vignette.addColorStop(0,'#163f3500');vignette.addColorStop(1,'#163f3524');g.fillStyle=vignette;g.fillRect(0,0,this.w,this.h);
 this.minimap(g,s);if(this.overview){box(g,this.w/2-121,this.h-39,242,24,'#224f43ed',6);label(g,'LOT MAP · PICK A CUSTOMER OR DESTINATION',this.w/2,this.h-27,8,'#fff1cf');}
 }
 floor(g){
 box(g,0,0,WORLD.w,WORLD.h,'#aec29a',0);for(let i=0;i<390;i++){const x=(i*193)%WORLD.w,y=(i*89)%WORLD.h;ellipse(g,x,y,2+i%3,1.5,['#839f7938','#eff0c33a','#65896f21'][i%3]);}
 // Deep foundation, pale stone border, sage tiles and warm premium parquet.
 shadow(g,40,30,1600,990,18);box(g,40,30,1600,990,'#7a9986',18);box(g,40,24,1590,983,'#ece5cb',16);box(g,58,206,1548,785,'#bdcdbd',7);
 box(g,69,216,869,472,gradient(g,60,200,900,700,[[0,'#dce3d1'],[1,'#b4c7b8']]),4);
 for(let x=70;x<935;x+=45)for(let y=220;y<680;y+=45){line(g,x,y,x+44,y,'#f5f2db66',1);line(g,x,y,x,y+44,'#91ad9b38',1);if((x+y)%3===0)box(g,x+2,y+2,41,41,'#e1e8d214',1);}
 box(g,976,215,622,526,'#bca682',8);box(g,985,224,604,508,'#dbc8a6',4);for(let y=230;y<730;y+=22){line(g,987,y,1585,y,'#ae916333',1);for(let x=995+(y%44?0:65);x<1580;x+=130)line(g,x,y,x,y+22,'#ae916333',1);}
 box(g,70,760,880,226,'#b8c5b1',6);for(let x=76;x<940;x+=34)for(let y=765;y<986;y+=34){box(g,x,y,31,31,(x+y)%4?'#c6cdb5':'#cdd3bf',2);}
 box(g,1040,797,558,183,'#e4d1ac',9);for(let y=805;y<977;y+=16)line(g,1045,y,1593,y,'#b4986a30',1);
 // Main aisles and architectural zone markers.
 box(g,66,697,1534,54,'#e4e5cf',4);line(g,78,700,1588,700,'#fbf7df',2);label(g,'SUNSET MOTORS  /  THE LONG WAY TO A SHORT MONTHLY PAYMENT',642,724,11,'#8c9d7e');
 box(g,945,211,25,477,'#e5e5ca',2);line(g,953,217,953,680,'#a8b89c66',2);
 label(g,'THE MAIN SHOWROOM',495,239,12,'#718b75');label(g,'PREMIUM PAVILION',1288,246,18,'#806a48');label(g,'WE CALL IT AN INVESTMENT SO YOU DON’T HAVE TO',1288,266,8,'#9e8964');
 label(g,'THE DELIVERY PLAZA',505,791,13,'#71876d');label(g,'ANOTHER HAPPY PAYMENT PLAN',505,807,8,'#8c9c7e');
 for(const d of DISPLAYS){const premium=d.zone==='premium';ellipse(g,d.x+9,d.y+20,premium?106:100,83,'#305b3d10');if(premium){ellipse(g,d.x,d.y,99,96,'#b8a382');ellipse(g,d.x,d.y-4,98,94,'#f1e5c6');ellipse(g,d.x,d.y-4,89,85,'#dcd6b9');}else{box(g,d.x-101,d.y-88,202,172,'#d9e0ca77',7);line(g,d.x-101,d.y-86,d.x-101,d.y+80,'#f7f1d4',3);line(g,d.x+101,d.y-86,d.x+101,d.y+80,'#f7f1d4',3);line(g,d.x-101,d.y-86,d.x+101,d.y-86,'#f7f1d4',3);}}
 // Your own car shares the lot, but never the dealership's sale inventory.
 box(g,STAFF_BAY.x-72,STAFF_BAY.y-92,144,172,'#91a699',6);line(g,STAFF_BAY.x-67,STAFF_BAY.y-88,STAFF_BAY.x-67,STAFF_BAY.y+75,'#ede9ce',3);line(g,STAFF_BAY.x+67,STAFF_BAY.y-88,STAFF_BAY.x+67,STAFF_BAY.y+75,'#ede9ce',3);label(g,'YOUR STAFF PARKING',STAFF_BAY.x,STAFF_BAY.y-106,8,'#4f6b59');
 // Boulevard and a real pedestrian entrance.
 box(g,0,1043,WORLD.w,77,'#667d75',0);line(g,0,1047,WORLD.w,1047,'#e9e0b9',3);g.setLineDash([30,30]);line(g,0,1082,WORLD.w,1082,'#e3d5a2',3);g.setLineDash([]);for(let i=0;i<8;i++)box(g,1485+i*11,1014,6,28,'#fff2d5',0);label(g,'SUNSET BOULEVARD',840,1028,10,'#738b70');
 for(let i=0;i<26;i++)box(g,60+i*57,996,40,9,'#d6cdb0',2);
 // Sunlight falls across the polished showroom from the office glazing.
 poly(g,[[90,200],[220,200],[430,674],[240,674]],'#fff6ce17');poly(g,[[495,200],[650,200],[865,674],[688,674]],'#fff9da20');
 }
 building(g){
 shadow(g,65,45,865,145);box(g,65,45,865,145,'#a29c7e',6);box(g,70,47,855,135,'#eae2cc',3);for(let x=77;x<920;x+=35)for(let y=80;y<180;y+=30)box(g,x,y,33,28,'#f4ecd9',1);
 box(g,65,43,865,38,'#224f45',4);box(g,67,44,861,3,'#8eaf90',1);label(g,'SUNSET',354,62,24,'#fff1cd',900);label(g,'M O T O R S',535,63,17,'#d5bb7e');label(g,'EST. LAST TUESDAY',813,61,8,'#d2d6b3');
 for(let i=0;i<4;i++){desk(g,107+i*199,111,118);label(g,['SALES · NOT THERAPY','FINANCE · DON’T ASK','MANAGER · IN A MEETING','THE CLOSERS’ CLUB'][i],166+i*199,94,8,'#8b8870');}
 // The acting manager, reception bell and suspiciously affordable award.
 plant(g,566,165,17,true);box(g,539,174,54,13,'#fff0cf',2);label(g,'ACTING MANAGER',566,181,5,'#6f795c');
 ellipse(g,166,168,10,4,'#8e744e');ellipse(g,166,165,8,7,'#d9b362');line(g,166,158,166,155,'#8e744e',2);
 box(g,752,173,26,8,'#4b6c54',2);line(g,765,155,765,173,'#bf954b',5);poly(g,[[752,143],[778,143],[773,159],[758,159]],'#deb969');
 // Glass wall and brass mullions.
 box(g,65,181,865,14,'#355e51',2);for(let x=72;x<928;x+=99){box(g,x,168,90,21,'#a9d9cd58',1);poly(g,[[x+3,170],[x+28,170],[x+50,187],[x+26,187]],'#f2fff24c');line(g,x,168,x,195,'#8fa99a',3);}box(g,430,180,103,18,'#dfcda5',2);
 // Service workshop: raised shutters, a lift, tyres, tools and parts counter.
 shadow(g,1009,45,613,151);box(g,1009,45,613,151,'#bba884',5);box(g,1014,50,603,137,'#d5d7c4',3);box(g,1009,44,613,32,'#d18b5c',4);label(g,'SERVICE & QUESTIONABLE ADVICE',1290,60,14,'#fff2d4');
 for(let i=0;i<3;i++){const x=1027+i*192;box(g,x,82,175,100,'#7f9990',3);box(g,x+4,87,167,91,'#a9b8aa',2);for(let k=0;k<4;k++)line(g,x+7,90+k*3,x+166,90+k*3,'#526e6655',1);line(g,x+13,176,x+155,176,'#eee0a9',3);}
 box(g,1075,105,8,62,'#dfb962',2);box(g,1147,105,8,62,'#dfb962',2);drawCar(g,1116,138,'#80a7ad',2,.53,Math.PI/2);
 box(g,1240,124,69,40,'#be775b',3);for(let i=0;i<3;i++)line(g,1246,132+i*10,1304,132+i*10,'#edc6a1',2);for(let i=0;i<3;i++){ellipse(g,1334,151-i*9,13,7,'#344a42');ellipse(g,1334,148-i*9,8,4,'#82948a');}
 desk(g,1433,118,130);box(g,1558,89,35,17,'#345d4d',2);label(g,'PARTS',1575,97,8,paper);
 for(const [x,y,z,p]of [[48,82,30,true],[44,226,25,false],[45,470,29,false],[45,712,28,true],[43,974,30,false],[956,55,27,true],[1640,98,32,true],[1637,320,28,false],[1638,560,32,true],[1636,778,29,false],[1636,987,29,true]])plant(g,x,y,z,p);
 }
 furniture(g){
 // Branded patio coffee bar, stools and parasols.
 shadow(g,1090,827,110,52);box(g,1090,827,110,52,'#416f5c',5);box(g,1086,822,118,12,'#b99467',3);box(g,1100,793,36,29,'#45635b',3);box(g,1105,797,26,13,'#b9c1ac',2);ellipse(g,1149,815,7,5,'#fff0cc');ellipse(g,1149,814,5,3,'#755440');label(g,'THE COFFEE CLAUSE',1324,817,13,'#7b7355');label(g,'FREE REFILLS. COSTLY DECISIONS.',1324,833,8,'#9d9071');label(g,'BEANS > ETHICS',1145,849,10,'#e8e1b7');
 for(const x of [1315,1475]){for(const dx of [-55,55])chair(g,x+dx,889,'#769c87');ellipse(g,x+10,902,51,31,'#506d4220');ellipse(g,x,887,38,29,'#a98a61');ellipse(g,x,880,38,29,'#e7cda0');ellipse(g,x-12,879,5,4,'#fcf0d4');ellipse(g,x-12,878,3,2,'#8c6542');line(g,x,880,x,850,'#8e7759',3);ellipse(g,x,858,49,32,'#f2dfae');poly(g,[[x,827],[x+48,857],[x,863]],'#ce815d');poly(g,[[x,827],[x-48,857],[x,863]],'#e7b57b');line(g,x,827,x,862,'#f9ebc6',2);}
 for(const [x,y]of [[1000,310],[1000,618],[1597,730],[1020,971],[1215,977],[943,800],[932,973],[75,783]])plant(g,x,y,21);
 // Small human props: brochure racks, floor signage and traffic cones.
 for(const [x,y,title,sub]of [[98,590,'TODAY ONLY','AGAIN.'],[858,790,'DELIVERIES','& LIFE CHOICES'],[1530,556,'PREMIUM','REGRET LATER']]){shadow(g,x,y,63,50,3);box(g,x,y,63,50,'#597f67',3);box(g,x+4,y+4,55,40,'#fff0cb',2);label(g,title,x+31,y+17,8,'#a46e4c');label(g,sub,x+31,y+32,7,'#7f8767');line(g,x+5,y+50,x+2,y+57,'#5e7659',3);line(g,x+58,y+50,x+62,y+57,'#5e7659',3);}
 box(g,838,263,61,30,'#ac9368',3);for(let i=0;i<5;i++)box(g,843+i*10,258,8,28,['#d98b6b','#e9dcb3','#79a69b'][i%3],1);label(g,'BROCHURES',868,305,7,'#82906d');
 for(const x of [94,1560]){box(g,x-11,985,24,8,'#856544',2);poly(g,[[x-9,985],[x,960],[x+10,985]],'#d88b58');line(g,x-5,976,x+5,976,'#fff0c8',4);}
 // Lobby billboard and delivery arch, kept off the walking aisles.
 box(g,465,895,107,62,'#355e4e',6);label(g,'HONK IF',518,915,12,'#f4dfac');label(g,'YOU FINANCED',518,933,10,'#f4dfac');label(g,'LONGER THAN YOU PLANNED',518,946,5,'#cbd0a4');
 }
 ambient(g,t,s){
 for(let i=0;i<5;i++){const x=((t*(i%2?53:-48)+i*390)%(WORLD.w+300)+WORLD.w+300)%(WORLD.w+300)-130;drawCar(g,x,i%2?1101:1060,['#d6a079','#91b6bc','#e6d7ac','#bdb0c1','#bd7966'][i],i,.38,i%2?Math.PI/2:-Math.PI/2);}
 // Service staff walk, polish a hood and carry parts. These are ambient staff, not competing sellers.
 for(let i=0;i<3;i++){const x=1070+i*194+Math.sin(t*.45+i)*20,y=151+Math.sin(t*.7+i)*8;person(g,{x,y,tx:x+20,ty:y,id:30+i,name:i,skin:i},t,'#658e9a');}
 const receptionist={x:108+Math.sin(t*.25)*8,y:145,tx:108,ty:145,id:40,name:5,skin:2};person(g,receptionist,t,'#ae88a4');
 // Coffee steam and a small visitor waiting by the cafe.
 for(let i=0;i<3;i++){const phase=(t*.35+i*.33)%1;g.strokeStyle=`rgba(255,249,222,${.55*(1-phase)})`;g.lineWidth=2;g.beginPath();g.moveTo(1148+i*3,808-phase*18);g.quadraticCurveTo(1143+Math.sin(t+i)*3,797-phase*18,1150+i*2,790-phase*18);g.stroke();}
 person(g,{x:1070,y:886,tx:1070,ty:886,id:44,name:3,skin:3},t,'#d2a36c');
 // Office door moves when a visitor passes nearby.
 const near=(s?.customers||[]).some(p=>Math.abs(p.x-480)<90&&p.y<270),slide=near?24:Math.sin(t*.3)> .96?10:0;box(g,433-slide,179,48,18,'#8db9af87',2);box(g,483+slide,179,48,18,'#8db9af87',2);line(g,479-slide,181,479-slide,194,'#e6e6c6',2);
 // Tiny sales chart changes with the month's score.
 box(g,857,125,45,38,'#31584c',2);for(let i=0;i<4;i++){const values=[s?.monthSales||1,...(s?.rivals||[]).map(r=>r.sales)];box(g,862+i*10,154-Math.min(24,(values[i]||1)*3),6,Math.min(24,(values[i]||1)*3),i?'#a2b399':'#edc070',1);}
 // The cat patrols the expanded plaza. No targets. No finance paperwork.
 const catX=815+Math.sin(t*.13)*80,catY=962+Math.cos(t*.19)*8;ellipse(g,catX+4,catY+5,14,6,'#415c3f25');ellipse(g,catX,catY,12,7,'#c89a64');ellipse(g,catX+10,catY-4,6,7,'#c89a64');poly(g,[[catX+5,catY-7],[catX+6,catY-15],[catX+11,catY-8]],'#b78251');line(g,catX-9,catY,catX-19,catY-7+Math.sin(t*3)*3,'#c89a64',4);
 }
 frontDecor(g,t){
 pennants(g,65,208,865,t);pennants(g,986,215,606,t+.5);
 for(const [x,y,col]of [[66,327,'#e2a45e'],[932,351,'#d77f68'],[65,583,'#79ab9c'],[940,570,'#c7abbd'],[1606,339,'#dbb36f'],[1604,675,'#ce846b'],[220,807,'#83aea1'],[841,856,'#e1b668']]){const b=Math.sin(t*2+x)*5;line(g,x,y,x+b,y-45,'#77856c',1);ellipse(g,x+b+5,y-52,13,17,'#315f3420');ellipse(g,x+b,y-60,12,16,col);ellipse(g,x-4+b,y-65,3,5,'#ffffff66');}
 const sway=Math.sin(t*3)*16;box(g,115,697,40,22,'#486d58',4);box(g,119,700,32,5,'#78967c',2);g.strokeStyle='#e59857';g.lineWidth=19;g.lineCap='round';g.beginPath();g.moveTo(135,696);g.quadraticCurveTo(114+sway,655,139+sway,628);g.stroke();line(g,133+sway,653,109+sway*2,630,'#e59857',8);line(g,134+sway,653,161+sway*2,633,'#e59857',8);ellipse(g,139+sway,627,12,13,'#e9ab6d');ellipse(g,134+sway,625,2,3,'#3f4f3c');ellipse(g,143+sway,625,2,3,'#3f4f3c');line(g,135+sway,633,143+sway,634,'#744b37',2);
 }
 chaosDecor(g,s,t){
 if(chaosIs(s,1)){box(g,1047,760,230,45,'#cf9664',6);label(g,'FREE SAUSAGES*',1162,775,14,'#fff1cf');label(g,'*FINANCIALLY CONSEQUENTIAL',1162,794,8,'#f2dfb2');for(let i=0;i<4;i++){ellipse(g,1108+i*30,842,13,7,'#edc181');line(g,1099+i*30,842,1117+i*30,842,'#a85d42',7);}}
 if(chaosIs(s,2)){box(g,76,744,178,38,'#284f43',6);label(g,'REGIONAL MANAGER',165,755,11,'#e9bf7d');label(g,'LEADERSHIP IS MOSTLY AIR',165,772,8,'#d8e0bd');const bounce=this.reduced?0:Math.sin(t*3)*4;poly(g,[[125,605+bounce],[126,591+bounce],[134,599+bounce],[140,586+bounce],[147,599+bounce],[155,591+bounce],[153,609+bounce]],'#e5be64');}
 if(chaosIs(s,3)){box(g,1176,720,132,25,'#6b4840',5);ellipse(g,1188,732,4,4,'#f18c65');label(g,'LIVE · PRICE CHECK',1248,733,10,'#ffeac2');line(g,1186,752,1171,783,'#36564e',3);line(g,1186,752,1202,783,'#36564e',3);line(g,1186,738,1186,782,'#36564e',3);box(g,1177,718,18,28,'#304d47',3);box(g,1180,721,12,19,'#adc2ae',1);}
 }
 minimap(g,s){
 if(this.overview||this.tutorialTarget||!s){this.mapRect=null;return;}const small=this.w<650||this.h<400,w=small?112:164,h=w*WORLD.h/WORLD.w,x=this.w-w-17,y=small?55:this.h-h-38;this.mapRect={x,y,w,h};
 shadow(g,x-5,y-5,w+10,h+25,8);box(g,x-5,y-5,w+10,h+25,'#f9f0d8ee',8);box(g,x,y,w,h,'#cad3b9',4);const sx=w/WORLD.w,sy=h/WORLD.h;box(g,x+60*sx,y+210*sy,880*sx,480*sy,'#99b1a0',2);box(g,x+980*sx,y+215*sy,620*sx,525*sy,'#ccb78e',2);box(g,x+70*sx,y+760*sy,880*sx,226*sy,'#a2b39a',2);box(g,x+1040*sx,y+797*sy,558*sx,183*sy,'#dac49b',2);
 for(const d of displayCars(s))box(g,x+(d.x-25)*sx,y+(d.y-50)*sy,50*sx,100*sy,CARS[d.car].color,1);
 for(const c of s.customers.filter(c=>['browsing','talking'].includes(c.status)))ellipse(g,x+c.x*sx,y+c.y*sy,2.5,2.5,coffeeActive(s,c)?'#b68c42':complaint(c)?'#bf663c':c.memory?'#c7993d':c.patience<30?'#b25336':'#286751');
 for(const r of s.rivals)ellipse(g,x+r.x*sx,y+r.y*sy,2,2,'#b26e62');ellipse(g,x+s.player.x*sx,y+s.player.y*sy,4,4,'#fff1c7');ellipse(g,x+s.player.x*sx,y+s.player.y*sy,2.5,2.5,'#db8947');
 g.save();rr(g,x,y,w,h,4);g.clip();g.strokeStyle='#fff3c999';g.lineWidth=1;g.strokeRect(x+(this.cx-this.w/2/this.scale)*sx,y+(this.cy-this.h/2/this.scale)*sy,this.w/this.scale*sx,this.h/this.scale*sy);g.restore();label(g,'TAP MAP TO WALK',x+w/2,y+h+11,7,'#6f8066');
 }
}
