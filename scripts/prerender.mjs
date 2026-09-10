/**
 * Emits a real HTML file per route, so GitHub Pages serves deep links with a
 * genuine HTTP 200 and social crawlers see per-page metadata.
 *
 *   node scripts/prerender.mjs      (runs automatically as part of `npm run build`)
 *
 * The problem this solves: Pages has no route rewriting, so a request for
 * /cv missed every file, Pages answered 404.html with a real 404 status, and an
 * inline script redirected to /?/cv. Humans never noticed. Machines did: every
 * deep link answered 404, and because useSeo runs client-side, every share of
 * any page rendered the homepage title and card.
 *
 * The route table is no longer written here. Node strips TypeScript types
 * natively, so this script imports src/data/site.ts and src/data/projects.ts
 * directly and derives the routes, the sitemap and the structured data from
 * the same objects the components render. A project cannot now be published on
 * a card and missing from the sitemap, or carry one description in a card and
 * a different one in its share preview.
 *
 * Deliberately NOT server-rendering the React tree. Writing per-route <head>
 * metadata around the same empty #root fixes the status codes and the share
 * cards with zero hydration risk. Full SSR would additionally serve content to
 * non-JS crawlers, and can be layered on later without redoing this.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { PAGES, SITE, EDUCATION } from '../src/data/site.ts';
import { published, caseStudyTitle, assertValidProjects } from '../src/data/projects.ts';
import { PENDING_ASSETS } from '../src/data/pendingAssets.ts';

const ORIGIN = SITE.origin;
const dist = new URL('../dist/', import.meta.url);
const root = new URL('../', import.meta.url);

assertValidProjects();

/* ── route table, derived ──────────────────────────────────────────────────
   Titles here are the same strings useSeo sets, because both sides import
   them. That is what stops the tab title from changing the moment React
   hydrates. */

const ROUTES = {};
for (const page of Object.values(PAGES)) {
  ROUTES[page.path] = { title: page.title, description: page.description };
}
for (const p of published) {
  ROUTES[`/projects/${p.slug}`] = {
    title: caseStudyTitle(p),
    description: p.seoDescription,
    project: p,
  };
}

/* ── drift guards: fail the build rather than ship a broken route ─────────── */

// A published project with no article component renders the 404 page. The
// registry is a flat literal map, so a substring check is enough to catch the
// slug that was added to the data and forgotten in the router.
const articleSrc = readFileSync(new URL('src/pages/articles/Article.tsx', root), 'utf8');
const unrouted = published.filter((p) => !articleSrc.includes(`'${p.slug}'`));
if (unrouted.length) {
  throw new Error(
    `published projects with no component in Article.tsx: ${unrouted.map((p) => p.slug).join(', ')}`,
  );
}

// Every pending image must have a slot reserved in a case study, and every
// reserved slot must name a real pending asset. Without this, deleting an entry
// once its image arrives would leave a slot pointing at nothing, and adding one
// would print a request in a report that no page is waiting for.
const articleSrcs = readdirSync(new URL('src/pages/articles/', root))
  .filter((f) => f.endsWith('.tsx'))
  .map((f) => readFileSync(new URL(`src/pages/articles/${f}`, root), 'utf8'))
  .join('\n');

