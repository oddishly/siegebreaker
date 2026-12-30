import { defineConfig } from 'astro/config';
import remarkObsidian from './src/lib/remark-obsidian.mjs';

// SITE_URL / BASE_PATH are set by the GitHub Actions deploy workflow.
// Before the custom domain is connected the site lives at
// https://<user>.github.io/siegebreaker/ (BASE_PATH=/siegebreaker).
const site = process.env.SITE_URL || 'https://siegebreakermusic.com';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  // Everything in the Obsidian vault's media folder is published as-is.
  publicDir: './vault/media',
  markdown: {
    remarkPlugins: [[remarkObsidian, { base }]],
  },
});
