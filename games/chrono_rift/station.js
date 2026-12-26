import { EXO_FRAMES, SECTORS, AUGMENTS } from './data.js';
import { VESSELS, POWERS, ALTERNATES, WEEKLY_RULES, MUTATIONS, LEGENDS, ENDINGS, learned, weekForDay } from './frontier.js';
import { HORRORS } from './horrors.js';
import { drawHull } from './hulls.js';

const tabs=['Fleet','Systems','Missions','Signal','Archive'];
const upgrades=[
  ['Hull forge','+12 hull per level'],
  ['Flux relay','+10% flux regeneration per level'],
  ['Orbital battery','A homing turret joins every wave. Higher levels fire faster.'],
];
const signals=[
  ['−07.19','“This is your ship. I am still inside the first star.”'],
  ['+31.04','“The light at the centre keeps a copy of every pilot.”'],
  ['00.00','“Three shadows guard the way. There is room for one more.”'],
];
const entries=[
  ['Twin wormholes','Cross either spiral to boost your guns.'],
  ['Planet fracture','Trigger a skill in the green circle to protect the planet.'],
  ['The Unwritten','Dodge sideways across the marked charge.'],
  ['The Missing Hour','Never wait inside the closing circle.'],
  ['Black hole','A hungry core consumes the next unguarded system.'],
  ['Neutron star','Rotate with the jets or put enemies in their path.'],
  ['Supernova','Time your skill as the shock front hits.'],
  ['Time reversal','Your past self returns enemy fire.'],
  ['Colossus war','Help one fleet, break both or steal their reactor.'],
  ...Object.values(HORRORS).slice(0,5).map(([name,hint])=>[name,hint]),
];

