// Pure game adapter. Bundled into the isolated Functions package by build-lot-legend-ai.
import {choose, greet, updateRecords, advanceEvening} from './core.js';
import {validState, normalize} from './progress.js';
import {conversationBranches, customerStory, buyerTemperament} from './conversation-depth.js';
import {rpgAbilities} from './rpg-abilities.js';
import {adaptiveOffer, speechLine} from './dialogue.js';
import {CARS, TYPES, NAMES, EXTRAS} from './content.js';
import {selectedCar, specialCar, quoteTotal, partyFor, PARTNERS, TOOLS} from './expansion.js';
import {levelInfo} from './rpg.js';
import {salesperson} from './characters.js';
import {driveChoices} from './sales-tools.js';
import {beginLotExchange, answerLotExchange} from './lot-life.js';
import {eveningScript} from './after-hours.js';
import {choiceMinutes} from './shift.js';
import {newPractice,preparePractice} from './tutorial.js';
import {emptyState} from './progress.js';
export {validState, normalize};
export function practiceScene(scene,previous=null,action=null){
  if(!/^[0-5]$/.test(scene.target))throw new Error('INVALID_PRACTICE');
  const state=previous?normalize(previous):emptyState();
  if(!previous){state.career=newPractice(Number(scene.target)).game;const c=state.career.customers[0];Object.assign(state.career.player,{x:c.x,y:c.y,tx:c.x,ty:c.y,target:0});}
  preparePractice(state.career);
  // The browser-only rehearsal used out-of-contract timer sentinels. Backend
  // practice pauses between turns and needs only bounded per-action timers.
  state.career.daily.spawn=30;
  for(const rival of state.career.rivals)rival.timer=50;
  for(const customer of state.career.customers)customer.wait=Math.min(21,customer.wait);
  const frame=sceneFor(state,{kind:'customer',target:String(state.career.customers[0].id)},action);
  frame.practice=true;frame.npcKey='practice-'+scene.target;frame.speakers.push({id:'coach',name:'Deb',voice:'Practical, patient, dryly funny. Briefly coach this decision without revealing hidden needs.'});frame.context.scene='tutorial';frame.context.training='A practice negotiation. Include a brief Deb coaching line as well as the buyer response. All rewards belong to practice only.';
  return frame;
}
const copy = x => structuredClone(x);
const plain = x => String(x || '').replace(/[“”]/g, '').slice(0, 240);
const staffKey=(speaker,fallback)=>{const role=['deb','gary','chad','finance','mechanic'].find(role=>speaker.toLowerCase().includes(role));return role?'staff-'+role:fallback;};
const basics = {greet:['listen','joke','push','mirror'],pitch:['needs','drive','hype','payment','guilt'],objection:['numbers','proof','drive','space','manager','scarcity'],extras:[...EXTRAS.map(e=>e.id),'none'],close:['close','discount','followup','assume'],manager:['rehearse','phone','bank'],return:['repair','spin','pass']};
const effects={listen:'Listen and build trust',joke:'Break the ice',push:'Apply sales pressure',mirror:'Pretend familiarity',needs:'Match the car to their priorities',drive:'Start a three-stop test drive',hype:'Pitch status',payment:'Frame the price as monthly payments; increases borrowing risk',guilt:'Apply family pressure',numbers:'Explain the full cost',proof:'Offer evidence',space:'Give the buyer space',manager:'Attempt manager theatre',scarcity:'Claim another buyer is interested',none:'No paid extras',close:'Attempt the sale; commission is paid only on success',discount:'Discount the price by $1,800; reduces commission',followup:'Book a possible return visit; no sale now',assume:'Attempt a pressure close',rehearse:'Risk another round of manager theatre',phone:'Risk a phone performance',bank:'Bank the manager bonus',repair:'Pay $180 goodwill from your wallet',spin:'Deflect the complaint',pass:'Pass the complaint to Gary','crew:gary':'Use a Gary favour and split commission','crew:handoff':'Hand this buyer to Deb; no personal sale','committee:concede':'Accept the companion’s actual counteroffer','switch-car':'Change vehicles once','special:demo':'Demonstrate the one-off car'};

