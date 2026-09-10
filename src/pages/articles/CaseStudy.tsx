import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, ExternalLink, FileText, LayoutDashboard, Database } from 'lucide-react';
import { GithubIcon } from '../../components/BrandIcons';
import { ContextChip, DomainBadges, MetricStrip } from '../../components/ProjectMeta';
import { bySlug, caseStudyTitle, type Resource } from '../../data/projects';
import { pendingFor } from '../../data/pendingAssets';
import { pageTitle } from '../../data/site';
import { useSeo } from '../../hooks/useSeo';
import NotFound from '../NotFound';
import s from './ArticleLayout.module.css';

/**
 * The shared case-study shell.
 *
 * Everything in the hero comes from src/data/projects.ts: the canonical title,
 * how the work came about, its domains, its verified figures and its links. A
 * case study therefore cannot claim a metric its card does not, and a
 * repository URL is written once for both.
 *
 * `headline` exists for the write-ups that open on an editorial question
 * rather than the project's name. The canonical name still appears above it,
 * in the breadcrumb, and in every piece of metadata.
 */
export default function CaseStudy({
  slug,
  headline,
  hero,
  children,
}: {
  slug: string;
  headline?: string;
  /** Banner capture, where a real one exists. Never a generated illustration. */
  hero?: { src: string; alt: string; w: number; h: number };
  children: ReactNode;
}) {
  const p = bySlug(slug);
  useSeo(p ? caseStudyTitle(p) : pageTitle('Case study'), p?.seoDescription ?? '');

  if (!p) return <NotFound />;

  return (
    <main id="main" tabIndex={-1} className="wrap">
      <article className={s.article}>
        <p className={s.backRow}>
          <Link className={s.back} to="/projects" aria-label="Back to Projects" title="Back to Projects">
            <ArrowLeft size={18} aria-hidden="true" /> projects
          </Link>
          {headline && <span className={s.canonical}>{p.title}</span>}
        </p>
        <div className={s.heroMeta}>
          <ContextChip context={p.context} />
          <DomainBadges domains={p.domains} />
        </div>
        <h1>{headline ?? p.title}</h1>
        <p className={s.lede}>{p.outcome}</p>
        {p.metrics.length > 0 && (
          <div className={s.heroMetrics}>
            <MetricStrip metrics={p.metrics} />
          </div>
        )}
        {p.resources && p.resources.length > 0 && <Resources items={p.resources} />}
        {hero && (
          <img
            className={s.hero}
            src={hero.src}
            alt={hero.alt}
            width={hero.w}
            height={hero.h}
            fetchPriority="high"
            decoding="async"
          />
        )}
        {children}
      </article>
    </main>
  );
}

/* ── shared pieces ─────────────────────────────────────────────────────── */

