import {isEndless,campaignCleared} from './orbital-endless.js';
import {CAMPAIGN_WAVES} from './progress.js';
export {CAMPAIGN_WAVES};
// Campaign progress is derived from the existing, validated wave checkpoint.
// Reading a transmission never changes a run or grants a reward.
export const LEVELS = [
  {
    id: 'picket', number: 1, name: 'The Outer Picket', location: 'Aegis · dawn hemisphere',
    first: 1, last: 5, boss: 'boss', color: '#8fdedb', sky: '#367a96',
    objective: 'Hold the evacuation corridor. Destroy the Iron Dreadnought.',
    tactics: 'Build overlapping coverage for scouts and armored rammers. Save EMP Surge for the Dreadnought’s salvos.',
    signal: 'Emergency channel · 05:12', title: 'One station. A whole world.',
    story: [
      {speaker: 'vale', text: 'Bastion, this is Commander Vale. The picket fleet is gone. Every ship still leaving Aegis has to pass beneath your guns.'},
      {speaker: 'iona', text: 'Two pulse cannons, a working reactor, and a shipyard full of spare hull. I can build you a fortress, Captain. You just have to buy me the time.'},
      {speaker: 'mara', text: 'This is evacuation ferry Lantern. We can see your running lights from down here. Please keep them on.'}
    ]
  },
  {
    id: 'cinder', number: 2, name: 'The Cinder Ring', location: 'Aegis · shattered moon debris',
    first: 6, last: 10, boss: 'brood', color: '#efb27d', sky: '#b96532',
    objective: 'Break the breeding fleet. Destroy the Brood Sovereign.',
    tactics: 'Wardens shield the swarm, Wraiths cloak, and Menders repair escorts. Mix area damage with focused fire on support ships.',
    signal: 'Salvage-band transmission · 06:40', title: 'Something in the wreckage.',
    story: [
      {speaker: 'mara', text: 'Lantern to Bastion: the last ferry is clear. When that Dreadnought broke apart, everyone aboard started cheering. Even the engines sounded louder.'},
      {speaker: 'iona', text: 'Don’t celebrate yet. There are heat signatures inside the moon debris. The wrecks are being stripped and fed into something enormous.'},
      {speaker: 'vale', text: 'A brood ship. It turns salvage into fighters. Keep your station on guard while our orbit carries us through the Cinder Ring. We stop it here, or we fight its children forever.'}
    ]
  },
  {
    id: 'meridian', number: 3, name: 'The Silent Meridian', location: 'Aegis · planetary night side',
    first: 11, last: 15, boss: 'eclipse', color: '#baadff', sky: '#694aa5',
    objective: 'Restore the orbital signal. Destroy the Eclipse Citadel.',
    tactics: 'Intercept drifting mines and interrupt Lancer charge beams. Concentrate fire before the Citadel can rebuild its shields.',
    signal: 'Narrow-beam link · 08:03', title: 'The lights below.',
    story: [
      {speaker: 'iona', text: 'The Sovereign is cold. Its fighters are drifting. But every relay on the night side just went silent at exactly the same moment.'},
      {speaker: 'vale', text: 'The Eclipse Citadel is jamming the planet. Those lights below are shelter districts, not targets. We have to bring their warning network back.'},
      {speaker: 'mara', text: 'Lantern is relaying by tight beam. We’ll be your voice until the network returns. If you can hear this, Bastion, you’re not alone.'}
    ]
  },
  {
    id: 'dawn', number: 4, name: 'The Last Dawn', location: 'Aegis · sunrise terminator',
    first: 16, last: 20, boss: 'harvester', color: '#f29b97', sky: '#a9444f',
    objective: 'Stop the planetary harvest. Destroy the Void Harvester.',
    tactics: 'The full armada is coming. Refit and repair before launch; keep EMP Surge ready to interrupt the Harvester’s marked hardpoint strikes.',
    signal: 'Planetwide broadcast · 09:27', title: 'All channels open.',
    story: [
      {speaker: 'vale', text: 'The Citadel is down. We have the network back. And now we know why the armada came: the ship behind it is a planetary harvester.'},
      {speaker: 'iona', text: 'Every section we bolted on, every turret we rebuilt—it was for this. The reactor is steady. Your fortress is ready, Captain.'},
      {speaker: 'mara', text: 'The shelters are listening on every channel. Nobody’s asking you for a speech. Just bring us the morning.'}
    ]
  },
  {
    id:'aurora',number:5,name:'The Glass Aurora',location:'Aegis · polar relay lattice',first:21,last:25,boss:'glacier',color:'#8fe9f1',sky:'#237f9d',
    roster:['aegis','aegis','blink','shield','skimmer','lancer','armor'],formation:'pincer',
    objective:'Reopen the polar relay corridor. Break the Glacier Ark.',
    tactics:'Aegis Weavers rebuild escort shields and Rift Skippers jump past firing lanes. Use shield-breaking beams and overlapping close defense.',
    signal:'Polar relay · 11:06',title:'The signal under the ice.',
    story:[
      {speaker:'mara',text:'The Harvester is gone, but the northern shelters still cannot hear us. Lantern is following a signal reflected off the ice. There are ships inside the aurora.'},
      {speaker:'iona',text:'That was a harvesting fleet, not their command fleet. These newcomers are linking their shields together. We need to cut the weavers out of the formation.'},
      {speaker:'vale',text:'Bastion, hold the polar corridor. The Glacier Ark is anchoring their relay. Bring it down and we can trace the orders back to their source.'}
    ]
  },
  {
    id:'tempest',number:6,name:'The Ion Tempest',location:'Aegis · charged magnetotail',first:26,last:30,boss:'tempest',color:'#e5ca79',sky:'#72529d',
    roster:['disruptor','disruptor','leech','bomber','aegis','wraith','minelayer'],formation:'lanes',
    objective:'Keep the defense grid online. Silence the Storm Conductor.',
    tactics:'Nullcasters briefly slow marked hardpoints. Siphons steal barrier energy or planetary shield. Interrupt their warning beams; protect guns with layered coverage.',
    signal:'Engineering emergency band · 12:41',title:'Weapons returning no signal.',
    story:[
      {speaker:'iona',text:'The Ark’s relay points straight through the magnetotail. Every time the storm flashes, something tries to rewrite our targeting orders. I have isolated the gun controllers.'},
      {speaker:'vale',text:'Expect local weapon outages. Spread your damage across several mounts and keep an EMP charge for the marked attacks. The station cannot depend on one perfect gun.'},
      {speaker:'mara',text:'Lantern has picked up the relay technicians. They say the big ship is conducting the storm like an orchestra. Make it miss a beat, Captain.'}
    ]
  },
  {
    id:'rift',number:7,name:'The Hollow Tide',location:'Aegis · fractured orbital gate',first:31,last:35,boss:'maw',color:'#bca0ee',sky:'#482e81',
    roster:['vortex','vortex','blink','leech','disruptor','carrier','splitter'],formation:'converge',
    objective:'Collapse the invasion gate. Destroy the Hollow Maw.',
    tactics:'Vortex ships bend unguided rounds away once. Homing weapons reacquire, while beams and railguns ignore the distortion. Stop the Maw’s siphon before it drains Aegis.',
    signal:'Gate telemetry · 14:18',title:'An ocean on the other side.',
    story:[
      {speaker:'vale',text:'The Conductor is silent. We have a clean signal, and a picture of their supply route. That dark circle is not a shadow. It is a gate.'},
      {speaker:'iona',text:'Our rounds are curving near its escort ships. Guided missiles can correct; energy beams will cut straight through. I can stabilize the station, but I cannot stabilize every shell.'},
      {speaker:'mara',text:'There are more lights beyond the opening than stars above us. Close it before they all find their way through.'}
    ]
  },
  {
    id:'crown',number:8,name:'The Broken Crown',location:'Aegis · command lattice zenith',first:36,last:40,boss:'nexus',color:'#ffc6a0',sky:'#8d455d',
    roster:['mirror','mirror','aegis','disruptor','vortex','leech','blink','armor','lancer'],formation:'spearhead',
    objective:'Sever the invasion command. Destroy the Crown of Silence.',
    tactics:'Prism Mantles alternate resistance to energy and kinetic fire. Bring mixed weapons, interrupt the Crown’s changing attacks, and preserve hull through the final five waves.',
    signal:'All stations · 16:02',title:'No orders after this one.',
    story:[
      {speaker:'iona',text:'The gate has collapsed. Nothing else is coming through. But their command ship made it across, and every surviving escort just turned toward us.'},
      {speaker:'mara',text:'The shelters have opened their roof lights. I can see whole cities drawing your station’s outline on the ground. They know who kept the sky clear.'},
      {speaker:'vale',text:'One last command signal. One last capital ship. Hold the line until the Crown falls, Bastion. Then this war has nowhere left to go.'}
    ]
  }
];

