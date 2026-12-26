import {SHORTCUTS,HIDEOUTS} from './shortcuts.js';
import {PAINTS,STORIES,fleetRoute,activityTarget,paperAim} from './expansion.js';
import {PLACES,dist} from './world.js';
import {drawVehicle} from './vehicle-art.js';
import {drawEmblem} from './delivery-art.js';
const colors={alley:'#6a9c88',park:'#79a77f',ramp:'#cf9b4c',lane:'#7b9fa9',express:'#78898c'},TAU=Math.PI*2;
const line=(c,points,color,width)=>{c.strokeStyle=color;c.lineWidth=width;c.beginPath();points.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.stroke();};
const rect=(c,x,y,w,h,color,r=0)=>{c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();};
const circle=(c,x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();};
function text(c,value,x,y,size=10,color='#385f51'){c.font=`800 ${size}px "DM Sans",sans-serif`;c.textAlign='center';c.fillStyle=color;c.fillText(value,x,y);}
export function bakeRoutes(c){
 c.save();c.lineJoin='round';c.lineCap='round';
 for(const lane of SHORTCUTS){line(c,lane.points,'#e5d4ae',lane.width+7);line(c,lane.points,colors[lane.kind],lane.width);c.setLineDash([7,10]);line(c,lane.points,'#f7e8bb99',2);c.setLineDash([]);
  for(const [a,b]of [[lane.points[0],lane.points[1]],[lane.points.at(-1),lane.points.at(-2)]]){const angle=Math.atan2(b.y-a.y,b.x-a.x),x=a.x+Math.cos(angle)*55,y=a.y+Math.sin(angle)*55;c.save();c.translate(x,y);c.rotate(angle);for(const side of [-1,1]){rect(c,-3,side*(lane.width/2+2)-3,6,6,'#f5e8c8',2);rect(c,-3,side*(lane.width/2+2)-3,6,2,colors[lane.kind]);}c.restore();}
  if(lane.kind==='ramp'){rect(c,373,1973,38,62,'#86b1ad');for(let y=1980;y<2034;y+=12)line(c,[{x:377,y},{x:406,y}],'#c0d2b7',1);for(const y of [1930,2050]){rect(c,377,y,30,20,'#b88b56',3);for(let k=0;k<3;k++)line(c,[{x:381,y:y+4+k*5},{x:403,y:y+4+k*5}],'#f0d596',2);}text(c,'JUMP',392,1919,9,'#82643f');}
 }
 for(const h of HIDEOUTS){for(const [dx,dy]of [[-26,-25],[26,-25],[-26,25],[26,25]]){circle(c,h.x+dx+2,h.y+dy+3,12,'#345d4b44');circle(c,h.x+dx,h.y+dy,12,'#648b65');circle(c,h.x+dx-3,h.y+dy-3,7,'#91ae7a');}text(c,'COVER',h.x,h.y-44,8,'#3b6d53');circle(c,h.x,h.y,26,'#466d5a25');c.strokeStyle='#739a80';c.lineWidth=2;c.setLineDash([4,5]);c.beginPath();c.arc(h.x,h.y,25,0,TAU);c.stroke();c.setLineDash([]);drawEmblem(c,'flower',h.x,h.y,25,'#527c65','#d4e2ba');}
 c.restore();
}
export function drawExpansion(c,s,{visible=()=>true,map=false,scale=1,aim=null,reduced=false}={}){
 if(!s.extras)return;const e=s.extras,t=s.trafficClock;
 // The depot physically grows a bay at each company level.
 if(s.company&&visible(450,430,180)){for(let n=0;n<s.company;n++){const x=344+n*48;rect(c,x,406,43,47,'#e9d7ad',3);rect(c,x-2,401,47,15,PAINTS[e.paint].color||'#668b7a',3);rect(c,x+7,421,29,30,'#789185',2);for(let y=426;y<449;y+=6)line(c,[{x:x+9,y},{x:x+34,y}],'#b7cbb1',1);}text(c,'LAST MILE · DEPOT '+s.company,410,394,10);}
 for(const d of s.drivers){const p=fleetRoute(s,d);if(!visible(p.x,p.y,70))continue;const color=PAINTS[e.paint].color||'#4c9a88';drawVehicle(c,d.vehicle,p.x,p.y,p.angle,.92,color,d.vehicle==='plane',t);circle(c,p.x,p.y-31,10,'#fff0ca');text(c,['M','J','R','S','N','A'][d.id],p.x,p.y-27,10,color);}
 // Nell's shop acquires a market awning, outdoor seating and an opening banner.
 const bakery=e.stories[0];if(bakery&&visible(775,462,100)){for(let i=0;i<bakery;i++){rect(c,722+i*28,450,24,17,i%2?'#f1dfaf':'#c59b58',2);circle(c,734+i*28,479,7,'#c5a67a');}if(bakery===4)text(c,'HONEY & OAT · GRAND OPENING',775,441,9,'#906b3d');}
 for(const [id,story]of STORIES.entries()){const p=PLACES[[5,18,9][id]];if(e.stories[id]&&visible(p.x,p.y,80))drawEmblem(c,story.icon,p.x+44,p.y-53,27,story.color,'#f4e5c5');}
 const q=s.law?.pursuit,search=e.search;
 if(q&&search){c.save();const radius=search.visible?75:220;c.strokeStyle=search.visible?'#df785b':'#e8c076';c.fillStyle=search.visible?'#df785b12':'#e8c07616';c.lineWidth=2;c.setLineDash([10,9]);c.beginPath();c.arc(search.x,search.y,radius,0,TAU);c.fill();c.stroke();c.setLineDash([]);text(c,search.visible?'IN SIGHT':search.hiding?'HIDDEN · STAY STILL':'SEARCHING LAST SEEN AREA',search.x,search.y-radius-12,11,search.visible?'#c15e48':'#977740');c.restore();}
 const bay=activityTarget(s);if(bay){c.save();c.translate(bay.x,bay.y);c.rotate(bay.angle);rect(c,-35,-22,70,44,'#9bdfeb35',5);c.strokeStyle='#b5f2f2';c.lineWidth=3;c.strokeRect(-35,-22,70,44);line(c,[{x:-16,y:0},{x:17,y:0},{x:8,y:-8}], '#f3f2cb',3);line(c,[{x:17,y:0},{x:8,y:8}],'#f3f2cb',3);c.restore();text(c,'PARK → HOLD 2s',bay.x,bay.y-43,10,'#e0fbef');}
 if(s.job?.loaded&&s.job.type==='newspaper'){const p=PLACES[s.job.stops[s.job.index]];rect(c,p.x-12,p.y-15,24,24,'#fbebc9',6);rect(c,p.x-10,p.y-11,20,6,'#477c67',2);text(c,'POST',p.x,p.y+5,7,'#477c67');
  if(aim){const end=paperAim(s,aim.angle,aim.power),hit=dist(end,p)<48,perfect=dist(end,p)<16;const points=Array.from({length:17},(_,i)=>{const u=i/16;return {x:s.position.x+(end.x-s.position.x)*u,y:s.position.y+(end.y-s.position.y)*u-Math.sin(u*Math.PI)*35};});c.save();c.setLineDash([5,6]);line(c,points,perfect?'#ffe591':hit?'#c8f0cf':'#f0d2ae',3);c.setLineDash([]);c.strokeStyle=hit?'#e5f3c5':'#e6c2a3';c.lineWidth=2;c.beginPath();c.arc(end.x,end.y,perfect?16:22,0,TAU);c.stroke();text(c,perfect?'PERFECT':hit?'IN RANGE':'ADJUST YOUR AIM',end.x,end.y-30,10,hit?'#fff1c2':'#eed8bc');c.restore();}
 }
 if(map){for(const lane of SHORTCUTS){const p=lane.points[Math.floor(lane.points.length/2)],size=10/scale;drawEmblem(c,lane.kind==='express'?'truck':lane.kind==='lane'?'car':'bike',p.x,p.y,24/scale,colors[lane.kind],'#f2e5c7');if(e.discoveries.includes(lane.id))text(c,'✓',p.x+17/scale,p.y+4/scale,size,'#f9edc8');}}
}
