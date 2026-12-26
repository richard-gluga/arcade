import {neonRequiem} from './save-contract.js';
const {SKILLS,skillAvailable,equipmentModifiers}=neonRequiem.progression;
// The simulation is deliberately independent of rendering, storage and the network.
export const WIDTH = 1536, HEIGHT = 1024;
export const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
export const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const HEROES = [
  { name: 'Kai', role: 'Riftblade', sprite: 0, hp: 170, mp: 32, attack: 28, spell: 37 },
  { name: 'Lyra', role: 'Spell engineer', sprite: 2, hp: 138, mp: 48, attack: 21, spell: 47 },
];
export const levelFor = xp => Math.min(20, 1 + Math.floor(Math.sqrt(xp / 80)));
export const stats = (id, xp) => { const h = HEROES[id], level = levelFor(xp); return { ...h, level, maxHp: h.hp + (level - 1) * 18, maxMp: h.mp + (level - 1) * 4, attack: h.attack + (level - 1) * 4, spell: h.spell + (level - 1) * 5 }; };
export const freshProfile = () => ({ version: 1, started: false, quest: 0, area: 'market', x: 785, y: 740, hp: [170, 138], mp: [32, 48], xp: 0, credits: 60, potions: 3, ethers: 2, chest: false, battles: 0, score: 0, burst: 0, records: { resonance: 0 } });
export function restoreParty(p) { HEROES.forEach((_, i) => { const s = stats(i, p.xp); p.hp[i] = s.maxHp; p.mp[i] = s.maxMp; }); }

