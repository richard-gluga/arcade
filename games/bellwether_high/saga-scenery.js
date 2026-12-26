// Illustrated regional architecture, furnishings and neighbours. Decorations are
// contained by the region's collision blocks; paths and activity approaches stay clear.
import {rect,ellipse,path,line,text,gradient,pot,shadow,flower,rng} from './paint.js';
import {tree,windowTile,bench,lamp} from './environment.js';
import {person} from './characters.js';
import {regionProps} from './objects.js';

export function regionalBuilding(c,b,theme,index){
 const colors={harbor:['#dbad86','#6e989b'],pines:['#b89167','#617e64'],fair:['#e4bc91','#b77980'],downtown:['#c9a393','#688594'],rival:['#d1c3a2','#587583'],mall:['#c5b4a3','#8d9b93'],roof:['#c2b7a0','#83968b']},[wall,roof]=colors[theme]||['#a9a28b','#718987'];
 if(theme==='club'){
  shadow(c,b.x+b.w/2,b.y+b.h,b.w*.65,20);rect(c,b.x,b.y,b.w,b.h,'#d5bb93',9,'#8f8069',2);rect(c,b.x+7,b.y+7,b.w-14,b.h-14,gradient(c,b.x,b.y,0,b.h,'#e5cba3','#bb9b73'),6);
  for(let x=b.x+12;x<b.x+b.w-8;x+=22)line(c,[[x,b.y+10],[x,b.y+b.h-12]],'#9f80553b',1);
  for(const x of [b.x+32,b.x+b.w-32]){rect(c,x-14,b.y+b.h-8,28,20,'#698f84',7,'#516e68',1);rect(c,x-16,b.y+b.h+3,32,9,'#92b1a0',4);}
  if(index===0){rect(c,b.x+20,b.y+18,45,43,'#4d5b61',5);ellipse(c,b.x+43,b.y+39,14,14,'#b39a78','#e4c998',2);ellipse(c,b.x+43,b.y+39,6,6,'#59656a');rect(c,b.x+87,b.y+20,70,30,'#465c5c',4);for(let i=0;i<9;i++)rect(c,b.x+91+i*7,b.y+25,5,20,i%3===0?'#7f8d83':'#f5e5bf',1);}
  else if(index===1){rect(c,b.x+20,b.y+17,80,48,'#759d94',4);for(let i=0;i<5;i++)line(c,[[b.x+25,b.y+24+i*8],[b.x+93,b.y+24+i*8]],'#cfdbbd70',1);rect(c,b.x+120,b.y+22,35,29,'#c6ced0',6,'#5d787b',2);ellipse(c,b.x+130,b.y+32,3,4,'#527b81');ellipse(c,b.x+145,b.y+32,3,4,'#527b81');line(c,[[b.x+137,b.y+21],[b.x+137,b.y+13]],'#5d787b',2);}
  else if(index===2){rect(c,b.x+18,b.y+16,75,45,'#ead9b5',2);for(let i=0;i<5;i++)line(c,[[b.x+25,b.y+24+i*7],[b.x+82,b.y+24+i*7]],'#8b9480',2);rect(c,b.x+119,b.y+19,42,33,'#6b8882',4);rect(c,b.x+126,b.y+24,28,14,'#c4d2b4',2);for(let i=0;i<6;i++)rect(c,b.x+124+i*5,b.y+43,3,3,'#e8d7af',.5);}
  else{for(const x of [b.x+42,b.x+92]){ellipse(c,x,b.y+40,20,15,'#718980','#eadcba',3);ellipse(c,x,b.y+38,14,10,'#c7a36a');for(let i=0;i<4;i++)line(c,[[x-8,b.y+32+i*3],[x+9,b.y+34+i*3]],'#e8cf8c',1);}rect(c,b.x+133,b.y+20,28,40,'#efe0bd',4);for(let i=0;i<3;i++)ellipse(c,b.x+147,b.y+29+i*10,4,3,['#a3b57c','#bf7961','#dcc587'][i]);}return;
 }
 if(theme==='storm'){
  rect(c,b.x,b.y,b.w,b.h,'#3d5863',10,'#b2b4a3',3);for(let y=b.y+25;y<b.y+b.h-20;y+=60){rect(c,b.x+14,y,b.w-28,40,'#778e8e',5);ellipse(c,b.x+43,y+20,11,11,'#d9c49a','#e5dbc0',2);line(c,[[b.x+43,y+20],[b.x+48,y+12]],'#596a64',2);for(let x=b.x+70;x<b.x+b.w-20;x+=11)ellipse(c,x,y+20,3,3,x%2?'#b8cba7':'#d6b689');}return;
 }
 const {x,y,w,h}=b;shadow(c,x+w/2+9,y+h+10,w*.65,24);path(c,`M${x+8} ${y+12} h${w} l17 ${h} h-${w}Z`,'#334b3821');rect(c,x,y+16,w,h-16,gradient(c,x,y,0,h,wall,'#a58e73'),4,'#8e806a',1);rect(c,x-3,y+h-12,w+6,12,'#9b927c',2);
 for(let yy=y+45;yy<y+h-15;yy+=13)for(let xx=x+8+(Math.floor(yy/13)%2)*14;xx<x+w-20;xx+=28)line(c,[[xx,yy],[xx+21,yy]],'#805d4523',.7);
 path(c,`M${x-9} ${y+22} L${x+8} ${y-20} L${x+w-8} ${y-20} L${x+w+9} ${y+22}Z`,gradient(c,x,y-20,0,42,roof,'#597b78'),'#5f766a',1);for(let xx=x+12;xx<x+w-5;xx+=18)line(c,[[xx,y-16],[xx-7,y+18]],'#edf0d025',1);rect(c,x-10,y+21,w+20,5,'#e4d2ae',2);
 for(let xx=x+18;xx<x+w-30;xx+=45)windowTile(c,xx,y+Math.max(42,h*.43),24,Math.min(30,h*.25));
 if(h>110){rect(c,x+w/2-16,y+h-48,32,39,'#587b76',3,'#d8c6a1',2);rect(c,x+w/2-11,y+h-44,22,18,'#bbd2c1',2);ellipse(c,x+w/2+10,y+h-24,1.7,1.7,'#e3c582');rect(c,x+w/2-24,y+h-7,48,9,'#d6c5a3',3);}
 if(['harbor','fair','mall'].includes(theme)){for(let i=0;i<Math.floor(w/20);i++){rect(c,x+i*20,y+37,20,19,i%2?'#f0dfbc':roof,1);ellipse(c,x+i*20+10,y+57,10,4,i%2?'#f0dfbc':roof);}line(c,[[x,y+37],[x+w,y+37]],'#f1e2c4',2);}
 const signs={harbor:['SALTGLASS NOODLES','THE PARCEL OFFICE'],pines:['PINEGLASS RANGERS','CAMP SUPPLIES'],fair:['MOONWHEEL RIDES','PRIZES & QUESTIONABLE GLORY'],downtown:['LANTERN LABEL','THE NEIGHBOURHOOD DESK'],rival:['NORTHBANK ACADEMY','SCIENCE & INVENTION'],mall:['YESTERDAY’S RECORDS','THE LAST BOOKSHOP'],roof:['ROOF ACCESS','THE LAUNDRY CLUB']};
 if(signs[theme]){rect(c,x+12,y+Math.min(h-28,80),w-24,20,'#ead7b2',3,'#a08b68',.7);text(c,signs[theme][index%2],x+w/2,y+Math.min(h-18,90),Math.min(10,w/19),'#496a61');}
 for(const xx of [x+8,x+w-8])pot(c,xx,y+h+5,1.15);
}

