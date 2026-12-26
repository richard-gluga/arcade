import * as THREE from './vendor/three.module.min.js';

// All transient combat ribbons, facets and painted sheets share fixed buffers.
// No projectile creates a mesh, material or texture, even during Overdrive.
export class CombatBatch {
  constructor(scene, texture, additive = false, capacity = 36000) {
    this.capacity = capacity;
    this.count = 0;
    this.dropped = 0;
    this.positions = new Float32Array(capacity * 3);
    this.colors = new Float32Array(capacity * 4);
    this.uvs = new Float32Array(capacity * 2);
    this.painted = new Float32Array(capacity);
    const geometry = new THREE.BufferGeometry();
    for (const [name, array, size] of [['position', this.positions, 3], ['tint', this.colors, 4], ['uv', this.uvs, 2], ['painted', this.painted, 1]]) {
      geometry.setAttribute(name, new THREE.BufferAttribute(array, size).setUsage(THREE.DynamicDrawUsage));
    }
    geometry.setDrawRange(0, 0);
    const material = new THREE.ShaderMaterial({
      uniforms: {atlas: {value: texture}}, transparent: true, depthWrite: false,
      side: THREE.DoubleSide, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      vertexShader: `attribute vec4 tint; attribute float painted;
        varying vec4 color; varying vec2 texUV; varying float usePaint;
        void main(){color=tint; texUV=uv; usePaint=painted;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform sampler2D atlas;
        varying vec4 color; varying vec2 texUV; varying float usePaint;
        void main(){vec4 ink=texture2D(atlas,texUV);
          gl_FragColor=color*mix(vec4(1.),ink,usePaint);
          if(gl_FragColor.a<.003)discard;
          #include <colorspace_fragment>
        }`,
    });
    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = additive ? 7 : 6;
    scene.add(this.mesh);
    this.palette = new Map();
  }
  begin() {this.count = 0; this.dropped = 0;}
  triangle(a, b, c, color, alpha = 1, uv = null) {
    if (this.count + 3 > this.capacity) {this.dropped++; return;}
    if (!this.palette.has(color)) this.palette.set(color, new THREE.Color(color).toArray());
    const rgb = this.palette.get(color);
    for (let i = 0; i < 3; i++) {
      const p = i === 0 ? a : i === 1 ? b : c, n = this.count++, j = n * 3, k = n * 4;
      this.positions[j] = p[0]; this.positions[j + 1] = p[1]; this.positions[j + 2] = p[2];
      this.colors[k] = rgb[0]; this.colors[k + 1] = rgb[1]; this.colors[k + 2] = rgb[2]; this.colors[k + 3] = alpha;
      this.uvs[n * 2] = uv?.[i][0] ?? 0; this.uvs[n * 2 + 1] = uv?.[i][1] ?? 0;
      this.painted[n] = uv ? 1 : 0;
    }
  }
  quad(a, b, c, d, color, alpha = 1, uv = null) {
    this.triangle(a, b, c, color, alpha, uv && [uv[0], uv[1], uv[2]]);
    this.triangle(a, c, d, color, alpha, uv && [uv[0], uv[2], uv[3]]);
  }
  end() {
    this.mesh.geometry.setDrawRange(0, this.count);
    for (const attribute of Object.values(this.mesh.geometry.attributes)) {
      attribute.clearUpdateRanges();
      if (this.count) attribute.addUpdateRange(0, this.count * attribute.itemSize);
      attribute.needsUpdate = true;
    }
  }
  clear() {this.begin(); this.end();}
}
