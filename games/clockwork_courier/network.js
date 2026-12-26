import {roadCrossings} from './roadways.js';
import {terrainFactor} from './land.js';
const Q=1000000,EPS=1e-7,cache=new WeakMap();
export const pointKey=p=>`${Math.round(p.x*1000)},${Math.round(p.y*1000)}`;
const cross=(a,b)=>a.x*b.y-a.y*b.x;
function intersections(a,b,c,d){
 const r={x:b.x-a.x,y:b.y-a.y},s={x:d.x-c.x,y:d.y-c.y},v={x:c.x-a.x,y:c.y-a.y},den=cross(r,s);
 if(Math.abs(den)>EPS){const u=cross(v,s)/den,w=cross(v,r)/den;return u>=-EPS&&u<=1+EPS&&w>=-EPS&&w<=1+EPS?[[Math.max(0,Math.min(1,u)),Math.max(0,Math.min(1,w))]]:[];}
 if(Math.abs(cross(v,r))>EPS)return[];const rr=r.x*r.x+r.y*r.y,ss=s.x*s.x+s.y*s.y;if(!rr||!ss)return[];
 const ends=[];for(const [p,u]of [[a,0],[b,1]]){const w=((p.x-c.x)*s.x+(p.y-c.y)*s.y)/ss;if(w>=-EPS&&w<=1+EPS)ends.push([u,Math.max(0,Math.min(1,w))]);}for(const [p,w]of [[c,0],[d,1]]){const u=((p.x-a.x)*r.x+(p.y-a.y)*r.y)/rr;if(u>=-EPS&&u<=1+EPS)ends.push([Math.max(0,Math.min(1,u)),w]);}return ends;
}
export function invalidateNetwork(s){cache.delete(s);}
export function network(s){
 const existing=cache.get(s);if(existing?.source===s.tracks&&existing.trackCount===s.tracks.length&&existing.townCount===s.towns.length)return existing;
 const key=s.tracks.map(e=>`${e.id}:${e.a}:${e.b}:${e.length}:${e.fast}:${e.structure}`).join('|')+';'+s.towns.length;
 const old=cache.get(s);if(old?.key===key&&old.source===s.tracks)return old;
 const nodes=new Map(s.towns.map(t=>['t'+t.id,{key:'t'+t.id,x:t.x,y:t.y,town:t.id,links:[]}])) , coordinates=new Map(s.towns.map(t=>[pointKey(t),'t'+t.id])),edges=new Map(s.tracks.map(e=>[e.id,e])),cuts=new Map(),lines=[];
 for(const e of s.tracks){cuts.set(e.id,[{q:0,node:'t'+e.a},{q:Q,node:'t'+e.b}]);let length=0;for(let i=1;i<e.points.length;i++){const a=e.points[i-1],b=e.points[i],d=Math.hypot(b.x-a.x,b.y-a.y);if(d>EPS)lines.push({e,a,b,length,d,left:Math.min(a.x,b.x),right:Math.max(a.x,b.x),top:Math.min(a.y,b.y),bottom:Math.max(a.y,b.y)});length+=d;}}
 const junction=p=>{const coord=pointKey(p),key=coordinates.get(coord)||'j'+coord;if(!nodes.has(key)){nodes.set(key,{key,x:p.x,y:p.y,town:null,links:[]});coordinates.set(coord,key);}return key;};
 const ground=e=>!['overpass','tunnel'].includes(e.structure);
 lines.sort((a,b)=>a.left-b.left);
 for(let i=0;i<lines.length;i++){const a=lines[i];if(!ground(a.e))continue;for(let j=i+1;j<lines.length&&lines[j].left<=a.right+EPS;j++){const b=lines[j];if(a.e.id===b.e.id||!ground(b.e)||a.bottom<b.top-EPS||b.bottom<a.top-EPS)continue;for(const [u,v]of intersections(a.a,a.b,b.a,b.b)){const qa=Math.round((a.length+u*a.d)/a.e.length*Q),qb=Math.round((b.length+v*b.d)/b.e.length*Q);if((qa<2||qa>Q-2)&&(qb<2||qb>Q-2))continue;const p={x:a.a.x+(a.b.x-a.a.x)*u,y:a.a.y+(a.b.y-a.a.y)*u},node=junction(p);cuts.get(a.e.id).push({q:qa,node});cuts.get(b.e.id).push({q:qb,node});}}}
 const segments=new Map();
 for(const e of s.tracks){const list=cuts.get(e.id).sort((a,b)=>a.q-b.q).filter((v,i,a)=>!i||v.q-a[i-1].q>2);cuts.set(e.id,list);for(let i=1;i<list.length;i++){const a=list[i-1],b=list[i],id=`${e.id}:${a.q}:${b.q}`,block=ground(e)?[a.node,b.node].sort().join('|'):'grade:'+id,segment={id,edge:e.id,a:a.node,b:b.node,start:a.q,end:b.q,length:(b.q-a.q)/Q*e.length,block,fast:e.fast};segments.set(id,segment);nodes.get(a.node).links.push({...segment,to:b.node,from:a.node});nodes.get(b.node).links.push({...segment,to:a.node,from:b.node,start:b.q,end:a.q});}}
 const value={key,source:s.tracks,trackCount:s.tracks.length,townCount:s.towns.length,nodes,edges,cuts,segments,paths:new Map(),junctions:[...nodes.values()].filter(n=>n.town===null)};cache.set(s,value);return value;
}
export function pointOn(edge,q){let left=edge.length*q/Q;for(let i=1;i<edge.points.length;i++){const a=edge.points[i-1],b=edge.points[i],d=Math.hypot(b.x-a.x,b.y-a.y);if(left<=d||i===edge.points.length-1){const k=Math.min(1,left/(d||1));return{x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k,angle:Math.atan2(b.y-a.y,b.x-a.x)};}left-=d;}return edge.points[0];}
export const stepNode=(s,step,end=true)=>{const g=network(s),q=step[end?'b':'a'];return g.cuts.get(step.e)?.find(c=>Math.abs(c.q-q)<=2)?.node||'j'+pointKey(pointOn(g.edges.get(step.e),q));};
function blockFor(s,step){const g=network(s),e=g.edges.get(step.e),a=stepNode(s,step,false),b=stepNode(s,step);return {key:['overpass','tunnel'].includes(e.structure)?`grade:${e.id}:${Math.min(step.a,step.b)}:${Math.max(step.a,step.b)}`:[a,b].sort().join('|'),lane:e.fast?(a<b?1:-1):0};}
export function reservations(s,except=null){const used=new Map();for(const t of s.trains){if(t.id===except)continue;for(const step of t.plan||[]){const b=blockFor(s,step);if(!used.has(b.key))used.set(b.key,new Set());used.get(b.key).add(b.lane);}}return used;}
const reserved=(used,b)=>{const lanes=used?.get(b.key);return !!lanes&&(b.lane===0||lanes.has(0)||lanes.has(b.lane));};
export function findRoute(s,from,to,{kind='local',blocked=null,includeClosed=false}={}){
 const crossings=roadCrossings(s),g=network(s),start=typeof from==='number'?'t'+from:from,end=typeof to==='number'?'t'+to:to;if(start===end)return{cost:0,edges:[],steps:[],distance:0};if(!g.nodes.has(start)||!g.nodes.has(end))return null;
 const closed=new Set(includeClosed?[]:(s.weather?.damage||[]).map(d=>d.edge)),key=`${start}:${kind}:${[...closed].join(',')}`,saved=!blocked&&g.paths.get(key);let costs,previous;
 if(saved)({costs,previous}=saved);else{costs=new Map([[start,0]]);previous=new Map();const seen=new Set();while(true){let node=null,cost=Infinity;for(const [id,c]of costs)if(!seen.has(id)&&c<cost){node=id;cost=c;}if(node===null)break;seen.add(node);for(const leg of g.nodes.get(node).links){if(closed.has(leg.edge))continue;const e=g.edges.get(leg.edge),lane=e.fast?(leg.from<leg.to?1:-1):0;if(reserved(blocked,{key:leg.block,lane}))continue;const c=cost+leg.length/(e.fast?1.65:1)/terrainFactor(e,kind)+(g.nodes.get(leg.to).town===null?9:20)+crossings.filter(c=>c.edge===e.id&&c.rail*Q>Math.min(leg.start,leg.end)&&c.rail*Q<=Math.max(leg.start,leg.end)).length*108;if(c<(costs.get(leg.to)??Infinity)){costs.set(leg.to,c);previous.set(leg.to,leg);}}}if(!blocked){if(g.paths.size>192)g.paths.clear();g.paths.set(key,{costs,previous});}}
 if(!costs.has(end))return null;const steps=[];let node=end,distance=0;while(node!==start){const leg=previous.get(node);if(!leg||steps.length>=128)return null;steps.unshift({e:leg.edge,a:leg.start,b:leg.end});distance+=leg.length;node=leg.from;}return{cost:costs.get(end),edges:steps.map(p=>p.e),steps,distance};
}
// Split a moving itinerary at newly built switches without moving the locomotive.
export function reconcilePlans(s){const g=network(s);for(const t of s.trains){if(!t.plan?.length)continue;const out=[];let progress=t.progress;for(let i=0;i<t.plan.length;i++){const step=t.plan[i],list=g.cuts.get(step.e);if(!list)continue;const direction=Math.sign(step.b-step.a),position=i===0?step.a+(step.b-step.a)*t.progress:step.a,middle=list.map(c=>c.q).filter(q=>direction*(q-step.a)>2&&direction*(step.b-q)>2).sort((a,b)=>direction*(a-b)),points=[step.a,...middle,step.b];for(let j=1;j<points.length;j++){if(i===0&&direction*(points[j]-position)<-2)continue;if(!out.length)progress=(position-points[j-1])/(points[j]-points[j-1]);out.push({e:step.e,a:points[j-1],b:points[j]});}}if(out.length&&(out.length!==t.plan.length||out.some((p,i)=>['e','a','b'].some(k=>p[k]!==t.plan[i]?.[k])))){t.plan=out;t.progress=Math.max(0,Math.min(1,progress));t.edge=out[0].e;}}s.signals=s.signals.filter(x=>g.nodes.has(x.node));}
export function bestStop(s,at,cargo,kind){const targets=[...new Set(cargo.map(p=>p.to))].filter(id=>id!==at&&findRoute(s,at,id,{kind}));if(!targets.length)return null;const urgent=cargo.filter(p=>p.age>(p.deadline??25)*.85).sort((a,b)=>b.age/(b.deadline??25)-a.age/(a.deadline??25))[0];if(urgent&&findRoute(s,at,urgent.to,{kind}))return urgent.to;
 const memo=new Map(),solve=(node,mask)=>{if(!mask)return{cost:0,first:null};const key=node+':'+mask;if(memo.has(key))return memo.get(key);let best={cost:Infinity,first:null};for(let i=0;i<targets.length;i++)if(mask&(1<<i)){const path=findRoute(s,node,targets[i],{kind});if(!path)continue;const next=solve(targets[i],mask&~(1<<i)),cost=path.cost+next.cost;if(cost<best.cost)best={cost,first:targets[i]};}memo.set(key,best);return best;};return solve(at,(1<<targets.length)-1).first;
}
export function pathReserved(s,id){return s.trains.some(t=>t.edge===id||t.plan?.some(p=>p.e===id));}
