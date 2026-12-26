import { IronworksRenderer3D } from './renderer3d.js';
import { IronworksRenderer as IronworksRendererFlat } from './render-flat.js';

/**
 * Primary renderer entry: launches the Three.js WebGL2 PBR + Soft ShadowMap + UnrealBloom 3D engine,
 * with automatic fallback to the Canvas2D renderer if WebGL is unavailable.
 */
export class IronworksRenderer {
  constructor(canvas) {
    try {
      return new IronworksRenderer3D(canvas);
    } catch {
      const replacement = canvas.cloneNode();
      canvas.replaceWith(replacement);
      const fallback = new IronworksRendererFlat(replacement);
      fallback.kind = 'canvas2d';
      replacement.dataset.renderer = 'canvas2d';
      return fallback;
    }
  }
}
