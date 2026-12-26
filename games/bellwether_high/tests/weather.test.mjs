import test from 'node:test';
import assert from 'node:assert/strict';
import {newLife,advance,sleep,move,miniResult} from '../core.js';
import {emptyState,validState,normalize,mergeRecords,canReplace} from '../progress.js';
import {place,BUILDINGS} from '../world.js';
import * as w from '../weather.js';
import {choose,buyKit} from '../surprises.js';
const snapshot=s=>({...emptyState(),life:s});
const valid=s=>assert(validState(snapshot(s)));
function fixture(id){for(let seed=1;seed<50;seed++)for(let day=2;day<=112;day++){const s=newLife(0,seed);s.day=day;const e=w.encounters(s).find(e=>e.id===id);if(e){s.minute=e.start+10;s.cash=100;s.inventory.tea=2;s.room=BUILDINGS.some(b=>b.id===e.place)?e.place:null;Object.assign(s,s.room?{x:320,y:212}:{x:place(e.place).x,y:place(e.place).y});return{s,e};}}throw Error('Missing encounter '+id);}

test('seeded seasonal weather is stable across reloads, diverse, forecastable and periodically clear for mysteries',()=>{
 const s=newLife(0,1),seen=new Set();for(let day=1;day<=112;day++)for(let p=0;p<3;p++){const type=w.weatherAt(s,day,p);seen.add(type);assert.equal(type,w.forecast(s,day)[p].type);assert.equal(type,w.weatherAt(structuredClone(s),day,p));if(type==='snow')assert(day>=85);if(type==='heat')assert(day>=29&&day<=56&&p<2);if(day%4===0&&p===2)assert.equal(type,'sun');}
 assert.deepEqual([...seen].sort(),Object.keys(w.CONDITIONS).sort());assert.notDeepEqual(Array.from({length:28},(_,i)=>w.forecast(s,i+2)),Array.from({length:28},(_,i)=>w.forecast(newLife(0,2),i+2)));
 assert.equal(w.weatherAt(s,1,0),'sun');assert.equal(w.weather({...s,day:3}),'rain');
});
test('weather only adds outdoor costs; a permanent kit and shelter prevent them, rain grows crops and improves fishing',()=>{
 const rainy=newLife(0,1);rainy.day=3;const sheltered=structuredClone(rainy),prepared=structuredClone(rainy);sheltered.room='home';prepared.atmosphere.kit=true;advance(rainy,60);advance(sheltered,60);advance(prepared,60);assert(rainy.mood<sheltered.mood);assert.equal(prepared.mood,sheltered.mood);
 rainy.plots[0]={planted:true,growth:0,watered:0};sleep(rainy);assert.equal(rainy.plots[0].growth,1);valid(rainy);
 const fish=newLife(0,1);fish.day=3;fish.minute=900;assert(miniResult(fish,'fish',true).ok);assert.equal(fish.inventory.fish,2);fish.inventory.fish=98;miniResult(fish,'fish',true);assert.equal(fish.inventory.fish,99);valid(fish);
 const kit=newLife(0,1);let before=structuredClone(kit);assert(!buyKit(kit).ok);assert.deepEqual(kit,before);kit.room='shop';assert(buyKit(kit).ok);assert.equal(kit.cash,17);before=structuredClone(kit);assert(!buyKit(kit).ok);assert.deepEqual(kit,before);sleep(kit);assert(kit.atmosphere.kit);valid(kit);
});
test('all twelve surprise encounters support both choices, reward once and preserve exact choices across reloads',()=>{
 for(const id of Object.keys(w.SURPRISES))for(const choice of [1,2]){const{s,e}=fixture(id),start=s.minute;assert(choose(s,e.slot,choice).ok,id+' choice '+choice);assert.equal(s.minute,start+e.options[choice-1].time);assert.equal(s.atmosphere.helped,1);assert.deepEqual(s.atmosphere.memories,[id]);valid(s);const after=structuredClone(s);assert(!choose(s,e.slot,choice).ok);assert.deepEqual(s,after);const restored=normalize(snapshot(s)).life;assert(!choose(restored,e.slot,choice).ok);assert.deepEqual(restored,after);}
});
test('encounter failures are atomic: place, time, energy, money, trade inventory, capacity and choice gates',()=>{
 for(const alter of [s=>{s.room='home';},s=>{s.minute=500;},s=>{s.minute=1350;},s=>{s.energy=0;}]){const{s,e}=fixture('bookcart');alter(s);const before=structuredClone(s);assert(!choose(s,e.slot,1).ok);assert.deepEqual(s,before);}
 for(const alter of [s=>{s.inventory.tea=0;},s=>{s.inventory.seeds=98;}]){const{s,e}=fixture('swap');alter(s);const before=structuredClone(s);assert(!choose(s,e.slot,1).ok);assert.deepEqual(s,before);}
 const{s,e}=fixture('ice');s.cash=0;const before=structuredClone(s);assert(!choose(s,e.slot,2).ok);assert.deepEqual(s,before);for(const c of [0,4,NaN,'1']){assert(!choose(s,e.slot,c).ok);assert.deepEqual(s,before);}
});
test('notices do not repeat or interrupt progress, declining is free, expiration never applies penalties, sleep refreshes only daily choices',()=>{
 const{s,e}=fixture('bookcart');s.minute=e.start;const base={cash:s.cash,energy:s.energy,merit:s.merit,minute:s.minute};assert(w.updateNotices(s));assert.equal(w.updateNotices(s),null);assert.equal(w.updateNotices(structuredClone(s)),null);assert.deepEqual({cash:s.cash,energy:s.energy,merit:s.merit,minute:s.minute},base);assert(choose(s,e.slot,3).ok);assert.equal(s.atmosphere.helped,0);assert.deepEqual({cash:s.cash,energy:s.energy,merit:s.merit,minute:s.minute},base);s.minute=1400;assert.equal(w.available(s).length,0);w.updateNotices(s);valid(s);
 const joined=fixture('goose');choose(joined.s,joined.e.slot,1);assert(joined.s.atmosphere.boostUntil>joined.s.minute);const seed=joined.s.atmosphere.seed;sleep(joined.s);assert.equal(joined.s.atmosphere.seed,seed);assert.deepEqual(joined.s.atmosphere.choices,[0,0]);assert.equal(joined.s.atmosphere.boostUntil,0);assert.deepEqual(joined.s.atmosphere.memories,['goose']);valid(joined.s);
});
test('second wind increases walking briefly and expires on time; rewards saturate bounded fields',()=>{
 const{s,e}=fixture('goose');s.merit=999999;s.fitness=100;assert(choose(s,e.slot,1).ok);assert.equal(s.merit,999999);assert.equal(s.fitness,100);valid(s);s.room=null;s.x=880;s.y=470;const normal=structuredClone(s);normal.atmosphere.boostUntil=0;move(s,1,0,.05);move(normal,1,0,.05);assert(s.x>normal.x);s.minute=s.atmosphere.boostUntil;s.x=880;normal.x=880;move(s,1,0,.05);move(normal,1,0,.05);assert.equal(s.x,normal.x);
});
test('profile 4 migrates without rerolling older progress; current saves and records merge coherently, malformed weather is rejected',()=>{
 const old=snapshot(newLife(0,1));old.version=4;delete old.life.atmosphere;delete old.life.saga;delete old.life.curios;delete old.life.oddities;delete old.life.wardrobe;old.life.cash=234;const next=normalize(old);assert.equal(next.version,9);assert.equal(next.life.cash,234);assert.deepEqual(normalize(old),next);assert(!canReplace(next,old));assert(validState(old));const other=normalize(old);other.life.atmosphere.kit=true;other.life.atmosphere.seed=77;assert.deepEqual(mergeRecords(next,other).life.atmosphere,next.life.atmosphere);
 for(const mutate of [a=>a.seed=0,a=>a.seed=4294967296,a=>a.seed=1.5,a=>a.choices=[1,0],a=>a.choices=[0,0,0],a=>a.memories=['cat'],a=>a.memories=['wat'],a=>a.boostUntil=1441,a=>a.day=2,a=>a.announced=4,a=>a.token='private',a=>a.kit=1]){const bad=structuredClone(next);mutate(bad.life.atmosphere);assert(!validState(bad));}
});
test('a full year of changing forecasts and encounter choices stays within the save contract',()=>{
 const s=newLife(0,9);for(let day=1;day<=112;day++){for(const e of w.encounters(s)){s.minute=e.start+5;s.energy=100;s.cash=100;s.inventory.tea=2;s.inventory.seeds=0;s.room=BUILDINGS.some(b=>b.id===e.place)?e.place:null;Object.assign(s,s.room?{x:320,y:212}:{x:place(e.place).x,y:place(e.place).y});w.updateNotices(s);assert(choose(s,e.slot,1+(day%2)).ok);valid(s);}sleep(s);valid(s);}assert(s.atmosphere.helped>100);assert(s.atmosphere.memories.length>=8);
});
