// Optional biome scenery. Geometry/materials stay in Battlefield's shared caches.
// These decorations never participate in picking, pathing or the save state.
export const frontierStyle={
  coral:{sun:0xc5ffe4,rim:0x55ccf3,paving:[0xccd5c0,0x9ccabf],particle:0x8ff7e7},
  clockwork:{sun:0xffd3a0,rim:0x88b8e2,paving:[0xa99873,0xc3ab79],particle:0xffd497},
  astral:{sun:0xccc9ff,rim:0x72e3fa,paving:[0x9994bd,0xb7b8d4],particle:0xbccaff},
};
export function decorateFrontier(v,id,batch,clear){
  const objects=[];if(!frontierStyle[id])return objects;
  const add=(kind,color,x,y,z,sx,sy,sz,options={})=>v.part(v.terrain,kind,color,x,y,z,sx,sy,sz,options);
  const animated=(mesh,kind,extra={})=>{objects.push({mesh,kind,...extra});return mesh;};
  if(id==='coral'){
    // Nested sea shelves, reef fans and pearl pools leave every build site clear.
    for(let i=0;i<3;i++){
      const sea=add('torus',i%2?0x439cae:0x70cec4,0,-.65-i*.35,0,7.2+i*.35,5.0+i*.28,.09,{transparent:true,opacity:.26,unlit:true,depthWrite:false});sea.rotation.x=Math.PI/2;
      animated(sea,'tide-ring',{base:sea.scale.clone(),phase:i});
    }
    for(const[x,z]of [[-5.2,-3.4],[-2.2,-1.7],[1.6,-.1],[4.7,2.4]])if(clear(x,z,1.05)){
      add('cylinder',0x235969,x,.005,z,.52,.025,.52,{roughness:.25,metalness:.3});
      const ripple=add('torus',0x98eade,x,.045,z,.43,.43,.08,{unlit:true,transparent:true,opacity:.6});ripple.rotation.x=Math.PI/2;animated(ripple,'pearl-ring',{base:ripple.scale.clone(),phase:x});
      add('sphere',0xf2d3e7,x,.15,z,.12,.12,.12,{emissive:0xd97cbb,emissiveIntensity:.5});
    }
    for(const [x,z]of [[-5.7,3.8],[5.8,3.7],[2.4,-3.8]])if(clear(x,z,.9))v.addScenery('coral',x,z,.95);
  }else if(id==='clockwork'){
    // Rotating mechanisms hang below the route; a great clock crowns the skyline.
    for(const[x,z,r,side]of [[-4.8,4.2,1.0,1],[4.9,3.8,.82,-1],[0,4.4,.65,1]]){
      const gear=add('gear',0xc69b59,x,-.55,z,r,r,.6,{metalness:.78,roughness:.34});gear.rotation.x=Math.PI/2;animated(gear,'gear',{side});
      add('cylinder',0x514943,x,-.4,z,.15,.8,.15,{metalness:.8});
    }
    for(let i=0;i<6;i++){batch('box',0xc3a16d,-5+i*2,-.27,4.2,1.5,.14,.16);batch('box',0x766859,-5+i*2,-.27,-4.2,1.5,.14,.16);}
    const aura=v.sprite(v.terrain,0xf5cb82,0,.8,-4.5,1.5);animated(aura,'glow',{phase:0});
  }else{
    // Stars and suspended illustrated obelisks echo the painted astral horizon.
    for(let i=0;i<7;i++){
      const a=i*Math.PI*2/7,x=Math.cos(a)*7.1,z=Math.sin(a)*4.9;
      const star=v.sprite(v.terrain,i%2?0xbab0ff:0x8cdaed,x,-.7-(i%3)*.25,z,.24+(i%2)*.13);
      animated(star,'star-mote',{baseY:star.position.y,phase:i});
    }
    for(const[x,z]of [[-5.7,3.6],[3.5,3.8],[.2,-4.0]])if(clear(x,z,.95))v.addScenery('astral',x,z,.95);
  }
  return objects;
}
export function animateFrontier(objects,world,time,reduced){
  const has=id=>world.active.some(e=>e.id===id),t=reduced?0:time;
  for(const a of objects){const m=a.mesh;
    if(a.kind==='tide-ring'){const s=1+(has('tide')?.025:0)+(reduced?0:Math.sin(t*.55+a.phase)*.009);m.scale.copy(a.base).multiplyScalar(s);}
    if(a.kind==='pearl-ring'){m.scale.copy(a.base).multiplyScalar(1+(has('bloom')?.17:0)+(reduced?0:Math.sin(t*1.5+a.phase)*.06));}
    if(a.kind==='gear')m.rotation.z=t*.16*a.side;
    if(a.kind==='glow')m.material.opacity=(has('alignment')?.25:.09)+(reduced?0:Math.sin(t*.8)*.025);
    if(a.kind==='star-mote'){m.position.y=a.baseY+(reduced?0:Math.sin(t*.55+a.phase)*(has('lowgravity')?.2:.08));m.material.opacity=(has('conjunction')?.8:.45)+(reduced?0:Math.sin(t*1.2+a.phase)*.15);}

  }
}
