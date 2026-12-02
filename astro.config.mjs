// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL is the public origin, used for canonical and social links.
// The site lives at www.pipalai.org. The book lives at book.pipalai.org.
// SITE_BASE lets the site live under a path, for example /pipal-website/ on GitHub Pages.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://www.pipalai.org',
  base: process.env.SITE_BASE ?? '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false }
});
