import {CARS,EXTRAS,DAY_SECONDS} from './content.js';
import {newCareer,tick,spendingLimit} from './core.js';
import {driveChoices,driveEffect} from './sales-tools.js';

// Rehearsal is session-only. Never attach this career to saved progress or scores.
export function newPractice(persona=-1){
 const game=newCareer(123,persona);
 game.customers=game.customers.slice(0,2);game.expansion.parties=[];
 Object.assign(game.customers[0],{name:0,x:800,y:710,tx:800,ty:710,budget:21000});
 Object.assign(game.customers[1],{name:1,x:580,y:450,tx:580,ty:450,patience:35});
 preparePractice(game);
 return {game,tutorial:{phase:'deal',customer:game.customers[0].id,coffee:game.customers[1].id}};
}
export function preparePractice(s){
 // Rivals attend mandatory enthusiasm training; buyers stay available indefinitely.
 // Choice costs still go through the real simulation and sale rules.
 s.daily.spawn=DAY_SECONDS;
 for(const r of s.rivals){r.target=0;r.timer=DAY_SECONDS;}
 for(const c of s.customers)if(c.status==='browsing'){c.tx=c.x;c.ty=c.y;c.wait=DAY_SECONDS;c.patience=Math.max(35,c.patience);}
}
export function tickPractice(s,dt,emit){
 preparePractice(s);
 const time=s.time,patience=s.customers.map(c=>[c,c.patience]);
 tick(s,dt,emit);
 s.time=time;
 for(const [c,value]of patience)c.patience=value;
}
export const practiceCanApproach=(t,id)=>!t||(t.phase==='deal'&&t.customer===id);

