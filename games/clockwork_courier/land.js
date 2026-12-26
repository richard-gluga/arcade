// Surveyed geography is deterministic and shared by quotes, dispatch and map art.
export const LAND=[
 {x:850,y:370,rx:120,ry:130,kind:'hill',name:'Copper Hills'},
 {x:1190,y:860,rx:240,ry:170,kind:'hill',name:'Heather Ridge'},
 {x:535,y:1030,rx:210,ry:200,kind:'marsh',name:'Willow Wetlands'},
 {x:1810,y:430,rx:240,ry:260,kind:'hill',name:'Eastern Heights'},
 ...Array.from({length:12},(_,i)=>({x:2300+(i%4)*630,y:420+Math.floor(i/4)*1050,rx:180+(i%3)*30,ry:230,kind:i%3===1?'marsh':'hill',name:i%3===1?'Wetlands':'Highlands'}))
];
export const landAt=p=>LAND.find(z=>((p.x-z.x)/z.rx)**2+((p.y-z.y)/z.ry)**2<1)?.kind||'plain';
const cache=new WeakMap();
export function survey(edge){
 let found=cache.get(edge);if(found?.points===edge.points)return found.value;
 let hill=0,marsh=0,length=0;
 for(let i=1;i<edge.points.length;i++){const a=edge.points[i-1],b=edge.points[i],d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.max(1,Math.ceil(d/30));for(let j=0;j<n;j++){const k=(j+.5)/n,kind=landAt({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k});if(kind==='hill')hill+=d/n;if(kind==='marsh')marsh+=d/n;}length+=d;}
 const value={hill:hill/(length||1),marsh:marsh/(length||1),fee:Math.ceil(hill*.04+marsh*.025),label:hill>length*.15?'Hills':marsh>length*.15?'Wetlands':'Lowlands'};cache.set(edge,{points:edge.points,value});return value;
}
export function terrainFactor(edge,kind='local'){if(['tunnel','overpass'].includes(edge.structure))return 1;const t=survey(edge);return 1/(1+t.hill*(kind==='freight'?.8:.45)+t.marsh*.25);}
export const structurePrice=(edge,kind)=>kind==='overpass'?80+edge.cost*8:kind==='tunnel'?110+edge.cost*12:0;
export function parcelTerms(a,b){const length=Math.hypot(b.x-a.x,b.y-a.y),t=survey({points:[a,b]});return {deadline:Math.ceil(Math.max(25,12+length/72*2.3*(1+t.hill*.45+t.marsh*.25))),fare:6+Math.min(6,Math.floor(length/550))};}
