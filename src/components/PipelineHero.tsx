import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { ArrowRight, Check, Play, RotateCcw } from 'lucide-react';
import { SAMPLE_RESULT, SAMPLE_ROWS } from '../data/pipelineDemo';
import s from './PipelineHero.module.css';

const LAYERS = [
  { name: 'Raw', label: 'CSV records', detail: 'Keep the source. Inspect the input before changing it.', code: 'raw.order_items', tone: 'raw' },
  { name: 'Validate', label: 'Quality gate', detail: 'Catch missing products and duplicate order-item keys.', code: 'check keys · reject duplicates', tone: 'quality' },
  { name: 'Serve', label: 'Trusted model', detail: 'Publish one row per order item, ready for analysis.', code: 'warehouse.fact_sales', tone: 'serve' },
] as const;

const CELLS = Array.from({ length: 24 }, (_, i) => i);

export default function PipelineHero() {
  const [active, setActive] = useState(0);
  const [state, setState] = useState<'idle' | 'running' | 'done'>('idle');
  const scene = useRef<HTMLDivElement>(null);
  const layer = LAYERS[active];

  useEffect(() => {
    if (state !== 'running') return;
    const timers = [
      window.setTimeout(() => setActive(1), 550),
      window.setTimeout(() => setActive(2), 1150),
      window.setTimeout(() => setState('done'), 1600),
    ];
    return () => timers.forEach(window.clearTimeout);
  }, [state]);

  function run() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActive(2);
      setState('done');
    } else {
      setActive(0);
      setState('running');
    }
  }

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    scene.current?.style.setProperty('--tilt', `${((event.clientX - bounds.left) / bounds.width - 0.5) * 9}deg`);
  }

  return (
    <div className={s.frame}>
      <div className={s.topline}>
        <span className={s.label}>Inside the pipeline</span>
        <span className={s.demo}>Interactive demo</span>
      </div>

      <div className={s.scene} onPointerMove={tilt} onPointerLeave={() => scene.current?.style.setProperty('--tilt', '0deg')}>
        <div className={s.orbit} aria-hidden="true" />
        <div ref={scene} className={s.stack}>
          {LAYERS.map((item, index) => (
            <button
              key={item.name}
              type="button"
              className={s.layer}
              data-tone={item.tone}
              data-active={active === index}
              style={{ '--level': index } as CSSProperties}
              aria-label={`Inspect ${item.name.toLowerCase()} layer`}
              aria-pressed={active === index}
              disabled={state === 'running'}
              onClick={() => setActive(index)}
            >
              <span className={s.layerName}>{item.name}</span>
              <span className={s.cells} aria-hidden="true">
                {CELLS.map((cell) => <span key={cell} data-cell={cell} />)}
              </span>
              <span className={s.layerIndex} aria-hidden="true">0{index + 1}</span>
            </button>
          ))}
        </div>
        <span className={s.sceneHint}>Click a layer to inspect</span>
      </div>

      <div className={s.stageNav} role="group" aria-label="Pipeline stages">
        {LAYERS.map((item, index) => (
          <button key={item.name} type="button" aria-pressed={active === index} disabled={state === 'running'} onClick={() => setActive(index)}>
            <span>0{index + 1}</span> {item.name}
            {index < 2 ? <ArrowRight size={13} aria-hidden="true" /> : <Check size={13} aria-hidden="true" />}
          </button>
        ))}
      </div>

      <div className={s.inspector}>
        <div className={s.detail} aria-live="polite" aria-atomic="true">
          <p className={s.detailTitle}>{layer.label}</p>
          <p className={s.description}>{layer.detail}</p>
          <code>{layer.code}</code>
        </div>
        <button type="button" className={s.run} onClick={run} disabled={state === 'running'}>
          {state === 'done' ? <RotateCcw size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          {state === 'running' ? 'Running…' : state === 'done' ? 'Run again' : 'Run sample'}
        </button>
      </div>

      <p className={s.result} role="status">
        {state === 'done' ? (
          <><Check size={14} aria-hidden="true" /> {SAMPLE_ROWS.length} in · {SAMPLE_RESULT.accepted.length} ready · {SAMPLE_RESULT.duplicates} duplicate · {SAMPLE_RESULT.incomplete} incomplete</>
        ) : state === 'running' ? (
          <>Processing {SAMPLE_ROWS.length} sample rows…</>
        ) : (
          <>Real validation logic. {SAMPLE_ROWS.length} synthetic rows. Try it.</>
        )}
      </p>
    </div>
  );
}
