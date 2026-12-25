import { pageTitle } from './site.ts';

/**
 * The project catalogue, and the single source of truth for anything that
 * describes a project anywhere: cards, filters, route metadata, the sitemap
 * and the Open Graph tags. scripts/prerender.mjs imports this file directly,
 * so a slug or a description cannot be right in one place and stale in
 * another.
 *
 * Ordering is editorial. `featuredRank` decides what a visitor sees first;
 * array position and publication date decide nothing.
 */

export type Domain =
  | 'data-science'
  | 'business-intelligence'
  | 'data-engineering'
  | 'ai-ml'
  | 'data-systems'
  | 'supporting-software';

/** How the work came about. Visible on every card and every case-study hero. */
export type Context = 'professional' | 'academic' | 'independent' | 'guided';

export type ProjectTier = 'featured' | 'supporting' | 'archive';

export type ResourceKind = 'repo' | 'report' | 'demo' | 'dashboard' | 'data';

export interface Resource {
  kind: ResourceKind;
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Used where the full title would wrap badly, e.g. a card or a breadcrumb. */
  shortTitle?: string;
  /** 25 to 35 words. What the work was, in one sentence. */
  summary: string;
  /** The decision the work was meant to support. */
  businessQuestion: string;
  /** One verified result or scope statement. */
  outcome: string;
  domains: Domain[];
  context: Context;
  tier: ProjectTier;
  /** Lower sorts first. `null` for anything outside the featured set. */
  featuredRank: number | null;
  /** Techniques and tools. Cards show at most four. */
  tags: string[];
  metrics: Array<{ label: string; value: string }>;
  resources?: Resource[];
  /** 'sanitized' means the underlying source data cannot be published. */
  confidentiality?: 'public' | 'sanitized';
  /** A draft is invisible: no card, no route, no sitemap entry. */
  status: 'published' | 'draft';
  /** 140 to 160 characters, unique per project. Feeds <meta> and Open Graph. */
  seoDescription: string;
}

/* ── vocabulary ─────────────────────────────────────────────────────────── */

/** Filter labels, spelled out. */
export const DOMAIN_LABEL: Record<Domain, string> = {
  'data-science': 'Data Science',
  'business-intelligence': 'BI & Analytics',
  'data-engineering': 'Data Engineering',
  'ai-ml': 'AI / Machine Learning',
  'data-systems': 'Data Systems',
  'supporting-software': 'Supporting Software Work',
};

/** Card badges, where the row has to stay on one line. */
export const DOMAIN_BADGE: Record<Domain, string> = {
  'data-science': 'Data Science',
  'business-intelligence': 'BI & Analytics',
  'data-engineering': 'Data Engineering',
  'ai-ml': 'AI / ML',
  'data-systems': 'Data Systems',
  'supporting-software': 'Software',
};

/**
 * Six domains, three hues. tokens.css carries exactly three categorical
 * colours that have been contrast-checked in both themes, and a portfolio that
 * gives every discipline its own colour ends up saying nothing with any of
 * them. So the domains group into the three families the site already speaks:
 * modelling, data-and-decisions, systems.
 */
export const DOMAIN_TONE: Record<Domain, 'ml' | 'ba' | 'web'> = {
  'data-science': 'ml',
  'ai-ml': 'ml',
  'business-intelligence': 'ba',
  'data-engineering': 'ba',
  'data-systems': 'web',
  'supporting-software': 'web',
};

export const CONTEXT_LABEL: Record<Context, string> = {
  professional: 'Professional',
  academic: 'Academic',
  independent: 'Independent',
  guided: 'Guided',
};

export const TIER_LABEL: Record<ProjectTier, string> = {
  featured: 'Featured Case Studies',
  supporting: 'More Data & AI Work',
  archive: 'Technical Archive',
};

export const TIER_BLURB: Record<ProjectTier, string> = {
  featured: 'Data foundations first, followed by analytics and applied machine learning.',
  supporting: 'More analytical and machine-learning work.',
  archive: 'Earlier or less role-aligned work, kept available rather than hidden.',
};

