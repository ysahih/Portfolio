'use client';

import { useMemo, useState } from 'react';
import type { Dictionary } from '../i18n/get-dictionary';
import { checkQuote } from '../lib/citations';

/* From Sentinel's sample corpus: packs/it_ops/corpus/policy/POL-001 */
const SOURCE = `SEV1 and SEV2: **100 %** of the impact duration counts against the error budget. SEV3: **50 %** of the impact duration counts (degraded but available). SEV4: not counted.

Above **100 %** consumption, the SLO is **breached**. The owning team stops shipping new features on that service until the rolling 30-day budget is positive again.

Planned maintenance announced 7 days in advance is excluded.`;

export default function CitationCheck({ t }: { t: Dictionary['sentinel']['demo'] }) {
  const [quote, setQuote] = useState(t.presets[2].text);
  const verdict = useMemo(() => checkQuote(quote, SOURCE), [quote]);

  const marked = [];
  let at = 0;
  const clean = (s: string) => s.replace(/\*\*/g, '').replace(/ %/g, '\u00a0%');
  verdict.ranges.forEach(([from, to], i) => {
    marked.push(clean(SOURCE.slice(at, from)), <mark key={i}>{clean(SOURCE.slice(from, to))}</mark>);
    at = to;
  });
  marked.push(clean(SOURCE.slice(at)));

  return (
    <div className="demo">
      <h4>{t.source}</h4>
      <p className="source" lang="en">{marked}</p>
      <label htmlFor="quote">{t.quote}</label>
      <textarea id="quote" lang="en" rows={2} value={quote} onChange={(e) => setQuote(e.target.value)} spellCheck={false} />
      <div className="row presets">
        {t.presets.map((p) => (
          <button key={p.label} type="button" className="btn small" aria-pressed={quote === p.text} onClick={() => setQuote(p.text)}>{p.label}</button>
        ))}
      </div>
      <p className={`verdict ${verdict.ok ? 'pass' : 'fail'}`} role="status">
        {verdict.ok ? t.ok : verdict.reason === 'short' ? t.short : <>{t.missing} <q lang="en">{verdict.part}</q></>}
      </p>
      <p className="fine">{t.port}</p>
    </div>
  );
}
