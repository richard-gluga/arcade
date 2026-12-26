import {XS,YS} from './grid.js';
import {clamp} from './world.js';

export const CROSSINGS=YS.slice(1,-1).flatMap((y,row)=>XS.slice(0,5).map((x,col)=>({id:row*5+col,x,y})));
// Continuous traffic: the saved city clock gives every car the same position
// after a restore, without stopping the city at timed junctions.
export function cityTraffic(t){const original=Array.from({length:18},(_,i)=>{const horizontal=i%2===0,speed=30+(i%4)*9,span=1800,offset=(t*speed+i*237)%(span*2),forward=offset<span,pos=forward?offset:2*span-offset;
 return {id:i,x:horizontal?200+pos:XS[(i*3+1)%6]+(forward?17:-17),y:horizontal?YS[(i*5+1)%6]+(forward?17:-17):200+pos*1600/1800,angle:horizontal?(forward?0:Math.PI):(forward?Math.PI/2:-Math.PI/2),color:['#d58b52','#688b85','#e7d7aa','#ad6970'][i%4],vehicle:i%7===0?'van':'hatchback'};});
 const south=Array.from({length:18},(_,i)=>{const horizontal=i%2===0,span=horizontal?1800:1180,phase=(t*(32+i%4*7)+i*197)%(span*2),forward=phase<span,pos=forward?phase:span*2-phase,lane=forward?17:-17;return {id:18+i,x:horizontal?200+pos:XS[Math.floor(i/2)%XS.length]+lane,y:horizontal?YS[6+Math.floor(i/2)%4]+lane:1900+pos,angle:horizontal?(forward?0:Math.PI):(forward?Math.PI/2:-Math.PI/2),color:['#e4bd62','#829fc0','#d68b75','#74a493','#d7d2b6'][i%5],vehicle:i%5===0?'van':'hatchback'};});return [...original,...south];}
// Each pedestrian has a staggered crossing rhythm. They wait at the kerb,
// walk to the opposite pavement, then turn back on their next crossing.
export function pedestriansAt(t){const crossing=CROSSINGS.flatMap((l,i)=>[0,1].map(n=>{const clock=t+i*3.7+n*8,phase=clock%24,walk=phase>=18,u=clamp((phase-18)/6,0,1),direction=(Math.floor(clock/24)+i+n)%2?1:-1,horizontal=n===0,pos=(-62+124*u)*direction;
 return {id:i*2+n,x:l.x+(horizontal?pos:58),y:l.y+(horizontal?-58:pos),angle:horizontal?(direction>0?0:Math.PI):(direction>0?Math.PI/2:-Math.PI/2),walking:walk,color:['#c87559','#49857d','#e0ad55','#7c7299'][i%4]};}));
 const strolling=Array.from({length:24},(_,i)=>{const col=i%5,row=Math.floor(i/5)*2,x=XS[col]+60,y=YS[row]+60,w=XS[col+1]-XS[col]-120,h=YS[row+1]-YS[row]-120,u=(t*16+i*83)%(2*(w+h));let dx,dy,angle;if(u<w){dx=u;dy=0;angle=0;}else if(u<w+h){dx=w;dy=u-w;angle=Math.PI/2;}else if(u<2*w+h){dx=2*w+h-u;dy=h;angle=Math.PI;}else{dx=0;dy=2*(w+h)-u;angle=-Math.PI/2;}return {id:100+i,x:x+dx,y:y+dy,angle,walking:true,color:['#dca665','#8d759d','#5c9387','#d18779'][i%4]};});return [...crossing,...strolling];}
export function sweptDistance(a,b,p){const dx=b.x-a.x,dy=b.y-a.y,u=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(a.x+dx*u-p.x,a.y+dy*u-p.y);}
