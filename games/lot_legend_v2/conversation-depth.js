import {discoveryCost} from './rpg.js';
import {CUSTOMER_STORIES,DISCOVERY_QUESTIONS,HISTORY_LINES,CONTINUATION_LINES} from './customer-stories.js';
import {TEMPERAMENTS} from './dialogue-copy.js';
import {selectedCar,quoteTotal,partyFor,SPECIALS} from './expansion.js';
import {CARS,cash} from './content.js';

export function talkHash(value){let n=2166136261;for(const ch of String(value))n=Math.imul(n^ch.charCodeAt(0),16777619);n=Math.imul(n^(n>>>16),0x85ebca6b);n=Math.imul(n^(n>>>13),0xc2b2ae35);return (n^(n>>>16))>>>0;}
export const customerStory=c=>c?.dossier?.case>=0?CUSTOMER_STORIES[c.dossier.case]:null;
export const buyerTemperament=c=>TEMPERAMENTS[talkHash(`${c.name}/${c.type}/${c.budget}`)%TEMPERAMENTS.length];
const plain=s=>s.replace(/^[“\[]|[”\]]$/g,'');
export function freshLine(s,key,pool){
 const offset=talkHash(key)%pool.length,recent=s.spoken||[];
 for(let i=0;i<pool.length;i++){const line=pool[(offset+i)%pool.length];if(!recent.includes(talkHash(plain(line))))return line;}
 // Exhausted pools use the least recently spoken line, not a random repeat.
 return [...pool].sort((a,b)=>recent.lastIndexOf(talkHash(plain(a)))-recent.lastIndexOf(talkHash(plain(b))))[0];
}
export function rememberSpeech(s,...texts){
 if(!s.spoken)return;
 for(const text of texts){
  if(!text)continue;let line=plain(text);
  if(text.startsWith('“')){let depth=0;for(let i=0;i<text.length;i++){if(text[i]==='“')depth++;else if(text[i]==='”'&&--depth===0){line=text.slice(1,i);break;}}}
  const id=talkHash(line);s.spoken=s.spoken.filter(n=>n!==id);s.spoken.push(id);
 }
 s.spoken=s.spoken.slice(-96);
}
export function initializeDossier(c){
 c.dossier={case:c.type*4+talkHash(`${c.name}/${c.budget}/${c.id}`)%4,known:0,stance:0,car:-1,special:-1,used:[],history:[],origin:c.dossier?.origin||c.id,referredBy:c.dossier?.referredBy||0};return c.dossier;
}
const has=(m,id)=>m.used.includes(id);
const matches=(s,c)=>{const car=selectedCar(s,s.dialog),q=customerStory(c);return !!car&&!!q&&car.stats[q.stat]>=q.min;};
export function concernStatus(s,c){
 const q=customerStory(c),m=c?.dossier;if(!q||!(m.known&2))return null;
 const car=selectedCar(s,s.dialog);return {label:q.label,requirement:`${q.stat} ${q.min}/5 minimum`,fits:car?matches(s,c):null,rating:car?.stats[q.stat],stance:m.stance};
}
export function conversationBranches(s,c=s.customers.find(c=>c.id===s.dialog?.customer)){
 const d=s.dialog,m=c?.dossier,q=customerStory(c);if(!d||!q||s.status!=='playing'||!['greet','car','pitch','objection','extras','close'].includes(d.stage)||c.memory&&c.memory.reason!=='honest')return [];
 const party=partyFor(s,c);if(d.stage==='close'&&party?.counter&&!party.resolved)return [];
 const p=buyerTemperament(c),car=selectedCar(s,d),good=car&&matches(s,c),out=[];
 const line=(id,pool)=>freshLine(s,`${c.id}/${c.visits}/${d.stage}/${id}`,pool.map(text=>text.replaceAll('{stat}',q.stat).replaceAll('{min}',String(q.min))));
 const add=(id,label,title,cost,bonus,why,reply,kind='talk',effect='')=>{if(!has(m,id))out.push({id:'talk:'+id,key:id,label,title:`“${title}”`,cost:discoveryCost(s,id,cost),bonus,why,reply,kind,effect});};
 if(!(m.known&1))add('use','Ask about their day',line('use',DISCOVERY_QUESTIONS.use),4,p.id==='hurried'?0:2,'Discover their real use. Optional detour; does not advance the sales stage.',q.use,'question');
 if(!(m.known&2))add('constraint','Find the deal-breaker',m.known&1?q.question:line('constraint',DISCOVERY_QUESTIONS.constraint),5,1,'Reveal a specific minimum rating. A persuasive pitch cannot change a car’s specification.',q.constraint,'question');
 if(!(m.known&4))add('trigger','Find their motivation',line('trigger',DISCOVERY_QUESTIONS.trigger),4,p.id==='hurried'?-2:2,'Discover urgency, status, caution or autonomy. This changes which personal approaches work.',q.trigger,'question');
 const check=['pitch','objection'].includes(d.stage)&&!!car&&(m.known&2)&&m.stance===0;
 if(check){
  add('verify','Check their requirement',line('verify',HISTORY_LINES.verified),6,good?11:-8,`${q.stat}: ${car.stats[q.stat]}/5; needs ${q.min}/5. Evidence helps only if this car passes.`,good?q.yes:q.no,'evidence','verify');
  add('promise','Promise the moon',q.promise,2,p.id==='skeptic'||p.id==='contrarian'?3:14,'Quick commitment. An unsupported promise is challenged at signing and can lead to a complaint. No specification changes.',line('promise-reply',['You are putting that in the record? Good. My memory has better retention than the balloons.','That is quite a promise. I am taking it home even if I do not take the car.','I want that to be true. Please remember that wanting it is not the same as checking it.','All right. I will remember the claim when we get to the signature.']),'pressure','promise');
 }
 if(car&&(m.stance===3||m.stance===4)){
  add('own','Own the mismatch',line('own',HISTORY_LINES.own),4,5,'Recover some trust. The requirement remains unmet; change the car or accept the risk of losing the sale.',line('own-reply',CONTINUATION_LINES.apology),'recovery','own');
  if(m.stance===3)add('double','Sell the compromise',line('double',HISTORY_LINES.double),2,q.motive==='status'?12:-7,'Status shoppers can be tempted; practical buyers resent it. The bad fit still increases remorse.',q.motive==='status'?'I know it misses the requirement. I am making an expensive exception for my ego.':'I told you what I needed. You have responded by trying to return my needs for store credit.','pressure','double');
 }
 if(d.tactics.includes('payment')&&['objection','extras','close'].includes(d.stage))add('receipt','Undo the payment fog',line('receipt',HISTORY_LINES.receipt),5,quoteTotal(s,d)<=c.budget*1.08?8:-6,'Restore the original budget limit (+8% flexibility). Removes the inflated borrowing limit; costs time, never changes the price.',quoteTotal(s,d)<=c.budget*1.08?'The total still works. We could have met this number several minutes ago.':'That is over my limit. I need a cheaper car or an actual discount, not a cuter payment.','recovery','receipt');
 if(m.known&4){
  if(s.persona===0)add('vic','Vic · Deadline theatre',line('vic',['Your deadline and my target have formed a very productive little hostage situation.','Let’s make a decision before the deadline gets an agent and starts charging us.','I hear urgency. Fortunately I keep a spare supply in my jacket.']),2,q.motive==='deadline'?10:-8,'Vic’s fast pressure move works for a real deadline. Other motivations lose patience.',q.motive==='deadline'?'Fine. I do have a deadline. Please stop looking delighted about it.':'I explained my situation. You appear to have heard the word hostage.','ability');
  if(s.persona===2)add('jules','Jules · Audience of envy',line('jules',['Who should see the handover first? We can angle the bow towards your unresolved rivalry.','Picture the arrival. Then picture pretending you did not plan the arrival.','We are not buying approval. We are parking it where people can see it.']),4,q.motive==='status'?13:-9,'Jules turns a genuine status motive into commitment. Practical shoppers dislike being recast as an audience.',q.motive==='status'?'I hate how precisely you have identified my least admirable priority.':'I asked for a useful car. You have sold my neighbours tickets to a different conversation.','ability');
  if(s.persona===4)add('frankie','Frankie · Express lane',line('frankie',['Three facts, one lap of the lot, zero anecdotes about my manager.','I can shorten the tour without shortening the list of things we check.','I have already walked the route. Twice. Please choose before I set a personal best.']),2,q.motive==='deadline'?9:3,'Frankie offers a short, factual route. Strongest when the buyer actually needs speed.',q.motive==='deadline'?'Yes. Efficient. My calendar has briefly stopped screaming.':'A short version is fine. Please make sure the facts arrive with you.','ability');
 }
 if(check&&s.persona===1)add('maya','Maya · Fine-print ambush',line('maya',[`I highlighted your ${q.stat} requirement. Management has called this an aggressive use of stationery.`,`Your ${q.min}/5 minimum is in writing. Let’s see whether the car or the brochure needs cross-examining.`,`Let’s audit the ${q.stat} claim. I will keep the sales department’s feelings out of the evidence.`]),5,good?15:-5,'Maya checks the actual minimum. No claim, price or rating is invented.',good?q.yes:q.no,'ability','verify');
 if(check&&s.persona===3)add('theo','Theo · Bonnet-side reality',line('theo',[`Let’s make the car answer the ${q.stat} question. It has fewer sales incentives than I do.`,`You need ${q.min}/5 for ${q.stat}. I can demonstrate the rating without borrowing a personality from the brochure.`,`Let’s check ${q.stat} properly. I did not learn this stuff just to stand next to Gary’s adjectives.`]),5,good?16:-6,'Theo demonstrates the actual rating. Does not consume or reset the separate test drive.',good?q.yes:q.no,'ability','verify');
 if(s.persona===5&&(m.known&1))add('sam','Sam · Remember the human',line('sam',['Let’s go back to the day you described. My commission does not need a seat in your car.','I remembered what you said. Gary suspects I am using an unauthorised sales technique.','We can make this fit your life before I start inviting myself to your barbecue.']),5,d.tactics.length?9:5,'Sam can rebuild rapport after pressure. This does not fix a mismatch or erase a dishonest promise.',line('sam-reply',['You remembered the actual problem. I had started to think it was an optional extra.','Thank you. I am a person who needs a car, despite what your whiteboard calls me.','That sounds like a conversation again. Let’s keep the imaginary finance committee out of it.']),'ability');
 if(s.skills.charm>0&&(m.stance===3||m.stance===4||d.bluff?.outcome==='caught'||d.tactics.includes('guilt')))add('charm','Charm · Emergency humility',line('charm',['My mouth briefly outran the evidence. It has been recalled for corrective maintenance.','Let me apologise before I accidentally offer a premium apology package.','That was a sales technique. Judging by your face, it should remain a training video.']),3,3+s.skills.charm*2,'Charm softens the embarrassment once. It does not erase the promise, risk or missing feature.','I accept the apology. I have not accepted the claim. Those are separate transactions.','skill');
 if(s.skills.notebook>0&&c.visits>0&&m.history.length)add('notebook','Notebook · Resume the actual thread',line('notebook',HISTORY_LINES.returning),Math.max(1,4-s.skills.notebook),4+s.skills.notebook,'Use retained notes on a real return visit. Reveals all three facts; does not repeat a prior sales reward.',q.constraint+' That is still the point I need answered.','skill','recall');
 if(check&&s.skills.shoes>0)add('shoes','Shoes · Fetch the evidence',line('shoes',[`I’ll fetch the ${q.stat} rating. These shoes finally have a use beyond chasing strangers.`,`One quick trip for the spec sheet. The shoes add speed, not imaginary ${q.stat}.`,`I can fetch the ${q.stat} evidence faster than Gary can invent it. That is a very demanding benchmark.`]),Math.max(2,6-s.skills.shoes),good?10:-8,'Quicker evidence collection at higher shoe ranks. Same actual requirement; no second verification reward.',good?q.yes:q.no,'skill','verify');
 return out.filter(o=>o.cost<=(210-s.time)*480/210+1e-7);
}

