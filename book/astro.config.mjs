// @ts-check
import { globSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import svelte from '@astrojs/svelte';
import expressiveCode from 'astro-expressive-code';
import { bookDevPort, siteBase } from '../site.config.mjs';
import { base, origin, outDir } from './site.config.mjs';

// In a combined build the homepage already wrote these content-hashed fonts.
const sharedFonts = new Set(process.env.PIPAL_SITE_BUILD === '1'
  ? globSync('_astro/*.woff2', { cwd: new URL('../dist/', import.meta.url) })
  : []);

export default defineConfig({
  site: origin,
  base,
  trailingSlash: 'always',
  outDir,
  // expressiveCode must come before mdx.
  integrations: [expressiveCode(), mdx(), svelte()],
  server: { host: '127.0.0.1', port: bookDevPort },
  vite: {
    server: { strictPort: true },
    experimental: {
      renderBuiltUrl(file) {
        if (sharedFonts.has(file)) return siteBase + file;
      }
    },
    plugins: [{
      name: 'omit-shared-fonts',
      enforce: 'post',
      generateBundle(_, bundle) {
        for (const file of sharedFonts) delete bundle[file];
      }
    }]
  },
  devToolbar: { enabled: false }
});
