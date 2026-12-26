import {VOSS_DISPOSITIONS} from './spire.js';

export const MEMORY_POLICIES={
 archive:{name:'Limited voluntary archive',preview:'Preview the limited voluntary archive',confirm:'Confirm the limited voluntary archive',summary:'A small governed communications/archive service remains for inhabitants who choose it. Each person sets access and privacy limits and has a supported exit procedure. New nonliving recordings are voluntary and bounded; no new full imprints are created.',cost:'Staffing, equipment checks and communication consume scarce maintenance capacity. Discretionary services stay rationed; consent is never a compulsory power contribution.'},
 retire:{name:'Network retirement',preview:'Preview network retirement',confirm:'Confirm network retirement with care protected',summary:'Shared Choir routing and extraction are retired after verified individual handoffs. People who want to continue use separately powered shelters; a farewell requires that person’s own final confirmation. Failed handoffs retain isolated care.',cost:'Shared live archive access and central memory services end. Some communications and maintenance capacity returns gradually, while independent care still needs resources. Public evidence survives on paper and nonliving copies.'},
};
const done=(p,id)=>p.journey.events.includes(id);
export function tomasAfterward(p){
 if(!done(p,'tamsin_resolution'))return 'Tomas chose a temporary independent shelter while waiting for Tamsin. His token and present wishes can still be brought to her under either policy.';
 return p.journey.choices.tomas_policy==='farewell'?'Tomas’s settled farewell remains his farewell. His chosen words and token survive; an archive cannot bring him back.':'Tomas keeps the voluntary independent shelter he accepted, with limited power and his own right to pause or leave. Network retirement does not destroy that shelter.';
}
export function kaiAfterward(p){
 if(!done(p,'kai_resolution'))return 'My personal recording is still sealed. The signed orders already tell me what I must answer for. I can choose when to review that fixed document with support.';
 return p.journey.choices.kai_memory==='recover'?'I reviewed the fixed shift recording with support. It did not return every memory or cancel what I authorized. I can keep answering for the work I do now.':'I left the personal recording sealed. The authorization and rescue evidence remain available. Taking responsibility did not require giving everyone my private past.';
}
export function civicReply(p,area){
 const archive=p.journey.choices.memory_policy==='archive';
 const replies={
  market:'LANTERN · The clinic, kitchen and civilian passage are open. The installed regulator stays here. '+(archive?'A bounded communications rota shares the maintenance budget with care.':'Local appointments connect continuing inhabitants with independent shelters; the old shared service is being retired.'),
  switchyard:'SWITCHYARD · Passenger trams are running; the memorial names remain beside the ordinary timetable. '+tomasAfterward(p),
  brinewake:'BRINEWAKE · Public ferries and rationed bathhouse shifts continue. Residents are home or safely housed; late equipment recovery supports today’s repairs. Edda’s paper evidence survives either policy.',
  glassroot:'GLASSROOT · The local meter still reads 72 available, 60 essential and 12 held in reserve. This is one district, not the city’s total. '+(archive?'The voluntary service must fit a separately checked allocation.':'Retiring shared machinery does not erase the continuing cost of individual care.'),
  crownward:'CROWNWARD · Original orders and corrected sources remain available to a civilian inquiry. '+VOSS_DISPOSITIONS[p.journey.choices.voss_fate].summary,
 };
 return replies[area];
}

