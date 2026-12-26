const tone=(freq,length,gain,type='sine',slide=0,delay=0)=>({freq,length,gain,type,slide,delay});
const air=(length,gain,filter=1800,delay=0)=>({noise:true,length,gain,filter,delay});
export const WEAPON_CUES={
 helix:[tone(680,.38,.28,'sawtooth',1800),tone(1340,.32,.17,'triangle',370),tone(95,.4,.35,'sine',45)],
 tempest:[air(.32,.35,3200),tone(1700,.24,.26,'sawtooth',75),tone(60,.5,.4,'sine',32),air(.16,.16,5800,.14)],
 hiveforge:[tone(820,.1,.19,'triangle',170),tone(1640,.08,.12,'sine',420,.04),air(.12,.12,1800)],
 starfall:[air(.6,.4,700),tone(80,.65,.5,'sine',27),tone(450,.35,.2,'sawtooth',1200),air(.35,.17,2600,.16)],
 riftsun:[tone(42,1.2,.55,'sine',100),tone(185,.8,.22,'triangle',36),air(.55,.2,450),tone(920,.45,.12,'sine',75,.2)],
 dawnstar:[tone(48,1.5,.65,'sine',24),tone(440,1,.25,'sawtooth',1600),air(1.1,.32,1800),tone(1760,.8,.12,'triangle',220,.18)],
 pulse:[tone(1100,.075,.26,'triangle',260),tone(180,.06,.13,'sine',60)],
 flak:[air(.13,.36,2100),tone(150,.16,.38,'triangle',40)],
 rail:[tone(2600,.16,.25,'sawtooth',230),tone(85,.25,.55,'sine',28),air(.09,.2,4200)],
 cryo:[tone(1700,.4,.16,'sine',2100),tone(2400,.25,.12,'sine',1900,.06),air(.24,.1,6300)],
 missile:[air(.42,.32,900),tone(110,.34,.3,'triangle',320)],
 beam:[tone(420,.34,.28,'sine',700),tone(842,.28,.12,'triangle',1400)],
 drones:[tone(1450,.045,.14,'triangle',630),tone(1950,.045,.1,'sine',900,.055)],
 tesla:[air(.08,.2,3800),tone(2200,.08,.22,'sawtooth',140),tone(1700,.09,.16,'triangle',260,.06),air(.08,.12,2200,.1)],
 siege:[tone(75,.65,.65,'sine',25),air(.42,.38,500),tone(900,.2,.16,'triangle',80)],
 plasma:[tone(160,.45,.32,'sawtooth',450),tone(230,.5,.2,'sine',90),air(.22,.15,900)],
 gravity:[tone(55,.8,.42,'sine',95),tone(112,.6,.17,'triangle',42),tone(400,.4,.1,'sine',100)],
 interceptor:[tone(2300,.055,.2,'triangle',950),air(.035,.12,6200)],
 nanites:[tone(1046,.22,.13,'sine'),tone(1568,.26,.1,'sine',0,.09)],
 artillery:[tone(58,.9,.6,'sine',23),air(.55,.42,650),air(.35,.15,1000,.13)],
 cooler:[air(.5,.25,4300),tone(900,.24,.08,'sine',350)],
};
const tones={field_hit:[980,.22,.3,'sine',250],field_break:[260,.5,.32,'triangle',45],field_restore:[330,.55,.22,'sine',990],summon_wing:[250,.65,.3,'triangle',1000],summon_repair:[720,.55,.24,'sine',440],summon_shield:[140,.8,.3,'sine',700],support_loss:[170,.3,.2,'sawtooth',45],rotate:[160,.7,.22,'triangle',360],jam:[980,.35,.2,'square',160],siphon:[280,.55,.25,'triangle',60],boost:[180,.35,.3,'sawtooth',620],vent:[650,.4,.2,'triangle',120],fire:[420,.35,.3,'square',180],burnout:[90,.65,.55,'sawtooth',25],extinguish:[850,.3,.2,'sine',250],charge:[260,.5,.25,'sine',850],enemy_fire:[130,.12,.17,'triangle',55],deploy:[220,.22,.18,'sine',110],phase:[65,.65,.4,'sawtooth',180],arc:[1800,.15,.24,'sawtooth',180],heavy:[90,.22,.35,'triangle',30],field:[200,.3,.24,'sine',600],shot:[880,.045,.17,'triangle',320],kill:[140,.14,.32,'sawtooth',35],damage:[75,.25,.5,'sawtooth',35],build:[350,.18,.5,'sine',700],select:[600,.06,.25,'sine',900],pulse:[130,.7,.6,'sawtooth',780],lost:[180,1.1,.6,'triangle',40],complete:[523,.5,.5,'sine',1046],boss:[80,.6,.5,'sawtooth',30],danger:[740,.18,.16,'sine',550]};
export const CRITICAL_CUES=new Set(['field_break','field_restore','weapon_dawnstar','boss','charge','damage','fire','burnout','lost','pulse','danger','complete','summon_wing','summon_repair','summon_shield']);
export function effectNotes(name,variant=0){
 let notes;if(name.startsWith('weapon_')&&Object.hasOwn(WEAPON_CUES,name.slice(7)))notes=WEAPON_CUES[name.slice(7)];
 else if(Object.hasOwn(tones,name)){notes=[tone(...tones[name])];
  if(['kill','damage','burnout','boss'].includes(name))notes.push(air(name==='kill'?.18:.5,name==='kill'?.18:.28,name==='damage'?800:450));
  if(['vent','extinguish','rotate','summon_wing'].includes(name))notes.push(air(.48,.18,1800));
  if(name==='summon_repair')notes.push(tone(1046,.35,.16,'sine',0,.12),tone(1318,.4,.13,'sine',0,.25));
  if(name==='summon_shield'||name==='pulse')notes.push(tone(65,.8,.3,'sine',130),tone(1046,.6,.12,'sine',1568,.15));
  if(name==='field_hit')notes.push(tone(1480,.15,.13,'triangle',420));
  if(name==='field_break')notes.push(air(.35,.23,2800),tone(75,.4,.22,'sine',30));
  if(name==='field_restore')notes.push(tone(660,.5,.16,'sine',1320,.08),tone(990,.5,.12,'sine',1980,.16));
  if(name==='complete')for(let i=1;i<4;i++)notes.push(tone([659,784,1046][i-1],.5,.35,'sine',0,i*.12));
  if(name==='danger')notes.push(tone(740,.18,.14,'sine',550,.25));
 }
 if(!notes)return [];
 const pitch=name==='kill'||name==='enemy_fire'||name.startsWith('weapon_')?[.97,1.02,.99,1.04][variant%4]:1;
 return notes.map(n=>({...n,freq:n.freq?n.freq*pitch:undefined,slide:n.slide?n.slide*pitch:0}));
}
export function cueInterval(name){return ({field_hit:.08,field_break:.4,field_restore:.5,weapon_pulse:.09,weapon_drones:.13,weapon_interceptor:.15,weapon_nanites:.6,weapon_cooler:.65,weapon_beam:.22,weapon_gravity:.35,weapon_artillery:.3,shot:.12,arc:.15,heavy:.18,field:.2,charge:.8,enemy_fire:.3,deploy:.5,phase:1,kill:.1,damage:.3,danger:8}[name])||(name.startsWith('weapon_')?.15:.06);}
