// @ts-check
import { defineConfig } from 'astro/config';
import { bookBase, bookDevPort, site, siteBase } from './site.config.mjs';

export default defineConfig({
  site,
  base: siteBase,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  vite: {
    server: {
      proxy: {
        [bookBase]: {
          target: `http://127.0.0.1:${bookDevPort}`,
          changeOrigin: true,
          ws: true
        }
      }
    },
    // Preview serves the built book from dist/book.
    preview: { proxy: {} }
  }
});
