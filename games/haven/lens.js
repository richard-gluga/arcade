import * as T from './engine.js';
// Depth-aware photographic lens. Depth is reconstructed in world metres.
export function createLens(renderer, scene, camera) {
  const view = { aperture: 0, focus: 8, exposure: 100, focal: 34 };
  const target = new T.WebGLRenderTarget(1, 1, { samples: 4 });
  let quality = true;
  target.depthTexture = new T.DepthTexture(1, 1);
  const screen = new T.Scene(),
    orth = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = {
    image: { value: target.texture },
    depthMap: { value: target.depthTexture },
    clip: { value: new T.Vector2() },
    px: { value: new T.Vector2() },
    aperture: { value: 0 },
    focus: { value: 0 },
    exposure: { value: 1 },
  };
  const mat = new T.ShaderMaterial({
    uniforms,
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 v;uniform sampler2D image,depthMap;uniform vec2 clip,px;uniform float focus,aperture,exposure;
 float distanceAt(vec2 q){
  float d=texture2D(depthMap,q).r;
  return clip.x*clip.y/(clip.y-d*(clip.y-clip.x));
 }
 void main(){
  float z=distanceAt(v);
  float radius=clamp(abs(z-focus)/max(.01,z)*aperture,0.,14.);
  vec3 color=texture2D(image,v).rgb;
  float sum=1.;
  if(radius>.35)for(int i=0;i<22;i++){
    float t=float(i)+.5;
    vec2 q=v+vec2(cos(t*2.4),sin(t*2.4))*px*radius*sqrt(t/22.);
    float w=smoothstep(-.68,.02,distanceAt(q)-z);
    color+=texture2D(image,q).rgb*w;sum+=w;
  }
  // Sample the local depth horizon in opposite pairs. On a flat surface
  // their slopes cancel. In a corner nearby surfaces occlude the skylight.
  float shadow=0.;
  vec3 bounce=vec3(0.);
  for(int i=0;i<6;i++){
    float a=float(i)*2.4;
    vec2 stepUV=vec2(cos(a),sin(a))*px*clamp(135./z,2.,18.)*(.55+.17*float(i));
    float nearA=z-distanceAt(v+stepUV),nearB=z-distanceAt(v-stepUV);
    float localA=smoothstep(.01,.155,nearA)*(1.-smoothstep(.22,.98,nearA));
    float localB=smoothstep(.01,.155,nearB)*(1.-smoothstep(.22,.98,nearB));
    shadow+=max(localA,localB)*smoothstep(.01,.165,nearA+nearB);
    bounce+=localA*texture2D(image,v+stepUV).rgb+localB*texture2D(image,v-stepUV).rgb;
  }
  gl_FragColor=vec4((color/sum*(1.-shadow*.059)+bounce*.005)*exposure,1.);
  #include <colorspace_fragment>
 }`,
  });
  screen.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat));
  function draw() {
    if (!quality && !view.aperture && view.exposure === 100) return renderer.render(scene, camera);
    const { width: w, height: h } = renderer.domElement;
    target.setSize(w, h);
    uniforms.clip.value.set(camera.near, camera.far);
    uniforms.px.value.set(h / w / 840, 1 / 840);
    uniforms.aperture.value = view.aperture;
    uniforms.focus.value = view.focus;
    uniforms.exposure.value = view.exposure / 100;
    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.render(screen, orth);
  }
  return { view, draw, quality: (v) => (quality = v) };
}

export function weatherFX(ctx, t, weather, walking, windows, inside, sunAt) {
  const { width: w, height: h } = ctx.canvas;
  const { rain, flakes, wind, drift, night, gold, cloud } = weather;
  const dot = (x, y, r, c) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 6.29);
    ctx.fill();
  };
  ctx.save();
  ctx.globalAlpha = 1;
  if (!inside && wind > 0.24 && !flakes) {
    ctx.globalAlpha = Math.min(1, (wind - 0.24) * 3) * 0.79;
    for (let i = 0; i < 32; i++) {
      const f = (i * 0.618) % 1;
      const x = ((i * 0.743 + drift * (0.16 + 0.081 * f)) % 1) * (w + 160) - 85;
      const y = ((i * 0.1744) % 1) * h + 20 * Math.cos(t * 2 + i) + 11 * Math.sin(x / 54 + i);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.cos(t * 2 + i) * 0.93);
      ctx.fillStyle = ['#c3a255', '#9ca443', '#658337', '#bb8144'][i % 4];
      ctx.beginPath();
      ctx.ellipse(0, 0, 3 + 5 * f, 0.8 + 2 * Math.abs(Math.sin(t * 4 + i)), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  if (!inside && (rain > 0.01 || flakes > 0.01)) {
    const snow = flakes > rain;
    ctx.globalAlpha = Math.min(1, (rain + flakes) * 1.24);
    const windSlope = wind * (snow ? 1.5 : 0.57);
    const count = Math.min(1190, Math.ceil((w * 0.62 + 107) * (snow ? flakes * 1.46 : rain)));
    for (let i = 1; i <= count; i++) {
      const k = (i * 0.75487766) % 1;
      const y =
        ((((Math.sin(i * 5.861) * 174.72) % 1) + 1 + t * (snow ? 0.095 : 0.81) * (0.65 + k * 0.6)) % 1) *
          (h + 50) -
        25;
      const x =
        ((((Math.cos(i * 19.5) * 937.4) % 1) + 1 + drift * (snow ? 0.133 : 0.195) * (1 + k * 0.43)) % 1) *
          (w + 50) -
        25;
      if (snow) {
        const u = x + 15 * Math.sin(t * 1.7 + i);
        if (windSlope > 0.55) {
          ctx.strokeStyle = '#f6fbff94';
          ctx.lineWidth = k * 2 + 0.6;
          ctx.beginPath();
          ctx.moveTo(u - 7 * k * windSlope, y - 4 * k);
          ctx.lineTo(u, y);
          ctx.stroke();
        }
        dot(u, y, 0.65 + k * 1.97, '#ffffffdc');
      } else {
        ctx.strokeStyle = '#d8f1ff8f';
        ctx.lineWidth = 0.48 + 0.91 * k;
        const length = 10 + k * 19;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + length * (0.055 + windSlope), y + length);
        ctx.stroke();
      }
    }
  }
  ctx.globalAlpha = 1;
  if (gold > 0.08 || inside) {
    if (sunAt && cloud < 0.4 && night < 0.5) {
      const [x, y] = sunAt;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, h * 0.77);
      gradient.addColorStop(0, '#fff6b8b3');
      gradient.addColorStop(0.26, '#ffe8b438');
      gradient.addColorStop(1, '#ffbf7900');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
    }
    if (inside && night < 0.39 && cloud < 0.45)
      for (const [x, y] of windows) {
        if (!Number.isFinite(x)) continue;
        const g = ctx.createLinearGradient(x, y, x + h * 0.18, y + h * 0.36);
        g.addColorStop(0, '#fff7c02e');
        g.addColorStop(1, '#fff9cd00');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(x - h * 0.04, y);
        ctx.lineTo(x + h * 0.04, y);
        ctx.lineTo(x + h * 0.3, y + h * 0.36);
        ctx.lineTo(x + h * 0.045, y + h * 0.43);
        ctx.fill();
        for (let i = 0; i < 15; i++) {
          const f = (i * 0.523 + t * 0.04) % 1;
          dot(x + h * (f * 0.21 + Math.sin(i + t) * 0.05), y + h * f * 0.36, 0.98, '#ffefbcb5');
        }
      }
  }
  ctx.restore();
}