// Hand-authored walk polygons match the painted floor. No walking through buildings or the void.
export const AREAS = {
  market: {
    name: 'Lantern District', subtitle: 'SECTOR 07 · LOWER CITY', safe: true,
    polygons: [
      [[570,1010],[1030,1010],[1360,770],[1420,650],[1290,598],[1110,495],[895,452],[650,484],[490,615],[485,717],[598,800]],
      [[208,611],[364,668],[558,579],[568,513],[435,467],[350,524]],
      [[434,566],[554,534],[693,610],[578,691],[444,645]],
      [[700,502],[887,486],[826,344],[736,340]],
      [[1190,638],[1402,648],[1400,555],[1320,523]],
    ],
    points: [
      { id: 'lyra', name: 'Lyra', role: 'Spell engineer', x: 936, y: 574, sprite: 2, icon: '!', color: '#abead8' },
      { id: 'mira', name: 'Mira', role: 'Street medic', x: 652, y: 669, sprite: 3, icon: '+', color: '#e6bd82' },
      { id: 'ren', name: 'Ren', role: 'Noodles & supplies', x: 350, y: 590, sprite: 4, icon: '…', color: '#e6bd82' },
      { id: 'sentinel', name: 'Off-duty sentinel', role: 'City watch', x: 1148, y: 668, sprite: 5, icon: '…', color: '#b4bbc1' },
      { id: 'shrine', name: 'Memory shrine', role: 'Restore HP & MP', x: 783, y: 383, sprite: null, icon: '◇', color: '#abead8' },
      { id: 'gate', name: 'Hollow Reactor', role: 'Enter dungeon', x: 1340, y: 599, sprite: null, icon: '↗', color: '#abead8' },
    ],
  },
  reactor: {
    name: 'Hollow Reactor', subtitle: 'SUBLEVEL 03 · AETHERWORKS', safe: false,
    polygons: [
      [[222,824],[402,910],[706,869],[1036,612],[1194,421],[977,333],[639,397],[317,592],[217,702]],
      [[969,428],[1335,412],[1372,379],[1240,301],[1090,312]],
    ],
    points: [
      { id: 'exit', name: 'Lantern District', role: 'Return to the surface', x: 294, y: 805, sprite: null, icon: '↙', color: '#e6bd82' },
      { id: 'cache', name: 'Forgotten supply cache', role: 'Investigate', x: 470, y: 560, sprite: null, icon: '◇', color: '#e6bd82' },
      { id: 'conduit', name: 'Memory conduit', role: 'Restore HP & MP', x: 766, y: 566, sprite: null, icon: '✧', color: '#abead8' },
      { id: 'warden', name: 'The Hollow Warden', role: 'Reactor guardian', x: 1120, y: 381, sprite: 7, icon: '!', color: '#ed9a85' },
    ],
  },
};
// Opening campaign rooms. Their entry points are settled exploration positions;
// exits and manual return paths are never removed by a power-routing choice.
AREAS.market.spawn = {x:785,y:740};
AREAS.market.points = AREAS.market.points.filter(p=>p.id!=='mira');
AREAS.market.points.push({id:'clinic',name:'Mira’s clinic',role:'Care and the patient family',x:652,y:669,sprite:null,icon:'+',color:'#e6bd82'}, {id:'switchyard',name:'Switchyard road',role:'Northern service road',x:1060,y:520,sprite:null,icon:'↗',color:'#abead8'});
Object.assign(AREAS.market.points.find(p=>p.id==='sentinel'),{name:'Orin',role:'Off-duty sentinel'});
const point=(id,name,role,x,y,sprite=null,icon='◇')=>({id,name,role,x,y,sprite,icon,color:sprite===null?'#abead8':'#e6bd82'});
AREAS.clinic={name:'Mira’s clinic',subtitle:'LANTERN DISTRICT · COMMUNITY CARE',safe:true,background:'clinic',spawn:{x:785,y:810},polygons:[[[280,900],[1240,900],[1290,590],[1090,510],[580,500],[310,610]]],points:[
  point('clinic_exit','Lantern District','Return to the plaza',340,795,null,'↙'),point('mira','Mira','Street medic',580,565,3,'+'),point('elin','Elin','Patient · a familiar keepsake',1050,575,8,'…'),point('june','June','Elin’s daughter',1150,670,9,'…'),point('heart','Clinic regulator','An isolated emergency loop',800,535,null,'✧'),
]};
AREAS.clinic.points.push(point('clinic_rest','Quiet clinic seat','Optional rest and free recovery',785,700,null,'…'));
AREAS.reactor.name='Reactor intake';AREAS.reactor.spawn={x:340,y:792};
AREAS.reactor.points=[point('exit','Lantern District','Return to the surface',294,805,null,'↙'),point('chart','Circuit diagram','Read the three labelled circuits',470,560),point('selector','Power selector','OFF · SERVICE · LIFT',766,566),point('intake_drone','Intake drone','A machine blocks the service approach',930,465,6,'!'),point('service_bridge','Service bridge','Maintenance galleries',1120,381,null,'↗'),point('shortcut_return','Maintenance shortcut','A hand-operated return route',1250,365,null,'↗')];
AREAS.reactor_gallery={name:'Maintenance galleries',subtitle:'HOLLOW REACTOR · AUXILIARY CIRCUITS',safe:false,background:'reactor-gallery',spawn:{x:340,y:792},polygons:[[[95,855],[207,915],[670,650],[542,577]],[[430,580],[657,659],[1160,389],[1037,334],[934,373],[796,412],[638,409],[477,446],[263,455],[253,477],[394,533]],[[934,373],[1159,415],[1389,277],[1278,201],[1108,210],[1037,334]]],points:[
  point('gallery_exit','Intake stairs','Manual return to the selector',294,805,null,'↙'),point('bridge_latch','Bridge latch','Keep the service bridge open',460,700),point('gallery_sentinel','Gallery sentinel','Armored maintenance sentry',650,660,5,'!'),point('containment','Containment panel','Secure the independent feed',970,420),point('cache','Forgotten supply cache','Optional preparation',470,560),point('conduit','Memory conduit','Restore HP & MP',766,566,null,'✧'),point('shortcut','Maintenance door','Release the mechanical lock',1120,381),point('lift','Heart chamber lift','Requires LIFT power',1370,270,null,'↗'),point('maintenance_log','Maintenance log','Read the occupancy record',880,500),
]};
AREAS.reactor_heart={name:'Heart chamber',subtitle:'HOLLOW REACTOR · CONTAINMENT CORE',safe:false,background:'reactor-heart',spawn:{x:340,y:792},polygons:[[[160,735],[310,849],[567,855],[628,741],[571,665],[428,668],[297,707]],[[350,686],[566,710],[873,519],[710,478]],[[688,449],[702,487],[797,535],[988,497],[1073,440],[1064,380],[975,356],[810,369]],[[962,377],[1074,439],[1304,312],[1174,263]],[[1012,193],[1094,273],[1300,310],[1508,276],[1530,204],[1456,132],[1278,113],[1088,137]]],points:[point('heart_exit','Manual stairs','Return to maintenance',294,805,null,'↙'),point('warden','The Hollow Warden','Control shell · containment remains separate',1260,290,7,'!'),point('containment_echo','Containment feed','A steady independent pulse',766,566,null,'✧')]};
// Named arrivals prevent a return trip from placing the party at the wrong door.
AREAS.market.entries={clinic:{x:700,y:710},reactor:{x:1250,y:647},switchyard:{x:1060,y:580},tram:{x:1060,y:580},ferry:{x:500,y:650},spire:{x:975,y:860}};
AREAS.reactor.entries={service:{x:1070,y:450},shortcut:{x:1190,y:395}};
AREAS.reactor_gallery.entries={shortcut:{x:1080,y:415},lift:{x:1280,y:310}};
AREAS.switchyard={name:'Switchyard',subtitle:'CHAPTER 02 · THE LAST TRAIN',safe:true,background:'switchyard',spawn:{x:780,y:900},polygons:[
  [[570,1023],[990,1023],[1000,920],[900,820],[1070,750],[1150,650],[970,610],[700,610],[650,540],[310,510],[210,620],[440,700],[600,790],[680,840]],
  [[280,520],[650,560],[690,480],[880,470],[960,520],[1260,600],[1380,650],[1450,610],[1320,540],[1190,520],[1170,505],[1090,480],[1020,475],[970,430],[870,410],[640,405],[550,440],[390,430]],
  [[930,485],[915,600],[1060,700],[1280,630],[1260,560],[1110,515]],
  [[690,435],[850,435],[830,290],[710,290]],
  [[1230,605],[1250,700],[1340,750],[1450,690],[1420,620]],
],points:[
  point('tamsin','Tamsin','Rail mechanic · missing workers',460,480,10,'…'),
  point('pell','Pell','Retired conductor · paper records',1030,555,11,'…'),
  point('timetable','Timetable board','Compare the last departure',790,625),
  point('canteen','Workers’ canteen','Supplies and a warm meal',1210,590,null,'+'),
  point('rail_conduit','Public recovery kiosk','Restore HP & MP · Free',235,625,null,'✧'),
  point('station','Sealed station','Signal room and old platforms',770,325,null,'↗'),
  point('lantern_road','Lantern road','Return to the clinic district',780,970,null,'↙'),
  point('brinewake_road','Canal road','Toward Brinewake',1360,685,null,'↗'),
  point('memorial_line','Memorial Line','Disused service passage',610,440,null,'↖'),
],entries:{entrance:{x:780,y:900},station:{x:770,y:385},brinewake:{x:1320,y:670},memorial:{x:580,y:470},tram:{x:950,y:455}}};
AREAS.station_signals={name:'Station signal room',subtitle:'SEALED STATION · ROUTE CONTROL',safe:false,background:'station-signals',spawn:{x:360,y:850},polygons:[[[130,955],[410,990],[1440,990],[1410,640],[1290,520],[1150,470],[360,465],[220,550],[290,700],[300,840],[135,880]],[[1230,600],[1450,600],[1460,390],[1340,375]]],points:[
  point('station_exit','Switchyard','Return to the town',180,910,null,'↙'),point('signal_diagram','Route diagram','Written announcement and maintenance instructions',750,500),point('signals','Signal selectors','Departure · Diverter · Return feed',900,540),point('signal_sentry','Signal sentry','Lightning breaks its ward',1080,625,6,'!'),point('station_conduit','Recovery socket','Restore HP & MP · Free',285,560,null,'✧'),point('platform','Abandoned platforms','Follow the reconstructed route',1380,460,null,'↗'),
],entries:{platform:{x:1320,y:545}}};
AREAS.station_platform={name:'Abandoned platforms',subtitle:'SEALED STATION · PLATFORM NINE',safe:false,background:'station-platform',spawn:{x:750,y:875},polygons:[[[570,1023],[840,1023],[1040,770],[1020,660],[1290,465],[1400,310],[1260,285],[1000,340],[780,365],[560,440],[270,485],[190,540],[330,580],[570,700],[630,765]],[[360,480],[620,470],[610,420],[400,425]]],points:[
  point('signals_return','Signal room','Manual return passage',680,930,null,'↙'),point('track_selector','Platform selector','LOCAL · DEPOT · NINE',650,675),point('platform_sentry','Platform sentry','Fire weakens the armor',940,585,5,'!'),point('platform_log','Service desk','Old rescue and transfer records',480,460),point('carriage','Memory carriage','Board the stationary coach',1320,365,null,'↗'),
],entries:{carriage:{x:1260,y:410}}};
AREAS.station_carriage={name:'Memory carriage',subtitle:'SEALED STATION · THE LAST DEPARTURE',safe:false,background:'station-carriage',spawn:{x:540,y:850},polygons:[[[175,875],[340,990],[1200,1020],[1280,600],[1370,260],[1290,190],[1120,200],[950,350],[790,480],[590,650],[430,780],[275,760],[190,780]]],points:[
  point('platform_return','Platform Nine','Leave the stationary carriage',250,840,null,'↙'),point('lunch_tin','Lunch tin & shift ticket','Evidence review · passenger belongings',650,645),point('punch_register','Ticket punch register','Evidence review · boarding count',1200,700),point('transfer_sleeve','Transfer sleeve','Evidence review · destination and orders',1130,350),point('carriage_review','Cross-reference the evidence','Record the passenger conclusion',960,570),point('testimony_terminal','Testimony terminal','An isolated service channel',1240,560,null,'✧'),point('conductor','The Conductor','Rail guardian · control bulkhead',1220,250,12,'!'),
]};
AREAS.station_carriage.points.push(point('reserved_seat','Reserved seat','Tomas’s engraved rail token',870,650));
AREAS.market.points.push(point('tram','District tram','Restored district connection',980,515,null,'↔'));
AREAS.switchyard.points.push(point('tram','District tram','Return to Lantern by rail',950,455,null,'↔'),point('workshop_repair','Workshop relay','Help Lyra replace a misleading warning lamp',570,480,null,'◇'));
AREAS.brinewake={name:'Brinewake',subtitle:'CHAPTER 03 · THE DROWNED REGISTER',safe:true,spawn:{x:650,y:800},polygons:[
  [[580,920],[975,730],[940,650],[900,580],[980,500],[1150,450],[1350,420],[1390,360],[1260,350],[1070,340],[980,315],[890,320],[700,325],[580,340],[490,395],[310,420],[370,470],[700,480],[760,595],[730,650],[590,730],[470,790]],
  [[900,560],[1200,610],[1200,540],[1110,490],[1080,430],[980,440]],
  [[0,520],[0,610],[500,1023],[720,1023],[480,800],[200,590]],
  [[1320,400],[1510,325],[1535,270],[1420,280]],
],points:[
  point('sela','Sela','Ferry captain · flood response',1070,555,16,'…'),point('edda','Edda','Community archivist · paper records',450,425,17,'…'),point('register','Paper register','Dated households and cabinet index',560,405),
  point('bathhouse','Bathhouse refuge','Restore HP & MP · Free',800,355,null,'✧'),point('supplies','Public supply counter','Capsules and ether cells',950,355,null,'+'),
  point('switchyard_road','Canal road','Return to Switchyard',360,900,null,'↙'),point('tram','District tram','Restored rail connection',190,590,null,'↔'),point('ferry','Ferry landing','Passage after flood control repairs',1180,580,null,'↔'),
  point('floodworks','Floodworks approach','Maintenance access beside the spillway',1120,380,null,'↗'),point('glassroot_road','Upper canal road','Toward Glassroot',1460,320,null,'↗'),
],entries:{entrance:{x:650,y:800},tram:{x:220,y:620},ferry:{x:1150,y:575},floodworks:{x:1090,y:405},glassroot:{x:1410,y:350}}};

