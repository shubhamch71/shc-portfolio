import { defineCollection, z } from 'astro:content';

const experience = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    company: z.string(),
    location: z.string(),
    startDate: z.string(),
    endDate: z.string().optional(),
    impact: z.array(z.string()),
    stack: z.array(z.string()),
    order: z.number(),
  }),
});

const certs = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    issuer: z.string(),
    date: z.string(),
    expiryDate: z.string().optional(),
    credlyUrl: z.string().url().optional(),
    logo: z.string(),
    status: z.enum(['active', 'expired', 'renewing']),
    category: z.enum(['cloud', 'security', 'platform', 'ml', 'other']),
  }),
});

const experiments = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    status: z.enum(['completed', 'in-progress', 'planned']),
    date: z.string(),
    tags: z.array(z.string()),
    summary: z.string(),
    link: z.string().url().optional(),
    type: z.enum(['blog', 'project']),
  }),
});

export const collections = { experience, certs, experiments };
