// @ts-check
import { defineConfig, sharpImageService } from 'astro/config';
import { bookBase, bookDevPort, site, siteBase } from './site.config.mjs';

export default defineConfig({
  site,
  base: siteBase,
  trailingSlash: 'always',
  // Lossless WebP keeps small text sharp and compresses the flat areas in screenshots.
  image: { service: sharpImageService({ webp: { lossless: true } }) },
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
