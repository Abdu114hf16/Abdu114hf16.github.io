/**
 * Browser verification for a built site.
 *
 *   npm run build && npm run preview      (in one terminal)
 *   npm run verify                        (in another)
 *   npm run verify -- http://localhost:4178
 *
 * Deliberately not part of `npm run build`. It needs a Chromium and a running
 * server, and neither belongs in the path between a commit and a deploy.
 *
 * What it checks, per route in the sitemap, in both themes:
 *   one h1, no console errors, no horizontal overflow at 320px,
 *   colour contrast against WCAG 2.2 AA, 24px minimum target size,
 *   images that have alt text, carry explicit dimensions, and actually finish
 *   loading after a real scroll, and a title and canonical that match src/data.
 * Plus native-browser printing of the web CV: a Reveal-wrapped section that
 * starts at opacity 0 would otherwise print blank. The website itself exposes
 * no PDF download or print controls.
 *
 * Screenshot capture is not used for any of this on purpose: Chromium's
 * --virtual-time-budget does not advance CSS transitions, so a scroll-revealed
 * section photographs blank and a count-up value photographs mid-animation.
 * Both look exactly like bugs and are not. Every assertion here reads the live
 * DOM instead.
 */
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { PAGES, SITE } from '../src/data/site.ts';
import { published, caseStudyTitle } from '../src/data/projects.ts';

const BASE = (process.argv[2] ?? 'http://localhost:4173').replace(/\/$/, '');
const PORT = 9444;

const CHROME =
  process.env.CHROME_PATH ??
  [
    `${process.env.HOME}/.cache/ms-playwright/chromium-1228/chrome-linux/chrome`,
    '/usr/bin/chromium',
    '/usr/bin/google-chrome',
  ].find((p) => existsSync(p));

if (!CHROME) {
  console.error('No Chromium found. Set CHROME_PATH, or run `npx playwright install chromium`.');
  process.exit(1);
}

/* Expected titles and descriptions, straight from the data the site renders. */
const EXPECTED = new Map();
for (const p of Object.values(PAGES)) EXPECTED.set(p.path, { title: p.title, description: p.description });
for (const p of published) {
  EXPECTED.set(`/projects/${p.slug}`, { title: caseStudyTitle(p), description: p.seoDescription });
}

/**
 * Known, accepted contrast exceptions. The PlayStation shape marks are
 * aria-hidden brand glyphs in PlayStation's own colours; repainting another
 * company's brand to pass a check on decorative text is the wrong trade.
 * Anything not listed here fails the run.
 */
const ACCEPTED_CONTRAST = new Set(['◯', '◻', '△', '✕']);

/* ── minimal CDP driver ───────────────────────────────────────────────────── */

/* Playwright's Chromium needs three libraries this machine has no root to
   install system-wide, so they were unpacked under ~/.local. Harmless
   everywhere else: the path is only prepended when it exists. */
const DEPS = `${process.env.HOME}/.local/chromium-deps/root/usr/lib/aarch64-linux-gnu`;
const env = existsSync(DEPS)
  ? { ...process.env, LD_LIBRARY_PATH: [DEPS, process.env.LD_LIBRARY_PATH].filter(Boolean).join(':') }
  : process.env;

const chrome = spawn(
  CHROME,
  ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
   `--remote-debugging-port=${PORT}`, '--user-data-dir=/tmp/verify-profile', 'about:blank'],
  { env, stdio: ['ignore', 'ignore', 'pipe'] },
);

let chromeErr = '';
chrome.stderr.on('data', (d) => { chromeErr += d; });

const pending = new Map();
let events = [];
let seq = 0;
let ws;

const send = (method, params = {}) =>
  new Promise((res, rej) => {
    const id = ++seq;
    pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });

async function evaluate(expression) {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? 'eval failed');
  return r.result.value;
}

