// Main Character — Studio Cel-Shaded Anime / Chibi / Kawaii Illustration & Juicy FX Engine
// Orchestrates art-chibi.js & art-rooms.js with non-overlapping glossy stat pills and starlight bursts.

import { stageForAge } from './data.js';
import {
  INK,
  drawFourPointStar,
  drawKawaiiHeart,
  drawChibiCharacter,
  drawNpcChibi,
  renderNpcPortrait,
  renderGarmentThumbnail,
  renderGachaMachine,
} from './art-chibi.js';
import {
  drawKawaiiRoom,
  renderFeedPostPreview,
  renderFocusHighway,
} from './art-rooms.js';

export {
  drawFourPointStar,
  drawKawaiiHeart,
  drawChibiCharacter,
  drawNpcChibi,
  renderNpcPortrait,
  renderGarmentThumbnail,
  renderGachaMachine,
  drawKawaiiRoom,
  renderFeedPostPreview,
  renderFocusHighway,
};

export class FlatRenderer {
  constructor(canvas, overlayCanvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.overlay = overlayCanvas;
    this.octx = overlayCanvas?.getContext('2d') || null;
    this.kind = 'kawaii-cel-2d';

    this.poseTimer = 0;
    this.poseKind = 'idle';
    this.jumpOffset = 0;
    this.jumpVel = 0;
    this.sparkles = [];
    this.popups = [];
    this.popupSlot = 0;

    this.resize(window.innerWidth, window.innerHeight);
  }