// Commitment, XP, elapsed time and bluff rounds alone are not narrative progress.
function progress(s,c){const d=s.dialog,p=partyFor(s,c);return {stage:d.stage,drive:d.drive?.round??-1,car:d.car,known:c.dossier.known,stance:c.dossier.stance,committee:[!!p?.revealed,!!p?.tried,!!p?.resolved]};}
const changed=(before,after)=>JSON.stringify(before)!==JSON.stringify(after);

function rawActions(s,c) {
  const d=s.dialog;
  if (!d || d.stage==='result') return [];
  const base = d.stage==='car' ? [...CARS.filter((_,i)=>s.daily.stock[i]>0).map(c=>c.id),'special'] : d.stage==='drive' ? driveChoices(d.drive.round).map(o=>o.id) : basics[d.stage] || [];
  const advanced=[...conversationBranches(s,c),...rpgAbilities(s,c).filter(a=>!a.unavailable)];
  const adaptive=adaptiveOffer(s,c,d); if(adaptive)advanced.push(adaptive);
  const extra=['committee:ask','committee:prove','committee:concede','crew:gary','crew:deb','crew:handoff','early-close','switch-car','special:demo',...TOOLS.map(t=>'tool:'+t.id)];
  return [...new Set([...base,...advanced.map(a=>a.id),...extra])].map(id=>({id, authored:advanced.find(a=>a.id===id), base:base.includes(id)}));
}

