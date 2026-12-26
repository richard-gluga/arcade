import * as T from './vendor/three/three.js';

// Hostiles never borrow the round, smiling bee silhouette. Both encounter
// systems use the same narrow waist, swept wings and pointed tail language.
export function makeHostileInsect({orb,line,bake,material},hornet=false){
  const g=new T.Group(),dark=0x493747,copper=hornet?0xce6247:0xe88c52;
  orb(g,dark,0,0,.08,.24,.25,.34);
  orb(g,copper,0,0,-.65,.33,.29,.65);
  for(const [z,r]of [[-.4,.3],[-.73,.32],[-1,.22]]){const band=new T.Mesh(new T.TorusGeometry(r,.065,6,18),material(dark));band.position.z=z;band.scale.y=.86;g.add(band);}
  const sting=new T.Mesh(new T.ConeGeometry(.13,.48,6),material(dark));sting.position.set(0,0,-1.36);sting.rotation.x=-Math.PI/2;g.add(sting);
  orb(g,copper,0,.08,.55,hornet?.38:.31,.28,.3);
  for(const side of [-1,1]){
    orb(g,0xfff0d2,side*.15,.13,.81,.09,.065,.035);
    orb(g,dark,side*.14,.12,.84,.035,.055,.015);
    line(g,[[side*.08,.23,.83],[side*.25,.3,.77]],dark,.04);
    line(g,[[side*.14,.32,.6],[side*.29,.58,.65],[side*.44,.7,.48]],dark,.03);
    for(const z of [-.2,.1,.3])line(g,[[side*.1,-.1,z],[side*.42,-.3,z-.1],[side*.55,-.48,z-.27]],dark,.025);
  }
  const wings=[];
  for(const side of [-1,1]){
    const pivot=new T.Group();pivot.position.set(side*.15,.2,.1);g.add(pivot);
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([0,0,.16,side*.7,.04,.02,side*1.18,.03,-.66,side*.3,0,-.48],3));geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));geo.setIndex([0,1,2,0,2,3]);geo.computeVertexNormals();
    pivot.add(new T.Mesh(geo,material(0xeec5d0,{side:T.DoubleSide,transparent:true,opacity:.83,roughness:.35})));
    line(pivot,[[0,.02,.12],[side*.7,.06,-.04],[side*1.13,.05,-.62]],dark,.018);
    bake(pivot);wings.push(pivot);
  }
  if(hornet){orb(g,dark,0,.28,.16,.3,.1,.35);g.scale.set(1.1,1.08,1.08);}
  bake(g,wings);g.userData.wings=wings;g.userData.eyes=[];g.userData.identity='foe';
  g.traverse(m=>{if(m.isMesh)m.castShadow=false;});return g;
}

const sizes={you:[46,22],friend:[18,18],help:[54,22],foe:[24,24]},materials=new Map();
function heart(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,.8);c.bezierCurveTo(-1.4,-.1,-.8,-1.3,0,-.5);c.bezierCurveTo(.8,-1.3,1.4,-.1,0,.8);c.fill();c.restore();}
function iconMaterial(kind){
  if(materials.has(kind))return materials.get(kind);
  const [w,h]=sizes[kind],canvas=document.createElement('canvas');canvas.width=w*3;canvas.height=h*3;const c=canvas.getContext('2d');c.scale(3,3);
  c.fillStyle=kind==='you'?'#173f54':kind==='foe'?'#a4374a':'#276653';c.strokeStyle=kind==='you'?'#9deaff':'#fff4db';c.lineWidth=1.5;
  c.beginPath();if(kind==='foe'){c.moveTo(w/2,1);c.lineTo(w-1,h/2);c.lineTo(w/2,h-1);c.lineTo(1,h/2);c.closePath();}else c.roundRect(1,1,w-2,h-2,kind==='friend'?8:7);c.fill();c.stroke();
  c.fillStyle='#fff9e8';c.textAlign='center';c.textBaseline='middle';c.font='bold 12px sans-serif';
  if(kind==='friend')heart(c,9,9,5);
  else if(kind==='help'){heart(c,11,11,5);c.font='bold 10px sans-serif';c.fillText('HELP',35,11.5);}
  else {c.font=kind==='foe'?'bold 17px sans-serif':'bold 11px sans-serif';c.fillText(kind==='you'?'YOU':'!',w/2,h/2+.5);}
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  const mat=new T.SpriteMaterial({map,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,fog:false});materials.set(kind,mat);return mat;
}

