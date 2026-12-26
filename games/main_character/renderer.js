// Main Character — Kawaii Cel-Shaded Anime/Chibi Renderer Controller

import { FlatRenderer } from './render-flat.js';

export class LifeRenderer {
  constructor(canvas, overlayCanvas) {
    this.impl = new FlatRenderer(canvas, overlayCanvas);
    this.kind = this.impl.kind;
  }

  resize(w, h) {
    this.impl.resize(w, h);
  }

  addOrbit(dx) {
    this.impl.addOrbit(dx);
  }

  spinAvatar(delta) {
    this.impl.spinAvatar(delta);
  }

  triggerPose(kind, duration) {
    this.impl.triggerPose(kind, duration);
  }

  spawnFloatingText(text, color) {
    this.impl.spawnFloatingText(text, color);
  }

  spawnBurst(kind) {
    this.impl.spawnBurst(kind);
  }

  render(state, opts) {
    this.impl.render(state, opts);
  }
}
