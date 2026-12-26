// Presentation only. Combat rules have already settled before this timeline starts.
const clamp=v=>Math.max(0,Math.min(1,v));
const covenant={adept:['bolt','Runic volley'],mage:['beam','Hex lance'],scout:['surge','Moonlight rush'],guardian:['surge','Rune breaker'],titan:['surge','Colossus wrath'],mortar:['orb','Falling star'],siege:['beam','Celestial ray'],sentinel:['lightning','Storm lash'],aegis:['orb','Skyfall'],gunship:['flame','Dragonfire'],fighter:['lightning','Thunder dive'],bomber:['orb','Eclipse fall'],frigate:['lightning','Tempest strike'],dreadnought:['beam','Astral broadside'],submarine:['torpedo','Abyss surge']};
const dominion={adept:['burst','Pulse volley'],mage:['beam','Rail lance'],scout:['burst','Autocannon'],guardian:['shell','Siege cannon'],titan:['shell','Heavy breaker'],mortar:['orb','Mortar shell'],siege:['missile','Helix barrage'],sentinel:['burst','Flak storm'],aegis:['missile','Skylock salvo'],gunship:['missile','Wasp rockets'],fighter:['burst','Interceptor burst'],bomber:['orb','Null bomb'],frigate:['missile','Aegis salvo'],dreadnought:['beam','Rail broadside'],submarine:['torpedo','Ghost torpedo']};
export function weaponFor(unit,target){
 const [kind,label]=(unit.team?dominion:covenant)[unit.type]||['bolt','Return fire'];
 return {kind:unit.type==='frigate'&&target?.type==='submarine'?'torpedo':kind,label,color:unit.team?'#ffb274':'#80ffe0',core:unit.team?'#fff0c0':'#edfff7',heavy:['titan','siege','bomber','dreadnought'].includes(unit.type),magic:unit.team===0};
}
export function createCombat(result,reduced=false){
 const launch=reduced?120:360,impact=reduced?260:780,spacing=reduced?580:1270;
 const strikes=[{side:0,start:0,launch,impact,damage:result.dealt,weapon:weaponFor(result.a,result.b),destroyed:result.b.hp<=0}];
 if(result.counter>0)strikes.push({side:1,start:spacing,launch:spacing+launch,impact:spacing+impact,damage:result.counter,weapon:weaponFor(result.b,result.a),destroyed:result.a.hp<=0});
 const last=strikes.at(-1),duration=last.impact+(reduced?500:last.destroyed?970:770);
 const events=strikes.flatMap(s=>[{at:s.start,kind:'charge',strike:s},{at:s.launch,kind:'launch',strike:s},{at:s.impact,kind:'impact',strike:s},...(s.destroyed?[{at:s.impact+(reduced?100:160),kind:'destroy',strike:s}]:[])]);
 return {...result,reduced,strikes,events,duration,elapsed:0,cueTime:-1};
}
export function combatCues(sequence,from,to){return sequence.events.filter(e=>e.at>from&&e.at<=to);}
export function combatFrame(sequence,elapsed=sequence.elapsed){
 const strikes=sequence.strikes.map(s=>({...s,charge:clamp((elapsed-s.start)/(s.launch-s.start)),flight:clamp((elapsed-s.launch)/(s.impact-s.launch)),hit:elapsed-s.impact,started:elapsed>=s.start}));
 const active=strikes.findLast(s=>s.started)||strikes[0];
 const units=[sequence.a,sequence.b].map((u,side)=>{
  const hit=strikes.find(s=>s.side!==side),before=Math.min(100,u.hp+(side?sequence.dealt:sequence.counter));
  const loss=hit?clamp(hit.hit/(sequence.reduced?140:280)):0;
  return {hp:Math.max(0,Math.round(before+(u.hp-before)*loss)),before,damage:hit?.damage||0,hit:hit?.hit??-1,destroyed:u.hp<=0&&loss===1,vanish:u.hp<=0&&hit?clamp((hit.hit-160)/550):0};
 });
 const phase=active.hit>=0?(active.destroyed?'UNIT DESTROYED':active.hit<400?'DIRECT HIT':'ENGAGEMENT RESOLVED'):active.flight>0?'INCOMING':active.side?'COUNTERATTACK':'WEAPON CHARGING';
 return {strikes,units,active,phase,done:elapsed>=sequence.duration,progress:clamp(elapsed/sequence.duration),elapsed};
}
