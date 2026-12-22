'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Dictionary } from '../i18n/get-dictionary';
import { runRace, type Strategy } from '../lib/race';

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function WebhookRace({ t }: { t: Dictionary['billing']['demo'] }) {
  const [strategy, setStrategy] = useState<Strategy>('check-first');
  const [crash, setCrash] = useState(false);
  const [seed, setSeed] = useState(7);
  const [now, setNow] = useState(Infinity);
  const race = useMemo(() => runRace(strategy, { seed, crash }), [strategy, seed, crash]);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (still()) return;
    let raf = 0;
    const t0 = performance.now();
    const step = () => {
      const sim = ((performance.now() - t0) / 1500) * race.end;
      setNow(sim >= race.end ? Infinity : sim);
      if (sim < race.end) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [race]);

  const rewind = () => setNow(still() ? Infinity : 0);

  const done = now === Infinity;
  const count = race.lanes.filter((l) => l.outcome === 'processed' && l.end <= now).length;
  const pct = (ms: number) => `${(ms / race.end) * 100}%`;

  return (
    <div className="demo">
      <fieldset className="row">
        <legend>{t.strategy}</legend>
        {([['check-first', t.naive], ['insert-first', t.safe]] as const).map(([id, label]) => (
          <label key={id} className="btn small"><input type="radio" name="strategy" checked={strategy === id} onChange={() => { rewind(); setStrategy(id); }} />{label}</label>
        ))}
      </fieldset>
      <ol className="lanes" aria-label={t.chart}>
        {race.lanes.map((lane) => (
          <li key={lane.id}>
            <span className="lane-id"><span className="sr">{t.delivery} </span>{lane.id + 1}</span>
            <span className="track">
              {lane.segments.map((s) => s.from < now && (
                <i key={s.from} className={`seg ${s.kind} ${lane.outcome}`} style={{ left: pct(s.from), width: pct(Math.min(s.to, now) - s.from) }} />
              ))}
            </span>
            <span className={`outcome ${lane.outcome}`}>{lane.end <= now ? t[lane.outcome] : ''}</span>
          </li>
        ))}
      </ol>
      <ul className="legend">
        <li><i className="seg check" />{t.legend.check}</li>
        <li><i className="seg wait" />{t.legend.wait}</li>
        <li><i className="seg apply processed" />{t.legend.apply}</li>
      </ul>
      <p className={`verdict big ${done ? (race.invoices === 1 ? 'pass' : 'fail') : ''}`} role="status">
        <strong>{count}</strong> {done && (race.invoices === 1 ? t.one : t.many)}
      </p>
      <div className="row">
        <button type="button" className="btn solid" onClick={() => { rewind(); setSeed((s) => s + 1); }}>{t.run}</button>
        <label className="btn check"><input type="checkbox" checked={crash} onChange={(e) => { rewind(); setCrash(e.target.checked); }} />{t.crash}</label>
      </div>
    </div>
  );
}
