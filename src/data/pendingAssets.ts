/**
 * Everything the site is still waiting on from Abdullah.
 *
 * Two kinds live here. An `image` has a reserved slot in its case study, drawn
 * only when `import.meta.env.DEV` is true, so the development site doubles as a
 * visual checklist and production never shows a placeholder box. A `fact` has
 * no slot: it is something a sentence currently avoids claiming, or claims in a
 * deliberately narrow way, until it can be verified.
 *
 * `npm run report:assets` turns this file into the checklist to hand over, so
 * the request and the reserved slot cannot drift apart.
 *
 * Deleting an entry is what marks it done: the slot disappears from dev, and
 * the line disappears from the report.
 */

export interface PendingAsset {
  id: string;
  /** Project slug, or 'site' for anything not tied to one case study. */
  project: string;
  kind: 'image' | 'fact';
  /** What is needed, in the owner's terms. */
  what: string;
  /** How to produce it, including anything that has to be removed first. */
  spec?: string;
  /** What the page cannot say until this arrives. */
  blocks: string;
}

export const PENDING_ASSETS: PendingAsset[] = [
  /* ── real estate ──────────────────────────────────────────────────────── */
  {
    id: 're-overview',
    project: 'real-estate-liquidity-scenario-analysis',
    kind: 'image',
    what: 'Sanitized overview dashboard page: liquidity, portfolio growth and rent coverage.',
    spec: 'PNG or WebP, at least 1400px wide, 16:9 preferred. Blank or replace every real SAR figure except the aggregates already published on this page (20-year outlook, 12 scenarios, 68.1% coverage, SAR 1,374,180, SAR 6,771, SAR 3,973,445). Remove client names, property addresses, account identifiers and any slicer showing them.',
    blocks: 'The case study describes the dashboards it produced but cannot show one.',
  },
  {
    id: 're-scenarios',
    project: 'real-estate-liquidity-scenario-analysis',
    kind: 'image',
    what: 'Sanitized financing-scenario page showing the 12 loan-term scenarios side by side.',
    spec: 'Same sanitisation rules. The comparison between the 10-year and 9-year terms is the point, so keep those two rows legible.',
    blocks: 'The strongest finding in the study is currently a table rather than the artifact it came from.',
  },
  {
    id: 're-dq-log',
    project: 'real-estate-liquidity-scenario-analysis',
    kind: 'image',
    what: 'Data-quality log excerpt showing the three reconciliation differences.',
    spec: 'A cropped screenshot or a rebuilt table is fine. The three already-published values are SAR 12,683, SAR 72 and the 35-unit period-basis difference. Remove every other row.',
    blocks: 'The reconciliation is the most defensible part of the work and is described in prose only.',
  },

  /* ── income and inflation ─────────────────────────────────────────────── */
  {
    id: 'ii-overview',
    project: 'income-inflation-purchasing-power',
    kind: 'image',
    what: 'Overview dashboard page: nominal income against inflation across the period.',
    spec: 'PNG or WebP, at least 1400px wide. Public data, so nothing needs blanking.',
    blocks: 'The central claim, that nominal income rose while purchasing power did not, has no picture.',
  },
  {
    id: 'ii-sectors',
    project: 'income-inflation-purchasing-power',
    kind: 'image',
    what: 'Sector drill-down page, filtered to periods where inflation exceeded 4%.',
    spec: 'Should show the Utilities and Management result and the Government plus Healthcare workforce share.',
    blocks: 'Two of the three findings are unillustrated.',
  },

  /* ── donor outreach ───────────────────────────────────────────────────── */
  {
    id: 'do-skew',
    project: 'optimizing-donor-outreach',
    kind: 'image',
    what: 'The capital-gain and capital-loss distributions, before and after the log transform.',
    spec: 'Straight from the notebook. Two panels side by side is ideal.',
    blocks: 'The finding that preparation mattered more than model choice is asserted, not shown.',
  },

  /* ── boolean search ───────────────────────────────────────────────────── */
  {
    id: 'bs-timings',
    project: 'boolean-search-engine',
    kind: 'image',
    what: 'The measured timings: index build time and query time, as printed by the project.',
    spec: 'A terminal capture or the relevant report page. Must show the hardware or runtime context alongside the numbers.',
    blocks: 'The under-100-microseconds claim rests on a report the reader cannot see.',
  },
  {
    id: 'bs-report',
    project: 'boolean-search-engine',
    kind: 'fact',
    what: 'Permission to publish the project report or presentation, plus the file itself.',
    spec: 'If it is coursework with a shared mark, confirm the other authors are content before it goes public.',
    blocks: 'The case study has a repository link and no report link.',
  },

  /* ── sms ──────────────────────────────────────────────────────────────── */
  {
    id: 'sms-confusion',
    project: 'sms-spam-model-comparison',
    kind: 'image',
    what: 'Confusion matrices for the four classifiers on the same test split.',
    spec: 'One figure with four panels if the notebook produces it that way.',
    blocks: 'The recall collapse in the boosting model is drawn from the numbers rather than from the model output.',
  },

  /* ── digit recognition ────────────────────────────────────────────────── */
  {
    id: 'dr-interface',
    project: 'handwritten-digit-recognition',
    kind: 'image',
    what: 'The drawing interface mid-use: a hand-drawn digit and the prediction beside it.',
    spec: 'Include one confident prediction and, if you have one, a failure. The failure is the more interesting image.',
    blocks: 'The whole argument of the write-up is about what happens on drawn input, which is currently invisible.',
  },
  {
    id: 'dr-confusion',
    project: 'handwritten-digit-recognition',
    kind: 'image',
    what: 'Confusion matrix and per-class accuracy on the MNIST test split.',
    spec: 'Only if it reproduces from the notebook. Do not reconstruct it by hand.',
    blocks: '99.04% is a single number with no breakdown behind it.',
  },

  /* ── ksa discovery ────────────────────────────────────────────────────── */
  {
    id: 'ksa-ui',
    project: 'interactive-saudi-arabia-discovery',
    kind: 'image',
    what: 'Two screens: a region page and the admin content-management view.',
    spec: 'Arabic right-to-left layout, ideally in dark mode since the write-up mentions it. Blank any real credentials in the admin view.',
    blocks: 'An Arabic-first interface is described entirely in English prose.',
  },

  /* ── arabic ocr ───────────────────────────────────────────────────────── */
  {
    id: 'ocr-ui',
    project: 'arabic-numeral-ocr-speech',
    kind: 'image',
    what: 'The prototype interface with a number entered and the composed output ready to play.',
    spec: 'If you capture the image-upload path, use a photo you own and are willing to publish.',
    blocks: 'The prototype has no visual at all.',
  },

  /* ── facts, no slot ───────────────────────────────────────────────────── */
  {
    id: 'credential-links',
    project: 'site',
    kind: 'fact',
    what: 'Direct credential URLs for Google Advanced Data Analytics and McKinsey Forward.',
    spec: 'You sent two on 2026-09-10 and both resolve, but you then asked to hold them back until the direct links are settled. They are kept in a comment at the top of the CREDENTIALS list in src/data/site.ts, so saying the word puts them live.',
    blocks: 'Those two credentials render as cards with no external-link icon, which is deliberate: an icon is a promise that a link works.',
  },
  {
    id: 'eventia-host',
    project: 'eventia',
    kind: 'fact',
    what: 'Tell me when Eventia has moved hosts.',
    spec: 'Two things come out together: the waiver in scripts/check-links.mjs and the certificate sentence in the case study limitations.',
    blocks: 'Until then a visitor who clicks the demo meets a browser security warning first.',
  },
];

export const pendingFor = (id: string): PendingAsset | undefined =>
  PENDING_ASSETS.find((a) => a.id === id);
