import {hasTech} from './orbital-research.js';
export const SUPPORT={
 wing:{name:'Valkyrie flight',short:'FIGHTERS',key:'Q',icon:'support_wing',color:'#92f3da'},
 repair:{name:'Repair crew',short:'REPAIR CREW',key:'E',icon:'support_repair',color:'#ffc98b'},
 shield:{name:'Bulwark generator',short:'BULWARK',key:'F',icon:'support_shield',color:'#9bc6ff'},
};
export function supportStats(run){const has=id=>hasTech(run,id);return {
 wing:{unlocked:has('wing_dispatch'),cooldown:has('wing_ace')?90000:110000,count:has('wing_ace')?4:3,hp:has('wing_armor')?90:60,damage:has('wing_ace')?15:12,rate:.8},
 repair:{unlocked:has('repair_dispatch'),cooldown:has('repair_salvage')?90000:105000,duration:has('repair_teams')?12:10,healing:has('repair_teams')?140:90,cooling:has('repair_teams')?38:28,rebuild:has('repair_salvage')},
 shield:{unlocked:has('shield_dispatch'),cooldown:has('shield_relay')?75000:90000,duration:has('shield_relay')?12:has('shield_capacity')?11:8,capacity:has('shield_capacity')?270:180},
};}
// Conservative survival and duty-cycle estimates. Cooldown/active state never
// changes the frozen wave budget; research remains a net advantage.
export function supportImpact(run,offense){const s=supportStats(run),wing=s.wing.unlocked?s.wing.count*s.wing.damage/s.wing.rate*Math.min(.65,30/(s.wing.cooldown/1000))*(hasTech(run,'wing_armor')?1.15:1):0;
 const repair=s.repair.unlocked?s.repair.healing/(s.repair.cooldown/1000)*3+(s.repair.rebuild?5:0):0;
 const shield=s.shield.unlocked?s.shield.capacity/(s.shield.cooldown/1000)*2:0;
 return {offense:wing,support:Math.min((offense+wing)*.1,repair+shield),total:wing+Math.min((offense+wing)*.1,repair+shield)};
}
