#!/usr/bin/env node
// Copies the static Astro build (dist/) to the repository root, because GitHub Pages
// serves this repo with a legacy build straight from `main` / root.
//
// Source of truth:  src/  +  public/  +  astro.config.mjs
// Published output: index.html, 404.html, _astro/, assets/, favicon.ico,
//                   robots.txt, site.webmanifest, sitemap-index.xml, sitemap-0.xml, .nojekyll
//
// Run with: npm run build  (astro build && node scripts/publish.mjs)

import { access, cp, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const PUBLISHED = [
  'index.html',
  '404.html',
  '_astro',
  'assets',
  'favicon.ico',
  'robots.txt',
  'site.webmanifest',
  'sitemap-index.xml',
  'sitemap-0.xml',
  '.nojekyll',
];

// Files from the earlier hand-built version; removed if a build no longer emits them.
const STALE = ['styles.css', 'script.js', 'sitemap.xml'];

async function exists(target) {
  try {
    await access(target);
    return true;
  } catch {
    return false;
  }
}

if (!(await exists(path.join(dist, 'index.html')))) {
  console.error('dist/index.html was not found. Run `astro build` first.');
  process.exit(1);
}

// 1. Remove previously published entries (never touches src/, public/, README, .git, etc.).
for (const entry of [...PUBLISHED, ...STALE]) {
  await rm(path.join(root, entry), { recursive: true, force: true });
}

// 2. Copy every published entry from dist/ to the repo root.
const copied = [];
for (const entry of PUBLISHED) {
  const from = path.join(dist, entry);
  if (!(await exists(from))) continue;
  await cp(from, path.join(root, entry), { recursive: true });
  copied.push(entry);
}

console.log(`Published ${copied.length} entries from dist/ to the repository root:`);
console.log(copied.map((entry) => `  ${entry}`).join('\n'));
