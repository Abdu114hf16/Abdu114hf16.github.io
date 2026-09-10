import d from './Diagrams.module.css';

/**
 * Reusable case-study diagrams.
 *
 * These draw structure, not data: a schema shape, a flow between stages, the
 * layout of an index. Nothing here invents a number, which is what makes them
 * safe to put on a page whose source data cannot be published.
 */

export interface Dim {
  label: string;
  note: string;
}

/** Fact table at the centre, up to four dimensions around it. */
export function StarSchema({ fact, grain, dims }: { fact: string; grain: string; dims: Dim[] }) {
  // Three satellites balance around the fact; four take the corners.
  const slots =
    dims.length === 3
      ? [{ x: 40, y: 18 }, { x: 430, y: 18 }, { x: 235, y: 196 }]
      : [{ x: 40, y: 18 }, { x: 430, y: 18 }, { x: 40, y: 196 }, { x: 430, y: 196 }];
  const titleId = `schema-${fact.replace(/\s+/g, '-').toLowerCase()}`;
  return (
    <svg viewBox="0 0 640 280" role="img" aria-labelledby={titleId}>
      <title id={titleId}>
        Star schema: a {fact} fact table, {grain}, joined to {dims.map((t) => t.label).join(', ')} dimensions.
      </title>
      {dims.slice(0, 4).map((t, i) => (
        <line key={t.label} className={d.link} x1={slots[i].x + 85} y1={slots[i].y + 33} x2={320} y2={140} />
      ))}
      <rect className={d.fact} x="235" y="108" width="170" height="64" rx="10" />
      <text className={d.factLabel} x="320" y="130">
        FACT
      </text>
      <text className={d.factName} x="320" y="150">
        {fact}
      </text>
      <text className={d.factNote} x="320" y="165">
        {grain}
      </text>
      {dims.slice(0, 4).map((t, i) => (
        <g key={t.label}>
          <rect className={d.dim} x={slots[i].x} y={slots[i].y} width="170" height="66" rx="10" />
          <text className={d.dimName} x={slots[i].x + 85} y={slots[i].y + 30}>
            {t.label}
          </text>
          <text className={d.dimNote} x={slots[i].x + 85} y={slots[i].y + 48}>
            {t.note}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Left-to-right stages, the last one highlighted as the output. */
export function Flow({ stages, alt }: { stages: Array<{ name: string; note: string }>; alt: string }) {
  const n = stages.length;
  const gap = 18;
  const w = (640 - gap * (n - 1) - 8) / n;
  const titleId = `flow-${stages.map((s) => s.name).join('-').replace(/\s+/g, '').toLowerCase()}`;
  return (
    <svg viewBox="0 0 640 108" role="img" aria-labelledby={titleId}>
      <title id={titleId}>{alt}</title>
      {stages.map((st, i) => {
        const x = 4 + i * (w + gap);
        const last = i === n - 1;
        return (
          <g key={st.name}>
            <rect className={last ? d.nodeAccent : d.nodeBox} x={x} y="20" width={w} height="60" rx="10" />
            <text className={d.nodeName} x={x + w / 2} y="46">
              {st.name}
            </text>
            <text className={d.nodeNote} x={x + w / 2} y="64">
              {st.note}
            </text>
            {i < n - 1 && (
              <>
                <line className={d.flowArrow} x1={x + w + 3} y1="50" x2={x + w + gap - 7} y2="50" />
                <path
                  className={d.flowHead}
                  d={`M${x + w + gap - 8} 46 l6 4 l-6 4 z`}
                />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Term to posting list, and the two set operations queries reduce to. */
export function InvertedIndex() {
  const rows = [
    { term: 'saudi', posts: '12, 88, 204, 991' },
    { term: 'energy', posts: '88, 204, 640' },
    { term: 'report', posts: '7, 204, 991' },
  ];
  return (
    <svg viewBox="0 0 640 210" role="img" aria-labelledby="idx-title">
      <title id="idx-title">
        An inverted index maps each term to the sorted list of documents containing it. An AND query intersects
        two lists, an OR query unions them.
      </title>
      <text className={d.barLabel} x="4" y="14">
        TERM
      </text>
      <text className={d.barLabel} x="150" y="14">
        POSTING LIST (DOCUMENT IDS)
      </text>
      {rows.map((r, i) => {
        const y = 26 + i * 42;
        return (
          <g key={r.term}>
            <rect className={d.nodeBox} x="4" y={y} width="130" height="32" rx="8" />
            <text className={d.nodeName} x="69" y={y + 21}>
              {r.term}
            </text>
            <line className={d.flowArrow} x1="138" y1={y + 16} x2="164" y2={y + 16} />
            <path className={d.flowHead} d={`M163 ${y + 12} l6 4 l-6 4 z`} />
            <rect className={d.nodeBox} x="174" y={y} width="462" height="32" rx="8" />
            <text className={d.barValue} x="192" y={y + 21}>
              {r.posts}
            </text>
          </g>
        );
      })}
      <line className={d.gridLine} x1="4" y1="164" x2="636" y2="164" />
      <text className={d.barLabel} x="4" y="184">
        saudi AND energy
      </text>
      <text className={d.barValue} x="150" y="184">
        intersection {'→'} 88, 204
      </text>
      <text className={d.barLabel} x="4" y="202">
        saudi OR energy
      </text>
      <text className={d.barValue} x="150" y="202">
        union {'→'} 12, 88, 204, 640, 991
      </text>
    </svg>
  );
}

/** Horizontal bars for a small set of comparable measured values. */
export function BarSet({
  alt,
  rows,
  max,
  suffix = '',
  highlight,
}: {
  alt: string;
  rows: Array<{ label: string; value: number; display?: string }>;
  max: number;
  suffix?: string;
  highlight?: number;
}) {
  const titleId = `bars-${rows.map((r) => r.label).join('-').replace(/\W+/g, '').toLowerCase()}`;
  const h = rows.length * 40 + 12;
  return (
    <svg viewBox={`0 0 640 ${h}`} role="img" aria-labelledby={titleId}>
      <title id={titleId}>{alt}</title>
      {rows.map((r, i) => {
        const y = i * 40 + 8;
        const w = Math.max(2, (r.value / max) * 380);
        return (
          <g key={r.label}>
            <text className={d.barLabel} x="4" y={y + 18}>
              {r.label}
            </text>
            <rect
              className={i === highlight ? d.bar : d.barMuted}
              x="180"
              y={y + 5}
              width={w}
              height="18"
              rx="4"
            />
            <text className={d.barValue} x={180 + w + 10} y={y + 19}>
              {r.display ?? `${r.value}${suffix}`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
