// World topology and access rules. Facts are owned by the campaign contract;
// travel changes only location. Missing scene content is never a valid destination.
const frozen=value=>{if(value&&typeof value==='object'){Object.values(value).forEach(frozen);Object.freeze(value);}return value;};
const event=id=>({event:id}),encounter=id=>({encounter:id}),all=(...rules)=>({all:rules}),any=(...rules)=>({any:rules});
import { matches as meets } from './dialogue.js';
export { matches as meets } from './dialogue.js';

const node=(name,district,kind,requires=null,reason='')=>({name,district,kind,requires,reason});
export const WORLD=frozen({
  market:node('Lantern District','lantern','town'),clinic:node('Mira’s clinic','lantern','interior'),
  reactor:node('Reactor intake','lantern','dungeon',event('gate_opened'),'Help the clinic, recruit Lyra and ask Orin to open the eastern gate.'),
  reactor_gallery:node('Maintenance galleries','lantern','dungeon',all(encounter('intake_drone'),any(event('service_latched'),{power:'service'})),'Clear the intake drone, power the service bridge and secure its latch.'),
  reactor_heart:node('Heart chamber','lantern','dungeon',all(event('shortcut_opened'),event('containment_safe'),{power:'lift'}),'Secure containment and the maintenance shortcut, then power the lift.'),
  switchyard:node('Switchyard','switchyard','town',event('heart_voice'),'Restore the clinic and follow the passenger’s voice.'),
  station_signals:node('Station signal room','switchyard','dungeon',event('station_access'),'Compare Tamsin’s maintenance orders with Pell’s missing timetable.'),
  station_platform:node('Abandoned platforms','switchyard','dungeon',event('route_reconstructed'),'Reconstruct the last train’s route in the signal room.'),
  station_carriage:node('Memory carriage','switchyard','dungeon',event('tracks_aligned'),'Align the platform signals to admit the echo train.'),
  brinewake:node('Brinewake','brinewake','town',event('tram_restored'),'Restore Switchyard’s rail connection.'),
  flood_pumps:node('Pump galleries','brinewake','dungeon',event('floodworks_access'),'Speak to Sela and Edda about the flood and surviving records.'),
  flood_passage:node('Residential service passage','brinewake','dungeon',event('flood_lowered'),'Lower the service-channel water at the pumps.'),
  flood_vault:node('Municipal records vault','brinewake','dungeon',event('flood_isolated'),'Isolate the vault’s water circuit.'),
  glassroot:node('Glassroot','glassroot','town',event('floodworks_restored'),'Restore the floodworks and reopen the upper canal.'),
  observatory_greenhouse:node('Observatory greenhouse','glassroot','dungeon',event('observatory_access'),'Ask Iona how to restore an independent district regulator.'),
  observatory_lens:node('Lens chamber','glassroot','dungeon',event('root_conduit'),'Reconnect the greenhouse’s living conductors.'),
  observatory_regulator:node('Buried regulator','glassroot','dungeon',event('lenses_aligned'),'Align the observatory lenses.'),
  crownward:node('Crownward','crownward','town',event('regulator_proven'),'Demonstrate the independent regulator in Glassroot.'),
  archive_exhibits:node('Public gallery','crownward','dungeon',event('archive_access'),'Arrange official, worker or maintenance access to the archive.'),
  archive_records:node('Restricted records','crownward','dungeon',event('archive_discrepancy'),'Identify the discrepancy in the public exhibits.'),
  archive_enforcement:node('Enforcement chamber','crownward','dungeon',event('reset_location'),'Locate the Requiem reset controls in the original records.'),
  spire_distribution:node('Spire distribution chamber','lantern','dungeon',event('districts_prepared'),'Return to Lantern after the broadcast and prepare the districts.'),
  spire_echoes:node('Echo galleries','lantern','dungeon',event('distribution_balanced'),'Bring the district feeds into balance.'),
  spire_crown:node('Control crown','lantern','dungeon',event('choir_passage_open'),'Open the route through the echo galleries.'),
  memorial_tunnel:node('Memorial Line tunnel','switchyard','optional',event('tram_restored'),'Restore Switchyard’s rail connection before entering the old line.'),
  memorial_platform:node('Memorial platform','switchyard','optional',event('memorial_signal'),'Trace the old transfer signal beneath Switchyard.'),
});
const routes={};
function pair(id,back,from,to,{requires=WORLD[to].requires,reason=WORLD[to].reason,arrival='entrance',returnAt='entrance',point=id,backPoint=back}={}){
  routes[id]={id,from,to,point,arrival,requires,reason,mode:'walk'};
  routes[back]={id:back,from:to,to:from,point:backPoint,arrival:returnAt,requires:null,reason:'',mode:'walk'};
}
pair('clinic','clinic_exit','market','clinic',{returnAt:'clinic'});
pair('gate','exit','market','reactor',{returnAt:'reactor'});
pair('service_bridge','gallery_exit','reactor','reactor_gallery',{requires:all(encounter('intake_drone'),any(event('service_latched'),{power:'service'})),reason:'Clear the intake drone and route the selector to SERVICE. The bridge latch keeps the return route open.',returnAt:'service'});
pair('shortcut_return','shortcut','reactor','reactor_gallery',{requires:event('shortcut_opened'),reason:'Release the maintenance door from inside the galleries.',arrival:'shortcut',returnAt:'shortcut'});
routes.shortcut.requires=event('shortcut_opened');routes.shortcut.reason=routes.shortcut_return.reason;
pair('lift','heart_exit','reactor_gallery','reactor_heart',{requires:all(event('shortcut_opened'),event('containment_safe'),{power:'lift'}),reason:'Secure containment, open the maintenance shortcut, then route the intake selector to LIFT.',returnAt:'lift'});
pair('switchyard','lantern_road','market','switchyard',{returnAt:'switchyard'});
pair('station','station_exit','switchyard','station_signals',{returnAt:'station'});
pair('platform','signals_return','station_signals','station_platform',{returnAt:'platform'});
pair('carriage','platform_return','station_platform','station_carriage',{returnAt:'carriage'});
pair('brinewake_road','switchyard_road','switchyard','brinewake',{returnAt:'brinewake'});
pair('floodworks','pumps_exit','brinewake','flood_pumps',{returnAt:'floodworks'});
pair('service_passage','pumps_return','flood_pumps','flood_passage',{returnAt:'passage'});
pair('records_vault','passage_return','flood_passage','flood_vault',{returnAt:'vault'});
pair('glassroot_road','brinewake_return','brinewake','glassroot',{returnAt:'glassroot'});
pair('observatory','greenhouse_exit','glassroot','observatory_greenhouse',{returnAt:'observatory'});
pair('lens_room','greenhouse_return','observatory_greenhouse','observatory_lens',{returnAt:'lens'});
pair('buried_regulator','lens_return','observatory_lens','observatory_regulator',{returnAt:'regulator'});
pair('crownward_road','glassroot_return','glassroot','crownward',{returnAt:'crownward'});
pair('civic_archive','archive_exit','crownward','archive_exhibits',{returnAt:'archive'});
pair('restricted_records','exhibits_return','archive_exhibits','archive_records',{returnAt:'records'});
pair('enforcement','records_return','archive_records','archive_enforcement',{returnAt:'enforcement',requires:all(event('reset_location'),event('voss_offer')),reason:'Record the shutdown authority and give Voss an explicit response before entering enforcement.'});
pair('spire','spire_exit','market','spire_distribution',{returnAt:'spire'});
pair('echo_galleries','distribution_return','spire_distribution','spire_echoes',{returnAt:'echoes'});
pair('control_crown','echoes_return','spire_echoes','spire_crown',{returnAt:'crown'});
routes.service_descent={id:'service_descent',from:'spire_echoes',to:'market',point:'service_descent',arrival:'spire',requires:event('choir_passage_open'),reason:'Open the independent service bridge before using its Lantern descent.',mode:'walk'};
pair('memorial_line','memorial_exit','switchyard','memorial_tunnel',{returnAt:'memorial'});
pair('memorial_platform','tunnel_return','memorial_tunnel','memorial_platform',{returnAt:'platform'});
export const ROUTES=frozen(routes);
export const TOWNS=frozen(['market','switchyard','brinewake','glassroot','crownward']);
export const FERRY_STOPS=frozen(['market','brinewake','glassroot']);

