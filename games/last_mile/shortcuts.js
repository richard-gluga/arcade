// Entrances touch public roads. Narrow corridors are carved into scenery too.
const bikes=['bicycle','roadbike'],light=[...bikes,'hatchback'];
export const SHORTCUTS=[
 {id:0,name:'Rosewood alley',kind:'alley',width:28,vehicles:bikes,points:[[200,360],[560,360]]},
 {id:1,name:'Library cut-through',kind:'alley',width:28,vehicles:bikes,points:[[560,1320],[920,1320]]},
 {id:2,name:'Fountain park path',kind:'park',width:30,vehicles:bikes,points:[[920,1000],[1015,945],[1185,945],[1280,1000]]},
 {id:3,name:'Canal jump',kind:'ramp',width:32,vehicles:bikes,points:[[392,1800],[392,2120]]},
 {id:4,name:'Market service lane',kind:'lane',width:46,vehicles:light,points:[[920,680],[1280,680]]},
 {id:5,name:'Willow garden trail',kind:'park',width:32,vehicles:bikes,points:[[200,2920],[560,2920]]},
 {id:6,name:'West freight express',kind:'express',width:34,vehicles:['hatchback','van','truck'],points:[[200,1480],[140,1480],[140,3080],[200,3080]]},
 {id:7,name:'Warehouse service yard',kind:'lane',width:48,vehicles:[...light,'van'],points:[[1280,1640],[1640,1640]]},
].map(s=>({...s,points:s.points.map(([x,y])=>({x,y}))}));
export function segmentProjection(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy),u=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(length*length||1)));return {distance:Math.hypot(p.x-a.x-dx*u,p.y-a.y-dy*u),u,length};}
export function shortcutAt(p,vehicle=null){for(const s of SHORTCUTS){if(vehicle&&!s.vehicles.includes(vehicle))continue;let travelled=0;const length=s.points.slice(1).reduce((n,b,i)=>n+Math.hypot(b.x-s.points[i].x,b.y-s.points[i].y),0);for(let i=1;i<s.points.length;i++){const q=segmentProjection(p,s.points[i-1],s.points[i]);if(q.distance<s.width/2)return {...s,along:travelled+q.u*q.length,length};travelled+=q.length;}}return null;}
export function shortcutBlocked(p,vehicle,speed=0,from=p){const s=shortcutAt(p);if(!s||!vehicle)return false;if(!s.vehicles.includes(vehicle))return s.along>52&&s.along<s.length-52;
 return s.kind==='ramp'&&p.y>1970&&p.y<2038&&!(from.y>1970&&from.y<2038)&&speed<55;}
export const shortcutSurface=(p,id)=>{const s=shortcutAt(p,id);return s?s.kind==='express'?1.18:1.06:0;};
export function rampHeight(p,id){const s=shortcutAt(p,id);return s?.kind==='ramp'&&p.y>1940&&p.y<2060?Math.sin((p.y-1940)/120*Math.PI)*35:0;}
export const HIDEOUTS=[{name:'Fountain garden',x:1040,y:1040},{name:'Library courtyard',x:380,y:1280},{name:'Warehouse court',x:1460,y:1740},{name:'Willow trees',x:400,y:3000}];
