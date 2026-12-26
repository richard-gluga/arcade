import {createDialogueRunner} from './dialogue.js';
import {crownwardConversations} from './crownward-conversations.js';
import {contract} from './checkpoints.js';
import {archiveEntrance} from './travel.js';
export const crownwardRules={events:{...contract.campaign.OPENING_EVENTS,...contract.journey.EVENTS},encounters:{...contract.campaign.OPENING_ENCOUNTERS,...contract.journey.ENCOUNTERS},choices:{...contract.campaign.OPENING_CHOICES,...contract.journey.CHOICES},actions:['recover','buy_potion','buy_ether','return_glassroot','find_sen','find_joss','find_daro','enter_gallery']};
export const EXHIBITS=[
 {id:'charter_display',name:'Founding charter',bit:1,source:'FOUNDING CHARTER · Before the Silence. Citizens may contribute selected recordings for civic guidance. The contribution grants no right to retain a full person or take later memories without agreement.',claim:'The public caption calls every later use a continuation of this voluntary contribution.',correct:'Restore the limited voluntary scope',wrong:['Treat all later extraction as already agreed','Remove the founding date'],explanation:'The source authorizes selected recordings, not full-imprint detention or compulsory later withdrawal.'},
 {id:'emergency_display',name:'Emergency addendum',bit:2,source:'EMERGENCY ADDENDUM · The Silence, thirty years ago. Expanded retention expires after seventy-two hours. The original seal matches Brinewake’s authorization; later renewal folios are separately dated.',claim:'The display reproduces the emergency seal but omits the expiry clause and every later renewal date.',correct:'Restore the expiry and separate renewals',wrong:['Describe the first order as permanent','Date the missing train thirty years ago'],explanation:'The initial permission expired after seventy-two hours. Successive renewals kept retention active; the missing train was six months ago.'},
 {id:'current_display',name:'Current district schedule',bit:4,source:'CURRENT REQUISITION INDEX · This year. Requiem expands withdrawal across inhabited districts. Current household references match Brinewake’s dated meal receipts and Sela’s ferry permit. Original routing file: restricted records, cabinet RC-4.',claim:'The gallery caption describes an archive serving only old contributed recordings. It leaves out the present withdrawal schedule.',correct:'Restore the living-district targets',wrong:['Describe only historical recordings','Use a patient’s private memories as proof'],explanation:'Current permits and original orders establish living targets. A private patient statement is neither needed nor authorized by this display.'},
];
export function createCrownward(api){
 const p=()=>api.profile(),done=id=>p().journey.events.includes(id),cleared=()=>p().journey.encounters.includes('archive_sentry');let serial=0;
 const actors={Kai:['RIFTBLADE',0],Lyra:['SPELL ENGINEER',2],Catalogue:['ORIGINAL SOURCE INDEX',null],Display:['PUBLIC CAPTION & RETAINED SOURCE',null]};
 const director=createDialogueRunner(crownwardConversations,crownwardRules,{...api,actions:{
  recover:()=>{api.recover();api.toast('Party restored · HP and MP fully recovered.');},
  buy_potion:()=>api.buy('potions',25,'Med capsule',()=>director.interact('civic_supplies')),
  buy_ether:()=>api.buy('ethers',35,'Ether cell',()=>director.interact('civic_supplies')),
  return_glassroot:()=>api.approach('glassroot_return'),find_sen:()=>api.approach('sen'),find_joss:()=>api.approach('joss'),find_daro:()=>api.approach('daro'),enter_gallery:()=>api.approach(archiveEntrance(p())),
 }});
 function cancel(){serial++;director.cancel();}
 function say(who,text,choices=[['Continue',api.close]]){const ticket=++serial,epoch=api.epoch();api.say(who,...actors[who],text,choices.map(([label,run])=>[label,()=>{if(ticket===serial&&epoch===api.epoch()&&api.canAct())run();}]));}
 function scene(lines,choices){let index=0;const show=()=>say(...lines[index],index===lines.length-1?choices:[['Continue',()=>{index++;show();}],['Skip to the next choice',()=>{index=lines.length-1;show();}]]);show();}
 const leave=['Leave the display',api.close];
 function approach(id){api.close();api.approach(id);}
 function exhibit(item){
  const settled=done('archive_discrepancy'),marked=settled||Boolean(p().journey.puzzles.archive&item.bit);
  scene([['Display',item.source],['Lyra',item.claim],['Kai',marked?'This correction is recorded beside its retained source.': 'We can restore the omitted meaning without altering the source document.']],
   marked?[[settled?'Keep the recorded correction':'Keep this correction',api.close],...(!settled?[[ 'Reopen this caption for review',()=>{if(api.commit({type:'puzzle',id:'archive',value:p().journey.puzzles.archive&~item.bit}))exhibit(item);}]]:[])]:[
    [item.correct,()=>{if(api.commit({type:'puzzle',id:'archive',value:p().journey.puzzles.archive|item.bit}))say('Catalogue',item.explanation+' Correction recorded.',[['Return to the catalogue desk',()=>approach('catalogue_desk')],leave]);}],
    ...item.wrong.map(label=>[label,()=>say('Lyra',item.explanation+' The caption has not changed.',[['Read the retained source again',()=>exhibit(item)],leave])]),leave,
   ]);
 }
 function catalogue(){
  if(done('archive_discrepancy'))return say('Catalogue','The three corrections remain beside the public timeline. The source index identifies original routing records in cabinet RC-4. The restricted records are the next lead; this catalogue is not the reset procedure.');
  const missing=EXHIBITS.filter(e=>!(p().journey.puzzles.archive&e.bit));
  if(missing.length)return say('Catalogue','Still restore: '+missing.map(e=>e.name).join('; ')+'. Each display retains its source wording and date. Confirmed corrections survive leaving or reloading; you can reopen them before recording the conclusion.',[[ 'Approach '+missing[0].name,()=>approach(missing[0].id)],['Leave the desk',api.close]]);
  if(!cleared())return say('Lyra','The three captions now agree with their sources. The nonliving indexer still locks the original catalogue terminal under the superseded restriction. Its control loop can be disabled without changing the records or the independent recovery socket.',[['Approach the archive indexer',()=>approach('archive_sentry')],['Prepare first',api.close]]);
  scene([['Kai','The founding charter authorized limited recordings. The emergency order expanded retention for seventy-two hours; later renewals kept it going. The current schedule targets living districts. Three permissions with different dates and scope.'],['Lyra','The public display collapsed them into one story of continuing agreement. Our corrections preserve the original words and the omitted clauses beside that story.'],['Catalogue','Original routing file: restricted records, cabinet RC-4. The file contains the current control authority and procedure; this public index does not reproduce them.']],[[ 'Record the discrepancy and original-file reference',()=>{if(api.commit({type:'event',id:'archive_discrepancy'})){api.close();api.toast('Gallery sources recorded · Restricted records, cabinet RC-4.');}}],['Leave the conclusion unrecorded',api.close]]);
 }
 function interact(point){cancel();
  if(p().area==='crownward'){
   if(['civic_archive','staff_entrance','service_entrance'].includes(point.id)){
    if(!done('archive_access'))say('Lyra','We need a recorded approach first. Sen handles the request; Joss and Daro can explain the other entrances.',[['Approach Registrar Sen',()=>approach('sen')],['Leave for now',api.close]]);
    else if(point.id!==archiveEntrance(p()))say('Lyra','Our access is recorded through '+({official:'the front gallery',workers:'the staff arcade',maintenance:'the isolated service lift'}[p().journey.choices.archive_approach])+'. We can approach that entrance without changing the agreement.',[['Approach our recorded entrance',()=>approach(archiveEntrance(p()))],['Leave for now',api.close]]);
    else api.base({id:'civic_archive'});
    return true;
   }
   return director.interact(point.id);
  }
  if(p().area!=='archive_exhibits')return false;
  const item=EXHIBITS.find(e=>e.id===point.id);
  if(item)exhibit(item);
  else if(point.id==='catalogue_desk')catalogue();
  else if(point.id==='gallery_recovery')say('Catalogue','Independent public socket · Restore HP and MP freely. The indexer, caption corrections and access route do not control this supply.',[['Restore HP & MP · Free',()=>{api.recover();api.close();api.toast('Party restored · HP and MP fully recovered.');}],['Leave the socket',api.close]]);
  else if(point.id==='archive_sentry')say('Lyra','This archive indexer is a nonliving machine following an obsolete restriction. Lightning breaks its ward. Disabling the control loop releases the original catalogue; the source displays and independent care supply remain intact.',[['Face the archive indexer',()=>{api.close();api.battle('archive_sentry');}],['Prepare first',api.close]]);
  else if(point.id==='gallery_arrival')say('Catalogue',({official:'PUBLIC HEARING · Entry logged from the front gallery. Kai and Lyra’s sourced complaint is public; private statements are not attached.',workers:'STAFF-SUPPORTED INSPECTION · Entry logged from the staff arcade. The dated catalogue corrections accompany the party; the unrelated attendance roster stays with the workers.',maintenance:'MAINTENANCE INSPECTION · Entry logged from the isolated service lift. Local drive isolated, care feed unchanged, manual return clear.'})[p().journey.choices.archive_approach]);
  else return false;
  return true;
 }
 interact.cancel=cancel;return interact;
}
