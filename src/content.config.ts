import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every collection is a folder inside the Obsidian vault.
const md = (folder: string) => glob({ pattern: ['**/*.md', '!**/_*.md'], base: `./vault/${folder}` });

const news = defineCollection({
  loader: md('news'),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    image: z.string().optional().nullable(),
    summary: z.string().optional().nullable(),
    draft: z.boolean().default(false),
  }),
});

const shows = defineCollection({
  loader: md('shows'),
  schema: z.object({
    date: z.coerce.date(),
    venue: z.string(),
    city: z.string(),
    time: z.string().optional().nullable(),
    with: z.string().optional().nullable(),
    tickets: z.string().optional().nullable(),
    link_label: z.string().optional().nullable(),
    price: z.string().optional().nullable(),
    ages: z.string().optional().nullable(),
    sample: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const music = defineCollection({
  loader: md('music'),
  schema: z.object({
    title: z.string(),
    type: z.string().default('Single'),
    date: z.coerce.date(),
    cover: z.string().optional().nullable(),
    bandcamp: z.string().url().optional().nullable(),
    bandcamp_track_id: z.union([z.string(), z.number()]).optional().nullable(),
    bandcamp_album_id: z.union([z.string(), z.number()]).optional().nullable(),
    featured: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: md('pages'),
  schema: z.object({
    title: z.string(),
    photo: z.string().optional().nullable(),
    lineup: z
      .array(z.object({ name: z.string(), role: z.string() }))
      .optional()
      .nullable(),
  }),
});

const settings = defineCollection({
  loader: glob({ pattern: 'Site Settings.md', base: './vault' }),
  schema: z.object({
    tagline: z.string(),
    location: z.string(),
    booking_email: z.string().optional().nullable(),
    formspree_id: z.string().optional().nullable(),
    merch_url: z.string().optional().nullable(),
    socials: z
      .array(z.object({ name: z.string(), url: z.string().optional().nullable() }))
      .default([]),
  }),
});

export const collections = { news, shows, music, pages, settings };
