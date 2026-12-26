import {ADAPTIVE_LINES} from './adaptive-copy.js';
import {customerStory,returningThread,freshLine,talkHash,buyerTemperament} from './conversation-depth.js';
import {HISTORY_LINES,CONTINUATION_LINES,CASE_ENDINGS} from './customer-stories.js';
import {SPECIALS,selectedCar} from './expansion.js';
import {CARS,TYPES,EXTRAS,TACTICS,cash} from './content.js';
import {carFit} from './sales-tools.js';
import {choiceMinutes} from './shift.js';
import {BUYER_LINES,COMMON_LINES,TEMPERAMENTS} from './dialogue-copy.js';
import {complaintLines} from './customer-fallout.js';

const hash=talkHash;
export const temperament=buyerTemperament;
const signature=(s,c,d=s.dialog)=>`${c.name}/${c.type}/${c.budget}/${c.id}/${s.month}/${s.day}/${c.visits}/${d?.stage||'arrival'}/${d?.car??-1}/${d?.extra??-1}/${d?.rapport??0}/${d?.tactics?.join(',')||''}/${d?.drive?.round??0}/${d?.bluff?.round??0}`;
const pick=(s,c,key,pool,d=s.dialog)=>freshLine(s,signature(s,c,d)+'/'+key,pool.map(line=>format(line,s,c,d)));
const format=(text,s,c,d)=>text.replaceAll('{car}',selectedCar(s,d)?.name||'car').replaceAll('{budget}',cash(c.budget)).replaceAll('{stat}',customerStory(c)?.stat||TYPES[c.type].need).replaceAll('{min}',String(customerStory(c)?.min||0));
const say=text=>text.startsWith('[')?text:`“${text}”`;

export function openingLine(s,c){
 if(c.id===s.expansion?.story.customer)return say(['I’m the corporate auditor. Show me a suitable car and a straight total. Inventing another buyer will be going in the report.','I’m choosing the fleet supplier. Let’s start with my own family or work vehicle. Three different models on your record would reassure the committee.','I’m Chad’s final VIP. He promised me a record-breaking deal. I’d rather buy a car than a billboard.'][s.expansion.story.kind]);
 const fallout=complaintLines(c,'opening');if(fallout)return say(pick(s,c,'complaint-opening',fallout,null));
 if(c.memory){const car=SPECIALS[c.memory.special]?.name||CARS[c.memory.car].name,pools={
  air:[`The ${car} is fine. Your $1,200 air has become free air. I want to discuss the transition.`,`I checked the ${car}'s tyres. The air does not appear to know it is premium.`],
  budget:[`The ${car}'s small monthly numbers have assembled into a very large problem.`,`Remember making the ${car} sound affordable? My bank would like the extended version.`],
  fault:[`Remember the ${car}? ${SPECIALS[c.memory.special]?.bad||'There’s a fault.'}`],
  fit:[`The ${car} is excellent at being the wrong car for me.`,`Your ${car} cannot do the thing I came in needing a car to do.`],
  pressure:[`Nobody has been urgently buying my ${car} since I signed. Curious.`,`I bought the ${car} before the imaginary other buyer arrived. Has anyone seen them?`],
  honest:[`I bought the ${car}. I brought my cousin to discuss a car. Please remember we talk to each other.`,`Remember me and the ${car}? My cousin needs a car. They have a budget, questions and my phone number.`]
 };return say(pick(s,c,'memory-opening',pools[c.memory.reason],null));}
 const thread=returningThread(c);if(thread)return say(thread);
 if(c.visits)return say(pick(s,c,'return-opening',[
  'I slept on it. The spreadsheet slept considerably less.',
  'I talked to my partner. They asked questions your balloons did not cover.',
  'I came back. Please don’t greet me like a completely new commission.',
  'Your follow-up worked. I am here voluntarily, which feels relevant.'
 ],null));
 return say(pick(s,c,'opening',[...BUYER_LINES[c.type].opening,...(customerStory(c)?[customerStory(c).opening]:[])],null))+' '+temperament(c).line;
}