async function connect() {
  let list;
  for (let i = 0; i < 60; i++) {
    try {
      list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      if (list.length) break;
    } catch { /* not listening yet */ }
    await new Promise((r) => setTimeout(r, 250));
  }
  const target = list?.find((t) => t.type === 'page');
  if (!target) {
    throw new Error(
      `Chromium never opened a debugging port at ${PORT}.\n` +
        `Tried: ${CHROME}\n${chromeErr.split('\n').slice(-6).join('\n')}`,
    );
  }
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) rej(new Error(JSON.stringify(msg.error)));
      else res(msg.result);
    } else if (msg.method) events.push(msg);
  };
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');
}

async function open(path, { width = 1280, height = 900, theme, wait = 1600 } = {}) {
  events = [];
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: BASE + path });
  await new Promise((r) => setTimeout(r, wait));
  if (theme) await evaluate(`document.documentElement.setAttribute('data-theme','${theme}')`);
  await new Promise((r) => setTimeout(r, 250));
}

const consoleErrors = () =>
  events.filter((e) => e.method === 'Log.entryAdded' && e.params.entry.level === 'error')
    .map((e) => e.params.entry.text);

/* ── the in-page audit ────────────────────────────────────────────────────── */

const AUDIT = `(async () => {
  // A real scroll, one viewport at a time, so lazy images get a chance to load
  // and every IntersectionObserver-driven section actually fires.
  const step = window.innerHeight * 0.8;
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise(r => setTimeout(r, 150));
  }
  await new Promise(r => setTimeout(r, 900));
  window.scrollTo(0, 0);
  await new Promise(r => setTimeout(r, 250));

  const srgb = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  const lum = ([r, g, b]) => 0.2126 * srgb(r) + 0.7152 * srgb(g) + 0.0722 * srgb(b);
  const parse = (s) => {
    const channels = (s.match(/-?[\\d.]+(?:e[-+]?\\d+)?/gi) || []).map(Number);
    // Chromium preserves CSS color-mix results as color(srgb 0..1), whereas
    // legacy rgb() uses 0..255. Normalize both before calculating luminance.
    return s.startsWith('color(srgb ')
      ? channels.map((value, index) => index < 3 ? value * 255 : value)
      : channels;
  };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const bgOf = (el) => {
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
      const p = parse(getComputedStyle(n).backgroundColor);
      if (p.length >= 3 && (p[3] === undefined || p[3] > 0.5)) return p.slice(0, 3);
    }
    return parse(getComputedStyle(document.body).backgroundColor).slice(0, 3);
  };

  const out = { contrast: [], noAlt: [], noDims: [], unloaded: [], smallTap: [], h1: 0, overflow: 0,
                title: document.title, canonical: document.querySelector('link[rel=canonical]')?.href ?? '',
                description: document.querySelector('meta[name=description]')?.content ?? '' };

  out.h1 = document.querySelectorAll('h1').length;
  out.overflow = Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth);

  for (const img of document.images) {
    const r = img.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    if (img.getAttribute('alt') === null) out.noAlt.push(img.src);
    if (!img.getAttribute('width') || !img.getAttribute('height')) out.noDims.push(img.src);
    if (!img.complete || img.naturalWidth === 0) out.unloaded.push(img.src);
  }

  for (const el of document.querySelectorAll('a, button, [role=button]')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    // WCAG 2.2 exempts a target sized by the line-height of surrounding text,
    // which is what an inline link inside a paragraph is.
    const inline = el.parentElement && /^(P|LI|DD|SPAN)$/.test(el.parentElement.tagName)
      && el.parentElement.textContent.trim().length > el.textContent.trim().length + 12;
    if (!inline && (r.width < 24 || r.height < 24)) {
      out.smallTap.push({ text: (el.innerText || el.getAttribute('aria-label') || '').slice(0, 30),
                          w: Math.round(r.width), h: Math.round(r.height) });
    }
  }

  const seen = new Set();
  for (const el of document.querySelectorAll('body *')) {
    const text = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join('');
    if (!text) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || Number(cs.opacity) < 0.6) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const size = parseFloat(cs.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(cs.fontWeight) >= 700);
    const need = large ? 3 : 4.5;
    const got = ratio(parse(cs.color).slice(0, 3), bgOf(el));
    const key = cs.color + '|' + Math.round(size) + '|' + text.slice(0, 8);
    if (got < need && !seen.has(key)) {
      seen.add(key);
      out.contrast.push({ text: text.slice(0, 40), size: Math.round(size * 10) / 10, ratio: Math.round(got * 100) / 100, need });
    }
  }
  return JSON.stringify(out);
})()`;

