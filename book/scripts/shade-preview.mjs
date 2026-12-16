#!/usr/bin/env node
// Render the website's Shade card with the same local browser as the book cover.
// Run from the repository root after building the site.
import { chromium } from '@playwright/test';
import { siteBase } from '../../site.config.mjs';
import { origin, serveDist } from './lib/dist-routes.mjs';

const output = 'public/shade-assets/social-preview.png';
const browser = await chromium.launch();
try {
  const context = await browser.newContext({
    viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce', deviceScaleFactor: 1
  });
  await serveDist(context, { dist: 'dist', base: siteBase });
  const page = await context.newPage();
  await page.goto(origin + siteBase + 'shade/');

  // Keep the actual heading, dotted tree and Everforest palette from the page.
  await page.evaluate(() => {
    const hero = document.querySelector('.welcome');
    const intro = hero.querySelector('.intro');
    const colors = document.createElement('div');
    colors.className = 'strip';
    for (const color of ['red', 'orange', 'yellow', 'green', 'cyan', 'blue', 'magenta']) {
      const swatch = document.createElement('i');
      swatch.style.background = 'var(--shade-' + color + ')';
      colors.append(swatch);
    }
    const count = document.querySelectorAll('input[name="palette"]').length;
    if (!count) throw new Error('The Shade gallery has no palettes.');
    intro.querySelector('.lede').textContent = count + ' palettes and a Markdown notebook.';
    intro.querySelector('.actions').replaceWith(colors);
    hero.replaceChildren(intro, hero.querySelector('.tree'));
    document.body.replaceChildren(hero);
  });
  await page.addStyleTag({ content: `
    .welcome {
      height: 100vh; padding: var(--space-8) calc(var(--space-8) + var(--space-4));
      display: grid; grid-template-columns: 1.1fr 1fr; gap: var(--space-6); align-items: center;
    }
    .welcome .eyebrow { font-size: calc(var(--text-micro) * 2); gap: var(--space-4); }
    .welcome .eyebrow::before { width: var(--space-7); border-width: 2px; }
    .welcome h1 { font-size: calc(var(--text-hero) * 2.4); margin-block: var(--space-2) var(--space-5); }
    .welcome .lede { font-size: calc(var(--text-h3) * 2); line-height: 1.32; text-wrap: balance; }
    .strip { display: flex; gap: var(--space-2); margin-top: var(--space-7); }
    .strip i { width: var(--space-7); height: var(--space-5); border-radius: var(--space-1); }
  ` });
  await page.evaluate(() => document.fonts.ready);
  const clipped = await page.evaluate(() => [...document.querySelectorAll('.welcome *')].some(element => {
    const box = element.getBoundingClientRect();
    return box.left < 0 || box.top < 0 || box.right > innerWidth || box.bottom > innerHeight;
  }));
  if (clipped) throw new Error('The Shade preview clips its content.');
  await page.screenshot({ path: output });
  console.log(output);
} finally {
  await browser.close();
}
