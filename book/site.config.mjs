import { bookBase, site, siteBase } from '../site.config.mjs';

export const base = process.env.BOOK_BASE || bookBase;
export const origin = process.env.BOOK_SITE || site;
export const outDir = process.env.BOOK_OUT_DIR || '../dist/book';
export const home = base === bookBase && origin === site ? siteBase : new URL(siteBase, site).href;
