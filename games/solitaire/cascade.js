// Classic Solitaire — Authentic Windows Solitaire Bouncing Card Trail Victory Cascade

export class VictoryCascade {
  constructor() {
    this.active = false;
    this.finished = false;
    this.trailCanvas = null;
    this.trailCtx = null;
    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.cardW = 71;
    this.cardH = 96;
    this.queue = []; // { card, foundationIndex, x, y }
    this.remainingByPile = [0, 0, 0, 0];
    this.foundationsSnapshot = [[], [], [], []];
    this.current = null;
    this.accumulator = 0;
    this.stampsCount = 0;
    this.cardsLaunched = 0;
    this.cardsFinished = 0;
    this.bounces = 0;
    this.reducedMotion = false;
    this.onBounce = null;
    this.onAllDone = null;
    this.onCardLaunch = null;
  }

  start({
    width,
    height,
    dpr,
    cardW,
    cardH,
    foundationRects,
    foundations,
    baseCanvas,
    atlas = null,
    reducedMotion = false,
    onBounce = null,
    onCardLaunch = null,
    onAllDone = null,
  }) {
    this.width = Math.max(1, Math.round(width));
    this.height = Math.max(1, Math.round(height));
    this.dpr = Math.max(1, Math.min(3, dpr || 1));
    this.cardW = cardW;
    this.cardH = cardH;
    this.reducedMotion = Boolean(reducedMotion);
    this.onBounce = onBounce;
    this.onCardLaunch = onCardLaunch;
    this.onAllDone = onAllDone;

    this.trailCanvas = document.createElement('canvas');
    this.trailCanvas.width = Math.round(this.width * this.dpr);
    this.trailCanvas.height = Math.round(this.height * this.dpr);
    this.trailCtx = this.trailCanvas.getContext('2d');
    this.trailCtx.setTransform(1, 0, 0, 1, 0, 0);

    // Seed persistent trail surface with the exact completed green felt + foundations!
    if (baseCanvas) {
      this.trailCtx.drawImage(baseCanvas, 0, 0, this.trailCanvas.width, this.trailCanvas.height);
    }

    // Build authentic classic Windows sol.exe launch queue:
    // Kings first (all 4 piles), then Queens, Jacks, ..., down to Aces!
    this.foundationsSnapshot = foundations.map(pile => pile.slice());
    this.remainingByPile = foundations.map(pile => pile.length);
    this.queue = [];
    for (let rankIdx = 12; rankIdx >= 0; rankIdx--) {
      for (let f = 0; f < 4; f++) {
        const pile = this.foundationsSnapshot[f];
        if (rankIdx < pile.length) {
          const rect = foundationRects[f];
          this.queue.push({
            card: pile[rankIdx],
            foundationIndex: f,
            x: rect.x,
            y: rect.y,
            underCard: rankIdx > 0 ? pile[rankIdx - 1] : null,
          });
        }
      }
    }

    this.current = null;
    this.accumulator = 0;
    this.stampsCount = 0;
    this.cardsLaunched = 0;
    this.cardsFinished = 0;
    this.bounces = 0;
    this.active = true;
    this.finished = false;

    this.launchNext(atlas);
  }

  stop() {
    this.active = false;
    this.current = null;
  }

  launchNext(atlas) {
    if (this.queue.length === 0) {
      this.current = null;
      this.active = false;
      this.finished = true;
      this.onAllDone?.();
      return;
    }

    const next = this.queue.shift();
    this.remainingByPile[next.foundationIndex] = Math.max(0, this.remainingByPile[next.foundationIndex] - 1);

    // Reveal the card underneath on the foundation pile before this card arcs away!
    if (atlas && this.trailCtx && next.underCard !== null) {
      this.trailCtx.save();
      this.trailCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.trailCtx.drawImage(atlas.getFace(next.underCard), next.x, next.y, this.cardW, this.cardH);
      this.trailCtx.restore();
    }

    // Authentic Windows Solitaire velocity distribution scaled smoothly to viewport dimensions
    const scaleX = Math.max(0.55, this.width / 820);
    const scaleY = Math.max(0.55, this.height / 600);

    // Mostly arc across the green table to the left (since foundations are top-right),
    // with ~26% launching rightward so the entire window fills with rich cascading trails
    const goRight = Math.random() < 0.26;
    const speedX = (180 + Math.random() * 340) * scaleX;
    const vx = goRight ? speedX * 0.85 : -speedX;
    // Slight classic upward pop or horizontal launch
    const vy = (-280 + Math.random() * 310) * scaleY;
    const gravity = 1620 * scaleY;

    this.current = {
      card: next.card,
      x: next.x,
      y: next.y,
      vx,
      vy,
      gravity,
      age: 0,
    };
    this.cardsLaunched++;
    this.onCardLaunch?.(next.card);
  }

  stampCard(atlas, card, x, y) {
    if (!this.trailCtx || !atlas) return;
    this.trailCtx.save();
    this.trailCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.trailCtx.drawImage(atlas.getFace(card), Math.round(x), Math.round(y), this.cardW, this.cardH);
    this.trailCtx.restore();
    this.stampsCount++;
  }

  step(dt, atlas) {
    if (!this.active) return;

    const clampedDt = Math.min(0.1, Math.max(0, dt));
    const speedFactor = this.reducedMotion ? 0.45 : 1.0;
    this.accumulator += clampedDt * speedFactor;

    // Classic 60Hz fixed physics step so trail ribbon spacing stays crisp & authentic at any refresh rate!
    const FIXED = 1 / 60;
    let steps = 0;

    while (this.accumulator >= FIXED && steps < 5 && this.active) {
      this.accumulator -= FIXED;
      steps++;

      if (!this.current) {
        this.launchNext(atlas);
        if (!this.current) break;
      }

      const c = this.current;
      // Stamp current position onto persistent trail canvas BEFORE advancing
      this.stampCard(atlas, c.card, c.x, c.y);

      c.x += c.vx * FIXED;
      c.y += c.vy * FIXED;
      c.vy += c.gravity * FIXED;
      c.age += FIXED;

      const floorY = this.height - this.cardH;
      if (c.y >= floorY) {
        c.y = floorY;
        // Exact iconic Windows sol.exe ~80% bounce restitution!
        c.vy = -Math.abs(c.vy) * 0.8;
        if (Math.abs(c.vy) < 42) c.vy = -42;
        this.bounces++;
        this.onBounce?.(c.card, c.x / Math.max(1, this.width));
      }

      // Guard against any flat edge stall
      if (c.x + this.cardW < -4 || c.x > this.width + 4 || c.age > 7) {
        this.cardsFinished++;
        this.current = null;
        this.launchNext(atlas);
      }
    }
  }

  renderTo(ctx, targetW, targetH) {
    if (!this.trailCanvas) return;
    ctx.drawImage(this.trailCanvas, 0, 0, targetW, targetH);
  }
}
