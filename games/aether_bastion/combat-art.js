import * as THREE from './vendor/three.module.min.js';
import {WeaponEffects} from './combat-effects.js';

// Small construction accents use fixed particle buffers. Weapon silhouettes,
// trails and impact sequences live in WeaponEffects and its two geometry batches.
class ParticleLayer {
  constructor(scene,texture,additive,capacity) {
    this.capacity=capacity;this.particles=[];this.positions=new Float32Array(capacity*3);
    this.colors=new Float32Array(capacity*3);this.sizes=new Float32Array(capacity);this.alphas=new Float32Array(capacity);
    const geometry=new THREE.BufferGeometry();
    for(const[name,array,size]of [['position',this.positions,3],['tint',this.colors,3],['diameter',this.sizes,1],['fade',this.alphas,1]])geometry.setAttribute(name,new THREE.BufferAttribute(array,size).setUsage(THREE.DynamicDrawUsage));
    geometry.setDrawRange(0,0);
    const material=new THREE.ShaderMaterial({
      uniforms:{stamp:{value:texture},pixelsPerUnit:{value:50}},transparent:true,depthWrite:false,blending:additive?THREE.AdditiveBlending:THREE.NormalBlending,
      vertexShader:`attribute vec3 tint; attribute float diameter; attribute float fade; uniform float pixelsPerUnit; varying vec3 color; varying float alpha;
        void main(){color=tint;alpha=fade;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(diameter*pixelsPerUnit,1.,150.);}`,
      fragmentShader:`uniform sampler2D stamp; varying vec3 color; varying float alpha;
        void main(){vec4 tex=texture2D(stamp,gl_PointCoord);gl_FragColor=vec4(color,tex.a*alpha);}`,
    });
    this.points=new THREE.Points(geometry,material);this.points.frustumCulled=false;scene.add(this.points);
  }
  add(p){if(this.particles.length<this.capacity)this.particles.push(p);}
  update(dt,pixelsPerUnit){
    this.points.material.uniforms.pixelsPerUnit.value=pixelsPerUnit;
    const alive=[];
    for(const p of this.particles){
      p.life-=dt;if(p.life<=0)continue;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vy-=p.gravity*dt;
      const i=alive.length,t=1-p.life/p.max;alive.push(p);this.positions.set([p.x,p.y,p.z],i*3);this.colors.set(p.color,i*3);this.sizes[i]=p.size*(1+t*p.grow);this.alphas[i]=p.alpha*Math.min(1,p.life/p.max*2)*(p.smoke?Math.min(1,t*7):1);
    }
    this.particles=alive;this.points.geometry.setDrawRange(0,alive.length);
    for(const attribute of Object.values(this.points.geometry.attributes))attribute.needsUpdate=true;
  }
  clear(){this.particles=[];this.points.geometry.setDrawRange(0,0);}
}

export class CombatArt extends WeaponEffects {
  constructor(view){super(view);this.view=view;this.sparks=new ParticleLayer(view.scene,view.sparkTexture,true,420);this.smoke=new ParticleLayer(view.scene,view.smokeTexture,false,100);this.seed=47;}
  random(){this.seed=this.seed*16807%2147483647;return this.seed/2147483647;}
  particle(layer,point,color,{life=.55,size=.12,speed=1,lift=.8,gravity=1.5,grow=-.6,alpha=.8,smoke=false}={}){
    const angle=this.random()*Math.PI*2,force=speed*(.35+this.random()*.65),rgb=new THREE.Color(color);
    layer.add({x:point.x,y:point.y??.35,z:point.z,vx:Math.cos(angle)*force,vz:Math.sin(angle)*force,vy:lift*(.4+this.random()*.6),life,max:life,size,gravity,grow,alpha,smoke,color:[rgb.r,rgb.g,rgb.b]});
  }
  burst(point,color,count=14,power=1){
    for(let i=0;i<(this.view.reduced?Math.min(3,count):count);i++)this.particle(this.sparks,point,i%4?color:0xfff1c2,{life:.25+this.random()*.55,size:(.05+this.random()*.12)*power,speed:power*(.5+this.random()),lift:power*1.7,gravity:3.1});
  }
  cloud(point,color,count=5,power=1){
    if(this.view.reduced)return;
    for(let i=0;i<count;i++)this.particle(this.smoke,point,color,{life:.5+this.random()*.65,size:.2*power,speed:.5*power,lift:.5,gravity:-.05,grow:3,alpha:.24,smoke:true});
  }
  clear(){this.clearWeapons();this.sparks.clear();this.smoke.clear();}
  update(dt){this.updateWeapons(dt);const v=this.view,scale=v.height*v.gl.getPixelRatio()*v.camera.zoom/(v.camera.top-v.camera.bottom);this.sparks.update(dt,scale);this.smoke.update(dt,scale);}
  get count(){return this.effects.length+this.sparks.particles.length+this.smoke.particles.length;}
}
