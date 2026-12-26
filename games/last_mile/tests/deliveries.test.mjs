import test from 'node:test';
import assert from 'node:assert/strict';
import {deliveryReward,deliveryDetails,DESTINATIONS,DELIVERY_TYPES} from '../deliveries.js';
import {paths} from '../icons.js';
import {newCareer,acceptJob,interact,target,buyVehicle,equip,rival,tick} from '../core.js';
import {PLACES} from '../world.js';
import {emptyState,normalize,validCareer} from '../progress.js';
const quote=(elapsed,quality=100,combo=0)=>deliveryReward({pay:100,limit:100,elapsed,quality},combo);
const handoff=s=>{Object.assign(s.position,{x:target(s).x,y:target(s).y,speed:0});return interact(s,'2026-10-21');};
test('early arrival, deadline boundary and escalating late fees have explicit bounded payouts',()=>{
 assert.deepEqual(quote(0),{base:100,tip:30,streak:0,early:20,bonus:0,penalty:0,gross:150,onTime:true,lateSeconds:0,quality:100,grade:'express'});
 assert.equal(quote(60).early,20);assert.equal(quote(80).early,10);assert.equal(quote(100).gross,130);assert.equal(quote(100).onTime,true);
 assert.equal(quote(100.001).penalty,2);assert.equal(quote(110).penalty,2);assert.equal(quote(110.001).penalty,4);assert.equal(quote(130).gross,94);assert.equal(quote(10000).gross,70);
 assert.equal(quote(101).tip,0);assert.equal(quote(101).early,0);assert.equal(quote(101,100,10).streak,0);
 for(const pay of [1,22,80,195,330,920,2800,1000000])for(const elapsed of [0,60,100,100.001,101,250,10000000]){const r=deliveryReward({pay,limit:100,elapsed,quality:100},9999);assert(Number.isSafeInteger(r.gross));assert(r.gross>=Math.ceil(pay*.7));assert(r.penalty<=Math.floor(pay*.3));}
});
test('cargo care and streaks affect bonuses without reducing the guaranteed base further',()=>{
 assert.equal(quote(0,50).tip,15);assert.equal(quote(0,50).early,10);assert.equal(quote(0,0).gross,100);
 assert.equal(quote(0,100,10).streak,15);assert.equal(quote(0,100,9999).streak,15);assert.equal(quote(0,50,10).streak,8);
});
test('every address and cargo variant has deliberate artwork; restored deliveries do not reroll',()=>{
 assert.equal(DESTINATIONS.length,PLACES.length);assert.equal(new Set(DESTINATIONS.map(d=>d.sign)).size,PLACES.length);
 for(const d of DESTINATIONS){assert(paths[d.icon],d.sign);assert.match(d.accent,/^#[0-9a-f]{6}$/);assert(d.copy.length>10);}
 for(const t of Object.values(DELIVERY_TYPES))for(const [name,icon]of t.cargo){assert(paths[icon],name);assert(name.length>5);}
 const s=newCareer('2026-10-21');s.delivered=5;acceptJob(s,'food');handoff(s);const details=deliveryDetails(s),copy=normalize({...emptyState(),career:s}).career;assert.deepEqual(deliveryDetails(copy),details);s.day++;assert.deepEqual(deliveryDetails(s),details,'cargo identity survives a shift boundary');assert(validCareer(s));
 handoff(s);assert.notEqual(deliveryDetails(s).destination.id,details.destination.id);
});
test('a handoff settles each bonus, fine repayment and final lease payment once, with an exact receipt',()=>{
 const s=newCareer('2026-10-21');s.cash=2000;s.delivered=20;s.milestones=[0,1,2,3];s.combo=4;s.licences.hatchback.status='valid';buyVehicle(s,'hatchback',true);equip(s,'hatchback');acceptJob(s,'parcel');handoff(s);s.vehicles.find(v=>v.id==='hatchback').leasePaid=1599;s.law.debt=200;
 const before=s.cash,earned=s.earned,reward=deliveryReward(s.job,s.combo,rival(s).bonus),details=deliveryDetails(s);const e=handoff(s).events.find(e=>e.type==='delivery');
 assert.equal(e.gross,reward.gross);assert.equal(e.lease,1);assert.equal(e.debt,Math.floor(e.gross*.25));assert.equal(e.amount,e.base+e.tip+e.streak+e.early+e.bonus-e.penalty-e.lease-e.debt);assert.equal(s.cash,before+e.amount);assert.equal(s.earned,earned+e.gross);assert.equal(e.cargo,details.cargo);assert.equal(e.destination,details.destination.id);assert(!interact(s).ok);assert(validCareer(s));
});
test('late settlement survives reload exactly, resets the streak and a new stop gets a fresh deadline',()=>{
 const s=newCareer('2026-10-21');s.delivered=5;s.milestones=[0,1];s.combo=7;acceptJob(s,'food');handoff(s);s.job.elapsed=s.job.limit+25;s.job.quality=80;const copy=normalize({...emptyState(),career:s}).career;
 const a=handoff(s),b=handoff(copy);assert.deepEqual(a,b);assert.deepEqual(s,copy);const e=a.events.find(e=>e.type==='delivery');assert.equal(e.grade,'late');assert(e.penalty>0);assert.equal(e.streak,0);assert.equal(e.tip,0);assert.equal(s.combo,0);assert.equal(s.job.elapsed,0);assert(validCareer(s));
 const frozen=structuredClone(s);tick(s,600);assert.deepEqual(s,frozen,'background timer stalls cannot accumulate penalties');
});
test('route receipts refer to the just-completed destination and do not pay it twice',()=>{
 const s=newCareer('2026-10-21');acceptJob(s,'newspaper');handoff(s);let last;while(s.job)last=handoff(s);const delivery=last.events.find(e=>e.type==='delivery'),route=last.events.find(e=>e.type==='route');assert.deepEqual(route.delivery,delivery);assert.equal(route.amount,delivery.amount);assert.equal(s.job,null);const before=s.cash;assert(!interact(s).ok);assert.equal(s.cash,before);assert(validCareer(s));
});