export function sceneFor(state, scene, action=null) {
  if(!validState(state)||!state.career)throw new Error('INVALID_STATE');
  const next=normalize(state),s=next.career,events=[];
  let candidates=[],speaker='Deb',fallback='',npcKey='',facts={},terminal=false,transition={meaningful:false,stage:scene.kind,encounter:null};
  const emit=e=>events.push(e);
  if(scene.kind==='customer') {
    const customer=s.customers.find(c=>String(c.id)===scene.target);
    if(!customer)throw new Error('SCENE_CHANGED');
    if(!s.dialog&&!greet(s,customer.id,emit))throw new Error('SCENE_CHANGED');
    if(s.dialog.customer!==customer.id)throw new Error('SCENE_CHANGED');
    const before=progress(s,customer);
    if(action&&!choose(s,action,emit))throw new Error('CHOICE_UNAVAILABLE');
    const d=s.dialog,c=s.customers.find(c=>c.id===d.customer),car=selectedCar(s,d),story=customerStory(c),party=partyFor(s,c);
    speaker=NAMES[c.name];npcKey='customer-'+(c.dossier.origin||c.id);fallback=d.feedback;terminal=d.stage==='result';
    transition={meaningful:!!action&&changed(before,progress(s,c)),stage:d.stage,encounter:`${s.month}/${s.day}/${c.id}/${c.visits}`};
    facts={stage:d.stage,customer:{name:speaker,type:TYPES[c.type].label,temperament:buyerTemperament(c),visits:c.visits,budget:c.budget,commitment:c.commitment,known:c.dossier.known,requirement:story,claimStatus:c.dossier.stance,priorSale:c.memory,referredBy:c.dossier.referredBy},car:car?{name:car.name,stats:car.stats}:null,quote:quoteTotal(s,d),result:d.result,feedback:plain(d.feedback),committee:party?.revealed?{...PARTNERS[party.role],resolved:party.resolved}:null};
    for(const candidate of rawActions(s,c)) {
      const trial=copy(s);
      if(!choose(trial,candidate.id))continue;
      if(!validState({...next,career:trial}))continue;
      const a=candidate.authored,model=candidate.id==='special'?specialCar(s):CARS.find(car=>car.id===candidate.id);
      const after=progress(trial,trial.customers.find(buyer=>buyer.id===c.id));
      candidates.push({id:candidate.id,text:plain(a?.title||speechLine(s,c,d,candidate.id)||model?.name||candidate.id.replaceAll(':',' ')),hint:plain(a?.why||a?.description||model&&`$${model.price.toLocaleString('en-AU')} · ${Object.entries(model.stats).map(([stat,rating])=>`${stat} ${rating}/5`).join(' · ')}`||`${choiceMinutes(d.stage,candidate.id)} shift minutes`),progresses:changed(progress(s,c),after),advances:after.stage!==d.stage||after.drive>(d.drive?.round??-1),skill:candidate.id.startsWith('rpg:')});
      const issued=candidates.at(-1),tool=TOOLS.find(t=>'tool:'+t.id===candidate.id),extra=EXTRAS.find(e=>e.id===candidate.id),minutes=a?.cost??tool?.minutes??choiceMinutes(d.stage,candidate.id);
      if(!model)issued.hint=plain(`${minutes} shift minutes · ${a?.why||a?.description||tool?.line||(extra?`${extra.name}: $${extra.price.toLocaleString('en-AU')} added to the quote`:effects[candidate.id]||'Use this available approach')}`);
      issued.intent=plain(model?`Consider the ${model.name}`:a?.name||a?.label||effects[candidate.id]||tool?.name||extra?.name||issued.text);
    }
  } else if(scene.kind==='staff') {
    const exchange=beginLotExchange(s,scene.target);if(!exchange)throw new Error('SCENE_CHANGED');
    const reply=action?answerLotExchange(s,exchange,action):null;if(action&&!reply)throw new Error('CHOICE_UNAVAILABLE');
    speaker=reply?.speaker||exchange.speaker;fallback=reply?.text||exchange.opening;npcKey=staffKey(speaker,'scenery-'+scene.target);
    facts={location:exchange.thing.title,lastAction:action,feedback:plain(fallback)};
    candidates=exchange.actions.map(a=>({id:a.id,text:plain(a.you),intent:plain(a.label||a.you),hint:a.label||'Conversation only',progresses:false,advances:false}));
  } else if(scene.kind==='evening') {
    if(s.status!=='report'||!s.lastReport?.evening?.venue)throw new Error('SCENE_CHANGED');
    if(action){if(action!=='continue')throw new Error('CHOICE_UNAVAILABLE');advanceEvening(s);}
    const story=eveningScript(s),beat=story.beats[Math.min(s.lastReport.evening.beat,story.beats.length-1)];
    speaker=beat?.speaker||'After hours';fallback=beat?.text||beat?.line||story.title;npcKey=staffKey(speaker,'evening-'+speaker.toLowerCase().replace(/[^a-z]/g,''));terminal=s.lastReport.evening.seen;
    facts={title:story.title,beat,venue:s.lastReport.evening.venue};candidates=terminal?[]:[{id:'continue',text:'Tell me more.',hint:'Continue the evening',progresses:true}];
    transition={meaningful:!!action,stage:'evening-'+s.lastReport.evening.beat,encounter:`${s.month}/${s.day}/${scene.target}`};
    for(const candidate of candidates)Object.assign(candidate,{advances:true,intent:'Continue the evening'});
  } else throw new Error('SCENE_CHANGED');
  updateRecords(next);
  const p=salesperson(s),level=levelInfo(s);
  const context={scene:scene.kind,speaker,player:{name:p.name,voice:p.quote,traits:p.tip,level:level.level,xp:s.rpg.xp,skills:s.rpg.ranks,spent:s.rpg.spent,upgrades:s.skills,reputation:s.reputation,carsSold:s.totalSales,monthSales:s.monthSales,awards:s.awards,recentDeals:s.daily.deals.slice(-4),modelsSold:s.expansion.story.models},facts};
  const speakers=[{id:'main',name:speaker}];
  if(facts.committee?.name)speakers.push({id:'companion',name:facts.committee.name,voice:'Speak only about the revealed committee concern. You did not witness previous private visits.'});
  return {state:next,events,npcKey,speaker,speakers,context,candidates,terminal,fallback:plain(fallback),transition};
}