function contextualPool(s,c,d,id){
 const has=x=>d.tactics.includes(x),car=selectedCar(s,d)?.name||'car';
 if(d.stage==='return')return complaintLines(c,id+'Pitch');
 if(d.stage==='greet'&&c.visits&&id==='listen')return ['Welcome back. What did the sensible people say after I stopped talking?','You came back! Let’s pick up the questions, not restart the handshake.'];
 if(d.stage==='greet'&&c.memory?.reason==='honest'&&id==='mirror')return ['Your cousin and I have a beautiful, receipt-based relationship.','The cousin referral! My favourite form of unpaid advertising.'];
 if(d.stage==='greet'&&c.coffeeUntil>0&&id==='joke')return ['How was the coffee? It’s our only product with a genuinely tiny monthly payment.','Enjoying the coffee? The mug has no balloon payment. Yet.'];
 if(d.stage==='pitch'&&has('mirror')&&id==='hype')return ['My cousin says this is exactly the car for someone with your extremely specific general vibe.','That cousin I mentioned? Also knows your neighbour. Small fictional world.'];
 if(d.stage==='pitch'&&d.rapport>=2&&id==='needs')return [`You said ${TYPES[c.type].need} and ${TYPES[c.type].second}. Let’s hold the ${car} to that.`,`I wrote down your priorities. It briefly frightened the other salespeople.`];
 if(d.stage==='pitch'&&selectedCar(s,d)?.price>c.budget&&id==='payment')return [`Yes, the ${car} exceeds ${cash(c.budget)}. But what if we made the word “total” disappear?`,'You noticed the total. Let’s get you looking at a much smaller, much more repetitive number.'];
 if(id==='drive'&&d.drive)return ['We’ve driven it. A second lap won’t change the specification.','The car has already given its testimony. The valet has other plans.'];
 if(d.stage==='objection'&&has('payment')&&id==='numbers')return ['Remember those adorable monthly numbers? Here is their considerably less adorable parent.','Let’s put the total back on the page before the small payments organise a union.'];
 if(d.stage==='objection'&&d.drive?.round===3&&id==='proof')return d.drive.score<8?['The test drive had notes. Let’s check the records before I describe disappointment as character.','After that drive, I owe you evidence instead of another lap.']:['You tried it yourself. Here are the records to go with the extremely informed nodding.','The road made its case. Now the paperwork gets a brief, unglamorous turn.'];
 if(d.stage==='objection'&&has('hype')&&id==='space')return ['Forget the neighbour for a moment. They aren’t signing the repayments.','Let’s remove your ex from the decision-making committee.'];
 if(d.stage==='extras'&&d.bluff?.outcome==='caught'&&id==='none')return ['No extras. No fake manager. A brief ceasefire with reality.','After the fern incident, let’s keep the invoice botanically uncomplicated.'];
 if(d.stage==='extras'&&has('payment')&&id==='air')return ['Premium air becomes almost invisible when divided into enough payments.','Remember our little monthly numbers? One of them could contain bespoke atmosphere.'];
 if(d.stage==='extras'&&d.bluff?.outcome==='caught'&&id==='air')return ['The manager was a plant. The air is a product. I appreciate the distinction is getting thin.','Before you go, would you like a second opinion from our Department of Atmosphere?'];
 if(d.stage==='close'&&d.extra===3&&id==='assume')return ['Standard pen or premium pen? Don’t worry, I’ve already charged for the air around it.','Shall I include the tyre air in the handover ceremony, or let it mingle naturally?'];
 if(d.stage==='close'&&has('payment')&&id==='discount')return ['We made the total blurry. Now I can make it genuinely $1,800 smaller.','An actual reduction, after all that division. Let’s try a new mathematical operation.'];
 if(d.stage==='close'&&d.bluff?.outcome==='caught'&&id==='followup')return ['Take a night. I’ll use it to find a manager who has a pulse.','Sleep on it. I’ll be here, updating the staff directory’s species column.'];
 if(d.stage==='manager'&&d.bluff.round>0&&id==='rehearse')return ['[Return to the fern. Explain that the first imaginary concession wasn’t enough.]','[Escalate the argument. The plant remains professionally silent.]'];
 return null;
}

export function complaintReply(s,c,outcome){const pool=complaintLines(c,outcome);return pool?say(pick(s,c,'complaint-'+outcome,pool)):'';}

