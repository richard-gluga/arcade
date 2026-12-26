import {resetStopped} from './core.js';
import {contract} from './checkpoints.js';
import {APPEALS} from './archive.js';

export const HELP={
 clinic_crew:{name:'Mira’s shelter volunteers',detail:c=>'Two extra capsules and a staffed shelter rota. '+(c.mira_consent==='public'?'Elin’s attributed sentence stays within her agreed terms.':'Elin’s care record remains private; volunteering does not require testimony.')},
 relief_route:{name:'Ren’s relief deliveries',detail:c=>'One extra ether cell and labelled supply crates. '+(c.ren_approach==='expose'?'The public ledger names the old route’s responsibility.':'The confidential route carries relief; its old actions remain part of Ren’s account.')},
 checkpoint_escort:{name:'Orin’s civilian escort',detail:c=>(c.orin_approach==='testimony'?'His testimony is on the record.':'His discreet assistance protects the civilian route.')+' The escort can avoid an optional approach patrol; the ordinary service road remains passable without it.'},
 passenger_annotation:{name:'Tamsin’s signal annotation',detail:c=>(c.tomas_policy==='farewell'?'Tomas’s recorded farewell is respected.':'Tomas’s surviving imprint is preserved under the recorded decision.')+' His chosen record supplies extra signal context. The required instructions remain available to everyone.'},
 register_annotation:{name:'Edda’s sourced names',detail:c=>(c.edda_record==='full'?'The full uncomfortable account accompanies the names.':'The names retain the agreed context and source references.')+' These supplement the echo labels; essential distinctions do not depend on this annotation.'},
 garden_supplies:{name:'Nemi’s garden supplies',detail:c=>(c.garden_use==='food'?'Shared meals support the shelter rota.':'Sensory comfort supplies support continuing care.')+' Two extra capsules are packed for the operation.'},
 kai_account:{name:'Kai’s accountable record',detail:c=>(c.kai_memory==='recover'?'Kai reviewed the fixed shift recording with support.':'Kai kept the personal recording sealed.')+' The authorization and rescue evidence remain. This changes his personal echo response, not his combat strength.'},
 repair_team:{name:'Lyra’s consulted repair crew',detail:()=> 'Operators who helped revise Lyra’s diagnostics join distribution control. Shared ward remains the technique already learned; preparing does not award it twice.'},
 dock_boats:{name:'The dock crew’s boats',detail:()=> 'The recovered crew and equipment can remove an optional approach hazard and support evacuation. The ordinary service road stays viable without their boats.'},
};

const kitText=(potions,ethers)=>potions+' capsule'+(potions===1?'':'s')+' and '+ethers+' ether cell'+(ethers===1?'':'s');

