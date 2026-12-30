// Records docs/demo.gif for the README from the live app: describe a screen, move a part, press Play.
// usage: PLAYWRIGHT=/path/to/playwright/index.mjs node tools/readme-gif.mjs [url]   (needs Chrome and ffmpeg)
// ponytail: Playwright is not a dependency of this repo, same as ad-capture.mjs. The model's reply is a
// recorded one, so every take lands in the same place.
import { mkdtempSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright');
const url = process.argv[2] || 'https://davey.jaybulb.com/app/';
const out = resolve(new URL('../docs/demo.gif', import.meta.url).pathname);
const dir = mkdtempSync(join(tmpdir(), 'davey-gif-'));
const ASK = 'A sign up screen with name, email and a terms checkbox';
const source = '# Sign up\n"Name" \n"Email" \n[x] I agree to the terms \n[Sign up] \n--- \nAlready have an account? \n[Log in]';

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 760 }, colorScheme: 'light' });
let answer;
await page.route('**/api/describe', async route => {
  await new Promise(r => { answer = r; });
  await route.fulfill({ json: { source } });
});

const frames = [];
let at = { x: 820, y: 650 };
async function shot(seconds) {
  const file = join(dir, `${String(frames.length).padStart(4, '0')}.png`);
  await page.screenshot({ path: file });
  frames.push([file, seconds]);
}
const settle = async (ms, seconds) => { await page.waitForTimeout(ms); await shot(seconds); };
async function glide(x, y, steps = 8) {
  const from = at;
  for (let i = 1; i <= steps; i++) {
    const k = i / steps, e = k * k * (3 - 2 * k);
    at = { x: from.x + (x - from.x) * e, y: from.y + (y - from.y) * e };
    await page.mouse.move(at.x, at.y);
    await page.evaluate(({ x, y }) => { document.getElementById('gif-cursor').style.transform = `translate(${x}px,${y}px)`; }, at);
    await shot(0.05);
  }
}
async function press(locator) {
  const b = await locator.boundingBox();
  await glide(b.x + b.width / 2, b.y + b.height / 2);
  await page.mouse.down(); await page.mouse.up();
}
async function type(words, step) {
  for (let i = 0; i < words.length; i += step) { await page.keyboard.type(words.slice(i, i + step)); await shot(0.07); }
}

await page.goto(url);
await page.locator('.tour-words').waitFor();
await page.addStyleTag({ content: '*{caret-color:transparent!important}' });
await page.evaluate(() => {
  const c = document.createElement('div');
  c.id = 'gif-cursor';
  c.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;transform:translate(820px,650px)';
  c.innerHTML = '<svg width="26" height="30" viewBox="0 0 13 15"><path d="M1 1v11l3-2.6 1.9 4.2 2-.9L6 8.6h4z" fill="#111" stroke="#fff"/></svg>';
  document.body.append(c);
});

// Say it.
await settle(600, 0.8);
await type(ASK, 3);
await shot(0.5);
await press(page.locator('.tour-card .btn-primary'));
await settle(400, 0.9);
answer();
// It draws.
await page.locator('.chat-davey pre').waitFor();
await settle(700, 1.8);
await press(page.locator('.chat-head .btn'));
await settle(500, 0.5);
// Move a part: Log in goes up beside its question.
await glide(380, 451);
await page.mouse.down(); await page.mouse.up();
await settle(300, 0.4);
await page.mouse.down();
await glide(556, 411, 12);
await page.mouse.up();
await settle(300, 0.9);
// Play it.
await press(page.locator('summary', { hasText: 'Export' }));
await settle(300, 0.5);
await press(page.getByText('Play', { exact: true }));
await page.locator('.play-screen').waitFor();
await settle(500, 0.8);
await press(page.locator('.play-field').first());
await type('Boxy', 1);
await press(page.locator('.play-field').nth(1));
await type('boxy@example.com', 2);
await press(page.locator('.play-live[role=checkbox]'));
await settle(300, 0.6);
await page.mouse.down(); await page.mouse.up();
await settle(300, 2.5);
await browser.close();

const list = join(dir, 'list.txt');
writeFileSync(list, frames.map(([f, s]) => `file '${f}'\nduration ${s}`).join('\n') + `\nfile '${frames.at(-1)[0]}'\n`);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-vf',
  'scale=960:-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle',
  '-fps_mode', 'vfr', '-loop', '0', out]);
console.log(out, frames.length, 'frames', dir);
