/**
 * Generates the 1200x630 Open Graph / Twitter share card at public/img/og-card.png.
 *
 * Run with:  node scripts/make-og-card.mjs
 *
 * The card reuses the site's dark-theme tokens so a shared link previews as the
 * same object it points at. Type is set in generic families on purpose: the
 * brand webfonts are not installed in the rendering environment, so metrics are
 * chosen to stay safe under a wide fallback face.
 */
import sharp from 'sharp';
import { stat } from 'node:fs/promises';
import { SITE } from '../src/data/site.ts';

const W = 1200;
const H = 630;

// Tokens lifted from src/styles/tokens.css (dark theme).
const BG = '#0b1722';
const PANEL = '#102431';
const BORDER = '#29414c';
const TEXT = '#edf4f5';
const MUTED = '#a0b1bb';
const ACCENT = '#a3e0ed';
const CAT_BA = '#60b5cd';

// Portrait frame geometry (right side).
const PF = { x: 934, y: 66, w: 204, h: 260, pad: 6, r: 10 };
const PI = { x: PF.x + PF.pad, y: PF.y + PF.pad, w: PF.w - PF.pad * 2, h: PF.h - PF.pad * 2 };

// The pipeline motif from the hero, as five nodes ending in a decision. It
// replaces a sparkline whose twelve points were invented: a share card is the
// one image that travels without its caption, so nothing on it is allowed to
// be decorative data.
const nodes = [890, 950, 1010, 1070, 1130];

// Dot grid, echoing the RAW stage of the pipeline hero. Kept clear of text and tiles.
const dots = [];
for (let r = 0; r < 11; r++) {
  for (let c = 0; c < 27; c++) {
    const cx = 60 + c * 42;
    const cy = 90 + r * 42;
    const inTextBlock = cy < 330 && cx < 920;
    const inTiles = cy > 420 && cy < 590 && cx < 850;
    if (!inTextBlock && !inTiles) dots.push(`<circle cx="${cx}" cy="${cy}" r="1.6"/>`);
  }
}

const tile = (x, label, value) => `
  <rect x="${x}" y="440" width="240" height="126" rx="8" fill="${PANEL}" stroke="${BORDER}"/>
  <text x="${x + 22}" y="481" font-family="monospace" font-size="15" letter-spacing="2.2" fill="${MUTED}">${label}</text>
  <text x="${x + 22}" y="534" font-family="monospace" font-size="40" font-weight="600" fill="${TEXT}">${value}</text>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${BG}"/>

  <g fill="${BORDER}" opacity="0.5">${dots.join('')}</g>

  <rect x="72" y="74" width="56" height="4" rx="2" fill="${ACCENT}"/>

  <text x="72" y="128" font-family="monospace" font-size="18" letter-spacing="3.8" fill="${MUTED}">DATA ENGINEERING · RIYADH</text>

  <text x="72" y="212" font-family="sans-serif" font-size="60" font-weight="700" letter-spacing="-1.6" fill="${TEXT}">${SITE.name}</text>

  <text x="72" y="262" font-family="sans-serif" font-size="25" fill="${TEXT}">${SITE.disciplines}</text>

  <text x="72" y="304" font-family="sans-serif" font-size="21" fill="${MUTED}">Computer Science graduate · First-Class Honors · Riyadh</text>

  <rect x="${PF.x}" y="${PF.y}" width="${PF.w}" height="${PF.h}" rx="${PF.r}" fill="${PANEL}" stroke="${BORDER}" stroke-width="1.5"/>

  ${tile(72, 'SALES RECORDS', '112,650+')}
  ${tile(336, 'QUERY REDUCTION', '~85%')}
  ${tile(600, 'CHECKS PASSED', '5')}

  <line x1="${nodes[0]}" y1="503" x2="${nodes[nodes.length - 1]}" y2="503" stroke="${BORDER}" stroke-width="2"/>
  ${nodes
    .slice(0, -1)
    .map((x) => `<circle cx="${x}" cy="503" r="5" fill="${CAT_BA}"/>`)
    .join('')}
  <circle cx="${nodes[nodes.length - 1]}" cy="503" r="8" fill="${ACCENT}"/>
  <text x="1010" y="546" text-anchor="middle" font-family="monospace" font-size="15" letter-spacing="2" fill="${MUTED}">SOURCE TO DECISION</text>

  <circle cx="76" cy="600" r="5" fill="${CAT_BA}"/>
  <text x="92" y="606" font-family="monospace" font-size="20" letter-spacing="1.2" fill="${MUTED}">alshammari.dev</text>
</svg>`;

const out = new URL('../public/img/og-card.png', import.meta.url).pathname;

// Rounded-corner mask so the portrait matches the frame's inner radius.
const mask = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${PI.w}" height="${PI.h}"><rect width="${PI.w}" height="${PI.h}" rx="6" fill="#fff"/></svg>`,
);

const portrait = await sharp(new URL('../public/img/portrait.webp', import.meta.url).pathname)
  .resize(PI.w, PI.h, { fit: 'cover', position: 'top' })
  .composite([{ input: mask, blend: 'dest-in' }])
  .png()
  .toBuffer();

await sharp(Buffer.from(svg))
  .composite([{ input: portrait, left: PI.x, top: PI.y }])
  .png()
  .toFile(out);

const meta = await sharp(out).metadata();
const { size } = await stat(out);
console.log(`wrote ${out}, ${meta.width}x${meta.height}, ${(size / 1024).toFixed(1)} kB`);
