import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    section: z.enum(['Essays', 'Short posts', 'Projects', 'Research notes', 'Op-eds', 'Interviews']),
    type: z.enum(['essay', 'post', 'project', 'note', 'op-ed', 'interview']),
    draft: z.boolean().default(false),
    externalUrl: z.string().url().optional(),
  }),
});

export const collections = { posts };