export function speechLine(s,c,d,id){
 const context=contextualPool(s,c,d,id);if(context)return say(format(pick(s,c,id,context,d),s,c,d));
 const q=customerStory(c),m=c.dossier;
 if(q&&id==='needs'&&(m.known&2)&&selectedCar(s,d))return say(pick(s,c,'specific-needs',[`You said ${q.stat} ${q.min}/5 minimum. The ${selectedCar(s,d).name} scores ${selectedCar(s,d).stats[q.stat]}/5. My adjectives cannot alter that.`,`You said “${q.label.toLowerCase()}”. Let’s check the ${q.stat} rating before I sell you a lifestyle that cannot do it.`],d));
 if(q&&id==='close'&&m.stance===1)return say(pick(s,c,'verified-close',HISTORY_LINES.closing,d));
 const buyer=BUYER_LINES[c.type][id],common=COMMON_LINES[id],pool=buyer||common;
 if(!pool)return '';
 // Personality occasionally replaces a general line; the underlying action stays labelled.
 const personal=id==='listen'?[
  'We can go slowly. The car is parked and my target can practise patience.',
  'Bring the receipts. I’ll bring claims that are willing to be checked.',
  'Tell me who you’re imagining watching the handover. This is useful market research.',
  'Three questions. No autobiography. I can see your calendar vibrating.',
  'Start with your story. I’ll take notes and pretend Gary isn’t timing me.',
  'You choose the pace. I’ll avoid saying “everybody buys this” within earshot.'
 ][TEMPERAMENTS.indexOf(temperament(c))]:null;
 return say(format(personal&&hash(signature(s,c,d)+'/personal')%3===0?personal:pick(s,c,id,pool,d),s,c,d));
}

export function objectionLine(s,c,d){
 if(d.drive?.round===3&&d.drive.score<8)return '“That test drive didn’t quite sell me. Can we discuss what the car actually does well?”';
 if(d.tactics.includes('payment'))return say(pick(s,c,'payment-objection',[
  'The monthly number sounds nice. What is the full price doing while I’m distracted?',
  'How many of those little payments are we talking about? My calendar has noticed.'
 ]));
 if(d.tactics.includes('guilt'))return '“Can we discuss the car without putting my loved ones on the invoice?”';
 if(d.tactics.includes('hype')&&['skeptic','contrarian'].includes(temperament(c).id))return '“My neighbours are not co-signing this. Can we return to what I actually need?”';
 return say(pick(s,c,'objection',BUYER_LINES[c.type].objection));
}

export function conversationNotes(c,d){
 const notes=[];const q=customerStory(c),m=c.dossier;if(q){if(m.known&1)notes.push(q.label);if(m.known&2)notes.push(`Needs ${q.stat} ${q.min}/5 or better`);if(m.stance===1)notes.push('Specific requirement verified');if(m.stance===2)notes.push('Your promise is on the record');if(m.stance>=3)notes.push('The specific requirement is still unmet');if(m.used.includes('receipt'))notes.push('Full-price budget restored');}
 if(c.visits)notes.push(`Returning lead · visit ${c.visits+1}`);
 if(c.coffeeUntil>0)notes.push('You sent coffee');
 if((d.rapport===3||d.rapport===2&&['car','pitch','objection','drive','manager'].includes(d.stage))&&!d.tactics.some(t=>['push','mirror'].includes(t)))notes.push('You listened to their priorities');
 else if(d.rapport>0)notes.push('Rapport established');
 if(d.tactics.includes('mirror'))notes.push('You invented a cousin');
 if(d.tactics.includes('payment'))notes.push('You used monthly-payment fog');
 if(d.tactics.includes('hype'))notes.push('You sold the status');
 if(d.tactics.includes('guilt'))notes.push('You leaned on family guilt');
 if(d.drive?.round===3)notes.push(`Test drive ${d.drive.score>=0?'+':''}${d.drive.score}`);
 if(d.bluff?.outcome==='caught')notes.push('They caught the fake manager');
 else if(d.bluff?.outcome==='banked')notes.push('They believed the manager act');
 return notes.slice(-3);
}

