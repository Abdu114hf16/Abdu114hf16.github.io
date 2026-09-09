import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import { ContextChip, DomainBadges } from '../components/ProjectMeta';
import {
  CONTEXT_LABEL,
  DOMAIN_LABEL,
  TIER_BLURB,
  TIER_LABEL,
  byTier,
  published,
  type Context,
  type Domain,
  type Project,
  type ProjectTier,
} from '../data/projects';
import { PAGES } from '../data/site';
import { useSeo } from '../hooks/useSeo';
import s from './Projects.module.css';

type DomainFilter = Domain | 'all';
type ContextFilter = Context | 'all';

const DOMAIN_OPTS: DomainFilter[] = [
  'all',
  'data-science',
  'business-intelligence',
  'data-engineering',
  'ai-ml',
  'data-systems',
  'supporting-software',
];

const CONTEXT_OPTS: ContextFilter[] = ['all', 'professional', 'academic', 'independent', 'guided'];

const TIERS: ProjectTier[] = ['featured', 'supporting', 'archive'];

function Row({ project: p }: { project: Project }) {
  return (
    <Link className={s.row} to={`/projects/${p.slug}`}>
      <span className={s.main}>
        <span className={s.metaRow}>
          <ContextChip context={p.context} />
          <DomainBadges domains={p.domains} />
        </span>
        <h3 className={s.title}>{p.title}</h3>
        <span className={s.desc}>{p.summary}</span>
        <span className={s.tags}>
          {/* Four at most. A card is not a dependency manifest. */}
          {p.tags.slice(0, 4).map((t) => (
            <span key={t} className={s.tag}>
              {t}
            </span>
          ))}
        </span>
      </span>
      <ArrowRight className={s.arr} size={20} aria-hidden="true" />
    </Link>
  );
}

export default function Projects() {
  useSeo(PAGES.projects.title, PAGES.projects.description);
  const [domain, setDomain] = useState<DomainFilter>('all');
  const [context, setContext] = useState<ContextFilter>('all');

  // Derived during render: no effects, no duplicated state. A project carries
  // several domains, so this is a membership test rather than an equality one.
  const matches = (p: Project) =>
    (domain === 'all' || p.domains.includes(domain)) && (context === 'all' || p.context === context);

  const visible = published.filter(matches);
  const groups = TIERS.map((tier) => ({ tier, items: byTier(tier).filter(matches) })).filter(
    (g) => g.items.length > 0,
  );

  const where = [
    domain !== 'all' && `'${domain}' IN domains`,
    context !== 'all' && `context = '${context}'`,
  ].filter(Boolean);

  return (
    <main id="main" tabIndex={-1} className="wrap">
      <section className={s.head}>
        <p className="eyebrow">
          case studies <b>·</b> {published.length} entries
        </p>
        <h1>Projects</h1>
        <p className={s.lede}>
          A selected record of professional, academic, independent, and guided work across the data lifecycle.
          Each case study explains the problem, the approach, the evidence, and the limitations, not only the
          tools used.
        </p>
      </section>

      <section aria-label="Project filters">
        <div className={s.filters}>
          <div className={s.group} role="group" aria-label="Filter by domain">
            <span className={s.flabel}>Domain</span>
            {DOMAIN_OPTS.map((o) => (
              <button
                key={o}
                type="button"
                className={s.chip}
                aria-pressed={domain === o}
                onClick={() => setDomain(o)}
              >
                {o === 'all' ? 'All' : DOMAIN_LABEL[o]}
              </button>
            ))}
          </div>
          <div className={s.group} role="group" aria-label="Filter by context">
            <span className={s.flabel}>Context</span>
            {CONTEXT_OPTS.map((o) => (
              <button
                key={o}
                type="button"
                className={s.chip}
                aria-pressed={context === o}
                onClick={() => setContext(o)}
              >
                {o === 'all' ? 'All' : CONTEXT_LABEL[o]}
              </button>
            ))}
          </div>
        </div>

        {/* Signature: the filters compose a real, visible query. It is not the
            live region, because announcing a whole SQL statement on every chip
            press buries the one thing that changed. The count below is. */}
        <p className={s.query}>
          <span className={s.kw}>SELECT</span> * <span className={s.kw}>FROM</span> projects
          {where.length > 0 && (
            <>
              {' '}
              <span className={s.kw}>WHERE</span> {where.join(' AND ')}
            </>
          )}
          ;<span className={s.result}> &#8594; {visible.length} rows</span>
        </p>
        <p className="sr-only" aria-live="polite">
          Showing {visible.length} of {published.length} projects.
        </p>

        {groups.map(({ tier, items }) => (
          <section key={tier} className={s.tier} aria-labelledby={`tier-${tier}`}>
            <div className={s.tierHead}>
              <h2 id={`tier-${tier}`} className={s.tierTitle}>
                {TIER_LABEL[tier]}
              </h2>
              <p className={s.tierBlurb}>{TIER_BLURB[tier]}</p>
            </div>
            <div className={s.list}>
              {items.map((p, i) => (
                <Reveal key={p.slug} delay={Math.min(i * 40, 200)}>
                  <Row project={p} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        {visible.length === 0 && <p className={s.empty}>No projects match these filters.</p>}
      </section>

      <section className={s.note}>
        <p className="eyebrow">how to read these</p>
        <p>
          Every figure on these pages comes from the project's own notebook, report, or dashboard, and each
          case study says whether a result is a training, validation, or holdout number. Guided and team work
          is labelled as such, with my own contribution stated. Analytical and machine-learning write-ups end
          with their limitations. Where source data is confidential, the case study presents the process and
          the approved aggregate outcomes instead. <Link to="/contact">Ask me</Link> if anything needs more
          detail.
        </p>
      </section>
    </main>
  );
}
