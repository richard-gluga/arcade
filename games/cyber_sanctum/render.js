import { SanctumRenderer3D } from './renderer3d.js';
import { SanctumRenderer as SanctumRendererFlat } from './render-flat.js';

/**
 * Primary renderer entry: launches the WebGL2 Three.js PBR + ShadowMap + UnrealBloom 3D engine,
 * and gracefully replaces the canvas with the 2:1 isometric Canvas2D fallback if WebGL is unavailable.
 */
export class SanctumRenderer {
  constructor(canvas) {
    try {
      return new SanctumRenderer3D(canvas);
    } catch {
      const replacement = canvas.cloneNode();
      canvas.replaceWith(replacement);
      const fallback = new SanctumRendererFlat(replacement);
      fallback.kind = 'canvas2d';
      fallback.pose.renderer = 'canvas2d';
      replacement.dataset.renderer = 'canvas2d';
      return fallback;
    }
  }
}
