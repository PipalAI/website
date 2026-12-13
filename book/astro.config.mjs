// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import svelte from '@astrojs/svelte';
import expressiveCode from 'astro-expressive-code';
import { bookDevPort } from '../site.config.mjs';
import { base, origin, outDir } from './site.config.mjs';

export default defineConfig({
  site: origin,
  base,
  trailingSlash: 'always',
  outDir,
  // expressiveCode must come before mdx.
  integrations: [expressiveCode(), mdx(), svelte()],
  server: { host: '127.0.0.1', port: bookDevPort },
  vite: { server: { strictPort: true } },
  devToolbar: { enabled: false }
});