AREAS.brinewake.points.push(point('watch_colleague','Watch colleague','Bathhouse desk · voluntary testimony',665,465,null,'…'));
AREAS.flood_pumps={name:'Pump galleries',subtitle:'FLOODWORKS · SERVICE WATER CONTROL',safe:false,background:'flood-pumps',spawn:{x:260,y:875},polygons:[
  [[0,1023],[370,1023],[560,750],[745,630],[940,510],[1250,400],[1320,300],[1390,180],[1260,170],[1170,270],[1010,320],[700,400],[530,430],[320,510],[340,590],[0,840]],
],points:[
  point('pumps_exit','Brinewake','Raised manual return',150,910,null,'↙'),point('water_panel','Water-route selector','Preview HOLD · SERVICE DRAIN · VAULT BYPASS',670,430),point('water_diagram','Service-water diagram','Read the circuit and level gauge',1010,350),point('pump_sentry','Pump sentry','Lightning breaks its ward',1000,470,6,'!'),point('flood_recovery','Recovery socket','Restore HP & MP · Free',365,550,null,'✧'),point('service_passage','Residential passage','Record the service latch before crossing',1310,235,null,'↗'),
],entries:{passage:{x:1250,y:320}}};
AREAS.flood_passage={name:'Residential service passage',subtitle:'FLOODWORKS · ELECTRICAL ISOLATION',safe:false,background:'flood-passage',spawn:{x:250,y:820},polygons:[
  [[0,840],[0,1005],[590,680],[700,600],[830,565],[1030,440],[1270,350],[1360,225],[1330,195],[1240,240],[1120,300],[950,330],[830,380],[620,490],[440,570]],
  [[440,570],[620,490],[660,415],[820,390],[950,350],[840,340],[700,330],[550,305],[320,280],[200,320],[140,350],[300,390],[510,430]],
],points:[
  point('pumps_return','Pump galleries','Raised manual return to the water selector',170,875,null,'↙'),point('grounding','Grounding cabinet','Preview CONNECTED · DISCONNECTED',800,365),point('passage_sentry','Passage sentry','Fire weakens its armor',1080,385,5,'!'),point('crew_sentry','Mooring sentry','Optional · release the relief skiff',590,390,5,'!'),point('dock_mechanic','Dock mechanic','Relief crew · optional assistance',350,335,22,'…'),point('pump_technician','Pump technician','Relief crew · grounding advice',455,350,23,'…'),point('relief_skiff','Relief skiff','Crew and equipment release',530,380),point('records_vault','Municipal vault','Recorded electrical isolation required',1300,270,null,'↗'),
],entries:{vault:{x:1240,y:320}}};
AREAS.flood_vault={name:'Municipal records vault',subtitle:'FLOODWORKS · ORIGINAL EMERGENCY ORDERS',safe:false,background:'flood-vault',spawn:{x:230,y:890},polygons:[
  [[0,960],[100,1023],[530,760],[720,650],[910,535],[1110,450],[1300,380],[1410,320],[1410,235],[1320,190],[1170,200],[990,245],[880,315],[690,345],[500,395],[455,480],[550,520],[360,650],[270,750],[0,910]],
  [[455,480],[550,520],[360,650],[220,585],[150,580],[160,550],[300,500],[290,455]],
],points:[
  point('passage_return','Residential passage','Raised manual return',150,930,null,'↙'),point('emergency_order','Original authorization','Paper review · seventy-two hours',480,445),point('renewal_folios','Renewal folios','Paper review · subsequent administrations',680,355),point('requiem_schedule','Current Requiem schedule','Paper review · living residents',865,325),point('orders_review','Cross-reference the originals','Record the emergency-order conclusion',780,490),point('dispatch_desk','Dispatch desk','Rescue-service ledgers',350,510),point('flood_recovery','Recovery socket','Restore HP & MP · Free',340,770,null,'✧'),point('dredger','The Dredger','Mechanical pump controller · braced hull',1220,285,18,'!'),
]};
AREAS.brinewake.points.push(point('homes','Reopened homes','Public drainage and relief',1020,525),point('bathhouse_repair','Bathhouse isolator','Ask workers about the manual shutoff',865,360),point('dock_mechanic','Dock mechanic','Relief crew · continuing repairs',975,470,22,'…'),point('pump_technician','Pump technician','Relief crew · equipment',800,680,23,'…'));


AREAS.glassroot={name:'Glassroot',subtitle:'CHAPTER 04 · WHAT THE GARDEN KEEPS',safe:true,spawn:{x:760,y:835},polygons:[
  [[380,890],[1260,965],[1260,880],[1190,755],[1100,660],[1090,620],[1150,620],[1210,660],[1350,690],[1450,650],[1440,590],[1300,550],[1180,510],[1150,450],[1070,420],[880,415],[740,405],[650,380],[540,370],[440,395],[510,440],[565,485],[620,555],[590,650],[520,700],[440,740],[400,810]],
  [[880,430],[1070,430],[1050,310],[1010,270],[925,280],[910,340]],
  [[130,1023],[1380,1023],[1260,925],[380,855],[130,850]],
  [[130,895],[270,900],[250,790],[220,700],[240,620],[200,570],[100,510],[0,455],[0,540],[125,620],[145,730],[130,820]],
  [[1300,690],[1440,635],[1525,730],[1510,785],[1390,790],[1320,750]],
],points:[
  point('iona','Iona','Former mentor · independent regulators',600,450,24,'…'),point('nemi','Nemi','Hospice gardener · seed exchange',1150,570,25,'…'),
  point('hospice','Hospice veranda','Restore HP & MP · Free',545,385,null,'✧'),point('seed_exchange','Seed exchange counter','Road supplies · capsules and ether',1280,585,null,'+'),point('service_drawings','Service drawings','Original circuit history and labels',740,435),point('capacity_meter','Capacity meter','Read the measured limit',820,435),point('hospice_garden','Hospice garden','Care beds and future planting',1080,715),
  point('brinewake_return','Brinewake road','Return along the raised canal',250,925,null,'↙'),point('tram','District tram','Restored town connections',470,760,null,'↔'),point('ferry','Ferry landing','Public district passenger boat',125,555,null,'↔'),point('observatory','Rootbound Observatory','Greenhouse, lenses and buried regulator',990,325,null,'↗'),point('crownward_road','Crownward approach','Stairs toward the upper city',1450,735,null,'↗'),
],entries:{entrance:{x:760,y:835},brinewake:{x:500,y:920},tram:{x:500,y:775},ferry:{x:145,y:590},observatory:{x:990,y:395},crownward:{x:1400,y:730}}};

AREAS.glassroot.points.push(point('hospice_panel','Hospice diagnostic panel','Consult carers · optional repair',680,590));
AREAS.observatory_greenhouse={name:'Observatory greenhouse',subtitle:'ROOTBOUND OBSERVATORY · LIVING CONDUCTORS',safe:false,background:'observatory-greenhouse',spawn:{x:590,y:925},polygons:[
  [[560,1023],[890,1023],[1535,790],[1535,480],[1420,440],[1300,405],[1170,445],[1050,420],[900,385],[780,370],[690,345],[560,330],[540,365],[480,390],[460,475],[330,550],[290,555],[415,650],[550,765],[550,865]],
  [[0,880],[210,1023],[610,1023],[650,945],[540,900],[420,875],[150,820],[0,790]],
  [[1270,450],[1510,465],[1515,300],[1400,240],[1330,280],[1310,370]],
],points:[
  point('greenhouse_exit','Glassroot','Manual return to the village',400,955,null,'↙'),point('root_diagram','Living-circuit diagram','Garden branch · regulator branch',690,365),point('root_selector','Root selector','Preview the living conductor route',830,395),point('root_sentry','Root sentry','Lightning breaks its ward',1010,600,6,'!'),point('seed_tray','Protected seed tray','Optional · independent reserve',390,545),point('observatory_recovery','Recovery socket','Restore HP & MP · Free',575,740,null,'✧'),point('lens_room','Lens chamber','Secure the greenhouse service latch',1400,360,null,'↗'),
],entries:{lens:{x:1370,y:420}}};
AREAS.observatory_lens={name:'Lens chamber',subtitle:'ROOTBOUND OBSERVATORY · ACCOUNTS & APPARATUS',safe:false,background:'observatory-lens',spawn:{x:300,y:780},polygons:[
  [[205,750],[485,845],[775,980],[1190,980],[1435,830],[1380,760],[1280,670],[1290,530],[1220,480],[1090,450],[1090,410],[970,390],[890,390],[860,430],[710,430],[690,380],[600,385],[600,430],[480,445],[330,480],[300,550],[200,610]],
  [[0,960],[180,1023],[365,850],[395,790],[280,730],[205,730],[155,805]],
  [[1250,540],[1360,520],[1510,400],[1490,260],[1410,225],[1345,265],[1400,350],[1370,410],[1280,450]],
],obstacles:[[[850,500],[985,490],[1010,625],[960,665],[850,645]]],points:[
  point('greenhouse_return','Greenhouse','Manual return to free recovery',240,850,null,'↙'),point('intake_lens','Intake shutter','CLOSED · FILTERED · CLEAR',430,465),point('transfer_lens','Transfer prism','BYPASS · FOCUS · SCATTER',785,445),point('receiver_lens','Receiver shutter','SERVICE · STORE · DUMP',1160,480),point('lens_diagram','Optical route diagram','Read the labelled service path',555,445),point('lens_sentry','Lens sentry','Fire weakens its armor',1050,695,5,'!'),point('public_account','Dedication recording','A fixed public account',280,565),point('worker_account','Worker’s handover','A fixed maintenance recording',1260,720),point('physical_record','Sealed test strip','Dated apparatus and isolation order',940,690),point('lens_review','Cross-reference & align','Record the evidence and optical route',750,595),point('buried_regulator','Buried regulator','Recorded alignment required',1440,325,null,'↗'),
],entries:{regulator:{x:1400,y:385}}};
AREAS.observatory_regulator={name:'Buried regulator',subtitle:'ROOTBOUND OBSERVATORY · LOCAL STABILIZATION',safe:false,background:'observatory-regulator',spawn:{x:550,y:895},polygons:[
  [[560,1023],[1170,1015],[1420,870],[1460,635],[1380,575],[1260,535],[1240,490],[1290,440],[1260,390],[1120,365],[960,385],[910,445],[880,490],[810,480],[720,480],[650,505],[600,565],[370,565],[260,600],[215,640],[370,715],[535,830],[560,910]],
  [[135,755],[270,865],[325,1000],[465,1023],[610,1023],[590,910],[490,835],[370,760],[260,700],[190,695]],
],points:[
  point('lens_return','Lens chamber','Manual return to the surface',400,940,null,'↙'),point('observatory_recovery','Recovery socket','Restore HP & MP · Free',315,600,null,'✧'),point('regulator_reference','Regulator service record','Support roots and public load test',655,535),point('glasshart','The Glasshart','Guardian with two targetable support roots',1100,430,26,'!'),
]};
AREAS.glassroot.points.push(point('hospice_rest','Hospice bench','Lyra’s account and a quiet rest',660,465,null,'…'));


