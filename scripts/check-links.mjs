/**
 * Every URL the site renders, checked in one place.
 *
 *   node scripts/check-links.mjs        (npm run check:links)
 *
 * Not part of `npm run build`: it needs the network, and a GitHub outage should
 * never be able to block a deploy. Run it before publishing, and after adding
 * any credential or repository link.
 *
 * Internal targets are checked against dist/ and public/ rather than over HTTP,
 * so this works without a server running.
 */
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { CREDENTIALS, SITE } from '../src/data/site.ts';
import { published } from '../src/data/projects.ts';

const root = new URL('../', import.meta.url);
const external = new Map();
const internal = new Map();

const add = (href, where) => {
  const map = href.startsWith('http') ? external : internal;
  if (!map.has(href)) map.set(href, []);
  map.get(href).push(where);
};

add(SITE.github, 'site.github');
add(SITE.linkedin, 'site.linkedin');
for (const c of CREDENTIALS) if (c.href) add(c.href, `credential: ${c.title}`);
for (const p of published) {
  add(`/projects/${p.slug}`, `route: ${p.slug}`);
  for (const r of p.resources ?? []) add(r.href, `${p.slug}: ${r.label}`);
}

/* ── internal ─────────────────────────────────────────────────────────────── */

const routes = new Set(
  readFileSync(new URL('dist/sitemap.txt', root), 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((u) => new URL(u).pathname.replace(/\/$/, '') || '/'),
);

const bad = [];
for (const [href, where] of internal) {
  const path = href.replace(/\/$/, '') || '/';
  const isFile = /\.[a-z0-9]+$/i.test(path);
  const ok = isFile
    ? existsSync(fileURLToPath(new URL(`public${path}`, root)))
    : routes.has(path);
  if (!ok) bad.push(`  ${href}  (${where.join(', ')})  ${isFile ? 'no such file in public/' : 'not a prerendered route'}`);
}

/* ── external ─────────────────────────────────────────────────────────────── */

// HEAD first, because it is cheap; several of these hosts answer 405 to it, so
// fall through to a GET before calling anything broken.
async function status(url) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const res = await fetch(url, { method, redirect: 'follow', signal: AbortSignal.timeout(20000) });
      if (res.ok) return res.status;
      if (method === 'GET') return res.status;
    } catch (err) {
      if (method === 'GET') return err.name === 'TimeoutError' ? 'timeout' : String(err.cause?.code ?? err.message);
    }
  }
  return 'unknown';
}

const results = await Promise.all(
  [...external.keys()].map(async (url) => [url, await status(url)]),
);

for (const [url, code] of results) {
  if (code !== 200) bad.push(`  ${code}  ${url}  (${external.get(url).join(', ')})`);
}

console.log(`checked ${internal.size} internal and ${external.size} external targets`);
if (bad.length) {
  console.error(`\n${bad.length} broken:\n${bad.join('\n')}`);
  process.exit(1);
}
console.log('all reachable');
