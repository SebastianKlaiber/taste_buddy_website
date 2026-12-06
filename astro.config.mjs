import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import netlify from '@astrojs/netlify';
import fs from 'fs';
import path from 'path';

function hasIngredientGuides(locale) {
  const dir = path.join(process.cwd(), 'content', 'ingredients', locale);
  if (!fs.existsSync(dir)) return false;
  return fs.readdirSync(dir).some((file) => file.endsWith('.mdx') || file.endsWith('.md'));
}

const excludedSitemapPaths = new Set([
  '/404/',
  '/cookbook-invite/',
  '/link_identity_success/',
  '/oauth/consent/',
  '/verify-email/',
  ...(!hasIngredientGuides('en') ? ['/ingredients/'] : []),
  ...(!hasIngredientGuides('de') ? ['/de/warenkunde/'] : []),
]);

const buildDateIso = new Date().toISOString();

// https://astro.build/config
export default defineConfig({
  site: 'https://taste-buddy.app',
  integrations: [
    mdx(),
    tailwind(),
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return !excludedSitemapPaths.has(pathname);
      },
      serialize: (item) => ({
        ...item,
        lastmod: buildDateIso,
      }),
    }),
  ],
  adapter: netlify({
    mode: 'functions',
    functionPerRoute: true,
  }),
  output: 'static',
  outDir: './dist',
  // Optimize for better static content handling
  build: {
    format: 'directory',
  },
});