/* ── run ──────────────────────────────────────────────────────────────────── */

const failures = [];
const fail = (where, what) => failures.push(`${where}: ${what}`);

try {
  await connect();

  const sitemap = await (await fetch(`${BASE}/sitemap.txt`)).text();
  const routes = sitemap.trim().split('\n').map((u) => new URL(u).pathname.replace(/(.)\/$/, '$1'));

  for (const theme of ['dark', 'light']) {
    for (const route of routes) {
      await open(route, { theme });
      const r = JSON.parse(await evaluate(AUDIT));
      const at = `${route} [${theme}]`;

      if (r.h1 !== 1) fail(at, `${r.h1} h1 elements, expected exactly 1`);
      if (r.overflow > 0) fail(at, `${r.overflow}px of horizontal overflow`);
      for (const e of consoleErrors()) fail(at, `console error: ${e}`);
      for (const s of r.noAlt) fail(at, `image with no alt attribute: ${s}`);
      for (const s of r.noDims) fail(at, `image with no width/height: ${s}`);
      for (const s of r.unloaded) fail(at, `image never loaded after a real scroll: ${s}`);
      for (const t of r.smallTap) fail(at, `target ${t.w}x${t.h} under 24px: "${t.text}"`);
      for (const c of r.contrast) {
        if (ACCEPTED_CONTRAST.has(c.text.trim())) continue;
        fail(at, `contrast ${c.ratio}:1 needs ${c.need}:1 at ${c.size}px: "${c.text}"`);
      }

      const want = EXPECTED.get(route);
      if (want) {
        if (r.title !== want.title) fail(at, `title is "${r.title}", data says "${want.title}"`);
        if (r.description !== want.description) fail(at, 'meta description does not match src/data');
        const expectUrl = `${SITE.origin}${route === '/' ? '/' : `${route}/`}`;
        if (r.canonical !== expectUrl) fail(at, `canonical is "${r.canonical}", expected "${expectUrl}"`);
      }
    }
  }

  // 320px is the narrowest width the site promises to work at.
  for (const route of routes) {
    await open(route, { width: 320, height: 700, wait: 1400 });
    const ov = await evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth');
    if (ov > 0) fail(`${route} [320px]`, `${ov}px of horizontal overflow`);
  }

  // Native browser printing should remain readable without on-page controls.
  await open('/cv', { wait: 1600 });
  await send('Emulation.setEmulatedMedia', { media: 'print' });
  await new Promise((r) => setTimeout(r, 400));
  const print = JSON.parse(await evaluate(`JSON.stringify({
    blank: [...document.querySelectorAll('.reveal')].filter(r => Number(getComputedStyle(r).opacity) < 0.9).length,
    sections: document.querySelectorAll('h2').length,
    navHidden: getComputedStyle(document.querySelector('header')).display === 'none',
  })`));
  if (print.blank > 0) fail('/cv [print]', `${print.blank} section(s) would print blank`);
  if (print.sections < 6) fail('/cv [print]', `only ${print.sections} sections on paper`);
  if (!print.navHidden) fail('/cv [print]', 'the navigation prints');

  console.log(`verified ${routes.length} routes in 2 themes, a 320px sweep, and the CV print path`);
} finally {
  try { ws?.close(); } catch { /* already closed */ }
  chrome.kill('SIGKILL');
}

if (failures.length) {
  console.error(`\n${failures.length} failure(s):\n  ${failures.join('\n  ')}`);
  process.exit(1);
}
console.log('no failures');
