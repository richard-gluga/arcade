// Append-only authored routes and bounded v7 colony life. Shared by server and game.
export const RAMBLES = [
  {id:'brook',name:'Brookside picnic',seconds:210,honey:45,description:'Follow three seed satchels beside the brook. A gentle first outing.',stops:[{x:19,z:23},{x:35,z:8},{x:31,z:-22}],detour:{x:48,z:-39}},
  {id:'orchard',name:'Orchard post',seconds:240,honey:65,description:'Carry a little pollen post into the orchard and back.',stops:[{x:33,z:-29},{x:71,z:-24},{x:87,z:11}],detour:{x:108,z:36}},
  {id:'moon',name:'Wildwood wander',seconds:270,honey:90,description:'A longer loop through the fernwood. Pack a snack and watch the sky.',stops:[{x:-32,z:31},{x:-68,z:52},{x:-102,z:18}],detour:{x:-122,z:-18}},
];
export const BUILDINGS = {
  nursery:{name:'Flower nursery',honey:40,seeds:3,description:'A flower bed beside the hive. Every bee can pick 2 nectar here every 20 seconds.'},
  kitchen:{name:'Nectar kitchen',honey:60,seeds:4,description:'Bake flight snacks for 8 honey. A snack restores energy and a heart, with 20% faster flight for 45 seconds.'},
  tunnels:{name:'Petal tunnels',honey:80,seeds:6,description:'Travel between the hive and discovered rest camps. Return through any camp, even during an outing.'},
};
export const PALS = [
 {name:'Bumble',color:0xffbc6a,perk:'Flowers refill 25% faster. At chapter 3, perfect gathers yield another drop.',chapters:[
  {kind:'gather',goal:6,title:'The nervous baker',story:'“My first honey cake! Could you find six drops of nectar? I keep eating the ingredients.”',thanks:'“It is a little wonky… but we made it together!”'},
  {kind:'deliver',goal:8,title:'A cake for everyone',story:'“Eight more drops for the nursery feast. I promise to save you the biggest slice.”',thanks:'“They asked for seconds! Maybe I really am a baker.”'},
  {kind:'ramble_bank',goal:1,title:'The picnic invitation',story:'“Let’s take our cake on a whole outing. Three stops, then home for tea.”',thanks:'“My favourite ingredient? A friend to share it with.”'}]},
 {name:'Mallow',color:0x8cd8cd,perk:'Fly 8% faster with 25% less distant wing fatigue. Chapter 3 raises speed to 12%.',chapters:[
  {kind:'ramble_stop',goal:3,title:'A map with no edges',story:'“I have never been beyond the brook. Visit three outing stops and tell me everything!”',thanks:'“There is so much out there. May I fly beside you?”'},
  {kind:'meadow_reward',goal:1,title:'Chasing a little wonder',story:'“Find the end of a rainbow trail or finish a firefly race. I’ll bring my sketchbook.”',thanks:'“Look! I drew our wings in all seven colours.”'},
  {kind:'ramble_bank',goal:2,title:'Brave enough together',story:'“Two more complete outings. I think I’m ready to call myself an explorer.”',thanks:'“The map still has no edges. That’s my favourite part.”'}]},
 {name:'Peaches',color:0xf2a9c4,perk:'Cushions one hit every 45 seconds. Chapter 3 recharges the cuddle shield in 30 seconds.',chapters:[
  {kind:'help',goal:1,title:'A kindness returned',story:'“Someone is tired out there. Help a meadow friend find their way home.”',thanks:'“Little kindnesses make the biggest ripples. I’ll keep you safe, too.”'},
  {kind:'clear',goal:2,title:'Room for little wings',story:'“Clear two sticky webs so our smallest neighbours can fly through.”',thanks:'“They made it! Did you hear those tiny happy buzzes?”'},
  {kind:'protect',goal:4,title:'A gentle guardian',story:'“Shoo four pests away. Brave wings can have a very soft heart.”',thanks:'“You taught me that brave means looking after each other.”'}]},
];
export const freshLife=()=>({seeds:0,buildings:{nursery:false,kitchen:false,tunnels:false},snacks:0,snackTime:0,nurseryTime:0,combo:{chain:0,best:0,remaining:0,last:-1,bonus:0},pals:PALS.map(()=>({chapter:0,progress:0})),companion:-1,companionTime:0,trip:null,trips:0,focus:'none',event:{id:-1,step:0,race:0,done:false}});
const exact=(v,keys)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const integer=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
const number=(n,a,b)=>Number.isFinite(n)&&n>=a&&n<=b;
export function validLife(l){
 return exact(l,['seeds','buildings','snacks','snackTime','nurseryTime','combo','pals','companion','companionTime','trip','trips','focus','event'])
  &&integer(l.seeds,0,9999)&&exact(l.buildings,Object.keys(BUILDINGS))&&Object.values(l.buildings).every(v=>typeof v==='boolean')
  &&integer(l.snacks,0,3)&&number(l.snackTime,0,45)&&number(l.nurseryTime,0,20)
  &&exact(l.combo,['chain','best','remaining','last','bonus'])&&integer(l.combo.chain,0,12)&&integer(l.combo.best,l.combo.chain,12)&&number(l.combo.remaining,0,7)&&integer(l.combo.last,-1,29)&&integer(l.combo.bonus,0,999)
  &&Array.isArray(l.pals)&&l.pals.length===3&&l.pals.every((p,i)=>exact(p,['chapter','progress'])&&integer(p.chapter,0,3)&&integer(p.progress,0,PALS[i].chapters[p.chapter]?.goal||0))
  &&integer(l.companion,-1,2)&&(l.companion<0||l.pals[l.companion].chapter>0)&&number(l.companionTime,0,45)
  &&integer(l.trips,0,9999)&&['none','trip','event'].includes(l.focus)
  &&(l.trip===null||exact(l.trip,['route','remaining','stops','detour','heading'])&&integer(l.trip.route,0,2)&&number(l.trip.remaining,0,RAMBLES[l.trip.route].seconds)&&integer(l.trip.stops,0,3)&&typeof l.trip.detour==='boolean'&&(!l.trip.detour||l.trip.stops===3)&&['route','detour','home'].includes(l.trip.heading)&&(l.trip.heading!=='detour'||l.trip.stops===3&&!l.trip.detour))
  &&exact(l.event,['id','step','race','done'])&&integer(l.event.id,-1,3000000000)&&integer(l.event.step,0,6)&&number(l.event.race,0,40)&&typeof l.event.done==='boolean';
}
