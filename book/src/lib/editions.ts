import { getCollection } from 'astro:content';
import { chapters } from '../data/book';
import { readingTime } from './words';
import { hasChapters } from './manuscript';

const manuscript = await hasChapters() ? await getCollection('chapters') : [];
const entries = new Map(manuscript.map(entry => [entry.id, entry]));
export const edition = (slug: string) => entries.get(slug);

// The contents, part opener and chapter all display the same reading time.
const minutes = new Map<string, number>();
export const chapterMinutes = (slug: string) => {
  const entry = edition(slug);
  if (!entry) return;
  if (!minutes.has(slug)) minutes.set(slug, readingTime(entry.body ?? ''));
  return minutes.get(slug);
};

export const terms = new Map<string, { id: string; term: string; definition: string; chapter: typeof chapters[number] }>();
for (const chapter of chapters) {
  for (const term of edition(chapter.slug)?.data.terms ?? []) {
    if (!terms.has(term.id)) terms.set(term.id, { ...term, chapter });
  }
}
