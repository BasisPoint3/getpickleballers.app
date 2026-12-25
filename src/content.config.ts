import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per post in src/content/blog/. The file name is the
// address. A post without these fields fails the build, not the site.
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    // What Google shows under the title. It cuts longer ones off.
    description: z.string().max(160),
    // What someone would type to find it, so we never write the same post twice.
    query: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // Only shows up on your own computer until this is removed.
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
