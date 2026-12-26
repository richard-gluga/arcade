import {recordedHelp,resetStopped} from './core.js';
import {HELP} from './preparation.js';

export const DISTRIBUTION_SETTINGS=['CENTRAL REQUISITION','LOCAL SERVICE','ISOLATED TEST'];
export const DISTRIBUTION_SELECTORS=[
 {id:'feed_selector',name:'Supply',shape:'Square',role:'ordinary district power'},
 {id:'timing_selector',name:'Timing',shape:'Round',role:'Switchyard crew coordination'},
 {id:'ground_selector',name:'Ground',shape:'Triangle',role:'Brinewake cooling and the electrical return'},
];
export const distributionReady=p=>p.journey.puzzles.distribution.every(value=>value===1);
export const VOSS_DISPOSITIONS={
 trial:{name:'Civilian hearing',summary:'Voss surrenders unilateral control and enters civilian custody. Original evidence goes to an independent public hearing. No verdict is pronounced here.'},
 supervised:{name:'Supervised repair work',summary:'Voss supplies evidence and works under independent supervision pending the civilian process. He gives up unilateral control. This is neither pardon nor restored command.'},
};

export function createSpire(api){
 const p=()=>api.profile(),done=id=>p().journey.events.includes(id),cleared=id=>p().journey.encounters.includes(id);
 let serial=0;
 const cancel=()=>serial++;
 const actors={Kai:['RIFTBLADE',0],Lyra:['SPELL ENGINEER',2],Voss:['FORMER DIRECTOR · CIVILIAN ACCOUNTABILITY',40],Controls:['CHOIR SPIRE · WRITTEN CONTROLS',null],Relay:['DISTRICT REPLIES · WRITTEN TRANSCRIPT',null],Recording:['FIXED NONLIVING RECORD',null],Inhabitant:['RESPONSIVE CARE CHANNEL',null]};
 function say(who,text,choices=[['Continue',api.close]]){const ticket=++serial,epoch=api.epoch();api.say(who,...actors[who],text,choices.map(([label,run])=>[label,()=>{if(ticket===serial&&epoch===api.epoch()&&api.canAct())run();}]));}
 function scene(lines,choices){let index=0;const show=()=>say(...lines[index],index===lines.length-1?choices:[['Continue',()=>{index++;show();}],['Skip to the next choice',()=>{index=lines.length-1;show();}]]);show();}
 const leave=['Leave for now',api.close];
 const approach=id=>{api.close();api.approach(id);};
 const record=(id,next=api.close,choice)=>()=>{if(api.commit({type:'event',id,...(choice?{choice}:{})}))next();};
 function diagram(){scene([
  ['Controls','SERVICE TEST · Supply LOCAL SERVICE (1) → Timing LOCAL SERVICE (1) → Ground LOCAL SERVICE (1). The square, round and triangle faces carry written labels. No sound or colour is needed to solve this route.'],
  ['Lyra','These selectors test the control links on a disconnected circuit. District operators already protect local essentials. A wrong test position cannot remove care, and we can change it back without spending supplies.'],
  ['Controls','Disable the distribution guardian, confirm all three LOCAL SERVICE positions, then explicitly latch district service at the central review. Manual returns and the recovery socket remain independent.'],
 ],[['Approach the supply selector',()=>approach('feed_selector')],['Review the district latch',distributionReview],leave]);}
 function selector(index){
  const s=DISTRIBUTION_SELECTORS[index];
  if(done('distribution_balanced'))return say('Controls',s.name.toUpperCase()+' · LOCAL SERVICE LATCHED. The saved district arrangement protects '+s.role+'. This review cannot move the mechanical latch or disconnect inhabited care.',[['Review the retained arrangement',distributionReview],leave]);
  say('Controls',s.shape.toUpperCase()+' FACE · '+s.name.toUpperCase()+' · '+DISTRIBUTION_SETTINGS[p().journey.puzzles.distribution[index]]+'. This selector tests '+s.role+'.',[
   ...DISTRIBUTION_SETTINGS.map((name,value)=>['Preview '+name,()=>say('Controls','PREVIEW · '+(value===0?'The test indicator follows the obsolete central requisition. This is not the local-service solution.':value===1?'The test indicator confirms the independent local-service link.': 'The link is isolated on its test return. It cannot carry the final service instruction.')+' Existing care and ordinary supply stay protected. No change is saved until you confirm.',[['Confirm '+name,()=>{const valueSet=[...p().journey.puzzles.distribution];valueSet[index]=value;api.commit({type:'puzzle',id:'distribution',value:valueSet});selector(index);}],['Keep the current setting',()=>selector(index)]])]),
   ['Read the complete routing diagram',diagram],leave,
  ]);
 }
 function distributionReview(){
  if(done('distribution_balanced'))return say('Lyra','District service is mechanically latched. Lantern’s clinic stays supplied; Switchyard holds timing, Brinewake holds cooling, and Glassroot’s operators retain their local limits. The gallery door and manual returns remain open. Reviewing or revisiting cannot undo the latch.');
  if(!cleared('distribution_sentry'))return say('Lyra','The nonliving distribution guardian still holds the service latch. Lightning breaks its ward. '+(recordedHelp(p(),'checkpoint_escort')?'Orin’s recorded escort has bypassed its extra patrol.':'An additional patrol is weak to fire. It supplies no separate progression reward.'),[['Approach the distribution guardian',()=>approach('distribution_sentry')],leave]);
  if(!distributionReady(p()))return say('Controls','Current test: '+p().journey.puzzles.distribution.map(v=>DISTRIBUTION_SETTINGS[v]).join(' → ')+'. Confirm LOCAL SERVICE at all three selectors before latching. Wrong test settings have not harmed care.',[['Read the routing diagram',diagram],leave]);
  scene([
   ['Relay','LANTERN: the clinic and shelters hold their own supply. SWITCHYARD: crews acknowledge the common timing. BRINEWAKE: cooling return is grounded and within limits.'],
   ['Lyra','All three test links read LOCAL SERVICE. Glassroot’s operators keep their measured limit: seventy-two available, sixty essential, twelve in reserve. Crownward’s authority identifies the reset actuator, not these care circuits.'],
   ['Controls','COMMITMENT · Latch the demonstrated district arrangement and open the echo-gallery door. Existing care stays supplied. No civic memory policy or personal destination is selected.'],
  ],[['Latch district service',record('distribution_balanced',()=>{api.close();api.toast('District service latched · Echo galleries open.');})],leave]);
 }
 function replies(){
  const history=p().journey.preparation,help=history?.legacy?[]:history?.help??[];
  scene([
   ['Relay','LANTERN · The regulator stays installed at the clinic. Care does not depend on how quickly you defeat the Engine. SWITCHYARD · Timing and transport continue; manual routes stay open.'],
   ['Relay','BRINEWAKE · Cooling and grounding are ready to remove the Engine’s siphon armor. GLASSROOT · A finite reserve can shield standing heroes once at the final phase. CROWNWARD · The original authority can cancel the queue when the actuator is isolated.'],
   ['Relay',history?.legacy?'The older checkpoint did not record optional assistance. No present quest is being used to invent who took part.':help.length?'Recorded additional help: '+help.map(id=>HELP[id].name).join('; ')+'. This is the team recorded in Lantern.':'The five district crews form the core operation. No optional assistance was recorded; this route remains viable.'],
   ['Lyra','The supplies were packed in Lantern once. Reviewing replies grants no second kit. Later personal work improves current care without rewriting this operation.'],
  ],[...help.map(id=>[HELP[id].name,()=>say('Relay',HELP[id].detail(p().journey.choices),[['Return to district replies',replies],leave])]),leave]);
 }
 const channelScenes={
  fixed_recording:[['Recording','MAINTENANCE LOG, thirty years ago: “Service bridge four separates the passage lock from the inhabited supply. Keep both return valves labelled.”'],['Kai','It repeats the same words. A useful fixed document, not someone answering us now. It cannot consent to a new action.']],
  responsive_channel:[['Inhabitant','I can hear your questions. I want this channel kept private, and care continued while I consider where to go. Do not play my voice to the square.'],['Lyra','We will keep your support and privacy. Opening the passage chooses no destination for you, and speaking to us is not consent to publication.']],
  unanswered_channel:[['Controls','NO RESPONSE RECEIVED · Independent care remains supplied. Staff continue attempts at accessible communication.'],['Kai','We do not know why nobody answers. Silence is not permission to cut the feed or decide a farewell.']],
 };
 function channel(id){scene(channelScenes[id],[['Read the service-bridge review',echoReview],leave]);}
 function echoReview(){
  if(done('choir_passage_open'))return say('Controls','The service bridge is open. Fixed records remain documents; responsive inhabitants keep their choices and privacy; unanswered channels retain care while communication is sought. The manual crown passage and service descent stay open.');
  if(!cleared('echo_sentry'))return say('Lyra','The nonliving echo guardian holds the bridge lock. Its separate service coil has no inhabitant inside. Disable the machine before committing the bridge review.',[['Approach the echo guardian',()=>approach('echo_sentry')],leave]);
  const annotations=[];
  if(recordedHelp(p(),'passenger_annotation'))annotations.push(['Relay','TAMSIN’S ANNOTATION · '+(p().journey.choices.tomas_policy==='farewell'?'Tomas’s recorded farewell remains his farewell; it is not a returning voice.':'Tomas’s preserved imprint retains its chosen care arrangement.')+' The copied signal record distinguishes passage timing from a person’s channel.']);
  if(recordedHelp(p(),'register_annotation'))annotations.push(['Relay','EDDA’S ANNOTATION · '+(p().journey.choices.edda_record==='full'?'The full sourced account accompanies the labels.':'The names retain their agreed context and source references.')+' Names and records help carers search; they do not replace present consent.']);
  if(recordedHelp(p(),'kai_account'))annotations.push(['Kai',p().journey.choices.kai_memory==='recover'?'My shift recording was fixed too. Watching it gave me evidence, not another person’s permission.':'I kept my personal recording sealed. The documented actions still matter; nobody here owes us their private past to receive care.']);
  scene([
   ['Controls','BRIDGE REVIEW · The fixed maintenance recording describes a service passage. It cannot answer a new question. The responsive inhabitant requests continued care and privacy. An unanswered channel remains supplied while communication is sought.'],
   ...annotations,
   ['Lyra','The bridge lock is separate from inhabited containment. I can open the crown passage and service descent without changing a care channel. Fixed records are documents; present inhabitants decide for themselves, and silence grants no permission.'],
  ],[['Open the service bridge and retain care',record('choir_passage_open',()=>{api.close();api.toast('Care retained · Crown passage and Lantern descent open.');})],leave]);
 }
 function voss(){
  if(done('voss_resolution'))return say('Controls','RECORDED DISPOSITION · '+VOSS_DISPOSITIONS[p().journey.choices.voss_fate].summary+' '+(done('voss_admission')?'His explicit acknowledgement is retained with the evidence.':'No acknowledgement was inferred from his earlier bargain.')+' The Engine and civic policy remain separate decisions.');
  if(!done('choir_passage_open'))return say('Voss','You have reached the gallery. Secure the service passage and its independent care before we settle my disposition.',[leave]);
  say('Voss',done('voss_admission')?'My acknowledgement and surrender of unilateral controls are on the record. You still have to choose the interim arrangement; the civilian process will examine the evidence.':'The district replies are real. The reset was my order. I will surrender the command keys; that does not yet tell you how I will answer for what I authorized.',[
   [done('voss_admission')?'Review the acknowledgement':'Ask him to acknowledge the orders and harm',admission],
   ['Preview civilian hearing',()=>disposition('trial')],
   ...(done('voss_admission')?[['Preview supervised repair work',()=>disposition('supervised')]]:[['What would supervised repair require?',()=>say('Lyra','An explicit acknowledgement of the orders and continuing harm, original evidence supplied, and surrendered unilateral controls. Ask him and record his actual statement first. The civilian hearing is available now. Earlier bargains and personal choices are not a test you need to pass.',[['Return to Voss',voss],leave])]]),
   leave,
  ]);
 }
 function admission(){
  if(done('voss_admission'))return say('Controls','ACKNOWLEDGEMENT RETAINED · Voss identified his renewals and early reset order, acknowledged the continuing harm, supplied the control record and surrendered unilateral controls. This statement does not pardon him or decide his disposition.',[['Return to Voss',voss],leave]);
  scene([
   ['Kai','The first emergency authorization expired. Each renewal had a signer, and your current order targets living residents. Will you name those decisions without calling them an accident?'],
   ['Voss','I signed the renewals presented under my authority. I ordered the early reset after you disabled the archive guardian. I knew living districts were being requisitioned. I treated people’s lives and memories as a reserve I could spend.'],
   ['Lyra','Fear of another catastrophe does not erase the people harmed by that choice. We need the original control record and an end to your sole command.'],
   ['Voss','I acknowledge that continuing harm. Here are the original keys and signed routing record. I surrender unilateral controls and will answer to the civilian process. The Engine is still running its queued order; these keys do not stop it remotely.'],
  ],[['Record the acknowledgement and surrendered controls',record('voss_admission',voss)],['Leave the statement unrecorded',api.close]]);
 }
 function disposition(choice){
  if(choice==='supervised'&&!done('voss_admission'))return voss();
  say('Lyra','PREVIEW · '+VOSS_DISPOSITIONS[choice].summary+' Confirming records this interim arrangement once. It does not stop the Engine, pronounce a verdict or select the surviving network’s policy.',[['Confirm '+VOSS_DISPOSITIONS[choice].name.toLowerCase(),record('voss_resolution',()=>{api.close();api.toast('Voss disposition recorded · The reset actuator remains at the crown.');},choice)],['Return without deciding',voss],leave]);
 }
 function instructions(){scene([
  ['Lyra','The Requiem Engine is a nonliving reset assembly. Inhabited care is physically separate. The Engine and its two routing seals are the only combat targets.'],
  ['Controls','DISTRIBUTION SIPHON · Above 1,200 HP, the Martial seal reduces Engine damage by 35%. The Engine is weak to lightning. Break the seal or push through its armor. Its announced discharge targets both heroes.'],
  ['Relay','ECHO OVERWRITE · At 1,200 HP, Brinewake removes the armor and the Engine becomes weak to fire. Switchyard identifies one marked target when a charge is announced. Interrupt that charge, or Guard its marked hero. An already announced attack keeps its original targets.'],
  ['Controls','RESET CROWN · At 600 HP, weakness returns to lightning. Glassroot gives each standing hero one 18-point shield for two enemy rounds, preserving stronger shields. Charges target both heroes again. Martial/Arcane seals announce NEXT before applying their weapon/elemental bans. Breaking a seal removes its ban permanently.'],
  ['Lyra','Guard, Mend and supplies remain available. Interrupt cancels a charge when permitted, not a standing command seal. The crown recovery socket is free. Disabling the Engine releases Crownward’s queue cancellation; that stops the forced reset before any civic policy is chosen.'],
 ],[['Approach the Requiem Engine',()=>approach('requiem_engine')],leave]);}
 function encounter(id){
  if(cleared(id))return say('Controls','The nonliving control machine is disabled. The route stays clear.');
  if(id==='requiem_engine'&&!done('voss_resolution'))return say('Lyra','Settle Voss’s interim disposition at the gallery desk before facing the Engine. A civilian hearing is always available; supervised work requires his recorded acknowledgement.',[leave]);
  const text=id==='requiem_engine'?'Lantern reports that independent care is holding. The Engine is a nonliving machine, with a Martial and an Arcane routing seal. We have the original shutdown authority and the district feeds; now we must isolate this actuator.':id==='distribution_sentry'?'Lightning breaks the distribution guardian’s ward. '+(recordedHelp(p(),'checkpoint_escort')?'Orin’s recorded escort bypassed the extra patrol.':'Its extra patrol is weak to fire and carries no separate XP, credits or weakness-score reward.'): 'Fire weakens the echo guardian. '+(recordedHelp(p(),'dock_boats')?'The recorded dock boats bypassed the arcing service coil.':'Its lightning-weak coil reduces guardian damage by 35%. Destroying the coil cancels a queued discharge; Interrupt or Guard also answers the warning. The coil carries no separate progression reward.');
  say('Lyra',text,[[id==='requiem_engine'?'Face the Requiem Engine':'Face the '+(id==='distribution_sentry'?'distribution':'echo')+' guardian',()=>{api.close();api.battle(id);}],...(id==='requiem_engine'?[['Read all three phases and seals',instructions]]:[]),['Prepare first',api.close]]);
 }
 function queue(){say('Controls',resetStopped(p())?'RESET STOPPED · The actuator is isolated and the original Crownward authority has cancelled its forced requisitions. Local supply and inhabited care remain active. This retained queue cannot restart the reset. The surviving network’s future policy has not been selected by winning a battle.':'The forced requisitions are queued here. District supply is latched, inhabited care is separate and Crownward’s original cancellation authority is ready. Disable the nonliving Engine to isolate the actuator and release cancellation. No timer runs while you read, rest or return.');}
 function interact(point){
  cancel();if(!p().area.startsWith('spire_'))return false;const id=point.id,index=DISTRIBUTION_SELECTORS.findIndex(s=>s.id===id);
  if(index>=0)selector(index);else if(id==='distribution_guide')diagram();else if(id==='distribution_review')distributionReview();else if(id==='district_replies')replies();
  else if(channelScenes[id])channel(id);else if(id==='echo_review')echoReview();else if(id==='voss_disposition')voss();
  else if(['distribution_recovery','echo_recovery','crown_recovery'].includes(id))say('Controls','Independent recovery socket · Free HP and MP recovery. Care, selectors and personal choices remain unchanged.',[['Restore HP & MP · Free',()=>{api.recover();api.close();api.toast('Party restored.');}],leave]);
  else if(['distribution_sentry','approach_patrol'].includes(id))encounter('distribution_sentry');else if(['echo_sentry','echo_coil'].includes(id))encounter('echo_sentry');else if(id==='requiem_engine')encounter(id);
  else if(['engine_procedure','engine_martial','engine_arcane'].includes(id))instructions();else if(id==='queue_terminal')queue();else return false;
  return true;
 }
 interact.cancel=cancel;return interact;
}
