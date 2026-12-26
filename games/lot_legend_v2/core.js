import {gainXp,levelInfo,talentGreeting,talentChoice,talentDrive,managerRisk,extraMargin,discountCost} from './rpg.js';
import {rpgAbilities,applyRpgAbility} from './rpg-abilities.js';
import {initializeDossier,conversationBranches,applyBranch,rememberChoice,rememberSpeech,promiseChallenge,hasFalsePromise,conversationRisk,historyAdjustment} from './conversation-depth.js';
import {validPersona,walkingMultiplier,baseCarCommission,greetingTrait,choiceTrait,driveTrait} from './characters.js';
import {freshExpansion,freshDeal,freshDossier,freshRpg} from './progress.js';
import {addParty,beginDeal,selectedCar,quoteTotal,commissionAdjustment,expansionChoice,counterOffer,rivalPriority,onExpansionSale,settleExpansion,nextExpansionDay,lotAction,officeNight,packTool,SPECIALS,specialCar,freeCommitteeExtra,recordTactic,warmLeadInterest} from './expansion.js';
import {deliveryFor,lineupFor,displayCars,featuredBonus,deliverySummary} from './inventory.js';
import {CARS,TYPES,NAMES,RIVALS,EVENTS,DAYS,DAY_SECONDS,UPGRADES,EXTRAS,DISPLAYS,STAFF_BAY,EXIT,WORLD,TACTICS,cash} from './content.js';
import {CHAOS,CHAOS_STARTS,CHAOS_MINUTES,emptyAntics,chaosIs,chaosBonus,complaint,bluffRisk} from './shenanigans.js';
import {choiceMinutes,SHIFT_MINUTES,LAST_ARRIVAL} from './shift.js';
import {carFit,coffeeActive,COFFEE_MINUTES,COFFEE_COST,BINGO_PRIZE,bingoComplete,driveChoices,driveEffect} from './sales-tools.js';
import {openingLine,adaptiveOffer,replyToChoice,speechLine,complaintReply} from './dialogue.js';
import {complaintStory} from './customer-fallout.js';
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function random(s){s.rng=(Math.imul(s.rng,1664525)+1013904223)>>>0;return s.rng/4294967296;}
export const emptyState=()=>({version:11,records:{month:0,sales:0,career:0},career:null});
export function newCareer(seed=Date.now()>>>0,persona=-1){
 if(persona!==-1&&!validPersona(persona))throw new RangeError('Choose one of the six salespeople.');
 const s={rpg:freshRpg(),spoken:[],persona,expansion:freshExpansion(),month:1,day:1,time:0,status:'playing',rng:seed>>>0,serial:0,player:{x:650,y:710,tx:650,ty:710,target:0},customers:[],rivals:RIVALS.map((r,i)=>({id:i,x:950+i*45,y:250,tx:950+i*45,ty:250,target:0,timer:22+i*9,sales:0,earned:0})),leads:[],callbacks:[],chaos:{slot:0,id:-1,until:0},dialog:null,wallet:0,totalEarned:0,totalSales:0,awards:0,reputation:60,skills:{charm:0,shoes:0,notebook:0},monthSales:0,monthEarned:0,daily:{sales:0,earned:0,lost:0,spawn:15,...deliveryFor(1,1),deals:[],rivalDeals:[],followups:0,antics:emptyAntics(),coffees:3,bingo:0},log:[],lastReport:null};
 spawnCustomer(s,{type:0,x:720,y:685});spawnCustomer(s,{type:1,x:555,y:450});spawnCustomer(s,{type:2,x:325,y:635});spawnCustomer(s,{type:7,x:1260,y:730});spawnCustomer(s,{type:4,x:1510,y:470});return s;
}
export function addLog(s,text){s.log.unshift(text);s.log.length=Math.min(12,s.log.length);}
function rewardExperience(s,amount,emit){const reward=gainXp(s,amount);if(reward.amount&&s.dialog)s.dialog.feedback+=` +${reward.amount} XP.`;if(reward.levels){addLog(s,`LEVEL ${levelInfo(s).level} · +${reward.levels} skill point${reward.levels===1?'':'s'}. Your job now has a talent tree. HR remains concerned.`);emit('level_up');}return reward;}
export function spawnCustomer(s,options={}){
 if(s.customers.length>=12)return null;const lead=options.lead,callback=options.callback;let type=options.type??Math.floor(random(s)*TYPES.length);
 if(callback)type=callback.type;else if(lead)type=lead.type;else if(options.type==null&&random(s)<.42)type=({2:1,4:3,5:5,6:2})[s.day]??type;
 const t=TYPES[type],car=lineupFor(s)[Math.floor(random(s)*6)],spot=browseSpot(s,car),name=callback?.name??lead?.name??Math.floor(random(s)*NAMES.length);
 const c={id:++s.serial,name,type,x:options.x??EXIT.x,y:options.y??EXIT.y,tx:spot.x+80,ty:spot.y+30,car,patience:100,wait:5+random(s)*8,commitment:callback?(callback.reason==='honest'?48:15):lead?.commitment??(20+Math.floor(random(s)*10)),budget:callback?.budget??lead?.budget??Math.round(t.budget*(.95+random(s)*.1)*(s.day===3?1.12:1)/100)*100,visits:lead?.visits??0,status:'browsing',owner:-1,timer:0,thought:Math.floor(random(s)*4),skin:callback?.skin??Math.floor(random(s)*5),memory:callback?{car:callback.car,reason:callback.reason,special:callback.special??-1}:null,coffeeUntil:0};
 if(lead?.dossier)c.dossier=structuredClone(lead.dossier);else if(callback?.dossier&&callback.reason!=='honest')c.dossier=structuredClone(callback.dossier);else initializeDossier(c);
 c.dossier.origin ||= c.id;c.dossier.referredBy ||= 0;if(callback?.reason==='honest'){c.dossier.origin=c.id;c.dossier.referredBy=callback.dossier?.origin||0;}
 s.customers.push(c);addParty(s,c);return c;
}
function browseSpot(s,car){const choices=displayCars(s).filter((d,i)=>d.car===car&&i!==11);return choices[Math.floor(random(s)*choices.length)];}
const BLOCKS=[{x:STAFF_BAY.x-STAFF_BAY.w/2,y:STAFF_BAY.y-STAFF_BAY.h/2,w:STAFF_BAY.w,h:STAFF_BAY.h},{x:65,y:55,w:865,h:143},{x:1010,y:55,w:610,h:143},...DISPLAYS.map(c=>({x:c.x-44,y:c.y-78,w:88,h:150})),{x:1090,y:827,w:110,h:52},{x:1280,y:858,w:70,h:58},{x:1440,y:858,w:70,h:58}];
export const obstacles=()=>BLOCKS;
export function walkable(x,y){return x>=65&&x<=1610&&y>=215&&y<=1015&&!obstacles().some(o=>x>o.x-14&&x<o.x+o.w+14&&y>o.y-14&&y<o.y+o.h+14);}
const paths=new WeakMap(),cell=24;
function nearest(x,y){let result=null,dist=Infinity;for(let gy=9;gy<=Math.floor((WORLD.h-100)/cell);gy++)for(let gx=3;gx<=Math.floor((WORLD.w-65)/cell);gx++){const px=gx*cell,py=gy*cell;if(!walkable(px,py))continue;const d=(px-x)**2+(py-y)**2;if(d<dist){result=[gx,gy];dist=d;}}return result;}
export function findPath(x,y,tx,ty){
 const start=nearest(x,y),end=nearest(tx,ty);if(!start||!end)return [];const key=(x,y)=>x+','+y,startKey=key(...start),endKey=key(...end),open=[{x:start[0],y:start[1],g:0,f:0}],cost=new Map([[startKey,0]]),parent=new Map();let visits=0;
 while(open.length&&visits++<3600){open.sort((a,b)=>b.f-a.f);const n=open.pop(),k=key(n.x,n.y);if(k===endKey){const out=[];let at=k;while(at!==startKey){const [a,b]=at.split(',').map(Number);out.unshift({x:a*cell,y:b*cell});at=parent.get(at);if(!at)break;}return out;}
 for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const nx=n.x+dx,ny=n.y+dy,nk=key(nx,ny);if(!walkable(nx*cell,ny*cell)||!walkable((n.x+dx)*cell,n.y*cell)||!walkable(n.x*cell,(n.y+dy)*cell))continue;const g=n.g+(dx&&dy?1.414:1);if(g>=(cost.get(nk)??Infinity))continue;cost.set(nk,g);parent.set(nk,k);open.push({x:nx,y:ny,g,f:g+Math.hypot(nx-end[0],ny-end[1])});}}
 return [];
}
function move(actor,dt,speed){
 if(!walkable(actor.x,actor.y)){const safe=nearest(actor.x,actor.y);if(safe){actor.x=safe[0]*cell;actor.y=safe[1]*cell;paths.delete(actor);}}
 let p=paths.get(actor);if(!p||Math.abs(p.tx-actor.tx)>16||Math.abs(p.ty-actor.ty)>16){p={tx:actor.tx,ty:actor.ty,points:findPath(actor.x,actor.y,actor.tx,actor.ty)};paths.set(actor,p);}
 let budget=dt*speed;while(p.points.length&&budget>0){const q=p.points[0],d=Math.hypot(q.x-actor.x,q.y-actor.y);if(d<=budget){actor.x=q.x;actor.y=q.y;p.points.shift();budget-=d;}else{actor.x+=(q.x-actor.x)/d*budget;actor.y+=(q.y-actor.y)/d*budget;budget=0;}}
 return p.points.length===0;
}
export function directMove(s,dx,dy,dt){const p=s.player;p.target=0;const length=Math.hypot(dx,dy)||1,step=dt*190*(1+s.skills.shoes*.14)*walkingMultiplier(s);let x=p.x+dx/length*step,y=p.y+dy/length*step;if(walkable(x,p.y))p.x=x;if(walkable(p.x,y))p.y=y;p.tx=p.x;p.ty=p.y;paths.delete(p);}
export function walkTo(s,x,y,target=0){if(s.status!=='playing'||s.dialog)return false;s.player.tx=clamp(x,65,1610);s.player.ty=clamp(y,215,1015);s.player.target=target;return true;}
export function greet(s,id,emit=()=>{}){const c=s.customers.find(c=>c.id===id);if(s.dialog||s.time>=DAY_SECONDS||s.status!=='playing'||!c||c.status!=='browsing'||Math.hypot(c.x-s.player.x,c.y-s.player.y)>100)return false;
 for(const r of s.rivals)if(r.target===c.id){s.expansion.office.bonds[r.id]=clamp(s.expansion.office.bonds[r.id]-1,-3,3);r.target=0;r.timer=8;addLog(s,`${RIVALS[r.id].name}: “That was my prospect. I had already named the commission.”`);emit('poach');}
 if(c.id===s.expansion.story.customer)c.dossier={...freshDossier(),origin:c.dossier.origin,referredBy:c.dossier.referredBy};else if(c.dossier?.case===-1&&!complaint(c))initializeDossier(c);beginDeal(s,c);c.status='talking';s.player.target=0;s.player.tx=s.player.x;s.player.ty=s.player.y;c.commitment=clamp(c.commitment+greetingTrait(s,c)+(complaint(c)?0:talentGreeting(s))+s.skills.charm*5+(c.visits?s.skills.notebook*5+10:0)+(chaosIs(s,1)?8:0),0,100);
 s.dialog={customer:id,stage:complaint(c)?'return':'greet',car:complaint(c)?c.memory.car:-1,extra:-1,discount:false,rapport:0,feedback:openingLine(s,c),result:'',earned:0,tactics:[],bluff:null,drive:null};if(c.memory?.reason==='honest')s.daily.antics.referrals++;rememberSpeech(s,s.dialog.feedback);emit('greet');return true;
}
export const fit=carFit;
const commissionBase=(s,d)=>Math.max(100,baseCarCommission(s,selectedCar(s,d))+(s.expansion?.deal?.special?0:chaosBonus(s,d.car)+featuredBonus(s,d.car))+(d.extra>=0&&!freeCommitteeExtra(s,d)?EXTRAS[d.extra].commission+extraMargin(s,true):0)-(d.discount?discountCost(s):0));
export const estimatedCommission=(s,d)=>d.car<0?0:commissionAdjustment(s,commissionBase(s,d));
export const spendingLimit=(c,d)=>Math.round(c.budget*(d.tactics?.includes('payment')&&!c.dossier?.used.includes('receipt')?1.65:1.08));
export function dealRisk(c,d,s){if(d.car<0)return 0;const car=s?selectedCar(s,d):CARS[d.car],price=s?quoteTotal(s,d):car.price+(d.extra>=0?EXTRAS[d.extra].price:0)-(d.discount?1800:0);return (s?conversationRisk(s,c):0)+(d.tactics||[]).reduce((n,id)=>n+TACTICS[id].risk,0)+(fit(c,car)<55?4:0)+(s?.expansion?.deal?.special&&s.expansion.special.condition===1&&!s.expansion.special.repaired?5:0)+(price>c.budget?Math.ceil((price/c.budget-1)*10)+2:0)+(d.extra===3?5:0);}
export const reputationChange=(c,d,s)=>2-dealRisk(c,d,s);
export const availableStock=(s,i)=>s.daily.stock[i]-(s.dialog&&!s.expansion?.deal?.special&&!['result','return'].includes(s.dialog.stage)&&s.dialog.car===i?1:0);
function change(c,d,amount,text){c.commitment=clamp(c.commitment+amount,0,100);d.feedback=text;}
function leave(s,c){c.status='leaving';c.tx=EXIT.x;c.ty=EXIT.y;c.timer=0;}
function queueLead(s,c,commitment){if(s.leads.length>=24||c.visits>=2)return false;const absolute=(s.month-1)*DAYS+s.day;s.leads.push({name:c.name,type:c.type,budget:c.budget,commitment:clamp(commitment,15,85),day:absolute+1+Math.floor(random(s)*2),visits:c.visits+1,dossier:structuredClone(c.dossier)});s.daily.followups++;return true;}
function rememberSale(s,c,d,price){
 if(s.callbacks.length+s.customers.filter(c=>complaint(c)&&['browsing','talking'].includes(c.status)).length>=24)return;
 const reason=s.expansion.deal.special&&s.expansion.special.condition===1&&!s.expansion.special.repaired?'fault':d.extra===3?'air':price>c.budget?'budget':fit(c,selectedCar(s,d))<55||conversationRisk(s,c)>0?'fit':dealRisk(c,d,s)>=5?'pressure':'honest';
 s.callbacks.push({dossier:structuredClone(c.dossier),name:c.name,type:c.type,budget:c.budget,car:d.car,skin:c.skin,reason,special:s.expansion.deal.special?s.expansion.special.id:-1,day:(s.month-1)*DAYS+s.day+1+c.id%2});
}
function managerChoice(s,c,d,id,emit){
 const b=d.bluff;
 if(id==='bank'){change(c,d,15+b.bonus,`“I fought for you. He said nothing. Eventually I interpreted that as approval.” +${15+b.bonus} commitment. The fern has waived its appearance fee.`);b.outcome='banked';d.stage='extras';s.daily.antics.bluffs++;emit('bluff_win');return true;}
 const caught=random(s)*100<managerRisk(s,d,id,bluffRisk(d,id));b.round++;
 if(caught){b.outcome='caught';b.bonus=0;change(c,d,-25,'“I followed you. You were negotiating with a HOUSEPLANT.” −25 commitment. Reputation −4. The fern declines to comment.');s.reputation=clamp(s.reputation-4,0,100);s.daily.antics.busts++;d.stage='extras';addLog(s,'Manager theatre exposed. The fern is no longer taking meetings.');emit('bluff_caught');}
 else{b.bonus+=id==='phone'?28:14;b.heat=Math.min(95,b.heat+(id==='phone'?30:22));d.feedback=id==='phone'?'The phone is unplugged. You argue anyway. The customer mouths “thank you” through the glass.':'You gesture at the fern. It gives you nothing. You act devastated. The customer believes in your struggle.';emit('bluff_round');}
 return true;
}
function returnChoice(s,c,d,id,emit){
 const name=NAMES[c.name];s.daily.antics.complaints++;
 if(id==='repair'){
  s.wallet-=180;s.reputation=clamp(s.reputation+10,0,100);s.expansion.story.points=Math.min(100,s.expansion.story.points+1);d.result='resolved';d.feedback=complaintReply(s,c,'repair')+' $180 goodwill paid. Reputation +10. Complaint acknowledged; the original consequences remain.';
  if(s.callbacks.length<24){s.callbacks.unshift({dossier:structuredClone(c.dossier),name:c.name,type:c.type,budget:c.budget,car:c.memory.car,skin:c.skin,reason:'honest',special:c.memory?.special??-1,day:(s.month-1)*DAYS+s.day+1});d.feedback+=' Their cousin will visit tomorrow.';}
 }else if(id==='spin'){
  const convinced=random(s)<.5;s.reputation=clamp(s.reputation-(convinced?2:8),0,100);d.result=convinced?'deflected':'lost';
  d.feedback=complaintReply(s,c,convinced?'deflected':'lost')+(convinced?' Reputation −2. They leave; nothing has been fixed.':' Reputation −8. Every browsing customer loses 20 patience. Chad pretends not to know you.');
  if(!convinced)for(const other of s.customers)if(other.status==='browsing')other.patience=Math.max(0,other.patience-20);
 }else{s.reputation=clamp(s.reputation-5,0,100);d.result='deflected';d.feedback=complaintReply(s,c,'pass')+' Gary sees you pointing and dives under a desk. Reputation −5. Your clock survives.';}
 leave(s,c);d.stage='result';addLog(s,`${name} · ${complaintStory(c)?.label||'Complaint'} · ${id==='repair'?'$180 goodwill paid':id==='spin'?'met with more salesmanship':'forwarded to Gary'}`);rewardExperience(s,id==='repair'?20:id==='spin'?5:0,emit);emit('comeback');return true;
}
function updateChaos(s,emit){
 if(s.chaos.id>=0&&s.time>=s.chaos.until){s.chaos.id=-1;emit('chaos_end');}
 while(s.chaos.slot<CHAOS_STARTS.length&&s.time>=CHAOS_STARTS[s.chaos.slot]/480*DAY_SECONDS){
  const slot=s.chaos.slot++,until=(CHAOS_STARTS[slot]+CHAOS_MINUTES)/480*DAY_SECONDS;
  if(s.time>=until)continue;
  s.chaos.id=(s.day-1+slot*2)%CHAOS.length;s.chaos.until=until;s.daily.antics.events++;
  addLog(s,`${CHAOS[s.chaos.id].title}. ${CHAOS[s.chaos.id].line}`);emit('chaos_start');
 }
}
// Choice time advances the same rival, patience and arrival simulation as walking.
function spendChoiceTime(s,minutes,emit){for(const actor of [s.player,...s.customers,...s.rivals])paths.delete(actor);let remaining=Math.min(DAY_SECONDS-s.time,minutes/SHIFT_MINUTES*DAY_SECONDS);while(remaining>1e-8){const step=Math.min(.022,remaining);tick(s,step/(s.dialog?.stage ? .22 : 1),emit);remaining-=step;}}
function driveChoice(s,c,d,id,emit){
 const trip=d.drive,effect=driveEffect(c,selectedCar(s,d),trip.round,id);if(!effect)return false;
 effect.amount+=driveTrait(s,effect.amount)+talentDrive(s,effect.amount);trip.picks.push(id);trip.round++;trip.score+=effect.amount;
 change(c,d,effect.amount,`${effect.line} ${effect.amount>=0?'+':''}${effect.amount} commitment.`);
 if(trip.round===3){d.stage=trip.returnTo;d.feedback+=` Test drive complete: ${trip.score>=0?'+':''}${trip.score} commitment overall. The car is back. Your dignity is pending.`;rewardExperience(s,15,emit);emit('drive_end');}
 else emit(effect.amount>=0?'drive_good':'drive_bad');return true;
}
function awardBingo(s,emit){
 if(s.daily.bingo!==0||!bingoComplete(s))return false;
 s.daily.bingo=1;s.wallet+=BINGO_PRIZE;s.totalEarned+=BINGO_PRIZE;s.monthEarned+=BINGO_PRIZE;s.daily.earned+=BINGO_PRIZE;
 addLog(s,'Boss bingo! +$750. The prize is cash. The mandatory enthusiasm is unpaid.');emit('bingo');return true;
}
export function serveCoffee(s,id,emit=()=>{}){
 const c=s.customers.find(c=>c.id===id);
 if(s.status!=='playing'||s.dialog||s.time>=DAY_SECONDS-COFFEE_COST/480*DAY_SECONDS||s.daily.coffees<=0||!c||c.status!=='browsing'||coffeeActive(s,c))return false;
 s.daily.coffees--;c.patience=Math.min(100,c.patience+30);c.coffeeUntil=Math.min(DAY_SECONDS,s.time+(COFFEE_MINUTES+COFFEE_COST)/480*DAY_SECONDS);
 // A coffee interrupts even a rival who has already started approaching.
 for(const r of s.rivals)if(r.target===id){r.target=0;r.timer=Math.max(r.timer,3);}
 s.player.target=0;s.player.tx=s.player.x;s.player.ty=s.player.y;
 spendChoiceTime(s,COFFEE_COST,emit);addLog(s,`${NAMES[c.name]} has a coffee. Chad has been told to respect the mug.`);emit('coffee');return true;
}
export function choose(s,id,emit=()=>{}){
 const d=s.dialog,c=s.customers.find(c=>c.id===d?.customer);if(!d||!c||typeof id!=='string')return false;
 if(s.status!=='playing')return false;
 if(id.startsWith('rpg:')){const o=rpgAbilities(s,c).find(o=>o.id===id);if(!o||o.unavailable)return false;spendChoiceTime(s,o.cost,emit);applyRpgAbility(s,c,o);emit('ability');return true;}
 if(id.startsWith('talk:')){const offer=conversationBranches(s,c).find(o=>o.id===id);if(!offer)return false;spendChoiceTime(s,offer.cost,emit);applyBranch(s,c,offer);emit('choice');return true;}
 if(['result','return','drive','manager'].includes(d.stage)&&/^(committee:|tool:|crew:|special:|early-close|switch-car)/.test(id))return false;
 if(/^(committee:|tool:|crew:gary|crew:deb|special:)/.test(id)){const accepted=expansionChoice(s,c,d,id,m=>spendChoiceTime(s,m,emit));if(accepted)emit('choice');return accepted;}
 if(id==='crew:handoff'){
  if(s.expansion.office.favors[1]>=3||s.rivals[1].target||s.time>=DAY_SECONDS||c.memory)return false;
  const r=s.rivals[1];r.target=c.id;r.timer=12;c.status='rival';c.owner=1;spendChoiceTime(s,4,emit);s.expansion.office.favors[1]++;s.expansion.office.bonds[1]=clamp(s.expansion.office.bonds[1]+1,-3,3);d.stage='result';d.result='deflected';if(d.car<0)d.car=c.car;d.feedback='“Deb will look after you.” One warm handover, one Deb favour. Her sale will count on her whiteboard.';emit('choice');return true;
 }
 if(id==='early-close'){if(!['pitch','objection','extras'].includes(d.stage)||c.commitment<55||s.expansion.deal.early)return false;s.expansion.deal.early=true;d.stage='close';return choose(s,'close',emit);}
 if(id==='switch-car'){if(!['pitch','objection','close'].includes(d.stage)||s.expansion.deal.switched||d.extra>=0)return false;spendChoiceTime(s,5,emit);s.expansion.deal.switched=true;s.expansion.deal.special=false;d.stage='car';d.car=-1;d.feedback='“A different car? A surprisingly practical plot twist.”';const p=s.expansion.parties.find(p=>p.customer===c.id);if(p){p.tried=false;p.resolved=s.expansion.deal.cut>0;}emit('choice');return true;}
 const available=adaptiveOffer(s,c,d),offer=id.startsWith('adapt:')?available?.id===id?available:null:null;
 if(id.startsWith('adapt:')&&!offer)return false;
 const action=offer?.action||id;
 if(d.stage==='close'&&['close','discount','assume'].includes(action)&&hasFalsePromise(s,c)){spendChoiceTime(s,3,emit);promiseChallenge(s,c);emit('choice');return true;}
 const utterance=offer?.title||speechLine(s,c,d,id),before={...structuredClone(d),commitment:c.commitment};let described=false;
 const describe=()=>{if(described)return;described=true;d.feedback=replyToChoice(s,c,before,action,d.feedback,offer);rememberSpeech(s,utterance,d.feedback);};
 const accepted=chooseAction(s,action,event=>{
  // Decorate the settled result before sales/score/save listeners see it. Arrival,
  // clock and rival events during the action cost must not prematurely narrate it.
  if(['choice','drive_start','drive_good','drive_bad','drive_end','bluff_win','bluff_round','bluff_caught','comeback','sale','lost','followup','bingo'].includes(event))describe();
  emit(event);
 },offer?.bonus||0,offer?.minutes||0);
 if(accepted)describe();return accepted;
}
function chooseAction(s,id,emit,contextBonus=0,contextMinutes=0){
 const d=s.dialog,c=s.customers.find(c=>c.id===d?.customer);if(!d||!c||d.stage==='result'||s.status!=='playing')return false;const t=TYPES[c.type];
 const history=historyAdjustment(s,c,d.stage,id),trait=choiceTrait(s,d.stage,id)+talentChoice(s,d.stage,id)+history,say=(amount,text)=>change(c,d,amount+trait,text);
 const allowed={drive:driveChoices(d.drive?.round??0).map(o=>o.id),greet:['listen','joke','push','mirror'],pitch:['needs','drive','hype','payment','guilt'],objection:['numbers','proof','drive','space','manager','scarcity'],extras:[...EXTRAS.map(e=>e.id),'none'],close:['close','discount','followup','assume'],manager:['rehearse','phone','bank'],return:['repair','spin','pass']};
 if(d.stage==='car'){const special=id==='special',q=s.expansion.special,i=special?SPECIALS[q.id].base:CARS.findIndex(car=>car.id===id);if(i<0||(special?(![1,2].includes(q.offer)||q.sold):s.daily.stock[i]<=0))return false;d.car=i;s.expansion.deal.special=special;}else if(!allowed[d.stage]?.includes(id))return false;
 if(['pitch','objection'].includes(d.stage)&&id==='drive'&&d.drive)return false;
 if(d.stage==='manager'&&id!=='bank'&&d.bluff.round>=2)return false;
 if(d.stage==='return'&&id==='repair'&&s.wallet<180)return false;
 rememberChoice(s,c,{...d},id);
 spendChoiceTime(s,choiceMinutes(d.stage,id)+contextMinutes,emit);
 c.commitment=clamp(c.commitment+contextBonus,0,100);
 if(d.stage==='drive')return driveChoice(s,c,d,id,emit);
 if(['pitch','objection'].includes(d.stage)&&id==='drive'){d.drive={round:0,score:0,picks:[],returnTo:d.stage==='pitch'?'objection':'extras'};d.stage='drive';d.feedback='The customer has the wheel. You have a laminated route and an unreasonable amount of confidence.';emit('drive_start');return true;}
 if(d.stage==='manager')return managerChoice(s,c,d,id,emit);
 if(d.stage==='return')return returnChoice(s,c,d,id,emit);
 const broadcast=chaosIs(s,3)?(Object.hasOwn(TACTICS,id)?-10:['listen','needs','proof','numbers'].includes(id)?6:0):0;if(broadcast)c.commitment=clamp(c.commitment+broadcast,0,100);
 if(d.stage==='greet'){
  if(!['listen','joke','push','mirror'].includes(id))return false;
  const amount=id==='listen'?15:id==='joke'?(c.type===4?-2:12):id==='mirror'?(c.type===6?-8:18):([0,2,4].includes(c.type)?18:-12);if(['push','mirror'].includes(id))recordTactic(d,id);d.rapport=id==='listen'?2:id==='joke'?1:-1;
  say(amount,id==='listen'?`“${t.quote.slice(0,-1)} And around ${cash(c.budget)} is my limit.”`:id==='joke'?'“I came for a car. I’m staying for the legally ambiguous coffee.”':id==='mirror'?(c.type===6?'“Your cousin is also an independent dealership auditor? Fascinating.”':'“Your cousin sounds great. Weird that you forgot their name.”'):amount>0?'“Pre-approved? I do like the sound of being selected for something.”':'“We’ve known each other four seconds and you’ve already spent my salary.”');d.stage='car';
 }else if(d.stage==='car'){
  const i=d.car;if(i<0||(!s.expansion.deal.special&&s.daily.stock[i]<=0))return false;const car=selectedCar(s,d),match=fit(c,car),over=car.price>c.budget;
  say(Math.round((match-45)*.48)+(over?-25:6),over?'“That’s more than I planned to spend. Quite a bit more.”':match>=75?'“Okay, this actually makes sense for me. Tell me more.”':'“It’s nice, but I’m not quite sure it’s me.”');d.stage='pitch';
 }else if(d.stage==='pitch'){
  if(!['needs','drive','hype','payment','guilt'].includes(id))return false;
  const match=fit(c,selectedCar(s,d)),amount=id==='needs'?(match>=70?16:5):id==='drive'?(['performance','luxury'].includes(t.need)?20:9):id==='payment'?([0,1,6].includes(c.type)?29:22):id==='guilt'?(c.type===1?28:c.type===0?18:-9):([2,4].includes(c.type)?28:c.type===0?18:-13);
  if(['hype','payment','guilt'].includes(id))recordTactic(d,id);say(amount,id==='payment'?'“When you put it per month, the huge number feels like several adorable little numbers.”':id==='guilt'?(amount>0?'“I didn’t realise choosing cloth seats made me a bad person.”':'“My family would be happier if you stopped saying that.”'):id==='hype'?(amount>0?'“My ex DOES follow my stories. Show me the dramatic lighting.”':'“Does it come with a boot, or just an identity crisis?”'):id==='drive'?'“I pictured the neighbour. They looked furious. Excellent.”':'“You actually listened. Is this a training exercise?”');d.stage='objection';
 }else if(d.stage==='objection'){
  if(id==='manager'){c.commitment=clamp(c.commitment+trait,0,100);recordTactic(d,id);d.bluff={heat:c.type===6?55:c.type===7?42:20,round:0,bonus:0,outcome:''};d.stage='manager';d.feedback='You enter the manager’s office. The manager is a fern. How much theatre can this customer take?';emit('choice');return true;}
  if(!['numbers','proof','drive','space','scarcity'].includes(id))return false;const perfect=id===t.best,amount=id==='scarcity'?(c.type===6?-17:c.type===3?-6:[2,4,7].includes(c.type)?29:17):perfect?20:id==='space'?10:2;if(id==='scarcity')recordTactic(d,id);d.rapport=Math.min(3,d.rapport+(perfect?1:0));
  say(amount,id==='scarcity'?(amount>0?'“Well, I’m not letting Elbows get MY car.”':'“Is this other buyer in the room with us right now?”'):perfect?'“That answers my question. Disturbingly competent of you.”':'“That was an answer. Not to my question, but definitely an answer.”');d.stage='extras';
 }else if(d.stage==='extras'){
  if(id==='none'){d.extra=-1;say(5,'“Just the car? You mean that’s allowed?”');}
  else{const i=EXTRAS.findIndex(e=>e.id===id);if(i<0)return false;const e=EXTRAS[i];d.extra=i;const useful=e.need.includes(t.need)||e.need.includes(t.second),over=selectedCar(s,d).price+e.price>c.budget;
   const softened=d.tactics.includes('payment')||(d.tactics.includes('manager')&&d.bluff?.outcome!=='caught');say(i===3?(softened?9:-23):useful?(over&&!d.tactics.includes('payment')?-4:7):-12,i===3?(softened?'“Premium air? Well, I don’t want to cheap out on breathing tyres.”':'“I can get air outside. There is some happening right now.”'):useful?'“I’d actually use that. Add it to the quote.”':'“That sounds like something you want me to want.”');}d.stage='close';
 }else if(d.stage==='close'){
  if(!['close','discount','followup','assume'].includes(id))return false;if(id!=='followup'&&counterOffer(s,c)){emit('choice');return true;}
  if(id==='followup'){const booked=queueLead(s,c,c.commitment+8);d.feedback=booked?'“Let me sleep on it. You’ve got my number.” A follow-up is pencilled in. Some leads return; others disappear.':'“Thanks for your time. I’ll keep looking.”';d.result=booked?'followup':'lost';leave(s,c);emit('followup');}
  else{
   if(id==='assume'){recordTactic(d,id);c.commitment=clamp(c.commitment+([6,7].includes(c.type)?-10:17)+trait,0,100);}d.discount=id==='discount';if(d.discount)c.commitment=clamp(c.commitment+18,0,100);
   const price=quoteTotal(s,d);
   const affordable=price<=spendingLimit(c,d),won=affordable&&random(s)*100<c.commitment;
   if(won){d.earned=estimatedCommission(s,d);s.wallet+=d.earned;s.totalEarned+=d.earned;s.totalSales++;s.monthSales++;s.monthEarned+=d.earned;s.daily.sales++;s.daily.earned+=d.earned;if(!s.expansion.deal.special)s.daily.stock[d.car]--;s.reputation=clamp(s.reputation+reputationChange(c,d,s),0,100);c.status='sold';c.timer=2;c.tx=EXIT.x;c.ty=EXIT.y;d.result='sold';d.stage='result';d.feedback=dealRisk(c,d,s)>=5?`“I came in for reliable transport. Apparently I’m leaving with a lifestyle.” ${NAMES[c.name]} signs. You bank ${cash(d.earned)}; their future self has some questions. Reputation ${reputationChange(c,d,s)}.`:`“You’ve got a deal!” ${NAMES[c.name]} takes the ${selectedCar(s,d).name}. Somewhere, Chad stops smiling.`;onExpansionSale(s,c,d,commissionBase(s,d));s.daily.deals.push({special:s.expansion.deal.special?s.expansion.special.id:-1,name:c.name,type:c.type,car:d.car,price,budget:c.budget,fit:fit(c,selectedCar(s,d)),extra:d.extra,earned:d.earned,tactics:[...d.tactics],minute:Math.min(480,Math.round(s.time/DAY_SECONDS*480))});rememberSale(s,c,d,price);rewardExperience(s,60+(d.extra>=0&&!freeCommitteeExtra(s,d)?10:0)+(c.dossier.stance===1?10:0),emit);awardBingo(s,emit);addLog(s,`${NAMES[c.name]} · ${selectedCar(s,d).name} · +${cash(d.earned)}`);emit('sale');}
   else{const returning=c.visits<2&&c.commitment>=45&&random(s)<.6;d.result=returning?'followup':'lost';d.feedback=!affordable?'“I like it, but I can’t stretch my budget that far.”':returning?'“I’m almost there. Let me talk to my imaginary financial advisor.” Follow-up pencilled in.':'“I think I’ll keep looking. Thanks, though.”';if(returning)queueLead(s,c,c.commitment);leave(s,c);s.daily.lost++;s.reputation=clamp(s.reputation-1,0,100);rewardExperience(s,10,emit);emit('lost');}
  }
  d.stage='result';return true;
 }else return false;if(history)d.feedback+=` ${history>0?'+':''}${history} from the needs and conversation history you uncovered.`;if(broadcast)d.feedback+=broadcast>0?' The livestream likes a straight answer. (+6 commitment)':' The livestream catches the sales pitch. (−10 commitment)';emit('choice');return true;
}
export function finishConversation(s){if(!s.dialog||s.dialog.stage!=='result')return false;s.dialog=null;s.expansion.deal=null;return true;}
export function endDay(s,emit=()=>{}){if(s.status!=='playing')return false;if(s.dialog&&s.dialog.stage!=='result')return false;
 s.dialog=null;s.expansion.deal=null;s.status='report';s.time=DAY_SECONDS;
 const bonus=s.daily.sales>=3?350:0;s.wallet+=bonus;s.totalEarned+=bonus;s.daily.earned+=bonus;s.monthEarned+=bonus;
 const winner=standings(s)[0],monthWon=s.day===DAYS&&winner.id==='you'&&s.monthSales>0;
 if(monthWon){s.awards++;s.wallet+=1500;s.totalEarned+=1500;}
 settleExpansion(s);s.lastReport={sales:s.daily.sales,earned:s.daily.earned,lost:s.daily.lost,bonus,monthWon,evening:{venue:null,beat:0,seen:false}};rewardExperience(s,25+(monthWon?100:0),emit);emit('day_end');return true;
}
export function beginEvening(s,venue){const e=s.lastReport?.evening;if(s.status!=='report'||!e||e.venue||!['bar','home'].includes(venue))return false;e.venue=venue;return true;}
export function advanceEvening(s){const e=s.lastReport?.evening;if(s.status!=='report'||!e?.venue||e.seen)return false;if(e.beat<3)e.beat++;else e.seen=true;return true;}
export function nextDay(s,emit=()=>{}){if(s.status!=='report'||!s.lastReport?.evening?.seen)return false;
 if(s.day===DAYS){if(s.month>=999)return false;s.month++;s.day=1;s.monthSales=0;s.monthEarned=0;s.rivals.forEach(r=>{r.sales=0;r.earned=0;});}else s.day++;
 s.rpg.spent=[];s.time=0;s.status='playing';s.dialog=null;s.chaos={slot:0,id:-1,until:0};s.customers=[];s.player={x:650,y:710,tx:650,ty:710,target:0};s.daily={sales:0,earned:0,lost:0,spawn:9,...deliveryFor(s.month,s.day),deals:[],rivalDeals:[],followups:0,antics:emptyAntics(),coffees:3,bingo:0};s.rivals.forEach((r,i)=>{r.x=970+i*40;r.y=240;r.target=0;r.timer=12+i*9;});
 nextExpansionDay(s);addLog(s,deliverySummary(s));
 if(s.day===8){const kind=s.expansion.story.kind,c=spawnCustomer(s,{type:[6,1,2][kind]});c.name=23;c.budget=[31000,44000,65000][kind];c.commitment=Math.min(85,50+s.expansion.story.points*5);c.coffeeUntil=45/480*DAY_SECONDS;s.expansion.story.customer=c.id;s.expansion.parties=s.expansion.parties.filter(p=>p.customer!==c.id);}
 if(s.expansion.office.referral){const c=spawnCustomer(s,{type:1});c.commitment=warmLeadInterest(s);c.coffeeUntil=45/480*DAY_SECONDS;s.expansion.office.referral=false;}
 const absolute=(s.month-1)*DAYS+s.day,due=s.leads.filter(l=>l.day<=absolute);s.leads=s.leads.filter(l=>l.day>absolute);
 const comeback=s.callbacks.filter(l=>l.day<=absolute).slice(0,3);s.callbacks=s.callbacks.filter(l=>!comeback.includes(l));for(const callback of comeback)spawnCustomer(s,{callback});
 for(const lead of due)if(random(s)<.45+s.reputation*.0045)spawnCustomer(s,{lead});
 if(s.customers.length<3){spawnCustomer(s);spawnCustomer(s);}emit('day_start');return true;
}
export function buyUpgrade(s,id){const u=UPGRADES.find(u=>u.id===id);if(!u||s.status==='playing'||s.skills[id]>=3)return false;const cost=u.cost*(s.skills[id]+1);if(s.wallet<cost)return false;s.wallet-=cost;s.skills[id]++;return true;}
export function standings(s){return [{id:'you',name:'You',sales:s.monthSales,earned:s.monthEarned,color:'#e98b45'},...s.rivals.map(r=>({id:r.id,name:RIVALS[r.id].name,sales:r.sales,earned:r.earned,color:RIVALS[r.id].color}))].sort((a,b)=>b.sales-a.sales||b.earned-a.earned||(a.id==='you'?3:a.id)-(b.id==='you'?3:b.id));}
export function updateRecords(state){const s=state.career;if(s){state.records.month=Math.max(state.records.month,s.monthEarned);state.records.sales=Math.max(state.records.sales,s.monthSales);state.records.career=Math.max(state.records.career,s.totalSales);}return state.records;}
export function tick(s,dt,emit=()=>{}){
 if(s.status!=='playing')return;dt=clamp(dt,0,.1);const before=s.time,sim=Math.min(DAY_SECONDS-s.time,dt*(s.dialog?.stage==='result'?0:s.dialog?.stage? .22:1));s.time=Math.min(DAY_SECONDS,s.time+sim);if(before<DAY_SECONDS*420/480&&s.time>=DAY_SECONDS*420/480)emit('last_hour');if(before<DAY_SECONDS*LAST_ARRIVAL/480&&s.time>=DAY_SECONDS*LAST_ARRIVAL/480)emit('doors_closing');if(before<DAY_SECONDS&&s.time>=DAY_SECONDS&&s.dialog)emit('closing');
 if(sim<=0){if(s.time>=DAY_SECONDS&&!s.dialog)endDay(s,emit);return;}
 updateChaos(s,emit);
 const special=s.expansion.special;if(before<144.375&&s.time>=144.375&&[1,2].includes(special.offer)&&!special.sold&&!special.hold&&!s.expansion.deal?.special){addLog(s,'2:30 PM · Chad is eyeing your one-off. Pitch it or ask Deb to hold the keys before 3.');emit('lot_warning');}
 if(s.time>=157.5&&special.offer===0){special.offer=3;addLog(s,'3 PM · The trade-in owner left. “Apparently my car has more patience than I do.”');emit('lot_expired');}
 if(!s.dialog){const p=s.player,c=s.customers.find(c=>c.id===p.target);if(c?.status==='browsing'){p.tx=c.x;p.ty=c.y;if(Math.hypot(c.x-p.x,c.y-p.y)<80)greet(s,c.id,emit);}else if(p.target)p.target=0;move(p,dt,190*(1+s.skills.shoes*.14)*walkingMultiplier(s));}
 if(s.time<DAY_SECONDS*LAST_ARRIVAL/SHIFT_MINUTES){s.daily.spawn-=sim;if(s.daily.spawn<=0){spawnCustomer(s);s.daily.spawn=s.day===7?9:14+random(s)*7;emit('arrival');}}
 for(const c of s.customers){
  if(c.status==='browsing'){c.patience=Math.max(0,c.patience-(coffeeActive(s,c)?0:sim*100/(72*(1+s.skills.notebook*.15))*(chaosIs(s,1)?.5:1)));const arrived=move(c,sim,46);if(arrived){c.wait-=sim;if(c.wait<=0){c.car=lineupFor(s)[Math.floor(random(s)*6)];const spot=browseSpot(s,c.car);c.tx=spot.x+80;c.ty=spot.y+30;c.wait=8+random(s)*12;c.thought=(c.thought+1)%4;}}
   if(c.patience<=0){leave(s,c);s.daily.lost++;if(complaint(c)){s.reputation=clamp(s.reputation-5,0,100);addLog(s,`${NAMES[c.name]} took their complaint to the internet. Reputation −5.`);}else addLog(s,`${NAMES[c.name]} left. “Apparently the cars sell themselves.”`);emit('walkout');}
  }else if(c.status==='leaving'||c.status==='sold'){c.tx=EXIT.x;c.ty=EXIT.y;c.timer=Math.max(0,c.timer-sim);if(c.timer===0)move(c,sim,88);}
 }
 s.customers=s.customers.filter(c=>!['leaving','sold'].includes(c.status)||Math.hypot(c.x-EXIT.x,c.y-EXIT.y)>15||s.dialog?.customer===c.id);s.expansion.parties=s.expansion.parties.filter(p=>s.customers.some(c=>c.id===p.customer));
 for(const r of s.rivals){
  const rivalTime=sim*(chaosIs(s,2)?.4:1);r.timer=Math.max(0,r.timer-rivalTime);let c=s.customers.find(c=>c.id===r.target);
  if(c?.status==='rival'&&c.owner===r.id){if(r.timer<=0){const options=CARS.map((car,i)=>({i,score:r.id===0?car.commission/25+fit(c,car)*.3:r.id===1?fit(c,car):fit(c,car)-car.price/1800})).filter(o=>availableStock(s,o.i)>0&&CARS[o.i].price<=c.budget).sort((a,b)=>b.score-a.score),choice=options[0];
    if(choice&&random(s)<[.6,.76,.66][r.id]){r.sales++;const earned=CARS[choice.i].commission;r.earned+=earned;s.daily.stock[choice.i]--;s.daily.rivalDeals.push({rival:r.id,name:c.name,car:choice.i,earned});c.status='sold';c.timer=2;addLog(s,`${RIVALS[r.id].name} sold a ${CARS[choice.i].name}. ${r.id===0?'Chad finger-guns the security camera.':'The whiteboard has been updated.'}`);emit('rival_sale');}else c.status='leaving';c.tx=EXIT.x;c.ty=EXIT.y;r.target=0;r.timer=14+random(s)*12;}
  }else if(c?.status==='browsing'&&!coffeeActive(s,c)){r.tx=c.x;r.ty=c.y;move(r,rivalTime,66);if(Math.hypot(c.x-r.x,c.y-r.y)<45){c.status='rival';c.owner=r.id;r.timer=[26,24,14][r.id]+random(s)*10;}}
  else{r.target=0;if(r.timer<=0){c=s.customers.filter(c=>c.status==='browsing'&&!complaint(c)&&!coffeeActive(s,c)&&!s.rivals.some(o=>o.target===c.id)).sort((a,b)=>rivalPriority(s,r,b)-rivalPriority(s,r,a))[0];if(c)r.target=c.id;else r.timer=3;}}
 }
 const q=s.expansion.special;if(s.time>=157.5&&[1,2].includes(q.offer)&&!q.sold&&!q.hold&&!s.expansion.deal?.special){q.sold=2;const v=specialCar(s);s.rivals[0].sales++;s.rivals[0].earned+=v.commission;s.daily.rivalDeals.push({rival:0,name:22,car:v.base,earned:v.commission});addLog(s,'Chad sold the one-off. The 3 PM reservation deadline was not decorative.');emit('rival_sale');}
 if(s.time>=DAY_SECONDS&&!s.dialog)endDay(s,emit);
}

export function businessAction(s,id,emit=()=>{}){
 if(!s?.expansion)return false;
 const accepted=id.startsWith('pack:')?packTool(s,id.slice(5)):id.startsWith('night:')?officeNight(s,id.slice(6)):id.startsWith('lot:')?lotAction(s,id.slice(4),m=>spendChoiceTime(s,m,emit),()=>random(s)):false;
 if(accepted)emit('business');return accepted;
}
