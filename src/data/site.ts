// Central content + SEO data for the 0less site.
// Edit copy and project facts here; layout and components consume these.

export interface ProjectLink {
  label: string;
  href: string;
  /** Screen-reader suffix; "(opens in a new tab)" is appended at render time. */
  sr: string;
}

export interface Project {
  id: string;
  number: string;
  name: string;
  pitch: string;
  desc: string;
  line: string;
  tags: string[];
  links: ProjectLink[];
}

export interface MeterState {
  word: string;
  out: string;
  desc: string;
  speak: string;
  stop: string;
  stopLabel: string;
}

export interface Principle {
  num: string;
  title: string;
  text: string;
}

export const SITE = {
  name: '0less',
  readAs: 'Zeroless',
  url: 'https://0less-sh.github.io/',
  title: '0less — Zero or less is what you should spend for solutions',
  tagline: 'Zero or less is what you should spend for solutions.',
  description:
    '0less (read: Zeroless) builds solutions for as little as zero — less cost, less ceremony, fewer moving parts, nothing wasted. Projects: badag, cffn and raurus.',
  themeColor: '#47704c',
  ogImage: 'https://0less-sh.github.io/assets/og.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt:
    'The Øless wordmark on a grainy forest-green field with the tagline: Zero or less is what you should spend for solutions.',
  logoUrl: 'https://0less-sh.github.io/assets/favicon-512.png',
  github: 'https://github.com/0less-sh',
  sponsors: 'https://github.com/sponsors/RayhanHamada',
  donate: 'https://rayhanhamada.my.id/donate',
} as const;

export const PROJECTS: Project[] = [
  {
    id: 'badag',
    number: '01',
    name: 'badag',
    pitch: 'Strongly-typed DAG definitions for Cloudflare Workers.',
    desc: 'Define with a dialect. Run headlessly. Inspect in a dashboard.',
    line: 'The graph is data. Code is keyed by node.',
    tags: ['TypeScript', 'Cloudflare Workers', 'DAGs', 'Apache-2.0'],
    links: [
      { label: 'GitHub', href: 'https://github.com/0less-sh/badag', sr: ' — badag' },
      { label: 'Docs', href: 'https://0less-sh.github.io/badag/', sr: ' — badag documentation' },
    ],
  },
  {
    id: 'cffn',
    number: '02',
    name: 'cffn',
    pitch: 'Cloudflare state, without the class ceremony.',
    desc: 'A small, functional API over Workers, Durable Objects, and Workflows.',
    line: 'Plain objects in. Real Durable Objects and Workflows out.',
    tags: ['TypeScript', 'Durable Objects', 'Workflows', 'MIT'],
    links: [
      { label: 'GitHub', href: 'https://github.com/0less-sh/cffn', sr: ' — cffn' },
      { label: 'Docs', href: 'https://0less-sh.github.io/cffn/', sr: ' — cffn documentation' },
    ],
  },
  {
    id: 'raurus',
    number: '03',
    name: 'raurus',
    pitch: 'Framework-agnostic visual editing, built on UI SDK Web Components.',
    desc: 'In-page editable placeholders for real site content.',
    line: 'Owner drafts stay separate from published pages.',
    tags: ['TypeScript', 'Web Components', 'UI SDK', 'MIT'],
    links: [{ label: 'GitHub', href: 'https://github.com/0less-sh/raurus', sr: ' — raurus' }],
  },
];

/** Spend meter stops, in order: MORE -> ZERO -> LESS. Index 1 is the default (no JS) state. */
export const METER_STATES: MeterState[] = [
  {
    word: 'More',
    out: 'Spend: more',
    desc: 'More setup, more boilerplate, more moving parts to build and maintain.',
    speak: 'More cost',
    stop: 'More',
    stopLabel: 'more cost',
  },
  {
    word: 'Zero',
    out: 'Spend: zero',
    desc: 'No extra layers. Plain objects, plain data, nothing in the way.',
    speak: 'Zero cost',
    stop: 'Zero',
    stopLabel: 'zero cost',
  },
  {
    word: 'Less',
    out: 'Spend: less',
    desc: 'The cheapest part is the part you never build. Reuse what already runs.',
    speak: 'Zero or less',
    stop: 'Less',
    stopLabel: 'zero or less',
  },
];

export const PRINCIPLES: Principle[] = [
  {
    num: '01',
    title: 'Cut the ceremony.',
    text: 'Define graphs with a dialect. Describe state in plain objects. Let the plumbing stay boring. Every layer you add is something to build, run and maintain.',
  },
  {
    num: '02',
    title: 'Reuse what already runs.',
    text: 'Build on what is already there instead of rebuilding it. The cheapest component is the one you never write; the easiest layer to maintain is the one you skip.',
  },
  {
    num: '03',
    title: 'Keep it cheap to change.',
    text: 'A solution that costs more than the problem is not a solution. Plain data, a small surface, few dependencies: less to learn, less to maintain, less to replace. That is what zero or less means.',
  },
];

/** JSON-LD graph: WebSite, Organization, WebPage and the three-project ItemList. */
export function buildJsonLd() {
  const orgId = `${SITE.url}#organization`;
  const siteId = `${SITE.url}#website`;
  const pageId = `${SITE.url}#webpage`;
  const listId = `${SITE.url}#projects`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: SITE.name,
        alternateName: ['Øless', SITE.readAs],
        url: SITE.url,
        logo: {
          '@type': 'ImageObject',
          '@id': `${SITE.url}#logo`,
          url: SITE.logoUrl,
          width: 512,
          height: 512,
          caption: '0less — Ø mark in white on forest green',
        },
        slogan: SITE.tagline,
        description:
          '0less builds solutions for as little as zero. The cost of a solution should be less, or even zero: less ceremony, fewer moving parts, nothing wasted.',
        sameAs: [SITE.github],
      },
      {
        '@type': 'WebSite',
        '@id': siteId,
        url: SITE.url,
        name: SITE.name,
        alternateName: ['Øless', SITE.readAs],
        description: SITE.description,
        inLanguage: 'en',
        publisher: { '@id': orgId },
      },
      {
        '@type': 'WebPage',
        '@id': pageId,
        url: SITE.url,
        name: SITE.title,
        description: SITE.description,
        isPartOf: { '@id': siteId },
        about: { '@id': orgId },
        inLanguage: 'en',
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: SITE.ogImage,
          width: SITE.ogImageWidth,
          height: SITE.ogImageHeight,
          caption: SITE.ogImageAlt,
        },
        mainEntity: { '@id': listId },
      },
      {
        '@type': 'ItemList',
        '@id': listId,
        name: '0less projects',
        numberOfItems: PROJECTS.length,
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        itemListElement: PROJECTS.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: project.name,
          url: project.links[0]?.href ?? SITE.github,
          description: `${project.pitch} ${project.line}`,
        })),
      },
    ],
  };
}