/* ── catalogue ──────────────────────────────────────────────────────────── */

export const projects: Project[] = [
  {
    slug: 'olist-data-warehouse',
    title: 'Olist E-Commerce Data Warehouse',
    shortTitle: 'From CSVs to a sales warehouse',
    summary: 'Transformed 112,650+ sales records into a PostgreSQL star schema for reusable reporting.',
    businessQuestion: 'How can raw order data become a consistent, validated foundation for sales analysis?',
    outcome: 'Reduced query time by approximately 85% through indexing, with five documented quality checks passing.',
    domains: ['data-engineering', 'business-intelligence'],
    context: 'independent',
    tier: 'featured',
    featuredRank: 1,
    tags: ['PostgreSQL', 'SQL ETL', 'Star Schema', 'Data Quality', 'Indexing'],
    metrics: [
      { label: 'Sales records', value: '112,650+' },
      { label: 'Query-time reduction', value: '~85%' },
      { label: 'Quality checks passed', value: '5' },
    ],
    resources: [
      { kind: 'repo', label: 'View SQL and source', href: 'https://github.com/Abdu114hf16/olist-data-warehouse' },
    ],
    status: 'published',
    seoDescription: 'A PostgreSQL warehouse built from Olist CSVs: four dimensions, order-item grain, SQL ETL, five documented quality checks, indexing, and reporting views.',
  },
  {
    slug: 'real-estate-liquidity-scenario-analysis',
    title: 'Real Estate Liquidity & Financing Scenario Analysis',
    shortTitle: 'Real Estate Liquidity & Financing',
    summary:
      'Turned an inconsistent financial workbook into a governed model for liquidity and financing decisions.',
    businessQuestion:
      'Can rental income progressively replace salary-funded contributions while maintaining enough liquidity to support a multi-property growth strategy?',
    outcome:
      'Compared 12 financing scenarios across a 20-year outlook and exposed a break-even horizon beyond it.',
    domains: ['business-intelligence', 'data-engineering'],
    context: 'professional',
    tier: 'featured',
    featuredRank: 2,
    tags: ['Power BI', 'Dimensional Modeling', 'DAX', 'Scenario Analysis', 'Data Quality'],
    metrics: [
      { label: 'Modeled outlook', value: '20 years' },
      { label: 'Loan-term scenarios', value: '12' },
      { label: 'Final-year rent coverage', value: '68.1%' },
    ],
    confidentiality: 'sanitized',
    status: 'published',
    seoDescription:
      'How an inconsistently structured real-estate workbook became a governed Power BI model for 20-year liquidity, rent coverage and 12 financing scenarios.',
  },
  {
    slug: 'medical-cost-prediction',
    title: 'Medical Insurance Cost Prediction',
    summary:
      'Modeled annual medical costs and explained the drivers behind large pricing differences using interaction-aware regression and feature attribution.',
    businessQuestion:
      'Can an insurer price a premium accurately enough to cover expected cost, and still justify that price line by line to the customer who pays it?',
    outcome: 'Improved holdout R² from 0.81 to 0.91 and reduced RMSE from approximately $5,956 to $4,085.',
    domains: ['data-science', 'ai-ml'],
    context: 'independent',
    tier: 'featured',
    featuredRank: 5,
    tags: ['Python', 'Regression', 'Feature Interaction', 'Feature Attribution', 'scikit-learn'],
    metrics: [
      { label: 'Records', value: '1,338' },
      { label: 'Holdout R²', value: '0.91' },
      { label: 'Holdout RMSE', value: '$4,085' },
    ],
    resources: [
      {
        kind: 'repo',
        label: 'View repository',
        href: 'https://github.com/Abdu114hf16/medical-insurance-cost-prediction',
      },
    ],
    status: 'published',
    seoDescription:
      'Interaction-aware regression that lifted holdout R2 from 0.81 to 0.91 across 1,338 medical-cost records, with feature attribution behind every price.',
  },
  {
    slug: 'optimizing-donor-outreach',
    title: 'Optimizing Donor Outreach',
    summary:
      'Benchmarked precision-oriented classifiers for targeted outreach using income eligibility as a proxy for potential donor capacity.',
    businessQuestion:
      'How can an outreach team prioritize a smaller group of likely high-capacity prospects while avoiding the cost of sending the same campaign to everyone?',
    outcome: 'Selected and tuned a boosting model that reached 85.68% accuracy and a 0.7223 F0.5 score.',
    domains: ['data-science', 'ai-ml', 'business-intelligence'],
    context: 'guided',
    tier: 'featured',
    featuredRank: 6,
    tags: ['Python', 'Gradient Boosting', 'F-beta', 'Cross-Validation', 'scikit-learn'],
    metrics: [
      { label: 'Census records', value: '32K' },
      { label: 'Accuracy', value: '85.68%' },
      { label: 'F0.5 score', value: '0.7223' },
    ],
    resources: [
      { kind: 'repo', label: 'View repository', href: 'https://github.com/Abdu114hf16/Optimizing_Donors_Outreach' },
    ],
    status: 'published',
    seoDescription:
      'A precision-weighted classification study for donor outreach: 85.68% accuracy, 0.7223 F0.5, and an honest look at the limits of income-based targeting.',
  },
  {
    slug: 'income-inflation-purchasing-power',
    title: 'Income, Inflation & Purchasing Power',
    summary:
      'Integrated United States workforce, earnings, and inflation data into a dimensional BI model to distinguish nominal income growth from changes in purchasing power.',
    businessQuestion:
      'How do inflation and labor-market composition change the interpretation of income growth across time and sectors?',
    outcome:
      'Revealed that rising nominal income did not consistently protect purchasing power during higher-inflation periods.',
    domains: ['business-intelligence', 'data-engineering'],
    context: 'independent',
    tier: 'featured',
    featuredRank: 4,
    tags: ['Power BI', 'Star Schema', 'Power Query', 'DAX', 'FRED'],
    metrics: [
      { label: 'Peak inflation in data', value: '13.55%' },
      { label: 'Inflation coverage', value: '1960 to 2024' },
      { label: 'Industry snapshots', value: '1990, 2000, 2010, 2020' },
    ],
    resources: [
      {
        kind: 'repo',
        label: 'View repository',
        href: 'https://github.com/Abdu114hf16/MacroEconomic-Analysis-PowerBi',
      },
      {
        kind: 'data',
        label: 'FRED series FPCPITOTLZGUSA',
        href: 'https://fred.stlouisfed.org/series/FPCPITOTLZGUSA',
      },
    ],
    status: 'published',
    seoDescription:
      'A United States BI model separating nominal income growth from purchasing power, with annual inflation from 1960 to 2024 peaking at 13.55% in the data.',
  },
  {
    slug: 'playstation-disc-sentiment',
    title: 'PlayStation Disc Decision Sentiment',
    summary:
      'Classified multilingual public reactions to a PlayStation product decision and delivered an interactive dashboard for sentiment, language, and time-based exploration.',
    businessQuestion:
      'When a product decision provokes a public reaction, how negative is it really, and does that reading hold across languages and across the days that follow?',
    outcome: 'Scored 56,677 public reactions while making sampling and representativeness limitations explicit.',
    domains: ['ai-ml', 'business-intelligence'],
    context: 'independent',
    tier: 'featured',
    featuredRank: 7,
    tags: ['Multilingual NLP', 'Transformers', 'Python', 'Power BI'],
    metrics: [
      { label: 'Reactions scored', value: '56,677' },
      { label: 'Approach', value: 'Multilingual NLP' },
      { label: 'Output', value: 'Interactive dashboard' },
    ],
    resources: [
      { kind: 'dashboard', label: 'Open the dashboard', href: '/projects/playstation-disc-sentiment/dashboard' },
    ],
    status: 'published',
    seoDescription:
      'Multilingual transformer sentiment over 56,677 public reactions to the PlayStation disc decision, with an interactive dashboard and stated sampling limits.',
  },
  {
    slug: 'boolean-search-engine',
    title: 'Boolean Search Engine',
    summary: 'Built an inverted-index retrieval engine that supports AND and OR queries across a large news corpus.',
    businessQuestion:
      'How can a large document collection be structured once so repeated Boolean searches stay fast and predictable?',
    outcome:
      'Indexed 209,527 articles; observed test queries ran in under 100 µs after index construction.',
    domains: ['data-systems', 'data-engineering'],
    context: 'academic',
    tier: 'featured',
    featuredRank: 3,
    tags: ['Python', 'Inverted Index', 'Information Retrieval', 'Set Operations'],
    metrics: [
      { label: 'Articles indexed', value: '209,527' },
      { label: 'Unique terms', value: 'About 120K' },
      { label: 'Observed query time', value: 'Under 100 µs' },
    ],
    resources: [
      { kind: 'repo', label: 'View repository', href: 'https://github.com/Abdu114hf16/boolean-search-engine' },
      {
        kind: 'report',
        label: 'Project deck',
        href: 'https://github.com/Abdu114hf16/boolean-search-engine/blob/main/docs/project_deck.pptx',
      },
    ],
    status: 'published',
    seoDescription:
      'An inverted index over 209,527 news articles answering Boolean AND and OR queries in under 100 microseconds, with build and query timings measured apart.',
  },
  {
    slug: 'commercial-flights-delays',
    title: 'Commercial Flight Delay Analysis',
    summary:
      'Analyzed approximately 465,000 flight records in Power BI to identify delay patterns and support operational planning.',
    businessQuestion:
      'Which delays are predictable enough to plan around, and where does a dashboard stop being able to tell an operations team what to do?',
    outcome:
      'Separated recurring seasonal disruption from one-off anomalies across the 2021 New York departures, and set out where the forecasts stop being reliable.',
    domains: ['business-intelligence', 'data-science'],
    context: 'independent',
    tier: 'supporting',
    featuredRank: null,
    tags: ['Power BI', 'DAX', 'Time-Series', 'Anomaly Detection', 'Key Influencers'],
    metrics: [
      { label: 'Coverage', value: '2021, New York departures' },
      { label: 'Analysis modes', value: 'Descriptive, predictive, anomaly' },
      { label: 'Output', value: 'Decision-support dashboard' },
    ],
    resources: [
      { kind: 'report', label: 'Read the report (PDF)', href: '/docs/CFD_Report.pdf' },
      {
        kind: 'repo',
        label: 'View repository',
        href: 'https://github.com/Abdu114hf16/Commercial_Flights_Delays_Analysis',
      },
    ],
    status: 'published',
    seoDescription:
      'A Power BI dashboard on 2021 New York flight delays: seasonal disruption, delay drivers, passenger experience, and where the forecasts stop being reliable.',
  },
  {
    slug: 'sms-spam-model-comparison',
    title: 'SMS Spam Classification & Model Comparison',
    summary:
      'Compared four text-classification approaches on the same messages and retained the strongest balanced model at 98.9% accuracy and 0.956 F1.',
    businessQuestion:
      'Which classifier should a messaging filter actually ship, once you stop reading accuracy alone and start weighing a missed spam against a blocked friend?',
    outcome:
      'The probabilistic text classifier held the best precision and recall balance; the random forest reached perfect precision but missed far more spam.',
    domains: ['data-science', 'ai-ml'],
    context: 'independent',
    tier: 'supporting',
    featuredRank: null,
    tags: ['Python', 'Bag of Words', 'Naive Bayes', 'Ensembles', 'scikit-learn'],
    metrics: [
      { label: 'Messages', value: '5,572' },
      { label: 'Best accuracy', value: '98.9%' },
      { label: 'Best F1', value: '0.956' },
    ],
    resources: [
      {
        kind: 'repo',
        label: 'Phase 1 repository',
        href: 'https://github.com/Abdu114hf16/Naive_Bayes_SMS_Classifier',
      },
      { kind: 'repo', label: 'Phase 2 repository', href: 'https://github.com/Abdu114hf16/Ensemble_SMS_Classifier' },
    ],
    status: 'published',
    seoDescription:
      'Four text-classification approaches compared on 5,572 SMS messages, where the probabilistic model held the best precision and recall balance at 0.956 F1.',
  },
  {
    slug: 'handwritten-digit-recognition',
    title: 'Handwritten Digit Recognition',
    summary:
      'Trained a convolutional neural network for handwritten digit recognition and built an interactive drawing interface, reaching 99.04% test accuracy on MNIST.',
    businessQuestion:
      'What does a benchmark score actually promise once someone draws a digit by hand instead of loading one from the test set?',
    outcome:
      '99.04% test accuracy on MNIST, paired with a drawing interface that makes the gap between benchmark input and real input visible.',
    domains: ['ai-ml', 'data-science'],
    context: 'independent',
    tier: 'supporting',
    featuredRank: null,
    tags: ['Python', 'Convolutional Networks', 'Computer Vision', 'MNIST'],
    metrics: [
      { label: 'Test accuracy', value: '99.04%' },
      { label: 'Input', value: '28x28 grayscale' },
    ],
    resources: [
      {
        kind: 'repo',
        label: 'View repository',
        href: 'https://github.com/Abdu114hf16/Handwritten_digit_recognition',
      },
    ],
    status: 'published',
    seoDescription:
      'A convolutional network reaching 99.04% test accuracy on MNIST, plus a drawing interface showing where clean benchmark data stops matching real input.',
  },
  {
    slug: 'eventia',
    title: 'Eventia: Centralized Events Management Platform',
    shortTitle: 'Eventia',
    summary:
      'A graduation-project platform supporting event creation, licensing workflows, attendee engagement, messaging, analytics, and AI-assisted planning.',
    businessQuestion:
      'Can one platform carry an event from official licensing through to live analytics, for organizers, vendors, attendees and the authorities at once?',
    outcome:
      'A working platform covering the full event lifecycle, with the AI planner as one supporting feature rather than the product itself.',
    domains: ['supporting-software', 'data-engineering', 'ai-ml'],
    context: 'academic',
    tier: 'archive',
    featuredRank: null,
    tags: ['Django', 'Python', 'MySQL', 'Relational Design'],
    metrics: [{ label: 'Scope', value: 'Full event lifecycle' }],
    // The demo currently answers with a certificate issued for
    // *.pythonanywhere.com, so a browser stops the visitor on a security
    // warning first. Kept on the page by the owner's decision while the app
    // moves to a new host; scripts/check-links.mjs carries the matching
    // exception, and both should be removed together once it has moved.
    resources: [
      { kind: 'demo', label: 'Visit the live demo', href: 'https://www.eventia.software/' },
      { kind: 'repo', label: 'View repository', href: 'https://github.com/Abdu114hf16/Eventia_Software' },
      { kind: 'report', label: 'Read the report (PDF)', href: '/docs/Eventia_Report.pdf' },
    ],
    status: 'published',
    seoDescription:
      'A graduation-project events platform covering creation, licensing workflows, attendee engagement and analytics, with an AI planner as one supporting feature.',
  },
  {
    slug: 'interactive-saudi-arabia-discovery',
    title: 'Interactive Saudi Arabia Discovery Platform',
    shortTitle: 'Interactive Saudi Arabia Discovery',
    summary:
      'A responsive Arabic RTL platform for exploring Saudi regions and heritage, with search, media galleries, content-management workflows, and secure database access.',
    businessQuestion:
      'How should regional and cultural content be modeled so an Arabic-first audience can browse it and an editor can maintain it?',
    outcome:
      'A database-backed, right-to-left browsing experience with search, filtering, galleries and a full administrative CRUD workflow.',
    domains: ['supporting-software', 'data-engineering'],
    context: 'academic',
    tier: 'archive',
    featuredRank: null,
    tags: ['PHP', 'MySQL', 'Prepared Statements', 'RTL Arabic UI'],
    metrics: [{ label: 'Interface', value: 'Arabic, right-to-left' }],
    resources: [
      { kind: 'repo', label: 'View repository', href: 'https://github.com/Abdu114hf16/interactive-ksa-discovery' },
    ],
    status: 'published',
    seoDescription:
      'An Arabic-first, right-to-left platform for exploring Saudi regions and heritage, on a relational content model with search, galleries and admin CRUD.',
  },
  {
    slug: 'arabic-numeral-ocr-speech',
    title: 'Arabic Numeral OCR & Speech Prototype',
    shortTitle: 'Arabic Numeral OCR & Speech',
    summary:
      'An Arabic-interface prototype that accepts manual numbers or extracts numerals from uploaded images, then composes spoken-number audio for values up to 1,000,000.',
    businessQuestion:
      'Can a number be read aloud correctly in Arabic when it arrives as a photograph rather than as text a program can already parse?',
    outcome:
      'A working prototype for values up to 1,000,000. No recognition benchmark exists, so the image path is presented as untested.',
    domains: ['ai-ml', 'supporting-software'],
    context: 'independent',
    tier: 'archive',
    featuredRank: null,
    tags: ['Arabic RTL UI', 'OCR', 'Speech Composition', 'Prototype'],
    metrics: [
      { label: 'Supported range', value: '0 to 1,000,000' },
      { label: 'Recognition benchmark', value: 'None recorded' },
    ],
    resources: [
      { kind: 'repo', label: 'View repository', href: 'https://github.com/Abdu114hf16/ArabicOCR-NumToSpeech' },
    ],
    status: 'published',
    seoDescription:
      'An Arabic-interface prototype turning typed or image-extracted numerals into composed speech up to 1,000,000, with its external-backend limits stated.',
  },
];

