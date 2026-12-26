import { createDialogueRunner } from './dialogue.js';
import { openingConversations } from './opening-conversations.js';
import { contract } from './checkpoints.js';
// Authored opening scenes. Durable changes go through the campaign adapter;
// dialogue presentation can be closed, skipped or restarted without mutation.
export function createOpening(api) {
  const director=createDialogueRunner(openingConversations,{events:contract.campaign.OPENING_EVENTS,encounters:contract.campaign.OPENING_ENCOUNTERS,choices:contract.campaign.OPENING_CHOICES,actions:['chapter_recap']},{...api,actions:{chapter_recap:api.finish}});
  const actors={Kai:['RIFTBLADE',0],Lyra:['SPELL ENGINEER',2],Mira:['STREET MEDIC',3],Ren:['NOODLES & SUPPLIES',4],Orin:['OFF-DUTY SENTINEL',5],Elin:['PATIENT · FORMER SEAMSTRESS',8],June:['ELIN’S DAUGHTER',9],Tomas:['VOICE THROUGH THE REGULATOR',null],Reactor:['AUXILIARY CIRCUITS',null]};
  const p=()=>api.profile(),done=id=>p().campaign.events.includes(id),cleared=id=>p().campaign.encounters.includes(id);
  const say=(who,text,choices=[['Continue',api.close]])=>api.say(who,...(actors[who]??['',null]),text,choices);
  const commit=(id,choice,next=api.close)=>()=>{if(api.commit({type:'event',id,...(choice===undefined?{}:{choice})}))next();};
  const scene=(lines,choices)=>{
    let index=0;
    const show=()=>{
      const [who,text]=lines[index],last=index===lines.length-1;
      say(who,text,last?choices:[['Continue',()=>{index++;show();}],['Skip to the next choice',()=>{index=lines.length-1;show();}]]);
    };show();
  };
  const goodbye=['Until next time.',api.close];
  const recover=()=>{api.recover();api.close();api.toast('Party restored · HP and MP fully recovered.');};
  function mira(){
    if(!done('clinic_blackout'))return scene([
      ['June','She knows how to mend the cuff. She just doesn’t remember whose coat it is.'],
      ['Elin','It is a good coat. Don’t make me guess wrong again.'],
      ['Mira','The lamps—Kai, hold that lantern above the table. June, stay where she can hear you.'],
      ['Kai','Is the power doing this to her?'],
      ['Mira','I don’t know. I know the monitors go dark when the street forgets its own name. First we keep her safe. Ren has my emergency parcel. Bring it here; Lyra is looking at the shrine.'],
    ],[['Steady the lantern and collect the parcel',commit('clinic_blackout')]]);
    if(!done('clinic_supplies'))return say('Mira','Ren’s stall is west of the plaza. The parcel will buy us time. Elin needs calm company, not another memory test.',[['Where is Ren?',()=>say('Mira','Outside, turn toward the noodle lanterns on the west side. The journal remembers the task.')],['Rest & recover · Free',recover],goodbye]);
    if(!done('clinic_stable'))return scene([
      ['Mira','Bandages, cells… and soup. Ren remembered. These capsules and a spare cell are for you. I need you back in one piece.'],
      ['June','Thank you. I’ll stop asking her to remember for a little while.'],
      ['Mira','Now find Lyra at the shrine. We need a steady current, not another emergency battery.'],
    ],[['Give Mira the parcel',commit('clinic_stable',undefined,()=>{api.close();api.toast('Clinic stabilized · 2 med capsules and 1 ether cell.');})]]);
    if(cleared('warden')&&!done('heart_installed'))return scene([
      ['Mira','Before you connect it—what did you have to turn off?'],['Lyra','A control shell. Nothing living. I checked the separate feed. This regulator will steady the clinic’s own supply.'],['Mira','Then let’s give everyone here a quiet hour.'],
    ],[['Install the clinic regulator',commit('heart_installed',undefined,()=>{api.close();api.toast('The clinic lights are steady. A voice stirs in the regulator.');})],['Not yet.',api.close]]);
    return say('Mira',done('heart_installed')?'The lamps are steady. Elin still needs care; a machine cannot give her back every lost day. But we can make tomorrow gentler.':'Lyra’s at the shrine. Whatever you do below, come back. You can rest here any time.',[
      ['Rest & recover · Free',recover],['What does Elin need?',()=>say('Mira','Ask her. Familiar objects may help, and quiet may help more. Neither is a test she has to pass.')],['What is the regulator doing?',()=>say('Mira','It steadies our existing supply. It isn’t making new power, and it isn’t replacing anyone’s memories.')],goodbye,
    ]);
  }
  function ren(){
    const choices=[];
    if(done('clinic_blackout')&&!done('clinic_supplies'))choices.push(['Take Mira’s emergency parcel',()=>scene([['Ren','Bandages, cells, something Mira might remember to eat. If she asks, the last one is medicine.'],['Kai','What do I owe you?'],['Ren','Today? Get it there.']], [['Take Mira’s parcel',commit('clinic_supplies')]])]);
    if(done('mira_keepsakes')&&!done('elin_spool'))choices.push(['Ask for Elin’s embroidered spool',()=>say('Ren','She repaired my good coat with this. Said a person ought to own one thing without holes. Tell her I still do.',[['Take the spool for Elin',commit('elin_spool')]])]);
    choices.push([`Med capsule · 25 credits (${p().credits} available)`,()=>api.buy('potions',25,'Med capsule')],['Ether cell · 35 credits',()=>api.buy('ethers',35,'Ether cell')],['Any news?',()=>say('Ren',done('heart_voice')?'Tamsin keeps the workshop at Switchyard. Tell her you came from Mira. And leave that little regulator here; the clinic needs it.':'Covered passenger wagons used the east gate six months ago. I sell noodles; I know when a queue stops coming home.')],['Just looking.',api.close]);
    return say('Ren',done('heart_installed')?'Warm lamps, hot noodles. It’s almost like a district again. Your clinic parcel is delivered; anything else is ordinary business.':'Hot noodles, cold ether, questionable business advice. Mira’s parcel is free. Shopping can wait; care cannot.',choices);
  }
  function lyra(){
    if(!done('clinic_stable'))return say('Lyra','The shrine’s rhythm is wrong. Mira needs her emergency parcel first—give her some time while I trace this signal.');
    const recruit=()=>scene([
      ['Lyra','The shrine isn’t out of power. Its current arrives in the wrong rhythm. Something under the eastern gate is trying to answer.'],['Kai','The Hollow Reactor? It’s been dead since the Silence.'],['Lyra','Disconnected. That isn’t the same thing. A portable regulator down there could steady the clinic. If anything living is attached, we leave its containment powered.'],
    ],[['Go below together',commit('lyra_joined',undefined,()=>{api.close();api.toast('Lyra joined the party. Speak to Orin at the eastern gate.');})],['I need to prepare.',api.close]]);
    return say('Lyra','Hear the second pulse under the rain? The old reactor is answering the shrine.',[['Follow the diagnosis',recruit],['What are we taking?',()=>say('Lyra','A portable regulator. It steadies power already in the district; it is not an infinite generator.',[['Continue the diagnosis',recruit],goodbye])],['Is someone below?',()=>say('Lyra','A signal alone can’t tell us that. We check before disconnecting anything.',[['Continue the diagnosis',recruit],goodbye])]]);
  }
  function orin(){
    const choices=[];
    if(done('lyra_joined')&&!done('gate_opened'))choices.push(['Open the repair route',commit('gate_opened')]);
    choices.push(['What guards the reactor?',()=>say('Orin','The Warden draws gold into its chest before it discharges. Guard both of you on the following round. It’s old hardware, not an excuse to get careless.')],['Did anyone pass through recently?',()=>say('Orin','Covered passenger wagons. Six months ago. I didn’t see the names. That is an answer I’m getting tired of giving.')],goodbye);
    return say('Orin',done('heart_voice')?'Switchyard’s surface service road is north of the shrine. Find the workshop; a mechanic named Tamsin will know that train.':done('gate_opened')?'The repair route stays open. I can at least give you a way home.':done('lyra_joined')?'The report says the gate is sealed. The clinic report says it has eight minutes of stable power. Only one of those is my problem tonight.':'Lyra can read the seal. Help Mira first, then bring the engineer here.',choices);
  }
  function routing(){
    if(!done('intake_chart'))return say('Lyra','Read the circuit diagram before changing power. We need to know what this selector can disconnect.');
    return say('Reactor',`Current routing: ${p().campaign.power.toUpperCase()}. SERVICE powers the bridge. LIFT powers chamber access. Mechanical latches and the separate containment feed do not depend on this selector.`,['off','service','lift'].map(value=>[`Route to ${value.toUpperCase()}`,()=>{api.commit({type:'power',value});routing();}]).concat([['Leave the selector',api.close]]));
  }
  function interact(point){
    director.cancel();const id=point.id;
    if(director.interact(id))return;
    if(id==='mira')mira();
    else if(id==='ren')ren();
    else if(id==='lyra')lyra();
    else if(id==='sentinel')orin();
    else if(id==='shrine'||id==='conduit'){
      const choices=[['Restore HP & MP',recover]];
      if(id==='shrine'&&done('heart_voice'))choices.push(['Practice against the guardian recording',()=>say('Lyra','This is a recording of the guardian’s mechanical commands, not a living imprint. It starts us at full strength with practice supplies. Nothing we use, earn or lose here changes our real inventory or score.',[['Begin practice',()=>{api.close();api.battle('guardian_practice');}],['Not now.',api.close]])]);
      if(id==='shrine'&&done('mira_keepsakes')&&!done('elin_music_box'))choices.push(['Inspect Elin’s music box',()=>say('Kai','Three notes, rising like a question. Even with the sound off, the little brass roll shows their pattern.',[['Take the music box for Elin',commit('elin_music_box')]])]);
      say(done('lyra_joined')?'Lyra':'Kai','A little of the old world is still looking after us. The conduit can restore our strength.',[...choices,['Leave it be.',api.close]]);
    }else if(id==='chart')say('Reactor','SERVICE — bridge and maintenance power. LIFT — heart chamber access. CONTAINMENT — independent auxiliary feed. Cross the powered service bridge, latch it, and secure containment before extracting the heart.',[[done('intake_chart')?'Review complete':'Record the circuit diagram',done('intake_chart')?api.close:commit('intake_chart')]]);
    else if(id==='selector')routing();
    else if(id==='bridge_latch')say('Lyra',done('service_latched')?'The bridge is mechanically latched. We can change power and still get back.':'Pull the mechanical latch. Then the service bridge stays open even when we divert its power.',[[done('service_latched')?'Continue':'Latch the service bridge',done('service_latched')?api.close:commit('service_latched')]]);
    else if(id==='containment'){
      if(done('containment_safe'))say('Reactor','Containment independent · safe to isolate the control shell. The people’s feed stays on.');
      else if(!cleared('gallery_sentinel'))say('Lyra','The maintenance sentry is guarding this panel. Clear its control routine before we work on the feed.');
      else say('Lyra','First connect the auxiliary feed. We must keep containment powered while the shell is isolated.',[['Connect the auxiliary feed',()=>say('Reactor','Auxiliary feed connected. The containment meter is steady.',[['Confirm the steady containment reading',()=>say('Lyra','The independent feed holds. Now disconnect only the shell coupling.',[['Disconnect the shell coupling',commit('containment_safe')],['Leave the coupling in place.',api.close]])],['Stop and check later.',api.close]])],['Prepare first.',api.close]]);
    }else if(id==='shortcut'&&!done('shortcut_opened'))say('Lyra',done('containment_safe')?'Release this door from inside. It gives us a direct route back to the selector and surface.':'Secure the containment feed before opening the maintenance route.',done('containment_safe')?[['Release the maintenance door',commit('shortcut_opened')],['Not yet.',api.close]]:[['Continue',api.close]]);
    else if(id==='cache')commit('reactor_cache',undefined,()=>{api.close();api.toast('Supply cache · 2 med capsules, 1 ether cell, 40 credits.');})();
    else if(id==='maintenance_log')say('Reactor','“Public supply disconnected. Internal occupancy: retained.” Kai recognizes a rescue-service stamp, but not its date.',[[done('maintenance_log')?'Close the log':'Record the maintenance clue',done('maintenance_log')?api.close:commit('maintenance_log')]]);
    else if(id==='containment_echo')say('Lyra','The independent feed is steady. The heart regulates the control shell, not the lives held in containment.');
    else if(['intake_drone','gallery_sentinel','warden'].includes(id))say('Lyra',id==='warden'?'We break the control shell. The auxiliary feed protects whatever is inside. Cinder cracks its armor; guard both heroes after it charges.':id==='intake_drone'?'One drone is holding the service approach. Lightning unravels its ward. Choose Arc bolt, then the drone.':'That sentinel’s heavy shell is weak to fire. Guard restores MP; a med capsule can revive a fallen ally.',[[id==='warden'?'Disable the control shell':'Face the sentry',()=>{api.close();api.battle(id);}],['Prepare first.',api.close]]);
    else if(id==='tram'||id==='ferry')api.transit(id);
    else {const route=api.route(id);if(route.reason)say(done('lyra_joined')?'Lyra':'Kai',route.reason);else say(done('lyra_joined')?'Lyra':'Kai',`Take the route to ${api.areaName(route.area)}?`,[[`Travel to ${api.areaName(route.area)}`,()=>{api.close();api.travel(route);}],['Stay here.',api.close]]);}
  }
  interact.cancel=director.cancel;return interact;
}
