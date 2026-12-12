// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // [Confirm] final domain before launch (also in src/data/site.ts)
  site: 'https://example.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
  integrations: [sitemap({ filter: (page) => !/thank-you|404/.test(page) })],
  vite: { plugins: [tailwindcss()] },
});
