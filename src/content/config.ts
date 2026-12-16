import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    featured: z.boolean().default(false),
    featured_order: z.number().optional(),
    featured_description: z.string().optional(),
    featured_tags: z.array(z.string()).optional(),
    thumbnail: z.string().optional(),
    image: z.union([
      z.string(),
      z.object({
        src: z.string(),
        alt: z.string().optional()
      })
    ]).optional(),
    categories: z.array(z.string()).optional(),
    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    pin: z.boolean().optional(),
    order: z.number().optional(),
    math: z.boolean().optional(),
    mermaid: z.boolean().optional(),
    author: z.string().optional(),
    team: z.union([
      z.string(),
      z.array(
        z.object({
          name: z.string(),
          role: z.string().optional(),
          avatar: z.string().optional(),
          url: z.string().optional()
        })
      )
    ]).optional(),
    updated: z.coerce.date().optional()
  })
});

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    publish_at: z.coerce.date().optional(),
    description: z.string().optional(),
    featured: z.boolean().default(false),
    featured_order: z.number().optional(),
    thumbnail: z.string().optional(),
    image: z.union([
      z.string(),
      z.object({
        src: z.string(),
        alt: z.string().optional()
      })
    ]).optional(),
    tags: z.array(z.string()).optional(),
    category: z.string().optional(),
    pin: z.boolean().optional(),
    math: z.boolean().optional(),
    mermaid: z.boolean().optional(),
    author: z.string().optional(),
    author_note: z.boolean().optional(),
    team: z.string().optional(),
    updated: z.coerce.date().optional()
  })
});

export const collections = {
  projects,
  articles
};