// Screen-sized symbols remain legible against foliage, night lighting and on
// phones. They are visual only: visibility/hostility still comes from the rules.
export class BeeIdentity {
  constructor(scene,{npcs,friends,hornets,wasps}){
    this.scene=scene;this.up=new T.Vector3();this.projected=new T.Vector3();this.playerScreen=new T.Vector3();
    const mark=(kind,model=null)=>{const sprite=new T.Sprite(iconMaterial(kind));sprite.renderOrder=30;scene.add(sprite);return {kind,model,sprite};};
    this.you=mark('you');this.you.sprite.renderOrder=40;this.entries=[...npcs.map(b=>mark('friend',b)),...friends.map(f=>mark('help',f.bee)),...hornets.map(b=>mark('foe',b)),...wasps.map(w=>mark('foe',w.g))];
    this.ring=new T.Group();for(const [inner,outer,color]of [[.87,1.12,0x173f54],[.91,1.07,0x70d9f4],[1.07,1.12,0xfff9e8]]){const m=new T.Mesh(new T.RingGeometry(inner,outer,48),new T.MeshBasicMaterial({color,transparent:true,opacity:.92,depthTest:false,depthWrite:false,side:T.DoubleSide,toneMapped:false,fog:false}));m.rotation.x=-Math.PI/2;m.renderOrder=4;this.ring.add(m);}scene.add(this.ring);
  }
  render(player,{home,camera,height}){
    camera.updateMatrixWorld();this.up.setFromMatrixColumn(camera.matrixWorld,1);const unit=(camera.top-camera.bottom)/height,width=height*(camera.right-camera.left)/(camera.top-camera.bottom);
    const place=(entry,on)=>{
      const {kind,model,sprite}=entry,[w,h]=sizes[kind];sprite.visible=on;
      if(!on)return;
      sprite.position.copy(model.position);sprite.position.y+=.82*model.scale.y;sprite.position.addScaledVector(this.up,(h/2+5)*unit);
      this.projected.copy(sprite.position).project(camera);
      if(kind==='you')this.playerScreen.copy(this.projected);
      else if(this.you.sprite.visible){
        // Keep YOUR label clear even when a pursuer occupies the same position.
        const dx=(this.projected.x-this.playerScreen.x)*width/2,dy=(this.projected.y-this.playerScreen.y)*height/2,gap=(h+sizes.you[1])/2+5;
        if(Math.abs(dx)<(w+sizes.you[0])/2+5&&Math.abs(dy)<gap){sprite.position.addScaledVector(this.up,(gap-dy)*unit);this.projected.copy(sprite.position).project(camera);}
      }
      sprite.visible=Math.abs(this.projected.x)<1.05&&Math.abs(this.projected.y)<1.05&&Math.abs(this.projected.z)<1;
      entry.bounds={x:(this.projected.x+1)*width/2,y:(1-this.projected.y)*height/2,width:w,height:h};
      sprite.scale.set(w*unit,h*unit,1);
    };
    this.you.model=player;place(this.you,!home);this.entries.forEach(e=>place(e,!home&&e.model.visible));
    this.ring.visible=!home;this.ring.position.copy(player.position);this.ring.position.y-=.55;
    this.snapshot={player:this.you.sprite.visible,playerRing:this.ring.visible,playerLabel:'YOU',friendSymbol:'heart',foeSymbol:'warning-diamond',playerPosition:{x:player.position.x,y:player.position.y,z:player.position.z},playerBounds:this.you.bounds,markers:this.entries.filter(e=>e.sprite.visible).map(e=>({kind:e.kind,x:e.model.position.x,z:e.model.position.z,bounds:e.bounds})),markerCount:this.entries.length+1};
  }
  inspect(){return this.snapshot;}
}
