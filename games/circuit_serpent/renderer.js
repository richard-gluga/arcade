import { Renderer3D } from './renderer3d.js';
import { Renderer as FlatRenderer } from './renderer-flat.js';

// Construction precedes input bindings: a failed WebGL canvas can be replaced
// without losing any controls. Low capability devices can still play.
export class Renderer {
  constructor(canvas) {
    try { return new Renderer3D(canvas); }
    catch {
      const replacement = canvas.cloneNode();
      canvas.replaceWith(replacement);
      const fallback = new FlatRenderer(replacement);
      fallback.kind = 'canvas2d';
      replacement.dataset.renderer = fallback.kind;
      return fallback;
    }
  }
}
