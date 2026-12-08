import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  // Every .md file in src/content/notes is a note; its file name is the URL (/notes/<file-name>).
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    // Drafts are visible in `npm run dev`, but not built.
    indev: z.boolean().default(false),
  }),
});

export const collections = { notes };