export function createEnding(api){
 const p=()=>api.profile(),has=id=>done(p(),id),answer=id=>p().journey.choices[id];let serial=0;
 const actors={Kai:['RIFTBLADE',0],Lyra:['SPELL ENGINEER',2],Mira:['STREET MEDIC',3],Ren:['COOK AND SUPPLIER',4],Orin:['CIVILIAN PASSAGE DESK',5],Elin:['LANTERN RESIDENT',8],June:['ELIN’S DAUGHTER',9],Tamsin:['RAIL MECHANIC',10],Pell:['RETIRED CONDUCTOR',11],Sela:['FERRY CAPTAIN',16],Edda:['COMMUNITY ARCHIVIST',17],Iona:['DISTRICT REGULATOR ENGINEER',24],Nemi:['HOSPICE GARDENER',25],Sen:['CIVILIAN RECORDS',36],Daro:['MAINTENANCE INSPECTION',37],Joss:['GALLERY ATTENDANT',38],Veya:['CROWNWARD RESIDENT',39],Record:['CIVIC POLICY · WRITTEN RECORD',null],Relay:['RECONSTRUCTION · DISTRICT REPLIES',null]};
 const cancel=()=>serial++;
 function say(who,text,choices=[['Continue',api.close]]){const ticket=++serial,epoch=api.epoch();api.say(who,...actors[who],text,choices.map(([label,run])=>[label,()=>{if(ticket===serial&&epoch===api.epoch()&&api.canAct())run();}]));}
 function scene(lines,choices){let index=0;const show=()=>say(...lines[index],index===lines.length-1?choices:[['Continue',()=>{index++;show();}],['Skip to the next choice',()=>{index=lines.length-1;show();}]]);show();}
 const leave=['Leave for now',api.close],back=['Return to the policy console',policy];
 const approach=id=>{api.close();api.approach(id);};
 const other=point=>{api.close();api.other(point);};
 function care(){scene([
  ['Lyra','The actuator is disabled and the forced requisitions are cancelled. People can take time to decide. A present imprint is a person; a fixed recording is a document and cannot consent on someone else’s behalf.'],
  ['Record','CONTINUITY HANDOFF · Prepare independent supply, establish a responsive channel, explain destinations and alternatives, record the inhabitant’s answer, then verify continued responsiveness before detaching the old link. If verification fails, retain the original isolated care feed and defer the transfer.'],
  ['Kai','That is supported continuity, not an unverified copy-and-delete or a promise of a new body. Nobody owes the city their continued life as evidence or fuel.'],
  ['Record','Individual options include a supported pause, an independent shelter or a requested farewell with witnesses and authorized keepsakes. Farewell remains reversible until that person’s final confirmation. Unanswered channels remain supplied while carers seek accessible communication. Silence is not permission.'],
  ['Lyra',tomasAfterward(p())+' Neither civic policy publishes private testimony. Original orders, Edda’s paper register and authorized nonliving records remain.'],
 ],[back,leave]);}
 function policy(){
  if(has('ending_settled'))return review();
  if(!p().journey.encounters.includes('requiem_engine')||!has('voss_resolution'))return say('Record','The future policy can be settled after the Engine is disabled and Voss’s separate civilian disposition is recorded. Independent care and manual returns remain open.',[leave]);
  say('Lyra','The reset is stopped. No ending has been chosen. The districts now need a policy for the surviving network, with each inhabitant’s care and consent protected. We can read both proposals without committing either.',[
   ['Read the shared care protections',care],
   ...Object.entries(MEMORY_POLICIES).map(([id,policy])=>[policy.preview,()=>preview(id)]),
   ['Review Voss’s recorded disposition',()=>say('Record',VOSS_DISPOSITIONS[answer('voss_fate')].summary,[back,leave])],leave,
  ]);
 }
 function preview(id){
  const policy=MEMORY_POLICIES[id];
  scene([
   ['Record','PROPOSAL · '+policy.name.toUpperCase()+'. '+policy.summary],
   ['Lyra',policy.cost+' Glassroot’s measured 72 available / 60 essential / 12 reserve is local, not an unlimited citywide supply. Both proposals protect care before discretionary loads.'],
   ['Kai',tomasAfterward(p())+' My own fixed recording and the accountability documents survive either choice. The city does not acquire anyone’s private testimony by choosing a service.'],
   ['Record','CONFIRM '+policy.name.toUpperCase()+'? '+policy.cost+' Both policies end compulsory extraction. Transfers require consent and verified continuity; failed or unanswered channels keep independent care. Farewells remain individual choices. Public evidence survives and private testimony stays private. '+tomasAfterward(p())+' No change is saved until you confirm.'],
  ],[[policy.confirm,()=>{if(api.commit({type:'event',id:'ending_settled',choice:id})){api.toast('Civic policy recorded · Return to Lantern for the morning after.');review();}}],['Read the shared care protections',care],['Compare the other proposal',()=>preview(id==='archive'?'retire':'archive')],back,leave]);
 }
 function review(){
  const policy=MEMORY_POLICIES[answer('memory_policy')];
  scene([
   ['Record','RECORDED POLICY · '+policy.name.toUpperCase()+'. '+policy.summary],
   ['Lyra',policy.cost+' The forced reset remains stopped. Original evidence and each person’s privacy are protected. '+tomasAfterward(p())],
   ['Record',VOSS_DISPOSITIONS[answer('voss_fate')].summary+' This retained review cannot replace either decision or award recovery again. Return through the echo galleries and service descent to Lantern, or continue exploring.'],
  ],[...(p().area==='spire_crown'?[['Approach the return to the echo galleries',()=>approach('echoes_return')]]:[]),...(p().area==='market'?[['Return to the reconstruction table',table]]:[]),leave]);
 }
 function table(){
  say('Relay',has('epilogue_seen')?'The first morning is recorded. Today’s care rota and personal work can still change. The operation record keeps the team that actually took part.':'The emergency meeting has become a reconstruction table. Morning reaches the plaza; Mira has handed over a shift, Ren has breakfast ready, and the other districts have sent ordinary service reports.',[
   [has('epilogue_seen')?'Remember this morning':'Share the first morning',morning],['Read current district replies',replies],['Review the recorded civic policy',review],
   ['Review the earlier operation and shelter rota',()=>other({id:'city_notice'})],['Visit the clinic',()=>approach('clinic')],leave,
  ]);
 }
 function replies(){scene(['market','switchyard','brinewake','glassroot','crownward'].map(area=>['Relay',civicReply(p(),area)]),[['Return to the reconstruction table',table],leave]);}
 function morning(){
  const remembered=has('epilogue_seen'),policy=MEMORY_POLICIES[answer('memory_policy')];
  if(remembered)return scene([
   ['Mira','Remembering the first morning: I put my break on the rota, and someone crossed out the question mark. The clinic stayed open while I sat with you.'],
   ['Ren','Breakfast for a reconstruction shift. For once, the next delivery was an ordinary meal.'],
   ['Relay','Five districts reported passenger service, ferries, protected care and an inquiry with original evidence. The first morning did not settle every personal conversation.'],
   ['Lyra',policy.name+'. '+policy.cost+' We chose another ordinary shift. Today’s personal conversations can tell us what changed afterward.'],
   ['Kai','That morning was a beginning. Remembering it cannot rewrite who helped in the Spire or settle unfinished work.'],
  ],[['Return to today’s reconstruction table',table],leave]);
  scene([
   ['Mira',(remembered?'Remembering that first morning: ':'')+'I put my break on the rota. Someone crossed out the question mark beside it. The clinic stays open while I sit here.'],
   ['Ren','Breakfast for the reconstruction shift. '+(has('ren_resolution')?(answer('ren_approach')==='expose'?'The ledger names my part in the old deliveries. The soup does not erase it.':'The confidential handover keeps relief moving. My full records still go to the inquiry.'):'My old delivery business still needs an honest account. Nobody has to finish that conversation before they can eat.')],
   ['Relay','SWITCHYARD: the first passenger tram is running. BRINEWAKE: ferries are open; bathhouse shifts are still rationed. GLASSROOT: sixty essential units protected, twelve held in reserve. CROWNWARD: the original orders are ready for a civilian inquiry.'],
   ['Lyra',policy.name+'. '+policy.cost+' '+(has('lyra_repaired')?'The operators helped change my diagnostics. Their right to stop a feed is part of the design now.':'There are still warning lamps, shutoffs and hospice controls I signed off without listening. I can go back and do those repairs with the people using them.')],
   ['Kai',kaiAfterward(p())],
   ['Mira',tomasAfterward(p())+' Elin can ask for a song or ask for quiet. Neither answer is a test she has to pass.'],
   ['Relay',VOSS_DISPOSITIONS[answer('voss_fate')].summary+' The recorded Spire team stays historical; help offered now supports current care.'],
   ['Lyra','A whole city, and today’s work is a warning lamp, a meal, a name written where someone can find it. Shall we start with the next shift?'],
   ['Kai',remembered?'That morning was a beginning. We can keep visiting people, finish suitable work and let them tell us what has changed since.':'Yes. After breakfast. The reset is stopped; the city still needs people. Keep this morning, then choose whom to visit. Travel, care and unfinished personal quests remain open.'],
  ],remembered?[['Return to today’s reconstruction table',table],leave]:[['Keep this morning',()=>{if(api.commit({type:'event',id:'epilogue_seen'})){api.close();api.finish();}}],['Leave the morning unfinished',api.close]]);
 }
 const npcs={market:{ren:'Ren',sentinel:'Orin'},clinic:{mira:'Mira',elin:'Elin',june:'June',heart:'Record'},switchyard:{tamsin:'Tamsin',pell:'Pell'},brinewake:{sela:'Sela',edda:'Edda'},glassroot:{iona:'Iona',nemi:'Nemi'},crownward:{sen:'Sen',joss:'Joss',daro:'Daro',veya:'Veya'}};
 function current(who){
  const c=p().journey.choices;
  return {
   Mira:has('mira_resolution')?'The volunteer rota has enough names for me to step away. '+(c.mira_consent==='public'?'Only Elin’s agreed statement joins the present community record. The rest stays private.':'Elin’s testimony stays private. Her care is not conditional on sharing it.'):'The clinic is open. Elin and June still decide what help they want; the keepsakes and the family’s records can wait until they are ready.',
   Elin:p().campaign.events.includes('mira_local')?(p().campaign.choices.mira_approach==='listen'?'You sat with us while the song played. Today I might like the quiet. Will you sit for that too?':'June left the labels where I asked. I can read one, or leave it for later. A familiar thing does not have to become an examination.'):'June says there are keepsakes we could bring here. I would like to choose when we look at them.',
   June:'Mum asked for her chair by the light. We moved it together. A song she likes is a song she likes; I do not need to call it a cure.',
   Record:'LANTERN LOCAL CARE · The regulator remains installed. Compulsory withdrawal is stopped. Fixed recordings remain documents; inhabited care is supplied independently under the recorded civic policy.',
   Ren:has('ren_resolution')?(c.ren_approach==='expose'?'The public delivery ledger stays on the inquiry desk. Some old suppliers will not speak to me. The kitchen opens anyway.':'The relief route is documented under the confidential handover. Workers choose their own testimony; my records remain with the inquiry. The kitchen opens anyway.'):'The kitchen feeds the reconstruction crews. I still owe you a proper account of those freight labels; we can follow the surviving manifest when you are ready.',
   Orin:has('orin_resolution')?(c.orin_approach==='testimony'?'My public testimony is with the civilian inquiry. Residents review this passage log, including the restrictions we still need to remove.':'The discreet escort is documented under civilian oversight. We are removing the remaining reconstruction restrictions; quiet work is not a reason to hide the orders.'):'This passage stays open. My old watch orders still need an account; the surviving colleague is at Brinewake’s refuge desk.',
   Tamsin:tomasAfterward(p())+' The passenger service has a new rota. Repairing a railway does not make every empty seat stop mattering.',
   Pell:'The ordinary timetable and the memorial names share a board now. One tells people where they can go. The other tells us who was here.',
   Sela:'The public ferry is running and the baths have rationed shifts. The residents got out through the restored route; any equipment still below can be recovered for today’s work.',
   Edda:has('edda_resolution')?(c.edda_record==='full'?'The full chronology stays beside its sources. I am teaching two new record keepers to check every name, including the names that made officials uncomfortable.':'The contextual introduction explains how the emergency office gained its authority; the detention orders and victims remain in the account. Two new record keepers are learning to follow the sources.'):'The paper register survives either policy. The marshal’s tally, the detained resident’s account and the boat sheet are still here to compare. Today’s inquiry needs a careful account.',
   Iona:'Seventy-two available. Sixty essential. Twelve in reserve. Those are still our local readings, not the city’s total. Hope does not make a meter unnecessary.',
   Nemi:has('garden_restored')?(c.garden_use==='food'?'The food beds are growing within the limited irrigation rota. Accessible rehabilitation paths are our next proposal, when water and power allow. We have not built them just by wishing.':'The rehabilitation paths have resting places and sensory planting. Food beds are our next proposal, when water and power allow. The first garden’s charm is still the one we made.'):'The hospice can rest people now, and the viable seed trays are still in the greenhouse. We can choose a first garden use together without pretending there is unlimited water.',
   Sen:VOSS_DISPOSITIONS[c.voss_fate].summary+' The inquiry retains the original orders, corrected public captions and each witness’s own publication limits.',
   Joss:'The corrected captions still point to their original sources. Staff can give testimony if they choose; the attendance roster does not become public property because the emergency ended.',
   Daro:'The repair queue is public now. A warning lamp must say what is safe to touch, and the people using the equipment must be able to stop it.',
   Veya:'Our lights dim for the rationed shift too. I used to think that meant something had gone wrong downstairs. Now the schedule tells me whose care comes first.',
  }[who];
 }
 function interact(point){
  cancel();if(p().area==='spire_crown'&&point.id==='network_policy'){policy();return true;}
  if(!has('ending_settled'))return false;
  if(point.id==='city_notice'&&civicReply(p(),p().area)){
   if(p().area==='market')table();else say('Relay',civicReply(p(),p().area),[['Read the earlier district response',()=>other(point)],leave]);return true;
  }
  const who=npcs[p().area]?.[point.id];if(!who)return false;
  say(who,current(who),[['Personal conversations, care and services',()=>other(point)],['Read this district’s recovery report',()=>say('Relay',civicReply(p(),p().area==='clinic'?'market':p().area),[['Return to our conversation',()=>interact(point)],leave])],leave]);return true;
 }
 interact.cancel=cancel;return interact;
}
