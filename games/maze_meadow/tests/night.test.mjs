import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,mazeForRun,route,step,move,settle,collectStar} from '../maze.js';
import {emptyState,validState,upgradeState,canReplace,mergeRecords,torchTimeLimit,TORCH_FADE_MS,isCaught} from '../contract.js';
import {advanceNight,captureNight,torchLight,torchRay,lightPolygon,torchIllumination} from '../night.js';

const fixture=()=>({...emptyState(),run:newRun('night')});
const tick=(r,m,ms)=>{const events=[];for(let left=ms;left>0&&!r.night.caught;left-=50)events.push(...advanceNight(r,m,Math.min(50,left)));return events;};
test('Midnight starts larger, with seven reachable stars and three safely placed sleeping sprites',()=>{
  for(let i=0;i<50;i++){
    const s=fixture(),r=s.run,m=mazeForRun(r);assert.ok(validState(s));assert.equal(m.cols,14);assert.equal(m.rows,11);assert.equal(r.stars.spots.length,7);
    assert.equal(r.night.remainingMs,120000);assert.equal(r.night.fadeMs,0);assert.equal(new Set(r.night.creatures.map(c=>c.position)).size,3);
    for(const c of r.night.creatures){assert.ok(route(m,0,c.position).length>=8);assert.equal(c.chaseMs,0);assert.notEqual(c.position,m.cells.length-1);}
    assert.deepEqual(mazeForRun(upgradeState(s).run),m);
  }
  assert.equal(torchTimeLimit(999999),186400);
});
test('torch countdown fades continuously for thirty seconds and keeps a small dim forward glow',()=>{
  const s=fixture(),r=s.run,m=mazeForRun(r);r.night.remainingMs=10050;
  assert.deepEqual(tick(r,m,100),['warning']);assert.equal(r.night.fadeMs,0);
  assert.ok(tick(r,m,9950).includes('fading'));assert.equal(r.night.remainingMs,0);assert.equal(r.night.fadeMs,0);
  let previous=torchLight(r.night);
  for(let i=0;i<60;i++){const events=tick(r,m,500),current=torchLight(r.night);assert.ok(current.range<previous.range);assert.ok(current.opacity<previous.opacity);assert.ok(validState(s));previous=current;if(i===59)assert.ok(events.includes('dark'));}
  assert.equal(r.night.fadeMs,TORCH_FADE_MS);assert.equal(previous.range,.85);assert.equal(previous.opacity,.16);assert.equal(isCaught(r),false);
  tick(r,m,5000);assert.equal(r.night.fadeMs,TORCH_FADE_MS);assert.ok(validState(s));
});
test('torch glows over a square beyond the first hedge, respects total range and follows facing',()=>{
  const corridor={cols:5,rows:1,cells:[2,10,10,10,8]};assert.equal(torchRay(corridor,0,0,4).distance,4);
  corridor.cells[1]=8;const wall=torchRay(corridor,0,0,4);assert.equal(wall.wallDistance,1.5);assert.ok(wall.distance>=2.5&&wall.distance<3.5);
  const edge=torchRay(corridor,0,Math.PI,4);assert.equal(edge.wallDistance,.5);assert.ok(edge.distance>=1.5&&edge.distance<2.5);
  const corner={cols:2,rows:2,cells:[6,8,1,0]},diagonal=torchRay(corner,0,Math.PI/4,4);assert.ok(diagonal.wallDistance<.71);assert.ok(diagonal.distance>1.7&&diagonal.distance<2.4);
  assert.equal(torchRay(corridor,0,Math.PI,.85).distance,.85,'wall spill cannot enlarge the exhausted ember');
  const s=fixture(),m=mazeForRun(s.run);for(let facing=0;facing<4;facing++){s.run.night.facing=facing;const points=lightPolygon(m,s.run,3,.3);assert.ok(points.every(p=>p.distance<=3));const center=points[Math.floor(points.length/2)],dx=center.x-.5,dy=center.y-.5;assert.ok([dy<0,dx>0,dy>0,dx<0][facing]);}
  const light=torchLight(s.run.night),brightness=d=>torchIllumination(light,d,0,4.5);
  assert.ok(brightness(1)>brightness(2)&&brightness(2)>brightness(3)&&brightness(3)>brightness(4));assert.equal(brightness(4.5),0);
  assert.ok(torchIllumination(light,1.5,0,.5)>.3,'a full square beyond a nearby wall remains visibly lit');
  assert.equal(torchIllumination(light,2.2,0,.5),0,'wall spill stays local');
  const softEdge=torchIllumination(light,1,light.halfAngle*.85,4.5);assert.ok(softEdge>0&&softEdge<brightness(1));assert.equal(torchIllumination(light,1,light.halfAngle,4.5),0);
});
test('sprites warn, pursue along passages, catch either mover and stop chasing after a bounded burst',()=>{
  const s=fixture(),r=s.run,m=mazeForRun(r),path=route(m),c=r.night.creatures[0];c.position=path[2];
  r.night.creatures.slice(1).forEach(c=>c.cooldownMs=12000);
  assert.ok(tick(r,m,50).includes('wake'));assert.equal(c.position,path[2]);assert.ok(c.wakeMs>0);
  tick(r,m,1000);assert.equal(c.position,path[2]);assert.equal(r.night.caught,false);
  tick(r,m,2000);assert.equal(r.night.caught,true);assert.equal(c.position,0);assert.ok(validState(s));
  const frozen=structuredClone(s);tick(r,m,1000);assert.deepEqual(s,frozen);assert.equal(collectStar(s),false);assert.equal(settle(s,m),false);
  const escape=fixture(),er=escape.run,em=mazeForRun(er),ep=route(em),enemy=er.night.creatures[0];enemy.position=ep[2];er.night.creatures.slice(1).forEach(c=>c.cooldownMs=12000);
  tick(er,em,50);er.position=ep.at(-2);er.visited=ep.slice(0,-1);tick(er,em,9200);assert.equal(er.night.caught,false);assert.equal(enemy.chaseMs,0);assert.ok(enemy.cooldownMs>0);assert.ok(validState(escape));
  const before=enemy.position;tick(er,em,1000);assert.equal(enemy.position,before,'resting creature stays still');
  const into=fixture(),im=mazeForRun(into.run),next=route(im)[1],guard=into.run.night.creatures[0];guard.position=next;guard.chaseMs=3000;guard.moveInMs=500;
  assert.equal(move(into.run,im,[0,1,2,3].find(d=>step(im,0,d)===next)),true);assert.equal(captureNight(into.run),true);assert.ok(validState(into));
});
test('night movement turns at walls, completion freezes danger and retry restores a fresh full torch',()=>{
  const s=fixture(),r=s.run,m=mazeForRun(r);assert.equal(move(r,m,0),false);assert.equal(r.night.facing,0);
  r.night.remainingMs=0;r.night.fadeMs=30000;r.position=m.cells.length-1;r.visited=route(m);assert.equal(settle(s,m),true);assert.equal(s.records.night,1);
  const saved=structuredClone(s);tick(r,m,50000);assert.deepEqual(s,saved);assert.equal(settle(s,m),false);
  const retry=newRun('night',r.level,r.seed,r.character);assert.notEqual(retry.seed,r.seed);assert.equal(retry.night.remainingMs,120000);assert.equal(retry.night.fadeMs,0);assert.deepEqual(retry.stars.found,[]);
});
test('version five preserves older runs and rejects malformed torch, creature and downgrade states',()=>{
  const old={...emptyState(),version:4,run:newRun('expert')};delete old.records.night;old.records.expert=3;old.records.points=170;
  assert.ok(validState(old));const upgraded=upgradeState(old);assert.equal(upgraded.version,5);assert.deepEqual(upgraded.run,old.run);assert.deepEqual(upgraded.records,{...old.records,night:0});assert.equal(canReplace(upgraded,old),false);
  const current=fixture();current.records.night=2;const merged=mergeRecords(current,old);assert.deepEqual(merged.run,current.run);assert.equal(merged.records.night,2);assert.equal(merged.records.points,170);
  for(const mutate of [s=>s.version=4,s=>s.run.night.facing=4,s=>s.run.night.remainingMs=120001,s=>s.run.night.fadeMs=1,s=>s.run.night.caught=true,s=>s.run.night.creatures.pop(),s=>s.run.night.creatures[0].position=-1,s=>s.run.night.creatures[0].chaseMs=8001,s=>s.run.night.creatures[0].wakeMs=1,s=>s.run.night.creatures[0].cooldownMs=12001,s=>s.run.night.extra=true]){const s=fixture();mutate(s);assert.equal(validState(s),false);}
});
