// Pure, versioned technology catalogue. Shared verbatim with the save service.
export const BRANCHES={
 ballistics:{name:'Ballistics',subtitle:'Punch through the armada',color:'#e9ba7c',icon:'rail'},
 energy:{name:'Exotic energy',subtitle:'Bend the battlefield',color:'#bf9dff',icon:'tesla'},
 autonomy:{name:'Autonomous systems',subtitle:'Build a fleet within a fleet',color:'#79ded0',icon:'drones'},
 engineering:{name:'Station engineering',subtitle:'Make the last line last',color:'#8ebcff',icon:'shield'},
};
const node=(id,branch,name,description,cost,seconds,requires,col,row,icon,weapon=null)=>({id,branch,name,description,cost,duration:seconds*1000,requires,col,row,icon,weapon});
export const TECHNOLOGIES=[
 node('magnetics','ballistics','Magnetic engineering','Pulse, flak, rail and siege weapons deal 8% more damage.',60,20,[],0,1,'magnet'),
 node('rail','ballistics','Railgun blueprint','Unlock the railgun: long-range, armor-piercing shots hit every ship along the firing line.',100,35,['magnetics'],1,0,'rail','rail'),
 node('missile','ballistics','Guided warheads','Unlock homing missile pods. Warheads track moving targets and explode on impact.',90,30,['magnetics'],1,2,'missile','missile'),
 node('accelerators','ballistics','Superconducting rails','Railguns and siege lances deal 25% more damage.',160,50,['rail'],2,0,'accelerator'),
 node('airburst','ballistics','Airburst calculus','All explosive weapons gain 20% blast radius.',140,45,['missile'],2,2,'blast'),
 node('siege','ballistics','Siege lance','Unlock a heavy rail battery with extreme reach and devastating piercing shots.',220,70,['accelerators','airburst'],3,0,'siege','siege'),
 node('plasma','ballistics','Plasma mortar','Unlock mortars that leave burning plasma pools. Ships take damage while crossing them.',180,60,['airburst'],3,2,'plasma','plasma'),
 node('kinetic_mastery','ballistics','Kinetic supremacy','Pulse, flak, rail and siege weapons fire 15% faster.',300,100,['siege','plasma'],4,1,'magnet'),
 node('artillery','ballistics','Orbital artillery','Unlock a long-range battery with an enormous blast. Slow reload, exceptional crowd damage.',420,130,['kinetic_mastery'],5,1,'artillery','artillery'),
 node('capacitors','energy','Exotic capacitors','Energy weapons deal 25% extra damage to shields.',60,20,[],0,1,'reactor'),
 node('cryo','energy','Cryogenic array','Unlock cryo turrets. Frost charges slow groups of ships by 60%.',90,30,['capacitors'],1,0,'cryo','cryo'),
 node('tesla','energy','Chain lightning','Unlock Tesla generators. Arcs jump between four nearby enemies and bypass armor.',110,35,['capacitors'],1,2,'tesla','tesla'),
 node('absolute_zero','energy','Absolute zero','Cryo and gravity effects slow ships by 75% and last longer.',140,45,['cryo'],2,0,'cryo'),
 node('conductors','energy','Arc propagation','Tesla arcs jump to two additional enemies with less damage lost at each jump.',150,45,['tesla'],2,2,'chain'),
 node('beam','energy','Prism lance','Unlock a sustained energy lance that ignores armor and burns through shields.',180,55,['cryo','tesla'],3,0,'beam','beam'),
 node('gravity','energy','Gravity well','Unlock gravity projectors. Persistent wells pull ships together, slow them and deal damage.',220,70,['absolute_zero','conductors'],3,2,'gravity','gravity'),
 node('resonance','energy','Harmonic resonance','Prism, Tesla, plasma and gravity weapons deal 20% more damage.',260,90,['beam'],4,0,'resonance'),
 node('zero_point','energy','Zero-point reactor','Energy weapons fire 15% faster. Gain a second EMP Surge charge each wave.',420,130,['resonance','gravity'],5,1,'reactor'),
 node('robotics','autonomy','Combat robotics','Drone fighters deal 10% more damage. Establishes autonomous weapons research.',60,20,[],0,1,'chip'),
 node('drones','autonomy','Drone hangar','Unlock hangars launching two reusable fighters. Drones pursue targets and fire independently.',100,35,['robotics'],1,0,'drones','drones'),
 node('interceptor','autonomy','Point defense','Unlock interceptors that destroy incoming enemy shots, then attack nearby ships.',100,30,['robotics'],1,2,'interceptor','interceptor'),
 node('swarm','autonomy','Swarm protocols','Each drone hangar deploys an additional fighter.',160,50,['drones'],2,0,'swarm'),
 node('predictive','autonomy','Predictive targeting','Every offensive turret gains 35 targeting range.',180,55,['drones','interceptor'],2,2,'target'),
 node('hive','autonomy','Distributed intelligence','Fighters deal 30% more damage and fire 10% faster.',240,80,['swarm','predictive'],3,0,'chip'),
 node('nanites','autonomy','Nanite repair bay','Unlock repair bays that restore station hull throughout combat. Repairs cannot exceed maximum hull.',140,45,['interceptor'],3,2,'nanites','nanites'),
 node('reclaim','autonomy','Salvage automata','Recover 12% more credits from destroyed enemies.',220,70,['nanites'],4,2,'salvage'),
 node('machine_intellect','autonomy','Machine intellect','Research runs 35% faster. Each hangar gains one more fighter.',400,120,['hive','reclaim'],5,1,'brain'),
 node('fabrication','engineering','Field fabrication','Dockside hull repairs cost 15% less.',60,20,[],0,1,'hull'),
 node('armor','engineering','Layered armor','Reduce incoming hull damage by 15%.',100,30,['fabrication'],1,0,'shield'),
 node('logistics','engineering','Modular logistics','New hull sections cost 20% less.',100,35,['fabrication'],1,2,'hull'),
 node('repair_matrix','engineering','Recovery matrix','Restore 20 hull after every cleared wave.',170,50,['armor'],2,0,'nanites'),
 node('lab','engineering','Parallel processors','Research runs 25% faster. Stacks with Machine intellect.',180,50,['logistics'],2,2,'lab'),
 node('barrier','engineering','Aegis barrier','Begin each wave with a barrier that absorbs 80 hull damage.',230,80,['repair_matrix','armor'],3,0,'shield'),
 node('supply','engineering','Automated foundry','Mounting new turrets costs 10% less. Salvage refunds reflect the discount.',180,55,['logistics'],3,2,'supply'),
 node('overcharge','engineering','Surge capacitors','EMP Surge lasts 9 seconds and boosts fire rate by 90%.',260,90,['lab','supply'],4,2,'overcharge'),
 node('citadel','engineering','Planetary citadel','Reduce incoming hull damage by 25% total. Restore 8% planet shield after each wave.',420,130,['barrier','overcharge'],5,1,'citadel'),
];
// Append-only expansion: historical prerequisites, durations and prices stay valid.
export const ADVANCED_TECHNOLOGIES=[
 node('flechettes','ballistics','Flechette sabots','Pulse cannon rounds punch through their first target and can hit one additional ship.',110,35,['magnetics'],2,3,'penetrator'),
 node('shrapnel','ballistics','Fragmentation warheads','Missile and artillery impacts release three forward-flying fragments, each dealing 25% of the warhead damage.',190,60,['missile','airburst'],3,3,'fragments'),
 node('crossfire','ballistics','Linked fire control','A pulse, flak, rail or siege turret touching another kinetic turret fires 20% faster. The bonus does not stack.',240,75,['flechettes','accelerators'],4,3,'link'),
 node('breach','ballistics','Armor fracture','Rail and siege hits strip 25 percentage points of armor for 4 seconds, opening targets to other batteries.',280,85,['siege'],5,0,'fracture'),
 node('execution','ballistics','Execution solutions','Rail and siege lances deal 50% more damage to ships below 30% hull, including capital ships.',390,110,['artillery','breach'],6,0,'execution'),
 node('echo_shells','ballistics','Echo detonators','Every fourth flak, missile or artillery impact leaves a second explosion after 0.45 seconds: 45% damage at 60% blast radius.',360,100,['kinetic_mastery','shrapnel'],6,3,'echo'),
 node('ionization','energy','Ion suppression','Tesla hits jam enemy weapons and charged attacks for 0.8 seconds. Movement continues.',120,35,['tesla'],2,3,'jam'),
 node('brittle','energy','Cryo embrittlement','Slowed enemies take 25% extra damage from pulse, flak, rail and siege weapons. Build frost-and-ballistics combinations.',150,50,['absolute_zero'],3,3,'brittle'),
 node('prism_split','energy','Prismatic reflections','Prism lances reflect 35% of their damage into one additional target within 120 units of the original hit.',240,75,['beam','conductors'],4,2,'prism'),
 node('singularity','energy','Event horizon','Gravity wells implode when they expire, dealing three times their field damage to every ship still inside.',300,95,['gravity','resonance'],5,3,'collapse'),
 node('chain_reaction','energy','Shield cascade','Breaking an enemy shield discharges 35 lightning damage into up to two nearby ships. These secondary arcs cannot cascade again.',390,110,['zero_point','ionization'],6,0,'cascade'),
 node('corona','energy','Reactor corona','Each EMP Surge adds four aftershocks, one per second, dealing 24 armor-piercing damage to every enemy. Repeated activations refresh the four pulses.',390,110,['zero_point','brittle'],6,3,'corona'),
 node('scouts','autonomy','Spectral scouts','Drone fighters reveal cloaked Wraiths within 90 units for one second. Revealed ships become valid turret targets.',120,35,['drones'],2,3,'scan'),
 node('wings','autonomy','Twin-wing fighters','Each drone fires two guided rounds at 65% damage apiece instead of a single shot.',190,60,['swarm'],3,3,'wings'),
 node('capacitor_harvest','autonomy','Energy reclamation','Intercepted hostile projectiles restore 2 barrier points. Without Aegis research, the new barrier holds up to 40 points.',210,65,['interceptor','predictive'],4,0,'harvest'),
 node('repair_drones','autonomy','Maintenance flights','Fighters with no enemy in hangar range repair 1 hull every 2 seconds. They cannot revive a destroyed station.',240,70,['nanites','swarm'],4,3,'repair_drone'),
 node('coordinated','autonomy','Hunter designation','Drone hits mark ships for 3 seconds. Marked ships take 15% more damage from other weapons.',360,100,['machine_intellect','scouts'],6,0,'mark'),
 node('uplink','autonomy','Tactical uplink','Destroy 24 enemies in one wave to earn one additional EMP Surge charge. Can trigger only once per wave.',360,100,['machine_intellect','capacitor_harvest'],6,3,'uplink'),
 node('bulkheads','engineering','Reactive bulkheads','After barriers and armor, a single hit can remove no more than 45 station hull.',130,40,['armor'],2,3,'bulkhead'),
 node('coolant','engineering','Nanofluid cooling','Offensive turrets touching a nanite repair bay fire 15% faster. Requires both engineering and autonomous repair research.',190,60,['lab','nanites'],3,3,'coolant'),
 node('barrier_regen','engineering','Shield harmonics','After 4 seconds without a hull or barrier hit, regenerate 6 barrier points per second up to full capacity.',260,80,['barrier'],4,0,'recharge'),
 node('overflow','engineering','Nanite overflow','Nanite bays keep working at full hull, redirecting unused healing into the station barrier. Requires autonomous nanite research.',300,95,['barrier_regen','nanites'],5,0,'overflow'),
 node('phoenix','engineering','Phoenix protocol','Once per wave, a fatal hull hit restores 20% maximum hull and clears hostile projectiles. Does not prevent a planet breach.',400,120,['citadel','bulkheads'],6,0,'phoenix'),
 node('sanctuary','engineering','Sanctuary veil','Negate the first damage event to the planet each wave, whether caused by a ship, mine or projectile.',380,110,['citadel','coolant'],6,3,'sanctuary'),
];
export const ADVANCED_IDS=ADVANCED_TECHNOLOGIES.map(t=>t.id);
TECHNOLOGIES.push(...ADVANCED_TECHNOLOGIES.map(t=>({...t,advanced:true})));
export const THERMAL_TECHNOLOGIES=[
 node('heat_sinks','ballistics','Vented barrel jackets','Overdrive builds heat 20% more slowly. Brief bursts remain safer, but prolonged use can still destroy weapons.',120,35,['magnetics'],2,4,'heat_sink'),
 node('refractory','ballistics','Refractory chambers','Halve the ignition hazard of overheated weapons. Does not prevent fires or remove heat.',250,70,['heat_sinks','airburst'],4,4,'fire_shield'),
 node('boost_couplers','energy','Overdrive couplers','Toggleable Overdrive fires weapons 65% faster instead of 50%. Heat and fire risk still apply.',170,50,['capacitors'],2,4,'overcharge'),
 node('thermal_recovery','energy','Radiative recovery','Weapons cool 40% faster after Overdrive is switched off. Cooling arrays remain independent.',280,80,['boost_couplers','absolute_zero'],4,4,'radiator'),
 node('cooler','autonomy','Fire suppression array','Unlock a turret that sprays coolant onto nearby hot weapons and extinguishes fires. Higher mount levels cool more targets.',110,30,['robotics'],2,4,'cooler','cooler'),
 node('suppression','autonomy','Smart suppressant foam','Suppression arrays reach 35 units farther, cool 25% faster and spray one additional target.',230,65,['cooler','predictive'],4,4,'foam'),
 node('thermal_buffer','engineering','Thermal reservoirs','Delay the first visible heat buildup from 2.5 to 4 seconds. Switching off briefly does not reset accumulated heat.',100,30,['fabrication'],2,4,'reservoir'),
 node('firebreaks','engineering','Fireproof bulkheads','Halve burning-turret explosion hazard and reduce burnout damage to station hull from 20 to 10. Destroyed guns still need replacement.',260,75,['thermal_buffer','armor'],4,4,'fire_shield'),
];
export const THERMAL_IDS=THERMAL_TECHNOLOGIES.map(t=>t.id);
TECHNOLOGIES.push(...THERMAL_TECHNOLOGIES.map(t=>({...t,thermal:true})));
export const SUPPORT_TECHNOLOGIES=[
 node('wing_dispatch','autonomy','Valkyrie flight','Summon three independent fighters with 60 hull each. They fight until destroyed or recalled at docking; no respawns. 110s combat cooldown carries between waves.',180,50,['drones'],3,5,'support_wing'),
 node('wing_armor','autonomy','Armored auxiliaries','Valkyrie fighters gain 50% hull. Hostile fire and collisions can still destroy them.',270,75,['wing_dispatch','scouts'],5,5,'wing_armor'),
 node('wing_ace','autonomy','Ace flight command','Deploy four fighters with stronger guns. Reduce flight cooldown to 90s; surviving fighters must return or die before another launch.',400,110,['wing_armor','hive'],6,5,'wing_ace'),
 node('repair_dispatch','engineering','Emergency repair crew','Deploy two service drones for 10s. They cool and extinguish hot weapons, clear jams and restore up to 90 hull. 105s combat cooldown carries between waves.',180,55,['repair_matrix'],3,5,'support_repair'),
 node('repair_teams','engineering','Rapid response teams','Service drones work for 12s, cool faster and can restore up to 140 hull. Requires autonomous nanite technology.',280,80,['repair_dispatch','nanites'],5,5,'repair_team'),
 node('repair_salvage','engineering','Battlefield reconstruction','Each crew deployment can rebuild one turret burned out in this wave at level 1 after 3s of work. Reduce crew cooldown to 90s.',420,110,['repair_teams','supply'],6,5,'rebuild'),
 node('shield_dispatch','energy','Bulwark projector','Summon a shield generator for 8s, absorbing up to 180 incoming station damage. The planet and helper drones remain exposed. 90s combat cooldown carries between waves.',190,55,['cryo','tesla'],3,5,'support_shield'),
 node('shield_capacity','energy','Fortress capacitors','The summoned shield absorbs up to 270 damage and lasts 11s. It cannot stack with another summoned shield.',290,85,['shield_dispatch','resonance'],5,5,'shield_capacity'),
 node('shield_relay','energy','Emergency relay lattice','The generator lasts up to 12s and recharges in 75s. Its damage capacity remains finite.',410,110,['shield_capacity','zero_point'],6,5,'shield_relay'),
];
export const SUPPORT_IDS=SUPPORT_TECHNOLOGIES.map(t=>t.id);
TECHNOLOGIES.push(...SUPPORT_TECHNOLOGIES.map(t=>({...t,support:true})));
export const COLOSSAL_TECHNOLOGIES=[
 node('heavy_frames','engineering','Capital hardpoints','Engineer joined weapon platforms. Large weapons occupy a complete square of empty hull; the command core cannot be covered.',240,70,['logistics','armor'],5,6,'bulkhead'),
 node('helix','ballistics','Helix accelerator','Unlock a 2×2 twin particle accelerator: 540 base DPS, split across two targets or focused onto one. Requires four empty hull sections.',360,100,['siege','heavy_frames'],6,6,'helix','helix'),
 node('tempest','energy','Tempest cathedral','Unlock a 2×2 storm engine: 550 base DPS before arcs leap through seven ships. Lightning bypasses armor.',380,105,['conductors','resonance','heavy_frames'],6,6,'tempest','tempest'),
 node('hiveforge','autonomy','Hiveforge carrier','Unlock a 2×2 carrier launching six reusable gunships: 540 combined base DPS before fighter research.',400,110,['hive','heavy_frames'],6,6,'hiveforge','hiveforge'),
 node('capital_capacitors','energy','Capital capacitors','All multi-section weapons deal 15% more damage. Large platforms still overheat as one weapon.',480,130,['tempest','helix'],7,6,'reactor'),
 node('siege_foundry','engineering','Titan foundry','Engineer 3×3 superweapons. Plan nine empty connected hull sections; upgrading and salvaging applies to the entire installation.',500,135,['heavy_frames','supply','helix'],7,6,'supply'),
 node('starfall','ballistics','Starfall arsenal','Unlock a 3×3 arsenal launching five independently guided antimatter warheads per salvo. 1,320 base DPS plus wide explosions.',620,155,['artillery','siege_foundry'],8,5,'starfall','starfall'),
 node('riftsun','energy','Riftsun engine','Unlock a 3×3 singularity engine. Implodes a target area, draws survivors into a burning gravity well. 1,400 direct base DPS plus residual damage.',650,165,['singularity','siege_foundry'],8,6,'riftsun','riftsun'),
 node('capital_feed','autonomy','Distributed loading','Multi-section weapons fire 12% faster, including Hiveforge gunships. Stacks with other weapon and Overdrive research.',560,140,['hiveforge','machine_intellect'],7,6,'uplink'),
 node('stellar_containment','engineering','Stellar containment','Contain an artificial star. Unlock the final research path; requires both Titan weapon disciplines and a zero-point reactor.',900,210,['starfall','riftsun','zero_point'],9,6,'citadel'),
 node('dawnstar','energy','Dawnstar annihilator','The ultimate 4×4 weapon. Charges a stellar lance, then cuts a broad corridor through ships and hostile fire. 3,600 base DPS. Sixteen empty hull sections; one per station.',1600,300,['stellar_containment','capital_capacitors','capital_feed'],10,6,'dawnstar','dawnstar'),
];
export const COLOSSAL_IDS=COLOSSAL_TECHNOLOGIES.map(t=>t.id);
TECHNOLOGIES.push(...COLOSSAL_TECHNOLOGIES.map(t=>({...t,colossal:true})));
export const TECH=Object.fromEntries(TECHNOLOGIES.map(t=>[t.id,t]));
export const emptyResearch=()=>({completed:[],active:null});
export const unlockedWeapons=research=>['pulse','flak',...TECHNOLOGIES.filter(t=>t.weapon&&research.completed.includes(t.id)).map(t=>t.weapon)];
export const hasTech=(run,id)=>!!run?.research?.completed.includes(id);
export const researchRate=run=>1+(hasTech(run,'lab')?.25:0)+(hasTech(run,'machine_intellect')?.35:0);
export function technologyState(run,id){const t=Object.hasOwn(TECH,id)?TECH[id]:null;if(!t)return 'locked';if(hasTech(run,id))return 'complete';if(run?.research?.active?.id===id)return 'active';return t.requires.every(p=>hasTech(run,p))?'available':'locked';}
export function beginResearch(run,id){const t=Object.hasOwn(TECH,id)?TECH[id]:null;if(!['dock','battle'].includes(run.status))return {ok:false,message:'Research is available in the shipyard or during a wave.'};if(run.research.active)return {ok:false,message:'One project at a time. Finish or cancel the active project.'};if(!t||technologyState(run,id)!=='available')return {ok:false,message:'Complete the connected prerequisites first.'};if(run.credits<t.cost)return {ok:false,message:`Need ${t.cost-run.credits} more credits.`};run.credits-=t.cost;run.research.active={id,remaining:t.duration};return {ok:true,message:`${t.name} started. Research advances during combat.`};}
export function cancelResearch(run){if(!['dock','battle'].includes(run.status)||!run.research.active)return {ok:false,message:'No active project to cancel.'};const t=TECH[run.research.active.id];run.credits=Math.min(999999,run.credits+t.cost);run.research.active=null;return {ok:true,message:'Project canceled. Credits refunded; elapsed research discarded.'};}
export function advanceResearch(run,seconds){const job=run.research?.active;if(!job||seconds<=0)return null;job.remaining=Math.max(0,job.remaining-Math.round(seconds*1000*researchRate(run)));if(job.remaining)return null;run.research.completed.push(job.id);run.research.active=null;run.unlocked=unlockedWeapons(run.research);return job.id;}
export function researchFromLegacy(unlocked){const completed=new Set();function learn(id){if(completed.has(id))return;for(const p of TECH[id].requires)learn(p);completed.add(id);}for(const type of unlocked)if(TECH[type]?.weapon)learn(type);return {completed:[...completed],active:null};}