export function preparationView(profile){
 const plan=contract.journey.preparationPlan(profile);
 return {...plan,helpers:plan.help.map(id=>({id,name:HELP[id].name,detail:HELP[id].detail(profile.journey.choices)})),fits:plan.committed?null:{potions:Math.min(plan.supplies.potions,99-profile.potions),ethers:Math.min(plan.supplies.ethers,99-profile.ethers)}};
}
export function preparationRecord(profile){
 const plan=preparationView(profile);
 if(plan.legacy)return 'Historical preparation: the older checkpoint did not record its team or supply offer. Current quests cannot reconstruct that history. No replacement kit is granted.';
 const names=plan.helpers.map(h=>h.name).join('; ');
 return 'Recorded district operation: Lantern stabilization, Switchyard timing, Brinewake cooling, Glassroot regulation and Crownward shutdown authority. '+(names?'Additional help: '+names+'.':'The restored districts and their trained crews formed the core team; no optional assistance was recorded.')+' Original supply offer: '+plan.supplies.potions+' capsules and '+plan.supplies.ethers+' ether cells, subject to carrying capacity at preparation. Recovery and supplies settled once. Later quests support current care without rewriting this operation.';
}
export function createPreparation(api){
 const p=()=>api.profile(),done=id=>p().journey.events.includes(id);let serial=0;
 const actors={Mira:['CLINIC RELAY · STREET MEDIC',3],Ren:['COOK AND SUPPLIER',4],Orin:['DISTRICT WATCH',5],Kai:['RIFTBLADE',0],Lyra:['SPELL ENGINEER',2],Relay:['DISTRICT OPERATION · WRITTEN TRANSCRIPT',null]};
 const cancel=()=>serial++;
 function say(who,text,choices=[['Continue',api.close]]){const ticket=++serial,epoch=api.epoch();api.say(who,...actors[who],text,choices.map(([label,run])=>[label,()=>{if(ticket===serial&&epoch===api.epoch()&&api.canAct())run();}]));}
 function scene(lines,choices){let index=0;const show=()=>say(...lines[index],index===lines.length-1?choices:[['Continue',()=>{index++;show();}],['Skip to the next choice',()=>{index=lines.length-1;show();}]]);show();}
 const leave=['Leave for now',api.close],back=['Return to the coordination table',table];
 const approach=id=>{api.close();api.approach(id);};
 function table(){
  const historical=resetStopped(p());
  say('Relay',historical?'The operation record is retained beside the current care rota. Reviewing it cannot restart the stopped reset.':done('districts_prepared')?'The districts’ operation is recorded. Crews have their roles; care, travel and unfinished personal quests remain available.':'Five written district replies, a shelter rota and the original shutdown procedure. The practical meeting asks for an explicit commitment; reading or leaving it changes nothing.',[
   [done('districts_prepared')?'Review the recorded operation':'Hold the district preparation meeting',done('districts_prepared')?review:meeting],
   ['Visit the shelter rota',shelter],['Talk about the kitchen and deliveries',kitchen],['Review the civilian route',checkpoint],['Read the five district replies',replies],
   ['Read the retained public appeal',()=>say('Relay',APPEALS[p().journey.choices.broadcast_appeal].line,[back,leave])],leave,
  ]);
 }
 function shelter(){say('Mira',done('mira_resolution')?'The volunteer team has the next shifts. I wrote my own break into the rota; they noticed when I tried to leave it blank. '+(p().journey.choices.mira_consent==='public'?'Elin’s agreed sentence does not open the rest of her care record.':'Elin’s care record stays private. Nobody has to testify to receive care.'):'June can help people find their families; Elin decides what she wants to share. We have ordinary clinic staff and neighbors on the rota. I have to hand them the next shift, not just ask for help and keep doing it myself.',[['Approach the clinic for care or family conversations',()=>approach('clinic')],back,leave]);}
 function kitchen(){
  const current=done('ren_resolution')?(p().journey.choices.ren_approach==='expose'?'The public delivery ledger names my responsibility. Workers choose their own testimony.':'The confidential route carries relief; the full records remain with the independent inquiry.'):'Nobody has to settle my old business to receive a meal. The ordinary shop stays open.';
  say('Ren',(resetStopped(p())?'Reconstruction shifts need feeding too. ':done('districts_prepared')?'The operation kit is already recorded. This is today’s kitchen rota. ':'The core kit offers six capsules and four ether cells before the operation. ')+current+' There is soup for whoever comes through the door.',[['Approach Ren’s ordinary shop and conversations',()=>approach('ren')],back,leave]);
 }
 function checkpoint(){
  const current=done('orin_resolution')?(p().journey.choices.orin_approach==='testimony'?'My testimony is public. The civilian passage stays open.':'The documented discreet arrangement protects the civilian passage.'):'We keep the civilian passage open; no private testimony is a pass you must buy.';
  say('Orin',(resetStopped(p())?'The reset is stopped. The lower road serves repairs and safe returns. ':'The lower service road reaches the Spire approach; the eastern green gate still leads to the Hollow Reactor. ')+current,[...(resetStopped(p())?[]:[['Approach the Spire service road',()=>approach('spire')]]),['Approach Orin for other conversations',()=>approach('sentinel')],back,leave]);
 }
 function replies(){scene([
  ['Relay','LANTERN · Stabilized local supply and independent care. The clinic regulator stays installed; shelters remain staffed.'],
  ['Relay','SWITCHYARD · Trained crews coordinate timing and transport. Passenger travel continues and manual routes remain posted.'],
  ['Relay','BRINEWAKE · Cooling, water and tidal support within local limits. The ferry and bathhouse remain open.'],
  ['Relay','GLASSROOT · Operators protect sixty essential units from seventy-two available, with twelve held in reserve. That is a local test, not the capacity of the whole city.'],
  ['Relay',resetStopped(p())?'CROWNWARD · RETAINED PROCEDURE. The original authority described protecting inhabited containment, retaining local supply, isolating the actuator and cancelling its queue. The reset is now stopped; this written record cannot restart it.':'CROWNWARD · Original shutdown authority and queue references. Protect inhabited containment, keep local feeds supplied, isolate the reset actuator and cancel its queued requisitions at the crown. Paper authority is not a remote switch.'],
 ],[back,leave]);}
 function meeting(){
  if(done('districts_prepared'))return review();
  scene([
   ['Mira','The shelter rota has people’s names, not just mine. They can keep care running while we coordinate through this relay. No one has to prove what they remember to get a bed.'],
   ['Ren',done('ren_resolution')?HELP.relief_route.detail(p().journey.choices)+' The ordinary operation kit is packed too.':'The core kit is packed: six capsules and four ether cells. We can feed the shelter and send you prepared, even while my personal work is unfinished.'],
   ['Orin','The lower service road and manual return are open. '+(done('orin_resolution')?HELP.checkpoint_escort.detail(p().journey.choices):'The regular crews have a passable approach. Optional escorts can make it easier; they are not a condition for going.')],
   ['Lyra','Lantern stabilizes supply; Switchyard coordinates timing; Brinewake handles cooling and water; Glassroot regulates its finite local load; Crownward supplied the original authority. We still have to isolate the reset actuator ourselves.'],
   ['Kai',done('kai_resolution')?HELP.kai_account.detail(p().journey.choices):'We have enough evidence to act. My personal recording can wait until I choose to face it; it is not a price the city needs me to pay before helping.'],
   ['Lyra',done('lyra_repaired')?'The operators helped rebuild those diagnostics. They have a place at distribution control, and the right to stop a feed if it endangers care.':'The trained district crews know their own equipment. We will ask before changing their loads and preserve their manual controls.'],
  ],[['Review supplies and assistance before committing',preview],back,leave]);
 }
 function preview(){
  const plan=preparationView(p());if(plan.committed)return review();
  const names=plan.helpers.map(h=>h.name).join('; ');
  scene([
   ['Relay','CORE OPERATION · The five restored districts supply the required roles. The core offer is six capsules and four ether cells, plus full HP/MP recovery. '+(names?'Additional help ready: '+names+'.':'No optional help is required. The trained local crews and core supplies are ready.')],
   ['Mira','PACKING CHECK · Offered: '+kitText(plan.supplies.potions,plan.supplies.ethers)+'. You carry '+p().potions+' and '+p().ethers+'. With the limit of 99 each, '+kitText(plan.fits.potions,plan.fits.ethers)+' will fit. Any excess cannot be reclaimed later.'],
   ['Lyra','Begin with '+kitText(plan.fits.potions,plan.fits.ethers)+' added now, plus full HP/MP recovery. This records the team and settles the kit once. You can still travel, recover, shop and finish personal quests afterward. Later help supports current care; it will not change who joined this operation. This does not choose a civic policy or settle Voss’s fate.'],
  ],[['Begin the district operation',()=>{if(api.commit({type:'event',id:'districts_prepared'})){api.toast('District operation recorded · Supplies packed and party restored.');review();}}],['Inspect the optional assistance',assistance],['Recheck the packing amounts',preview],back,leave]);
 }
 function assistance(){
  const plan=preparationView(p()),returnTo=[plan.committed?'Return to the recorded operation':'Return to the preparation preview',plan.committed?review:preview];
  if(plan.legacy)return say('Relay','This older checkpoint did not record historical assistance. Current quests cannot tell us who helped then. No team or supplies will be invented.',[returnTo,leave]);
  say('Relay',plan.committed?'RECORDED HELP · These are the additional participants at the preparation boundary. Later quests remain useful for current care.':'OPTIONAL HELP READY · Inspect any contribution. The five required district roles and core kit are available without these additions.',[...plan.helpers.map(h=>[h.name,()=>say('Relay',h.detail,[['Review the assistance list',assistance],returnTo,leave])]),returnTo,leave]);
 }
 function review(){
  const plan=preparationView(p());if(!plan.committed)return preview();
  scene([
   ['Relay',(resetStopped(p())?'HISTORICAL OPERATION · ':'OPERATION RECORDED · ')+(plan.legacy?'The older checkpoint did not preserve the team or kit. We cannot infer them from today’s help.':'The five required district roles were confirmed. '+(plan.help.length?'Additional participants: '+plan.helpers.map(h=>h.name).join('; ')+'.':'The trained district crews formed the core team; no optional assistance was recorded.'))],
   ['Mira',plan.legacy?'Preparation is already settled. No replacement supplies or repeated recovery are granted by reviewing it. Care is always available at the clinic.':'Original supply offer: '+plan.supplies.potions+' capsules and '+plan.supplies.ethers+' ether cells, subject to the carrying limit then. The fitting kit and HP/MP recovery were applied once. This review does not award them again.'],
   ['Lyra',resetStopped(p())?'The reset is stopped. This record cannot reopen it. Current care and unfinished personal work continue. The operation record does not select the future civic policy.':'The operation is ready. Use the lower Spire service road when you want to continue. Town services and personal quests remain open; later help cannot rewrite the recorded operation.'],
  ],[['Inspect the recorded assistance',assistance],...(resetStopped(p())?[]:[['Approach the Spire service road',()=>approach('spire')]]),back,leave]);
 }
 function road(point){
  if(!done('broadcast_sent'))return say('Orin','The service road leads toward the Choir Spire. Follow the investigation in your journal first. The eastern green arch is the Hollow Reactor entrance.',[leave]);
  if(!done('districts_prepared'))return say('Lyra','We have the procedure, but have not committed the district operation. Review the crews and supplies at Lantern’s coordination table first. The preparation remains your explicit choice.',[['Approach the coordination table',()=>approach('city_notice')],leave]);
  api.other(point);
 }
 function interact(point){cancel();if(p().area!=='market')return false;if(point.id==='spire'){road(point);return true;}if(point.id==='city_notice'&&done('broadcast_sent')){table();return true;}return false;}
 interact.cancel=cancel;return interact;
}
