export const SYSTEMS = {
  reactor: { name: 'Reactor', short: 'CORE', color: '#ffc979', desc: 'Supplies the power grid. Damage reduces available output.', x: 330, y: 186, w: 116, h: 104 },
  engines: { name: 'Engines', short: 'DRIVE', color: '#70c8fa', desc: 'Controls transit speed and emergency escape charge.', x: 184, y: 186, w: 132, h: 104 },
  shields: { name: 'Shields', short: 'AEGIS', color: '#8ea8ff', desc: 'Regenerates a barrier that absorbs incoming damage.', x: 460, y: 186, w: 112, h: 104 },
  weapons: { name: 'Weapons', short: 'BATTERY', color: '#ff9b87', desc: 'Autonomous batteries engage your selected target.', x: 460, y: 60, w: 112, h: 105 },
  lab: { name: 'Laboratory', short: 'SCIENCE', color: '#bd9aff', desc: 'Generates data and advances the selected research project.', x: 330, y: 60, w: 116, h: 105 },
  sensors: { name: 'Sensors', short: 'ARRAY', color: '#76e1cc', desc: 'Reveals routes and improves anomaly expedition success.', x: 588, y: 126, w: 124, h: 108 },
  support: { name: 'Life support', short: 'HABITAT', color: '#b2df9a', desc: 'Maintains oxygen. Keep at least one power cell assigned.', x: 330, y: 312, w: 116, h: 92 },
  workshop: { name: 'Engineering', short: 'REPAIR', color: '#e7ba7f', desc: 'Engineers repair the priority system, then the most damaged system.', x: 460, y: 312, w: 112, h: 92 },
};
export const BRANCHES = [
  { id: 'engineering', name: 'Engineering', color: '#e7ba7f', symbol: '⬡', description: 'A ship that can survive anything.' },
  { id: 'propulsion', name: 'Propulsion', color: '#70c8fa', symbol: '↗', description: 'Go further. Leave danger behind.' },
  { id: 'defense', name: 'Defense', color: '#8ea8ff', symbol: '◈', description: 'Hold the line against the unknown.' },
  { id: 'arsenal', name: 'Arsenal', color: '#ff9b87', symbol: '⌁', description: 'Make first contact on your terms.' },
  { id: 'science', name: 'Science', color: '#bd9aff', symbol: '✧', description: 'Turn the impossible into an advantage.' },
  { id: 'biotics', name: 'Living technology', color: '#9fd29a', symbol: '❋', hidden: 'spore', description: 'A ship that grows and heals.' },
  { id: 'phase', name: 'Phase geometry', color: '#76e1cc', symbol: '◇', hidden: 'prism', description: 'Space is only a suggestion.' },
  { id: 'precursor', name: 'Precursor archive', color: '#ffc979', symbol: '◎', hidden: 'echo', description: 'The engineers who came before us.' },
  { id: 'gravity', name: 'Gravity engineering', color: '#ca9aff', symbol: '◉', hidden: 'gravity', description: 'Turn the weight of stars into power.' },
  { id: 'nanite', name: 'Machine ecology', color: '#63e0dc', symbol: '❖', hidden: 'nanite', description: 'A million tiny machines. One living ship.' },
];
const rows = {
  engineering: [['alloy','Composite hull','Maximum hull +45. Restore 45 hull.'],['drones','Repair drones','Repairs +60%; opens a drone bay.'],['reactor','Fusion lattice','Reactor output +4 power cells.'],['habitat','Expanded habitat','Recruit two additional crew. Ship gains a habitation wing.'],['forge','Nanoforge','Fabricates 1 alloy every 4 seconds. Hull repair costs half.']],
  propulsion: [['drive','Ion injection','Travel speed +25%.'],['scoop','Hydrogen scoop','Recover 4 fuel on each arrival.'],['evasion','Vector thrusters','Enemy accuracy −15%. Escape charge +30%.'],['warp','Fold drive','Travel speed +45%; jumps cost 2 less fuel.'],['slipstream','Slipstream engine','Emergency escape charges twice as fast.']],
  defense: [['capacitor','Shield capacitors','Maximum shields +30.'],['plating','Reactive armor','Hull damage −20%.'],['harmonics','Shield harmonics','Shield recovery +60%.'],['bulkheads','Smart bulkheads','System damage −50%.'],['bastion','Bastion field','Maximum shields +70. No shield regeneration delay.']],
  arsenal: [['lasers','Focused lasers','Battery damage +30%.'],['missiles','Missile racks','Unlock missiles: burst damage that bypasses shields.'],['tracking','Predictive tracking','Weapon accuracy +20%.'],['ion','Ion disruptors','Ion tactic drains shields and suppresses enemy weapons.'],['lance','Spinal lance','Battery damage +60%. Ship gains a visible forward lance.']],
  science: [['analysis','Spectral analysis','Data production +50%. Anomaly success +10%.'],['archives','Parallel archives','Research speed +35%.'],['cartography','Deep cartography','Reveal the entire sector and its hidden routes.'],['diplomacy','Xenolinguistics','Unlock alien negotiation and station discounts.'],['singularity','Singularity calculus','Data production +100%. Required to decode the final signal.']],
  biotics: [['graft','Living armor','Passively restore hull over time.'],['symbiosis','Symbiotic conduits','Reactor output +2; life support is twice as efficient.'],['regrowth','Regrowth chambers','Repairs are twice as fast below half hull.'],['leviathan','Leviathan carapace','Maximum hull +100 and shield capacity +40.']],
  phase: [['cloak','Phase shroud','Escape hostile encounters without taking enemy fire.'],['ghost','Ghost munitions','Battery attacks bypass half enemy shields.'],['wormhole','Wormhole anchors','Plot a course to any revealed system.'],['timefold','Temporal engineering','Research and repair speed +60%.']],
  precursor: [['memory','Memory crystal','Every discovery grants +25 bonus data.'],['zero','Zero-point core','Reactor output +6; passively regenerate fuel.'],['sentinel','Sentinel array','Weapon damage +50% against elite ships.'],['beacon','Dawn beacon','Decode the lost expedition signal; unlock the final crossing.']],
};
const frontier = [
  ['reinforce','Citadel armor','Maximum hull +70. Restore 70 hull.','engineering','drones',3],
  ['drydock','Mobile drydock','Emergency repair team cooldown reduced from 18 to 9 seconds.','engineering','forge',5],
  ['afterburn','Plasma afterburners','Travel +20%. Emergency boost is 50% stronger.','propulsion','evasion',4],
  ['reflector','Prismatic deflectors','Maximum shields +35. Heavy attacks deal 25% less damage.','defense','harmonics',4],
  ['flak','Flak batteries','Damage +25% against raiders and swarms. Clear micrometeor storms.','arsenal','missiles',3],
  ['xenobank','Xeno collection','Treasure discoveries grant 40% more data.','science','archives',3],
  ['probes','Survey flotilla','Away teams +50% faster. Deep scans find treasures twice as often.','science','analysis',2],
  ['biosphere','Orbital biosphere','Life support +50%. Passively restore 0.2 hull per second.','biotics','regrowth',3],
  ['graviton','Graviton impellers','Travel and escape speed +20%.','gravity',null,1],
  ['lensing','Gravitational lens','Shield recovery +35%.','gravity','graviton',2],
  ['tides','Tidal accelerator','Weapon damage +25%. Escape charge +20%.','gravity','lensing',3],
  ['inertia','Inertial fortress','Reactor output +4. Maximum hull +40. Restore 40 hull.','gravity','tides',4],
  ['swarmbots','Caretaker swarm','Automatic repairs +50%.','nanite',null,1],
  ['magnet','Matter harvesters','Recovery operations yield 50% more alloy.','nanite','swarmbots',2],
  ['replicator','Warhead replicator','Fabricate 2 missiles after every battle won.','nanite','magnet',3],
  ['phoenix','Phoenix protocol','Once each sector, rebuild a destroyed hull to 45% and restart failed systems.','nanite','replicator',4],
].map(([id,name,description,branch,parent,tier])=>({id,name,description,branch,parent,tier,cost:45+(tier-1)*55,time:18+(tier-1)*14,requires:[]}));
export const TECHS = [...Object.entries(rows).flatMap(([branch, entries]) => entries.map(([id, name, description], i) => ({ id, name, description, branch, tier: i + 1, parent: entries[i - 1]?.[0] || null, cost: 35 + i * 45 + (i > 2 ? 30 : 0), time: 14 + i * 12, requires: id === 'beacon' ? ['singularity'] : [] }))), ...frontier];
export const TECH = Object.fromEntries(TECHS.map(t => [t.id, t]));
export const CREW = [
  ['S. Vale','Captain','sensors','#76e1cc'], ['M. Okafor','Engineer','workshop','#ffc979'], ['Y. Sato','Physicist','lab','#bd9aff'], ['A. Reyes','Gunner','weapons','#ff9b87'], ['I. Novak','Navigator','engines','#70c8fa'], ['R. Chen','Medic','support','#b2df9a'], ['J. Adebayo','Engineer','workshop','#ffc979'], ['T. Sol','Researcher','lab','#bd9aff'],
];
export const ENEMIES = {
  raider: { name: 'Kestrel raider', faction: 'Ashen Collective', trait: 'Burst cannons. Fragile shields.', hp: 70, shield: 22, damage: 8, interval: 3.4, evade: .05, color: '#ff9b87' },
  swarm: { name: 'Shard swarm', faction: 'The Lattice', trait: 'Fast drones evade conventional fire. Predictive tracking counters them.', hp: 55, shield: 15, damage: 5, interval: 1.9, evade: .32, color: '#bd9aff' },
  leech: { name: 'Mycelial leech', faction: 'Verdant Choir', trait: 'Regenerates living hull and drains your shields.', hp: 105, shield: 0, damage: 7, interval: 3.1, evade: .05, color: '#b2df9a' },
  wraith: { name: 'Null wraith', faction: 'Pale Assembly', trait: 'Phase beams bypass 45% of shields. Armor is essential.', hp: 82, shield: 55, damage: 11, interval: 3.8, evade: .16, color: '#76e1cc' },
  sentinel: { name: 'Archive sentinel', faction: 'The Architects', trait: 'Heavy shields regenerate quickly. Missiles or ion weapons excel.', hp: 140, shield: 100, damage: 14, interval: 4.5, evade: 0, color: '#ffc979' },
  titan: { name: 'Horizon devourer', faction: 'The Unbound', trait: 'Elite siege vessel. Disabling its weapons greatly reduces its firepower.', hp: 220, shield: 120, damage: 20, interval: 5, evade: .02, color: '#e886bb' },
};
export const SECTORS = [
  ['The Quiet Reach','An old signal. An empty sky. A beginning.','#254c66'], ['Veil of Glass','Light bends around things that should not exist.','#574b86'], ['The Verdant Dark','Something is growing between the stars.','#295e53'], ['Ashen Expanse','Every wreck tells the same unfinished story.','#754a42'], ['The Silent Archive','The stars here are arranged too carefully.','#565d8b'], ['Eventide','Your signal is being answered.','#745573'], ['The Hollow Crown','The horizon has learned your name.','#42516e'], ['Beyond the Wake','The lost expedition is waiting on the other side.','#796347'],
];
SECTORS.push(['The Amber Shoals','Treasures glint in the wakes of vanished suns.','#8b6741'],['The Clockwork Sea','A million machines are dreaming together.','#356f75'],['The Starless Garden','Life has found a way beyond the last sun.','#467950'],['The Broken Armada','The wrecks have begun to move.','#815d57'],['The Violet Furnace','Gravity is being forged into something new.','#765198'],['The Pilgrim Roads','Strangers follow the same impossible beacon.','#407383'],['The Glass Cathedral','Every surface remembers another universe.','#6574a6'],['The Dawn Frontier','There are still maps waiting to be drawn.','#a1834c']);
export const NODE_TYPES = { haven: ['Haven','⌂','#ffc979'], anomaly: ['Anomaly','✧','#bd9aff'], salvage: ['Wreckage','⬡','#e7ba7f'], hostile: ['Hostile','⌁','#ff9b87'], resource: ['Asteroid field','◈','#70c8fa'], signal: ['Signal','◎','#76e1cc'], gate: ['Jump gate','◇','#e2dac7'] };
Object.assign(NODE_TYPES,{ruins:['Alien ruins','◇','#cbb2ff'],comet:['Ice comet','✦','#7ee4ff'],vault:['Treasure vault','◆','#ffe098'],observatory:['Observatory','◎','#c297ff'],shipyard:['Shipyard','⬡','#f4ba83'],garden:['Star garden','❋','#99e0a1']});
export const ANOMALIES = [
  { name: 'The singing monolith', text: 'A black obelisk turns without momentum. Every ninety seconds it broadcasts a chord that your sensors insist is a map.', discovery: 'echo', safe: 'Record the harmonics', risky: 'Send a team inside', reward: 'The first layer of a Precursor archive unfolds. Its architects once navigated by song.' },
  { name: 'A garden without a sun', text: 'A living lattice wraps around the remains of a research ship. Its spores pulse in time with your reactor.', discovery: 'spore', safe: 'Take remote samples', risky: 'Graft a living fragment', reward: 'The sample knits itself into a conductive mesh. An entirely new field of living technology is possible.' },
  { name: 'The fractured hour', text: 'Your own ship appears ahead, scarred and silent. Its distress call carries a timestamp from tomorrow.', discovery: 'prism', safe: 'Observe from a distance', risky: 'Cross the temporal seam', reward: 'A prism of folded space survives the crossing. Phase geometry is now more than a theory.' },
  { name: 'A thousand sleeping lights', text: 'A colony ark drifts under a coat of ice. Inside, a thousand small lights still mark occupied cryopods.', discovery: 'echo', safe: 'Stabilize their orbit', risky: 'Restore the archive core', reward: 'The colonists are safe. Their navigation archives preserve a piece of the vanished expedition.' },
  { name: 'The ocean between stars', text: 'A sphere of liquid water hangs in hard vacuum. Something vast moves beneath its luminous surface.', discovery: 'spore', safe: 'Study the surface', risky: 'Lower a sampling bell', reward: 'The water contains self-repairing cells that thrive on radiation. The ship could learn to heal.' },
  { name: 'The impossible staircase', text: 'A broken station contains a corridor longer than the station itself. Footsteps echo back before anyone moves.', discovery: 'prism', safe: 'Map its geometry', risky: 'Follow the corridor', reward: 'Your team returns carrying a diagram of shortcuts through the fabric of space.' },
  { name: 'A message in the dust', text: 'Metal grains orbit an extinct star. Each is engraved with the same tiny symbol: a ship arriving home.', discovery: 'echo', safe: 'Collect the grains', risky: 'Reconstruct the message', reward: 'The grains assemble into a stellar memory. Someone left this for travelers like you.' },
  { name: 'The heartbeat nebula', text: 'A cloud of luminous gas expands and contracts. The pattern matches no natural phenomenon in your database.', discovery: 'spore', safe: 'Listen to its rhythm', risky: 'Enter the inner membrane', reward: 'A living machine recognizes your ship and sheds a fragment of its protective shell.' },
  { name: 'Mirror of the void', text: 'A ring of twelve small moons reflects stars that do not exist in your sky. The center is perfectly dark.', discovery: 'prism', safe: 'Scan the reflections', risky: 'Pass through the ring', reward: 'You return a moment before you departed. Your instruments retain the mathematics of the journey.' },
];
ANOMALIES.push(
  {name:'The weight of a whisper',text:'A tiny black pearl holds an entire moon in orbit. The moon changes direction whenever your crew speaks.',discovery:'gravity',safe:'Measure its pull',risky:'Capture the pearl',reward:'The pearl makes gravity programmable. Gravity engineering unlocked.'},
  {name:'The clockwork reef',text:'Silver dust builds a perfect model of your ship. Then it starts repairing the damage that has not happened yet.',discovery:'nanite',safe:'Collect a tiny sample',risky:'Invite the swarm aboard',reward:'The machines accept a caretaker signal. Machine ecology unlocked.'},
  {name:'The upside-down star',text:'Light falls into this star. Darkness pours out in shimmering ribbons that tug at the ship.',discovery:'gravity',safe:'Map the ribbons',risky:'Touch the event horizon',reward:'An inverted field reveals the secrets of gravitational engines.'},
  {name:'The city in a grain',text:'A speck of metal contains a city. Its towers rearrange to spell out a docking invitation.',discovery:'nanite',safe:'Read the invitation',risky:'Open a miniature airlock',reward:'The city shares its self-assembling architecture with your engineers.'},
  {name:'The last lighthouse',text:'A beacon flashes from a planet that disappeared centuries ago. Its keeper is still waiting for a relief crew.',discovery:'echo',safe:'Copy the keeper’s log',risky:'Rebuild the light',reward:'The grateful keeper shares a lost Precursor archive.'},
  {name:'The sleeping leviathan',text:'A creature the size of a station wears a garden on its back. It opens one eye as you approach.',discovery:'spore',safe:'Gather drifting seeds',risky:'Land on its shell',reward:'Its garden offers living armor that remembers how to heal.'},
  {name:'The other Peregrine',text:'A pristine copy of your ship offers a trade: one memory for a route through impossible space.',discovery:'prism',safe:'Exchange star charts',risky:'Exchange a memory',reward:'Your counterpart sends the equations of phase geometry.'},
  {name:'The chained moons',text:'Seven moons orbit an empty throne. An invisible engine keeps them from crashing together.',discovery:'gravity',safe:'Study the engine',risky:'Unfasten one moon',reward:'A fragment of the engine yields new control over gravity.'},
  {name:'The repairman’s grave',text:'A fleet of tiny repair machines tends a derelict. Their last order was to keep its captain alive.',discovery:'nanite',safe:'Recover their records',risky:'Give them a new home',reward:'The machines accept a new mission aboard the Peregrine.'},
);
export const TREASURES = [
  ['amberheart','Amber heart','Reactor output +2 power cells.'],['starcompass','Wanderer’s compass','Every jump costs 1 less fuel.'],['silkshield','Starlight silk','Maximum shields +25.'],['greenseed','Evergreen seed','Passively restore 0.18 hull per second.'],
  ['blackbox','Oracle black box','Research speed +25%.'],['coin','Pilgrim’s coin','Station prices reduced by 20%.'],['shard','Sun-forged shard','Weapon damage +20%.'],['hourglass','Frozen moment','Crisis response windows +3 seconds.'],
  ['beaconrelic','Lost beacon','First arrival at each destination grants +20 data.'],['droneegg','Clockwork egg','Automatic repairs +35%.'],['solarcore','Bottled sunrise','Regenerate 0.08 fuel per second.'],['voidpearl','Void pearl','Emergency escape charges 25% faster.'],
].map(([id,name,description])=>({id,name,description}));
export const TREASURE = Object.fromEntries(TREASURES.map(t=>[t.id,t]));
export const SHIP_FORMS = [{name:'Peregrine',at:0},{name:'Pathfinder',at:4},{name:'Vanguard',at:12},{name:'Leviathan',at:26},{name:'Dawn Ark',at:40}];
export const ABILITIES = {boost:{name:'Boost',detail:'6 seconds of double engine speed · 3 fuel',cooldown:25},brace:{name:'Barrier',detail:'Restore 30 shields · 60% damage reduction for 4 seconds · 3 fuel',cooldown:25},patch:{name:'Repair team',detail:'Repair priority system +25% (or hull +25) · 8 alloy. No alloy: restart an offline system at 13%.',cooldown:18},pulse:{name:'Deep scan',detail:'Search this destination for hidden treasure · 8 data',cooldown:18}};
export const OBJECTIVES = [
  { name: 'First footsteps', text: 'Visit 3 systems', kind: 'visited', goal: 3, reward: 45 },
  { name: 'A better tomorrow', text: 'Complete 3 research projects', kind: 'research', goal: 3, reward: 60 },
  { name: 'Voices in the dark', text: 'Discover one hidden research branch', kind: 'discoveries', goal: 1, reward: 80 },
  { name: 'Across the threshold', text: 'Reach sector 3', kind: 'sector', goal: 3, reward: 100 },
  { name: 'We are not alone', text: 'Recover 3 signal fragments', kind: 'fragments', goal: 3, reward: 140 },
  { name: 'A ship transformed', text: 'Complete 15 research projects', kind: 'research', goal: 15, reward: 180 },
  { name: 'The last light', text: 'Build the Dawn beacon and cross the eighth gate', kind: 'ending', goal: 1, reward: 300 },
];

