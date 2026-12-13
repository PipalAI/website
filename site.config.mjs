export const site = process.env.SITE_URL ?? 'https://www.pipalai.org';

const prefix = (process.env.SITE_BASE ?? '').replace(/^\/+|\/+$/g, '');
export const siteBase = prefix ? `/${prefix}/` : '/';
export const bookBase = `${siteBase}book/`;
export const bookDevPort = Number(process.env.BOOK_DEV_PORT ?? 4322);
