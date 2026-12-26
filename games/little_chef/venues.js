// Authored venue architecture, miniature activities and working mechanisms.
// All meshes enter the existing near/far instance batches; nothing loads remotely.
import * as T from './vendor/three-0.180.0.js';
import {NEW_DISTRICTS} from './districts.js';
import {mat,box,round,orb,cylinder,shape,group,label,ground,tree,flowerbed,bench,cafeTable,building,character,animateCharacter} from './models.js';
const cream='#f2dfb7',teal='#376e73',gold='#d7ad60',red='#b95849',dark='#284951';

const roofGeo=new T.BufferGeometry();roofGeo.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,-.5,.5,-.5,-.5,0,.5,-.5,-.5,-.5,.5,.5,-.5,.5,0,.5,.5],3));roofGeo.setIndex([0,2,1,3,4,5,0,1,4,0,4,3,1,2,5,1,5,4,2,0,3,2,3,5]);const roofGeometry=roofGeo.toNonIndexed();roofGeometry.computeVertexNormals();
function roof(g,x,y,z,w,h,d,color){const m=new T.Mesh(roofGeometry,mat(color));m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=m.receiveShadow=true;g.add(m);return m;}
const glass=new T.MeshLambertMaterial({color:'#9cddda',transparent:true,opacity:.32,depthWrite:false,side:T.DoubleSide});
function beam(g,a,b,r,color=cream){const from=new T.Vector3(...a),to=new T.Vector3(...b),delta=to.clone().sub(from),p=from.clone().add(to).multiplyScalar(.5),m=cylinder(g,p.x,p.y,p.z,r,delta.length(),color);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());return m;}
function arc(g,x,y,z,rx,ry,color=cream,width=3){for(let i=0;i<16;i++){const a=i*Math.PI/16,b=(i+1)*Math.PI/16;beam(g,[x+Math.cos(a)*rx,y+Math.sin(a)*ry,z],[x+Math.cos(b)*rx,y+Math.sin(b)*ry,z],width,color);}}
function flag(g,x,z,color=teal,height=110){cylinder(g,x,height/2,z,2,height,cream);box(g,x+18,height-13,z,36,22,1,color).userData.wind=1;}
function fence(g,x,z,w,color=cream){for(let i=0;i<=w/22;i++)box(g,x+i*22,19,z,3,38,3,color);for(const y of [10,30])box(g,x+w/2,y,z,w,3,3,color);}
function plaza(g,title,color=teal){ground(g,280,390,550,160,'stone',2);label(g,title,280,30,476,265,32,{bg:color});for(const x of [35,525]){flowerbed(g,x,430,42,32,x);bench(g,x,385);}}
function animate(w,root,fn){w.motion.push(t=>{if(root.visible)fn(t);});}
function people(w,d,count,path){const actors=Array.from({length:count},(_,i)=>{const p=character(d,2+i);p.scale.setScalar(.85);return p;});animate(w,d,t=>actors.forEach((p,i)=>{const q=path(t,i);p.position.set(q.x,0,q.z);p.rotation.y=q.yaw||0;animateCharacter(p,t+i,!!q.walk,!!q.cheer);p.position.y+=q.y||0;}));return actors;}
function court(g,x,z,w,d,color,elevation=0){const floor=group(g,0,elevation,0);ground(floor,x,z,w,d,'grass',3);box(floor,x,4,z,w,1,d,color);for(const side of [-1,1]){box(floor,x+side*(w/2-12),5,z,2,1,d-24,cream);box(floor,x,5,z+side*(d/2-12),w-24,1,2,cream);}box(floor,x,5,z,2,1,d-24,cream);}

