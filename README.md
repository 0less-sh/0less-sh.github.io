# 0less-sh.github.io

Source and live site for the **0less** org: [**https://0less-sh.github.io/**](https://0less-sh.github.io/)

> **Zero or less is what you should spend for solutions.**

0less approaches every problem from one idea: the cost of a solution should be less, or even zero.
This site is a single-page, print-inspired launch sheet built around the official Øless logo:
forest-green risograph grain, a slashed-arrow motif, an editorial index of the three projects
([badag](https://github.com/0less-sh/badag), [cffn](https://github.com/0less-sh/cffn) and
[raurus](https://github.com/0less-sh/raurus)), and a small interactive **spend meter** that ticks
`MORE → ZERO → LESS`.

## Preview locally

No build step, no dependencies. Serve the repo root:

```sh
python3 -m http.server 4173
# open http://127.0.0.1:4173/
```

A local server (rather than opening `index.html` via `file://`) is needed so the self-hosted fonts load.

## Deploy

GitHub Pages is enabled on this repo as a **legacy build from `main` / root**, with HTTPS enforced.
The site is plain HTML, CSS and vanilla JS living at the repo root, so pushing to `main` is the deploy:

```sh
git push origin HEAD:main
```

Pages rebuilds automatically. Check the build:

```sh
gh api repos/0less-sh/0less-sh.github.io/pages/builds/latest
```

`.nojekyll` is present so Pages serves the folder as-is (no Jekyll processing).

## Stack

- **HTML / CSS / vanilla JS** — no framework, no bundler, no runtime dependencies, no trackers, no CDN calls.
- **Fonts** — [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) and
  [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono), self-hosted as latin-only
  variable woff2 files under `assets/fonts/` (SIL Open Font License 1.1, license texts alongside).
- **JS** is progressive enhancement only: everything on the page is readable, navigable and linked
  without it. The spend meter is a native `<input type="range">` (pointer, touch and keyboard);
  `prefers-reduced-motion` turns off the squeegee reveal, grain flicker and transitions.

## Files

```
index.html            the page (semantic HTML, complete without JS)
styles.css            all styling
script.js             spend meter + header/nav state
favicon.ico           multi-size icon
robots.txt, sitemap.xml
.nojekyll
assets/
  logo.png            official 0less logo source (transparent white wordmark + grain, 1024×1024)
  wordmark.png        transparent Øless wordmark cropped from logo.png
  mark.png            transparent Ø mark cropped from logo.png
  grain-light.png     screen-print speckle tile for green/ink surfaces
  grain-paper.png     paper grain tile
  og.png              1200×630 social card derived from the logo
  favicon-*.png, apple-touch-icon.png
  fonts/              Inter Tight + JetBrains Mono (woff2 + OFL texts)
```

## Brand notes

- Palette: forest green `#47704C` (from the logo), deep ink green `#0B1D13`, paper `#F3EFE2` and white.
- Everything is derived from `assets/logo.png`; no other logos or third-party marks are used.
- Org-level copy is about spending zero or less on solutions. Cloudflare is mentioned only as a
  factual detail inside the **badag** and **cffn** project entries.
- The site is static and intentionally lightweight (single page, local assets, ~250 KB of HTML/CSS/JS/fonts
  on first load, plus images loaded as needed).
