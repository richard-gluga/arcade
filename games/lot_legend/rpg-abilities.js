import {TALENTS,rankOf} from './rpg.js';
import {customerStory,buyerTemperament,rememberSpeech,rememberChoice} from './conversation-depth.js';
import {selectedCar,partyFor,recordTactic} from './expansion.js';

export function rpgAbilities(s,c=s?.customers.find(c=>c.id===s.dialog?.customer)){
 const d=s?.dialog,q=customerStory(c),m=c?.dossier;
 if(!s?.rpg||!c||!q||!d||s.status!=='playing'||c.memory&&c.memory.reason!=='honest'||!['greet','pitch','objection','extras','close'].includes(d.stage)||partyFor(s,c)?.counter&&!partyFor(s,c)?.resolved)return [];
 const car=selectedCar(s,d),out=[],p=buyerTemperament(c);
 for(const id of ['empathy','phantom','audit']){
  if(!rankOf(s,id))continue;
  const t=TALENTS.find(t=>t.id===id),used=s.rpg.spent.includes(id),cost=4;
  let bonus,title,reply,why,unavailable='';
  if(id==='empathy'){
   bonus=12;title='Tell me the actual problem. I have cast a forbidden spell called paying attention.';reply=q.constraint+' You even remembered why it matters. Is this a premium service?';why='Reveal all three needs. +12 commitment; no change to the car or the price.';
   if(m.known===7)unavailable='All three needs already known';
  }else if(id==='phantom'){
   const repeated=c.visits>0&&m.history.includes('scarcity'),susceptible=!repeated&&['deadline','status'].includes(q.motive)&&!['skeptic','contrarian'].includes(p.id);bonus=susceptible?20:-12;title='I have summoned another buyer. You can’t see them because they’re in a very exclusive dimension.';reply=repeated?'That buyer was on the way last time. Did you summon them from another geological period?':susceptible?'I hate that this is working on me. Please keep the imaginary queue outside.':'Your other buyer is a ghost. Unfortunately for you, I can read a calendar and an invoice.';why=`${repeated?'They remember this trick from a previous visit':bonus>0?'Their deadline or status motive responds':'Their needs or temperament expose the trick'}. Adds the normal scarcity tactic and remorse.`;
   if(d.tactics.includes('scarcity'))unavailable='You already invented competition';
  }else{
   const good=car&&car.stats[q.stat]>=q.min;bonus=good?18:-12;title=`By the power of legible paperwork: ${q.stat}, ${q.min}/5 minimum. Let the actual specification testify.`;reply=good?q.yes:q.no;why=car?`${q.stat}: ${car.stats[q.stat]}/5. Records ${good?'verified evidence':'the unmet requirement'}; never changes a rating.`:'Choose a car first.';
   if(!car)unavailable='Choose a car first';else if(m.stance===1)unavailable='This requirement is already verified';
  }
  if(used)unavailable='Used this shift · recharges at 9 AM';else if((210-s.time)*480/210<cost)unavailable='Not enough shift time';
  out.push({id:'rpg:'+id,key:id,name:t.name,icon:t.icon,cost,bonus,title,reply,why,unavailable});
 }
 return out;
}
export function applyRpgAbility(s,c,o){
 s.rpg.spent.push(o.key);const m=c.dossier,d=s.dialog;
 rememberChoice(s,c,{...d},({empathy:'listen',phantom:'scarcity',audit:'proof'})[o.key]);
 if(o.key==='empathy')m.known=7;
 if(o.key==='phantom')recordTactic(d,'scarcity');
 if(o.key==='audit'){const q=customerStory(c);m.known|=2;m.car=d.car;m.special=s.expansion.deal.special?s.expansion.special.id:-1;m.stance=selectedCar(s,d).stats[q.stat]>=q.min?1:3;}
 c.commitment=Math.max(0,Math.min(100,c.commitment+o.bonus));d.feedback=`“${o.reply}” ${o.bonus>0?'+':''}${o.bonus} commitment. ${o.name} used; recharges next shift.`;rememberSpeech(s,o.title,d.feedback);
}