const slotted = new Set([...articleSrcs.matchAll(/<Pending id="([^"]+)"/g)].map((m) => m[1]));
const wantSlot = PENDING_ASSETS.filter((a) => a.kind === 'image').map((a) => a.id);

const noSlot = wantSlot.filter((id) => !slotted.has(id));
const noAsset = [...slotted].filter((id) => !PENDING_ASSETS.some((a) => a.id === id));
if (noSlot.length || noAsset.length) {
  throw new Error(
    `pending assets and reserved slots disagree.\n  image assets with no <Pending> slot: ${noSlot.join(', ') || 'none'}\n  slots naming no asset: ${noAsset.join(', ') || 'none'}`,
  );
}

// index.html is what the dev server shows and what every route is built from,
// so its defaults have to agree with the data even though prerender rewrites
// them per route.
const indexSrc = readFileSync(new URL('index.html', root), 'utf8');
const htmlTitle = /<title>([^<]*)<\/title>/.exec(indexSrc)?.[1];
if (htmlTitle !== SITE.title.replace(/&/g, '&amp;')) {
  throw new Error(`index.html <title> is "${htmlTitle}", expected "${SITE.title}"`);
}

const assets = readdirSync(new URL('assets/', dist));

/* src/styles/fonts.css loads the latin subset only. That is safe exactly as
   long as nothing on the site needs a glyph outside it, and the failure mode is
   silent: the character still paints, just in whatever system face the stack
   falls through to. So check the built bundles, not the sources, because copy
   written as an HTML entity (&ge;, &#9651;) is only a real character after
   bundling. dist/data is out of scope on purpose: the dashboard sets its own
   'Segoe UI' stack, so its multilingual sample text never uses these faces. */
const LATIN_RANGE = [
  [0x0000, 0x00ff], [0x0131, 0x0131], [0x0152, 0x0153], [0x02bb, 0x02bc], [0x02c6, 0x02c6],
  [0x02da, 0x02da], [0x02dc, 0x02dc], [0x0304, 0x0304], [0x0308, 0x0308], [0x0329, 0x0329],
  [0x2000, 0x206f], [0x2074, 0x2074], [0x20ac, 0x20ac], [0x2122, 0x2122], [0x2191, 0x2191],
  [0x2193, 0x2193], [0x2212, 0x2212], [0x2215, 0x2215], [0xfeff, 0xfeff], [0xfffd, 0xfffd],
];

// Deliberate fallbacks: no subset of these three families carries any of them,
// so they rendered from a system font before the trim as well as after.
const FALLBACK_OK = new Set(['→', '≥', '◯', '◻', '△', '✕', '●']);

const inLatin = (cp) => LATIN_RANGE.some(([a, b]) => cp >= a && cp <= b);
const scanned = [
  ...assets.filter((f) => /\.(js|css)$/.test(f)).map((f) => new URL(`assets/${f}`, dist)),
  new URL('index.html', dist),
];

const strays = new Map();
for (const file of scanned) {
  for (const ch of readFileSync(file, 'utf8')) {
    const cp = ch.codePointAt(0);
    if (cp < 128 || inLatin(cp) || FALLBACK_OK.has(ch)) continue;
    if (!strays.has(ch)) strays.set(ch, new Set());
    strays.get(ch).add(file.pathname.split('/').pop());
  }
}
if (strays.size) {
  const detail = [...strays]
    .map(([ch, files]) => `  ${ch}  U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}  in ${[...files].join(', ')}`)
    .join('\n');
  throw new Error(
    `characters outside the latin subset the fonts ship:\n${detail}\n` +
      'Either reword, or widen the imports in src/styles/fonts.css, or add it to FALLBACK_OK if a system face is fine.',
  );
}

/* ── emit ──────────────────────────────────────────────────────────────────── */

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** JSON-LD payload, safe to sit inside a <script> element. */
const ld = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

/* Public professional data only. No phone number, no address beyond the city
   that is already on every page. */
const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  url: `${ORIGIN}/`,
  jobTitle: SITE.role,
  description: SITE.description,
  alumniOf: { '@type': 'CollegeOrUniversity', name: EDUCATION.school },
  homeLocation: { '@type': 'Place', name: SITE.location },
  knowsAbout: [
    'Data Science',
    'Business Intelligence',
    'Data Engineering',
    'Artificial Intelligence',
    'Machine Learning',
  ],
  sameAs: [SITE.github, SITE.linkedin],
};

const projectLd = (p) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: p.title,
  headline: p.title,
  description: p.seoDescription,
  url: `${ORIGIN}/projects/${p.slug}/`,
  about: p.domains.map((d) => d.replace(/-/g, ' ')),
  author: { '@type': 'Person', name: SITE.name, url: `${ORIGIN}/` },
  isAccessibleForFree: true,
});

/* ── font preloads ──────────────────────────────────────────────────────────
   The @font-face rules live in the bundled stylesheet, so without this the
   browser cannot even discover a font until that render-blocking CSS has been
   fetched and parsed. Injected here rather than written into index.html
   because Vite content-hashes the filenames.

   Only the display and body faces. IBM Plex Mono is left to normal discovery:
   it is two more files for two weights, and a longer preload list would
   compete with the hero portrait for the first connections. */
const CRITICAL_FONTS = [
  /^bricolage-grotesque-latin-wght-normal-[\w-]+\.woff2$/,
  /^instrument-sans-latin-wght-normal-[\w-]+\.woff2$/,
];

const preloads = CRITICAL_FONTS.map((re) => {
  const hit = assets.filter((f) => re.test(f));
  // A renamed or dropped subset would otherwise ship a preload for a file that
  // does not exist, which costs a request and warns in every console.
  if (hit.length !== 1) {
    throw new Error(`expected exactly 1 asset matching ${re}, found ${hit.length}: ${hit.join(', ')}`);
  }
  return `<link rel="preload" href="/assets/${hit[0]}" as="font" type="font/woff2" crossorigin />`;
}).join('\n    ');

const template = readFileSync(new URL('index.html', dist), 'utf8').replace(
  /(\s*)(<link rel="canonical")/,
  `$1${preloads}$1$2`,
);

/** Replace the content of a meta tag matched by its identifying attribute. */
function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`meta ${attr}="${key}" not found in template`);
  return html.replace(re, `$1${esc(value)}$2`);
}

const urls = [];
let written = 0;

for (const [route, { title, description, project }] of Object.entries(ROUTES)) {
  // Trailing slash on purpose: Pages serves these as directory indexes and
  // 301s /cv to /cv/, so the slash form is what actually answers 200. Pointing
  // canonical at the non-slash form would aim it at a redirect.
  const url = route === '/' ? `${ORIGIN}/` : `${ORIGIN}${route}/`;

  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${esc(url)}$2`);

  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'property', 'og:title', title);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'name', 'twitter:title', title);
  html = setMeta(html, 'name', 'twitter:description', description);

  const blocks = [route === '/' ? ld(personLd) : '', project ? ld(projectLd(project)) : '']
    .filter(Boolean)
    .join('\n    ');
  if (blocks) html = html.replace('</head>', `  ${blocks}\n  </head>`);

  const outDir = route === '/' ? dist : new URL(`.${route}/`, dist);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(new URL('index.html', outDir), html);
  urls.push(url);
  written++;
}

// Generated, not checked. A hand-maintained sitemap can disagree with the
// route table; one derived from it cannot.
writeFileSync(new URL('sitemap.txt', dist), `${urls.join('\n')}\n`);

console.log(`prerendered ${written} routes with per-page metadata, wrote sitemap.txt`);
