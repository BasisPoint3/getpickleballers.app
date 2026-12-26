import { getCollection } from 'astro:content';

/** Every article, newest first. Drafts only show up in `npm run dev`. */
export const allArticles = async () =>
  (await getCollection('articles', ({ data }) => import.meta.env.DEV || !data.draft)).sort(
    (a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf() || a.id.localeCompare(b.id),
  );

/** "5 min read", at 230 words a minute. Counts what's on the page, not table lines, code or link addresses. */
export const readingTime = (markdown = '') => {
  const text = markdown.replace(/```[\s\S]*?```/g, ' ').replace(/\]\([^)]*\)/g, ' ');
  const words = text.match(/[\p{L}\p{N}][\p{L}\p{N}'’–-]*/gu)?.length ?? 0;
  return `${Math.max(1, Math.round(words / 230))} min read`;
};

export const longDate = (date: Date) =>
  date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
