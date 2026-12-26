import {dist} from './world.js';

// Coaching follows real career progress, including a resumed unfinished route.
// It never adds tutorial-only fields to the shared career save.
export function coaching(s,target,{input='keyboard',force=false}={}){
 if(!s||s.delivered>=4&&!force)return null;
 const touch=input==='touch',pad=input==='controller';
 const move=touch?'Drag the round thumbstick':pad?'Move the left stick':'Use WASD or the arrow keys';
 const action=touch?'Tap E':pad?'Press A':'Press E';
 const toss=touch?'Hold TOSS, then release':pad?'Hold X, then release':'Hold Q, then release';
 const boost=touch?'Hold ↟':pad?'Hold the right bumper':'Hold Shift';
 const brake=touch?'Hold BRAKE':pad?'Hold the left trigger':'Hold Space';
 const near=s.job&&dist(s.position,target)<66,loaded=s.job?.loaded;
 if(s.delivered>=4){
  if(!s.job)return {id:'dispatch',step:6,title:'Where will the next route take you?',copy:'Open Dispatch to find work for your current vehicle. Your garage, pilot licence and company unlock bigger contracts as you grow.',control:pad?'D-PAD UP · Dispatch':'DISPATCH · choose a route',action:'dispatch',speaker:'MARA · LIVE DISPATCH'};
  if(!loaded)return {id:'food',step:6,title:`Collect at ${target.name}.`,copy:`${move} and follow the amber route to your pickup. ${action} in the glowing ring. The rival clock starts when your cargo is loaded.`,control:`${action} · collect cargo`,action:near?'collect':null,speaker:'MARA · LIVE DISPATCH'};
  if(s.vehicle==='plane')return {id:'graduate',step:6,title:s.airborne?'The islands are counting on you.':'Cleared for a wider horizon.',copy:s.airborne?'Follow the route to the marked airstrip. Land before unloading. Low fuel still lets you glide home.':'Take off at the airstrip, then follow the amber route across the bay. Land before handing over your cargo.',control:touch?'Tap F · take off / land    Tap E · unload':pad?'X · take off / land    A · unload':'F · take off / land    E · unload',speaker:'MARA · LIVE DISPATCH'};
  return {id:near?'deliver':'graduate',step:6,title:near?'Your customer is right here.':'Keep your lead. Keep it clean.',copy:near?`${brake} and ${action.toLowerCase()} to deliver. Your delivery deadline is separate from the rival race. Deliver on time for tips.`:`${move}. ${boost} on clear roads, then let your energy refill. Stay above 70% cargo care to claim the rival bonus.`,control:`${brake} · slow down    ${action} · deliver`,action:near?'deliver':null,speaker:'MARA · LIVE DISPATCH'};
 }

 if(s.delivered<3&&!s.job)return {id:'dispatch',step:1,title:'Let’s get your next round ready.',copy:'Open Dispatch and choose a newspaper round. Three completed deliveries unlock food routes, and every stop brings your first upgrade closer.',control:pad?'D-PAD UP · Dispatch':'DISPATCH · choose a newspaper round',action:'dispatch',speaker:'MARA · YOUR DISPATCHER'};
 if(s.delivered<3&&!loaded)return {id:'pickup',step:1,title:'Your first shift starts here.',copy:`I’m Mara, your dispatcher. Three neighbours need their papers. ${near?action+' at the glowing dispatch house to load up.':move+' and follow the amber route to '+target.name+' to collect your papers.'}`,control:`${action} · collect newspapers`,action:near?'collect':null,speaker:'MARA · YOUR DISPATCHER'};
 if(s.delivered===0&&!near)return {id:'move',step:2,title:'The amber line is your way home.',copy:`${move} and follow the amber route to ${target.name}. ${toss} to aim a newspaper into the mailbox while riding. Release when the arc turns gold for an accuracy bonus.`,control:`${move} · steer`,speaker:'MARA · YOUR DISPATCHER'};
 if(s.delivered===0)return {id:'deliver',step:2,title:'A little brake. A happy neighbour.',copy:`${brake} to slow down in the glowing ring. ${action} to hand over the paper and earn your first pay.`,control:`${brake} · slow down    ${action} · deliver`,action:'deliver',speaker:'MARA · YOUR DISPATCHER'};
 if(s.delivered===1)return {id:'rival',step:3,title:'You’ve caught Juno’s attention.',copy:`“Race you to the bookshop!” Beat the purple courier with at least 70% cargo care for an extra $18. ${boost} for a burst, then let your energy refill.`,control:`${boost} · boost    ${action} · deliver`,speaker:'JUNO · YOUR FRIENDLY RIVAL'};
 if(s.delivered===2)return {id:'care',step:4,title:'One more stop. Make it a clean one.',copy:`Your ride coasts when you let go. ${brake} to stop; hold it while steering to slide a corner. Watch traffic: bumps dent cargo and tips. Finish the round to unlock hot-food deliveries.`,control:'3 deliveries → better-paid food routes',speaker:'MARA · YOUR DISPATCHER'};
 const upgraded=s.vehicles.some(v=>v.upgrades.some(Boolean))||s.vehicles.length>1;
 if(!s.job&&!upgraded&&s.cash>=45)return {id:'upgrade',step:5,title:'Turn that first payday into freedom.',copy:'Open Garage and buy “A little more go” for $45. Your bicycle gets 10% faster, and those rival bonuses get a little easier.',control:pad?'D-PAD LEFT · Garage · first upgrade $45':'GARAGE · your first upgrade costs $45',action:'garage',speaker:'MARA · YOUR DISPATCHER'};
 if(!s.job)return {id:'dispatch',step:6,title:'The lunch rush is calling.',copy:'You know the streets now. Open Dispatch and take a food route: $80 per stop, plus tips and a rival bonus. Your first new bicycle costs $280.',control:pad?'D-PAD UP · Dispatch · food routes':'DISPATCH · take a food delivery',action:'dispatch',speaker:'MARA · YOUR DISPATCHER'};
 if(!loaded)return {id:'food',step:6,title:'Something delicious. A bigger payday.',copy:`Follow the route to the restaurant. ${action} to collect your cargo. The race starts when you pick it up, so take a moment to plan.`,control:`${action} · collect    ${move} · steer`,action:near?'collect':null,speaker:'MARA · YOUR DISPATCHER'};
 return {id:'graduate',step:6,title:'Your city. Your next chapter.',copy:`${boost} on clear streets and arrive with your cargo in good shape. Save for the $280 road bicycle, then a car, a fleet, and the sky.`,control:`${action} · deliver    ${boost} · boost`,speaker:'MARA · YOUR DISPATCHER'};
}
