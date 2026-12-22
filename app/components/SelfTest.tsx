'use client';

import { useCallback, useEffect, useState } from 'react';
import type { Dictionary } from '../i18n/get-dictionary';
import { runChecks, type Check, type Group } from '../lib/checks';

export default function SelfTest({ t, source }: { t: Dictionary['checks']; source: string }) {
  const [run, setRun] = useState<{ checks: Check[]; ms: number } | null>(null);

  const go = useCallback(async () => {
    setRun(null);
    await new Promise((r) => setTimeout(r, 60));
    const t0 = performance.now();
    const checks = await runChecks();
    setRun({ checks, ms: Math.round(performance.now() - t0) });
  }, []);

  useEffect(() => {
    const id = setTimeout(go, 1500); // after the page has settled
    return () => clearTimeout(id);
  }, [go]);

  const n = run?.checks.length ?? 0;
  const ok = run?.checks.filter((c) => c.ok).length ?? 0;
  const text = !run ? t.pending
    : (ok === n ? t.passed : t.failed).replace('{ok}', `${ok}`).replace('{bad}', `${n - ok}`).replace('{n}', `${n}`).replace('{ms}', `${run.ms}`);

  return (
    <>
      <p className="score" role="status" data-state={!run ? 'pending' : ok === n ? 'passed' : 'failed'}>{text}</p>
      <p>{t.body}</p>
      <div className="row">
        <button type="button" className="btn solid" onClick={go} disabled={!run}>{t.again}</button>
        <a className="btn" href={source}>{t.source}</a>
      </div>
      {run && (
        <details>
          <summary>{t.show}</summary>
          <div className="checks">
            {(Object.keys(t.groups) as Group[]).map((g) => (
              <section key={g}>
                <h3>{t.groups[g]}</h3>
                <ul>{run.checks.filter((c) => c.group === g).map((c) => <li key={c.name} lang="en" className={c.ok ? 'pass' : 'fail'}><span className="sr">{c.ok ? t.ok : t.bad}: </span>{c.name}</li>)}</ul>
              </section>
            ))}
          </div>
        </details>
      )}
    </>
  );
}