export function lesson(t,s,panel='',tab='leads'){
 if(['settings','help','career'].includes(panel))return {step:lesson(t,s,'',tab).step,title:panel==='career'?'Invest in your next questionable decision.':'Even Deb takes a breather.',copy:panel==='career'?'In your real career, sales earn XP. Each level grants a point for Career → Skills. After work, commission also buys charm, shoes and notebooks. The whiteboard is an eight-shift race: most cars wins; commission breaks ties.':'Settings and menus pause the floor. Music, effects and reduced motion work here too. Return when you’re ready.',action:'back',label:'Back to the lesson ↗'};
 if(t.phase==='planner')return {step:5,title:'Coffee. Legally not a hostage situation.',copy:'Morgan is losing patience. In a real shift, waiting buyers leave and rivals steal leads. Open the Planner and send Morgan a coffee: +30 patience, 45 shift minutes of protection, 5 minutes to deliver.',selector:`[data-coffee="${t.coffee}"]`,...(panel==='customers'?{}:{action:'planner',label:'Open the Planner ↗'})};
 if(t.phase==='bingo')return {step:6,title:'Your pension is three bingo squares.',copy:panel==='customers'&&tab==='bingo'?'These three challenges pay $750 automatically. Three sales also pay $350 at closing. Real shifts run 9–5: walking and choices cost time; menus pause it. Let’s jump to the evening.':'Coffee buys time, not commitment. Check Boss bingo for today’s three bonus goals. In a real shift, prioritise hot leads before Chad does.',selector:'[data-planner="bingo"]',action:panel==='customers'&&tab==='bingo'?'clockout':'bingo',label:panel==='customers'&&tab==='bingo'?'Fast-forward to 5 PM ↗':'Check Boss bingo ↗'};
 if(t.phase==='evening')return {step:7,title:s.lastReport?.evening.seen?'Tomorrow’s commission has a memory.':'Clock out. Keep the questionable anecdotes.',copy:s.lastReport?.evening.seen?'Follow-ups may return in 1–2 shifts. Good deals bring referrals; bad ones bring complaints. Clock in for the next practice shift to finish training.':panel==='evening'?'Your choices become tonight’s stories. Read the scene or skip it, then clock in again. In a real career, your earnings and reputation carry into tomorrow.':'The report settles bonuses and updates the monthly race. Invest after work, then choose drinks with the crew or a lonely TV dinner. Nothing earned in practice is kept.',selector:s.lastReport?.evening.seen?'#next-day':'[data-evening]'};
 if(t.phase==='complete')return {step:8,title:'Certified reasonably employable.',copy:'You’ve met a buyer, worked a deal, saved a lead with coffee and lived through the evening. Now repeat the loop for eight shifts and beat Chad to Employee of the Month. The mug is dishwasher-ambiguous.',action:'finish',label:'Finish training ↗'};
 const d=s.dialog,c=s.customers.find(c=>c.id===t.customer);
 if(!d)return {step:1,title:'First, meet a wallet with legs.',copy:'I’m Deb. Tap Jamie on the floor, or use WASD / arrows + E (phone: stick + CHAT). Training waits while you learn; rivals are in a seminar on nodding. Your real shift won’t wait.',selector:`[data-customer="${t.customer}"]`,action:'meet',label:'Walk over to Jamie ↗'};
 if(d.stage==='greet')return {step:2,title:'Listen before inventing a cousin.',copy:'Read Jamie’s clue, then pick a greeting. “What do you need?” reveals the budget and builds trust. The commitment bar is the chance of a sale, provided the final price fits.',selector:'[data-choice="listen"]'};
 if(d.stage==='car')return {step:3,title:'Match the car to the human.',copy:'Jamie wants economy and safety on $21,000. The Bean Sprout fits. Bigger commission is tempting, but an unaffordable car won’t close just because you smiled harder.',selector:'[data-choice="bean"]'};
 const base={step:4};
 if(d.stage==='pitch')return {...base,title:'Sell the benefit. Or a very large story.',copy:'A good fit rewards an honest pitch. Test drives let you demonstrate it. Payment fog stretches the budget, but buyer’s remorse and lost reputation can come back with receipts. Try any option.',selector:'[data-choice="needs"]'};
 if(d.stage==='drive'){
  const best=driveChoices(d.drive.round).slice().sort((a,b)=>driveEffect(c,CARS[d.car],d.drive.round,b.id).amount-driveEffect(c,CARS[d.car],d.drive.round,a.id).amount)[0];
  return {...base,title:'Three stops. One captive audience.',copy:'Match the demonstration to the buyer’s priorities and the car’s actual strengths. Each stop costs six minutes and changes commitment. A weak demonstration can hurt the sale.',selector:`[data-choice="${best.id}"]`};
 }
 if(d.stage==='objection')return {...base,title:'Answer the question they actually asked.',copy:'Jamie worries about the numbers. Show the full cost to build commitment. You can also try a test drive, invented competition, or negotiations with our extremely leafy manager.',selector:'[data-choice="numbers"]'};
 if(d.stage==='manager')return {...base,title:'The fern has no further comment.',copy:'Bank the bonus safely, or push your luck for more commitment. Getting caught costs 25 commitment and 4 reputation. The fern keeps its job either way.',selector:'[data-choice="bank"]'};
 if(d.stage==='extras')return {...base,title:'A little extra. A little consequence.',copy:'Useful extras add commission without scaring the buyer. The Worry Delete service package suits Jamie’s safety priority. Premium tyre air pays more, but complaints have excellent memories.',selector:'[data-choice="care"]'};
 if(d.stage==='close'){
  const price=CARS[d.car].price+(d.extra>=0?EXTRAS[d.extra].price:0);
  return {...base,title:'Commitment is a chance, not a promise.',copy:price>spendingLimit(c,d)?'This quote is beyond Jamie’s spending limit. A discount may help; otherwise book a follow-up and learn from it. There is no failing training. Chad has asked us to reconsider that policy.':'Close now, trade $260 commission for a discount and +18 commitment, or book a possible return in 1–2 shifts. Your choices spend the minutes shown. Training pauses only the time between them.',selector:`[data-choice="${price>spendingLimit(c,d)?'followup':'close'}"]`};
 }
 return {...base,title:d.result==='sold'?'Keys delivered. Ego inflated.':d.result==='followup'?'A “maybe” is tomorrow’s opportunity.':'No deal? You’re still learning.',copy:d.result==='sold'?'That is a real simulated sale: stock, commission and reputation all changed. In your career, sales earn XP toward skill points; deals save and signed-in bests update automatically. Practice money is strictly imaginary.':'Some buyers return; others keep looking. Budget, fit and commitment all matter. You can finish training after any outcome. Head back to the floor for the time-management tools.',selector:'#finish-deal'};
}
