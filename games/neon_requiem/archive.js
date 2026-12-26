import {EDICTS,resetStopped} from './core.js';

export const BARGAINS={
 reject:{label:'Reject the requested transfer',first:'martial',preview:'Refuse Voss’s requested release. The clinic keeps its regulator. His enforcement order starts with the Martial seal: Attack and Interrupt will be the first announced restriction.'},
 question:{label:'Demand his answer on the record',first:'martial',preview:'Record his explanation alongside the contradictory original orders. This does not authorize a transfer or forgive the renewals. Enforcement starts with the Martial seal: Attack and Interrupt.'},
 feign:{label:'Feign cooperation to inspect the transfer order',first:'arcane',preview:'Ask for the transfer schedule while withholding a valid release signature. The regulator stays at the clinic. When Voss sees the unsigned release, he will order the Arcane seal first: Arc bolt and Cinder.'},
};
export const APPEALS={
 neighbors:{label:'Lead with neighbors protecting one another',line:'A person who forgets a name still has a voice. Keep care open, ask what help people want, and make room for the households named in these orders.',reply:'Mira: We have warm rooms and a written rota. Ask before moving anyone. June is helping people find the people they came with.'},
 evidence:{label:'Lead with the original evidence',line:'Keep these dates and original references together: a limited recording charter, a seventy-two-hour order, later renewals and current living-district requisitions. Preserve copies where everyone can check them.',reply:'Sen: The originals and corrected public captions are available together. Edda’s paper copies survive a failed relay. Unrelated private files stay closed.'},
 repairs:{label:'Lead with the practical repair plan',line:'Protect local care feeds. Trained crews can coordinate Switchyard’s timing, Brinewake’s water and cooling, Glassroot’s measured regulator and Lantern’s stabilized supply. We still have to isolate the reset at the Spire.',reply:'Iona: Seventy-two local units, sixty essential, twelve held in reserve. We will not promise a city’s worth of power from one district meter.'},
};
export const DISTRICT_RESPONSES={
 market:['Orin','The clinic is receiving people without testing what they remember. Ren is setting out food; Orin is keeping the civilian route open. Bring the districts’ practical preparation to Lantern before attempting the Spire.'],
 switchyard:['Tamsin','One tram is reserved for trained crews and equipment. Passenger services still run. I have put the manual route beside the dispatch clock so a failed central signal cannot strand the repair team.'],
 brinewake:['Sela','Dry landing space first, then the local coolant checks. The ferry stays open. Nobody has to volunteer a personal account to get a place out of the rain.'],
 glassroot:['Iona','The meter still reads seventy-two available, sixty essential and twelve margin. Care has priority. Our operators can stop the local feed without waiting for a central order; the district is not an unlimited reserve.'],
 crownward:['Sen','The original references are public. Joss keeps the gallery open; Daro keeps the manual exits and care circuits separate. Evidence gives the districts a reason to act. It does not turn the reset actuator off.'],
};
export function createArchive(api){
 const p=()=>api.profile(),done=id=>p().journey.events.includes(id),cleared=id=>p().journey.encounters.includes(id),answer=id=>p().journey.choices[id];let serial=0;
 const actors={Kai:['RIFTBLADE',0],Lyra:['SPELL ENGINEER',2],Voss:['DIRECTOR OF THE AUTHORITY',40],Sen:['REGISTRAR OF ORIGINAL RECORDS',36],Record:['ORIGINAL FILE · RC-4',null],Terminal:['AUTHENTICATED DISPATCH',null],Relay:['DISTRICT RELAY · WRITTEN TRANSCRIPT',null],Recording:['KAI’S FIXED RECORDING · NOT A LIVING WITNESS',null],Mira:['STREET MEDIC',3],Orin:['DISTRICT WATCH',5],Tamsin:['RAIL MECHANIC',10],Sela:['FERRY CAPTAIN',16],Iona:['REGULATOR ENGINEER',24]};
 const cancel=()=>serial++;
 function say(who,text,choices=[['Continue',api.close]]){const ticket=++serial,epoch=api.epoch();api.say(who,...actors[who],text,choices.map(([label,run])=>[label,()=>{if(ticket===serial&&epoch===api.epoch()&&api.canAct())run();}]));}
 function scene(lines,choices=[['Continue',api.close]]){let index=0;const show=()=>say(...lines[index],index===lines.length-1?choices:[['Continue',()=>{index++;show();}],['Skip to the next choice',()=>{index=lines.length-1;show();}]]);show();}
 const leave=['Leave for now',api.close],commit=(id,choice,next=api.close)=>()=>{if(api.commit({type:'event',id,...(choice===undefined?{}:{choice})}))next();};
 const recover=()=>{api.recover();api.close();api.toast('Party restored · HP and MP fully recovered.');};
 const approach=id=>{api.close();api.approach(id);};
 function care(){say('Lyra','This socket draws on the independent care circuit. The records lock, command seals and central reset do not control it.',[['Restore HP & MP · Free',recover],leave]);}
 function originals(){
  if(done('reset_location'))return say('Record','RC-4 remains available: present district requisitions, signed renewal chain and shutdown authority. At the Spire: protect inhabited containment; keep district-local feeds running; isolate the reset actuator from supply; cancel its queued requisitions at the crown. The written procedure alone cannot operate those controls.',[['Review the inhabitant care protocol',protocol],leave]);
  if(!cleared('records_sentry'))return say('Lyra','The original-file terminal is still held by the nonliving records sentry. Fire weakens its armor. The independent care socket and manual return are available.',[['Approach the records sentry',()=>approach('records_sentry')],leave]);
  scene([
   ['Record','RC-4 · CURRENT ROUTING AUTHORITY. The reset actuator is at the Choir Spire’s control crown. Its signed requisition map names living households in every district. Lantern appears as an adjustable exemption, not a separate source of power.'],
   ['Kai','The original seventy-two-hour permission, the later renewals and the current order have different dates. Voss signed the latest renewals and this requisition. There is no missing signature that turns them into one voluntary contribution.'],
   ['Lyra','The shutdown procedure keeps inhabited containment on its isolated care feed. We restore local district control, separate the reset actuator from supply, then cancel its queued requisitions at the crown. Cutting the whole city’s power would endanger the people we came to help.'],
   ['Record','The enforcement chamber holds command seals governing release of the shutdown authority. The originals corroborate the passenger register, Brinewake’s orders and Glassroot’s test. No patient statement or personal shift recording is needed.'],
   ['Kai','We can prove what is happening and carry the procedure. We still have to reach the controls.'],
  ],[['Record the routing authority and shutdown procedure',commit('reset_location',undefined,()=>{api.close();api.toast('Shutdown authority recorded · Speak with Voss at the reception desk.');})],['Read the inhabitant care protocol first',protocol],leave]);
 }
 function protocol(){scene([
  ['Record','INHABITANT CARE · A recording cannot answer a new question. A responsive imprint can. Continued care does not depend on contributing memories, giving testimony or accepting the city’s preferred policy.'],
  ['Lyra','A handoff needs a separately powered shelter, a working channel and the inhabitant’s present agreement. Verify their response in the shelter before detaching the old link. If communication or verification fails, keep the original care feed and wait.'],
  ['Record','A person may choose continued shelter or a supported farewell. A prior recording cannot overrule their present answer. Witnesses and keepsakes are theirs to request; an inability to communicate is not permission to disconnect them.'],
  ['Lyra','Later, the districts can maintain a limited voluntary archive or retire the shared network after safe handoffs. Continuing residents still need care under either policy. An archive costs ongoing staff and communications capacity; retirement ends shared live access, not people’s independent shelters.'],
  ['Kai','And these papers survive either way. Nobody has to stay alive as evidence, and nobody’s private memories become public because we choose a civic policy.'],
 ],[leave]);}
 function voss(){
  if(done('voss_offer'))return say('Record',({reject:'Kai refused the requested clinic transfer.',question:'The party demanded an answer on the record; Voss acknowledged the separately signed orders and refused to stop.',feign:'Kai inspected the accelerated schedule without signing a valid release. Voss discovered the withheld authorization.'})[answer('voss_bargain')]+' The regulator remained installed in Lantern. '+(cleared('adjudicator')?'Voss’s subsequent early-activation dispatch is retained at the enforcement terminal.':'The enforcement order names '+EDICTS[BARGAINS[answer('voss_bargain')].first].name+' first.'),[['Review the offer as a historical record',()=>offerQuestions(true)],leave]);
  if(!done('reset_location'))return say('Voss','Read cabinet RC-4. I would prefer to discuss the order you actually found, not the rumour of it.',[['Approach the original routing file',()=>approach('routing_file')],leave]);
  scene([
   ['Voss','When the water stopped, people carried buckets to the wards. Then the ward lights went out. I was twenty-eight. I have spent thirty years making sure the next failure is one we can control.'],
   ['Lyra','You are controlling which living households lose their memories. The present requisition is your order.'],
   ['Voss','And your alternative has one tested district, rationed loads and repairs still unfinished. Give me release authority for the regulator at Mira’s clinic. I can exempt Lantern and give you supervised access to your missing shift.'],
   ['Kai',done('kai_authorization')?'I already hold the signed file and its sealed recording. Access to it does not buy the clinic’s equipment, or make another district expendable.':'You are offering my past and my neighbors’ safety in exchange for equipment that keeps a clinic working. What happens to everyone outside the exemption?'],
   ['Voss','The rest of the schedule continues. I am offering you a district I can protect, not a city I can promise never to hurt.'],
   ['Lyra','The heart remains installed in Lantern. A recording may help Kai understand his shift; it cannot promise to restore every memory. Our district repairs are limited, but they are real. Your forced withdrawal is real too.'],
  ],[['Ask about the terms',()=>offerQuestions(false)],...Object.entries(BARGAINS).map(([key,b])=>[b.label,()=>bargainPreview(key)]),leave]);
 }
 function offerQuestions(historical){
  const again=()=>offerQuestions(historical),back=[historical?'Return to the retained offer':'Return to the response',voss];
  say('Record',historical?'RETAINED OFFER · These questions review the terms. They cannot alter the response or repeat Voss’s presence.':'The release requires a valid signature that has not been given. Questions do not authorize it.',[
   ['What would removing the regulator do?',()=>say('Lyra','The clinic would lose its stabilized supply. Voss’s exemption concerns extraction, not replacement power or care. We cannot sign away other people’s equipment on that promise.',[['Review another term',again],back])],
   ['What does the recording actually offer?',()=>say('Kai','A fixed account of eleven hours, six months ago. It cannot answer me or guarantee that the experience returns. Reviewing it is a separate decision, with support; it does not require this bargain.',[['Review another term',again],back])],
   ['What can the districts prove?',()=>say('Lyra','Lantern has local stabilization, Switchyard has timing, Brinewake has cooling and water, and Glassroot has a measured finite regulator. RC-4 supplies the shutdown authority. None of those alone powers the city; together they give trained crews a practical route.',[['Review another term',again],back])],
   back,leave,
  ]);
 }
 function bargainPreview(key){scene([
  ['Kai',BARGAINS[key].preview],
  ['Lyra','This records our response to Voss. It does not move the regulator, review your personal recording, choose an ending or settle his accountability.'],
 ],[['Confirm this response to Voss',commit('voss_offer',key,()=>scene([
  ['Voss',key==='reject'?'Then the enforcement seals will hold the authority here. I will not wait for a citywide experiment.':key==='question'?'Yes. The later renewals are my orders. I believed each one prevented a worse collapse. I will not suspend the reset while you test that belief.':'You have read the accelerated schedule. You have also left the release unsigned. I recognize the difference.'],
  ['Lyra','The clinic regulator stays where it is. We have the original authority and a manual return.'],
  ['Record','Voss leaves by the administrative passage. His order remains: '+EDICTS[BARGAINS[key].first].name+' will be sealed first. Destroy the corresponding support to remove its restriction.'],
 ],[['Approach the enforcement chamber',()=>approach('enforcement')],leave]))],['Return to the offer without choosing',voss],leave]);}
 function instructions(){const first=BARGAINS[answer('voss_bargain')??'reject'].first;say('Lyra','The Adjudicator is a nonliving control machine. Martial seal bans Attack and Interrupt; Arcane seal bans Arc bolt and Cinder. Only one ban is active. NEXT EDICT is announced before its enemy strike; breaking that seal cancels its ban. Guard, Mend and supplies remain available. These are standing seals, not charged overloads—Interrupt deals damage when permitted, but does not cancel the seal. First announced: '+EDICTS[first].name+'.',[[cleared('adjudicator')?'Review the dispatch':'Approach the Adjudicator',()=>cleared('adjudicator')?dispatch():approach('adjudicator')],leave]);}
 function guardian(){if(!done('voss_offer'))return say('Lyra','Voss has not received our explicit response. Return to his reception desk in records first; examining the chamber has chosen nothing.');if(cleared('adjudicator'))return dispatch();say('Lyra','We are disabling a nonliving command guardian. Its seals do not feed inhabited containment. First announced restriction: '+EDICTS[BARGAINS[answer('voss_bargain')].first].name+'. Break either support first, or defeat the guardian. Manual returns and recovery remain open.',[['Face the Adjudicator',()=>{api.close();api.battle('adjudicator');}],['Review the two command seals',instructions],leave]);}
 function dispatch(){
  if(!cleared('adjudicator'))return say('Terminal','The current queue is authenticated but the authority release is still held by the Adjudicator. The inhabited care circuits remain separate.');
  scene([
   ['Terminal',resetStopped(p())?'HISTORICAL DISPATCH · The following is Voss’s early-activation order, retained after the reset was stopped.':'PRIORITY DISPATCH · Requiem start advanced. Living-district requisitions queued at the Choir Spire. Authority: Director Voss.'],
   ['Record','VOSS’S RECORDED MESSAGE · “The release seals have failed. I am beginning the controlled sequence now. Further delay risks another cascade.”'],
   ['Lyra',resetStopped(p())?'The record shows what started then. It cannot restart the stopped actuator.':'He has started the sequence; he has not completed every withdrawal. Local care circuits are still holding. We have to warn the districts and physically separate the actuator at the Spire.'],
   ['Kai',done('broadcast_sent')?'Our appeal and the districts’ replies remain at Crownward’s relay. The original orders stay here.':'Sen has a public relay. Send the original references and the practical plan, then return to Lantern. We need the crews as well as the truth.'],
  ],[['Return toward Crownward',()=>approach('records_return')],leave]);
 }
 function broadcast(){
  if(done('broadcast_sent'))return relayAfter();
  scene([
   ['Sen','The public relay is open. We will send the original references before the appeal, so a listener can check the claims without trusting our names.'],
   ['Relay','Twenty-three passengers diverted six months ago. An original emergency permission expiring after seventy-two hours, followed by separately signed renewals. A present schedule naming living households. RC-4 locates the reset actuator and preserves the independent-feed shutdown procedure.'],
   ['Lyra','The four repaired districts have distinct jobs. Glassroot’s seventy-two-unit test proves a finite local alternative, not unlimited city power. Trained crews must keep care supplied and separate the reset at the Spire.'],
   ['Kai','No patient’s private memories are needed to prove the order. '+(done('mira_resolution')&&answer('mira_consent')==='public'?'Elin separately agreed to this attributed sentence: “I was moved without being told where June could find me.” Nothing else from her care record is attached.':'The broadcast uses administrative sources. Private statements and unrelated staff names are not attached.')],
   ['Sen','Choose how we address the people hearing this. Previewing an appeal does not send it.'],
  ],[...Object.entries(APPEALS).map(([key,a])=>[a.label,()=>scene([['Kai',a.line],['Sen','Send this appeal with the complete original references. Four capsules and three ether cells are ready for the return journey, once. The districts will begin organizing; the practical preparation meeting still happens in Lantern.']],[['Send this appeal and the original references',commit('broadcast_sent',key,relayAfter)],['Review the other appeals',broadcast],leave])]),leave]);
 }
 function relayAfter(){scene([
  ['Relay','BROADCAST RETAINED · '+APPEALS[answer('broadcast_appeal')].line],
  ['Relay',APPEALS[answer('broadcast_appeal')].reply],
  ['Relay','Tamsin: Crew tram reserved; passenger routes remain open. Sela: Dry landing space and local cooling checks underway. Iona: Essential loads protected within the measured limit.'],
  ['Sen',resetStopped(p())?'These are the retained messages from that night. The originals and private-file boundaries still hold.':done('districts_prepared')?'Lantern’s operation is already assembled. Later help supports continuing care without changing the recorded preparation.':'Mira is gathering the district crews in Lantern. Review the practical preparation at the coordination table in the plaza. The broadcast, supplies and public response are saved.'],
 ],[leave]);}
 function district(point){const area=p().area,who=DISTRICT_RESPONSES[area][0],line=resetStopped(p())?'This notice preserves the district’s response to the early reset. The current community record and care services remain available.':DISTRICT_RESPONSES[area][1];say(who,line,[['Read the retained public appeal',()=>say('Relay',APPEALS[answer('broadcast_appeal')].line)],...(point.id==='city_notice'?[]:[['Other conversations & services',()=>{cancel();api.other(point);}]]),leave]);}
 function kaiFile(){
  if(!done('reset_location'))return say('Kai','A sealed personal file beside the public routing records. Establish the shutdown authority first; my history is not the price of knowing how to stop the reset.');
  if(!done('kai_ledger'))return say('Kai','The file refers to crew K-17’s roster at the restored station platform and its flood-vault dispatch ledger. Compare those first. This personal file is separate from the original reset authority.');
  if(done('kai_authorization'))return say('Record','Kai’s signed restricted-transfer authorization, the later rescue note and the sealed nonliving shift recording remain available. '+(done('kai_resolution')?(answer('kai_memory')==='recover'?'Kai reviewed the recording with support.':'Kai chose to leave the personal recording sealed.'):'Reviewing that recording is a separate supported decision at Crownward’s sheltered bench or the Lantern clinic.')+' The accountability copy remains intact.');
  scene([
   ['Kai','My signature. The order says “restricted transfer; passengers may not disembark.” I accepted the assurance that their agreement had been checked. I knew they could not leave.'],
   ['Lyra','The same shift’s later entry confirms the roof rescue. Keep that too. It does not amend the transfer you authorized.'],
   ['Record','ATTACHMENT · Eleven-hour sensory recording, six months ago. Fixed, nonliving material. Personal access sealed. The redacted authorization and receiving receipts remain independently usable evidence.'],
   ['Kai','Keep the public evidence and the sealed personal recording. I want a quiet place and someone beside me before deciding whether to open it.'],
  ],[['Record the authorization and retain the sealed recording',commit('kai_authorization')],leave]);
 }
 function personalMenu(point){say('Lyra',done('kai_resolution')?'Your decision is recorded. We can talk about it without replacing it.':'The authorization is documented. Reviewing the personal recording may be difficult, and it cannot guarantee that every memory returns. Keeping it sealed preserves the evidence too.',[
  [done('kai_resolution')?'Remember the recording decision':'Discuss the recording decision',memory],['Recover now · Free',recover],...(point.id==='clinic_rest'?[['Other clinic conversations',()=>{cancel();api.other(point);}]]:done('broadcast_sent')?[[done('rest_crownward')?'Remember the Crownward rest':'Talk after the broadcast',rest]]:[]),leave,
 ]);}
 function memory(){
  if(done('kai_resolution'))return say('Kai',answer('kai_memory')==='recover'?'I watched the recording with Lyra. It gave me details I can name, not an untouched version of myself. The signatures and the people affected matter whether a sensation returns or not.':'The personal recording stays sealed. I retained the signed authorization and the later rescue account. Declining the sensory replay did not make the first decision disappear. I can answer for what I know.',[leave]);
  say('Kai','Both choices retain the redacted accountability record. Neither changes our abilities, the available civic policies or the evidence about Voss. I can leave now and decide later.',[
   ['Review my full shift recording with support',()=>scene([
    ['Lyra','We will read it one piece at a time. This is a fixed recording, not a person asking you to relive their experience. The original documents stay beside us.'],
    ['Recording','STILL ONE · Rain on the transfer desk. Kai’s sleeve holds down a page marked restricted. His recorded hand signs beneath the condition that passengers may not disembark.'],
    ['Recording','STILL TWO · A passenger asks where her family will be told to meet her. The recorded answer is “the Authority will arrange it.” There is no destination on the copy Kai hands back.'],
    ['Recording','STILL THREE · Later, the same crew lamp catches people on a flooded roof. Kai brings the boat back. The rescue receipt matches the resident’s note.'],
    ['Kai','I can see my hand, hear the answer, and still not feel every minute as mine. I was responsible for that signature. Returning for the people on the roof mattered; it did not undo the transfer.'],
    ['Lyra',resetStopped(p())?'Stopping the reset has not changed what these documents mean. We can keep working with the people affected.':'We can act on what we know without making the rest of your memory a condition for helping anyone.'],
   ],[['Keep the supported review and accountability record',commit('kai_resolution','recover')],leave])],
   ['Leave the personal recording sealed and retain the evidence',()=>scene([
    ['Kai','The signed condition is enough to answer the question I was avoiding. I knew those passengers could not leave, and accepted somebody else’s assurance about their agreement.'],
    ['Lyra','The sealed recording may contain more sensations. It is not a test you have to pass to take responsibility for the documented action.'],
    ['Kai','I want it preserved. I do not want to open it today. Keep the later rescue in the account too, without offering it as payment for what came first.'],
    ['Lyra','The redacted authorization, receiving receipts and rescue note remain available to the inquiry. Nobody else’s evidence is destroyed to protect your privacy.'],
    ['Kai',resetStopped(p())?'Then this is a present decision, not a revision of what we already did. Leave the personal record sealed. I will answer for the actions we can establish.':'Leave the personal record sealed. We have people to help now, and I will answer for the actions we can establish.'],
   ],[['Keep the recording sealed and retain accountability',commit('kai_resolution','seal')],leave])],leave,
  ]);
 }
 function rest(){const historical=done('rest_crownward')||resetStopped(p());scene([
  ['Relay',(historical?'REMEMBERED NIGHT · ':'')+'A tram departure bell, a ferry landing report, a nurse reading the next name. Every message has a written copy beside the receiver.'],
  ['Kai','We told them the truth. The machine kept moving.'],
  ['Lyra','A source can tell somebody why a switch must change. It cannot reach the switch for them. They are gathering the people who can.'],
  ['Kai',done('kai_resolution')?(answer('kai_memory')==='recover'?'The recording helped me name what I did. It did not do the work that comes after.':'I left the personal recording sealed. The documented responsibility still came with me.'): 'I keep wanting one clear answer to finish the work. There are people at the other end of every answer.'],
  ['Lyra',historical?'We returned to Lantern with the original procedure. That next step mattered as much as the broadcast.':'Lantern next. Mira has the crews; we have the shutdown procedure. We can carry something useful to that table.'],
 ],done('rest_crownward')?[leave]:[['Keep this moment',commit('rest_crownward')],leave]);}
 function interact(point){cancel();const {area}=p(),id=point.id;
  if(area==='archive_records'){
   if(['routing_file','renewal_chain'].includes(id))originals();else if(id==='care_protocol')protocol();else if(id==='voss')voss();else if(id==='kai_file')kaiFile();else if(id==='records_recovery')care();else if(id==='records_sentry')say('Lyra','A nonliving records sentry holds the original-file terminal. Fire weakens its armor; its lock is separate from care power.',[['Face the records sentry',()=>{api.close();api.battle('records_sentry');}],leave]);else return false;return true;
  }
  if(area==='archive_enforcement'){
   if(['seal_instructions','martial_seal','arcane_seal'].includes(id))instructions();else if(id==='adjudicator')guardian();else if(id==='reset_terminal')dispatch();else if(id==='enforcement_recovery')care();else return false;return true;
  }
  if(area==='clinic'&&id==='mira'&&done('broadcast_sent')){say('Mira',resetStopped(p())?'The public notice preserves our response to the reset. Care and the family’s present decisions still come first.':done('districts_prepared')?'The operation record is kept at the coordination table. Later help supports current care without changing that record. The clinic and family conversations remain open.':'The clinic is receiving people without testing what they remember. We have a written shelter rota and the districts’ replies. Review the practical preparation at Lantern’s coordination table.',[['Other conversations & services',()=>{cancel();api.other(point);}],['Recover now · Free',recover],leave]);return true;}
  if(area==='crownward'&&['sen','civic_notice'].includes(id)&&cleared('adjudicator')){broadcast();return true;}
  if((area==='crownward'&&id==='plaza_bench'||area==='clinic'&&id==='clinic_rest')&&done('kai_authorization')){personalMenu(point);return true;}
  if(area==='crownward'&&id==='plaza_bench'&&done('broadcast_sent')){say('Lyra','A sheltered seat beside the public receiver. Care and conversation are separate.',[[done('rest_crownward')?'Remember the Crownward rest':'Talk after the broadcast',rest],['Recover now · Free',recover],leave]);return true;}
  if(done('broadcast_sent')&&Object.hasOwn(DISTRICT_RESPONSES,area)&&(id==='city_notice'||id===({market:'sentinel',switchyard:'tamsin',brinewake:'sela',glassroot:'iona',crownward:'sen'})[area])){district(point);return true;}
  return false;
 }
 interact.cancel=cancel;return interact;
}
