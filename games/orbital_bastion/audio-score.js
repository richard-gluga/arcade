// Original procedural score. Pitch, rhythm and orchestration never use combat RNG.
export const THEMES=[
 {name:'First Light',root:38,bpm:104,chords:[0,7,3,5,0,10,5,7],melody:[0,7,12,15,19,12,10,7],bass:[0,6,8,14],hats:2},
 {name:'Embers in Orbit',root:33,bpm:118,chords:[0,0,8,7,0,3,5,7],melody:[0,3,7,10,12,7,3,10],bass:[0,3,8,11,14],hats:1},
 {name:'Silent Frequencies',root:40,bpm:96,chords:[0,5,3,10,0,7,5,3],melody:[12,7,2,10,14,7,5,2],bass:[0,7,10],hats:4},
 {name:'Hold the Dawn',root:36,bpm:124,chords:[0,8,3,10,5,8,0,7],melody:[0,7,12,19,15,12,10,7],bass:[0,4,7,8,12],hats:2},
 {name:'Aurora Glass',root:42,bpm:108,chords:[0,3,10,5,0,7,3,5],melody:[12,19,14,21,17,14,10,7],bass:[0,6,10,14],hats:2},
 {name:'Storm Circuit',root:35,bpm:132,chords:[0,6,0,3,8,6,3,7],melody:[0,6,7,12,15,18,12,7],bass:[0,3,6,8,11,14],hats:1},
 {name:'Hollow Signals',root:31,bpm:100,chords:[0,1,8,5,0,6,1,7],melody:[0,1,7,13,12,8,7,1],bass:[0,7,8,15],hats:4},
 {name:'Crownfall',root:38,bpm:128,chords:[0,8,5,7,3,10,5,7],melody:[0,7,15,12,19,22,19,12],bass:[0,4,6,8,12,14],hats:1},
];
const hz=n=>440*2**((n-69)/12);
export function sceneFor({wave=1,mode='title',boss=false,danger=false}={}){const sector=Math.floor((Math.max(1,wave)-1)/5)%THEMES.length;return {sector,mode:['title','dock','story','combat'].includes(mode)?mode:'title',boss:mode==='combat'&&!!boss,danger:mode==='combat'&&!!danger};}
export const sceneKey=s=>s.mode+':'+s.sector+':'+Number(s.boss);
export function scoreStep(scene,step){
 const t=THEMES[scene.sector],combat=scene.mode==='combat',bar=Math.floor(step/16),beat=step%16,section=Math.floor(bar/8)%4;
 const root=t.root+t.chords[bar%8],bpm=combat?t.bpm+(scene.boss?8:0):scene.mode==='dock'?84:scene.mode==='story'?68:76;
 const notes=[],tone=(pitch,length,gain,type='sine',pan=0,slide=0)=>notes.push({freq:hz(pitch),length,gain,type,pan,slide}),noise=(length,gain,filter,pan=0)=>notes.push({noise:true,length,gain,filter,pan});
 const beatTime=60/bpm/4,space=!combat||section===2,variation=Math.floor(bar/32)%3;
 if(beat===0){for(const [i,n]of [0,scene.mode==='story'?7:3,14].entries())tone(root+12+n,space?3.8:2.3,space?.16:.1,i===1?'triangle':'sine',(i-1)*.55);}
 if(combat?t.bass.includes(beat):beat===0||beat===10)tone(root,combat?.28:1.4,combat?.4:.3,'triangle',0,hz(root-12));
 const stride=space?(scene.mode==='story'?8:4):section===3?1:2;
 if(beat%stride===0&&!(space&&beat===12)){
  const index=(Math.floor(beat/stride)+bar%2*2+variation)%8,melody=t.melody[index]+(section===3?12:0);
  tone(root+24+melody,space?1.5:.35,space?.13:.15,'sine',Math.sin(step*.8)*.55);
  if(!space&&beat%4===0)tone(root+12+melody,.22,.045,'triangle',-.3);
 }
 if(combat){
  if(beat%4===0)notes.push({freq:105,length:.19,gain:.65,type:'sine',pan:0,slide:30});
  if(beat===4||beat===12){noise(.12,.13,1600,.12);tone(root+24,.08,.12,'triangle',-.1);}
  if(beat%t.hats===t.hats-1&&!space)noise(.035,beat%4===3?.065:.035,6500,beat%2?.4:-.4);
  if(beat>=14&&section===3)noise(.065,.07,2200,(beat-14)*.4-.2);
  if(scene.boss&&beat%2===0)tone(root+12+(beat%4?7:0),.12,.13,'sawtooth',-.25);
  if(scene.danger&&beat%8===0)tone(root+36+7,.17,.075,'triangle',.25);
 }
 return {notes,seconds:beatTime,section,theme:t.name};
}
