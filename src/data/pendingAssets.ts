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
    what: 'The Portfolio Overview page of Real_Estate_Liquidity_Risk_Dashboard.pbix, sanitized.',
    spec: 'Open the .pbix, export or screenshot the "Portfolio Overview" page at 1400px or wider. Blank every SAR figure except the six already published here: SAR 1,374,180, SAR 6,771, SAR 3,973,445, 68.1%, 12 scenarios, 20 years. The report layout itself carries no client name, but the source workbook is titled with one, so check nothing in frame shows it.',
    blocks: 'The case study describes the dashboards it produced but cannot show one.',
  },
  {
    id: 're-scenarios',
    project: 'real-estate-liquidity-scenario-analysis',
    kind: 'image',
    what: 'The Scenario Analysis page of the same .pbix, sanitized.',
    spec: 'Same sanitisation. This is the page driven by Scenario_LoanTerm, so the 12 terms with their break-even year and properties-at-break-even are what matters; keep the 10-year and 9-year rows legible since they carry the finding.',
    blocks: 'The strongest finding in the study is currently a table rather than the artifact it came from.',
  },

  /* ── income and inflation ─────────────────────────────────────────────── */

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
    spec: 'Report.pdf in the repository already has these, on pages 10 to 13: home page in standard and night mode, the regions gallery, a region detail page, admin login, the admin dashboard, and the add and update content forms. Crop from there and I will wire them in, or re-capture if you would rather have them fresh. Blank any real credentials in the admin view.',
    blocks: 'An Arabic-first interface is described entirely in English prose.',
  },

  /* ── arabic ocr ───────────────────────────────────────────────────────── */
  {
    id: 'ksa-report-secrets',
    project: 'interactive-saudi-arabia-discovery',
    kind: 'fact',
    what: 'Decide how to redact the credentials and student ID in the public Report.pdf.',
    spec: 'Section 2.2 of that report lists a live admin username and password, and the cover page carries a student ID number. Making the repository private has been ruled out, which leaves replacing the file with a redacted copy. Removing it from the current tree is one commit; getting it out of the git history as well needs a force-push that rewrites published commits, so that half needs a separate yes. Redacting means rasterising the two affected pages, since a white box over live text is not redaction.',
    blocks: 'Nothing on the website. This is about the repository a recruiter may well open from it.',
  },
  {
    id: 'ocr-ui',
    project: 'arabic-numeral-ocr-speech',
    kind: 'image',
    what: 'The prototype interface with a number entered and the composed output ready to play.',
    spec: 'If you capture the image-upload path, use a photo you own and are willing to publish.',
    blocks: 'The prototype has no visual at all.',
  },

  /* ── facts, no slot ───────────────────────────────────────────────────── */

];

export const pendingFor = (id: string): PendingAsset | undefined =>
  PENDING_ASSETS.find((a) => a.id === id);
