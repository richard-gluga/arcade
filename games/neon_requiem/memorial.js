// Optional local records: no extraction, personal resolution or main-route gate.
export function createMemorial(api){
  const p=()=>api.profile(),done=id=>p().journey.events.includes(id),cleared=()=>p().journey.encounters.includes('memorial_keeper');
  let serial=0;
  const cancel=()=>{serial++;};
  const actors={Kai:['RIFTBLADE',0],Lyra:['SPELL ENGINEER',2],Pell:['RETIRED CONDUCTOR',11],Reader:['ISOLATED LOCAL READER',null],Recording:['FIXED RECORDING · NOT A LIVING WITNESS',null]};
  function say(who,text,choices=[['Continue',api.close]]){const ticket=++serial,epoch=api.epoch();api.say(who,...actors[who],text,choices.map(([label,fn])=>[label,()=>{if(ticket===serial&&epoch===api.epoch()&&api.canAct())fn();}]));}
  function scene(lines,choices){let index=0;const show=()=>say(...lines[index],index===lines.length-1?choices:[['Continue',()=>{index++;show();}],['Skip to the next choice',()=>{index=lines.length-1;show();}]]);show();}
  const leave=['Leave this for later',api.close];
  const record=(id,message)=>()=>{if(api.commit({type:'event',id})){api.close();api.toast(message);}};
  function lead(){
    say('Pell',done('memorial_complete')?'The old line is on the public map now. Copies of the transfer tags sit beside the passenger names. A record can be open without its machinery running.':'There is a service passage west of the station stairs. Freight went down there while the public board called the train empty. The local reader still has its own supply. You can inspect it without starting the line.',[
      ['Ask about the Memorial Line',()=>scene([['Pell','The tunnel leads to a closed transfer platform. Its signal keeper is a machine following an old order, not one of the people we are trying to find. There is a recovery socket before it.'],['Lyra','We already have the passenger register and transfer authorization. This detour might connect their everyday details. It cannot be the price of reaching the truth.']], [['Approach the service passage',()=>{api.close();api.approach('memorial_line');}],['Stay in Switchyard',api.close]])],
      ['Other conversations',()=>{cancel();api.base({id:'pell'});}],['Leave Pell',api.close],
    ]);
  }
  function signal(){
    if(done('memorial_signal'))return say('Reader','LOCAL TRACE RECORDED · The traction drive stays physically isolated. The platform latch is released; the return is manual. No transport, extraction or person’s shelter is connected.');
    scene([['Reader','WRITTEN SERVICE PROCEDURE · 1: isolate the traction drive. 2: read the retained local signal. 3: release the manual platform latch. The numbered instructions are complete; sound and colour carry no additional clue.'],['Lyra','The drive disconnect is already removed and locked. This reader can trace its own cable to the platform, nothing beyond it. We can preview that local circuit before recording the route.']], [['Preview the isolated reader',()=>say('Reader','PREVIEW ONLY · Local supply → retained service record → mechanical latch. Traction and extraction: DISCONNECTED. Manual return: OPEN. Confirming records the safe route; it does not replay a transfer.',[['Confirm the isolated signal trace',record('memorial_signal','Local route recorded · Memorial platform open.')],['Keep the route unrecorded',api.close]])],leave]);
  }
  function freight(){scene([
    ['Lyra','Six-month-old freight tags. The same service date as the missing train. The metal seal lists memory-cell fittings under the bland heading “diagnostic equipment.” This is a shipping copy, not the signed receiving manifest.'],
    ['Kai',done('ren_manifest')?'The supplier stamp matches Edda’s manifest and Ren’s route. Another place the paperwork hid people behind equipment names.':done('ren_route')?'Ren gave us this supplier stamp. Edda’s signed freight manifest in Brinewake is still the place to establish what he carried.':'Ren knows these service lanes. When we next visit Lantern, we can ask whether he recognizes the supplier stamp.'],
    ['Lyra',done('ren_resolution')?'His recorded handover remains his decision. This copy supports the inquiry without changing who agreed to testify.':'Knowing a route is not the same as knowing every shipment. We will ask him, and compare the independent ledger.'],
  ],[['Leave the freight desk',api.close]]);}
  function shift(){scene([
    ['Kai','A rescue-unit shift tag: eleven hours, six months ago. My unit’s mark is scratched into the edge. I recognize the way I wrote the number, not the shift itself.'],
    ['Lyra',done('kai_ledger')?'The flood-vault ledger records the diversion into detention and your later return for stranded residents. This tag places the unit on the transfer route; it neither excuses that diversion nor restores the missing memory.':'The platform service roster and the flood-vault dispatch ledger hold the actual assignments. This tag alone cannot tell us what your unit did.'],
    ['Kai',done('kai_resolution')?(p().journey.choices.kai_memory==='recover'?'Recovering my memory did not make the other records unnecessary. What I do with them now still matters.':'I chose to leave that interval sealed. The public record stays open; sealing a memory does not seal responsibility.'):'A familiar mark is not a recovered memory. I want the orders and the witnesses, even if recognition never comes.'],
  ],[['Leave the shift board',api.close]]);}
  function testimony(){const resolved=done('tamsin_resolution'),farewell=p().journey.choices.tomas_policy==='farewell';scene([
    ['Reader','SERVICE RECORDING · Six months ago. Fixed voice and matching written transcript. This reader contains no self-aware imprint.'],
    ['Recording','“If my tool roll gets through, give it to Tamsin. Tell her I kept the good wrench this time. And if they keep us here, don’t let them call it voluntary because we once said yes to a recording.”'],
    ['Kai',resolved?(farewell?'Tomas chose his farewell in the present. This older voice is a record we can keep, not a way to bring him back.':'Tomas’s independent shelter follows his present wishes and right to leave. This old request supports that right; it cannot replace a conversation with him.'):done('ending_settled')?'Tomas is in the temporary shelter he chose while waiting for Tamsin. We can use the carriage’s isolated channel to ask his present wishes. This recording cannot answer for him.':'The carriage’s isolated channel lets us ask the present imprint what he wants. These fixed words are not permission to decide for him.'],
    ['Lyra','The original passenger evidence remains on the main line. We can bring this small part of his life into the record without making it the only way anyone learns what happened.'],
  ],[['Leave the recording',api.close]]);}
  function relic(){
    if(done('memorial_complete'))return say('Lyra','The copies are recorded, and the passenger’s charm is already in our equipment list. It is a shared choice: +20 starting Resonance, −2 physical damage for both of us. The two ether cells were supplied once. Nothing here rewrites our personal decisions or earlier district preparation.');
    if(!cleared())return say('Lyra','The keeper’s control lock still protects this case. Read the local records and use the free recovery socket before approaching it. We can leave the line at any time.');
    scene([
      ['Reader','TRANSFER CASE · Freight tags, rescue-shift notation and the fixed passenger transcript. Service inventory: one spare conductor charm and two ether cells, released to whoever safely decommissions this control lock. Personal belongings remain for their families.'],
      ['Kai','A spare service token, not Tomas’s engraved keepsake. We copy the records and leave the belongings in place.'],
      ['Lyra','The charm can start encounters with 20 extra Resonance, but its damping reduces both our physical damage by 2. We can choose it in the journal or keep our current equipment. These copies corroborate the main records; they settle nobody’s personal choice for them.'],
    ],[['Record the line and accept the passenger’s charm',record('memorial_complete','Memorial Line recorded · Passenger’s charm available · Two ether cells.')],leave]);
  }
  function interact(point){cancel();
    if(p().area==='switchyard'&&point.id==='pell'&&done('tram_restored')){lead();return true;}
    if(!p().area.startsWith('memorial_'))return false;
    if(point.id==='memorial_reader')signal();
    else if(point.id==='freight_tags')freight();else if(point.id==='shift_board')shift();else if(point.id==='passenger_record')testimony();else if(point.id==='passenger_case')relic();
    else if(point.id==='memorial_recovery')say('Reader','Independent service socket · Free HP and MP recovery. It cannot power the old traction or extraction circuit.',[['Restore HP & MP · Free',()=>{api.recover();api.close();api.toast('Party restored · HP and MP fully recovered.');}],['Leave the socket',api.close]]);
    else if(point.id==='memorial_keeper'){
      if(cleared())say('Lyra','The keeper’s old control routine is disabled. The passenger case is accessible; no shelter or living witness was disconnected.');
      else say('Lyra','The keeper is a nonliving machine. Fire leaves its coils weak to lightning; lightning leaves them weak to fire. Read the current weakness after every spell. Its charged sweep targets both of us: Interrupt it, or Guard both heroes. Recovery and the manual return stay behind us.',[['Face the Memorial Keeper',()=>{api.close();api.battle('memorial_keeper');}],['Prepare first',api.close]]);
    }else return false;return true;
  }
  interact.cancel=cancel;return interact;
}
