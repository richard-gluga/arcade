import {WorldAtmosphere} from './worlds.js';
// Projected light geometry and particles complement the GPU tunnel. These also
// form a complete fallback when WebGL is unavailable.
export class Atmosphere {
  constructor(canvas){
    this.world=new WorldAtmosphere();this.theme='circuit';this.canvas=canvas;this.ctx=canvas.getContext('2d');this.time=0;this.particles=[];this.rings=[];this.pointer={x:0,y:0};this.camera={x:0,y:0};this.resize();
    window.addEventListener('pointermove',event=>{this.pointer.x=(event.clientX/innerWidth-.5)*2;this.pointer.y=(event.clientY/innerHeight-.5)*2;},{passive:true});
    document.documentElement.addEventListener('pointerleave',()=>{this.pointer.x=0;this.pointer.y=0;});
  }
  setTheme(theme){if(this.theme!==theme){this.theme=theme;this.world.reset();this.time=0;this.particles=[];this.rings=[];}this.canvas.dataset.theme=theme;}
  resetEffects(){this.world.reset();this.particles=[];this.rings=[];}
  resize(){
    this.width=innerWidth;this.height=innerHeight;const dpr=Math.min(devicePixelRatio||1,1.5,Math.sqrt(850000/(this.width*this.height)));
    this.canvas.width=Math.round(this.width*dpr);this.canvas.height=Math.round(this.height*dpr);this.ctx.setTransform(dpr,0,0,dpr,0,0);
    this.anchor=document.getElementById('board-frame').getBoundingClientRect();
    this.stars=Array.from({length:this.width<700?120:260},()=>({angle:Math.random()*Math.PI*2,r:2.9+Math.random()*4.8,z:.2+Math.random()*16,size:.5+Math.random()*1.5,hue:Math.random()*100}));
  }
  clear(rows,intensity,hue){
    this.world.clear(rows.length);
    const a=this.anchor,count=Math.round(34+intensity*46);
    for(const row of rows){
      const y=a.top+(row+.5)/20*a.height;this.rings.push({x:a.left+a.width/2,y,age:0,hue,tilt:Math.random()*.4-.2});
      for(let i=0;i<count;i++){
        const side=i%2?1:-1,angle=(Math.random()-.5)*2;
        this.particles.push({x:a.left+(side>0?a.width:0),y:y+(Math.random()-.5)*18,vx:side*Math.cos(angle)*(45+Math.random()*(120+intensity*220)),vy:Math.sin(angle)*(60+intensity*190),age:0,life:1.8+Math.random()*2.5,hue:this.theme==='aurora'?165+Math.random()*65:this.theme==='solar'?15+Math.random()*40:hue+Math.random()*160-35,size:Math.random()*3+.8,angle:Math.random()*Math.PI,spin:(Math.random()-.5)*4,depth:.6+Math.random()*1.2,shard:i%3===0});
      }
    }
    this.particles=this.particles.slice(-550);this.rings=this.rings.slice(-12);
  }
  draw(dt,flow,{enabled,motion,playing,idle,depthAvailable=false}){
    const c=this.ctx,w=this.width,h=this.height,seconds=(playing||idle)&&motion?dt/1000:0;
    this.canvas.hidden=!enabled;
    this.time+=seconds;
    // Clear physical pixels too: fractional DPR rounding can leave a lit edge.
    c.save();c.resetTransform();c.clearRect(0,0,this.canvas.width,this.canvas.height);c.restore();if(!enabled)return;
    const ease=1-Math.exp(-seconds*2);this.camera.x+=(this.pointer.x-this.camera.x)*ease;this.camera.y+=(this.pointer.y-this.camera.y)*ease;
    const e=flow.intensity,p=flow.pulse,hue=(this.theme==='aurora'?205:this.theme==='solar'?32:170)+e*(this.theme==='circuit'?128:40),t=this.time,a=this.anchor,ax=a.left+a.width/2,ay=a.top+a.height*.53;
    const project=(x,y,z)=>{const scale=h*.86/(z+3.6);return{x:ax+(x-this.camera.x*.19)*scale,y:ay+(y-this.camera.y*.14)*scale,scale};};
    const bloom=(x,y,r,color,opacity)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`hsla(${color},95%,57%,${opacity})`);g.addColorStop(.3,`hsla(${color},90%,35%,${opacity*.4})`);g.addColorStop(1,`hsla(${color},90%,15%,0)`);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);};
    c.globalCompositeOperation='screen';
    bloom(ax-a.width*.83+Math.sin(t*.13)*40,ay+h*.05,Math.min(w,h)*.57,hue,.08+e*.14+p*.07);
    bloom(ax+a.width*.82+Math.cos(t*.11)*40,ay-h*.06,Math.min(w,h)*.6,hue+100,.07+e*.15+p*.04);
    if(this.theme!=='circuit')this.world.draw(c,w,h,t,e,depthAvailable,this.camera,this.theme,seconds);
    if(this.theme==='circuit'){
    // Longitudinal ribs move through perspective, making depth visible even
    // on devices using only the 2D fallback.
    if(!depthAvailable){
      for(let band=0;band<19;band++){
        const z=(band*.8-t*(.2+e*.4))%15.2;const depth=z<0?z+15.2:z;
        c.beginPath();for(let step=0;step<=72;step++){const angle=step/72*Math.PI*2,twist=depth*.11+t*.06,r=3.1+Math.sin(angle*6+depth*.6)*(.1+e*.18);const point=project(Math.cos(angle+twist)*r,Math.sin(angle+twist)*r,depth);if(step===0)c.moveTo(point.x,point.y);else c.lineTo(point.x,point.y);}
        c.strokeStyle=`hsla(${hue+depth*12},100%,70%,${(.06+e*.13)*(1-depth/18)})`;c.lineWidth=1;c.stroke();
      }
    }
    // Interlaced rosettes rotate on different 3D axes. Their backs pass behind
    // their fronts, rather than behaving like flat expanding circles.
    for(let layer=0;layer<4;layer++){
      const spin=t*(layer%2?-.032:.041)+layer*.7,tilt=.45+layer*.34+Math.sin(t*.075)*.16;
      const radius=2.8+layer*.48,tiltY=Math.sin(t*.08+layer)*.4;
      for(let sector=0;sector<8;sector++){
        c.beginPath();for(let i=0;i<=12;i++){
          const angle=(sector+i/12)/8*Math.PI*2;
          const r=radius*(1+(.045+e*.1)*Math.sin(angle*6+t*.13+layer));
          let x=Math.cos(angle+spin)*r,y=Math.sin(angle+spin)*r,z=y*Math.sin(tilt);
          y*=Math.cos(tilt);const rx=x*Math.cos(tiltY)+z*Math.sin(tiltY);z=-x*Math.sin(tiltY)+z*Math.cos(tiltY)+5.8+layer*.5;
          const point=project(rx,y,z);if(i===0)c.moveTo(point.x,point.y);else c.lineTo(point.x,point.y);
        }
        c.strokeStyle=`hsla(${hue+sector*35+layer*22},95%,74%,${(.025+e*.14)*(depthAvailable?.7:1)})`;c.lineWidth=1+e*.6;c.stroke();
      }
    }
    for(const star of this.stars){
      star.z-=seconds*(.2+e*.85);if(star.z<.1)star.z+=16;
      const angle=star.angle+t*.017+star.z*.035;
      const x=Math.cos(angle)*star.r,y=Math.sin(angle)*star.r;
      const point=project(x,y,star.z),tail=project(x,y,star.z+.025+e*.075);
      const fade=Math.min(1,star.z*2)*Math.min(1,(16.1-star.z)*.5),size=Math.max(.45,Math.min(3.3,star.size*point.scale*.011));
      c.strokeStyle=`hsla(${hue+star.hue},95%,85%,${fade*(.22+e*.45)})`;c.lineWidth=size;c.beginPath();c.moveTo(tail.x,tail.y);c.lineTo(point.x,point.y);c.stroke();
      if(star.size>1.8&&star.z<5){const g=c.createRadialGradient(point.x,point.y,0,point.x,point.y,size*5);g.addColorStop(0,`hsla(${hue+star.hue},100%,80%,${fade*.18})`);g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(point.x-size*5,point.y-size*5,size*10,size*10);}
    }
    }
    for(const ring of this.rings){
      ring.age+=seconds;const alpha=Math.max(0,1-ring.age/3.1),radius=a.width*.44+ring.age*(105+e*190);
      c.save();c.translate(ring.x,ring.y-ring.age*15);c.rotate(ring.tilt+ring.age*.035);
      for(let fringe=0;fringe<3;fringe++){c.beginPath();c.ellipse(0,0,radius+fringe*5,radius*(.17+ring.age*.017)+fringe*2,0,0,Math.PI*2);c.strokeStyle=`hsla(${ring.hue+fringe*55},100%,77%,${alpha*(fringe===0?.37:.11)})`;c.lineWidth=fringe===0?1+alpha*2:1;c.stroke();}c.restore();
    }
    for(const particle of this.particles){
      particle.age+=seconds;const px=particle.x,py=particle.y;particle.x+=particle.vx*seconds*particle.depth;particle.y+=particle.vy*seconds*particle.depth;particle.vy-=seconds*9;particle.angle+=particle.spin*seconds;
      const alpha=Math.max(0,1-particle.age/particle.life),size=particle.size*(.8+particle.age*.25)*particle.depth;
      if(particle.shard){
        c.save();c.translate(particle.x,particle.y);c.rotate(particle.angle);c.fillStyle=`hsla(${particle.hue},100%,72%,${alpha*.75})`;c.beginPath();c.moveTo(0,-size*2);c.lineTo(size,0);c.lineTo(0,size*2);c.lineTo(-size*.55,0);c.closePath();c.fill();c.fillStyle=`rgba(235,250,255,${alpha*.7})`;c.beginPath();c.moveTo(0,-size*2);c.lineTo(size,0);c.lineTo(0,0);c.closePath();c.fill();c.restore();
      }else{c.strokeStyle=`hsla(${particle.hue},95%,83%,${alpha*.8})`;c.lineWidth=size;c.beginPath();c.moveTo(px,py);c.lineTo(particle.x-particle.vx*.016,particle.y-particle.vy*.016);c.stroke();}
    }
    this.particles=this.particles.filter(p=>p.age<p.life);this.rings=this.rings.filter(r=>r.age<3.1);c.globalCompositeOperation='source-over';
  }
}
