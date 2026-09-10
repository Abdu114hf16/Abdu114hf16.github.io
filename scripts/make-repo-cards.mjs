/**
 * Generates a 1280x640 social-preview card per linked repository.
 *
 *   npm run repo-cards        writes to dist-repo-cards/
 *
 * GitHub exposes no API for a repository's social preview: it is a web-UI
 * setting only. So this produces the images and the upload stays manual, at
 * Settings > General > Social preview on each repo.
 *
 * Cards reuse the site's dark tokens and pull their text from
 * src/data/projects.ts, so a repo card cannot claim a figure the case study
 * does not. Type is set in generic families because the brand webfonts are not
 * installed in the rendering environment.
 */
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';
import { bySlug } from '../src/data/projects.ts';
import { SITE } from '../src/data/site.ts';

const W = 1280;
const H = 640;

const BG = '#0a101e';
const PANEL = '#111a2c';
const BORDER = '#223052';
const TEXT = '#e9eef8';
const MUTED = '#8b98b4';
const ACCENT = '#f5b841';
const CAT = { ml: '#bf8412', ba: '#2aa0c4', web: '#8b6cf0' };

/** repo -> [case-study slug, headline shown on the card, hue] */
const REPOS = {
  'medical-insurance-cost-prediction': ['medical-cost-prediction', 'Medical Insurance Cost Prediction', 'ml'],
  Optimizing_Donors_Outreach: ['optimizing-donor-outreach', 'Optimizing Donor Outreach', 'ml'],
  'MacroEconomic-Analysis-PowerBi': ['income-inflation-purchasing-power', 'Income, Inflation & Purchasing Power', 'ba'],
  Commercial_Flights_Delays_Analysis: ['commercial-flights-delays', 'Commercial Flight Delay Analysis', 'ba'],
  Naive_Bayes_SMS_Classifier: ['sms-spam-model-comparison', 'SMS Spam Classifier, Phase 1', 'ml'],
  Ensemble_SMS_Classifier: ['sms-spam-model-comparison', 'SMS Spam Classifier, Phase 2', 'ml'],
  Handwritten_digit_recognition: ['handwritten-digit-recognition', 'Handwritten Digit Recognition', 'ml'],
  'boolean-search-engine': ['boolean-search-engine', 'Boolean Search Engine', 'web'],
  Eventia_Software: ['eventia', 'Eventia', 'web'],
  'interactive-ksa-discovery': ['interactive-saudi-arabia-discovery', 'Interactive Saudi Arabia Discovery', 'web'],
  'ArabicOCR-NumToSpeech': ['arabic-numeral-ocr-speech', 'Arabic Numeral OCR & Speech', 'ml'],
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Greedy wrap at an approximate advance width, since there is no text metric here. */
function wrap(text, max) {
  const out = [];
  let line = '';
  for (const word of text.split(' ')) {
    if ((line + ' ' + word).trim().length > max) { out.push(line.trim()); line = word; }
    else line += ` ${word}`;
  }
  if (line.trim()) out.push(line.trim());
  return out;
}

const outDir = new URL('../dist-repo-cards/', import.meta.url);
mkdirSync(outDir, { recursive: true });

const dots = [];
for (let r = 0; r < 4; r++) {
  for (let c = 0; c < 10; c++) dots.push(`<circle cx="${760 + c * 46}" cy="${404 + r * 46}" r="2"/>`);
}

let n = 0;
for (const [repo, [slug, headline, hue]] of Object.entries(REPOS)) {
  const p = bySlug(slug);
  if (!p) throw new Error(`${repo}: no published project for slug ${slug}`);

  const titleLines = wrap(headline, 26);
  const summaryLines = wrap(p.summary, 62).slice(0, 3);
  const metrics = p.metrics.slice(0, 3);

  const tile = (x, m) => `
    <rect x="${x}" y="452" width="${(1280 - 128 - 32) / 3}" height="108" rx="8" fill="${PANEL}" stroke="${BORDER}"/>
    <text x="${x + 20}" y="488" font-family="monospace" font-size="14" letter-spacing="1.6" fill="${MUTED}">${esc(m.label.toUpperCase()).slice(0, 26)}</text>
    <text x="${x + 20}" y="530" font-family="sans-serif" font-size="${m.value.length > 14 ? 20 : 30}" font-weight="600" fill="${TEXT}">${esc(m.value).slice(0, 30)}</text>`;

  const tileW = (1280 - 128 - 32) / 3;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${BG}"/>
  <g fill="${BORDER}" opacity="0.45">${dots.join('')}</g>
  <rect x="64" y="64" width="56" height="4" rx="2" fill="${CAT[hue]}"/>
  <text x="64" y="112" font-family="monospace" font-size="17" letter-spacing="3.4" fill="${MUTED}">${esc(p.context.toUpperCase())} &#183; ${esc(SITE.name.toUpperCase())}</text>
  ${titleLines.map((l, i) => `<text x="64" y="${186 + i * 54}" font-family="sans-serif" font-size="46" font-weight="700" letter-spacing="-1" fill="${TEXT}">${esc(l)}</text>`).join('\n  ')}
  ${summaryLines.map((l, i) => `<text x="64" y="${196 + titleLines.length * 54 + i * 32}" font-family="sans-serif" font-size="22" fill="${MUTED}">${esc(l)}</text>`).join('\n  ')}
  ${metrics.map((m, i) => tile(64 + i * (tileW + 16), m)).join('')}
  <circle cx="68" cy="600" r="5" fill="${CAT[hue]}"/>
  <text x="84" y="606" font-family="monospace" font-size="19" letter-spacing="1.2" fill="${MUTED}">alshammari.dev</text>
</svg>`;

  const file = new URL(`${repo}.png`, outDir);
  await sharp(Buffer.from(svg)).png().toFile(file.pathname);
  n++;
}

console.log(`wrote ${n} cards to dist-repo-cards/`);
console.log('Upload each at: https://github.com/Abdu114hf16/<repo>/settings  ->  Social preview');