// These alternatives use existing sale actions, time costs and risk tags, plus a
// bounded commitment adjustment. Eligibility is recomputed before accepting a click.
export function adaptiveOffer(s,c=s.customers.find(c=>c.id===s.dialog?.customer),d=s.dialog){
 if(!c||!d)return null;
 const p=temperament(c),has=id=>d.tactics.includes(id),car=selectedCar(s,d),match=car?carFit(c,car):0;
 const offer=(key,action,title,bonus,why,minutes=3)=>({id:'adapt:'+key,action,title:say(pick(s,c,'adapt-'+key,[title,...(ADAPTIVE_LINES[key]||[])],d)),bonus,minutes,why,tactic:!!TACTICS[action],cost:choiceMinutes(d.stage,action)+minutes});
 if(d.stage==='greet'){
  if(c.memory?.reason==='honest')return offer('referral','listen','Your cousin got a sensible deal. Let’s protect this dangerously useful reputation.',5,'Follow the real referral · extra listening time');
  if(c.visits)return offer('welcome-back','listen','Before I repeat myself, what is still stopping you?',6,'Returning lead · address unfinished business');
  if(c.coffeeUntil>0)return offer('coffee','joke','The coffee was free. This conversation can remain uncommitted too.',p.id==='hurried'?-4:5,'Acknowledge the coffee · hurried customers dislike another detour');
  const lines={careful:['listen','We can make a checklist. You can keep the pen even if you keep the money.',5],skeptic:['listen','Let’s write the claims down. You can cross-examine them without me smiling.',5],showoff:['push','Would you like the handover somewhere your neighbours might accidentally see it?',6],hurried:['listen','Budget. Must-haves. Deal-breaker. Then I’ll stop using syllables.',5],chatty:['joke','Tell me the whole story. I’ll let the coffee machine handle the awkward pauses.',6],contrarian:['listen','I can show you the options and let you disagree in your own time.',5]};
  const [action,line,bonus]=lines[p.id];return offer('greet-'+p.id,action,line,bonus,'Read their temperament · a longer personal approach');
 }
 if(d.stage==='pitch'){
  if(match<55)return offer('own-mismatch','needs',`The ${car.name} is a stretch for your priorities. I can explain the limits without calling them character.`,7,'Own the mismatch · improves trust, not fit or budget',5);
  if(has('mirror'))return offer('cousin-encore','hype','My cousin would buy this exact car. We are now remarkably deep into their fictional life.',p.id==='skeptic'||p.id==='contrarian'?-12:5,'Double down on the cousin · receipt collectors and contrarians see through it',2);
  if(d.rapport>=2)return offer('remember-priorities','needs',`You said ${TYPES[c.type].need} and ${TYPES[c.type].second}. Let’s check those instead of discovering new needs for you.`,match>=70?7:2,'Use what they told you · strongest with a genuinely good fit',4);
  return offer('pitch-'+p.id,p.id==='showoff'?'hype':'needs',p.id==='showoff'?'Imagine the arrival. Now imagine acting surprised that people noticed.':({careful:'Let’s inspect one feature at a time. Anxiety does not need the full brochure at once.',skeptic:'Pick a claim. I’ll show the specification before reaching for another adjective.',hurried:'Three relevant features, no origin story. Gary can narrate the upholstery another day.',chatty:'Tell me how you’d actually use it. I’ll keep the story connected to the specification.',contrarian:'Forget what everyone else drives. Let’s see what you would choose without a chorus.'})[p.id],p.id==='showoff'?5:4,'Tailor the pitch to their temperament',4);
 }
 if(d.stage==='objection'){
  if(d.drive?.round===3&&d.drive.score<8)return offer('own-drive','proof','That drive had weaknesses. Let’s check the evidence before I try to sell you the radio.',7,'Acknowledge the weak drive · the car’s capabilities stay the same',5);
  if(has('payment'))return offer('unfog','numbers','I made the monthly number cute. Let’s look its much larger parent in the eye.',p.id==='skeptic'?8:5,'Acknowledge the payment fog · inspect the real total',4);
  if(has('hype'))return offer('drop-audience','space','Your neighbour isn’t paying. Let’s take them off the decision-making committee.',['skeptic','contrarian','careful'].includes(p.id)?7:2,'Back away from the status pitch',3);
  const action=['skeptic','hurried'].includes(p.id)?'numbers':p.id==='contrarian'?'space':'proof';
  const lines={careful:'Let’s check the thing that worries you before adding another thing that costs money.',skeptic:'Pick a claim from the brochure. Let’s see whether it survives a document.',showoff:'We can check the credentials quietly. Nobody needs to see you being practical.',hurried:'One answer, all the fees. I’ll keep the anecdote on company time.',chatty:'Let’s give these records a story with a useful ending. Gary can supply the dramatic pause.',contrarian:'No imaginary deadline. You’re allowed to decide the balloons are wrong.'};
  return offer('answer-'+p.id,action,lines[p.id],5,'Answer in their preferred style',4);
 }
 if(d.stage==='extras'){
  if(d.bluff?.outcome==='caught')return offer('drop-act','none','After negotiating with a houseplant, I owe you an invoice without another performance.',8,'Recover from the exposed manager · no extras',4);
  if(has('payment'))return offer('bury-air','air','Slip the artisanal air into the little monthly number. Nobody likes a lonely payment.',['skeptic','contrarian'].includes(p.id)?-15:4,'Bury a real $1,200 air charge · sharp-eyed personalities object',2);
  const extra=['safety','space'].includes(TYPES[c.type].need)?0:['green','economy'].includes(TYPES[c.type].need)?2:1;
  return offer('useful-'+EXTRAS[extra].id,EXTRAS[extra].id,`The ${EXTRAS[extra].name} covers something you actually care about. I’ve alerted Legal to the novelty.`,4,`${cash(EXTRAS[extra].price)} extra · +${cash(EXTRAS[extra].commission)} commission · relate it to their priorities`,4);
 }
 if(d.stage==='close'){
  if(d.bluff?.outcome==='caught')return offer('cool-off','followup','Take a night. I’ll use it to recruit a manager who isn’t sold in a garden centre.',0,'Offer a follow-up after the exposed bluff',0);
  if(d.extra===3||has('payment'))return offer('read-back','close','One last read-through: the car, the extras, and the actual total. Then you decide.',['skeptic','careful'].includes(p.id)?6:2,'Read back the quote · price, extras and borrowing limit stay unchanged',5);
  if(d.drive?.round===3)return offer('road-close','close','You’ve driven it. Shall we replace the test-drive keys with your own set?',d.drive.score>=8?6:-5,'Refer to their test drive · a weak drive can hurt the close',3);
  if(p.id==='contrarian')return offer('your-call','close','I’m going to stop talking. The decision gets to be yours.',5,'Respect their independence',3);
  return offer('close-'+p.id,p.id==='showoff'?'assume':'close',p.id==='showoff'?'Would you like a handover photo, or a very casual photo that somehow includes the entire car?':'Shall we check off your priorities once more, then make it official?',5,'A personal close · extra time for a little more confidence',4);
 }
 return null;
}

