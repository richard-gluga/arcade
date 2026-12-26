import {ZONES} from './saga-content.js';

export const STREET={x:0,y:966,w:2880,h:68};

// Ground footprints, not the height of the illustration. Shared with scenery.
export const LAMPS=[[700,470],[1048,470],[700,850],[1048,850],[570,1035],[1010,1035],[1510,1035],[1640,950],[1570,1390],[560,1350],[958,1350],[1240,1350],[2152,496],[2656,394],[2336,832],[2232,1048],[2432,1464],[1904,1720],[1120,1784],[448,1712],[2656,1792],[2816,1464]];
export const BLEACHERS=Array.from({length:9},(_,i)=>[1840+i%3*55,1114-Math.floor(i/3)*20]);
export const BENCHES=[[164,597],[1554,482],[1740,548],[1694,780],[608,420],[1134,440],[728,684],[1030,684],[566,1390],[965,1064],[2216,548],[2696,852],[2392,1576],[1384,1792],...BLEACHERS];
export const PLANTERS=[[580,560,40,105],[1140,475,112,28],[486,475,70,28],[700,750,80,40],[968,750,80,40],[100,618,132,24]];
export const CAFE_TABLES=[732,850];
export const REGIONAL_BENCHES={harbor:[[870,100]],pines:[[500,604]],fair:[[260,424],[620,330],[600,600]],downtown:[[500,310]],rival:[[462,340]],roof:[[505,309]],station:[[260,397],[710,397]]};
const descriptions={
 bench:['A little breathing room','No homework has ever successfully chased anyone onto this bench. Take a proper break.'],
 lamp:['Street lamp','A dependable street lamp. It has a brighter future than the cafeteria fluorescent lights.'],
 planter:['Campus planter','The gardening club requests that you admire the plants with your eyes, rather than your shoes.'],
 bed:['Raised growing bed','These are somebody’s carefully tended plants. Follow the paths around the beds.'],
 bicycle:['Bicycle rack','Three bicycles, four locks, and one owner who has definitely forgotten where they parked.'],
 table:['Café pavement table','A ring-shaped coffee stain marks the spot where somebody solved exactly one homework problem.'],
 wall:['Low campus wall','The wall keeps the campus garden off the footpath. There is a wide entrance near the fountain.'],
 fountain:['Campus fountain','The fountain contains 47 wishes and one waterproof calculator. Neither is accepting withdrawals.'],
 noticeboard:['Noticeboard frame','Student notices, club posters, and an unusually official goose memo. Read the front of the board.'],
 shelter:['Bus shelter','A dry place to wait. The bus-stop sign has local and regional travel options.'],
 machine:['Campus fixture','This trusty machine has a solid base and a suspiciously complicated personality. Walk round to the front to use it.'],
 statue:['Stone reader','A dedicated reader. Still on the same chapter after several decades.'],
 tree:['Tree trunk','A full-time provider of shade. The roots are not a shortcut.'],
 car:['A very patient driver','“After you, professor.” The driver waits for pedestrians. Go around the car or let it pass.']
};
function prop(id,kind,x,y,w,h,extra={}){const [name,description]=descriptions[kind];return {id:'scenery-'+id,kind,name,description,x,y,w,h,...extra};}
const bench=(id,x,y)=>prop(id,'bench',x-24,y-12,48,24,{drawX:x,drawY:y,rest:true});
const lamp=(id,x,y)=>prop(id,'lamp',x-5,y-3,10,6,{drawX:x,drawY:y});
const pot=(id,x,y,scale=1)=>prop(id,'planter',x-8*scale,y-5*scale,16*scale,14*scale);
const campus=[...BENCHES.map(([x,y],i)=>bench('bench-'+i,x,y)),...LAMPS.map(([x,y],i)=>lamp('lamp-'+i,x,y)),...PLANTERS.map(([x,y,w,h],i)=>prop('planter-'+i,'planter',x,y,w,h)),
 prop('return-hatch','machine',542,378,35,27),prop('vending-base','machine',1444,830,39,26),prop('statue-base','statue',1688,509,33,15),
 prop('fountain','fountain',816,555,128,82,{rest:true}),prop('board','noticeboard',746,519,53,13),prop('bus-roof','shelter',933,1039,65,5),
 ...CAFE_TABLES.map(x=>prop('table-'+x,'table',x-18,1336,36,23,{rest:true})),
 ...[1090,1110,1130].map(x=>prop('bike-'+x,'bicycle',x-7,824,28,13)),
 ...Array.from({length:6},(_,i)=>prop('garden-'+i,'bed',92+i%3*48,672+Math.floor(i/3)*64,38,47)),
 ...Array.from({length:10},(_,i)=>prop('orchard-'+i,'bed',1044+i%5*62,1812+Math.floor(i/5)*48,50,35)),
 ...Array.from({length:45},(_,i)=>280+i*25).filter(x=>!(x>790&&x<968)).map(x=>prop('wall-'+x,'wall',x,903,24,15)),
 ...[[2128,396],[2240,396],[2128,516]].map(([x,y])=>prop('quad-bed-'+x+'-'+y,'planter',x-22,y-17,44,34)),
 ...Array.from({length:8},(_,i)=>pot('glass-pot-'+i,2440+i*46,912+Math.sin(i)*11,1.2))
];
const cache=new Map([[null,campus]]);
export function regionProps(z){const id=Object.keys(ZONES).find(id=>ZONES[id]===z);return furnishings(id);}
export function furnishings(room=null){if(cache.has(room))return cache.get(room);const z=ZONES[room],props=[];
 if(z){
  if(z.outdoor){for(const p of z.spots)if(['transit','night','rest'].includes(p.action)){props.push(lamp('lamp-'+p.id,p.x+42,p.y-3));if(p.action!=='night')props.push(bench('bench-'+p.id,p.x-48,p.y-22));}
   for(const [x,y]of [[55,700],[970,690],[960,210]])if(!(z.theme==='harbor'&&x<160||z.theme==='pines'&&x>900&&y<520))props.push(prop('tree-'+x+'-'+y,'tree',x-7,y-5,14,10));
  }else for(const x of [60,970])for(const y of [110,710])props.push(pot('pot-'+x+'-'+y,x,y,1.4));
  for(const [i,[x,y]]of (REGIONAL_BENCHES[z.theme]||[]).entries())props.push(bench('bench-extra-'+i,x,y));
  if(z.theme==='pines')for(const [x,y]of [[420,260],[584,260],[60,340],[440,580],[580,570],[960,610]])props.push(prop('pine-'+x,'tree',x-9,y-6,18,12));
  if(z.theme==='club')for(const [x,y]of [[62,210],[970,210],[62,530],[970,530]])props.push(pot('club-pot-'+x+'-'+y,x,y,2));
 }else{for(const x of [62,578])props.push(pot('room-pot-'+x,x,190,1.1));}
 cache.set(room,props);return props;
}
export function touches(x,y,p,pad=8){return x>p.x-pad&&x<p.x+p.w+pad&&y>p.y-pad&&y<p.y+p.h+pad;}
const buckets=new Map();
export function sceneryAt(x,y,room=null){let grid=buckets.get(room);if(!grid){grid=new Map();for(const p of furnishings(room))for(let xx=Math.floor((p.x-8)/64);xx<=Math.floor((p.x+p.w+8)/64);xx++)for(let yy=Math.floor((p.y-8)/64);yy<=Math.floor((p.y+p.h+8)/64);yy++){const key=xx+':'+yy;if(!grid.has(key))grid.set(key,[]);grid.get(key).push(p);}buckets.set(room,grid);}return grid.get(Math.floor(x/64)+':'+Math.floor(y/64))?.find(p=>touches(x,y,p));}
export function objectDistance(s,p){return Math.hypot(Math.max(p.x-s.x,0,s.x-p.x-p.w),Math.max(p.y-s.y,0,s.y-p.y-p.h));}
export function nearbyObjects(s){return [...furnishings(s.room),...(!s.room?traffic.cars:[])].map(p=>({...p,object:p,type:'scenery',x:p.x+p.w/2,y:p.y+p.h,distance:objectDistance(s,p)})).filter(p=>p.distance<34);}

