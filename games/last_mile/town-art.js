import {boatsAt,gullsAt,townPulse} from './town.js';
import {buildings,XS,YS} from './world.js';
import {drawEmblem} from './delivery-art.js';
const TAU=Math.PI*2;
function rect(c,x,y,w,h,color,r=0){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();}
function circle(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();}
function line(c,points,color,width=1){c.strokeStyle=color;c.lineWidth=width;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();}
function text(c,value,x,y,size,color){c.font=`800 ${size}px "DM Sans",sans-serif`;c.textAlign='center';c.fillStyle=color;c.fillText(value,x,y);}
function umbrella(c,x,y,color){circle(c,x+5,y+7,22,'#35574725');circle(c,x,y,20,'#f7e5bf');c.fillStyle=color;for(let n=0;n<6;n+=2){c.beginPath();c.moveTo(x,y);c.arc(x,y,20,n*TAU/6,(n+1)*TAU/6);c.closePath();c.fill();}circle(c,x,y,3,'#e7c69a');}
export function bakeTown(c,props){
 // A coastal promenade, with timber slats, little cafés and bright beach huts.
 rect(c,2075,1970,65,1155,'#e3c794',5);for(let y=1975;y<3120;y+=13)line(c,[[2078,y],[2137,y]],'#ae8e5d55',1);
 line(c,[[2135,1975],[2135,3120]],'#f5e2b7',4);
 for(let y=2010;y<3100;y+=90){rect(c,2092,y,24,7,'#987953',2);rect(c,2102,y-6,4,18,'#795e41');umbrella(c,2115,y+38,['#d68c6a','#7caba0','#e4b454'][Math.floor(y/90)%3]);}
 for(let y=2570;y<2900;y+=70){rect(c,2078,y,34,38,'#d6b587',3);rect(c,2075,y-5,40,28,['#b77c7c','#d9b454','#6e9d9d'][Math.floor(y/70)%3],3);rect(c,2089,y+22,12,12,'#fff0ce',1);}
 // A real music stage and open-air terrace sit off the road at the pier.
 rect(c,2077,2350,170,160,'#bea679',5);for(let x=2080;x<2240;x+=12)line(c,[[x,2355],[x,2505]],'#ead3a466',2);
 rect(c,2160,2364,72,78,'#425f65',5);rect(c,2155,2358,82,11,'#d18e74',2);rect(c,2167,2374,58,42,'#987b9b',3);
 for(const x of [2167,2217]){rect(c,x,2420,10,16,'#3b4e55',2);circle(c,x+5,2428,3,'#c6b6a6');}text(c,'SEABREEZE LIVE',2195,2398,7,'#fff1ce');
 for(const y of [2460,2488])for(const x of [2160,2200]){circle(c,x,y,9,'#e6cc9d');circle(c,x-13,y,4,'#9a7657');circle(c,x+13,y,4,'#9a7657');}
 // Neighbourhood landmarks make the southern blocks readable from above.
 for(const p of props){
  if(p.kind==='canal'){rect(c,p.x-8,1968,p.w+16,72,'#dfc99c',5);rect(c,p.x,1980,p.w,48,'#79aaa9',3);for(let i=0;i<8;i++)line(c,[[p.x+12+i*26,1995+i%3*9],[p.x+24+i*26,1995+i%3*9]],'#d4e9cf77',2);line(c,[[p.x-3,1974],[p.x+p.w+3,1974]],'#987d58',3);line(c,[[p.x-3,2034],[p.x+p.w+3,2034]],'#987d58',3);for(const x of [p.x+10,p.x+p.w-10]){rect(c,x-7,2040,14,9,'#a47d55',2);circle(c,x,2042,3,'#dabf83');}}
  if(p.kind==='stadium'){rect(c,p.x-8,p.y-8,p.w+16,p.h+16,'#d4ba97',30);rect(c,p.x+6,p.y+6,p.w-12,p.h-12,'#a86656',25);rect(c,p.x+25,p.y+18,p.w-50,p.h-36,'#81a777',10);c.strokeStyle='#f1e7c4';c.lineWidth=2;c.strokeRect(p.x+35,p.y+28,p.w-70,p.h-56);line(c,[[p.x+p.w/2,p.y+28],[p.x+p.w/2,p.y+p.h-28]],'#f1e7c4',2);c.beginPath();c.arc(p.x+p.w/2,p.y+p.h/2,22,0,TAU);c.stroke();text(c,'MORROW BAY FC',p.x+p.w/2,p.y+p.h+6,10,'#49644f');}
  if(p.kind==='plaza'){rect(c,p.x-8,p.y-8,p.w+16,p.h+16,'#ddccaa',12);for(let i=0;i<6;i++){const x=p.x+30+(i%3)*74,y=p.y+35+Math.floor(i/3)*85;circle(c,x,y,12,'#b79266');umbrella(c,x-3,y-4,['#ce8873','#87a99b','#d9b65f'][i%3]);}text(c,'THE TERRACE',p.x+p.w/2,p.y+p.h-8,10,'#866c4e');}
 }
 // The new market sits beside the canal: stalls and pennants line the pavement.
 for(const centre of [{x:1160,y:2300},{x:420,y:2390},{x:790,y:2070}]){for(let i=0;i<3;i++){const x=centre.x+i*29-30;rect(c,x-11,centre.y-12,23,23,'#d2b080',2);rect(c,x-14,centre.y-17,28,15,['#b87675','#769e8a','#d7b354'][i],2);for(let k=0;k<3;k++)rect(c,x-12+k*9,centre.y-17,4,16,'#fff0d4');circle(c,x-5,centre.y+4,3,'#bc654e');circle(c,x+4,centre.y+4,3,'#87a570');}
 line(c,[[centre.x-60,centre.y-34],[centre.x+65,centre.y-28]],'#617268',1);for(let i=0;i<9;i++){const x=centre.x-57+i*14,y=centre.y-34+i*.65;c.fillStyle=['#cf8b6c','#e7c96e','#74a795'][i%3];c.beginPath();c.moveTo(x,y);c.lineTo(x+10,y);c.lineTo(x+5,y+10);c.fill();}}
 for(const x of [560,920]){for(const dx of [-58,58]){rect(c,x+dx-4,1957,8,86,'#eee0ba',3);for(let y=1964;y<2040;y+=16)circle(c,x+dx,y,3,'#a28b65');}}
 // Tramway stays beside the western waterfront, clear of every delivery road.
 for(const x of [105,118])line(c,[[x,310],[x,3130]],'#8f9984',2);for(let y=310;y<3130;y+=17)line(c,[[101,y],[122,y]],'#a3aa8f',2);
 for(const y of [490,1430,2380,3020]){rect(c,89,y,13,70,'#e8d5ad',3);rect(c,88,y+8,8,34,'#9b7760',2);}
 // Distinctive blue solar roofs and garden plots, away from the carriageways.
 for(const b of buildings.filter(b=>b.y>2600&&b.x>1300)){for(let x=b.x+10;x<b.x+b.w-25;x+=30){rect(c,x,b.y+16,23,28,'#567f94',2);line(c,[[x+11,b.y+16],[x+11,b.y+44]],'#a7c8ce',1);line(c,[[x,b.y+30],[x+23,b.y+30]],'#a7c8ce',1);}}
 for(const p of props.filter(p=>p.kind==='park'&&p.y>2000)){for(let i=0;i<10;i++)circle(c,p.x+14+i*18,p.y+p.h-15,5,['#d79a87','#e6c872','#9d86ac'][i%3]);}
}
export function drawTown(c,s,{reduced=false,visible=()=>true}={}){
 const t=reduced?0:s.trafficClock,pulse=townPulse(s);
 for(const boat of boatsAt(t)){if(!visible(boat.x,boat.y,100))continue;c.save();c.translate(boat.x,boat.y);c.rotate(boat.angle);const length=boat.ferry?44:26;
  for(let i=0;i<3;i++)line(c,[[-length-5-i*15,-9-i*4],[-length-15-i*15,0],[-length-5-i*15,9+i*4]],'#e9f4df65',2);
  c.fillStyle='#f1e6cb';c.beginPath();c.moveTo(length,0);c.quadraticCurveTo(length-14,22,-length,17);c.lineTo(-length,-17);c.quadraticCurveTo(length-14,-22,length,0);c.fill();rect(c,-length+8,-12,length+5,24,boat.ferry?'#d7b16b':'#b97c62',4);rect(c,-3,-10,15,20,'#6e9da5',3);
  if(boat.ferry){for(let x=-30;x<-5;x+=10)rect(c,x,-10,6,20,'#f2e5c2',2);}c.restore();
 }
 // Small boats drift along the canal, disappearing beneath the road bridges.
 for(let i=0;i<3;i++){const x=290+((t*11+i*303)%930);if(XS.some(road=>Math.abs(road-x)<74)||!visible(x,2005,40))continue;rect(c,x-16,1998,32,13,['#e7b261','#bf8273','#edf0d4'][i],7);rect(c,x-6,2000,12,9,'#647f7c',3);line(c,[[x-22,2002],[x-30,2002]],'#d7eddf80',1);}
 // A little two-car coastal tram gives the western edge a moving landmark.
 const phase=(t*24)%5500,forward=phase<2750,ty=350+(forward?phase:5500-phase);
 if(visible(112,ty,100)){for(let k=0;k<2;k++){const y=ty-k*63*(forward?1:-1);rect(c,99,y-27,26,56,'#cfb166',7);rect(c,102,y-20,20,40,'#e8dfb5',4);for(let j=0;j<3;j++)rect(c,104,y-16+j*12,16,7,'#6c9797',2);}circle(c,105,ty+(forward?25:-25),2,'#fff2c0');circle(c,119,ty+(forward?25:-25),2,'#fff2c0');}
 for(const g of gullsAt(t)){if(!visible(g.x,g.y,20))continue;line(c,[[g.x-8,g.y+g.wing*3],[g.x-3,g.y-3],[g.x,g.y],[g.x+3,g.y-3],[g.x+8,g.y+g.wing*3]],'#fff4d5',2);}
 // Lanterns and warm windows make evening visually different from morning.
 if(pulse.night>.1){for(const b of buildings){if(!visible(b.x,b.y,250))continue;for(let x=b.x+12;x<b.x+b.w-9;x+=26){rect(c,x,b.y+b.h+3,13,9,`rgba(255,213,126,${pulse.night*.85})`,1);}}
 for(const x of XS)for(const y of YS){if(!visible(x,y,100))continue;circle(c,x-56,y-56,18,'#ffe2a319');circle(c,x-56,y-56,4,'#ffe2a9');}}
 // Festival visitors stay on the promenade, leaving all streets open.
 const crowd=pulse.index===2?18:7;
 for(let i=0;i<crowd;i++){const x=2155+(i%5)*16+Math.sin(t*.8+i)*3,y=2458+Math.floor(i/5)*13;if(!visible(x,y,20))continue;circle(c,x+2,y+3,5,'#365b4329');circle(c,x,y,5,['#d18c78','#769d91','#d7bd69','#9380a4'][i%4]);circle(c,x,y-2,3,'#ebc79b');}
 if(visible(pulse.x,pulse.y,150)){const bob=reduced?0:Math.sin(t*2)*3;drawEmblem(c,pulse.icon,pulse.x+66,pulse.y-84+bob,30,pulse.color,'#f7e7c8');}
 if(pulse.index===2&&visible(2200,2400,100)){for(let i=0;i<3;i++){const x=2175+i*18,y=2393-Math.sin(t*3+i)*3;text(c,'♪',x,y,14,'#f8d793');}}
}
export function drawWeather(c,s,w,h,reduced){if(!townPulse(s).rain||reduced)return;const t=s.trafficClock;c.save();c.strokeStyle='#d8edeb55';c.lineWidth=1;for(let i=0;i<75;i++){const x=(i*137+t*43)%(w+30)-15,y=(i*197+t*290)%(h+30)-15;c.beginPath();c.moveTo(x,y);c.lineTo(x-4,y+11);c.stroke();}c.restore();}
