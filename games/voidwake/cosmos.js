// Celestial conditions derive only from archived simulation state. No new save
// fields, wall-clock deadlines or consumption of the gameplay random stream.
export const COSMOS = Object.freeze({
  solar:{name:'Erupting star',art:'solar',color:'#ffba72',period:38,duration:8,pressure:4.2,bonus:24,cue:'Coronal burst',active:'Radiation front',counter:'Raise shields or use Barrier during a burst.',events:['flare','flare','reactor']},
  pulsar:{name:'Pulsar',art:'pulsar',color:'#8bdcff',period:34,duration:7,pressure:4.8,bonus:32,cue:'Beam sweep',active:'Pulsar beam',counter:'Boost sensors or shields; Barrier blocks the beam.',events:['flare','echo','flare']},
  nebula:{name:'Ion nebula',art:'nebula',color:'#c39aff',period:42,duration:9,pressure:3.4,bonus:28,cue:'Ion storm',active:'Ion discharge',counter:'Boost sensors or shields to weather the storm.',events:['storm','echo','storm']},
  blackhole:{name:'Black hole',art:'blackhole',color:'#ffc58c',period:46,duration:10,pressure:2.8,bonus:40,cue:'Gravity surge',active:'Tidal surge',counter:'Gravity slows travel. Fold drive or Graviton sails resist it.',events:['rift','cache','rift']},
  supernova:{name:'Supernova remnant',art:'supernova',color:'#ff967f',period:40,duration:8,pressure:4,bonus:36,cue:'Shock front',active:'Expanding shockwave',counter:'Raise shields or use Barrier as the shock front passes.',events:['debris','flare','debris']},
  nursery:{name:'Stellar nursery',art:'nursery',color:'#81e9d1',period:48,duration:9,pressure:0,bonus:30,cue:'Starbirth',active:'New stars igniting',counter:'A calm region rich in scientific observations.',events:['echo','bloom','timeecho']},
  sanctuary:{name:'Protected orbit',art:'planet',color:'#92caff',period:48,duration:0,pressure:0,bonus:0,cue:'',active:'',counter:'Safe orbit. Repair, refuel and plan your next voyage.',events:[]}
});
const kinds=['solar','pulsar','nebula','blackhole','supernova','nursery'];
export function environmentFor(s,node=s.nodes[s.travel?.to??s.location]) {
  const id=['haven','shipyard','gate'].includes(node.type)?'sanctuary':kinds[(node.id-1+(s.sector-1)*2)%kinds.length];
  return {id,...COSMOS[id]};
}
export function fieldState(s,node=s.nodes[s.travel?.to??s.location]) {
  const env=environmentFor(s,node),offset=((s.seed%997)*7+node.id*13+s.sector*11)%env.period;
  const phase=((s.time+offset)%env.period+env.period)%env.period;
  const burst=env.duration>0&&phase>=env.period-env.duration;
  const seconds=burst?env.period-phase:env.period-env.duration-phase;
  const warning=!burst&&env.duration>0&&seconds<=5;
  const exposed=env.pressure>0&&(!s.travel||s.travel.progress>=.55)&&!s.encounter&&!s.director.crisis&&!s.incident;
  return {...env,phase,burst,warning,seconds,exposed};
}
export function gravityFactor(s) {
  const f=fieldState(s);if(f.id!=='blackhole'||s.tech.includes('warp')||s.tech.includes('graviton'))return 1;
  return f.burst?.65:.85;
}
export function incidentPresentation(s) {
  const env=environmentFor(s),kind=s.director.crisis?.kind;
  const variants={
    'blackhole:rift':['Gravity well tightening','The accretion disk surges. Anchor the ship before the current pulls us off course.'],
    'pulsar:flare':['Pulsar beam incoming','A lighthouse of deadly radiation is sweeping across our flight path.'],
    'solar:flare':['Coronal eruption','A wall of stellar plasma is racing toward the ship.'],
    'nebula:storm':['The nebula is discharging','Lightning is jumping between charged clouds. Our hull is in its path.'],
    'supernova:debris':['Supernova shock front','The remains of a dead star are sweeping through this system.'],
    'nursery:echo':['A voice among newborn stars','The stellar clouds are singing in a pattern our sensors recognize.']
  };
  const v=variants[env.id+':'+kind];return v?{name:v[0],text:v[1],art:'cosmos:'+env.art}:null;
}
