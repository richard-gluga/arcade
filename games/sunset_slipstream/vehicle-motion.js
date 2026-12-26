import {CARS,PAINTS,RIMS,NUMBERS} from './sunset-slipstream-garage.js';
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function carPose(run,steering=0){
 const d=run.dynamics,rolling=clamp(run.speed/2200,0,1);
 return {turn:clamp(((d?.steer??steering)*.34+(d?.yaw||0)*1.6+(d?.lateral||0)*.035)*rolling,-.6,.6),roll:clamp((d?.lateral??steering)*-.025,-.055,.055)*rolling,sliding:run.speed>2200&&Math.abs(run.x)<1.03&&(d?.slip||0)>.16};
}
// A small projected mesh supplies rear-quarter frames, including the exposed
// side windows and front wheel. Frames are cached; the road stays pixel scaled.
export function turningSprite(build,angle=0){
 const canvas=document.createElement('canvas');canvas.width=128;canvas.height=76;
 const c=canvas.getContext('2d'),car=CARS[build.car],paint=PAINTS[build.paint][1],rim=RIMS[build.rims][1];
 const roof={coupe:53,hatch:60,roadster:37,rally:57,muscle:51,wedge:47,gt:54,sport:53}[car.body]-(car.id>=8?3:0),w=car.body==='muscle'||car.body==='gt'?54:car.body==='roadster'?47:51+(car.id>=8?3:0);
 const sn=Math.sin(angle),cs=Math.cos(angle),faces=[],details=[];
 const depth=([x,y,z])=>z*cs-x*sn;
 const project=([x,y,z])=>{const d=depth([x,y,z]),scale=1/(1+d*.004);return [Math.round(64+(x*cs+z*sn)*scale*.96-sn*18),Math.round(73-y*scale-d*.21)];};
 const face=(color,points)=>faces.push({color,points,depth:points.reduce((n,p)=>n+depth(p),0)/points.length});
 const detail=(color,points)=>details.push({color,points});
 const shade=(hex,amount)=>'#'+hex.slice(1).match(/../g).map(n=>Math.round(clamp(parseInt(n,16)+amount,0,255)).toString(16).padStart(2,'0')).join('');
 // Ground, four tyres, and the long side panels remain visible during yaw.
 for(const side of [-1,1]){
  for(const z of [5,64]){
   const x=side*(w-1);face('#101b2b',[[x-7,0,z-5],[x+7,0,z-5],[x+7,17,z-5],[x-7,17,z-5]]);
   face('#152231',[[side*(w+5),0,z-5],[side*(w+5),0,z+13],[side*(w+5),17,z+13],[side*(w+5),17,z-5]]);
   face(rim,[[side*(w+5.2),4,z-1],[side*(w+5.2),4,z+9],[side*(w+5.2),13,z+9],[side*(w+5.2),13,z-1]]);
  }
  face(shade(paint,-24),[[side*w,8,0],[side*w,27,0],[side*(w-4),27,82],[side*(w-4),8,82]]);
  face(shade(paint,14),[[side*w,24,0],[side*w,27,0],[side*(w-4),27,82],[side*(w-4),24,82]]);
  face('#162d3f',[[side*(w-7),29,14],[side*29,roof-3,27],[side*28,roof-4,54],[side*(w-9),29,68]]);
  face('#6d9fa9',[[side*30,roof-5,29],[side*29,roof-6,51],[side*32,roof-12,51],[side*33,roof-11,29]]);
  face(paint,[[side*(w-7),28,13],[side*29,roof,25],[side*28,roof-1,55],[side*(w-9),28,69],[side*(w-10),29,65],[side*25,roof-4,53],[side*26,roof-3,28],[side*(w-10),29,17]]);
 }
 face(paint,[[-w,28,0],[w,28,0],[w-7,29,15],[-w+7,29,15]]);
 face(paint,[[-w+9,28,66],[w-9,28,66],[w-4,27,82],[-w+4,27,82]]);
 face(shade(paint,20),[[-29,roof,25],[29,roof,25],[28,roof-1,55],[-28,roof-1,55]]);
 face('#142e40',[[-w+7,29,14],[w-7,29,14],[29,roof-2,26],[-29,roof-2,26]]);
 detail('#6795a0',[[-28,roof-4,25],[28,roof-4,25],[31,roof-10,22],[-31,roof-10,22]]);
 if(car.body==='roadster')face('#182b3c',[[-29,roof+1,25],[29,roof+1,25],[28,roof,54],[-28,roof,54]]);
 detail(paint,[[-w,10,-.2],[w,10,-.2],[w,27,-.2],[-w,27,-.2]]);
 detail('#26323f',[[-w+2,9,-1],[w-2,9,-1],[w-2,20,-1],[-w+2,20,-1]]);
 for(const side of [-1,1]){
  const x=side*(w-19);detail('#ff6d70',[[x-12,15,-1.4],[x+12,15,-1.4],[x+12,20,-1.4],[x-12,20,-1.4]]);
  detail('#ffca9f',[[x-11,19,-1.5],[x+11,19,-1.5],[x+11,20,-1.5],[x-11,20,-1.5]]);
 }
 detail('#e9d9b5',[[-9,11,-1.6],[9,11,-1.6],[9,16,-1.6],[-9,16,-1.6]]);
 detail('#344352',[[-6,12,-1.7],[6,12,-1.7],[6,14,-1.7],[-6,14,-1.7]]);
 detail('#8c98a0',[[-w+3,8,-1.8],[w-3,8,-1.8],[w-3,10,-1.8],[-w+3,10,-1.8]]);
 if(car.id>=8){for(const side of [-1,1]){const x=side*(w-11);detail('#121d2a',[[x-7,21,-1.9],[x+7,21,-1.9],[x+7,26,-1.9],[x-7,26,-1.9]]);}detail('#203747',[[-w,3,-2],[w,3,-2],[w,8,-2],[-w,8,-2]]);for(const x of [-22,-11,0,11,22])detail('#111d2c',[[x-1,3,-2.1],[x+1,3,-2.1],[x+1,9,-2.1],[x-1,9,-2.1]]);}
 if(build.livery){const color=build.livery===4?'#78e5d4':build.livery===5?'#f4ce69':'#f5e4bd';for(const [a,b]of build.livery===1?[[-12,-5],[5,12]]:[[-8,8]]){
  face(color,[[a,28.2,0],[b,28.2,0],[b,29.2,14],[a,29.2,14]]);
  face(color,[[a,roof+.2,26],[b,roof+.2,26],[b,roof-.8,54],[a,roof-.8,54]]);
 }}
 if(build.fitted.aero||car.id>=8||['rally','sport'].includes(car.body)){const y=33+(build.fitted.aero||1)*2;
  for(const x of [-35,35])face('#17283a',[[x-2,25,-2],[x+2,25,-2],[x+2,y,-2],[x-2,y,-2]]);
  face('#16273a',[[-w-5,y,-4],[w+5,y,-4],[w+5,y+3,-4],[-w-5,y+3,-4]]);
  face(paint,[[-w-5,y+3,-4],[w+5,y+3,-4],[w+5,y+3,3],[-w-5,y+3,3]]);
 }
 // Coplanar badges and lamp faces draw with their parent plane, rather than
 // depth-sorting independently and disappearing behind the other half of it.
 for(const f of [...faces.sort((a,b)=>b.depth-a.depth),...details]){c.fillStyle=f.color;c.beginPath();f.points.map(project).forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();}
 if(build.livery===3){const [x,y]=project([0,23,-2]);c.fillStyle='#f5e4bd';c.fillRect(x-7,y-4,14,7);c.fillStyle='#203549';c.font='bold 6px monospace';c.textAlign='center';c.fillText(NUMBERS[build.number],x,y+2);}
 return canvas;
}
