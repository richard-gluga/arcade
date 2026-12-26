import test from 'node:test';
import assert from 'node:assert/strict';
import {CARS} from '../content.js';
import {newCareer,greet,choose,finishConversation,spawnCustomer,tick,serveCoffee,endDay,beginEvening,advanceEvening,nextDay,updateRecords,availableStock} from '../core.js';
import {bingoTasks,driveEffect,coffeeActive,coffeeLeft,recommendation,plannedCustomers} from '../sales-tools.js';
import {validState,normalize,canReplace} from '../progress.js';
const state=career=>({version:10,records:{month:0,sales:0,career:0},career});
const minutes=n=>n/480*210;
function talk(s,c=s.customers[0]){s.player.x=s.player.tx=c.x;s.player.y=s.player.ty=c.y;assert(greet(s,c.id));return c;}
function next(s){endDay(s);beginEvening(s,'home');while(advanceEvening(s)){}assert(nextDay(s));}
function close(s,c,car,extra='none'){
 talk(s,c);for(const id of ['listen',car,'needs','numbers',extra])assert(choose(s,id));
 c.commitment=100;assert(choose(s,'close'));assert.equal(s.dialog.result,'sold');finishConversation(s);
}
test('test drives use the actual buyer and car, reserve stock, and restore each stop exactly',()=>{
 const s=newCareer(123),c=talk(s);choose(s,'listen');choose(s,'bean');const patience=s.customers[1].patience,before=s.time;
 assert(choose(s,'drive'));assert.equal(s.dialog.stage,'drive');assert.equal(s.dialog.drive.returnTo,'objection');assert.equal(availableStock(s,0),2);assert(Math.abs(s.time-before-minutes(5))<1e-6);
 for(const id of ['coast','boot','straight']){const copy=normalize(state(s)).career,time=s.time;assert(choose(s,id));assert(choose(copy,id));assert.deepEqual(copy,s);assert(validState(state(s)));assert(Math.abs(s.time-time-minutes(6))<1e-6);}
 assert.equal(s.dialog.stage,'objection');assert.equal(s.dialog.drive.score,16);assert(s.customers[1].patience<patience);const beforeRepeat=structuredClone(s);assert.equal(choose(s,'drive'),false);assert.deepEqual(s,beforeRepeat);assert.match(s.dialog.feedback,/Test drive complete/);assert.equal(c.status,'talking');
});
test('the wrong demonstration loses commitment and clever patter cannot make a weak car perform',()=>{
 const s=newCareer(123),c=s.customers[0];c.type=2;
 assert(driveEffect(c,CARS[3],0,'ramp').amount>driveEffect(c,CARS[0],0,'ramp').amount);
 assert.equal(driveEffect(c,CARS[3],2,'boast').amount,12);assert.equal(driveEffect(c,CARS[0],2,'boast').amount,-10);
 c.type=0;talk(s,c);choose(s,'listen');choose(s,'bean');choose(s,'needs');choose(s,'drive');assert.equal(s.dialog.drive.returnTo,'extras');const before=c.commitment;
 for(const id of ['ramp','valet','radio'])choose(s,id);assert.equal(s.dialog.stage,'extras');assert(c.commitment<before);assert.equal(s.dialog.drive.score,-14);
});
test('closing time lets a road trip finish and rejects unrelated choices without spending time',()=>{
 const s=newCareer(123);talk(s);choose(s,'listen');choose(s,'bean');choose(s,'drive');s.time=210;
 const before=structuredClone(s);assert.equal(choose(s,'phone'),false);assert.equal(choose(s,'close'),false);assert.deepEqual(s,before);
 for(const id of ['coast','boot','straight','numbers','none','close'])assert(choose(s,id));assert.equal(s.time,210);assert.equal(s.status,'playing');assert(validState(state(s)));finishConversation(s);tick(s,.1);assert.equal(s.status,'report');
});
test('coffee spends actual shift time, stops an approaching rival and protects patience until expiry',()=>{
 const s=newCareer(123),c=s.customers[0];c.patience=35;s.rivals[0].target=c.id;s.rivals[0].x=c.x;s.rivals[0].y=c.y;s.rivals[0].timer=0;
 const other=s.customers[1],patience=other.patience;assert(serveCoffee(s,c.id));assert.equal(s.daily.coffees,2);assert(Math.abs(s.time-minutes(5))<1e-6);assert.equal(c.patience,65);assert(coffeeActive(s,c));assert(Math.abs(coffeeLeft(s,c)-45)<=1);assert(s.rivals.every(r=>r.target!==c.id));assert(other.patience<patience);
 const saved=normalize(state(s)).career;assert.deepEqual(saved,s);for(let i=0;i<50;i++)tick(s,.1);assert.equal(c.patience,65);assert.equal(c.status,'browsing');const before=structuredClone(s);assert.equal(serveCoffee(s,c.id),false);assert.deepEqual(s,before);
 s.time=c.coffeeUntil;tick(s,.1);assert(!coffeeActive(s,c));assert(c.patience<65);assert(validState(state(s)));
});
test('coffee is bounded per shift, cannot steal rival-owned customers, and refills next morning',()=>{
 const s=newCareer(123);for(const c of s.customers.slice(0,3))assert(serveCoffee(s,c.id));assert.equal(s.daily.coffees,0);const before=structuredClone(s);assert.equal(serveCoffee(s,s.customers[3].id),false);assert.deepEqual(s,before);next(s);assert.equal(s.daily.coffees,3);assert(s.customers.every(c=>c.coffeeUntil===0));
 const c=s.customers[0];c.status='rival';c.owner=0;s.rivals[0].target=c.id;assert.equal(serveCoffee(s,c.id),false);c.status='browsing';c.owner=-1;s.rivals[0].target=0;talk(s,c);assert.equal(serveCoffee(s,c.id),false);
});
test('the planner recommends affordable stocked cars and sorts available leads truthfully',()=>{
 const s=newCareer(123),c=s.customers[0];assert.equal(recommendation(s,c).car,0);s.daily.stock[0]=0;assert.equal(recommendation(s,c),null);s.daily.stock[0]=3;c.patience=2;assert.equal(plannedCustomers(s)[0].id,c.id);assert(serveCoffee(s,c.id));assert.notEqual(plannedCustomers(s)[0].id,c.id);
 for(const sort of ['fit','commission']){const list=plannedCustomers(s,sort);for(let i=1;i<list.length;i++)assert((recommendation(s,list[i-1])?.[sort]??0)>=(recommendation(s,list[i])?.[sort]??0));}
});
test('bingo stamps real deals, pays once, checkpoints scores, and rotates after the night',()=>{
 const s=newCareer(123);close(s,s.customers[0],'bean','green');assert.equal(s.daily.bingo,0);assert.equal(bingoTasks(s).filter(t=>t.done).length,2);
 const c=spawnCustomer(s,{type:1,x:650,y:710}),money=s.wallet,earned=s.daily.earned;close(s,c,'nest');assert.equal(s.daily.bingo,1);assert.equal(s.wallet-money,720+750);assert.equal(s.daily.earned-earned,720+750);assert.equal(s.daily.deals.length,2);assert.equal(s.daily.deals[1].earned,720);assert(validState(state(s)));
 const p=normalize(state(s));updateRecords(p);assert.equal(p.records.month,s.monthEarned);const nextBuyer=spawnCustomer(s,{type:1,x:650,y:710});const paid=s.wallet;close(s,nextBuyer,'nest');assert.equal(s.wallet-paid,720);assert.equal(s.daily.bingo,1);const oldTasks=bingoTasks(s).map(t=>t.id);next(s);assert.equal(s.daily.bingo,0);assert.notDeepEqual(bingoTasks(s).map(t=>t.id),oldTasks);assert.equal(bingoTasks(s).filter(t=>t.done).length,0);
});
test('version-4 migration preserves careers without retroactive bingo rewards or coffee claims',()=>{
 const original=state(newCareer(123));talk(original.career);choose(original.career,'listen');original.version=4;delete original.career.daily.lineup;original.career.daily.stock=original.career.daily.stock.slice(0,6);delete original.career.rpg;delete original.career.spoken;for(const person of [...original.career.customers,...original.career.leads,...original.career.callbacks])delete person.dossier;delete original.career.persona;delete original.career.expansion;delete original.career.dialog.drive;delete original.career.daily.coffees;delete original.career.daily.bingo;for(const c of original.career.customers)delete c.coffeeUntil;assert(validState(original));
 const migrated=normalize(original);assert.equal(migrated.version,10);assert.equal(migrated.career.daily.bingo,2);assert.equal(migrated.career.wallet,original.career.wallet);assert.equal(migrated.career.daily.coffees,3);assert.equal(migrated.career.dialog.drive,null);assert(migrated.career.customers.every(c=>c.coffeeUntil===0));assert(canReplace(original,migrated));assert.equal(canReplace(migrated,original),false);assert(validState(migrated));
});
test('new save fields reject unbounded counters, impossible road stages and extra private data',()=>{
 const s=newCareer(123);talk(s);choose(s,'listen');choose(s,'bean');choose(s,'drive');
 for(const edit of [p=>p.career.daily.coffees=4,p=>p.career.daily.bingo=3,p=>p.career.customers[0].coffeeUntil=211,p=>p.career.dialog.drive.round=3,p=>p.career.dialog.drive.score=200,p=>p.career.dialog.drive.picks=['anything'],p=>p.career.dialog.drive.name='private',p=>p.career.dialog.drive.returnTo='close',p=>p.career.dialog.drive=null]){const p=state(structuredClone(s));edit(p);assert.equal(validState(p),false);assert.throws(()=>normalize(p));}
});
