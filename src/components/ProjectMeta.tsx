import { CONTEXT_LABEL, DOMAIN_BADGE, DOMAIN_TONE, type Context, type Domain } from '../data/projects';
import s from './ProjectMeta.module.css';

/**
 * How the work came about. On every card and every case-study hero, because a
 * guided exercise and a paid engagement are not the same evidence and the
 * reader should never have to guess which one they are looking at.
 */
export function ContextChip({ context }: { context: Context }) {
  return (
    <span className={s.context} data-context={context}>
      {CONTEXT_LABEL[context]}
    </span>
  );
}

/**
 * Discipline badges. The dot carries the colour and the label carries the
 * meaning: six domains share the three categorical hues tokens.css has already
 * contrast-checked, so a card with two badges from the same family reads as
 * one family rather than as a second, unvalidated colour.
 */
export function DomainBadges({ domains, max = 3 }: { domains: Domain[]; max?: number }) {
  return (
    <span className={s.badges}>
      {domains.slice(0, max).map((d) => (
        <span key={d} className={s.badge} data-tone={DOMAIN_TONE[d]}>
          <span className={s.dot} aria-hidden="true" />
          {DOMAIN_BADGE[d]}
        </span>
      ))}
    </span>
  );
}

/** Verified scope and result figures, as a label-over-value strip. */
export function MetricStrip({ metrics }: { metrics: Array<{ label: string; value: string }> }) {
  return (
    <dl className={s.metrics}>
      {metrics.map((m) => (
        <div key={m.label} className={s.metric}>
          <dt>{m.label}</dt>
          <dd>{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}
