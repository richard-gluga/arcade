// Optional browser integration check. Serve the repo root and use a local Playwright installation.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { emptyState, recordsFromState, CIPHER_PUZZLES } from '../contract.js';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || undefined });
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 800 },
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.setDefaultTimeout(6000);
  await page.goto(new URL('/games/channel_cipher/', process.env.ARCADE_URL || 'http://127.0.0.1:8080').href);
  const tap = (selector) => page.locator(selector).tap();
  const press = (k) => page.keyboard.press(k);
  const state = () => page.evaluate(async () => (await import('./app.js')).state);
  await tap('#playBtn');
  await page.locator('#playfield.cafe[data-beat=photo]').waitFor();
  await tap('#controls button');
  await page.locator('#playfield.cafe[data-beat=vault]').waitFor();
  await press('ArrowUp');
  await page.locator('#playfield.scope').waitFor();
  await tap('#leave');
  await tap('#toggleViewBtn');
  await tap('[data-loc=cite]');
  assert.equal((await state()).eurCents, emptyState().eurCents);
  await tap('#dockTaskBtn');
  await page.locator('#playfield.rose').waitFor();
  for (const [index, direction] of ['Left', 'Right', 'Left'].entries()) {
    if (index) await press('ArrowDown');
    for (let i = 0; i < (index === 2 ? 2 : 3); i++) await press('Arrow' + direction);
  }
  await page.locator('#stage').waitFor({ state: 'hidden' });
  assert.deepEqual((await state()).stamps, [0]);
  await page.reload();
  await tap('#resumeBtn');
  assert.deepEqual((await state()).stamps, [0]);
  assert.equal(await page.locator('#fieldKit [aria-disabled=false]').count(), 3);
  await tap('#toggleViewBtn');
  await tap('[data-region=channel]');
  await tap('[data-loc=eurostar]');
  await page.locator('.windows').waitFor();
  await tap('#stagePause');
  const pausedTime = await page.locator('#tally').textContent();
  await page.waitForTimeout(1100);
  assert.equal(await page.locator('#tally').textContent(), pausedTime);
  await tap('#unpause');
  // Search all windows. A wrong window costs four seconds, while a correct one advances.
  for (const k of '123') await press(k);
  await page.locator('.rack').waitFor();
  await tap('#leave');
  await tap('#spot-48');
  await page.locator('.rack').waitFor();
  await tap('#leave');

  // The Louvre robbery can be rewound without replaying the painting on return.
  await tap('#toggleViewBtn');
  await tap('[data-region=paris]');
  await tap('[data-loc=louvre]');
  await tap('#spot-18');
  for (let i = 0; i < 3; i++) await page.locator('.canvas span').nth(i).tap({ force: true });
  await page.locator('#film').waitFor();
  await tap('#leave');
  await tap('#spot-18');
  const film = page.locator('#film');
  const rail = await film.boundingBox();
  await page.touchscreen.tap(rail.x + rail.width / 2, rail.y + rail.height / 2);
  await tap('#controls button');
  assert.match(await page.locator('#instruction').innerText(), /statue/);
  await tap('[data-cam]');
  await tap('#controls button');
  await page.locator('[data-beat=rope]').waitFor();
  await tap('#controls button');
  await page.locator('[data-beat=frame]').waitFor();
  await tap('#controls button');
  await page.locator('#stage').waitFor({ state: 'hidden' });
  assert.ok((await state()).stamps.includes(1));
  const earned = (await state()).intel.stunts;
  await page.reload();
  await tap('#resumeBtn');
  assert.deepEqual((await state()).intel.stunts, earned);
  // Load an existing six-stamp version-one save. The optional prologue must not gate the end.
  const legacy = {
    ...emptyState(),
    phase: 'active',
    puzzles: [...CIPHER_PUZZLES],
    stamps: [0, 1, 2, 3, 4, 5],
  };
  legacy.best = recordsFromState(legacy);
  await page.evaluate(
    (payload) => window.dispatchEvent(new CustomEvent('arcade:load-save', { detail: { payload } })),
    legacy,
  );
  await tap('#dockTaskBtn');
  for (const k of '415263') await press(k);
  assert.match(await page.locator('#instruction').textContent(), /gears/);
  for (const k of '133') await press(k);
  await page.locator('#playfield.chase').waitFor();
  assert.equal((await state()).phase, 'active');
  assert.deepEqual(errors, []);
  console.log('Adventure browser check passed');
} finally {
  await browser.close();
}
