import * as T from './vendor/three/three.js';
import {LANDMARKS} from './contract.js';

// Each little story has its own recognisable silhouette, shared materials and a
// locally baked mesh. Distant scenes sleep; rules and rewards live in core.js.
export class Landmarks {
  constructor(scene,art){
    const {orb,cylinder,line,bake,material,groundPatch,waterMaterial,waterGeometry}=art;
    this.sites=LANDMARKS.map((p,i)=>{
      const g=new T.Group();g.position.set(p.x,0,p.z);scene.add(g);
      const box=(color,x,y,z,w,h,d)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),material(color));m.position.set(x,y,z);g.add(m);return m;};
      const torus=(color,x,y,z,r,tube,rx=0)=>{const m=new T.Mesh(new T.TorusGeometry(r,tube,8,32),material(color));m.position.set(x,y,z);m.rotation.x=rx;g.add(m);return m;};
      const mushroom=(x,z,size=1)=>{cylinder(g,0xefdfc1,x,.8*size,z,.16*size,.24*size,1.6*size);orb(g,0xc6a9d6,x,1.6*size,z,1.1*size,.5*size,1.1*size);for(let k=0;k<5;k++)orb(g,0xffeedb,x+Math.cos(k*1.25)*size*.5,1.97*size,z+Math.sin(k*1.25)*size*.5,.12*size,.04*size,.12*size);};
      const lantern=(x,z)=>{cylinder(g,0x8c9576,x,1.3,z,.07,.12,2.6);orb(g,0xffd687,x,2.7,z,.35,.5,.35);orb(g,0x8ca980,x,3.17,z,.45,.1,.42);};
      groundPatch(g,0xcbd3ac,0,0,8,7);
      let moving=null;
      switch(p.art){
        case 'teacup':
          orb(g,0xe9dacc,0,.22,-1,3.3,.18,2.8);cylinder(g,0xf2e7d6,0,1.5,-1,2.1,1.6,2.5,32);cylinder(g,0xb77b42,0,2.77,-1,1.8,1.8,.05,32);torus(0xf8efdc,0,2.8,-1,1.98,.13,Math.PI/2);torus(0xf2e7d6,2.05,1.75,-1,1,.24);for(let j=0;j<7;j++)orb(g,0xe2a4ac,Math.sin(j)*1.88,1.6,Math.cos(j)*1.88-1,.19,.22,.15);break;
        case 'windmill':
          cylinder(g,0xd6bea0,0,2.6,-1,1.05,1.65,5.2);orb(g,0xb9937b,0,5.1,-1,1.7,.85,1.65);moving=new T.Group();moving.position.set(0,4.3,.55);g.add(moving);for(let k=0;k<4;k++){const a=k*Math.PI/2;line(moving,[[0,0,0],[Math.cos(a)*3,Math.sin(a)*3,0]],0xa58a66,.08);const blade=orb(moving,[0xe9adbc,0xeacb87,0xa9c5b3,0xbab3d6][k],Math.cos(a)*2,Math.sin(a)*2,.03,1.2,.45,.08);blade.rotation.z=a;}orb(moving,0xffd880,0,0,.15,.3);bake(moving);break;
        case 'boat':{
          const pond=orb(g,0x96ccc7,0,.04,-1,7,.1,4.5);pond.material=waterMaterial();pond.geometry=waterGeometry;const hull=orb(g,0xf8ecd2,0,.7,-1,3.6,.6,1.3);hull.rotation.y=.2;line(g,[[-3,.8,-1],[0,1.8,-1],[3,.8,-1]],0xd3c0a2,.08);cylinder(g,0xb59b74,0,2.7,-1,.06,.09,4.5);const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([0,1,-1,0,4.8,-1,2.7,1.2,-1],3));geo.computeVertexNormals();g.add(new T.Mesh(geo,material(0xf7ddbc,{side:T.DoubleSide})));break;}
        case 'shell':
          for(let k=0;k<40;k++){const a=k*.33,r=2.4-k*.055;orb(g,k%3?0xf1c1b3:0xf8d9c1,Math.cos(a)*r,1.6+Math.sin(a)*r,-1,k<12?.42:.29,.37,.65);}orb(g,0xd8a0a0,1,.5,0,.9,.4,.6);break;
        case 'picnic':
          for(let x=-3;x<=3;x++)for(let z=-2;z<=2;z++)box((x+z)%2?0xe6a2a0:0xffe5c9,x,.12,z-1,1,.08,1);cylinder(g,0xc18b55,-1,1,-1,1.2,1.1,1.7);torus(0xc69c6a,-1,2,-1,1,.13);orb(g,0xe78b81,1.8,.8,-1,1,.8,1);orb(g,0x84a77c,1.8,1.6,-1,.7,.12,.6);break;
        case 'kite':{
          cylinder(g,0x9b9171,-1,3,-2,.13,.2,6);const shape=new T.Shape();shape.moveTo(0,1.8);shape.lineTo(1.3,0);shape.lineTo(0,-2);shape.lineTo(-1.3,0);shape.closePath();const kite=new T.Mesh(new T.ShapeGeometry(shape),material(0xf2be8d,{side:T.DoubleSide}));kite.position.set(0,4.2,-1);g.add(kite);line(g,[[0,6,-.9],[0,2.2,-.9],[.6,1.5,-.8],[-.5,.5,0]],0xb6a17f,.035);line(g,[[-1.3,4.2,-.9],[1.3,4.2,-.9]],0xb6a17f,.035);for(let j=0;j<4;j++)orb(g,[0xe79ea6,0x9ccab5,0xb1b2dc,0xeace8b][j],Math.sin(j)*.5,.8+j*.4,-.5,.35,.09,.15);break;}
        case 'snail':
          orb(g,0xc1c79d,0,.55,0,2.4,.48,.85);orb(g,0xb6c3a0,1.8,1.2,0,.7,1,.65);orb(g,0xc2a2bc,-.7,1.8,-.2,1.7,1.6,1.2);for(let k=0;k<33;k++){const a=k*.4,r=1.2-k*.03;orb(g,0xe5c8d3,-.7+Math.cos(a)*r,1.8+Math.sin(a)*r,1.01,.1,.1,.06);}for(const x of [1.5,2.1]){line(g,[[x,1.7,.2],[x+.1,2.7,.2]],0xb6c3a0,.08);orb(g,0x506552,x+.1,2.7,.22,.09);}box(0x9fb9ad,-3,1.2,0,1.3,1.3,1);box(0xf7e4ba,-3,1.3,.55,.7,.25,.06);break;
        case 'log':{
          const log=cylinder(g,0xa28362,0,1.1,-1,1.5,1.7,7,20);log.rotation.z=Math.PI/2;for(const x of [-3.55,3.55]){const end=orb(g,0x664e3c,x,1.1,-1,.06,1.22,1.22);end.castShadow=false;torus(0xc5a67b,x,1.1,-1,1.3,.2).rotation.y=Math.PI/2;}mushroom(-2,1,.6);mushroom(1,-3,.8);break;}
        case 'watering_can':
          cylinder(g,0x93bdb2,0,1.6,-1,2,1.8,3,24);torus(0xc0d8b6,0,3.16,-1,1.8,.15,Math.PI/2);torus(0x83afa4,-2.1,2,-1,1.4,.2);line(g,[[1.4,.8,-1],[3,1.7,-1],[4.5,3.2,-1]],0x93bdb2,.35);orb(g,0xb5cdb5,4.5,3.2,-1,.8,.25,.65);break;
        case 'arch':
          for(const x of [-2.3,2.3])for(let j=0;j<4;j++)box(j%2?0xa9b9af:0xbec9b7,x,.55+j*1.1,-1,1.1,1.05,1.2);for(let k=0;k<13;k++){const a=k/12*Math.PI;orb(g,0xc0cdb9,Math.cos(a)*2.3,4+Math.sin(a)*2,-1,.58,.62,.65);if(k%2===0)orb(g,0x86aa8e,Math.cos(a)*2.3,4.3+Math.sin(a)*2,-.35,.5,.14,.4);}break;
        case 'seed':
          line(g,[[0,0,-1],[-.6,3,-1],[0,6,-1]],0x849d71,.13);orb(g,0xd2bb8e,0,6,-1,.45);for(let j=0;j<34;j++){const a=j*2.399,y=1-j/17,rad=Math.sqrt(1-y*y),x=Math.cos(a)*rad*2.4,z=Math.sin(a)*rad*2.4;line(g,[[0,6,-1],[x,6+y*2.4,z-1]],0xeae6c8,.02);orb(g,0xf9f2db,x,6+y*2.4,z-1,.32,.13,.32);}break;
        case 'observatory':
          cylinder(g,0xc7a781,0,1.6,-1,2,1.7,3.2,24);orb(g,0x9c907b,0,3.3,-1,2.4,.9,2.4);line(g,[[0,3.8,-1],[.3,4.5,-1]],0x8c826b,.12);for(const x of [-2.7,2.7])cylinder(g,0x9c8c73,x,.7,1,.1,.14,1.4);line(g,[[-2.7,1.1,1],[0,1.5,1],[2.7,1.1,1]],0xd3b88a,.04);box(0xe8dec1,0,1.1,1.6,2.5,.1,1.2);for(let j=0;j<5;j++)orb(g,0xb49c72,Math.sin(j*3)*.8,1.17,1.6+Math.cos(j)*.35,.07,.02,.07);break;
        case 'glasshouse':
          for(const z of [-4,3]){for(const x of [-4,4])line(g,[[x,0,z],[x,5,z],[0,7,z]],0x8caa98,.15);line(g,[[-4,5,z],[4,5,z]],0x8caa98,.12);}
          for(const x of [-4,0,4])line(g,[[x,x===0?7:5,-4],[x,x===0?7:5,3]],0x8caa98,.12);
          for(let j=0;j<5;j++){cylinder(g,0xc1a38a,-3+j*1.5,.6,-2,.55,.4,1.2);line(g,[[-3+j*1.5,1,-2],[-3+j*1.5,3,-2]],0x7b9b76,.08);orb(g,0xa9c397,-3+j*1.5,2.5,-2,1,.18,.6);}break;
        case 'spool':
          cylinder(g,0xd4b38c,0,1.8,-1,1.6,1.6,3.5);for(const y of [.2,3.6])cylinder(g,0xc7a078,0,y,-1,2.2,2.2,.3);for(let k=0;k<11;k++)torus(0xc79ab7,0,.45+k*.27,-1,1.68,.12,Math.PI/2);line(g,[[1.7,.3,-1],[3,.25,0],[2,.25,2],[0,.25,2]],0xc79ab7,.1);break;
        case 'bottle':
          cylinder(g,0x83b9a6,0,1.8,-1,1.7,1.6,3.4);orb(g,0x83b9a6,0,3.5,-1,1.7,.7,1.6);cylinder(g,0x9bc8af,0,4.2,-1,.65,.7,1.2);cylinder(g,0xd8b783,0,4.85,-1,.58,.58,.35);box(0xf3dfb2,0,2,.64,1.8,1.6,.08);for(let j=0;j<4;j++)box(0xac8b65,0,1.55+j*.27,.7,1.1,.04,.03);break;
        case 'bridge':{
          const pool=orb(g,0x85c1bc,0,.04,-1,6,.1,4);pool.material=waterMaterial();pool.geometry=waterGeometry;
          for(let j=0;j<6;j++){const x=-4+j*1.6,z=Math.sin(j)*.6-1;cylinder(g,[0xdca5bb,0xa9c8b6,0xe8cf95][j%3],x,.3,z,.95,.95,.35);for(const dx of [-.2,.2])for(const dz of [-.2,.2])orb(g,0x7f8d7d,x+dx,.49,z+dz,.09,.025,.09);}break;}
        case 'boot':
          orb(g,0xa3bca0,0,.8,0,1.6,.9,2.8);cylinder(g,0x8fab94,0,2.2,-1,1.55,1.4,3.3);torus(0xc5d1a6,0,3.9,-1,1.55,.14,Math.PI/2);cylinder(g,0x556d52,0,3.88,-1,1.4,1.4,.04);for(let j=0;j<5;j++){line(g,[[0,3.9,-1],[Math.sin(j)*1.5,4.8,Math.cos(j)-1]],0x6f956c,.07);orb(g,0xe6a5ad,Math.sin(j)*1.5,4.8,Math.cos(j)-1,.35,.4,.35);}break;
        case 'fossil':
          orb(g,0xbfc7b6,0,.7,-1,3.5,.9,2.8);for(let j=0;j<45;j++){const a=j*.35,r=2.5-j*.048;orb(g,0x8a9f94,Math.cos(a)*r,1.55,-1+Math.sin(a)*r,.13,.06,.13);}for(let j=0;j<7;j++)orb(g,0xd8d3bc,Math.cos(j)*4,.2,Math.sin(j)*3,.6,.25,.5);break;
        case 'chimes':
          for(const x of [-3,3])line(g,[[x,0,-1],[x,5,-1],[0,5.6,-1]],0x9e987a,.18);
          for(let j=0;j<7;j++){const x=-2.2+j*.73;line(g,[[x,5.4,-1],[x,3.6+Math.sin(j),-1]],0xc5c9a1,.025);cylinder(g,[0xe8caa2,0xb2c8b8,0xd3b7cf][j%3],x,3+Math.sin(j),-1,.18,.27,1.4);}break;
        case 'bell':
          for(const x of [-2.6,2.6])cylinder(g,0x929b7d,x,2.5,-1,.18,.25,5);line(g,[[-2.6,5,-1],[2.6,5,-1]],0x929b7d,.2);line(g,[[0,5,-1],[0,4,-1]],0x8f876e,.08);cylinder(g,0xe1b867,0,3,-1,.8,1.7,2.3,24);torus(0xf5d98c,0,1.85,-1,1.7,.15,Math.PI/2);orb(g,0xa48058,0,1.7,-1,.3);box(0xe4c38b,0,.45,1,2,.7,1.2);lantern(-4,1);lantern(4,1);break;
        case 'camp':
          for(const x of [-1.6,1.6])cylinder(g,0xa2946f,x,1.3,-1,.1,.16,2.6);const roof=orb(g,0x7eaa8c,0,2.8,-1,3,.17,2);roof.rotation.z=.15;box(0xd7be91,0,.4,-1,3.4,.35,2);orb(g,0xe6c5ac,0,.7,-1,1.2,.18,.65);lantern(-3,1);lantern(3,1);mushroom(3,-3,.55);break;
      }
      const canvas=document.createElement('canvas');canvas.width=512;canvas.height=100;const ctx=canvas.getContext('2d');ctx.fillStyle='#fbefd3';ctx.fillRect(0,0,512,100);ctx.textAlign='center';ctx.fillStyle='#6b6654';ctx.font='28px Georgia';ctx.fillText(p.name,256,43);ctx.font='18px sans-serif';ctx.fillText(p.kind==='camp'?'HEARTS & WINGS · REST STOP':'A LITTLE STORY TO DISCOVER',256,77);
      const sign=new T.Mesh(new T.BoxGeometry(4,.8,.12),new T.MeshStandardMaterial({map:new T.CanvasTexture(canvas)}));sign.position.set(0,1.1,4.5);g.add(sign);cylinder(g,0xad9875,0,.45,4.5,.07,.09,.9);
      const ring=new T.Mesh(new T.RingGeometry(3.4,3.49,48),new T.MeshBasicMaterial({color:0xffdf98,side:T.DoubleSide,transparent:true,opacity:.75,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.2;g.add(ring);
      let friend=null;if(p.kind==='rescue'){friend=new T.Group();friend.position.set(1,1.3,1.8);g.add(friend);orb(friend,0xffd46f,0,0,0,.38,.3,.5);orb(friend,0x796451,0,0,-.1,.39,.31,.1);for(const x of [-.3,.3])orb(friend,0xf1ffff,x,.25,0,.35,.04,.18);for(const x of [-.1,.1])orb(friend,0x574a3d,x,.06,.45,.04);bake(friend);}
      bake(g,[ring,...moving?[moving]:[],...friend?[friend]:[]]);return {g,ring,moving,friend};
    });
  }
  render(s,{home,look,reducedMotion}){this.sites.forEach((site,i)=>{site.g.visible=Math.hypot(look.x-LANDMARKS[i].x,look.z-LANDMARKS[i].z)<62;const visited=s.world.visited.includes(i);site.ring.visible=!home&&(!visited||s.world.landmark===i);if(site.friend)site.friend.visible=!visited;if(site.moving&&!reducedMotion)site.moving.rotation.z=s.world.elapsed*.35;});}
}