  resize(w, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(1, Math.floor(w));
    this.height = Math.max(1, Math.floor(h));
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (this.overlay && this.octx) {
      this.overlay.width = Math.floor(this.width * dpr);
      this.overlay.height = Math.floor(this.height * dpr);
      this.octx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  addOrbit() {}

  spinAvatar() {
    this.triggerPose('peace', 0.9);
  }

  triggerPose(kind = 'peace', duration = 1.1) {
    this.poseKind = kind;
    this.poseTimer = duration;
    this.jumpVel = -155;
  }

  // Fan floating stat badges cleanly to left & right of character so they NEVER collide on her face!
  spawnFloatingText(text, color = '#fef08a') {
    if (this.popups.length >= 4) this.popups.shift();
    const slot = this.popupSlot++ % 4;
    const offsets = [-128, 128, -148, 148];
    const yOffsets = [0, -8, -32, -38];
    const baseCX = this.width * (this.lastCameraMode === 'dress' && this.width >= 820 ? 0.23 : 0.5);
    const clampedX = Math.max(88, Math.min(this.width - 88, baseCX + offsets[slot] * Math.min(1, this.width / 520)));

    this.popups.push({
      x: clampedX,
      y: this.height * 0.34 + yOffsets[slot],
      vy: -42,
      text,
      color,
      life: 1.45,
      maxLife: 1.45,
    });
  }

  spawnBurst(kind = 'celebrate') {
    this.triggerPose('peace', 1.25);
    const colors =
      kind === 'viral'
        ? ['#ff6ea8', '#c084fc', '#38bdf8', '#fef08a']
        : kind === 'gacha'
          ? ['#fde047', '#f472b6', '#67e8f9', '#c084fc']
          : ['#ff80b5', '#fde047', '#6ee7b7', '#93c5fd'];

    const cx = this.width * (this.lastCameraMode === 'dress' && this.width >= 820 ? 0.23 : 0.5);
    const cy = this.height * 0.38;
    for (let i = 0; i < 26; i++) {
      const ang = (Math.PI * 2 * i) / 26 + (Math.random() - 0.5) * 0.22;
      const innerR = 62 + Math.random() * 20;
      const spd = 85 + Math.random() * 185;
      this.sparkles.push({
        x: cx + Math.cos(ang) * innerR,
        y: cy + Math.sin(ang) * innerR * 0.7,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 85,
        size: 6.5 + Math.random() * 7.5,
        color: colors[i % colors.length],
        shape: i % 2 === 0 ? 'star' : 'heart',
        life: 1.25 + Math.random() * 0.4,
        maxLife: 1.65,
      });
    }
  }

  render(
    state,
    {
      time = 0,
      cameraMode = 'room',
      draftOutfit = null,
      draftHairStyle = null,
      previewStyle = 2,
      previewHair = 0,
      judges = [],
      particles = true,
    } = {}
  ) {
    this.lastCameraMode = cameraMode;
    const dt = 0.016;

    if (this.poseTimer > 0) {
      this.poseTimer = Math.max(0, this.poseTimer - dt);
      if (this.poseTimer === 0) this.poseKind = 'idle';
    }
    if (this.jumpOffset < 0 || this.jumpVel !== 0) {
      this.jumpVel += 520 * dt;
      this.jumpOffset += this.jumpVel * dt;
      if (this.jumpOffset >= 0) {
        this.jumpOffset = 0;
        this.jumpVel = 0;
      }
    }

    const run = state?.run;
    const age = run ? run.age : 16;
    const stage = stageForAge(age);
    const housingTier = run ? run.housingTier : 2;
    const avatarStyle = run ? run.avatarStyle : previewStyle;
    const hairStyle = draftHairStyle ?? (run ? run.hairStyle : previewHair);
    const outfit = draftOutfit || (run ? run.outfit : { head: 2, top: 1, bottom: 2, shoes: 3 });
    const happiness = run ? run.stats.happiness : 86;
    const burnout = run ? run.burnout : 0;
    const streak = run ? run.streak : 3;

    drawKawaiiRoom(this.ctx, this.width, this.height, {
      stageId: stage.id,
      housingTier,
      time,
      cameraMode,
    });

    const isWide = this.width >= 820;
    const charX = cameraMode === 'dress' && isWide ? this.width * 0.23 : this.width * 0.5;
    const charY =
      (cameraMode === 'dress' ? (isWide ? this.height * 0.63 : this.height * 0.34) : this.height * 0.58) + this.jumpOffset;
    const charScale =
      cameraMode === 'dress' && !isWide
        ? Math.min(0.84, this.height / 820)
        : Math.min(1.22, Math.max(0.78, this.height / 610));

    // Flanking Chibi Clique Judges in Mirror Check (spaced wide so twin-tails never collide!)
    if (cameraMode === 'dress' && judges.length > 0) {
      const offsets = isWide ? [-134, 134] : [-104, 104];
      const maxJ = Math.min(2, judges.length);
      for (let i = 0; i < maxJ; i++) {
        const j = judges[i];
        drawNpcChibi(this.ctx, j.npcKey, charX + offsets[i], charY - 14, charScale * 0.66, {
          mood: j.mood,
          emoji: j.emoji,
          time,
        });
      }
    } else if (run && isWide) {
      // Cozy Chibi Mutuals hanging out in your room when bond >= 66!
      if ((run.npcMet & 2) !== 0 && run.npcs.maya >= 66) {
        drawNpcChibi(this.ctx, 'maya', charX - 168, charY - 14, charScale * 0.68, {
          mood: 'happy',
          emoji: '💚',
          time,
        });
      }
      if ((run.npcMet & 16) !== 0 && run.npcs.partner >= 70) {
        drawNpcChibi(this.ctx, 'partner', charX + 168, charY - 14, charScale * 0.68, {
          mood: 'love',
          emoji: '💖',
          time,
        });
      }
    }

    const activePose =
      this.poseTimer > 0
        ? this.poseKind
        : cameraMode === 'dress'
          ? 'runway'
          : cameraMode === 'feed'
            ? 'phone'
            : run && run.stats.conformity >= 72 && age >= 11
              ? 'phone'
              : 'idle';

    drawChibiCharacter(this.ctx, charX, charY, charScale, {
      age,
      avatarStyle,
      hairStyle,
      outfit,
      happiness,
      burnout,
      streak,
      pose: activePose,
      time,
    });

    this.renderOverlayFX(particles, dt);
  }

  renderOverlayFX(particles, dt) {
    const fxCtx = this.octx || this.ctx;
    if (this.octx) {
      this.octx.clearRect(0, 0, this.width, this.height);
    }

    if (particles) {
      for (let i = this.sparkles.length - 1; i >= 0; i--) {
        const p = this.sparkles[i];
        p.life -= dt;
        if (p.life <= 0) {
          this.sparkles.splice(i, 1);
          continue;
        }
        p.vy += 225 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const alpha = Math.max(0, Math.min(1, p.life / (p.maxLife * 0.45)));
        if (p.shape === 'heart') {
          fxCtx.save();
          fxCtx.globalAlpha = alpha;
          drawKawaiiHeart(fxCtx, p.x, p.y, p.size * 0.62, p.color, null);
          fxCtx.restore();
        } else {
          drawFourPointStar(fxCtx, p.x, p.y, p.size, p.color, alpha);
        }
      }
    }

    // Glossy Pill-Backed Floating Anime Stat / Aura Badges!
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const pop = this.popups[i];
      pop.life -= dt;
      if (pop.life <= 0) {
        this.popups.splice(i, 1);
        continue;
      }
      pop.y += pop.vy * dt;
      const alpha = Math.max(0, Math.min(1, pop.life / 0.45));
      fxCtx.save();
      fxCtx.globalAlpha = alpha;
      fxCtx.font = '800 14.5px Inter, system-ui, sans-serif';
      const tw = fxCtx.measureText(pop.text).width;
      const pw = tw + 22;
      const ph = 27;

      fxCtx.fillStyle = 'rgba(31, 16, 56, 0.88)';
      fxCtx.strokeStyle = pop.color;
      fxCtx.lineWidth = 1.8;
      fxCtx.beginPath();
      fxCtx.roundRect(pop.x - pw * 0.5, pop.y - ph * 0.5, pw, ph, 999);
      fxCtx.fill();
      fxCtx.stroke();

      fxCtx.textAlign = 'center';
      fxCtx.textBaseline = 'middle';
      fxCtx.fillStyle = pop.color;
      fxCtx.fillText(pop.text, pop.x, pop.y + 0.5);
      fxCtx.restore();
    }
  }
}
