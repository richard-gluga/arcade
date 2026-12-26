/* A living harbor, rendered beneath combat in both Canvas and WebGL.
   Everything follows simulation time: pause and bullet time affect the whole world. */
(() => {
  'use strict';
  const TAU=Math.PI*2,wrap=(n,m)=>(n%m+m)%m;
  const smooth=(a,b,x)=>{const p=Math.max(0,Math.min(1,(x-a)/(b-a)));return p*p*(3-2*p);};
  const texture=(w,h,paint)=>{const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'));return c;};
  class StrikeEnvironment {
    static textures(){return{
      seaRipple:texture(128,48,c=>{
        c.lineCap='round';
        for(let j=0;j<5;j++){c.strokeStyle=`rgba(210,255,247,${.65-j*.1})`;c.lineWidth=j?1:2;c.beginPath();for(let x=4;x<124;x+=3){const y=7+j*7+Math.sin(x*.095+j)*2;const edge=Math.sin(x/128*Math.PI);if(edge>.2)c.lineTo(x,y);}c.stroke();}
      }),
      seaWake:texture(96,192,c=>{
        const fade=c.createLinearGradient(0,0,0,192);fade.addColorStop(0,'#eafffccc');fade.addColorStop(.4,'#adede960');fade.addColorStop(1,'#adede900');c.strokeStyle=fade;
        for(let side of [-1,1])for(let j=0;j<3;j++){c.lineWidth=2+j;c.beginPath();c.moveTo(48+side*5,0);c.quadraticCurveTo(48+side*(14+j*3),90,48+side*(35+j*4),188);c.stroke();}
        c.fillStyle=fade;c.beginPath();c.moveTo(44,0);c.lineTo(34,180);c.lineTo(62,180);c.lineTo(52,0);c.fill();
      }),
      harborBoat:texture(64,128,c=>{
        c.fillStyle='#071a22';c.beginPath();c.moveTo(32,3);c.lineTo(52,27);c.lineTo(52,117);c.quadraticCurveTo(32,127,12,117);c.lineTo(12,27);c.closePath();c.fill();
        const hull=c.createLinearGradient(12,0,52,0);hull.addColorStop(0,'#638a91');hull.addColorStop(.35,'#d0e4df');hull.addColorStop(1,'#405b67');c.fillStyle=hull;c.beginPath();c.moveTo(32,8);c.lineTo(47,29);c.lineTo(47,114);c.lineTo(17,114);c.lineTo(17,29);c.closePath();c.fill();
        c.fillStyle='#233b47';c.fillRect(20,37,24,23);c.fillStyle='#79bac4';c.fillRect(22,39,20,6);c.fillStyle='#b18b61';c.fillRect(21,66,10,18);c.fillStyle='#527d8c';c.fillRect(33,66,10,18);c.fillStyle='#56716f';c.fillRect(21,88,22,17);c.fillStyle='#e9e4c1';c.fillRect(30,23,4,9);c.fillStyle='#4fab94';c.fillRect(15,47,3,5);c.fillStyle='#b28578';c.fillRect(46,47,3,5);
      }),
      harborCar:texture(24,48,c=>{
        c.fillStyle='#09202d';c.fillRect(3,4,18,40);c.fillStyle='#8eabb1';c.fillRect(5,5,14,36);c.fillStyle='#233d50';c.fillRect(6,13,12,9);c.fillRect(6,30,12,6);c.fillStyle='#fcf0c9';c.fillRect(5,5,4,4);c.fillRect(15,5,4,4);c.fillStyle='#ac736c';c.fillRect(5,39,4,3);c.fillRect(15,39,4,3);
      }),
      roofRotor:texture(96,96,c=>{
        c.translate(48,48);for(let i=0;i<4;i++){c.rotate(Math.PI/2);const g=c.createLinearGradient(0,0,0,38);g.addColorStop(0,'#b2ced4');g.addColorStop(1,'#577b8770');c.fillStyle=g;c.beginPath();c.moveTo(-4,4);c.lineTo(-13,32);c.quadraticCurveTo(0,45,10,34);c.lineTo(5,4);c.fill();}c.fillStyle='#d2e6e4';c.beginPath();c.arc(0,0,5,0,TAU);c.fill();
      }),
      harborBeam:texture(128,256,c=>{
        for(let y=0;y<256;y++){const width=(1-y/256)*126+2,a=Math.pow(y/256,.7)*.65,g=c.createLinearGradient(64-width/2,0,64+width/2,0);g.addColorStop(0,'#ddffff00');g.addColorStop(.25,`rgba(221,255,255,${a*.45})`);g.addColorStop(.5,`rgba(221,255,255,${a})`);g.addColorStop(.75,`rgba(221,255,255,${a*.45})`);g.addColorStop(1,'#ddffff00');c.fillStyle=g;c.fillRect(64-width/2,y,width,1);}
      })};}
    constructor(terrain){
      this.enabled=true;
      const pixels=terrain.getContext('2d',{willReadFrequently:true}).getImageData(0,0,600,900).data;
      const water=(x,y)=>{const p=(Math.floor(y)*600+Math.floor(x))*4;return pixels[p+1]>pixels[p]*1.38&&pixels[p+2]>pixels[p]*1.2&&pixels[p]<65;};
      this.ripples=[];this.shores=[];
      for(let y=26;y<890;y+=39)for(let x=115;x<500;x+=49){const px=x+Math.sin(y*3+x)*12,py=y+Math.cos(x)*9;if([[-22,0],[22,0],[0,-8],[0,8]].every(([dx,dy])=>water(px+dx,py+dy)))this.ripples.push({x:px,y:py,phase:x*.2+y*.3,width:32+(x+y)%31});}
      for(let y=20;y<890;y+=35)for(const side of [-1,1]){let x=300;while(x>60&&x<550&&water(x,y))x+=side*3;if(Math.abs(x-300)>45)this.shores.push({x:x-side*9,y,phase:y*.08,side});}
      this.roads=[[92,2,92,102],[75,165,75,232],[49,398,49,522],[79,649,79,766],[523,2,523,85],[552,338,552,429],[560,548,560,659],[0,143,175,143],[0,380,140,380],[0,644,107,644],[420,382,597,382],[451,871,598,871]];
      this.rotors=[[69,293,43],[555,145,50],[31,582,46],[104,571,25],[507,614,30],[573,29,24],[35,881,26]];
      this.stacks=[[548,252],[168,486],[163,754],[551,738]];
      this.neon=[[58,42],[93,75],[38,265],[74,340],[23,447],[41,653],[81,775],[574,48],[489,134],[555,332],[574,539],[555,681],[566,837]];
      this.lamps=[[199,76,1],[396,199,-1],[145,400,1],[445,425,-1],[189,776,1],[408,615,-1]];
      this.phase={industrial:0,storm:0,time:0};
    }
    drawGround(r,g,parallax){
      const b=r.backend,t=r.reduced?0:g.time,industrial=smooth(30,45,g.time),storm=smooth(76,91,g.time);
      this.phase={industrial,storm,time:t};
      const scroll=g.scroll%1800;
      // Finish the terrain pass first: lights and steam can cross a repeated tile seam.
      for(let tile=-2;tile<2;tile++){const top=scroll+tile*900;if(top> -930&&top<910)r.sprite('terrain',300+parallax,top+450,630,902,0,'#dcecf2',1,1,Math.abs(tile)%2===1);}
      if(!this.enabled)return;
      for(let tile=-2;tile<2;tile++){
        const top=scroll+tile*900;if(top<=-930||top>=910)continue;
        const flip=Math.abs(tile)%2===1;
        const point=(x,y)=>({x:300+parallax+(x-300)*1.05,y:top-1+(flip?900-y:y)*902/900});
        // The water mask is sampled once from the artwork, keeping reflections off roads and roofs.
        b.blend(true);
        const stride=r.quality<.8?3:2;
        for(let i=0;i<this.ripples.length;i+=stride){const a=this.ripples[i],p=point(a.x+Math.sin(t*.3+a.phase)*3,a.y+Math.sin(t*.5+a.phase)*2);if(p.y< -30||p.y>910)continue;
          const wave=.5+.5*Math.sin(t*1.35+a.phase);r.sprite('seaRipple',p.x,p.y,a.width+wave*9,9+wave*4,-.12,'#8dd7d6',(.1+wave*.19)*(1-storm*.35));}
        for(const a of this.shores){const p=point(a.x,a.y);if(p.y< -40||p.y>920)continue;const wave=.5+.5*Math.sin(t*1.6+a.phase);r.sprite('seaRipple',p.x+a.side*wave*3,p.y,28,7,Math.PI/2,'#a8e8de',.12+wave*.18);}
        b.blend(false);
        // Small vehicles follow the actual road segments in the terrain, below flight altitude.
        for(let i=0;i<this.roads.length;i++){
          const road=this.roads[i],dx=road[2]-road[0],dy=road[3]-road[1],length=Math.hypot(dx,dy);
          for(let lane=0;lane<2;lane++){const direction=lane?1:-1,u=wrap(i*.237+lane*.43+t*direction*13/length,1),fade=Math.min(1,u*15,(1-u)*15);
            const p=point(road[0]+dx*u+(dy?lane*4-2:0),road[1]+dy*u+(dx?lane*4-2:0));if(p.y< -15||p.y>895)continue;
            const angle=Math.atan2(dy*(flip?-1:1)*direction,dx*direction)+Math.PI/2;
            r.sprite('harborCar',p.x,p.y,4.5,9,angle,'#ffffff',fade*.85);
          }
        }
        for(const [x,y,size] of this.rotors){const p=point(x,y);if(p.y< -size||p.y>880+size)continue;r.sprite('roofRotor',p.x,p.y,size,size,t*.7+x,'#a8c5d1',.57);}
        for(let i=0;i<this.stacks.length;i++){
          const [x,y]=this.stacks[i],p=point(x,y);if(p.y< -70||p.y>1020)continue;
          for(let j=0;j<4;j++){const age=wrap(t*.22+j*.25+i*.19,1),size=17+age*43;r.sprite('smoke',p.x+age*42,p.y-age*49,size,size*.8,age*.4+i,'#9dbbc4',Math.sin(age*Math.PI)*(.18+industrial*.12));}
        }
        b.blend(true);
        for(let i=0;i<this.lamps.length;i++){
          const [x,y,side]=this.lamps[i],p=point(x,y);if(p.y< -250||p.y>1130)continue;
          const angle=side*Math.PI/2+Math.sin(t*.38+i*2.1)*.55,len=170+industrial*55;
          r.sprite('harborBeam',p.x+Math.sin(angle)*len*.5,p.y-Math.cos(angle)*len*.5,68,len,angle,'#9ce8e2',.19+industrial*.13);
          r.sprite('glow',p.x,p.y,22,22,0,'#a1ebe6',.32);
          for(let j=0;j<4;j++){const q=point(x-side*(8+j*6),y),pulse=.4+.6*Math.pow(.5+.5*Math.sin(t*2.2-i-j*.8),3);r.sprite('white',q.x,q.y,2,3,0,'#a0e9e5',pulse*.7);}
        }
        for(let i=0;i<this.neon.length;i++){const [x,y]=this.neon[i],p=point(x,y);if(p.y< -20||p.y>900)continue;const pulse=.65+.35*Math.sin(t*1.2+i*3),color=i%2?'#ca8fcc':'#7bcfd8';r.sprite('glow',p.x,p.y,42,15,0,color,pulse*(.22+industrial*.22));r.sprite('white',p.x,p.y,9,1.5,0,color,pulse*.6);}
        b.blend(false);
      }
      if(!this.enabled)return;
      // Working vessels have soft V-shaped wakes; their scale distinguishes them from aircraft.
      for(let i=0;i<3;i++){
        const direction=i%2?1:-1,y=wrap(210+i*437+g.scroll+t*direction*19,1350)-220,x=270+i*29+Math.sin(t*.17+i*2)*9;
        const angle=direction===1?Math.PI:0,size=i===1?33:25;
        r.sprite('harborBoat',x+3,y+4,size*.52,size,angle,'#07252e',.5);
        b.blend(true);r.sprite('seaWake',x,y-direction*39,29+Math.sin(t*2+i)*2,95,angle,'#9de4df',.46);
        for(let j=0;j<3;j++){const age=wrap(t*.45+j/3,1);r.sprite('seaRipple',x,y-direction*(9+age*82),8+age*20,3,0,'#b7e8df',(1-age)*.17);}
        b.blend(false);r.sprite('harborBoat',x,y,size*.52,size,angle,'#d5eeed',.94);
      }
      // Brief, soft reflections tie explosions in the air to the water underneath.
      b.blend(true);
      for(const f of (g.fx||[]).slice(0,12))if(f.kind==='explosion'&&f.age>=0&&f.x>220&&f.x<390){const fade=Math.max(0,1-f.age/f.duration);r.sprite('glow',f.x+8,f.y+35,f.size*1.4,f.size*.5,0,'#f6bb79',fade*.28);}
      b.blend(false);
      // Sector transitions change lighting continuously, rather than replacing the scenery abruptly.
      r.sprite('white',300,440,600,880,0,'#182641',storm*.18);
      b.blend(true);
      r.sprite('glow',120+Math.sin(t*.12)*70,250,620,850,-.3,'#72d4ce',.08*(1-storm));
      r.sprite('glow',535,400,330,1050,0,'#bd8acc',industrial*.16);
      r.sprite('glow',30,610,340,1000,0,'#f4ba73',industrial*(1-storm)*.12);
      // Distant sheet lightning stays dim and on the horizon; never a full-screen flash.
      if(storm>.01&&!r.reduced){const pulse=Math.pow(Math.max(0,Math.sin(t*.47)),24);r.sprite('glow',80,50,760,520,0,'#adbfeb',pulse*storm*.17);}
      b.blend(false);
      for(let i=0;i<4;i++){const y=wrap(i*299+g.scroll*.7+t*12,1330)-180,x=i%2?625:-30;r.sprite('cloud',x+parallax*3+23,y+25,360,240,i*.8,'#031b2b',.16+storm*.07);}
      if(storm>.01&&!r.reduced){for(let i=0;i<(r.quality<.8?20:36);i++){const y=wrap(i*107+t*390,1050)-85,x=wrap(i*139-t*38,700)-50;r.line(x,y,x-4,y+19,1,'#b8d2e4',storm*.13);}}
    }
    drawAtmosphere(r,g,parallax){
      if(!this.enabled)return;const t=r.reduced?0:g.time,{storm}=this.phase;
      for(let i=0;i<4;i++){
        const y=wrap(i*319+g.scroll*.6+t*24,1400)-230,x=i%2?620:-20;
        r.sprite('cloud',x+parallax*5+Math.sin(t*.09+i)*18,y,340+storm*60,220+storm*35,i*.8,'#bfdbe1',.22+storm*.12);
      }
    }
  }
  globalThis.StrikeEnvironment=StrikeEnvironment;
})();
