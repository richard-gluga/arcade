import {rect,ellipse,path,line,text,gradient,shadow,pot} from './paint.js';
import {person} from './characters.js';
// Campus improvements use the same illustrated materials as the surrounding town.
export function drawCampus(c,s,time=0){const e=s.school;if(!e)return;
 shadow(c,560,408,24,6);rect(c,542,378,35,31,gradient(c,542,378,35,31,'#8fa18b','#708775'),4,'#627c69',.7);rect(c,546,382,27,17,'#425f56',2);rect(c,550,388,20,3,'#b9b99b',1);text(c,e.secrets.includes('tunnel')?'↔ PARK':'RETURN',560,405,5.5,'#e9e5c5');
 const awake=(s.day-1)%7===3&&s.day%5===3&&s.minute>=1080&&s.minute<=1320;
 shadow(c,1464,857,27,6);rect(c,1444,805,39,51,gradient(c,1444,805,39,51,'#7b9f94','#4e7677'),4,'#496e68',.8);rect(c,1448,809,27,29,gradient(c,1448,809,27,29,awake?'#f5ddaa':'#b6cfc0',awake?'#d4bb8a':'#7b9d98'),2,'#4b6e63',.7);
 for(let i=0;i<6;i++){const x=1451+i%3*8,y=814+Math.floor(i/3)*11;rect(c,x,y,5,8,['#c78e7c','#a3b583','#b5a9c2'][i%3],1.4);line(c,[[x,y+3],[x+5,y+3]],'#f3e7ca',.7);}rect(c,1477,816,3,5,'#e0bd7c',.7);rect(c,1451,843,25,7,'#344e50',2);path(c,'M1449 810 L1473 810 L1449 831 Z','#f0eedb25');if(awake)text(c,'?',1464,796,13,'#f5d595');
 rect(c,1482,1304,60,43,'#7b8979',3,'#657b69',.7);rect(c,1487,1310,50,31,gradient(c,1487,1310,0,31,'#b4ad94','#92957e'),2);for(let y=1313;y<1340;y+=4)line(c,[[1488,y],[1536,y]],'#7b817066',.7);path(c,'M1478 1298 L1546 1298 L1550 1307 L1474 1307 Z','#bb9691','#8d877a',.7);rect(c,1481,1283,62,13,'#efe2c1',2);text(c,'ODDS & ENDS',1512,1290,6.5,'#547065');
 if((s.day-1)%7>=5&&s.minute>=1140&&s.minute<=1380){rect(c,1488,1312,48,29,gradient(c,1488,1312,0,29,'#e9d5a3','#ceb486'),2);pot(c,1499,1333,.7);ellipse(c,1521,1331,7,8,'#ad7d77');ellipse(c,1521,1323,4,2,'#c79886');text(c,'OPEN',1512,1345,6,'#446a59');}
 // The stone reader guards the park. A carved book forms the distinctive silhouette.
 shadow(c,1706,525,26,7);rect(c,1688,509,33,15,gradient(c,1688,509,0,15,'#c3c4aa','#9fa993'),3,'#8c9c87',.6);rect(c,1692,505,25,5,'#d1d0b7',2);
 path(c,'M1694 505 L1696 480 Q1704 473 1712 480 L1715 505 Z',gradient(c,1694,480,20,25,'#d2d3b9','#a6b29c'),'#95a38e',.6);ellipse(c,1704,469,7,9,'#c8ceb4','#96a790',.6);path(c,'M1696 470 Q1694 460 1704 459 Q1712 459 1712 468',null,'#a7b79d',2);path(c,'M1689 488 Q1697 485 1704 490 Q1711 485 1720 488 L1718 501 Q1711 498 1704 503 Q1697 498 1691 501 Z','#e1dcc0','#a9b297',.65);line(c,[[1704,490],[1704,502]],'#97a68f',.8);text(c,'READ. RETURN.',1704,532,6,'#5c7660');
 if(e.builds.mural){
  c.save();c.beginPath();c.rect(337,744,218,44);c.clip();c.beginPath();c.rect(337,744,218,44);for(const xx of [341,393,497])c.rect(xx,735,32,39);c.rect(428,746,40,55);c.clip('evenodd');
  rect(c,337,744,218,44,e.builds.mural===1?'#edd4b5':'#90b6a8');
  if(e.builds.mural===1){for(let i=0;i<9;i++)person(c,348+i*24,791,{look:i%6},0,'down',.65);}
  else{path(c,'M350 775 Q380 749 411 771 T470 769 T521 761',null,'#eae3bc',10);path(c,'M515 766 Q524 760 522 752 Q528 748 532 756 L531 768 Z','#eee9c8');path(c,'M531 755 l9 3 l-10 2 Z','#cb9a63');ellipse(c,528,754,1,1,'#486959');for(let i=0;i<7;i++)path(c,`M${360+i*22} ${764+Math.sin(i)*4} l4 -6 l4 6 Z`,'#c2d3a9');}
  c.restore();for(const x of [399,497])pot(c,x,794,.9);text(c,'MADE BY US',448,817,6,'#52735f');
 }
 if(e.builds.greenhouse){
  const glass=e.builds.greenhouse===1?'#c5e5da2a':'#e1e7bf28';rect(c,77,654,169,151,glass,2);
  path(c,'M74 654 L100 631 L224 631 L250 654 Z',gradient(c,74,631,0,24,'#dbe7ce88','#a8cfbe44'),'#729983',1.4);
  for(const x of [78,133,189,244]){line(c,[[x,654],[x,805]],'#769a83',2);line(c,[[x+1,654],[x+1,802]],'#d9e5c1',.6);}
  for(const y of [654,714,804])line(c,[[78,y],[246,y]],'#7c9e89',1.8);
  for(let i=0;i<3;i++){path(c,`M${84+i*55} 660 l41 0 l-41 40 Z`,'#f7f7df1c');line(c,[[90+i*54,659],[111+i*54,659]],'#f7f7dd88',1);}
  rect(c,251,715,14,38,gradient(c,251,715,14,0,'#95b8a6','#6e9b90'),4);ellipse(c,258,715,7,2,'#bad0b3');path(c,'M254 750 Q243 749 243 766 L243 787',null,'#648b76',1.4);rect(c,110,794,105,14,'#e4e6c7',3,'#7c9e89',.6);text(c,'THE GROWING ROOM',163,801,6,'#4c7862');
 }
 if(e.builds.roof){
  rect(c,83,555,162,68,e.builds.roof===1?'#b1c2a5':'#bdb3c1',5);for(let x=90;x<244;x+=14)line(c,[[x,558],[x,620]],'#718e7522',.6);
  for(const x of [97,232])pot(c,x,575,.95);shadow(c,166,594,48,8);rect(c,122,575,86,15,gradient(c,122,575,0,15,'#e0c7a1','#ba9e7c'),5,'#a78e70',.6);for(const x of [130,201])line(c,[[x,589],[x,598]],'#927f65',3);
  for(const x of [109,207]){rect(c,x,601,25,17,'#759887',5,'#628475',.6);rect(c,x+2,600,21,7,'#9fbaa1',3);}
  pot(c,168,580,.45);path(c,'M82 541 Q164 563 245 541',null,'#738870',.7);for(let i=0;i<10;i++){const x=84+i*18,y=543+Math.sin(i/9*Math.PI)*10;line(c,[[x,y],[x,y+4]],'#809175',.7);ellipse(c,x,y+5,1.8,2.5,'#ffedba');}
  text(c,'EVERYONE WELCOME',164,634,6.5,'#4e705b');
 }
 if(e.builds.club){rect(c,335,686,225,19,'#719486',3,'#bcc7a8',.8);text(c,e.builds.club===1?'PENDING APPROVAL · NOW OPEN':'THE MAKERS · IDEAS WELCOME',448,696,7.2,'#f6ebcf');}
 if(e.drama.choices.length){rect(c,741,478,60,12,'#eddbb5',2,'#ab9774',.5);text(c,'CAMPUS NEWS',771,484,6,'#735f48');}
 if(e.council){rect(c,1067,384,51,34,'#e3d4b4',2,'#a8a186',.6);text(c,e.council===1?'GROW':'PLAY',1093,397,9,'#587b67');text(c,'OUR SCHOOL',1093,410,5.5,'#6e7e64');}
}
export function drawClub(c,s){if(s.room!=='studio'||!s.school?.builds.club)return;const music=s.school.builds.club===1;
 rect(c,239,300,164,63,music?'#a695ae':'#9ab39a',6,'#d9c6ad',1);rect(c,245,306,152,51,null,3,'#ded3b66b',.8);
 for(const x of [248,362]){rect(c,x,313,28,36,music?'#536a71':'#ba9a75',4,'#607464',.7);if(music){for(const yy of [323,337]){ellipse(c,x+14,yy,8,8,'#344e58','#8ca2a0',.7);ellipse(c,x+14,yy,3,3,'#6a8590');}}else{rect(c,x+4,318,20,26,'#e8d8b5',2);path(c,`M${x+6} 339 l7 -15 l9 15 Z`,'#80a496');ellipse(c,x+20,324,2.5,2.5,'#cfaa79');}}
 rect(c,291,323,62,25,'#c8ad89',4,'#9c8d70',.6);
 if(music){rect(c,295,326,54,16,'#445a5e',2);for(let i=0;i<9;i++){rect(c,296+i*5.8,328,5.3,12,'#f1e7ce',.6);if(i%3!==1)rect(c,300+i*5.8,328,2.7,7,'#42535a',.3);}}
 else for(let i=0;i<4;i++){ellipse(c,302+i*12,335,4.5,4.5,['#c68776','#829e82','#9399b8','#d1b771'][i]);line(c,[[300+i*12,327],[304+i*12,338]],'#ddd5b0',.7);}
 text(c,'A ROOM WE MADE TOGETHER',320,375,6.5,'#526e5b');
}
