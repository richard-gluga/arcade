import { T } from './geometry.js';

// Static geometry is lit together so trees, masonry and ground share shadows.
// The cached depth is restored before drawing moving parts and troops.
export function backdrop(renderer, scene, camera) {
  const size = new T.Vector2(),
    view = new T.Matrix4(),
    projection = new T.Matrix4();
  const target = new T.WebGLRenderTarget(1, 1, {
    depthTexture: new T.DepthTexture(1, 1),
    minFilter: T.LinearFilter,
    magFilter: T.LinearFilter,
  });
  target.texture.colorSpace = T.SRGBColorSpace;
  const shaded = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const screen = new T.PlaneGeometry(2, 2);
  const vertexShader = 'varying vec2 coords; void main(){coords=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const depth = { value: target.depthTexture };
  const finish = new T.Scene();
  const grade = new T.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      image: { value: target.texture },
      depth,
      clip: { value: new T.Vector2(camera.near, camera.far) },
      pixel: { value: new T.Vector2() },
      focal: { value: 1 },
      mist: { value: new T.Vector2() },
    },
    vertexShader,
    fragmentShader: `
    varying vec2 coords;
    uniform sampler2D image, depth;
    uniform vec2 clip, pixel, mist;
    uniform float focal;
    float eyeDepth(vec2 uv) {
      float z = texture2D(depth,uv).x;
      return clip.x*clip.y / (clip.y-z*(clip.y-clip.x));
    }
    // Compare opposite slopes. They cancel on a flat or tilted plane.
    // Reject large jumps to avoid a dark halo behind the skyline.
    float slope(vec2 offset, float eye, float span) {
      float dz=eye-eyeDepth(coords+offset);
      return dz*inversesqrt(span*span+dz*dz)*(1.-smoothstep(.12,.64,abs(dz)));
    }
    float crease(vec2 axis, float eye, float span) {
      vec2 uv=axis*pixel*max(1.3,span*focal/eye);
      float bend=slope(uv,eye,span)+slope(-uv,eye,span);
      return clamp(bend-.065,0.,1.);
    }
    void main(){
      float eye=eyeDepth(coords);
      vec3 color=texture2D(image,coords).rgb;
      float ao=crease(vec2(1,0),eye,.045)+crease(vec2(0,1),eye,.045)
        +crease(vec2(.707,.707),eye,.135)+crease(vec2(-.707,.707),eye,.135);
      ao*=1.-smoothstep(mist.x,mist.y,eye);
      color*=1.-vec3(.142,.136,.117)*ao;
      // Subpixel coverage for high-contrast oblique edges on the cached layer.
      vec2 h=pixel*.63;
      vec3 nw=texture2D(image,coords-h).rgb;
      vec3 se=texture2D(image,coords+h).rgb;
      vec3 ne=texture2D(image,coords+vec2(h.x,-h.y)).rgb;
      vec3 sw=texture2D(image,coords+vec2(-h.x,h.y)).rgb;
      vec3 diag=mix(nw+se,ne+sw,smoothstep(-.18,.18,length(nw-se)-length(ne-sw)))*.5;
      float edge=max(length(nw-se),length(ne-sw));
      color=mix(color,diag,.31*smoothstep(.045,.31,edge));
      color*=vec3(1.04,1.015,1.);
      color*=1.-.21*dot(coords-.5,coords-.5);
      // Store display-ready color. Subsequent frames only copy color and depth.
      gl_FragColor=sRGBTransferOETF(vec4(color,1.));
    }`,
  });
  const pass = new T.Mesh(screen, grade);
  pass.frustumCulled = false;
  finish.add(pass);
  const quad = new T.Mesh(
    screen,
    new T.ShaderMaterial({
      depthFunc: T.AlwaysDepth,
      uniforms: { image: { value: shaded.texture }, depth },
      vertexShader,
      fragmentShader: `uniform sampler2D image,depth;
      void main(){
        ivec2 p=ivec2(gl_FragCoord.xy);
        gl_FragColor=texelFetch(image,p,0);
        gl_FragDepth=texelFetch(depth,p,0).x;
      }`,
    }),
  );
  quad.frustumCulled = false;
  quad.renderOrder = -999;
  scene.add(quad);
  scene.traverse((o) => {
    if (o.isLight) o.layers.enable(1);
  });
  let dirty = true,
    lastWeather = '';
  function invalidate() {
    dirty = true;
  }
  renderer.domElement.addEventListener('webglcontextrestored', invalidate);
  return {
    invalidate,
    set(world) {
      world.staticRoot.traverse((o) => o.layers.set(1));
      invalidate();
    },
    draw(weather, moving) {
      // Avoid extra passes and render targets while the camera is in motion.
      quad.visible = !moving;
      if (moving) {
        camera.layers.enable(1);
        // Orbiting changes the view but leaves the sun and its casters in place.
        if (!lastWeather || lastWeather !== weather) {
          renderer.shadowMap.needsUpdate = true;
          lastWeather = weather;
        }
        invalidate();
        return;
      }
      camera.layers.set(0);
      renderer.getDrawingBufferSize(size);
      if (size.x !== target.width || size.y !== target.height) {
        target.setSize(size.x, size.y);
        shaded.setSize(size.x, size.y);
        grade.uniforms.pixel.value.set(1 / size.x, 1 / size.y);
        invalidate();
      }
      if (
        dirty ||
        !view.equals(camera.matrixWorld) ||
        !projection.equals(camera.projectionMatrix) ||
        lastWeather !== weather
      ) {
        camera.layers.set(1);
        renderer.setRenderTarget(target);
        renderer.shadowMap.needsUpdate = true;
        renderer.render(scene, camera);
        camera.layers.set(0);
        grade.uniforms.mist.value.set(scene.fog.near, scene.fog.far);
        grade.uniforms.focal.value = camera.projectionMatrix.elements[5] * size.y * 0.5;
        renderer.setRenderTarget(shaded);
        renderer.render(finish, camera);
        renderer.setRenderTarget(null);
        dirty = false;
        view.copy(camera.matrixWorld);
        projection.copy(camera.projectionMatrix);
        lastWeather = weather;
      }
    },
  };
}
