import test from 'node:test';
import assert from 'node:assert/strict';
import {newLife,move,followPath,action} from '../core.js';
import {WORLD,walkable,canStand,route,ensureWalkable,nearest,moveBody} from '../world.js';
import {STREET,furnishings,traffic,createTraffic,touches,sceneryAt} from '../objects.js';
import {validState,emptyState} from '../progress.js';

test('visible benches, planters, lamps, bikes, beds and regional furnishings have solid ground footprints',()=>{
 for(const room of [null,'home','harbor','pines','fairground','station'])for(const p of furnishings(room))assert(!walkable(p.x+p.w/2,p.y+p.h/2,room),room+' '+p.id);
 assert(walkable(880,928),'campus entrance remains open');assert(walkable(584,470),'old stairs stay accessible');assert(walkable(1096,456),'the cat can be approached');assert(walkable(688,1360),'the trolley stop stays accessible');
});
test('walking and sprinting cannot tunnel through a planter even with a large delta; diagonal input slides along its edge',()=>{
 for(const dt of [.05,1]){const s=newLife(0,1);Object.assign(s,{x:630,y:600});move(s,-1,0,dt,true);assert(s.x>=628);assert(walkable(s.x,s.y));}
 const s=newLife(0,1);Object.assign(s,{x:630,y:600});for(let i=0;i<12;i++)move(s,-1,1,.05);assert(s.x>=628);assert(s.y>620);assert(walkable(s.x,s.y));
});
test('traffic yields before pedestrians and resumes without driving through them',()=>{
 const t=createTraffic();t.reset();const c=t.cars[1],person={x:550,y:1018};for(let i=0;i<300;i++){t.step(.05,[person]);assert(!touches(person.x,person.y,c));}assert(c.stopped);assert.equal(c.x,587);t.step(0,[]);assert.equal(c.x,587);for(let i=0;i<30;i++)t.step(.05,[]);assert(c.x<560);assert(!c.stopped);
 const saved={x:600,y:1018};t.reset([saved]);assert(!t.cars.some(c=>touches(saved.x,saved.y,c)),'resume never places a car on the player');
 t.reset([{x:1260,y:984}]);assert(t.cars[2].x<t.cars[0].x-58,'relocated cars queue separately off screen');for(let i=0;i<2400;i++){t.step(.05,[]);assert(Math.abs(t.cars[2].x-t.cars[0].x)>58,'cars remain separate through a complete circuit');}assert(t.cars.some(c=>c.speed>0&&c.x>0),'queued cars re-enter the road');
});
test('traffic stays on a continuous clear road and only wraps beyond the expanded world',()=>{
 assert.equal(STREET.w,WORLD.w);const t=createTraffic();t.reset();
 for(const c of t.cars)for(const p of furnishings())assert(!(p.x<STREET.w&&p.x+p.w>0&&p.y<c.y+c.h&&p.y+p.h>c.y),'street fixture outside traffic lanes: '+p.id);
 const c=t.cars[2];c.x=WORLD.w-30;t.step(.05,[]);assert(c.x>WORLD.w-30,'continues past the former street end');c.x=STREET.w+79;t.step(.05,[]);assert(c.x>STREET.w,'waits off screen if the entry lane is occupied');t.cars[0].x=200;t.step(.05,[]);assert.equal(c.x,-80);
});
test('player movement stops at the actual car, and route following walks around it to the other side',()=>{
 traffic.reset();try{const s=newLife(0,1);Object.assign(s,{x:550,y:1018});move(s,1,0,1,true);assert(s.x<=579);assert(!traffic.blocks(s.x,s.y));const path=route(s,{x:700,y:1018}),end=path.at(-1);assert(end);for(let n=0;n<2000&&path.length;n++){followPath(s,path,.02);assert(canStand(s.x,s.y));}assert.equal(path.length,0);assert.equal(s.x,end.x);assert.equal(s.y,end.y);}finally{traffic.cars=[];}
});
test('clicking solid scenery routes to a reachable edge and characters cannot cut its corners',()=>{
 const s=newLife(0,1);Object.assign(s,{x:664,y:710});const p=furnishings().find(p=>p.kind==='bench'&&p.drawX===728),path=route(s,{x:728,y:684});assert(path.length);for(let n=0;n<1800&&path.length;n++){followPath(s,path,.05);assert(walkable(s.x,s.y));}assert.equal(path.length,0);assert.equal(nearest(s)?.id,p.id);
 const npc={x:630,y:600};moveBody(npc,-150,0);assert(npc.x>=628,'classmates obey the same scenery boundaries');
});
test('old saves embedded in new furnishings move to nearby clear ground without changing resources or progression',()=>{
 const s=newLife(0,1);Object.assign(s,{x:728,y:684});const before=structuredClone(s);assert(ensureWalkable(s));assert(walkable(s.x,s.y));assert(Math.hypot(s.x-before.x,s.y-before.y)<=64);assert.deepEqual({...s,x:before.x,y:before.y},before);assert(validState({...emptyState(),life:s}));assert(!ensureWalkable(s));
});
test('scenery interactions retain important destination priority and a bench break uses existing time/recovery rules',()=>{
 const s=newLife(0,1);Object.assign(s,{x:728,y:718,energy:30,mood:30});assert.equal(nearest(s)?.type,'scenery');const cash=s.cash,merit=s.merit,minute=s.minute;assert(action(s,'rest').ok);assert.equal(s.minute,minute+30);assert(s.energy>50);assert.equal(s.cash,cash);assert.equal(s.merit,merit);Object.assign(s,{x:772,y:554});assert.equal(nearest(s).id,'board');assert(!sceneryAt(s.x,s.y));
});
