import { expect, test } from '@playwright/test';
import { base, origin } from '../site.config.mjs';
import { origin as testOrigin, serveDist } from '../scripts/lib/dist-routes.mjs';

test('the cover and a chapter share the book artwork with their own page details', async ({ context, page }) => {
  await serveDist(context);
  const cover = new URL(base.replace(/\/?$/, '/'), origin);
  const image = new URL('social-preview.png', cover);

  for (const path of ['', 'routines/']) {
    const url = new URL(path, cover);
    await page.goto(new URL(url.pathname, testOrigin).href);
    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(title).toBe(path ? 'Routines · The Pipal Book' : 'The Pipal Book');
    if (path) await expect(page.locator('.chapter-opening .dek')).toHaveText(description);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', url.href);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', url.href);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', path ? 'article' : 'website');
    for (const [key, value] of Object.entries({ title, description, image: image.href })) {
      await expect(page.locator(`meta[property="og:${key}"]`)).toHaveAttribute('content', value);
      await expect(page.locator(`meta[name="twitter:${key}"]`)).toHaveAttribute('content', value);
    }
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '1280');
    await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', '640');
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  }
});
