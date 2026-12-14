import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const rank = z.object({
  govtech: z.number(),
  lead: z.number(),
  remote: z.number(),
  ai: z.number(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      title: z.string(),
      client: z.string(),
      clientShort: z.string(),
      country: z.enum(['Uganda', 'Zambia', 'Tanzania']),
      city: z.string(),
      lat: z.number(),
      lon: z.number(),
      year: z.number(),
      roleType: z.enum(['lead', 'team', 'maintenance', 'qa']),
      role: z.string(),
      platform: z.string(),
      stack: z.array(z.string()),
      outcome: z.string(),
      featured: z.boolean().default(false),
      team: z.enum(['nwt', 'makerere']).default('nwt'),
      link: z.string().url().optional(),
      rank,
      tint: z.enum(['terracotta', 'teal', 'ochre', 'clay']).default('terracotta'),
      cover: image().optional(),
      gallery: z.array(image()).default([]),
      arch: z.array(z.object({ label: z.string(), detail: z.string() })).default([]),
      metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    }),
});

export const collections = { projects };