// Called only after core has validated the current option and spent its advertised time.
export function applyBranch(s,c,o){
 const m=c.dossier,d=s.dialog;m.used.push(o.key);m.used=m.used.slice(-18);
 if(o.key==='use')m.known|=1;if(o.key==='constraint')m.known|=2;if(o.key==='trigger')m.known|=4;
 if(o.effect==='recall')m.known=7;
 if(['verify','promise'].includes(o.effect)){m.car=d.car;m.special=s.expansion.deal.special?s.expansion.special.id:-1;m.stance=o.effect==='promise'?2:matches(s,c)?1:3;}
 if(o.effect==='own')m.stance=5;if(o.effect==='double')m.stance=4;
 m.history.push(o.key);m.history=m.history.slice(-16);
 c.commitment=Math.max(0,Math.min(100,c.commitment+o.bonus));
 d.feedback=`“${o.reply}” ${o.bonus>=0?'+':''}${o.bonus} commitment · ${o.cost} shift minutes. ${o.effect==='receipt'?'Original budget limit restored.':o.effect==='verify'?(matches(s,c)?'Requirement verified.':'Requirement unmet. A different car may be a better answer.'):o.effect==='promise'?'Promise recorded. They can challenge it before signing.':''}`;
 rememberSpeech(s,o.title,d.feedback);
}
export function rememberChoice(s,c,before,action){
 const m=c.dossier;if(!customerStory(c))return;
 if(before.stage==='greet'&&action==='listen')m.known|=1;
 if(before.stage==='car'){
  const special=s.expansion.deal.special?s.expansion.special.id:-1;
  if(m.car!==s.dialog.car||m.special!==special){m.stance=0;m.car=s.dialog.car;m.special=special;m.used=m.used.filter(k=>!['verify','promise','own','double','maya','theo','shoes'].includes(k));}
 }
 if(before.stage==='objection'&&action==='proof'&&(m.known&2)&&m.stance===0){m.stance=matches(s,c)?1:3;m.car=s.dialog.car;m.special=s.expansion.deal.special?s.expansion.special.id:-1;}
 const supported=['listen','joke','push','mirror','needs','drive','hype','payment','guilt','numbers','proof','space','manager','scarcity','care','finish','green','air','none','close','discount','assume','followup'];
 if(supported.includes(action)){m.history.push(action);m.history=m.history.slice(-16);}
}
export function historyAdjustment(s,c,stage,action){
 const m=c?.dossier,q=customerStory(c);if(!q)return 0;
 let amount=0;
 if(m.known&2&&selectedCar(s,s.dialog)&&['needs','proof'].includes(action))amount=matches(s,c)?3:-10;
 if(m.known&4&&action==='hype')amount+=q.motive==='status'?4:q.motive==='budget'?-6:0;
 if(c.visits&&['mirror','payment','hype','guilt','scarcity'].includes(action)&&m.history.includes(action))amount-=6;
 return amount;
}
export const hasFalsePromise=(s,c)=>!!customerStory(c)&&c.dossier.stance===2&&!matches(s,c);
export function promiseChallenge(s,c){
 const m=c.dossier,q=customerStory(c);if(!hasFalsePromise(s,c))return false;
 m.stance=3;c.commitment=Math.max(0,c.commitment-18);s.dialog.stage='objection';
 s.dialog.feedback=`“You promised this would meet my requirement. ${q.no}” −18 commitment · 3 shift minutes. Promise challenged: recover, change the car, or knowingly sell the compromise.`;
 rememberSpeech(s,s.dialog.feedback);return true;
}
export function conversationRisk(s,c){const q=customerStory(c),m=c?.dossier;return q&&(m.known&2)&&selectedCar(s,s.dialog)&&!matches(s,c)?([2,4].includes(m.stance)?5:m.stance>=3?2:0):0;}
export function returningThread(c){
 const q=customerStory(c),m=c?.dossier;if(!q||!c.visits||!m.history.length)return '';
 const model=SPECIALS[m.special]?.name||CARS[m.car]?.name||'car';
 if([2,3,4,5].includes(m.stance))return `I am back about the ${model}. ${q.constraint}`;
 if(m.used.includes('receipt')||m.history.includes('payment'))return `I went home and looked at the full price, not just the payment. ${q.constraint}`;
 if(m.known&2)return `I am back. ${q.constraint}`;
 return `I am back after thinking about the ${model}. ${q.use}`;
}