export function choiceOrder(s,c,d,options){
 // Keep the first safe route in place; the rest vary per visit, never per frame.
 return [options[0],...options.slice(1).sort((a,b)=>hash(signature(s,c,d)+'/order/'+a.id)-hash(signature(s,c,d)+'/order/'+b.id))];
}

export function replyToChoice(s,c,before,id,feedback,offer=null){
 const d=s.dialog,p=temperament(c),oldStage=before.stage,positive=c.commitment>=before.commitment;
 let line='';const q=customerStory(c),m=c.dossier;
 if(oldStage==='greet'){
  if(id==='listen')line=(q?q.use:pick(s,c,'listen-reply',BUYER_LINES[c.type].opening,before))+` Around ${cash(c.budget)} is my limit.`;
  else if(id==='mirror')line=p.id==='skeptic'?'Your cousin again. Is there a family tree I can audit?':pick(s,c,'mirror-reply',['Weirdly convenient cousin. Does the family reunion have a sales target?','You have learned so much about your cousin since I walked in.'],before);
  else if(id==='joke')line=pick(s,c,'joke-reply',['I laughed. Please don’t record that as finance pre-approval.','Okay, that was funny. The laugh is not my deposit.','I see the coffee is working harder than the transparency policy.'],before);
  else line=positive?'Selected for a decision? At last, an award my bank can worry about.':'I was browsing. Apparently that was too much authority for me to have.';
 }else if(oldStage==='car')line=pick(s,c,'car-response',selectedCar(s,d).price>c.budget?CONTINUATION_LINES.carOver:carFit(c,selectedCar(s,d))>=75?CONTINUATION_LINES.carGood:CONTINUATION_LINES.carWeak,d);
 else if(oldStage==='pitch'&&id!=='drive'){
  if(id==='needs')line=carFit(c,selectedCar(s,d))>=70?pick(s,c,'needs-reply',['That matches the brief. Did someone accidentally read it?','You remembered what I said. Disturbingly effective sales technique.'],before):'You remembered the priorities. The car appears to have other plans.';
  else if(id==='payment')line=pick(s,c,'payment-reply',['The small number is comforting. I suspect the large number is still somewhere in the building.','So the answer to “too much money” is “much more time.” Why does that feel better?','I can picture that payment. I am trying quite hard not to picture all of them together.'],before);
  else if(id==='hype')line=positive?pick(s,c,'hype-yes',['I wasn’t thinking about the neighbour. I am now exclusively thinking about the neighbour.','This is an embarrassing reason to want it. Please continue.'],before):'Can we talk about the car’s capabilities instead of my imagined audience?';
  else if(id==='guilt')line=positive?'I had not realised this decision was a referendum on whether I love my family.':'My family would like you to stop using them as an optional extra.';
 }else if(oldStage==='objection'&&id!=='manager'&&id!=='drive'){
  if(id==='numbers'&&before.tactics.includes('payment'))line='Ah. The little monthly numbers have a parent. I wondered when we would meet.';
  else if(id==='scarcity')line=positive?'I refuse to lose a car to a person whose existence I have not checked.':'Conveniently, this other buyer is always elsewhere. Like your evidence.';
  else if(id==='space')line='You stopped pushing. That is the first thing today that hasn’t needed a footnote.';
  else line=id===TYPES[c.type].best?pick(s,c,'answer-yes',['That is the information I was missing. It looks strange without a slogan on it.','An answer to the question I asked. We should put that on the whiteboard.'],before):'That answers a question. Mine is still standing politely beside it.';
 }else if(oldStage==='extras'){
  if(id==='none')line=before.bluff?.outcome==='caught'?'After the fern, a shorter invoice feels like personal growth.':pick(s,c,'none-reply',['Just the car? I was worried that option had been discontinued.','Thank you. My budget was beginning to feel like a suggestion box.'],before);
  else if(id==='air')line=positive?'Premium air. I am paying extra for a substance that is currently touching my face.':'There is air outside. I checked on the way in. It did not ask for a deposit.';
  else line=positive?'That has an actual use. I nearly rejected it out of habit.':'Does it solve my problem, or a problem in your commission structure?';
 }else if(oldStage==='close'){
  if(d.result==='sold')line=pick(s,c,'sold-response',d.tactics.length||m?.stance>=3?CONTINUATION_LINES.soldPressure:CONTINUATION_LINES.sold,before);
  else if(id==='followup'||d.result==='followup')line=c.visits?'I need another think. Please let this count as a conversation, not an eternal handshake.':'I will think about it. Please do not send the balloons to my house.';
  // Preserve a failed close's budget explanation and return status exactly.
 }
 if(offer?.id==='adapt:cousin-encore')line=offer.bonus<0?'Your cousin has acquired my exact personality in under ten minutes. I would like to see their receipts.':'Your cousin sounds suspiciously convenient. But I admit I do like the picture you’re painting.';
 if(q&&oldStage==='greet'&&id==='listen'&&c.visits)line=pick(s,c,'return-listen',[`My ${q.stat} requirement has not changed. ${q.min}/5 minimum. I am hoping the answer has improved.`,`I still need ${q.stat} rated ${q.min}/5 or better. Remembering that would save us both another introduction.`,`The brief survived the night: ${q.stat}, at least ${q.min}/5. Your balloons can stop looking surprised.`,`Same ${q.stat} requirement, same ${cash(c.budget)} budget. I am back for an answer, not a commemorative handshake.`],before);
 if(q&&oldStage==='pitch'&&id==='needs'&&(m.known&2))line=pick(s,c,'needs-continuation',selectedCar(s,d).stats[q.stat]<q.min?CONTINUATION_LINES.unmet:m.stance===1?CONTINUATION_LINES.checked:CONTINUATION_LINES.pending,before);
 if(q&&oldStage==='objection'&&id==='proof'&&(m.known&2))line=pick(s,c,'evidence-continuation',selectedCar(s,d).stats[q.stat]>=q.min?CONTINUATION_LINES.checked:CONTINUATION_LINES.unmet,before);
 if(q&&c.visits&&['mirror','payment','hype','guilt','scarcity'].includes(id)&&m.history.slice(0,-1).includes(id))line=pick(s,c,'repeat-angle',['You tried that angle last time. I remembered it without buying the extended memory package.','Same pitch, another visit. Has anything changed besides the date on the brochure?','We already did that part. I came back for an answer, not an encore.','I remember this technique. The repetition is not making the total any smaller.'],before);
 if(q&&oldStage==='close'&&d.result==='sold'&&m.stance===1)line=CASE_ENDINGS[m.case];
 let result=line?feedback.replace(/^“[^”]*”/,say(line)):feedback;
 if(offer){const response=offer.bonus<0?'They catch the angle.':offer.bonus>0?'The personal approach lands.':'They appreciate the pause.';result+=` ${response}${offer.bonus?` (${offer.bonus>0?'+':''}${offer.bonus} context commitment.)`:''}`;}
 else if(oldStage==='greet'&&id!=='listen')result+=' '+p.line;
 // The existing feedback field is bounded by the shared version-5 contract.
 return result.length<=500?result:result.slice(0,497)+'…';
}