export const EVENTS = {
  flare: {name:'Solar front incoming',text:'A plasma wave is sweeping across our course.',seconds:10,art:'flare',timeout:'Impact: 24 damage; sensors −15%.'},
  debris: {name:'Debris on intercept',text:'A wreck is breaking apart directly ahead.',seconds:10,art:'node:salvage',timeout:'Impact: 20 damage; engines −12%.'},
  reactor: {name:'Reactor runaway',text:'Coolant pressure is climbing. Contain it now.',seconds:12,art:'system:reactor',timeout:'Reactor −30%; 16 damage.'},
  distress: {name:'A voice in the dark',text:'A stranded scout is transmitting a fading distress call.',seconds:14,art:'node:haven',timeout:'The signal disappears. No damage.'},
  echo: {name:'Uncharted resonance',text:'An alien transmission is briefly crossing our frequency.',seconds:12,art:'tech:memory',timeout:'The research opportunity passes.'},
  rift: {name:'Space is folding',text:'A gravity seam is pulling the ship off course.',seconds:10,art:'anomaly:2',timeout:'Lose 20 shields and some travel progress.'},
  ambush: {name:'Ships dropping out of warp',text:'An unmarked patrol has locked onto the Peregrine.',seconds:10,art:'node:hostile',timeout:'The patrol opens fire.'},
  boarding: {name:'Something in the airlock',text:'An alien drone has attached itself to our hull.',seconds:10,art:'enemy:swarm',timeout:'Engineering −25%; lose 15 alloy.'},
  volley: {name:'Enemy weapon charging',text:'A heavy attack is locking onto the ship.',seconds:6,art:'tech:lasers',timeout:'A heavy attack hits the ship.'},
  storm:{name:'A thousand tiny impacts',text:'A cloud of micrometeors is overtaking us.',seconds:9,art:'node:comet',timeout:'24 damage; weapons −15%.'},
  merchant:{name:'The midnight market',text:'A masked trader opens a brief channel. Their cargo is extraordinary.',seconds:14,art:'event:merchant',timeout:'The trader jumps away.'},
  bloom:{name:'Something is growing',text:'Bioluminescent vines are spreading through the coolant pipes.',seconds:11,art:'node:garden',timeout:'Life support −20%; lose 10 oxygen.'},
  stowaway:{name:'An unexpected passenger',text:'A small machine offers a shining object in exchange for power.',seconds:13,art:'event:stowaway',timeout:'The passenger slips away.'},
  timeecho:{name:'Six seconds from tomorrow',text:'A future version of the lab is transmitting completed research.',seconds:10,art:'event:timeecho',timeout:'The future transmission fades.'},
  cache:{name:'Treasure on a collision course',text:'An ancient cargo pod is falling toward a star. One chance to retrieve it.',seconds:10,art:'node:vault',timeout:'The cache falls into the star.'},
};
export const SPECIALS={raider:['Missile swarm','A salvo is converging on the bridge.'],swarm:['Drone convergence','The swarm is forming a single attack lance.'],leech:['Feeding tendrils','The creature is reaching for the shield emitters.'],wraith:['Phase lance','A beam is forming inside our shield envelope.'],sentinel:['Judgment beam','The sentinel’s rings are aligning on our reactor.'],titan:['Gravity crush','The devourer is collapsing space around the ship.']};