AREAS.memorial_tunnel={name:'Memorial Line tunnel',subtitle:'OPTIONAL ROUTE · RETAINED RECORDS',safe:true,background:'memorial-tunnel',spawn:{x:480,y:850},polygons:[
  [[300,800],[450,1010],[850,1010],[1020,820],[1210,700],[1490,550],[1490,330],[1370,330],[1280,450],[1100,490],[820,560],[590,620],[330,700]],
],points:[
  point('memorial_exit','Switchyard','Manual return to town',380,850,null,'↙'),point('memorial_recovery','Recovery socket','Restore HP & MP · Free',350,730,null,'✧'),point('freight_tags','Freight tags','Ren’s route · corroborating copy',550,640),point('memorial_reader','Isolated reader','Preview the safe local signal trace',815,580),point('shift_board','Rescue shift board','Kai’s unit · a retained work tag',1110,520),point('memorial_platform','Memorial platform','A manual service latch',1430,390,null,'↗'),
],entries:{platform:{x:1380,y:460}}};
AREAS.memorial_platform={name:'Memorial platform',subtitle:'OPTIONAL ROUTE · THE PASSENGER RECORD',safe:false,background:'memorial-platform',spawn:{x:360,y:620},polygons:[
  [[200,580],[340,500],[500,440],[900,340],[1110,300],[1250,390],[1450,420],[1535,500],[1535,700],[760,1000],[400,730]],
],points:[
  point('tunnel_return','Service tunnel','Manual return to Switchyard',230,580,null,'↙'),point('memorial_recovery','Recovery socket','Restore HP & MP · Free',350,520,null,'✧'),point('passenger_record','Passenger recording','Fixed voice and written transcript',780,390),point('memorial_keeper','Memorial Keeper','Adaptive signal guardian',1110,570,32,'!'),point('passenger_case','Passenger case','Corroborating records and spare service token',1380,450),
]};

