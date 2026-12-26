// Chrono Rift — Primary Renderer Entry (WebGL2 Three.js 3D PBR + UnrealBloom + GLSL Shaders with Canvas2D Fallback)

import { ChronoRenderer3D } from './renderer3d.js';
import { ChronoRenderer as ChronoRendererFlat, drawExoFrame } from './render-flat.js';

export { drawExoFrame };

export class ChronoRenderer {
  constructor(canvas, overlayCanvas = null) {
    try {
      return new ChronoRenderer3D(canvas, overlayCanvas);
    } catch {
      const replacement = canvas.cloneNode();
      canvas.replaceWith(replacement);
      const fallback = new ChronoRendererFlat(replacement);
      fallback.kind = 'canvas2d';
      replacement.dataset.renderer = 'canvas2d';
      return fallback;
    }
  }
}
