import { defineCollection } from 'astro:content';
import { z } from 'zod';

const blogSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  author: z.string().optional(),
  draft: z.boolean().optional(),
});

const blog = defineCollection({
  type: 'content',
  schema: blogSchema,
});

export const collections = {
  blog,
};
