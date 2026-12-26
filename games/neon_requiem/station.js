// Station exploration. Reading is temporary until an explicit evidence review;
// accepted puzzles, encounters and story events use the canonical save adapter.
export const SIGNAL_LABELS=[['Departure bridge',['Local','Processing spur','Depot']],['Platform diverter',['Local','Depot','Platform Nine']],['Return feed',['Hold','Loop','Release']]];
export const CARRIAGE_OBJECTS={
  lunch_tin:{name:'Lunch tin & shift ticket',lines:[['Kai','A lunch tin. Someone wrapped the handle in cloth so it wouldn’t wake the carriage when they opened it. The shift ticket says Nara Vale, municipal electrician.'],['Recording','“If we’re late, tell my sister I kept the bread warm.” The same words repeat, with the same small cough.'],['Lyra','A fixed recording. It can tell us what someone said then; it cannot answer us now. Nara expected an ordinary journey home.']]},
  punch_register:{name:'Ticket punch register',lines:[['Kai','Twenty-three boarding punches. The clerk signed every count. Tomas Rell, transport controls; Nara Vale, electrician; Odo Marr, night cleaner. Twenty more names beneath them.'],['Lyra','The service description says empty stock. The physical counter says twenty-three people. We copy the full register, not just the names we recognize.']]},
  transfer_sleeve:{name:'Transfer sleeve',lines:[['Lyra','Destination: Emergency Memory Processing, lower intake. “Retain occupied transfer. Public movement class: EMPTY STOCK. Do not amend passenger notices.”'],['Kai','They didn’t lose the train. They hid where it went.'],['Lyra','This facility remained active after the Silence. The reactor’s public closure concealed its occupied circuits. But this transfer is dated six months ago, not thirty years.'],['Kai','The authorization number points to the municipal records office in Brinewake. We need the original order, not another corrected summary.']]},
};
export function createStation(api){
  const p=()=>api.profile(),done=id=>p().journey.events.includes(id),cleared=id=>p().journey.encounters.includes(id);
  let serial=0,reviewEpoch=null,observed=new Set();
  const resetReview=()=>{observed.clear();reviewEpoch=api.epoch();};
  const cancel=()=>serial++;
  const actors={Kai:['RIFTBLADE',0],Lyra:['SPELL ENGINEER',2],Recording:['FIXED PASSENGER ECHO',null],Station:['SIGNAL CONTROL',null]};
  function say(who,text,choices=[['Continue',api.close]]){
    const ticket=++serial,epoch=api.epoch();api.say(who,...(actors[who]??['',null]),text,choices.map(([label,fn])=>[label,()=>{if(ticket===serial&&epoch===api.epoch()&&api.canAct())fn();}]));
  }
  function scene(lines,choices){let index=0;const show=()=>say(...lines[index],index===lines.length-1?choices:[['Continue',()=>{index++;show();}],['Skip to the next choice',()=>{index=lines.length-1;show();}]]);show();}
  const record=(id,next=api.close)=>()=>{if(api.commit({type:'event',id}))next();};
  const recovery=()=>{api.recover();api.close();api.toast('Party restored · HP and MP fully recovered.');};
  const diagram=()=>scene([
    ['Station','WRITTEN SIGNAL GUIDE · Departure bridge: Local / Processing spur / Depot. The left branch on this diagram is Processing spur, matching Pell’s rear-lamp observation.'],
    ['Recording','Retained announcement: “Service nine, 21:10, Platform Nine.” Correction: “Empty stock movement.” The written spool preserves both calls.'],
    ['Station','Maintenance instruction: HOLD the return feed while the occupied carriage is parked. Correct route: Processing spur → Platform Nine → Hold. Sound and lamp colour are not needed to set it.'],
  ],[['Review the selectors',selectors],['Close the guide',api.close]]);
  function selectors(){
    const values=p().journey.puzzles.signals,description=SIGNAL_LABELS.map(([label,states],i)=>label+': '+states[values[i]]).join(' · ');
    say('Station',description+'. Select each lever, then confirm the route. Manual stairs always remain open.',[
      ...SIGNAL_LABELS.map(([label,states],i)=>[label+' · '+states[values[i]],()=>say('Station','Set '+label.toLowerCase()+'. This setting saves immediately; it does not confirm the route.',states.map((name,value)=>[name,()=>{const next=[...p().journey.puzzles.signals];next[i]=value;api.commit({type:'puzzle',id:'signals',value:next});selectors();}]).concat([['Back to the selectors',selectors]]))]),
      ['Review the written guide',diagram],
      [done('route_reconstructed')?'Route already recorded':'Confirm the reconstructed route',()=>{
        if(done('route_reconstructed'))return say('Lyra','We have recorded the route. Later lever changes cannot erase that evidence or close our manual return.');
        if(!cleared('signal_sentry'))return say('Lyra','The signal sentry is still guarding the relay. Disable its control routine before committing this route. Lightning breaks its ward.');
        if(p().journey.puzzles.signals.join(',')!=='1,2,0')return say('Station','The route does not match the retained instructions. No power was released. Review the written guide: Processing spur → Platform Nine → Hold.',[['Back to the selectors',selectors],['Close',api.close]]);
        record('route_reconstructed',()=>{api.close();api.toast('Route reconstructed · The old platform passage is open.');})();
      }],['Leave the selectors',api.close],
    ]);
  }
  function tracks(){
    const value=p().journey.puzzles.tracks;
    say('Station','Current berth: '+value.toUpperCase()+'. LOCAL reaches the disconnected town siding; DEPOT reaches an empty repair bay; NINE follows the retained passenger announcement.',[
      ...['local','depot','nine'].map(value=>['Select '+value.toUpperCase(),()=>{api.commit({type:'puzzle',id:'tracks',value});tracks();}]),
      [done('tracks_aligned')?'Replay the recorded arrival':'Align Platform Nine',()=>{
        if(done('tracks_aligned'))return arrival();
        if(!cleared('platform_sentry'))return say('Lyra','Clear the platform sentry before releasing the selector. Fire weakens its armor.');
        if(p().journey.puzzles.tracks!=='nine')return say('Station','This berth does not match the passenger record. Select NINE. The return passage remains open.',[['Back to the selector',tracks],['Close',api.close]]);
        record('tracks_aligned',arrival)();
      }],['Leave the selector',api.close],
    ]);
  }
  function arrival(){api.echo();scene([
    ['Recording','A carriage takes shape on the far rail. Warm windows slide through the dust; a fixed voice calls, “Platform Nine. Keep the aisle clear.” Then the light settles and fades.'],
    ['Kai','Did it just arrive?'],['Lyra','Its arrival did. This is a replay from six months ago. The physical coach is still parked beyond that gate. Its recorded echoes are not passengers we can question.'],
    ['Kai','Then we go aboard and find something we can check.'],
  ],[['Explore the stationary carriage',api.close]]);}
  function object(id){const item=CARRIAGE_OBJECTS[id];scene(item.lines,done('carriage_evidence')?[['Review complete',api.close]]:[['Add to the current evidence review',()=>{observed.add(id);api.close();api.toast(`Evidence review · ${observed.size}/3 objects read. Cross-reference them before leaving or reloading.`);}],['Leave this unread',api.close]]);}
  function review(){
    if(done('carriage_evidence'))return say('Lyra','Twenty-three passengers were diverted to Emergency Memory Processing. The transfer order concealed them as empty stock. Its authorization points to Brinewake’s municipal records. We copied the names and kept the originals in place.');
    const missing=Object.keys(CARRIAGE_OBJECTS).filter(id=>!observed.has(id));
    if(missing.length)return say('Lyra','Unfinished review. Still inspect: '+missing.map(id=>CARRIAGE_OBJECTS[id].name).join('; ')+'. Read all three, then record the conclusion here. Leaving the coach or reloading resets this unrecorded review.',missing.map(id=>['Approach '+CARRIAGE_OBJECTS[id].name,()=>{api.close();api.approach(id);}]).concat([['Close the review',api.close]]));
    scene([['Kai','The belongings, boarding counter and transfer sleeve agree. There were twenty-three people. Somebody ordered their journey reported as empty.'],['Lyra','We have a destination and an authorization number. It is evidence of a concealed transfer, not permission to speak for the people inside the network. Brinewake’s paper archive can tell us who signed it.'],['Kai','First we release the station’s district controls. The Conductor is guarding the bulkhead.'],['Lyra','Its control shell has no living imprint. The passengers’ separate containment line stays powered when we disable it.']], [['Record the passenger evidence','record'],['Keep reviewing','leave']].map(([label,action])=>[label,action==='record'?record('carriage_evidence'):api.close]));
  }
  function encounter(id){
    if(cleared(id))return say('Lyra','Its control routine is disabled. We can pass safely.');
    const conductor=id==='conductor';
    if(conductor&&!done('carriage_evidence'))return say('Lyra','Before touching this guardian, cross-reference the passenger evidence. We need to know which feed must stay on.');
    if(conductor&&!['signal_sentry','platform_sentry'].every(cleared))return say('Lyra','One of the station sentries still controls the return signal. Clear both before isolating the Conductor. The journal shows the route back.');
    say('Lyra',conductor?'The Conductor marks ONE hero as it charges, and changes tracks and elemental weakness. Interrupt that announced sequence with Kai for 6 MP, or guard the marked hero. Its independent containment line stays on.':id==='signal_sentry'?'Lightning breaks this sentry’s ward. Kai’s Interrupt is for announced charges; this small machine strikes normally.':'Fire weakens this sentry’s armor. Guard recovers MP, and the signal-room socket is free whenever we return.',[[conductor?'Disable the Conductor':'Face the station sentry',()=>{api.close();api.battle(id);}],['Prepare first',api.close]]);
  }
  function interact(point){
    cancel();if(reviewEpoch!==api.epoch())resetReview();const id=point.id;
    if(id==='signal_diagram')diagram();else if(id==='signals')selectors();else if(id==='track_selector')tracks();else if(CARRIAGE_OBJECTS[id])object(id);else if(id==='carriage_review')review();
    else if(['signal_sentry','platform_sentry','conductor'].includes(id))encounter(id);
    else if(id==='station_conduit')say('Station','Recovery loop · independent from track routing. Restore the party freely.',[['Restore HP & MP · Free',recovery],['Leave',api.close]]);
    else if(id==='platform_log')say('Kai','A rescue-service stamp, an eleven-hour shift and a transfer docket. The date is six months ago. We should come back once the district route is working; these might help someone recognize who was on duty.');
    else if(id==='testimony_terminal')say('Lyra','An isolated service channel, separate from these fixed recordings. An engraved token in the reserved seat could identify its speaker. The passenger evidence comes first.');
    else return false;return true;
  }
  interact.cancel=cancel;interact.resetReview=resetReview;interact.review=()=>[...observed];return interact;
}