function concert(w,g,d,x,z){
 ground(g,280,235,550,460,'stone',2);round(g,280,21,210,445,40,265,cream);
 round(g,280,81,89,442,140,42,teal);label(g,'CRESCENDO',280,115,112,280,42,{bg:teal});
 for(let i=0;i<5;i++){const sail=shape(g,'cone',100+i*90,155,100,91,225,106,i%2?'#d8b484':cream,[0,0,(i-2)*.13]);sail.receiveShadow=true;box(g,100+i*90,53,230,3,60,3,gold);}
 ground(g,280,247,390,115,'wood',42);for(const xx of [62,498]){round(g,xx,74,245,32,110,36,dark);for(const yy of [40,85,120]){const speaker=cylinder(g,xx,yy,266,10,2,'#182f35');speaker.rotation.x=Math.PI/2;}}
 for(let row=0;row<3;row++)for(let i=0;i<12;i++)round(g,110+i*31,17,340+row*34,22,20,20,i%3?red:gold);
 const band=people(w,d,4,(t,i)=>({x:180+i*65,z:246,y:42,cheer:true}));band.forEach((p,i)=>{round(p,9,24,12,16,24,6,i%2?gold:red,[0,0,-.35]);box(p,16,42,12,4,30,3,'#76513c');cylinder(g,180+i*65,70,278,1,55,dark);});
 for(let i=0;i<3;i++){const light=group(d,125+i*155,170,160),cone=shape(light,'cone',0,-62,0,31,120,30,new T.MeshBasicMaterial({color:['#f4c779','#b4ced5','#e6a7ad'][i],transparent:true,opacity:.11,depthWrite:false}));cone.rotation.z=Math.PI;animate(w,d,t=>light.rotation.z=Math.sin(t*.7+i)*.25);}
 label(g,'LIVE MUSIC · TONIGHT',280,28,477,250,30,{bg:red});
}
function rail(w,g,d,x,z,east=true){
 ground(g,280,238,555,466,'stone',2);building(g,280,57,500,100,115,east?'#9fb9b1':'#c7b898',east?'EASTGATE TERMINUS':'CENTRAL STATION',2,true);
 for(const xx of [50,510]){box(g,xx,77,175,12,150,12,cream);box(g,xx,77,378,12,150,12,cream);}
 for(let k=0;k<7;k++){const zz=150+k*37;arc(g,280,130,zz,228,108,cream,4);box(g,50,65,zz,5,130,5,cream);box(g,510,65,zz,5,130,5,cream);}
 // Alternating glass strips leave the platforms visible from the game camera.
 for(let i=0;i<10;i++){const a=(i+.5)*Math.PI/10,xx=280+Math.cos(a)*229,yy=130+Math.sin(a)*107;box(g,xx,yy,262,67,2,245,i%2?glass:'#bdd4c7',[0,0,a-Math.PI/2]);}
 for(const zz of [217,330]){ground(g,280,zz-38,500,32,'stone',8);box(g,280,9,zz-23,500,2,3,gold);for(let i=0;i<32;i++)box(g,12+i*17,3,zz,5,5,36,'#8a755b');for(const side of [-1,1])box(g,280,7,zz+side*13,550,3,3,'#91a6a5');}
 const train=group(d,0,0,330);for(let i=0;i<3;i++){const car=group(train,140+i*125);round(car,0,31,0,116,49,41,east?'#397a86':gold);round(car,0,57,0,119,8,42,cream);round(car,0,15,23,113,6,2,red);for(let j=0;j<5;j++)round(car,-43+j*22,38,22,16,20,1,'#b1d8d5');for(const xx of [-35,35]){const wheel=cylinder(car,xx,11,19,9,5,dark);wheel.rotation.x=Math.PI/2;}}
 w.trains.push(train);animate(w,d,t=>{const phase=(t+(east?8:0))%38;train.position.x=phase<11?0:phase<21?Math.pow((phase-11)/10,2)*650:phase<27?-650:-650+650*(1-Math.pow(1-(phase-27)/11,2));train.visible=Math.abs(train.position.x)<490;});
 people(w,d,8,(t,i)=>({x:55+((t*16+i*57)%460),z:174+i%2*12,walk:true,y:9,yaw:Math.PI/2}));
 for(let i=0;i<3;i++){bench(g,120+i*160,415);label(g,['COAST EXPRESS','CITY LOOP','ALL PLATFORMS'][i],120+i*160,56,398,128,21,{bg:dark});}
 const clock=group(d,280,155,111);const face=cylinder(g,280,155,112,25,3,cream);face.rotation.x=Math.PI/2;const hand=box(clock,0,10,4,2,20,2,dark);animate(w,d,t=>hand.rotation.z=-t*.06);
 label(g,east?'EASTGATE · COAST LINE':'MORROW CENTRAL',280,26,478,245,30,{bg:teal});
}
function stadium(w,g,d){
 ground(g,280,233,550,458,'grass',2);round(g,280,6,233,525,10,417,'#b56e50');court(g,280,230,365,238,'#629954',10);
 for(let i=0;i<6;i++)box(g,280,14.7,129+i*39,339,.3,19,i%2?'#78a760':'#6b9c58');
 const ring=new T.Mesh(new T.RingGeometry(33,35,48),mat(cream));ring.rotation.x=-Math.PI/2;ring.position.set(280,16.5,230);g.add(ring);
 for(const side of [-1,1]){const xx=280+side*190;for(const zz of [193,267])cylinder(g,xx,36,zz,1.5,44,cream);beam(g,[xx,58,193],[xx,58,267],1.5);for(let k=0;k<7;k++)box(g,xx+side*17,35,196+k*11,2,43,1,cream);box(g,xx+side*8,58,230,18,2,76,cream);}
 for(const side of [-1,1])for(let row=0;row<5;row++){const zz=230+side*(155+row*15);box(g,280,12+row*13,zz,470,13,17,'#c8baa0');for(let j=0;j<24;j++)round(g,80+j*17.5,21+row*13,zz,12,4,12,j%3?teal:gold);}
 for(const side of [-1,1]){box(g,280,116,230+side*190,510,7,94,cream,[side*.12,0,0]);for(const xx of [24,536])cylinder(g,xx,57,230+side*214,3,114,teal);}
 for(const xx of [16,544])for(const zz of [20,440]){cylinder(g,xx,120,zz,3,240,'#809991');box(g,xx,235,zz,49,18,7,cream);for(let i=0;i<4;i++)box(g,xx-18+i*12,235,zz+5,9,12,2,'#ffe29d');}
 label(g,'FOXES  2 : 1  GULLS',280,155,39,245,45,{bg:dark});
 people(w,d,10,(t,i)=>({x:140+(i%5)*64+Math.sin(t*.7+i)*30,z:192+Math.floor(i/5)*80+Math.cos(t*.9+i)*24,walk:true,y:15,yaw:Math.sin(t*.4+i)}));const ball=orb(d,280,20,230,5,5,5,cream);animate(w,d,t=>{ball.position.set(280+Math.sin(t*.8)*125,20+Math.abs(Math.sin(t*2))*7,230+Math.sin(t*1.3)*60);ball.rotation.x=t*3;});
 for(const xx of [70,490])flag(g,xx,460,red,110);label(g,'SUNSET STADIUM · HOME OF THE FOXES',280,34,481,310,34,{bg:teal});
}
function arena(w,g,d){
 ground(g,280,240,555,470,'stone',2);round(g,280,15,230,520,28,405,cream);court(g,280,232,352,226,'#c18d56',27);
 for(const zz of [75,390])for(let tier=0;tier<5;tier++){box(g,280,24+tier*15,zz+(zz<100?-1:1)*tier*13,445,15,16,'#bb9c7c');for(let k=0;k<20;k++)round(g,100+k*19,35+tier*15,zz+(zz<100?-1:1)*tier*13,13,4,12,k%2?red:gold);}
 for(const side of [-1,1]){const xx=280+side*185;cylinder(g,xx,47,230,3,88,teal);box(g,xx,91,230,3,39,66,cream);const hoop=new T.Mesh(new T.TorusGeometry(11,1.5,6,20),mat(red));hoop.rotation.x=Math.PI/2;hoop.position.set(xx-side*18,75,230);g.add(hoop);for(let i=0;i<6;i++)beam(g,[xx-side*18+Math.cos(i)*10,75,230+Math.sin(i)*10],[xx-side*18+Math.cos(i)*7,60,230+Math.sin(i)*7],.7,cream);}
 for(let i=0;i<5;i++)arc(g,280,116,60+i*85,260,102,cream,5);box(g,280,219,225,520,6,60,teal);label(g,'MORROW ARENA',280,167,442,300,36,{bg:red});label(g,'HOME  42   ·   AWAY  38',280,140,91,225,32,{bg:dark});
 people(w,d,6,(t,i)=>({x:150+(i%3)*105+Math.sin(t+i)*25,z:195+Math.floor(i/3)*75+Math.cos(t+i)*22,walk:true,y:32}));const ball=orb(d,280,40,230,6,6,6,'#db8e3c');animate(w,d,t=>ball.position.set(280+Math.sin(t*.8)*100,38+Math.abs(Math.sin(t*4))*32,230+Math.cos(t)*55));
 for(let i=0;i<4;i++)flag(g,70+i*140,460,i%2?teal:red);label(g,'BASKETBALL · LIVE',280,27,478,220,28,{bg:teal});
}
function museum(w,g,d){
 building(g,280,115,480,180,139,'#d7c5a3','DISCOVERY MUSEUM',2,true);for(let i=0;i<7;i++){cylinder(g,80+i*66,68,227,7,130,cream);cylinder(g,80+i*66,130,227,10,7,gold);}roof(g,280,160,167,505,80,182,teal);plaza(g,'DISCOVERY MUSEUM');
 const skeleton=group(g,285,34,344);round(skeleton,0,-15,0,280,16,110,'#a7a18e');for(let i=0;i<14;i++){const xx=-96+i*14,yy=43+Math.sin(i/14*Math.PI)*13;orb(skeleton,xx,yy,0,6,5,5,cream);if(i>2&&i<11){for(const side of [-1,1])beam(skeleton,[xx,yy,0],[xx,yy-28,side*25],2.5,cream);}}
 for(const xx of [-55,65])for(const side of [-1,1]){beam(skeleton,[xx,44,side*12],[xx-10,20,side*25],4);beam(skeleton,[xx-10,20,side*25],[xx+8,0,side*28],3);round(skeleton,xx+14,0,side*28,21,7,12,cream);}
 beam(skeleton,[90,48,0],[137,107,0],7);round(skeleton,146,111,0,44,22,22,cream);orb(skeleton,153,115,11,4,4,2,dark);for(let i=0;i<7;i++)beam(skeleton,[-90-i*13,42-i*4,0],[-103-i*13,38-i*4,0],Math.max(1,5-i*.5));
 people(w,d,4,(t,i)=>({x:100+i*120+Math.sin(t*.3+i)*12,z:433,walk:false,yaw:Math.PI}));
}
function aquarium(w,g,d,x,z){
 round(g,280,61,90,510,120,145,teal);for(let i=0;i<12;i++)box(g,50+i*42,75,165,35,68,2,'#9bd0cd');label(g,'BLUEWATER AQUARIUM',280,133,167,320,34,{bg:teal});
 w.water(x+280,z+306,450,230,14);for(const xx of [47,513])round(g,xx,22,306,17,42,245,cream);for(const zz of [184,428])round(g,280,22,zz,480,42,17,cream);
 for(let i=0;i<6;i++){const fish=group(d,120+i*56,25,306);orb(fish,0,0,0,17,7,6,i%2?'#e8ae4d':'#b5d2d0');shape(fish,'cone',-18,0,0,8,18,2,gold,[0,0,Math.PI/2]);animate(w,d,t=>{const a=t*.35+i;fish.position.set(280+Math.sin(a)*150,22,306+Math.cos(a)*70);fish.rotation.y=-a;});}
 for(let i=0;i<4;i++){const penguin=group(d,82+i*36,34,440);orb(penguin,0,14,0,9,15,8,dark);orb(penguin,0,15,7,7,11,3,cream);orb(penguin,0,30,0,7,7,7,dark);shape(penguin,'cone',0,29,8,3,8,3,gold,[Math.PI/2,0,0]);const wings=[box(penguin,-10,17,0,4,20,3,dark,[0,0,-.25]),box(penguin,10,17,0,4,20,3,dark,[0,0,.25])];animate(w,d,t=>wings.forEach((a,j)=>a.rotation.z=(j?1:-1)*(.25+Math.sin(t*2+i)*.12)));}
 label(g,'OCEAN GALLERY · FEEDING SHOW',335,35,479,280,28,{bg:teal});
}
function civic(w,g,d){
 building(g,280,130,440,220,130,'#d6b992','MORROW CITY HALL',2,true);for(let i=0;i<6;i++)cylinder(g,100+i*72,64,252,8,126,cream);roof(g,280,157,140,470,85,244,red);
 const tower=group(g,280,0,120);box(tower,0,188,0,90,160,90,'#d9c5a0');roof(tower,0,292,0,118,62,118,teal);const clock=cylinder(tower,0,221,46,28,3,cream);clock.rotation.x=Math.PI/2;const hands=group(d,280,221,169);box(hands,0,10,0,3,22,2,dark);box(hands,9,0,0,21,3,2,dark);animate(w,d,t=>hands.rotation.z=-t*.035);
 plaza(g,'CIVIC SQUARE');cylinder(g,280,9,372,70,18,cream);cylinder(g,280,20,372,60,4,'#80bfc0');cylinder(g,280,35,372,12,31,cream);const drops=Array.from({length:12},(_,i)=>orb(d,280,55,372,2,3,2,'#c4f0e8'));animate(w,d,t=>drops.forEach((p,i)=>{const a=i*Math.PI/6,f=(t*.6+i/12)%1;p.position.set(280+Math.sin(a)*f*50,55+Math.sin(f*Math.PI)*30-f*28,372+Math.cos(a)*f*50);}));for(const xx of [45,515])flag(g,xx,290,teal,155);
}
function observatory(w,g,d){
 ground(g,280,235,555,465,'grass',3);for(let i=0;i<10;i++)orb(g,280+Math.cos(i)*225,15,240+Math.sin(i)*170,26,22,24,'#a5a492');
 cylinder(g,280,65,206,135,120,'#e1cfaa');cylinder(g,280,128,206,144,12,teal);const dome=group(d,280,130,206);const mesh=new T.Mesh(new T.SphereGeometry(137,24,12,0,Math.PI*2,0,Math.PI/2),mat('#719e99',.45,.2));dome.add(mesh);box(dome,0,75,106,33,90,42,dark,[.3,0,0]);const scope=cylinder(dome,0,108,112,17,145,cream);scope.rotation.x=Math.PI*.36;cylinder(g,280,8,206,164,16,'#bdaf90');animate(w,d,t=>dome.rotation.y=Math.sin(t*.08)*1.4);
 for(let i=0;i<6;i++){const xx=70+i*86;cylinder(g,xx,24,392,2,46,teal);const telescope=cylinder(g,xx,49,392,5,37,cream);telescope.rotation.x=-.6;label(g,['☉','I','II','III','IV','V'][i],xx,10,437,38,18,{bg:teal});}plaza(g,'STARLIGHT OBSERVATORY',teal);
}
function palm(g,x,z,scale=1){const p=group(g,x,0,z);p.scale.setScalar(scale);cylinder(p,0,45,0,5,90,'#92714d');for(let i=0;i<7;i++){const a=i*Math.PI*2/7,l=shape(p,'leaf',Math.sin(a)*23,92,Math.cos(a)*23,12,8,42,'#528951');l.rotation.y=a;l.rotation.x=.35;l.userData.wind=1;}orb(p,0,88,0,8,8,8,'#a0814b');}
function beach(w,g,d,x,z){
 w.water(x+280,z+113,565,215,1.5);box(g,280,3,342,560,5,290,'#ddc796');for(let i=0;i<8;i++){const surf=round(d,280,3,155+i*8,550,1,4,'#c8e7db');animate(w,d,t=>{surf.position.z=140+(t*16+i*11)%74;surf.scale.x=.8+Math.sin(t+i)*.15;});}
 for(let i=0;i<7;i++){const xx=50+i*78,zz=290+(i%2)*108;cafeTable(g,xx,zz,true,i%2?teal:red);palm(g,xx,222,.8);}
 building(g,470,397,86,68,75,cream,'LIFEGUARD',1);for(const x0 of [200,350])cylinder(g,x0,45,415,2,90,teal);for(let row=0;row<5;row++)box(g,275,45+row*8,415,150,1,1,cream);for(let i=0;i<15;i++)box(g,205+i*10,61,415,1,40,1,cream);
 const ball=orb(d,265,100,415,6,6,6,cream);animate(w,d,t=>ball.position.set(275+Math.sin(t)*80,50+Math.abs(Math.cos(t))*55,415));people(w,d,4,(t,i)=>({x:235+i%2*80,z:385+Math.floor(i/2)*65,cheer:true}));label(g,'PALM BEACH',280,25,480,220,30,{bg:teal});
}
function sports(w,g,d){
 ground(g,280,238,555,465,'grass',2);round(g,280,5,237,535,6,430,'#bc7d60');round(g,280,9,237,470,7,365,'#6b9b70');
 for(const zz of [135,330]){court(g,280,zz,320,160,'#559997',11);for(const side of [-1,1])cylinder(g,280,37,zz+side*77,2,50,cream);for(let i=0;i<6;i++)box(g,280,24+i*6,zz,1,1,150,cream);for(let i=0;i<18;i++)box(g,280,38,zz-75+i*9,1,35,1,cream);}
 people(w,d,4,(t,i)=>({x:205+i%2*150,z:135+Math.floor(i/2)*195+Math.sin(t+i)*38,walk:true,y:16,yaw:i%2?-Math.PI/2:Math.PI/2}));for(const zz of [135,330]){const ball=orb(d,280,27,zz,3,3,3,'#e4de65');animate(w,d,t=>ball.position.set(280+Math.sin(t*2)*90,26+Math.abs(Math.cos(t*2))*18,zz+Math.sin(t)*25));}label(g,'RIVERSIDE SPORTS PARK',280,26,480,280,30,{bg:teal});
}
function hotel(w,g,d,x,z){
 building(g,280,155,440,250,245,'#d6b79c','THE GRAND MORROW',1,true);for(const side of [-1,1]){building(g,280+side*205,240,110,165,195,'#c2aaa0','SUITES',2,true);roof(g,280+side*205,215,240,132,65,190,teal);}
 round(g,280,250,152,290,8,150,cream);box(g,280,256,152,240,4,110,'#6ab6bf');const terrace=group(g,0,254,0);for(const xx of [135,425])cafeTable(terrace,xx,165,true,gold);for(let i=0;i<5;i++){box(g,160+i*60,266,87,2,25,2,cream);box(g,160+i*60,266,217,2,25,2,cream);}round(g,280,83,335,230,12,100,red);for(const xx of [175,385])cylinder(g,xx,40,365,4,80,gold);ground(g,280,407,100,120,'stone',3);box(g,280,5,407,82,2,115,red);
 for(let i=0;i<4;i++)palm(g,70+i*140,419,.9);const cart=group(d,145,0,375);round(cart,0,14,0,30,6,42,gold);for(const xx of [-13,13])cylinder(cart,xx,43,0,2,55,gold);arc(cart,0,71,0,13,12,gold,2);for(let i=0;i<3;i++)round(cart,0,26+i*10,0,24,10,31,[teal,red,'#a68b65'][i]);animate(w,d,t=>cart.position.x=145+Math.sin(t*.2)*22);label(g,'THE GRAND · VALET & GARDENS',280,27,483,300,30,{bg:teal});
}
function farm(w,g,d){
 ground(g,280,240,555,470,'grass',2);building(g,160,120,230,175,126,red,'MEADOW FARM',2);roof(g,160,145,120,259,95,195,'#6a8581');round(g,160,42,211,85,80,3,cream);box(g,160,42,214,75,70,2,red);beam(g,[127,12,216],[192,77,216],2);beam(g,[192,12,216],[127,77,216],2);
 for(let row=0;row<5;row++)for(let i=0;i<8;i++){const xx=335+i*25,zz=60+row*34;box(g,xx,4,zz,21,4,30,'#826344');orb(g,xx,12,zz,8,10,8,row%2?'#8da94f':'#6c9d48');}
 for(const zz of [280,450])fence(g,30,zz,495);for(let i=0;i<6;i++){const sheep=group(d,80+i*75,0,350);orb(sheep,0,24,0,18,14,25,cream);orb(sheep,0,27,26,9,9,10,'#7e7768');for(const xx of [-10,10])for(const zz of [-14,15])box(sheep,xx,10,zz,4,21,4,'#82705a');animate(w,d,t=>{sheep.position.x=80+i*75+Math.sin(t*.2+i)*12;sheep.rotation.y=Math.sin(t*.2+i)*.3;});}
 cylinder(g,450,145,236,3,280,teal);const rotor=group(d,450,246,237);for(let i=0;i<10;i++){const a=i*Math.PI/5,blade=box(rotor,Math.sin(a)*34,Math.cos(a)*34,0,14,43,3,cream);blade.rotation.z=-a;}animate(w,d,t=>rotor.rotation.z=t*.7);label(g,'MEADOW FARM · FRESH AT THE GATE',280,26,482,310,30,{bg:teal});
}
function seaplane(w,g,d,x,z){
 w.water(x+280,z+235,565,470,2);ground(g,110,238,175,470,'wood',9);ground(g,330,435,450,67,'wood',10);building(g,107,85,140,115,75,cream,'ISLAND AIR',1);
 const plane=group(d,335,0,220);round(plane,0,37,0,41,37,155,cream);round(plane,0,53,14,29,23,43,teal);box(plane,0,38,5,208,7,45,red);box(plane,0,43,-62,82,5,27,teal);box(plane,0,65,-65,5,47,26,red);for(const xx of [-26,26]){round(plane,xx,13,7,16,16,133,teal);beam(plane,[xx,21,34],[xx*.6,35,34],2);beam(plane,[xx,21,-29],[xx*.6,35,-29],2);}const prop=group(plane,0,37,81);box(prop,0,0,0,4,71,3,dark);animate(w,d,t=>{plane.position.x=335+Math.sin(t*.15)*18;plane.position.y=Math.sin(t)*2;plane.rotation.z=Math.sin(t*.7)*.025;prop.rotation.z=t*16;});
 for(let i=0;i<5;i++){cylinder(g,215+i*73,15,399,4,42,cream);cylinder(g,215+i*73,35,399,5,4,red);}label(g,'SEAPLANE HARBOUR',330,35,479,260,30,{bg:teal});
}
function lotus(w,g,d,x,z){
 ground(g,280,240,555,470,'grass',2);w.water(x+280,z+250,460,310,5);for(const xx of [45,515])for(const zz of [70,400])tree(g,xx,zz,1.2,true,xx+zz);building(g,280,83,170,115,85,cream,'LOTUS TEA HOUSE',1);roof(g,280,111,83,230,62,167,teal);
 for(let i=0;i<17;i++){const xx=115+i*20,yy=13+Math.sin(i/16*Math.PI)*34;box(g,xx,yy,305,19,6,67,'#b76c50');for(const side of [-1,1]){box(g,xx,yy+18,305+side*36,3,38,3,red);if(i<16)beam(g,[xx,yy+35,305+side*36],[xx+20,13+Math.sin((i+1)/16*Math.PI)*34+35,305+side*36],2,red);}}
 for(let i=0;i<15;i++){const xx=95+(i*73)%365,zz=185+(i*47)%210;cylinder(g,xx,7,zz,12,1,'#78a566');orb(g,xx,11,zz,5,5,5,i%2?'#d99da8':cream);}
 for(let i=0;i<5;i++){const koi=orb(d,190,8,230,11,2,4,i%2?red:gold);animate(w,d,t=>{const a=t*.17+i;koi.position.set(280+Math.sin(a)*155,8,245+Math.cos(a)*85);koi.rotation.y=-a;});}label(g,'LOTUS WATER GARDENS',280,26,480,270,30,{bg:teal});
}
function hospital(w,g,d){
 building(g,280,145,465,215,190,'#d0dcd0','MERCY HOSPITAL',0,true);for(let i=0;i<8;i++)box(g,90+i*54,143,255,35,60,2,'#6fa9b0');box(g,280,222,256,18,58,3,red);box(g,280,222,258,58,18,3,red);
 round(g,135,69,304,200,10,105,teal);for(const xx of [46,224])cylinder(g,xx,33,345,3,66,cream);const van=group(d,130,0,352);round(van,0,25,0,113,45,51,cream);round(van,33,49,0,43,36,49,cream);box(van,57,51,0,2,20,37,'#6a9eac');box(van,-15,31,27,27,8,2,red);box(van,-15,31,28,8,27,2,red);for(const xx of [-35,34])for(const zz of [-26,26]){const wh=cylinder(van,xx,12,zz,12,6,dark);wh.rotation.x=Math.PI/2;}const beacon=round(van,30,72,0,19,6,16,'#ba5144');animate(w,d,t=>beacon.scale.y=.7+Math.abs(Math.sin(t*5))*.4);
 ground(g,391,366,240,153,'grass',3);for(let i=0;i<3;i++){tree(g,320+i*80,320,.65,false,i);bench(g,320+i*80,409);flowerbed(g,320+i*80,364,45,35,i);}people(w,d,3,(t,i)=>({x:270+i*95+Math.sin(t*.25+i)*10,z:445,walk:true}));label(g,'MERCY · CARE & COMMUNITY',280,27,483,300,30,{bg:teal});
}
function studio(w,g,d){
 building(g,150,115,245,205,148,'#a6b7ad','SOUNDSTAGE 01',2,true);building(g,428,120,210,215,129,'#b9a794','PROP WORKSHOP',1,true);for(let i=0;i<3;i++)building(g,80+i*116,341,97,63,95,['#b97868','#86a9a5','#c6ac7e'][i],['HOTEL','CAFE','THEATRE'][i],i);
 const crane=group(d,443,0,350);cylinder(crane,0,40,0,12,80,dark);const arm=group(crane,0,79,0);box(arm,0,0,0,7,7,197,teal);round(arm,0,-13,95,29,23,33,dark);cylinder(arm,0,-8,115,7,16,dark).rotation.x=Math.PI/2;box(arm,0,-12,-80,34,24,26,'#8c7764');animate(w,d,t=>{arm.rotation.y=Math.sin(t*.18)*.7;arm.rotation.x=Math.sin(t*.25)*.1;});
 for(const xx of [395,510]){cylinder(g,xx,58,245,2,116,dark);const lamp=round(g,xx,113,245,28,24,22,dark);box(g,xx,113,258,22,18,2,'#ffe0a0');lamp.rotation.y=xx===395?.3:-.3;}people(w,d,4,(t,i)=>({x:85+i*90,z:423,cheer:i%2===0}));label(g,'SILVER SCREEN · QUIET ON SET',280,27,483,310,30,{bg:dark});
}
function camp(w,g,d,x,z){
 ground(g,280,240,555,470,'grass',3);w.water(x+375,z+147,295,220,4);for(let i=0;i<9;i++)tree(g,35+(i*73)%500,35+(i%2)*80,1.1,false,i);for(let i=0;i<5;i++){const xx=80+i%3*155,zz=250+Math.floor(i/3)*140;roof(g,xx,33,zz,106,65,95,[teal,red,gold][i%3]);box(g,xx,22,zz+49,33,43,2,dark);for(const side of [-1,1])beam(g,[xx+side*50,10,zz+44],[xx,67,zz+44],2,cream);}
 const canoe=round(d,370,14,155,31,15,113,red);animate(w,d,t=>{canoe.position.x=375+Math.sin(t*.2)*45;canoe.rotation.z=Math.sin(t)*.05;});const fire=group(d,433,0,386);for(let i=0;i<9;i++)orb(g,433+Math.sin(i)*28,8,386+Math.cos(i)*28,8,6,7,'#a6a18b');for(let i=0;i<4;i++){const flame=shape(fire,'cone',Math.sin(i)*10,21,Math.cos(i)*10,8,35,8,i%2?'#efbc53':'#d98543');animate(w,d,t=>flame.scale.y=28+Math.sin(t*8+i)*7);}
 for(let i=0;i<3;i++)bench(g,400+i*35,438);label(g,'CEDAR LAKE CAMPGROUND',280,27,481,280,30,{bg:teal});
}

const makers={concert,terminal:(w,g,d,x,z)=>rail(w,g,d,x,z,true),arena,museum,aquarium,civic,observatory,beach,sports,hotel,farm,seaplane,lotus,hospital,studio,camp};
export function makeVenue(w,col,row,x,z){const spec=NEW_DISTRICTS.find(p=>Math.floor((p.x-300)/800)===col&&Math.floor((p.y-850)/720)===row);const make=col===3&&row===0?stadium:col===1&&row===1?(w,g,d,x,z)=>rail(w,g,d,x,z,false):spec&&makers[spec.kind];if(!make)return false;const g=group(w.static,x,0,z),d=group(w.dynamic,x,0,z);make(w,g,d,x,z);(w.venues??=[]).push({name:spec?.name||(col===3?'Sunset Stadium':'Central Station'),kind:spec?.kind||(col===3?'stadium':'station'),x:x+280,y:z+240,root:d});return true;}