export const EPILOGUE = {
  id: 'epilogue', number: 8, name: 'Aegis Still Stands', location: 'Aegis · the first quiet morning',
  color: '#b7e7c2', sky: '#48847a', signal: 'Civilian channel · 17:30', title: 'Leave the lights on.',
  objective: 'Campaign complete. The homeworld is safe.',
  story: [
    {speaker: 'iona', text: 'Crown core extinguished. The gate is closed. No new contacts. I’ve checked the scanner three times because I’d forgotten what an empty sky looked like.'},
    {speaker: 'mara', text: 'Lantern is coming home. The passengers want to know if they can wave to you when we pass. I told them you’d see.'},
    {speaker: 'vale', text: 'All stations, stand down. Bastion, you gave Aegis its dawn. Rest if you can. If you choose to keep the watch, we’ll be here with you.'}
  ]
};

export const CREW = {
  vale: {name: 'Commander Vale', role: 'Aegis defense command', color: '#9ebeff'},
  iona: {name: 'Chief Engineer Iona', role: 'Bastion · engineering deck', color: '#efbd7d'},
  mara: {name: 'Pilot Mara', role: 'Civilian ferry Lantern', color: '#8cddc2'}
};

export const levelForWave = wave => LEVELS.find(level => wave >= level.first && wave <= level.last) || null;
export const levelState = (level, run) => campaignCleared(run) >= level.last ? 'complete' : campaignCleared(run) >= level.first - 1 ? 'current' : 'locked';
export const campaignProgress = run => ({
  level: run?.mode==='endless'?null:levelForWave(run?.wave || 1)?.id || null,
  completed: LEVELS.filter(level => campaignCleared(run) >= level.last).length,
  wave: run?.wave || 1,
  endless: isEndless(run)
});
// Only a just-settled, living run opens an interlude; loss and endless do not.
export function interludeAfterWave(run) {
  if(run.mode==='endless')return null;
  if (run.status === 'won' && run.wave === CAMPAIGN_WAVES && run.cleared === CAMPAIGN_WAVES) return EPILOGUE;
  if (run.status !== 'dock' || run.wave !== run.cleared + 1) return null;
  return LEVELS.find(level => level.number > 1 && level.first === run.wave) || null;
}
