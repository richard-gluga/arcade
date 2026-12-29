// Optional Playwright check. Serve the repository root on ARCADE_URL.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { emptyState, LOCATION_REGION, CIPHER_PUZZLES } from '../contract.js';
import { newCase, recordsFromState, validSave } from '../case.js';
import { newStory, chapters } from '../serial.js';
import { negatives } from '../exposure.js';
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || undefined });
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 800 },
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.setDefaultTimeout(7500);
  await page.addInitScript(() => {
    let button = -1;
    Object.defineProperty(navigator, 'getGamepads', {
      value: () => [
        {
          mapping: 'standard',
          axes: [0, 0],
          buttons: Array.from({ length: 16 }, (_, i) => ({ pressed: i === button })),
        },
      ],
    });
    window.tapPad = async (i) => {
      const frames = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      button = i;
      await frames();
      button = -1;
      await frames();
    };
  });
  const base = process.env.ARCADE_URL || 'http://127.0.0.1:8080';
  await page.goto(new URL('/games/channel_cipher/', base).href);
  const read = () => page.evaluate(async () => structuredClone((await import('./app.js')).state));
  const tap = (s) => page.locator(s).tap();
  const pad = (i) => page.evaluate((i) => window.tapPad(i), i);
  const act = async (name) => page.locator('#playfield[data-act="' + name + '"]').waitFor();
  // Reduced motion leaves the illustrated opening in place without advancing it.
  const still = (selector) => page.locator(selector).evaluate((c) => c.toDataURL());
  await page.waitForFunction(() => document.querySelector('.overture')?.width >= 390);
  const title = await still('.overture');
  await page.waitForTimeout(150);
  assert.equal(title === (await still('.overture')), true);
  await tap('#playBtn');
  await tap('#leave');
  assert.deepEqual((await read()).intel.story, newStory());
  // Real checkpoint payloads go through the same load event as a returning guest.
  async function load(chapter, scene) {
    const loc = chapters[chapter].loc;
    const story = { ...newStory(), chapter, scene, plates: chapter > 2 ? 1 : 0, trust: chapter > 5 ? 2 : 0 };
    const intel = { ...newCase(17), story, relaxed: true, route: 'tail', clues: 15, resolved: true };
    const s = {
      ...emptyState(),
      loc,
      phase: 'active',
      intel,
      region: LOCATION_REGION[loc],
      visited: ['eiffel', loc],
      puzzles: [...CIPHER_PUZZLES],
      stamps: [0, 1, 2, 3, 4, 5],
    };
    s.best = recordsFromState(s);
    assert.ok(validSave(s));
    await page.evaluate(
      (payload) => window.dispatchEvent(new CustomEvent('arcade:load-save', { detail: { payload } })),
      s,
    );
    await tap('#dockTaskBtn');
  }
  await load(0, 0);
  await act('flight');
  await pad(0);
  await page.locator('[data-beat=mail]').waitFor();
  await tap('#stagePause');
  await page.locator('#unpause').waitFor();
  const hold = await still('.story-arena canvas');
  await page.waitForTimeout(150);
  assert.equal(hold === (await still('.story-arena canvas')), true);
  assert.equal(await page.locator('.story-voice canvas').count(), 1);
  await pad(0);
  await page.locator('#unpause').waitFor({ state: 'hidden' });
  await tap('#leave');
  await load(0, 3);
  await act('exposure');
  const canvas = page.locator('.story-arena canvas');
  for (const [i, [x, y]] of negatives[0].entries()) {
    if (i === 2) await page.setViewportSize({ width: 720, height: 326 });
    const rect = await canvas.boundingBox();
    const scale = Math.min(rect.width / 660, rect.height / 430);
    await page.touchscreen.tap(
      rect.x + rect.width / 2 + (x - 330) * scale,
      rect.y + rect.height / 2 + (y - 215) * scale,
    );
    if (i < 3)
      await page
        .locator('#tally')
        .filter({ hasText: i + 2 + '/4' })
        .waitFor();
    await page.waitForTimeout(720);
  }
  await page.locator('#stage').waitFor({ state: 'hidden' });
  assert.equal((await read()).intel.story.chapter, 1);
  await load(1, 1);
  await act('pair');
  await pad(0);
  assert.match(await page.locator('#tally').innerText(), /Nell/);
  await tap('#leave');
  await load(2, 2);
  await act('duel');
  await pad(0);
  await page.locator('#controls .lit').waitFor();
  for (let i = 0; i < 24 && (await read()).intel.story.scene === 2; i++) {
    const b = page.locator('#controls .lit');
    await page.waitForFunction(() => document.querySelector('#controls .lit,#playfield[data-act=fork]'));
    if (!(await b.count())) break;
    await b.tap();
  }
  await act('fork');
  await pad(15);
  assert.equal((await read()).intel.story.plates, 0);
  await pad(0);
  await page.locator('#stage').waitFor({ state: 'hidden' });
  const checkpoint = await read();
  assert.equal(checkpoint.intel.story.plates, 2);
  assert.equal(checkpoint.intel.story.chapter, 3);
  await page.waitForTimeout(800);
  await page.reload();
  await tap('#resumeBtn');
  assert.deepEqual((await read()).intel.story, checkpoint.intel.story);
  await tap('#dockTaskBtn');
  await act('sneak');
  assert.deepEqual(errors, []);
  console.log('Night Edition touch, pad, change of orientation, pause, branch and resume passed');
} finally {
  await browser.close();
}
