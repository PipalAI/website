import { expect, test } from '@playwright/test';
import { base } from '../site.config.mjs';
import { origin, serveDist } from '../scripts/lib/dist-routes.mjs';

test('search opens a chapter under the book base path', async ({ context, page }) => {
  await serveDist(context);
  const cover = new URL(base.replace(/\/?$/, '/'), origin);
  const chapter = new URL('routines/', cover);

  await page.goto(cover.href);
  await page.getByRole('button', { name: 'Search the book' }).click();
  const dialog = page.getByRole('dialog', { name: 'Search the book' });
  await dialog.getByRole('searchbox').fill('routines');
  const result = dialog.getByRole('heading', { name: 'Routines', exact: true }).getByRole('link');
  await expect(result).toHaveAttribute('href', chapter.pathname);
  await result.click();

  await expect(page).toHaveURL(chapter.href);
  await expect(page.getByRole('heading', { level: 1, name: 'Routines' })).toBeVisible();
});