/* ── selectors ──────────────────────────────────────────────────────────── */

const rank = (p: Project) => p.featuredRank ?? Number.MAX_SAFE_INTEGER;

/** Everything visible in production. A draft never reaches a card or a route. */
export const published: Project[] = projects.filter((p) => p.status === 'published');

export const byTier = (tier: ProjectTier): Project[] =>
  published.filter((p) => p.tier === tier).sort((a, b) => rank(a) - rank(b));

/** Three engineering-led examples keep the recruiter-facing page scannable. */
export const homeFeatured: Project[] = byTier('featured').slice(0, 3);

export const bySlug = (slug: string): Project | undefined => published.find((p) => p.slug === slug);

export const primaryRepo = (p: Project): Resource | undefined => p.resources?.find((r) => r.kind === 'repo');

/**
 * Build-time only, called from scripts/prerender.mjs: catches a typo'd slug or
 * a resource URL that is neither absolute nor a real site path before it can
 * ship as a dead button. Unreferenced by any component, so it is tree-shaken
 * out of the client bundle.
 */
export function assertValidProjects(): void {
  const seen = new Set<string>();
  for (const p of projects) {
    if (!/^[a-z0-9-]+$/.test(p.slug)) throw new Error(`invalid slug: ${p.slug}`);
    if (seen.has(p.slug)) throw new Error(`duplicate slug: ${p.slug}`);
    seen.add(p.slug);

    if (p.tier === 'featured' && p.featuredRank === null) {
      throw new Error(`${p.slug}: featured projects need a featuredRank`);
    }
    if (p.tier !== 'featured' && p.featuredRank !== null) {
      throw new Error(`${p.slug}: only featured projects may carry a featuredRank`);
    }
    const len = p.seoDescription.length;
    if (len < 120 || len > 165) {
      throw new Error(`${p.slug}: seoDescription is ${len} chars, wanted 120 to 165`);
    }
    for (const r of p.resources ?? []) {
      const ok = r.href.startsWith('https://') || r.href.startsWith('/');
      if (!ok) throw new Error(`${p.slug}: resource "${r.label}" is not an https or site-root URL`);
    }
  }

  const ranks = published.filter((p) => p.tier === 'featured').map((p) => p.featuredRank);
  if (new Set(ranks).size !== ranks.length) throw new Error('featuredRank values must be unique');
}

/** `{Project} Case Study | Abdullah Alshammari`, per the site title pattern. */
export const caseStudyTitle = (p: Project): string => pageTitle(`${p.shortTitle ?? p.title} Case Study`);