AREAS.crownward={name:'Crownward',subtitle:'CHAPTER 05 · THOSE ABOVE THE RAIN',safe:true,background:'crownward',spawn:{x:480,y:800},polygons:[
  [[120,610],[330,520],[420,450],[650,415],[715,350],[1005,335],[1080,280],[1240,280],[1280,350],[1350,370],[1360,485],[1490,520],[1490,640],[1220,705],[1160,775],[970,820],[735,900],[350,810],[170,710]],
  [[100,900],[330,1020],[620,1020],[735,900],[350,790],[260,760],[160,840]],
],obstacles:[[[1230,495],[1320,480],[1380,535],[1360,595],[1335,625],[1270,610],[1240,560]],[[990,755],[1090,710],[1535,650],[1535,1023],[900,1023],[920,850]]],points:[
  point('glassroot_return','Glassroot road','Return to the conservatory district',360,900,null,'↙'),point('sen','Registrar Sen','Original-file inspection desk',520,445,36,'…'),point('joss','Joss','Gallery attendant · staff support',350,545,38,'…'),point('daro','Daro','Maintenance inspection',1200,480,37,'…'),point('veya','Veya','Upper-city resident',1190,630,39,'…'),point('civic_notice','Access docket','Recorded request and approach',800,375),point('civic_recovery','Public recovery','Restore HP & MP · Free',155,630,null,'✧'),point('civic_supplies','Road supplies','Capsules and ether cells',280,650),point('plaza_bench','Sheltered bench','A quiet place beside the square',1100,685,null,'…'),point('civic_archive','Civic Archive','Front gallery entrance',1140,315,null,'↗'),point('staff_entrance','Staff arcade','Accompanied gallery inspection',205,595,null,'↗'),point('service_entrance','Service lift','Isolated maintenance access',1440,550,null,'↗'),point('tram','District tram','Travel between open districts',1000,725,null,'◇'),
],entries:{tram:{x:970,y:720},archive:{x:1130,y:370}}};
AREAS.archive_exhibits={name:'Public gallery',subtitle:'CIVIC ARCHIVE · PUBLIC HISTORY',safe:false,background:'archive-exhibits',spawn:{x:440,y:860},polygons:[
  [[150,580],[280,465],[330,430],[600,435],[665,450],[925,465],[1280,505],[1380,600],[1475,650],[1450,1000],[350,1000],[330,860],[250,705],[170,655]],
],obstacles:[[[0,550],[250,585],[290,660],[330,780],[350,1023],[0,1023]],[[1290,710],[1380,670],[1535,680],[1535,1023],[1200,1023],[1220,865]]],points:[
  point('archive_exit','Civic plaza','Manual return to public care',400,900,null,'↙'),point('gallery_arrival','Inspection log','Your recorded access approach',430,790),point('gallery_recovery','Recovery socket','Restore HP & MP · Free',300,485,null,'✧'),point('charter_display','Founding charter','Restore the omitted scope',450,455),point('emergency_display','Emergency addendum','Restore the omitted expiry',780,480),point('current_display','Current district schedule','Restore the omitted targets',1110,515),point('catalogue_desk','Original catalogue','Compare captions and source references',1300,565),point('archive_sentry','Archive indexer','Lightning breaks its ward',950,650,6,'!'),point('restricted_records','Restricted records','Original routing file · cabinet RC-4',1410,650,null,'↗'),
],entries:{official:{x:440,y:860},workers:{x:335,y:575},maintenance:{x:1190,y:750},records:{x:1360,y:650}}};
AREAS.archive_records={name:'Original records',subtitle:'CIVIC ARCHIVE · RESTRICTED FILES',safe:false,background:'archive-records',spawn:{x:270,y:620},polygons:[
  [[280,360],[595,350],[1025,405],[1305,420],[1345,535],[1430,680],[1480,980],[70,980],[100,730],[230,530]],
  [[45,710],[145,735],[270,500],[220,455],[100,570]],
],points:[
  point('exhibits_return','Public gallery','Manual return to the gallery',140,660,null,'↙'),point('renewal_chain','Renewal originals','Separate signatures, dates and authority',430,395),point('routing_file','Cabinet RC-4','Original routing and shutdown procedure',780,395),point('care_protocol','Inhabitant care protocol','Independent shelter and present choices',1000,450),point('voss','Director Voss','The requested transfer',1140,485,40,'…'),point('kai_file','Sealed shift file','Optional personal authorization',1320,565),point('records_recovery','Recovery socket','Independent HP and MP supply',255,480,null,'✧'),point('records_sentry','Records sentry','Fire weakens its armor',790,625,5,'!'),point('enforcement','Enforcement chamber','Command seals and authority release',1410,735,null,'↗'),
],entries:{entrance:{x:270,y:620},enforcement:{x:1340,y:725}}};
AREAS.archive_enforcement={name:'Command chamber',subtitle:'CIVIC ARCHIVE · ENFORCEMENT',safe:false,background:'archive-enforcement',spawn:{x:250,y:660},polygons:[
  [[180,610],[340,525],[480,475],[610,445],[1000,455],[1180,500],[1340,550],[1430,660],[1360,980],[270,980],[190,865],[100,710]],
],points:[
  point('records_return','Original records','Manual return to records and care',140,685,null,'↙'),point('seal_instructions','Command seal instructions','Active and next restrictions',330,595),point('enforcement_recovery','Recovery socket','Independent HP and MP supply',420,545,null,'✧'),point('adjudicator','The Adjudicator','Nonliving command guardian',900,620,41,'!'),point('martial_seal','Martial seal','Attack and Interrupt restriction',700,665,45),point('arcane_seal','Arcane seal','Arc bolt and Cinder restriction',1080,665,46),point('reset_terminal','Dispatch terminal','Current reset queue and retained orders',1270,590),
],entries:{entrance:{x:250,y:660}}};
AREAS.market.points.push(point('spire','Spire service road','Lower road · District operation',975,900,null,'↗'));
AREAS.spire_distribution={name:'Distribution chamber',subtitle:'CHOIR SPIRE · LOCAL FEEDS',safe:false,background:'spire-distribution',spawn:{x:350,y:760},polygons:[
  [[165,770],[245,650],[390,475],[510,435],[750,412],[960,438],[1230,500],[1435,575],[1480,730],[1300,915],[690,1005],[175,925]],
  [[95,790],[175,800],[300,650],[200,620],[95,735]],
],points:[
  point('spire_exit','Lantern service road','Manual return to the district',140,770,null,'↙'),point('distribution_guide','Routing diagram','Three selectors · independent care',280,620),point('feed_selector','Supply selector','Square face · ordinary power',510,470),point('timing_selector','Timing selector','Round face · crew coordination',740,450),point('ground_selector','Ground selector','Triangle face · cooling return',930,465),point('distribution_review','Latch district service','Review the three local links',790,580),point('distribution_recovery','Recovery socket','Independent HP & MP supply',345,530,null,'✧'),point('district_replies','District replies','Core roles and recorded help',490,650),point('distribution_sentry','Distribution guardian','Lightning breaks its ward',1050,690,6,'!'),point('approach_patrol','Approach patrol','Extra nonliving watch · fire weakness',1195,745,5,'!'),point('echo_galleries','Echo galleries','Manual gallery door',1400,625,null,'↗'),
],entries:{entrance:{x:350,y:760},echoes:{x:1320,y:650}}};
AREAS.spire_echoes={name:'Echo galleries',subtitle:'CHOIR SPIRE · INDEPENDENT CARE',safe:false,background:'spire-echoes',spawn:{x:380,y:730},polygons:[
  [[255,560],[440,455],[700,425],[950,400],[1190,475],[1410,580],[1465,725],[1350,955],[660,1005],[485,880],[310,735]],
  [[115,705],[180,675],[365,725],[395,810],[310,850],[220,815],[120,750]],
],points:[
  point('distribution_return','Distribution chamber','Manual return to district feeds',155,730,null,'↙'),point('service_descent','Service descent','Short return to Lantern after the passage opens',255,800,null,'↙'),point('echo_recovery','Recovery socket','Independent HP & MP supply',285,565,null,'✧'),point('fixed_recording','Fixed recording','A document cannot answer a new question',425,500),point('responsive_channel','Responsive channel','Present preferences and privacy',600,480),point('unanswered_channel','Unanswered channel','Care remains on while communication is sought',795,465),point('echo_review','Service bridge control','Separate passage access from inhabited care',880,570),point('echo_sentry','Echo guardian','Fire weakness · arcing support',1030,680,5,'!'),point('echo_coil','Arcing service coil','Ground the guardian’s support · lightning weakness',1190,730,52,'!'),point('voss_disposition','Director Voss','Evidence, acknowledgement and civilian process',1050,475,40,'…'),point('control_crown','Control crown','Manual crown passage',1400,630,null,'↗'),
],entries:{entrance:{x:380,y:730},crown:{x:1310,y:665}}};
AREAS.spire_crown={name:'Control crown',subtitle:'CHOIR SPIRE · RESET ACTUATOR',safe:false,background:'spire-crown',spawn:{x:335,y:665},polygons:[
  [[155,630],[335,480],[635,390],[965,410],[1275,520],[1425,690],[1280,790],[1060,860],[810,890],[525,850],[295,785]],
],points:[
  point('echoes_return','Echo galleries','Manual return to care and service descent',180,635,null,'↙'),point('crown_recovery','Recovery socket','Independent HP & MP supply',300,545,null,'✧'),point('engine_procedure','Shutdown procedure','Phases, supports and queued attacks',450,490),point('requiem_engine','Requiem Engine','Nonliving reset assembly · three phases',925,620,47,'!'),point('engine_martial','Martial routing seal','Siphon armor and weapon restrictions',755,665,51),point('engine_arcane','Arcane routing seal','Elemental command restriction',1090,665,52),point('queue_terminal','Reset queue','Retained authority and cancelled requisitions',1220,560),point('network_policy','Network policy console','Surviving care and future civic policy',1200,755),
],entries:{entrance:{x:335,y:665}}};
for(const [area,x,y]of [['market',700,595],['switchyard',790,640],['brinewake',780,560],['glassroot',730,760],['crownward',800,425]])AREAS[area].points.push(point('city_notice','District response','Public relay and local preparation',x,y));

export function inPolygon(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, ay] = poly[i], [bx, by] = poly[j];
    if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) inside = !inside;
  }
  return inside;
}
export const walkable = (area, x, y) => (AREAS[area]?.polygons.some(p => inPolygon(x, y, p)) ?? false)&&!AREAS[area]?.obstacles?.some(p=>inPolygon(x,y,p));
export function move(area, from, dx, dy) {
  if (walkable(area, from.x + dx, from.y + dy)) return { x: from.x + dx, y: from.y + dy };
  if (walkable(area, from.x + dx, from.y)) return { x: from.x + dx, y: from.y };
  if (walkable(area, from.x, from.y + dy)) return { x: from.x, y: from.y + dy };
  return { x: from.x, y: from.y };
}
const STEP = 18;
export function findPath(area, start, destination) {
  const cols = Math.ceil(WIDTH / STEP), rows = Math.ceil(HEIGHT / STEP);
  const key = (x, y) => y * cols + x, center = k => ({ x: (k % cols) * STEP + STEP / 2, y: Math.floor(k / cols) * STEP + STEP / 2 });
  const nodes = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) if (walkable(area, x * STEP + STEP / 2, y * STEP + STEP / 2)) nodes.push(key(x, y));
  const allowed = new Set(nodes);
  const nearest = point => nodes.reduce((best, k) => distance(center(k), point) < distance(center(best), point) ? k : best, nodes[0]);
  const clearLine=(a,b)=>{const steps=Math.ceil(distance(a,b)/3);for(let i=1;i<=steps;i++)if(!walkable(area,a.x+(b.x-a.x)*i/steps,a.y+(b.y-a.y)*i/steps))return false;return true;};
  let first=nearest(start);
  if(!clearLine(start,center(first)))first=nodes.slice().sort((a,b)=>distance(center(a),start)-distance(center(b),start)).find(k=>clearLine(start,center(k)));
  if(first===undefined)return [];
  const goal = nearest(destination), queue = [first], previous = new Map([[first, null]]);
  for (let i = 0; i < queue.length && !previous.has(goal); i++) {
    const current = queue[i], x = current % cols, y = Math.floor(current / cols);
    for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]) {
      const next = key(x + dx, y + dy);
      if (x+dx<0 || x+dx>=cols || !allowed.has(next) || previous.has(next)) continue;
      if (dx && dy && (!allowed.has(key(x+dx,y)) || !allowed.has(key(x,y+dy)))) continue;
      if(!clearLine(center(current),center(next)))continue;
      previous.set(next, current); queue.push(next);
    }
  }
  if (!previous.has(goal)) return [];
  const path = []; for (let n = goal; n !== first; n = previous.get(n)) path.unshift(center(n));
  path.unshift(center(first));
  if (walkable(area, destination.x, destination.y) && distance(center(goal), destination) < STEP && clearLine(center(goal),destination)) path.push(destination);
  return path;
}

