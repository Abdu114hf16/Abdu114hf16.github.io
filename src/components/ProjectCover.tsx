import { CONTEXT_LABEL, DOMAIN_BADGE, DOMAIN_TONE, type Project } from '../data/projects';
import s from './ProjectCover.module.css';

/**
 * The 16:9 cover a featured project carries on its card and at the head of its
 * case study.
 *
 * It is drawn, not photographed, because the honest alternative was nothing:
 * the real-estate model cannot be screenshotted at all, and inventing a chart
 * for the rest would put fabricated data on the most-shared surface of the
 * site. So the cover plots the one thing that is already verified, which is the
 * project's own metric record. Every string here comes from
 * src/data/projects.ts; the component has no content of its own.
 *
 * Inline SVG rather than an exported image: it reads the theme tokens so it is
 * correct in both themes, it stays sharp at any width, and it costs no request.
 */

/**
 * A dot field echoing the raw stage of the pipeline hero. Parked in the upper
 * right, which is the only region of the plate no text occupies: the eyebrow
 * ends above it, the display value sits left of it, and the metric rows below
 * run right to the margin.
 */
const DOTS: Array<[number, number]> = [];
for (let r = 0; r < 3; r++) {
  for (let c = 0; c < 7; c++) DOTS.push([424 + c * 28, 112 + r * 28]);
}

export default function ProjectCover({ project: p }: { project: Project }) {
  const [lead, ...rest] = p.metrics;
  const tone = DOMAIN_TONE[p.domains[0]];
  const eyebrow = `${CONTEXT_LABEL[p.context]} · ${p.domains.map((d) => DOMAIN_BADGE[d]).join(' · ')}`;

  // The alternative text has to carry the figures, because on a card they
  // appear nowhere else.
  const alt = `${p.shortTitle ?? p.title}. ${CONTEXT_LABEL[p.context]}. ${p.metrics
    .map((m) => `${m.label}: ${m.value}`)
    .join('. ')}.`;

  return (
    <div className={s.frame} data-tone={tone}>
      <svg className={s.svg} viewBox="0 0 640 360" role="img" aria-label={alt}>
        <rect className={s.bg} x="0" y="0" width="640" height="360" />
        {DOTS.map(([x, y]) => (
          <circle key={`${x}-${y}`} className={s.dot} cx={x} cy={y} r="2" />
        ))}

        <rect className={s.rule} x="40" y="44" width="48" height="4" rx="2" />
        <text className={s.eyebrow} x="40" y="80">
          {eyebrow}
        </text>

        {lead && (
          <>
            <text className={lead.value.length > 12 ? s.leadSm : s.lead} x="40" y="182">
              {lead.value}
            </text>
            <text className={s.leadLabel} x="40" y="212">
              {lead.label}
            </text>
          </>
        )}

        {rest.length > 0 && <line className={s.divider} x1="40" y1="242" x2="600" y2="242" />}
        {rest.map((m, i) => (
          <g key={m.label}>
            <text className={s.rowLabel} x="40" y={272 + i * 30}>
              {m.label}
            </text>
            <text className={s.rowValue} x="600" y={272 + i * 30}>
              {m.value}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