function pennants(c,x,y,w){path(c,`M${x} ${y} q${w/2} 40 ${w} 0`,null,'#647a68',1.5);for(let i=0;i<12;i++){const xx=x+i*w/12,yy=y+Math.sin(i/12*Math.PI)*20;path(c,`M${xx} ${yy} l17 3 l-7 19Z`,['#d6af73','#a3c1ab','#cc9485','#b1a2bc'][i%4]);}}
function stage(c,x,y,w=150){shadow(c,x,y+12,w*.65,18);rect(c,x-w/2,y-22,w,40,'#aa886b',5,'#806e57',1);for(let xx=x-w/2+9;xx<x+w/2;xx+=17)line(c,[[xx,y-17],[xx,y+13]],'#d3b48a',1);for(const dx of [-w/2,w/2]){rect(c,x+dx-13,y-51,26,42,'#4d6465',4);ellipse(c,x+dx,y-32,8,9,'#7f8f86','#b3b59b',1);}line(c,[[x,y-15],[x,y-58]],'#566f67',2);ellipse(c,x,y-60,5,4,'#526965');line(c,[[x-12,y-13],[x+12,y-13]],'#566f67',2);}
export function regionalDetails(c,z,season='Spring'){
 const t=z.theme,r=rng(81+t.length*37);
 for(const p of regionProps(z)){if(p.kind==='bench')bench(c,p.drawX,p.drawY);else if(p.kind==='lamp')lamp(c,p.drawX,p.drawY);}
 if(z.outdoor){
  // Low planting beds decorate unused grass; approaches remain visibly open.
  for(let i=0;i<260;i++){const x=45+r()*930,y=84+r()*636;if(z.blocks.some(b=>x>b.x-12&&x<b.x+b.w+12&&y>b.y-30&&y<b.y+b.h+25)||[120,500,904].some(v=>Math.abs(x-v)<45)||[128,360,664].some(v=>Math.abs(y-v)<45)||z.spots.some(p=>Math.hypot(x-p.x,y-p.y)<80))continue;line(c,[[x,y],[x-2,y-5],[x+1,y-2],[x+4,y-6]],'#62856040',1);if(season!=='Winter'&&i%4===0)flower(c,x,y,['#e8d5a2','#e5b9a9','#d6d5e4'][i%3],.9);}
  for(const [x,y]of [[55,700],[970,690],[960,210]]){if(t==='harbor'&&x<160||t==='pines'&&x>900&&y<520)continue;tree(c,x,y,.7,season,Math.floor(x)%2);}
 }else{for(const x of [60,970]){pot(c,x,110,1.4);pot(c,x,710,1.4);}for(const y of [290,545])for(const x of [42,982]){rect(c,x-10,y-50,20,30,'#d5bc89',4,'#7b806d',1);rect(c,x-6,y-45,12,20,'#f1dfaf',3);}}
 if(t==='club'){
  rect(c,430,83,160,65,'#9b826b',5,'#e2cb9e',4);for(let i=0;i<7;i++){const x=443+i%4*34,y=93+Math.floor(i/4)*26;rect(c,x,y,27,21,['#e5c69c','#9fbaad','#c4aac2'][i%3],1);line(c,[[x+4,y+7],[x+22,y+7]],'#6e7b69',1);}
  for(const [x,y]of [[62,210],[970,210],[62,530],[970,530]])pot(c,x,y,2);pennants(c,150,80,720);
  for(const x of [451,491,531]){rect(c,x,355,32,41,'#8d89a2',4,'#5e6f72',1);rect(c,x+5,361,22,19,'#bdd1bd',3);text(c,'★',x+16,371,13,'#7b958c');rect(c,x+4,383,24,5,'#5d7774',2);}
  text(c,'THE CLUBS THAT MAKE THIS PLACE OURS',512,716,12,'#6a7866');
 }
 if(t==='harbor'){
  // Open water replaces the seawall's collision mass; moored boats give it scale.
  for(const y of [180,350,480]){shadow(c,98,y+15,45,12);path(c,`M58 ${y-10} Q97 ${y+48} 137 ${y-10}Z`,'#eee0b9','#587b7c',2);rect(c,79,y-18,40,25,'#759c98',4);rect(c,85,y-14,26,12,'#cfe0cb',2);line(c,[[100,y-18],[100,y-50]],'#dcc8a2',2);path(c,`M102 ${y-50} l29 18 l-29 5Z`,'#d2a789');}
  line(c,[[169,72],[169,515]],'#8a8268',3);for(let y=80;y<520;y+=34)rect(c,165,y,8,20,'#cbb58c',2);for(let i=0;i<8;i++){const x=744+i*22;line(c,[[x,616],[x+13,612]],'#c1ac83',1);ellipse(c,x,585+i%3*16,3,2,'#f2dfb8');}
  const x=500,y=118;rect(c,x-55,y-28,110,37,'#ac9474',5);for(let i=0;i<6;i++)rect(c,x-58+i*20,y-51,20,26,i%2?'#e9d9b6':'#a8b7a0',3);for(let i=0;i<3;i++){ellipse(c,x-30+i*30,y-8,12,8,'#d9d7bd');ellipse(c,x-30+i*30,y-10,9,5,'#bf995b');path(c,`M${x-30+i*30} ${y-23} q-6 -8 0 -14`,null,'#eef0db7a',2);}text(c,'NOODLE RUSH',x,y-37,9,'#4f6e62');
  pennants(c,440,67,410);pot(c,575,145,1.4);
 }
 if(t==='pines'){
  for(const [x,y]of [[420,260],[584,260],[60,340],[440,580],[580,570],[960,610]])tree(c,x,y,.9,'Summer',1);
  for(const y of [230,280,460])path(c,`M890 ${y} q22 -8 42 0`,null,'#d1e8d188',2);
  for(const x of [765,803]){path(c,`M${x} 280 Q${x-23} 310 ${x} 342 Q${x+23} 310 ${x} 280Z`,'#c9aa7c','#796f56',1.5);ellipse(c,x,310,10,21,'#7d8c74');line(c,[[x-14,296],[x+18,329]],'#e4cf9d',3);}
  for(let i=0;i<9;i++){const a=i*Math.PI*2/9;ellipse(c,500+Math.cos(a)*25,579+Math.sin(a)*12,7,4,'#9f9e85');}line(c,[[480,583],[520,574]],'#8c6952',6);line(c,[[482,574],[518,583]],'#b28a63',5);text(c,'RANGER STATION · TRAIL 03',278,315,10);
 }
 if(t==='fair'){
  pennants(c,80,84,870);stage(c,800,140,150);for(const [x,y]of [[495,190],[550,190],[505,240]]){ellipse(c,x,y,24,24,['#d4b77c','#bd8d8a','#8eaea0'][Math.floor(x)%3]);line(c,[[x,y],[x,y+55]],'#c5b18c',2);ellipse(c,x,y+58,23,7,'#8e957e33');}text(c,'SUNSET SESSIONS',800,79,12);for(let i=0;i<6;i++)ellipse(c,640+i*21,463,7,10,['#c99e87','#dbbc7d','#b3a1bc'][i%3]);
 }
 if(t==='downtown'){
  rect(c,230,268,150,20,'#f1dfc0',3,'#9d7e70',1);text(c,'CLOTHES & ACCESSORIES',305,278,8,'#6b5267');
  for(let i=0;i<8;i++)rect(c,678+i*26,288,14,4,'#e4dcc0',1);line(c,[[679,260],[742,260]],'#657f7a',5);ellipse(c,714,233,18,10,null,'#d9dfc3',2);text(c,'COPPERLINE',788,123,14,'#f0e2bd');
  for(let i=0;i<7;i++){const x=635+i*21;rect(c,x,475,17,31,['#b7b1a8','#bc8e8b','#9cb1a3'][i%3],2);ellipse(c,x+8,486,6,6,'#4f6262');ellipse(c,x+8,486,2,2,'#d7bf86');}pennants(c,422,76,480);pot(c,450,330,1.8);
 }
 if(t==='rival'){
  for(const x of [228,760]){line(c,[[x,120],[x,65]],'#657d78',3);path(c,`M${x} 65 l43 10 l-43 18Z`,'#bc8d7f','#e7c99a',1);}text(c,'CURIOUS MINDS. UNNECESSARY TROPHIES.',500,312,11);rect(c,730,302,140,45,'#6f8c87',5);for(let i=0;i<7;i++)for(let j=0;j<2;j++)rect(c,737+i*19,309+j*16,16,13,(i+j)%2?'#e5d5b4':'#99b4a4',2);for(const x of [670,715,760]){rect(c,x,453,28,30,'#c5b288',3);ellipse(c,x+14,450,9,9,'#dbc18b','#95866a',1);}
 }
 if(t==='roof'){
  for(const [x,y]of [[250,170],[660,475]]){rect(c,x,y,100,55,'#59777e',4,'#b4bca6',3);for(let i=1;i<5;i++)line(c,[[x+i*20,y+4],[x+i*20,y+50]],'#a3c1b3',1);line(c,[[x+4,y+28],[x+95,y+28]],'#a3c1b3',1);}
  for(const x of [432,575,830])pot(c,x,610,2.2);ellipse(c,500,312,25,12,'#c7d8ce','#648887',3);line(c,[[500,325],[500,345]],'#7e8c75',4);
 }
 if(t==='mall'){
  ellipse(c,500,366,80,49,'#a6b7a2','#e4d5b8',4);ellipse(c,500,359,66,37,'#7e9f99');rect(c,479,302,42,54,'#779b94',5,'#d6c7a3',2);rect(c,485,310,30,23,'#c8d3b5',3);text(c,'?',500,321,18);for(const [x,y]of [[427,330],[570,330],[426,410],[577,410]])pot(c,x,y,1.9);for(let i=0;i<6;i++)rect(c,229+i*24,485,18,39,['#b69f8b','#96afa2','#a49ab2'][i%3],3);rect(c,870,63,60,62,'#637a7d',5,'#b2af99',3);line(c,[[900,68],[900,120]],'#afb6a4',2);text(c,'?',900,77,13,'#f0d29e');
 }
 if(t==='station'){
  for(const b of z.blocks){rect(c,b.x+8,b.y+4,b.w-16,b.h-8,'#637e7e',15,'#d3c5a5',3);line(c,[[b.x+15,b.y+b.h-18],[b.x+b.w-15,b.y+b.h-18]],'#c29b6f',5);for(let x=b.x+25;x<b.x+b.w-30;x+=65){rect(c,x,b.y+15,46,43,'#9dbbb0',7,'#e0d2af',2);path(c,`M${x+4} ${b.y+19} h36 l-36 31Z`,'#e5edda3d');}text(c,'BELLWETHER MUNICIPAL · 00',b.x+b.w/2,b.y+b.h-26,10,'#e8d9b8');}
  rect(c,66,74,100,30,'#e4d5b2',4);text(c,'PLATFORM ZERO',116,89,11);rect(c,850,245,100,45,'#647d78',5,'#c0b594',2);for(let i=0;i<4;i++)ellipse(c,867+i*20,267,5,5,['#bfa775','#d3c99d','#a5bca0'][i%3]);
 }
 if(t==='tunnel'){
  for(const x of [415,565]){line(c,[[x,85],[x,700]],'#526e70',18);line(c,[[x-3,85],[x-3,700]],'#c3a37b',8);for(let y=110;y<700;y+=70)rect(c,x-12,y,24,7,'#b4b79d',2);}
  for(const [x,y]of [[295,230],[705,380]]){ellipse(c,x,y,41,41,'#78918a','#c1b995',5);ellipse(c,x,y,31,31,'#ddd8b8');for(let i=0;i<8;i++){const a=i*Math.PI/4;line(c,[[x+Math.cos(a)*25,y+Math.sin(a)*25],[x+Math.cos(a)*29,y+Math.sin(a)*29]],'#68827a',2);}line(c,[[x,y],[x+13,y-19]],'#b27662',3);text(c,'PRESSURE',x,y+14,7);}
  text(c,'WARMTH IS A PUBLIC SERVICE',512,74,13,'#e0d1aa');
 }
 if(t==='storm'){pennants(c,100,88,820);for(let i=0;i<11;i++){const x=440+i%4*40,y=485+Math.floor(i/4)*38;rect(c,x,y,28,23,'#bca781',3,'#d8c6a0',1);line(c,[[x+5,y+7],[x+23,y+7]],'#627a72',1);}text(c,'LOST THINGS · FOUND PEOPLE',520,627,14,'#e8d7b4');}
}

export function regionalResidents(c,s,time,z){
 if(!z.outdoor)return;
 for(const p of z.spots){const night=p.action==='night'&&s.minute>=1200,active=['challenge','rest','intern','social'].includes(p.action);if(!night&&!active)continue;const look=p.action==='social'?1:p.action==='intern'?3:p.action==='rest'?4:2;person(c,p.x+48,p.y-8,{look,color:night?'#987f9f':p.action==='challenge'?'#c28b6e':'#7e9f92'},Math.sin(time*.5)*.08,'left');if(night){ellipse(c,p.x+23,p.y-30,5,8,'#f0d19b');line(c,[[p.x+23,p.y-42],[p.x+23,p.y-35]],'#7f8270',1);}}
 const x=355+Math.sin(time*.07)*30,y=680;person(c,x,y,{look:4},time*.7,'right');person(c,x-44,y-5,{look:5},time*.65,'right');
}