export const ACTIONS = {
  attack: { name: 'Attack', icon: '⚔', text: 'A precise physical strike.', cost: 0, target: 'enemy' },
  spark: { name: 'Arc bolt', icon: 'ϟ', text: 'Lightning magic. Breaks machine wards.', cost: 7, target: 'enemy', element: 'lightning' },
  fire: { name: 'Cinder', icon: '♨', text: 'Fire magic. Melts heavy armor.', cost: 7, target: 'enemy', element: 'fire' },
  heal: { name: 'Mend', icon: '✧', text: 'Restore 65 HP to an ally.', cost: 8, target: 'ally' },
  guard: { name: 'Guard', icon: '⬡', text: 'Reduce incoming damage; recover 7 MP.', cost: 0, target: 'self' },
  potion: { name: 'Med capsule', icon: '+', text: 'Restore 85 HP. Revives a fallen ally.', cost: 0, target: 'ally' },
  ether: { name: 'Ether cell', icon: '◇', text: 'Restore 24 MP to an ally.', cost: 0, target: 'ally' },
  burst: { name: 'Resonance', icon: '✦', text: 'Unleash 110 damage on all enemies.', cost: 0, target: 'all' },
  flee: { name: 'Withdraw', icon: '↩', text: 'Escape this encounter safely.', cost: 0, target: 'self' },
};
for(const [id,skill]of Object.entries(SKILLS))ACTIONS[id]={...skill,text:skill.description,icon:{interrupt:'⌁',anchor:'⚓',ward:'⬡',duet:'✧'}[id]};
export const EDICTS={
  martial:{name:'Weapon techniques',seal:'martial_seal',actions:['attack','interrupt']},
  arcane:{name:'Elemental spells',seal:'arcane_seal',actions:['spark','fire']},
};
export const ENGINE_PHASES={1:'Distribution siphon',2:'Echo overwrite',3:'Reset crown'};
export const resetStopped=profile=>profile.journey.encounters.includes('requiem_engine')||profile.journey.events.includes('ending_settled');
export const recordedHelp=(profile,id)=>!profile.journey?.preparation?.legacy&&(profile.journey?.preparation?.help.includes(id)??false);
const ENEMIES = {
  drone: { name: 'Wisp drone', sprite: 6, maxHp: 86, attack: 17, weak: 'lightning', xp: 30, credits: 18, score: 100 },
  sentinel: { name: 'Hollow sentinel', sprite: 5, maxHp: 118, attack: 21, weak: 'fire', xp: 40, credits: 24, score: 150 },
  warden: { name: 'Hollow Warden', sprite: 7, maxHp: 410, attack: 27, weak: 'fire', xp: 150, credits: 100, score: 1000 },
  signal: { name:'Signal sentry',sprite:6,maxHp:145,attack:25,weak:'lightning',xp:60,credits:25,score:180,pose:'drone' },
  platform: { name:'Platform sentry',sprite:5,maxHp:185,attack:28,weak:'fire',xp:70,credits:30,score:220,pose:'sentinel' },
  pump: {name:'Pump sentry',sprite:6,maxHp:210,attack:30,weak:'lightning',xp:85,credits:35,score:260,pose:'drone'},
  passage: {name:'Passage sentry',sprite:5,maxHp:245,attack:32,weak:'fire',xp:95,credits:40,score:300,pose:'sentinel'},
  crew: {name:'Mooring sentry',sprite:5,maxHp:220,attack:30,weak:'fire',xp:80,credits:35,score:260,pose:'sentinel'},
  dredger: {name:'The Dredger',sprite:18,maxHp:960,attack:36,weak:'lightning',xp:300,credits:150,score:1800,braced:true},
  conductor: { name:'The Conductor',sprite:12,maxHp:680,attack:32,weak:'fire',xp:220,credits:120,score:1400,marked:null,track:0 },
  archive_indexer:{name:'Archive indexer',sprite:6,maxHp:325,attack:38,weak:'lightning',xp:120,credits:55,score:420,pose:'drone'},
  records_watch:{name:'Records sentry',sprite:5,maxHp:350,attack:40,weak:'fire',xp:130,credits:60,score:450,pose:'sentinel'},
  distribution_watch:{name:'Distribution guardian',sprite:6,maxHp:430,attack:41,weak:'lightning',xp:160,credits:65,score:520,pose:'drone'},
  approach_patrol:{name:'Approach patrol',sprite:5,maxHp:150,attack:27,weak:'fire',xp:0,credits:0,score:0,rewardHp:0,pose:'sentinel'},
  echo_watch:{name:'Echo guardian',sprite:5,maxHp:490,attack:43,weak:'fire',xp:180,credits:70,score:560,pose:'sentinel'},
  echo_coil:{name:'Arcing service coil',sprite:52,maxHp:140,attack:0,weak:'lightning',xp:0,credits:0,score:0,rewardHp:0,support:true},
  requiem_engine:{name:'Requiem Engine',sprite:47,maxHp:1800,attack:45,weak:'lightning',xp:600,credits:300,score:4000,marked:null,queuedMode:null},
  adjudicator:{name:'The Adjudicator',sprite:41,maxHp:1280,attack:42,weak:'lightning',xp:400,credits:200,score:2600},
  martial_seal:{name:'Martial seal',sprite:45,maxHp:190,attack:0,weak:'fire',xp:0,credits:0,score:0,support:true},
  arcane_seal:{name:'Arcane seal',sprite:46,maxHp:190,attack:0,weak:'lightning',xp:0,credits:0,score:0,support:true},
  root_watch:{name:'Root sentry',sprite:6,maxHp:265,attack:34,weak:'lightning',xp:100,credits:45,score:320,pose:'drone'},
  lens_watch:{name:'Lens sentry',sprite:5,maxHp:290,attack:36,weak:'fire',xp:110,credits:50,score:360,pose:'sentinel'},
  glasshart:{name:'The Glasshart',sprite:26,maxHp:1100,attack:40,weak:'lightning',xp:350,credits:180,score:2200,restoreTarget:null},
  memorial_keeper:{name:'Memorial Keeper',sprite:32,maxHp:580,attack:29,weak:'fire',xp:100,credits:50,score:600},
  shield_root:{name:'Shield root',sprite:30,maxHp:200,attack:0,weak:'fire',xp:0,credits:0,score:0,support:true},
  mending_root:{name:'Mending root',sprite:31,maxHp:180,attack:0,weak:'fire',xp:0,credits:0,score:0,support:true},
};
export const ENCOUNTER_ROSTERS={distribution_sentry:['distribution_watch','approach_patrol'],echo_sentry:['echo_watch','echo_coil'],requiem_engine:['requiem_engine','martial_seal','arcane_seal'],records_sentry:['records_watch'],adjudicator:['adjudicator','martial_seal','arcane_seal'],archive_sentry:['archive_indexer'],intake_drone:['drone'],gallery_sentinel:['sentinel'],warden:['warden'],signal_sentry:['signal'],platform_sentry:['platform'],conductor:['conductor'],pump_sentry:['pump'],passage_sentry:['passage'],crew_sentry:['crew'],dredger:['dredger'],root_sentry:['root_watch'],lens_sentry:['lens_watch'],glasshart:['glasshart','shield_root','mending_root'],memorial_keeper:['memorial_keeper']};
export class Combat {
  constructor(profile, { boss = false, variant = 0, random = Math.random, encounterId = null, practice = false } = {}) {
    this.encounterId=encounterId;this.practice=practice;this.profile=structuredClone(profile);
    this.random = random; this.boss = boss||['warden','conductor','dredger','glasshart','memorial_keeper','adjudicator','requiem_engine'].includes(encounterId); this.round = 1; this.energy = profile.burst; this.potions = profile.potions; this.ethers = profile.ethers;
    if(practice){this.potions=Math.max(6,this.potions);this.ethers=Math.max(4,this.ethers);}
    this.heroes = HEROES.slice(0, profile.quest >= 1 ? 2 : 1).map((h, i) => ({ ...stats(i, profile.xp), id: i, hp: practice?stats(i,profile.xp).maxHp:profile.hp[i], mp: practice?stats(i,profile.xp).maxMp:profile.mp[i], guard: false, modifiers:equipmentModifiers(profile,i),wardRounds:0,shield:0,shieldRounds:0,anchorSource:null }));
    this.energy=clamp(this.energy+this.heroes[0].modifiers.burstStart,0,100);
    const roster=(ENCOUNTER_ROSTERS[encounterId]??(boss ? ['warden'] : variant % 3 === 0 ? ['drone', 'drone'] : variant % 3 === 1 ? ['sentinel'] : ['drone', 'sentinel'])).filter(kind=>!(kind==='approach_patrol'&&recordedHelp(profile,'checkpoint_escort'))&&!(kind==='echo_coil'&&recordedHelp(profile,'dock_boats')));
    this.enemies = roster.map((kind, i) => ({ ...ENEMIES[kind], kind, id: i, hp: ENEMIES[kind].maxHp, ...(encounterId==='glasshart'?{rewardHp:ENEMIES[kind].maxHp}:{}),...(encounterId==='requiem_engine'&&i>0?{maxHp:240,hp:240,sprite:50+i,name:i===1?'Martial routing seal':'Arcane routing seal'}:{}),charging: false, interrupted:false }));
    this.activeEdict=null;this.nextEdict=encounterId==='adjudicator'?(profile.journey?.choices?.voss_bargain==='feign'?'arcane':'martial'):null;
    this.engineStage=encounterId==='requiem_engine'?1:0;
    this.actor = this.heroes.findIndex(h => h.hp > 0); this.phase = this.actor < 0 ? 'lost' : 'player'; this.events = []; this.weakHits = 0; this.turns = 0;
  }
  actionIds(){return Object.keys(ACTIONS).filter(id=>!Object.hasOwn(SKILLS,id)||skillAvailable(this.profile,id,this.actor));}
  description(action){
    if(this.restriction(action))return this.restriction(action);
    const h=this.heroes[this.actor];if(!h)return ACTIONS[action]?.text??'';
    if(action==='guard')return `Reduce incoming damage; recover ${h.modifiers.guardMp} MP.`;
    if(action==='heal')return `Restore ${65+(h.level-1)*5+h.modifiers.healing} HP to a standing ally.`;
    if(action==='potion')return `Restore ${h.modifiers.potionHealing} HP. Revives a fallen ally.`;
    if(action==='anchor')return 'Redirect half of an ally’s next hit to Kai until his next action. Each hero’s defenses apply to their share.';
    if(action==='ward')return 'Party takes 25% less damage for two enemy rounds. Refreshes; does not stack.';
    if(action==='duet')return `Shield each hero for ${36+(h.level-1)*2} damage for two enemy rounds. Costs 50 Resonance; both heroes must be standing.`;
    return ACTIONS[action]?.text??'';
  }
  supportActive(kind){return this.enemies.some(e=>e.kind===kind&&e.hp>0);}
  edict(which='active'){if(this.encounterId==='requiem_engine'&&this.engineStage<3)return null;const id=which==='next'?this.nextEdict:this.activeEdict;return id&&this.supportActive(EDICTS[id].seal)?id:null;}
  restriction(action){const id=this.edict();return id&&EDICTS[id].actions.includes(action)?`${ACTIONS[action].name} sealed by ${this.enemies.find(e=>e.kind===EDICTS[id].seal).name}. Break that seal to restore this command.`:null;}
  resolveEdict(){
    const announced=this.nextEdict;this.activeEdict=this.edict('next');
    // A broken announced seal leaves this turn unsealed. Never substitute an unannounced restriction.
    const order=announced==='martial'?['arcane','martial']:['martial','arcane'];this.nextEdict=order.find(id=>this.supportActive(EDICTS[id].seal))??null;
    this.events.push({type:'edict',side:'enemy',target:0,active:this.activeEdict,next:this.nextEdict});
  }
  advanceEngineStage(){
    const engine=this.enemies.find(e=>e.kind==='requiem_engine');if(!engine||engine.hp<=0)return;
    const target=engine.hp<=600?3:engine.hp<=1200?2:1;
    while(this.engineStage<target){
      this.engineStage++;engine.weak=this.engineStage===2?'fire':'lightning';
      if(this.engineStage===2)this.events.push({type:'district',side:'hero',target:0,district:'cooling'});
      else{
        this.nextEdict=['martial','arcane'].find(id=>this.supportActive(EDICTS[id].seal))??null;
        for(const hero of this.heroes.filter(h=>h.hp>0)){const added=Math.max(0,18-hero.shield);hero.shield+=added;hero.shieldRounds=Math.max(hero.shieldRounds,2);this.events.push({type:'shield',side:'hero',target:hero.id,amount:added,action:'ward'});}
        this.events.push({type:'district',side:'hero',target:0,district:'reserve'});
      }
    }
  }
  enemyAction(enemy){return enemy.interrupted?'stagger':enemy.charging?(enemy.kind==='glasshart'?'restore':'overload'):['warden','conductor','dredger','glasshart','memorial_keeper','echo_watch','requiem_engine'].includes(enemy.kind)&&this.round%3===2?'charge':'attack';}
  enemyTarget(enemy){if(enemy.kind==='glasshart'&&enemy.charging)return enemy.restoreTarget??enemy.id;const alive=this.heroes.filter(h=>h.hp>0),marked=enemy.kind==='conductor'||enemy.kind==='requiem_engine'&&enemy.queuedMode==='marked';return (marked&&enemy.charging?alive.find(h=>h.id===enemy.marked):null)?.id??alive[Math.floor(this.random()*alive.length)]?.id;}
  allowed(action, target = 0) {
    if (this.phase !== 'player' || !Object.hasOwn(ACTIONS,action)||!this.actionIds().includes(action)) return false;
    if(this.restriction(action))return false;
    const actor = this.heroes[this.actor], ability = ACTIONS[action];
    if (!actor || actor.hp <= 0 || actor.mp < ability.cost) return false;
    if (action === 'burst' && this.energy < 100 || action === 'potion' && this.potions < 1 || action === 'ether' && this.ethers < 1 || action === 'flee' && this.boss&&!this.practice) return false;
    if(action==='duet'&&(this.energy<50||this.heroes.length!==2||this.heroes.some(h=>h.hp<=0)))return false;
    if(action==='anchor'&&target===this.actor)return false;
    if (ability.target === 'enemy' && !this.enemies[target]?.hp) return false;
    if (ability.target === 'ally' && (!this.heroes[target] || (action !== 'potion' && this.heroes[target].hp <= 0))) return false;
    return true;
  }
  act(action, target = 0) {
    if (!this.allowed(action, target)) return false;
    const actor = this.heroes[this.actor], ability = ACTIONS[action]; this.events = []; actor.guard = false; actor.mp -= ability.cost; this.turns++;
    if(this.actor===0)for(const h of this.heroes)h.anchorSource=null;
    const hit = (enemy, damage, weak = false) => {
      if(enemy.kind==='dredger'&&enemy.braced)damage=Math.max(1,Math.round(damage*.55));
      if(enemy.kind==='glasshart'&&this.supportActive('shield_root'))damage=Math.max(1,Math.round(damage*.60));
      if(enemy.kind==='echo_watch'&&this.supportActive('echo_coil')||enemy.kind==='requiem_engine'&&this.engineStage===1&&this.supportActive('martial_seal'))damage=Math.max(1,Math.round(damage*.65));
      // Regrowth restores combat HP, never the finite score-credit budget.
      const credited=enemy.rewardHp===undefined||enemy.rewardHp>0;
      if(enemy.rewardHp!==undefined)enemy.rewardHp=Math.max(0,enemy.rewardHp-Math.min(enemy.hp,damage));
      enemy.hp = Math.max(0, enemy.hp - damage);
      this.events.push({ type: 'hit', side: 'enemy', target: enemy.id, amount: damage, weak, action, source: this.actor });
      if (weak) { if(credited)this.weakHits++; this.energy += 15; }
      if(enemy.kind==='memorial_keeper'&&ability.element)enemy.weak=ability.element==='fire'?'lightning':'fire';
      if(enemy.kind==='echo_coil'&&enemy.hp<=0){const watch=this.enemies.find(e=>e.kind==='echo_watch');if(watch?.charging){watch.charging=false;watch.interrupted=true;this.events.push({type:'interrupt',side:'enemy',target:watch.id,action:'interrupt'});}}
    };
    if (action === 'attack') { hit(this.enemies[target], Math.max(1,actor.attack+actor.modifiers.attack+Math.floor(this.random()*7))); this.energy += 13; }
    else if (ability.element) { const e = this.enemies[target], weak = e.weak === ability.element; hit(e, Math.max(1,Math.round((actor.spell+actor.modifiers.spell)*(weak?1.7:1))), weak); this.energy += 10; }
    else if (action === 'heal' || action === 'potion') {
      const h = this.heroes[target], amount = Math.min(h.maxHp - h.hp, action === 'potion' ? actor.modifiers.potionHealing : 65 + (actor.level-1) * 5+actor.modifiers.healing);
      h.hp += amount; if (action === 'potion') this.potions--; this.events.push({ type: 'heal', side: 'hero', target, amount, action });
    } else if (action === 'ether') {
      const h = this.heroes[target], amount = Math.min(h.maxMp - h.mp, 24); h.mp += amount; this.ethers--; this.events.push({ type: 'mana', side: 'hero', target, amount });
    } else if (action === 'guard') { actor.guard = true; actor.mp = Math.min(actor.maxMp, actor.mp + actor.modifiers.guardMp); this.events.push({ type: 'guard', side: 'hero', target: this.actor }); }
    else if(action==='interrupt'){
      const enemy=this.enemies[target];hit(enemy,Math.max(1,Math.round(actor.attack*.7)+actor.modifiers.interrupt));this.energy+=8;
      if(enemy.charging){enemy.charging=false;enemy.interrupted=true;if(['conductor','requiem_engine'].includes(enemy.kind))enemy.marked=null;if(enemy.kind==='requiem_engine')enemy.queuedMode=null;if(enemy.kind==='dredger')enemy.braced=false;this.events.push({type:'interrupt',side:'enemy',target,action});}
    }else if(action==='anchor'){this.heroes[target].anchorSource=this.actor;this.events.push({type:'anchor',side:'hero',target,action});}
    else if(action==='ward'){for(const h of this.heroes.filter(h=>h.hp>0)){h.wardRounds=2;this.events.push({type:'ward',side:'hero',target:h.id,action});}}
    else if(action==='duet'){this.energy-=50;for(const h of this.heroes){h.shield=36+(actor.level-1)*2;h.shieldRounds=2;this.events.push({type:'shield',side:'hero',target:h.id,action,amount:h.shield});}}
    else if (action === 'burst') { this.energy = 0; for (const e of this.enemies.filter(e => e.hp > 0)) hit(e, 110 + (actor.level-1)*10); }
    else if (action === 'flee') { this.phase = 'fled'; return true; }
    this.energy = clamp(this.energy, 0, 100);
    this.advanceEngineStage();
    if(['glasshart','adjudicator','echo_sentry','requiem_engine'].includes(this.encounterId)&&this.enemies[0].hp<=0)for(const e of this.enemies.filter(e=>e.support))e.hp=0;
    if (this.enemies.every(e => e.hp <= 0)) { this.phase = 'won'; return true; }
    const next = this.heroes.findIndex((h, i) => i > this.actor && h.hp > 0);
    if (next >= 0) this.actor = next; else { this.phase = 'enemy'; this.enemyIndex = 0; }
    return true;
  }
  enemyStep(targetId = null) {
    if (this.phase !== 'enemy') return false;
    this.events = [];
    while (this.enemyIndex < this.enemies.length && (this.enemies[this.enemyIndex].hp <= 0||this.enemies[this.enemyIndex].support)) this.enemyIndex++;
    const enemy = this.enemies[this.enemyIndex++];
    if (!enemy) { this.nextRound(); return false; }
    if(enemy.interrupted){enemy.interrupted=false;if(enemy.kind==='dredger')enemy.braced=true;this.events.push({type:'interrupt',side:'enemy',target:enemy.id,action:'stagger'});}
    else if (this.enemyAction(enemy)==='charge') {
      if(enemy.kind==='dredger')enemy.braced=!(this.profile.journey.puzzles.water===2&&this.profile.journey.puzzles.grounding);
      enemy.charging = true; this.events.push({ type: 'charge', side: 'enemy', target: enemy.id });
      if(enemy.kind==='conductor'){enemy.marked=this.heroes.find(h=>h.hp>0&&h.id===targetId)?.id??this.enemyTarget(enemy);enemy.track=1-enemy.track;enemy.weak=enemy.track?'lightning':'fire';}
      if(enemy.kind==='requiem_engine'){enemy.queuedMode=this.engineStage===2?'marked':'all';enemy.marked=enemy.queuedMode==='marked'?(this.heroes.find(h=>h.hp>0&&h.id===targetId)?.id??this.enemyTarget(enemy)):null;}
      if(enemy.kind==='glasshart')enemy.restoreTarget=this.enemies.find(e=>e.support&&e.hp<=0)?.id??null;
    } else if(this.enemyAction(enemy)==='restore'){
      const target=enemy.restoreTarget===null?enemy:this.enemies[enemy.restoreTarget],amount=Math.min(target.maxHp-target.hp,target.support?Math.ceil(target.maxHp/2):80);
      target.hp+=amount;enemy.charging=false;enemy.restoreTarget=null;this.events.push({type:'heal',side:'enemy',target:target.id,amount,action:'restore'});
    } else {
      const alive = this.heroes.filter(h => h.hp > 0),marked=enemy.kind==='conductor'||enemy.kind==='requiem_engine'&&enemy.queuedMode==='marked',chosen=marked&&enemy.charging?enemy.marked:targetId,targets = enemy.charging&&!marked ? alive : [alive.find(h=>h.id===chosen)??alive[Math.floor(this.random() * alive.length)]];
      for (const h of targets) {
        const incoming=(enemy.attack+Math.floor(this.random()*6))*(enemy.charging?1.85:1),protector=h.anchorSource===null?null:this.heroes[h.anchorSource];
        const receive=(hero,raw,anchored=false)=>{
          const damage=Math.max(0,Math.round(raw*(hero.guard?.35:1)*(hero.wardRounds>0?.75:1)*hero.modifiers.damageScale)),absorbed=Math.min(hero.shield,damage);
          hero.shield-=absorbed;hero.hp=Math.max(0,hero.hp-(damage-absorbed));
          this.events.push({type:'hit',side:'hero',target:hero.id,source:enemy.id,amount:damage-absorbed,absorbed,anchored,action:enemy.charging?'overload':'attack',guarded:hero.guard||hero.wardRounds>0});
        };
        h.anchorSource=null;
        if(protector?.hp>0){receive(h,incoming/2,true);receive(protector,incoming/2,true);}else receive(h,incoming);
        this.energy=Math.min(100,this.energy+12);
      }
      enemy.charging = false;if(enemy.kind==='dredger')enemy.braced=true;
      if(['conductor','requiem_engine'].includes(enemy.kind))enemy.marked=null;if(enemy.kind==='requiem_engine')enemy.queuedMode=null;
    }
    if((enemy.kind==='adjudicator'||enemy.kind==='requiem_engine'&&this.engineStage===3)&&enemy.hp>0)this.resolveEdict();
    if(enemy.kind==='glasshart'&&enemy.hp>0&&this.supportActive('mending_root')){const amount=Math.min(30,enemy.maxHp-enemy.hp);if(amount){enemy.hp+=amount;this.events.push({type:'heal',side:'enemy',target:enemy.id,amount,action:'restore'});}}
    if (this.heroes.every(h => h.hp <= 0)) this.phase = 'lost';
    else if (this.enemyIndex >= this.enemies.length) this.nextRound();
    return true;
  }
  nextRound() { for(const h of this.heroes){h.wardRounds=Math.max(0,h.wardRounds-1);h.shieldRounds=Math.max(0,h.shieldRounds-1);if(!h.shieldRounds)h.shield=0;}this.round++; this.actor = this.heroes.findIndex(h => h.hp > 0); this.phase = this.actor < 0 ? 'lost' : 'player'; }
  reward() { return this.practice||this.phase !== 'won' ? null : { xp: this.enemies.reduce((n,e)=>n+e.xp,0), credits: this.enemies.reduce((n,e)=>n+e.credits,0), score: this.enemies.reduce((n,e)=>n+e.score,0)+this.weakHits*25+Math.max(0,10-this.round)*10 }; }
}
export function settleCombat(profile, combat) {
  if (!['won','fled','lost'].includes(combat.phase) || combat.settled) return null;
  combat.settled = true;
  if(combat.practice)return {practice:true};
  combat.heroes.forEach((h,i) => { profile.hp[i] = h.hp; profile.mp[i] = h.mp; });
  profile.potions = combat.potions; profile.ethers = combat.ethers; profile.burst = combat.energy;
  if (combat.phase === 'lost') { restoreParty(profile); profile.area = 'market'; profile.x = 650; profile.y = 650; return { lost: true }; }
  if (combat.phase === 'fled') profile.hp = profile.hp.map(hp => Math.max(1, hp));
  const reward = combat.reward();
  if (reward) {
    const previousLevel = levelFor(profile.xp);
    profile.xp = Math.min(99999, profile.xp + reward.xp); profile.credits = Math.min(999999, profile.credits + reward.credits);
    profile.score = Math.min(10_000_000, profile.score + reward.score); profile.records.resonance = Math.max(profile.records.resonance, profile.score);
    profile.battles = Math.min(99999, profile.battles + 1);
    if (combat.boss && profile.version === 1) profile.quest = Math.max(2, profile.quest);
    reward.levelUp = levelFor(profile.xp) > previousLevel;
    if (reward.levelUp) restoreParty(profile);
    else combat.heroes.forEach((h,i) => { profile.hp[i] = Math.max(1, profile.hp[i]); profile.mp[i] = Math.min(stats(i,profile.xp).maxMp,profile.mp[i]+3); });
  }
  return reward;
}
