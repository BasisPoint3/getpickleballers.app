import { getCollection } from 'astro:content';

/** Every article, newest first. Drafts only show up in `npm run dev`. */
export const allArticles = async () =>
  (await getCollection('articles', ({ data }) => import.meta.env.DEV || !data.draft)).sort(
    (a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf() || a.id.localeCompare(b.id),
  );

export const longDate = (date: Date) =>
  date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
