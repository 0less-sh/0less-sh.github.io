import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Org site for 0less — served by GitHub Pages (legacy build) from `main` / root.
// `npm run build` builds to dist/ and copies the static output to the repo root,
// so the published files are always at the repository root on `main`.
export default defineConfig({
  site: 'https://0less-sh.github.io',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      changefreq: 'monthly',
      priority: 1,
      lastmod: new Date(),
    }),
  ],
});
