import * as THREE from './vendor/three.module.min.js';
import {ATLASES, TOWER_ART, ELITE_ART, ENEMY_ART, SCENERY_ART} from './art-catalog.js';

export class SpriteArt {
  constructor(renderer) {
    this.textures = new Map(); this.sources = {}; this.failures = []; this.hitData = {};
    const loader = new THREE.TextureLoader();
    this.ready = Promise.all(Object.entries(ATLASES).map(([name, spec]) => new Promise(resolve => {
      this.sources[name] = loader.load(spec.url, texture => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
        if (name.startsWith('towers')) {
          const canvas = document.createElement('canvas'); canvas.width = spec.width; canvas.height = spec.height;
          const context = canvas.getContext('2d', {willReadFrequently: true});
          context.drawImage(texture.image, 0, 0); this.hitData[name] = context.getImageData(0, 0, spec.width, spec.height).data;
        }
        // Region textures created before the image arrived share this source.
        for (const [key, region] of this.textures) if (key.startsWith(name + ':')) region.needsUpdate = true;
        resolve(true);
      }, undefined, () => { this.failures.push(name); resolve(false); });
      this.sources[name].colorSpace = THREE.SRGBColorSpace;
    })));
  }
  region(atlas, rect, flip = false) {
    const key = atlas + ':' + rect.join(',') + ':' + flip;
    if (!this.textures.has(key)) {
      const [x, y, w, h] = rect, spec = ATLASES[atlas], texture = this.sources[atlas].clone();
      texture.repeat.set((flip ? -w : w) / spec.width, h / spec.height);
      texture.offset.set((x + (flip ? w : 0)) / spec.width, 1 - (y + h) / spec.height);
      texture.needsUpdate = true; this.textures.set(key, texture);
    }
    return this.textures.get(key);
  }
  sprite(atlas, rect, height, opacity = 1) {
    const material = new THREE.SpriteMaterial({
      map: this.region(atlas, rect), transparent: true, alphaTest: .12,
      depthWrite: true, toneMapped: false, opacity,
    });
    const sprite = new THREE.Sprite(material);
    sprite.center.set(.5, .10);
    sprite.scale.set(height * rect[2] / rect[3], height, 1);
    sprite.userData.baseScale = sprite.scale.clone();
    sprite.userData.region = rect;
    sprite.userData.atlas = atlas;
    return sprite;
  }
  hit(sprite, uv) {
    const data = this.hitData[sprite.userData.atlas];
    if (!data || !uv) return false;
    const [x, y, w, h] = sprite.userData.region, flip = sprite.material.map.repeat.x < 0;
    const px = Math.min(x + w - 1, Math.floor(x + (flip ? 1 - uv.x : uv.x) * w));
    const py = Math.min(y + h - 1, Math.floor(y + (1 - uv.y) * h));
    return data[(py * ATLASES[sprite.userData.atlas].width + px) * 4 + 3] > 90;
  }
  tower(type, level = 1) { return this.sprite(level === 3 ? 'towersElite' : 'towers', (level === 3 ? ELITE_ART : TOWER_ART)[type], (type === 'sentry' || type === 'mortar' ? 1.53 : 1.85) * (1 + (level - 1) * .09)); }
  foundation(type, level = 1) {
    const atlas=level===3?'towersElite':'towers',full=(level===3?ELITE_ART:TOWER_ART)[type];
    const cut=({sentry:.55,ember:.55,frost:.53,mortar:.62,storm:.64,rail:.61,venom:.59,void:.65,flame:.64,relay:.66})[type];
    const start=Math.round(full[3]*cut),fraction=(full[3]-start)/full[3];
    const height=(type==='sentry'||type==='mortar'?1.53:1.85)*(1+(level-1)*.09);
    const sprite=this.sprite(atlas,[full[0],full[1]+start,full[2],full[3]-start],height*fraction);
    sprite.center.y=.10/fraction;sprite.userData.foundationTop=.19+height*(fraction-.10);
    return sprite;
  }
  scenery(type, height) { return this.sprite('scenery', SCENERY_ART[type], height); }
  enemy(type) { return this.sprite('invaders', this.enemyRect(type, 0), ENEMY_ART[type].height); }
  enemyRect(type, frame) { const [top, bottom] = ENEMY_ART[type].row; return [frame * 256, top, 256, bottom - top]; }
  animateEnemy(sprite, enemy, time, reduced, frozen, right = [.80, -.59]) {
    const art = ENEMY_ART[enemy.type], phase = enemy.travel * (enemy.type === 'runner' ? 6 : 4);
    const frame = reduced || frozen ? 0 : Math.floor(phase) % 4;
    // Mirrored animation follows projected route direction; no camera rotation
    // enters deterministic pathing or target selection.
    const flip = Math.sin(enemy.angle) * right[0] + Math.cos(enemy.angle) * right[1] < 0;
    sprite.material.map = this.region('invaders', this.enemyRect(enemy.type, frame), flip);
    const step = reduced || frozen ? 0 : Math.sin(phase * Math.PI / 2);
    const hover = enemy.type === 'wisp' ? .16 + (reduced || frozen ? 0 : Math.sin(time * 3 + enemy.id) * .065) : Math.abs(step) * .025;
    sprite.position.set(enemy.x, .18 + hover, enemy.z);
    sprite.material.rotation = enemy.type === 'runner' && !reduced && !frozen ? step * .035 : 0;
    sprite.scale.set(art.height * 256 / (art.row[1] - art.row[0]), art.height * (1 + step * .018), 1);
    sprite.material.color.setHex(frozen || enemy.slow > 0 ? 0xcceeff : enemy.poison > 0 ? 0xe2ffd4 : enemy.burn > 0 ? 0xffe4d0 : 0xffffff);
    sprite.userData.frame = frame;
  }
}

export function animateSpriteTower(entry, time, dt, reduced) {
  entry.flash = Math.max(0, entry.flash - dt);
  const kick = reduced ? 0 : Math.sin(entry.flash / .22 * Math.PI);
  entry.art.scale.copy(entry.art.userData.baseScale);
  // The foundation stays planted; only the weapon recoils along its own axis.
  entry.art.material.rotation = 0;
  if(entry.recoil)entry.recoil.position.z = reduced ? 0 : -kick * (entry.magic ? .025 : .07);
  entry.art.material.color.setHex(entry.flash > .12 ? 0xfff4dd : 0xffffff);
  entry.glow.material.opacity = .11 + entry.flash * 1.2 + (reduced ? 0 : Math.sin(time * 2 + entry.group.position.x) * .025);
  entry.crown.rotation.z = reduced ? 0 : time * .12;
}
