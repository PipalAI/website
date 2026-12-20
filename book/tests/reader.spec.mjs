import { expect, test } from '@playwright/test';
import { origin, serveDist } from '../scripts/lib/dist-routes.mjs';
import { base } from '../site.config.mjs';

test('chapter navigation keeps the current chapter and reading state across layouts', async ({ context, page }) => {
  await serveDist(context);
  const cover = new URL(base.replace(/\/?$/, '/'), origin);
  const chapter = new URL('routines/', cover);
  await page.goto(chapter.href);
  const active = page.locator('.spine [aria-current="page"]');
  await expect(active).toBeInViewport();
  await page.locator('[data-reading-end]').scrollIntoViewIfNeeded();
  await expect(active).toHaveAccessibleName(/Routines Read/);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Book contents' }).click();
  const drawer = page.getByRole('dialog', { name: 'Book contents' });
  await expect(drawer.getByRole('link', { name: /Routines Read/ })).toBeInViewport();
  await page.keyboard.press('Escape');
  await expect(drawer).toBeHidden();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(active).toBeInViewport();

  await page.goto(cover.href);
  await expect(page.getByRole('link', { name: 'Continue: Routines' })).toHaveAttribute('href', chapter.href);
  await expect(page.locator('.read-mark')).toHaveCount(1);
});