export function Section({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className={s.section}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** Summary in four moves: problem, approach, result, limitation. */
export function Summary({
  problem,
  approach,
  result,
  limitation,
}: {
  problem: string;
  approach: string;
  result: string;
  limitation: string;
}) {
  const rows = [
    { term: 'Problem', value: problem },
    { term: 'Approach', value: approach },
    { term: 'Result', value: result },
    { term: 'Limitation', value: limitation },
  ];
  return (
    <dl className={s.summary}>
      {rows.map((r) => (
        <div key={r.term}>
          <dt>{r.term}</dt>
          <dd>{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The decision the work was meant to support, set apart from the prose. */
export function Question({ children }: { children: ReactNode }) {
  return (
    <p className={s.question}>
      <span className={s.questionLabel}>the question</span>
      {children}
    </p>
  );
}

/** Process, in order. Shows what was done, not which packages were imported. */
export function Steps({ items }: { items: string[] }) {
  return (
    <ol className={s.steps}>
      {items.map((it) => (
        <li key={it.slice(0, 32)}>{it}</li>
      ))}
    </ol>
  );
}

/**
 * A decision-relevant finding, with the measurement kept separate from what it
 * is taken to mean. The split is the point: one of those two things is data
 * and the other is a judgement, and a reader is entitled to disagree with the
 * second without doubting the first.
 */
export function Finding({ n, observed, meaning }: { n: number; observed: string; meaning: string }) {
  return (
    <div className={s.finding}>
      <span className={s.findingN} aria-hidden="true">
        {String(n).padStart(2, '0')}
      </span>
      <div>
        <p className={s.observed}>
          <span className={s.findingTag}>observed</span>
          {observed}
        </p>
        <p className={s.meaning}>
          <span className={s.findingTag}>read as</span>
          {meaning}
        </p>
      </div>
    </div>
  );
}

/** What the evidence supports, and what it does not. */
export function Limits({ items, title = 'Limitations and responsible use' }: { items: string[]; title?: string }) {
  return (
    <section className={s.limits}>
      <h2 className={s.limitsTitle}>{title}</h2>
      <ul>
        {items.map((it) => (
          <li key={it.slice(0, 32)}>{it}</li>
        ))}
      </ul>
    </section>
  );
}

/** A standing caution that belongs beside the content, not in a footnote. */
export function Note({ children }: { children: ReactNode }) {
  return <p className={s.note}>{children}</p>;
}

export function CompareTable({
  caption,
  head,
  rows,
  highlight,
}: {
  caption: string;
  head: string[];
  rows: string[][];
  /** Index of the row the write-up argues for. */
  highlight?: number;
}) {
  return (
    <div className={s.tableWrap}>
      <table className={s.table}>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={h} scope="col" className={i === 0 ? undefined : s.num}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={r[0]} className={ri === highlight ? s.pick : undefined}>
              {r.map((cell, ci) =>
                ci === 0 ? (
                  <th key={cell} scope="row">
                    {cell}
                    {ri === highlight && <span className="sr-only"> (selected)</span>}
                  </th>
                ) : (
                  <td key={`${r[0]}-${head[ci]}`} className={s.num}>
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TechStack({ items }: { items: string[] }) {
  return (
    <ul className={s.stack}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

/** A numbered business question: the numbering is real content here. */
export function Bq({ n, q, children }: { n: number; q: string; children: ReactNode }) {
  return (
    <div className={s.bq}>
      <p className={s.bqQ}>
        <span className={s.bqN}>Q{n}</span> {q}
      </p>
      {children}
    </div>
  );
}

/** Image plus the sentence that says what to look at. */
export function Figure({
  src,
  alt,
  w,
  h,
  caption,
}: {
  src: string;
  alt: string;
  w: number;
  h: number;
  caption: string;
}) {
  return (
    <figure className={s.figure}>
      <img className={s.shot} src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** Inline diagram plus its caption and, where a picture carries data, a text
    equivalent for anyone who cannot see it. */
export function DiagramFigure({
  caption,
  children,
  alt,
}: {
  caption: string;
  children: ReactNode;
  alt?: string;
}) {
  return (
    <figure className={s.figure}>
      <div className={s.diagram}>{children}</div>
      {alt && <p className="sr-only">{alt}</p>}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/**
 * A reserved slot for a figure that does not exist yet.
 *
 * Renders in development only. `import.meta.env.DEV` is replaced with `false`
 * at build time and the whole body is dropped, so the production page has no
 * placeholder box, no empty frame and no "coming soon": it simply reads as a
 * write-up without that figure, which is what it is.
 *
 * In development it is the opposite: a loud, specific request, sitting exactly
 * where the image will go, describing the shot and what has to be blanked out
 * of it. `npm run report:assets` prints the same list from the same data.
 */
export function Pending({ id }: { id: string }) {
  if (!import.meta.env.DEV) return null;
  const a = pendingFor(id);
  if (!a) return null;
  // Global class names, styled by src/styles/dev.css, which main.tsx loads only
  // in development. A CSS module here would ship its rules to production even
  // though nothing there can ever match them.
  return (
    <aside className="dev-pending">
      <p className="dev-pending-head">
        asset pending <span className="dev-pending-id">{a.id}</span>
      </p>
      <p className="dev-pending-what">{a.what}</p>
      {a.spec && <p className="dev-pending-spec">{a.spec}</p>}
    </aside>
  );
}

export function SrcCard({ intro, children }: { intro: string; children: ReactNode }) {
  return (
    <div className={s.srcCard}>
      <p>{intro}</p>
      {children}
    </div>
  );
}

export function BtnRow({ children }: { children: ReactNode }) {
  return <div className={s.btnRow}>{children}</div>;
}

const BTN_ICON = {
  repo: GithubIcon,
  report: FileText,
  demo: ExternalLink,
  dashboard: LayoutDashboard,
  data: Database,
} as const;

export function ResourceLink({
  kind,
  href,
  children,
}: {
  kind: keyof typeof BTN_ICON;
  href: string;
  children: ReactNode;
}) {
  const Icon = BTN_ICON[kind];
  const external = href.startsWith('http') || href.endsWith('.pdf');
  return (
    <a
      className={`${s.btn} ${kind === 'repo' ? s.btnDark : ''}`}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      <Icon size={17} aria-hidden /> {children}
    </a>
  );
}

/** Resource buttons straight from the project record. */
export function Resources({ items }: { items: Resource[] }) {
  return (
    <div className={s.btnRow}>
      {items.map((r) =>
        r.href.startsWith('/') && !r.href.endsWith('.pdf') ? (
          <Link key={r.href} className={`${s.btn} ${s.btnDark}`} to={r.href}>
            <LayoutDashboard size={17} aria-hidden /> {r.label}
          </Link>
        ) : (
          <ResourceLink key={r.href} kind={r.kind} href={r.href}>
            {r.label}
          </ResourceLink>
        ),
      )}
    </div>
  );
}
