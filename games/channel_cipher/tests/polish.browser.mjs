// Playwright smoke checks for pointer, touch, keyboard and animation handoffs.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { emptyState, recordsFromState, CIPHER_PUZZLES } from '../contract.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || undefined });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 800 }, hasTouch: true });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.setDefaultTimeout(10000);
  await page.goto(new URL('/games/channel_cipher/', process.env.ARCADE_URL || 'http://127.0.0.1:8080').href);
  const tap = (sel) => page.locator(sel).tap();
  const key = (k) => page.keyboard.press(k);
  const read = (sel) => page.locator(sel).innerText();
  const tally = () => read('#tally');
  const open = async (id) => {
    await tap('#leave');
    await page.evaluate(async (id) => {
      const { api } = await import('./app.js');
      api.inspectSpot(api.getSpots().find((s) => s.puzzle === id));
    }, id);
    await page.locator('#stage').waitFor();
  };
  await tap('#playBtn');
  await open('eurostar-signal');
  await tap('#stagePause');
  const animations = () =>
    page.locator('#playfield').evaluate((el) => el.getAnimations({ subtree: true }).map((a) => a.playState));
  const frozen = await animations();
  assert.ok(frozen.length > 0 && frozen.every((s) => s === 'paused'));
  await tap('#unpause');
  assert.ok((await animations()).includes('running'));

  await open('westminster-poets');
  const listen = () => page.locator('#instruction').filter({ hasText: 'Your turn' }).waitFor();
  await listen();
  await tap('[data-note="0"]');
  await key('3');
  await key('1');
  assert.equal(await tally(), '2 / 5');
  assert.match(await read('#instruction'), /bell 2/);
  await tap('#controls button');
  await listen();
  assert.equal(await tally(), '2 / 5');
  assert.deepEqual(await page.locator('.note text').allTextContents(), ['1', '3', '', '', '']);
  // Space must play the selected note after tapping Replay.
  await key('ArrowRight');
  await key('Space');
  assert.equal(await tally(), '3 / 5');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open('hampton-maze');
  await page.locator('.path[data-token="seal"]').first().tap();
  await page.waitForFunction(() =>
    document.querySelector('.garden').children[12].classList.contains('sleuth'),
  );
  assert.match(await tally(), /1\/2/);
  await page.setViewportSize({ width: 720, height: 326 });
  await open('oxford-vault');
  // Cancel a gesture without moving a clasp or leaving the controls stuck.
  const first = page.locator('[data-book="0"]');
  const book = await first.boundingBox();
  await page.mouse.move(book.x + book.width / 2, book.y + book.height / 2);
  await page.mouse.down();
  await first.dispatchEvent('pointercancel', { pointerId: 1 });
  await page.mouse.up();
  await key('ArrowDown');
  assert.equal(await tally(), '0 / 5');
  await tap('[data-book="0"]');
  assert.equal(await tally(), '1 / 5');
  for (const i of [1, 2, 2, 3, 4, 4]) await tap('[data-book="' + i + '"]');
  assert.equal(await tally(), '5 / 5');
  assert.equal(await page.locator('#bindings').getAttribute('opacity'), '0');

  await page.locator('#stage').waitFor({ state: 'hidden' });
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
  await key('1');
  assert.equal(await tally(), '0 / 6');
  assert.match(await read('#instruction'), /shape/);
  await key('4');
  await key('4');
  assert.equal(await tally(), '1 / 6');
  assert.match(await read('#instruction'), /empty socket/);
  for (const k of '15263') await key(k);
  assert.match(await read('#instruction'), /gears/);
  assert.deepEqual(errors, []);
  console.log('Pause, note replay, garden route, drag cancellation, shelf and sockets passed');
} finally {
  await browser.close();
}
