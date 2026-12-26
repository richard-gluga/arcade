// Road crossings are independent of railway switches: a road never joins a rail route.
const cache=new WeakMap(),Q=1000000;
export const CROSSING_PRICE=12,MAX_ROADS=24,MAX_CROSSINGS=128;
export const roadPoint=t=>({x:Math.min(4760,t.x+60),y:Math.min(3245,t.y+48)});
export const lineLength=points=>points.slice(1).reduce((n,p,i)=>n+Math.hypot(p.x-points[i].x,p.y-points[i].y),0);
export function along(line,q){let left=line.length*q;for(let i=1;i<line.points.length;i++){const a=line.points[i-1],b=line.points[i],d=Math.hypot(b.x-a.x,b.y-a.y);if(left<=d||i===line.points.length-1){const k=Math.max(0,Math.min(1,left/(d||1)));return{x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k,angle:Math.atan2(b.y-a.y,b.x-a.x)};}left-=d;}return {...line.points[0],angle:0};}
function segments(line){let distance=0;return line.points.slice(1).map((b,i)=>{const a=line.points[i],length=Math.hypot(b.x-a.x,b.y-a.y),segment={a,b,length,distance};distance+=length;return segment;});}
export function roadIntersections(edge,road){
  const hits=[];let overlap=false;
  for(const a of segments(edge))for(const b of segments(road)){
    const ax=a.b.x-a.a.x,ay=a.b.y-a.a.y,bx=b.b.x-b.a.x,by=b.b.y-b.a.y,dx=b.a.x-a.a.x,dy=b.a.y-a.a.y,den=ax*by-ay*bx;
    if(Math.abs(den)<1e-8){if(a.length&&b.length&&Math.abs(dx*ay-dy*ax)/a.length<5){const u=(dx*ax+dy*ay)/(a.length*a.length),v=u+(bx*ax+by*ay)/(a.length*a.length);if((Math.min(1,Math.max(u,v))-Math.max(0,Math.min(u,v)))*a.length>24)overlap=true;}continue;}
    const u=(dx*by-dy*bx)/den,v=(dx*ay-dy*ax)/den;if(u<0||u>1||v<0||v>1)continue;
    const rail=(a.distance+a.length*u)/edge.length,street=(b.distance+b.length*v)/road.length;
    if(hits.some(h=>Math.abs(h.rail-rail)*edge.length<18))continue;
    hits.push({key:`${edge.id}:${road.id}:${Math.round(rail*Q)}`,edge:edge.id,road:road.id,rail,street,x:a.a.x+u*ax,y:a.a.y+u*ay,angle:Math.atan2(ay,ax)});
  }
  return {hits,overlap};
}
export function invalidateRoadways(s){cache.delete(s);}
export function roadCrossings(s){
  if(!s.rival?.roads.length)return [];
  const key=s.tracks.map(e=>`${e.id}:${e.structure}:${e.length}`).join('|')+';'+s.rival.roads.length,old=cache.get(s);
  if(old?.key===key&&old.tracks===s.tracks&&old.roads===s.rival.roads)return old.hits;
  const hits=s.tracks.filter(e=>e.structure==='surface').flatMap(e=>s.rival.roads.flatMap(r=>roadIntersections(e,r).hits));
  cache.set(s,{key,tracks:s.tracks,roads:s.rival.roads,hits});return hits;
}
export function crossingQuote(s,points){
  if(!s.rival?.roads.length)return {count:0,cost:0,overlap:false};
  const edge={id:0,points,length:lineLength(points)},results=s.rival.roads.map(r=>roadIntersections(edge,r)),count=results.reduce((n,r)=>n+r.hits.length,0);
  return {count,cost:count*CROSSING_PRICE,overlap:results.some(r=>r.overlap)};
}
export function cleanGates(s){if(s.rival){const keys=new Set(roadCrossings(s).map(c=>c.key));s.rival.gates=s.rival.gates.filter(g=>keys.has(g.key));}}
function trainDistance(s,t,c){const step=t.plan?.[0],e=s.tracks.find(e=>e.id===t.edge);if(!step||!e||c.edge!==e.id)return Infinity;const at=(step.a+(step.b-step.a)*t.progress)/Q;return(c.rail-at)*e.length*Math.sign(step.b-step.a);}
function truckDistance(s,t,c){const r=s.rival.roads.find(r=>r.id===t.road);return r&&r.id===c.road?(c.street-t.progress)*r.length*(t.from===r.a?1:-1):Infinity;}
// Reserve enough clearance for the whole vehicle. Oldest waiting traffic gets the next turn.
export function crossingAdvance(s,t,kind,line,position,direction,advance,speed,dt){
  if(!s.rival?.roads.length)return advance;
  const crossings=roadCrossings(s).filter(c=>c[kind==='rail'?'edge':'road']===line.id),tail=kind==='rail'?34+t.cargo.length*13:27;
  for(const c of crossings){const distance=((kind==='rail'?c.rail:c.street)-position)*line.length*direction;
    if(distance>advance+38||distance< -tail)continue;
    let gate=s.rival.gates.find(g=>g.key===c.key);
    if(!gate){const peers=kind==='rail'?s.rival.trucks:s.trains,closer=kind==='rail'?truckDistance:trainDistance;
      const older=peers.some(other=>{const d=closer(s,other,c);return d>=-5&&d<40&&other.queue>t.queue+.1;});
      if(!older&&s.rival.gates.length<MAX_CROSSINGS){gate={key:c.key,kind,owner:t.id,remaining:0};s.rival.gates.push(gate);}
    }
    if(gate?.kind===kind&&gate.owner===t.id)gate.remaining=Math.min(8,(tail+50)/Math.max(12,speed)+.25);
    else{advance=Math.min(advance,Math.max(0,distance-26));t.queue=Math.min(99999,t.queue+dt);if(kind==='rail')s.metrics.signalWait=Math.min(1e9,s.metrics.signalWait+dt);}
  }
  return advance;
}
