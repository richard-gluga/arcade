import {hullBounds} from './orbital-hull.js';

// Keep full-size hull geometry. Large ships get approach lanes along their
// forward decks and a larger battlefield; weapons retain their actual ranges.
export function battleArena(modules){
 const b=hullBounds(modules),radius=b.radius*54+60;
 const extended=modules.length>25||b.minX< -4||b.maxX>4||b.minY< -2||b.maxY>2;
 const columns=new Map();for(const m of modules)columns.set(m.x,Math.min(columns.get(m.x)??Infinity,m.y));
 const lanes=[...columns].sort((a,b)=>a[0]-b[0]);
 return {extended,radius,left:Math.min(0,360-radius-80),right:Math.max(720,360+radius+80),top:extended?Math.min(0,656-radius-600):0,bottom:Math.max(900,656+radius+90),breach:Math.max(805,656+radius),
  entry(x){if(!extended)return {x,y:-35,approach:0};
   const f=Math.max(0,Math.min(.99999,x/720)),lane=lanes[Math.floor(f*lanes.length)],offset=(f*lanes.length%1-.5)*48;
   const approach=Math.min(0,656+lane[1]*54-600);
   return {x:360+lane[0]*54+offset,y:approach-35,approach};
  }
 };
}