// Traffic is transient scenery, separate from saved progress. Physics and art
// read these exact cars. Menus/blur stop stepping it; cars never damage players.
export function createTraffic(){return {
 cars:[],
 reset(actors=[]){this.cars=[[-80,STREET.y+6,27],[587,STREET.y+40,-32],[1254,STREET.y+6,27]].map(([x,y,speed],i)=>({...prop('car-'+i,'car',x,y,58,25),speed,color:['#c49a80','#86a7b5','#d1b47c'][i],stopped:false}));for(const [i,c]of this.cars.entries())if(actors.some(a=>touches(a.x,a.y,c,14))){c.x=c.speed>0?-80:STREET.w+80;while(this.cars.slice(0,i).some(o=>o.y===c.y&&Math.abs(o.x-c.x)<c.w+16))c.x-=Math.sign(c.speed)*(c.w+40);}},
 blocks(x,y){return this.cars.find(c=>touches(x,y,c));},
 step(dt,actors=[]){if(!(dt>0))return;dt=Math.min(dt,.05);for(const c of this.cars){const dx=c.speed*dt,lead=c.speed>0?{x:c.x+c.w,y:c.y,w:35,h:c.h}:{x:c.x-35,y:c.y,w:35,h:c.h};const next={...c,x:c.x+dx};
  c.stopped=actors.some(a=>touches(a.x,a.y,lead)||touches(a.x,a.y,next))||this.cars.some(o=>o!==c&&o.y===c.y&&(touches(o.x,o.y+c.h/2,lead,12)||touches(o.x+o.w,o.y+c.h/2,lead,12)));
  if(c.stopped)continue;c.x+=dx;if(c.speed>0?c.x>STREET.w+80:c.x< -80){const x=c.speed>0?-80:STREET.w+80;if(!actors.some(a=>touches(a.x,a.y,{...c,x},14))&&!this.cars.some(o=>o!==c&&o.y===c.y&&Math.abs(o.x-x)<c.w+16))c.x=x;}
 }}
};}
export const traffic=createTraffic();
