import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per article in src/content/articles/. The file name is the
// address. An article without these fields fails the build, not the site.
const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    // What Google shows under the title. It cuts longer ones off.
    description: z.string().max(160),
    // What someone would type to find it, so we never write the same article twice.
    query: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // Only shows up on your own computer until this is removed.
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