export const archiveEntrance=profile=>({official:'civic_archive',workers:'staff_entrance',maintenance:'service_entrance'})[profile.journey?.choices.archive_approach]??'civic_archive';
export function routesFrom(profile){
  const result=Object.values(ROUTES).filter(r=>r.from===profile.area).map(r=>r.id==='civic_archive'?{...r,point:archiveEntrance(profile),arrival:profile.journey?.choices.archive_approach??r.arrival}:r);
  if(TOWNS.includes(profile.area))for(const to of TOWNS.filter(id=>id!==profile.area))result.push({id:'tram:'+to,from:profile.area,to,point:'tram',arrival:'tram',mode:'tram',requires:all(event('tram_restored'),WORLD[to].requires??all()),reason:'Restore the tram and open the destination’s district route first.'});
  if(FERRY_STOPS.includes(profile.area))for(const to of FERRY_STOPS.filter(id=>id!==profile.area))result.push({id:'ferry:'+to,from:profile.area,to,point:'ferry',arrival:'ferry',mode:'ferry',requires:all(event('floodworks_restored'),WORLD[to].requires??all()),reason:'Restore the floodworks to reopen the ferry route.'});
  return result.sort((a,b)=>(a.id.includes('shortcut')?-1:0)-(b.id.includes('shortcut')?-1:0));
}
export function destinationStatus(profile,area,scenes){
  if(!Object.hasOwn(WORLD,area))return {available:false,reason:'This destination is not on the city map.'};
  const node=WORLD[area];
  if(!meets(profile,node.requires))return {available:false,reason:node.reason};
  if(!Object.hasOwn(scenes,area))return {available:false,reason:node.name+' is still being built. Your lead is saved.'};
  return {available:true,reason:area===profile.area?'You are here.':'Route available.'};
}
export function planTravel(profile,id,scenes){
  const route=routesFrom(profile).find(r=>r.id===id);
  if(!route)return {reason:'This route is not here.'};
  if(!meets(profile,route.requires))return {reason:route.reason};
  const destination=destinationStatus(profile,route.to,scenes);if(!destination.available)return {reason:destination.reason};
  const scene=scenes[route.to],spawn=scene.entries?.[route.arrival]??scene.spawn;
  if(!spawn||!Number.isFinite(spawn.x)||!Number.isFinite(spawn.y))return {reason:'This route has no safe arrival point yet.'};
  return {id:route.id,from:route.from,area:route.to,spawn:{...spawn},mode:route.mode};
}
export function routeTo(profile,target,scenes){
  if(target===profile.area)return [];
  // Once restored, the city map leads town-to-town travellers to the tram stop.
  // Manual roads stay available through their own world interactions.
  const tram=routesFrom(profile).find(route=>route.mode==='tram'&&route.to===target);
  if(tram&&!planTravel(profile,tram.id,scenes).reason)return [tram];
  const queue=[{area:profile.area,path:[]}],seen=new Set([profile.area]);
  for(const current of queue)for(const route of routesFrom({...profile,area:current.area})){
    if(seen.has(route.to)||planTravel({...profile,area:current.area},route.id,scenes).reason)continue;
    const path=[...current.path,route];if(route.to===target)return path;seen.add(route.to);queue.push({area:route.to,path});
  }
  return null;
}
export function movedProfile(profile,route,scenes){
  const checked=planTravel(profile,route.id,scenes);if(checked.reason)return {profile,reason:checked.reason};
  return {profile:{...structuredClone(profile),area:checked.area,x:checked.spawn.x,y:checked.spawn.y},route:checked};
}
