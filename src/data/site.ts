/** Names, links and the few facts every component shares. */

// Keep Pipal's fixed tagline in sync across the heading, footer and page title.
export const tagline = ['A minimal,', 'durable', 'AI harness.'] as const;

export const site = {
  name: 'Pipal',
  tagline: tagline.join(' '),
  description:
    'Pipal is a chat workspace you run yourself. One Node.js process, conversations stored in SQLite, and work that can resume after a restart. Built on Pi Durable.'
} as const;

export const links = {
  book: 'https://book.pipalai.org/',
  github: 'https://github.com/PipalAI/pipal',
  shade: 'https://github.com/PipalAI/shade',
  piDurable: 'https://github.com/earendil-works/pi/tree/main/packages/durable',
  piAi: 'https://github.com/earendil-works/pi/tree/main/packages/ai',
  pi: 'https://github.com/earendil-works/pi',
  termLlm: 'https://github.com/term-llm/term-llm',
  peepal: 'https://en.wikipedia.org/wiki/Ficus_religiosa'
} as const;

/** A chapter of the book, by its slug. The book treats slugs as permanent. */
export const chapter = (slug: string) => `${links.book}${slug}/`;

/** A file in public/, under the site's base path. */
export const asset = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
