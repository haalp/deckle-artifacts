#!/usr/bin/env node
// shots: screenshot an artifact at phone and desktop width, for the "one look" step.
// Usage: node shots.mjs <file.html> [outdir] [--dark]
// Needs playwright or playwright-core (npm i -D playwright) and Chrome or Chromium.

import { resolve, basename } from 'node:path';
import { pathToFileURL } from 'node:url';
import { mkdirSync } from 'node:fs';

const args = process.argv.slice(2);
const dark = args.includes('--dark');
const [file, outdir = '.'] = args.filter((a) => !a.startsWith('--'));
if (!file) {
  console.error('Usage: node shots.mjs <file.html> [outdir] [--dark]');
  process.exit(2);
}

let chromium;
for (const name of ['playwright', 'playwright-core']) {
  try { ({ chromium } = await import(name)); break; } catch { /* try the next one */ }
}
if (!chromium) {
  console.error('playwright is not installed. Run: npm i -D playwright && npx playwright install chromium');
  process.exit(2);
}

let browser;
try { browser = await chromium.launch({ channel: 'chrome' }); } catch { browser = await chromium.launch(); }

mkdirSync(outdir, { recursive: true });
const stem = basename(file).replace(/\.html?$/i, '');
const widths = [[390, 800, 'phone'], [1440, 900, 'desktop']];

for (const [width, height, label] of widths) {
  const page = await browser.newPage({ viewport: { width, height }, colorScheme: dark ? 'dark' : 'light' });
  await page.goto(pathToFileURL(resolve(file)).href);
  await page.evaluate(() => document.fonts.ready);
  const sideways = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  if (label === 'desktop') {
    // A desktop app fits its window. List anything that actually scrolls so it can be made to fit.
    const scrollers = await page.evaluate(() => [...document.querySelectorAll('*')].filter((el) => {
      const s = getComputedStyle(el);
      return (/(auto|scroll)/.test(s.overflowX) && el.scrollWidth > el.clientWidth + 1) || (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 1);
    }).map((el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : el.className ? '.' + String(el.className).split(' ')[0] : '')));
    const pageScrolls = await page.evaluate(() => document.documentElement.scrollHeight > window.innerHeight + 1);
    if (pageScrolls) console.log('  WARNING: the page itself scrolls at 1440 by 900');
    if (scrollers.length) console.log('  scrolling regions at desktop size: ' + scrollers.join(', '));
  }
  const out = resolve(outdir, `${stem}-${label}${dark ? '-dark' : ''}.png`);
  await page.screenshot({ path: out, fullPage: label === 'phone' });
  console.log(`${out}${sideways ? '  WARNING: page scrolls sideways at this width' : ''}`);
  await page.close();
}
await browser.close();
