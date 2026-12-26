import test from 'node:test';
import assert from 'node:assert/strict';
import '../weather.js';
const W=globalThis.StrikeWeather;
const fresh=(seed=75,difficulty='normal',depth=1)=>({seed,difficulty,depth,time:0,player:{x:300,y:700,r:6,hp:5},weather:W.create(seed),rings:[],fx:[],bullets:[],enemies:[]});
const advance=(g,dt,hooks={})=>{g.time+=dt;W.update(g,dt,{damage:()=>g.player.hp--,kill:e=>e.dead=true,sound:()=>{},...hooks});};
test('all four fronts arrive gradually, repeat, and leave the opening clear',()=>{
 assert.deepEqual([0,11.9,12,30,54,74,94,116,138,160,182].map(t=>W.frontAt(t).id),['clear','clear','snow','lightning','cyclone','meteor','lightning','snow','cyclone','meteor','lightning']);
 const g=fresh();for(let i=0;i<12*60-1;i++)advance(g,1/60);assert.equal(g.weather.spawned,0);assert.equal(g.weather.wind,0);assert.equal(W.steering(g),1);
});
test('weather has its own reproducible randomness and obeys difficulty/boss caps',()=>{
 const simulate=(seed,mode='normal',depth=1,boss=false)=>{const g=fresh(seed,mode,depth);g.boss=boss;let peak=0;const events=[];
  for(let i=0;i<200*60;i++){g.player.hp=5;advance(g,1/60);peak=Math.max(peak,g.weather.hazards.length);for(const h of g.weather.hazards)if(!events.some(e=>e.id===h.id))events.push({id:h.id,kind:h.kind,x:h.x,y:h.y,warning:h.warning});}
  return{events,peak};};
 const a=simulate(23),b=simulate(23);assert.deepEqual(a,b);assert.notDeepEqual(a.events,simulate(99).events);assert(a.events.length>=12);assert(a.peak<=2);
 const easy=simulate(23,'easy'),hard=simulate(23,'hard',8),boss=simulate(23,'hard',8,true);assert(easy.peak<=1);assert(hard.peak<=3);assert(boss.peak<=1);assert(hard.events.length>easy.events.length);
 for(const e of hard.events)assert(e.warning>=1.75);
});
test('strike warnings lock their location, do no early damage, hit once, and allow a dodge',()=>{
 for(const kind of ['lightning','meteor']){
  const g=fresh(),h=W.spawn(g,kind,300,700);advance(g,h.warning-.01);assert.equal(g.player.hp,5);assert.equal(h.x,300);assert.equal(h.y,700);advance(g,.02);assert.equal(g.player.hp,4);advance(g,.5);assert.equal(g.player.hp,4);
  const safe=fresh(),target=W.spawn(safe,kind,300,700);safe.player.x=450;advance(safe,target.warning+.01);assert.equal(safe.player.hp,5);assert.equal(target.x,300);
 }
});
test('meteor and lightning impacts hit nearby enemies once and clear only local bullets',()=>{
 const g=fresh();g.player.x=500;
 g.enemies=[{id:1,x:300,y:500,r:20,hp:100,type:'scout'},{id:2,x:580,y:500,r:20,hp:100,type:'scout'},{id:3,x:300,y:500,r:80,hp:5000,type:'boss'}];g.bullets=[{x:300,y:500},{x:500,y:500}];
 const h=W.spawn(g,'meteor',300,500);advance(g,h.warning+.01);assert(g.enemies[0].dead);assert.equal(g.enemies[1].hp,100);assert.equal(g.enemies[2].hp,4935);assert.deepEqual(g.bullets,[{x:500,y:500}]);
 advance(g,.3);assert.equal(g.enemies[2].hp,4935);assert.equal(g.fx.length,1);
});
test('cyclones pull nearby ships gently, damage only their core, and expire',()=>{
 const g=fresh(),h=W.spawn(g,'cyclone',400,650);g.player.x=320;g.player.y=650;advance(g,h.warning-.01);assert.equal(g.player.x,320);advance(g,.02);assert(g.player.x>320);assert.equal(g.player.hp,5);
 g.player.x=h.x;g.player.y=h.y;advance(g,.01);assert.equal(g.player.hp,4);advance(g,10);assert.equal(g.weather.hazards.length,0);
});
test('snow has bounded steering and crosswind; clear skies restore both',()=>{
 const g=fresh();g.time=16;advance(g,.1);assert.equal(W.steering(g),.88);assert(Math.abs(g.weather.wind)<=23);assert.notEqual(g.player.x,300);assert.equal(g.player.hp,5);
 g.time=31;advance(g,.1);assert.equal(W.steering(g),1);assert.equal(g.weather.wind,0);
});
test('nova/refit grace, zero-time pause, victory, and new flights do not leak hazards',()=>{
 const g=fresh();g.time=40;W.spawn(g,'meteor',300,700);const before=JSON.stringify(g.weather);advance(g,0);assert.equal(JSON.stringify(g.weather),before);
 W.clear(g,4);assert.equal(g.weather.hazards.length,0);assert(g.weather.nextAt>=44);advance(g,3);assert.equal(g.weather.hazards.length,0);
 g.victoryAt=50;advance(g,10);assert.equal(g.weather.hazards.length,0);assert.equal(g.player.hp,5);assert.equal(g.weather.wind,0);assert.equal(fresh().weather.hazards.length,0);
});
test('large simulation steps cannot consume a newly spawned warning or skip an existing impact',()=>{
 const g=fresh();g.time=30;advance(g,.01);advance(g,3);assert.equal(g.weather.hazards[0].age,0);assert.equal(g.player.hp,5);
 const hit=fresh(),h=W.spawn(hit,'lightning',300,700);advance(hit,h.life+1);assert.equal(hit.player.hp,4);assert.equal(hit.weather.hazards.length,0);
});