export function stationView(progress,tab,{refresh,save,launch,select,resolve}) {
  const h=progress.history, root=document.createElement('div');
  root.className='station';
  const element=(tag,cls,text,parent=root)=>{
    const node=document.createElement(tag);
    node.className=cls;
    node.textContent=text;
    parent.append(node);
    return node;
  };
  const nav=element('div','station-nav','');
  tabs.forEach((name,i)=>{
    const btn=element('button','',name,nav);
    btn.title='Press '+(i+1);
    btn.dataset.stationTab=i;
    btn.setAttribute('aria-pressed',String(tab===i));
    btn.onclick=()=>refresh(i);
  });
  const title=text=>element('h3','',text);
  const note=text=>element('p','',text);
  const grid=()=>element('div','station-grid','');
  const tile=(row,name,desc,color='#70f5ff',label,click)=>{
    const node=element(label?'button':'div','station-item','',row);
    node.style.setProperty('--tint',color);
    element('strong','',name,node);
    element('span','',desc,node);
    if (label) {
      element('b','',label,node);
      node.disabled=!click;
      if (click) node.onclick=click;
    }
    return node;
  };
  const mission=(row,name,desc,id,color,enabled=true)=>{
    const action=progress.run?'Replace checkpoint and launch':'Launch';
    const node=tile(row,name,desc,color,enabled?action:'Signal incomplete',enabled?()=>launch(id):null);
    node.dataset.mission=id;
  };
  if (tab===0) {
    title('Shipyard   /   '+progress.shards.toLocaleString()+' shards');
    note('Choose a hull for your next launch. Each inherits its chassis skill and mastery. Select a chassis in the hangar to fly the original.');
    const row=grid();
    VESSELS.forEach((ship,id)=>{
      if (!ship) return;
      const [name,base,color,cost,desc]=ship;
      const unlocked=learned(progress.unlocks,base);
      const own=!cost||learned(h.fleet,id-1);
      const label=!unlocked?'Requires '+EXO_FRAMES[base].name:h.vessel===id?'Equipped':own?'Equip':'Buy and equip · '+cost;
      const node=tile(row,name,desc,color,label,unlocked && h.vessel!==id && (own||progress.shards>=cost)?()=>{
        if (!own) { progress.shards-=cost; h.fleet|=1<<(id-1); }
        h.vessel=id;
        select(base);
        save();
      }:null);
      node.dataset.vessel=id;
      const canvas=element('canvas','', '',node);
      canvas.width=156; canvas.height=106;
      drawHull(canvas.getContext('2d'),id,78,53,-0.28,1.95);
      node.prepend(canvas);
    });
  } else if (tab===1) {
    title('Home station   /   '+progress.shards.toLocaleString()+' shards');
    const row=grid();
    upgrades.forEach(([name,desc],i)=>{
      const rank=h.station[i],cost=[75,155,290][rank];
      const node=tile(row,name+' · '+rank+'/3',desc,'#ffe295',cost?'Upgrade · '+cost:'Max level',
        cost && progress.shards>=cost?()=>{progress.shards-=cost; h.station[i]++;save();}:null);
      node.dataset.upgrade=i;
    });
    title('Sector chart');
    note('A skill inside the green ring saves a world. A black hole can consume the next system. Visit its ruins for salvage.');
    const map=element('div','sector-map','');
    h.systems.forEach((state,i)=>{
      const item=element('div','system s'+state,'',map);
      element('i','', '',item);
      element('b','',SECTORS[i].name,item);
      element('span','',['Intact','Asteroid belt','Ruins','Defended'][state],item);
    });
  } else if (tab===2) {
    const week=weekForDay(Math.floor(Date.now()/86400000));
    title('Flight orders');
    const row=grid();
    mission(row,'Weekly expedition · '+week,'8 waves · Valkyrie · fixed kit. '+WEEKLY_RULES[week%4]+'. Best this week '+(week===h.bestWeek?h.weeklyBest:0)+'.',1,'#ffd270');
    const idx=EXO_FRAMES.findIndex(f=>f.id===progress.frame);
    mission(row,'Prestige · '+EXO_FRAMES[idx].name,'4 waves with 20 shield and no passive recharge. Win to unlock '+ALTERNATES[idx]+'.',2,'#e5abff');
    title('Alternate skills');
    const skills=grid();
    EXO_FRAMES.forEach((f,i)=>{
      const bit=1<<i;
      const enabled=!!(h.alternate&bit);
      tile(skills,ALTERNATES[i],f.name+' · '+['Fire 24 seekers','Repair hull and refill shields','Stop hostiles and clear shots','Burn every enemy'][i],f.color,
        !(h.prestige&bit)?'Win its prestige trial':enabled?'Active · switch to original':'Activate',h.prestige&bit?()=>{h.alternate^=bit;save();}:null);
    });
  } else if (tab===3) {
    title('Transmission   /   '+h.signals+' of 3 coordinates');
    note('Defeat a sector boss in three separate standard Campaign runs. The first victory in each run decodes one coordinate.');
    signals.forEach(([coord,msg],i)=>tile(root,i<h.signals?coord:'— — . — —',i<h.signals?msg:'Awaiting a carrier wave…',i<h.signals?'#94ffcd':'#97a3c5'));
    if (h.future) tile(root,'An unmade decision','The star is waiting.','#ffade3','Choose a future',resolve);
    else mission(root,'The Origin','4 waves · Escape the three shadows and face the first star. Your decision changes the galaxy.',3,'#ffade3',h.signals===3);
    title('Possible futures');
    const endings=grid();
    ENDINGS.forEach(([name,desc],i)=>tile(endings,learned(h.endings,i)?name:'✧ Unknown future',learned(h.endings,i)?desc:'Defeat the Origin.'));
  } else {
    title('Blueprints   /   combine both augments in a run');
    const recipes=grid();
    POWERS.forEach(([name,pair,desc,color],i)=>tile(recipes,learned(h.artifacts,i)?name:'✧ Unknown weapon',
      pair.map(k=>AUGMENTS[k].name).join(' + ')+(learned(h.artifacts,i)?' · '+desc:''),color));
    title('Phenomena');
    const archive=grid();
    entries.forEach(([name,desc],i)=>tile(archive,learned(h.sightings,i)?name:'◇ Uncharted',learned(h.sightings,i)?desc:'Awaiting contact.',learned(h.sightings,i)?'#87faff':'#95a4c4'));
    title('Legends');
    LEGENDS.forEach((name,i)=>note((learned(h.legends,i)?'★  ':'☆  ')+name));
    title('Rare mutations');
    MUTATIONS.slice(1).forEach((desc,i)=>note(learned(h.mutations,i)?desc:'Unidentified strain'));
    title('Lost timelines');
    if (!h.last) note('Fallen pilots will appear in the next standard flight.');
    for (const g of [h.last,h.older,h.oldest]) if (g)
      note((VESSELS[g.vessel]?.[0]||g.frame)+' · wave '+g.wave+' · '+(g.augments.map(k=>AUGMENTS[k].name).join(', ')||'Factory weapons'));
  }
  return root;
}
