'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Dictionary } from '../i18n/get-dictionary';
import { ACTION, applied, drawable, execute, kindOf, loadWorkflow, outputOf, type Decision, type Execution, type Workflow } from '../lib/workflow';

const SIZE = 120;
const PACE = 170; // ms per node

function Canvas({ workflow, visited, current, label }: { workflow: Workflow; visited: Set<string>; current?: string; label: string }) {
  const nodes = drawable(workflow);
  const at = new Map(nodes.map((n) => [n.name, n.position]));
  return (
    <svg className="flow" viewBox="-30 -30 4020 870" role="img" aria-label={label}>
      {nodes.flatMap((n) =>
        (workflow.connections[n.name]?.main ?? []).flatMap((links, port) =>
          (links ?? []).map((l) => {
            const [x1, y1] = n.position;
            const [x2, y2] = at.get(l.node)!;
            const [a, b] = [x1 + SIZE, y1 + SIZE / 2 + (kindOf(n) === 'if' ? (port ? 24 : -24) : 0)];
            const bend = Math.max(60, Math.abs(x2 - a) / 2);
            return <path key={`${n.name}-${port}-${l.node}`} className={visited.has(n.name) && visited.has(l.node) ? 'on' : ''} d={`M${a} ${b}C${a + bend} ${b} ${x2 - bend} ${y2 + SIZE / 2} ${x2} ${y2 + SIZE / 2}`} />;
          }),
        ),
      )}
      {nodes.map((n) => {
        const cls = `${kindOf(n)}${visited.has(n.name) ? ' on' : ''}${current === n.name ? ' now' : ''}`;
        const [x, y] = n.position;
        return kindOf(n) === 'if'
          ? <path key={n.name} className={`node ${cls}`} d={`M${x + SIZE / 2} ${y - 6}l66 66-66 66-66-66Z`}><title>{n.name}</title></path>
          : <rect key={n.name} className={`node ${cls}`} x={x} y={y} width={SIZE} height={SIZE}><title>{n.name}</title></rect>;
      })}
    </svg>
  );
}

export default function Approval({ t }: { t: Dictionary['automation']['demo'] }) {
  const [workflow, setWorkflow] = useState<Workflow | null>(null);
  const [broken, setBroken] = useState(false);
  const [run, setRun] = useState<Execution | null>(null);
  const [shown, setShown] = useState(0);
  const [choice, setChoice] = useState<Decision | null>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);

  const play = useCallback((next: Execution, from: number) => {
    clearInterval(timer.current);
    setRun(next);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setShown(next.steps.length);
    let n = from;
    setShown(n);
    timer.current = setInterval(() => {
      n += 1;
      setShown(n);
      if (n >= next.steps.length) clearInterval(timer.current);
    }, PACE);
  }, []);

  useEffect(() => {
    loadWorkflow()
      .then((w) => {
        const first = execute(w);
        setWorkflow(w);
        setRun(first);
        setShown(first.steps.length); // opens at the question, ready to answer
      })
      .catch(() => setBroken(true));
    return () => clearInterval(timer.current);
  }, []);

  const decide = (d: Decision) => {
    if (!workflow || !run) return;
    setChoice(d);
    play(execute(workflow, run, d), run.steps.length);
  };
  const again = () => {
    if (!workflow) return;
    setChoice(null);
    play(execute(workflow), 0);
  };

  const settled = run !== null && shown >= run.steps.length;
  const steps = run?.steps.slice(0, shown) ?? [];
  const visited = new Set(steps.map((s) => s.node));
  const asking = settled && run.waiting;
  if (asking) visited.add('Wait for decision');
  const outcome = settled && !run.waiting ? outputOf(run, 'Outcome') : undefined;
  const changed = outcome !== undefined && run !== null && applied(run) > 0;

  return (
    <div className="demo">
      <div className="flow-box">
        {workflow && <Canvas workflow={workflow} visited={visited} current={asking ? 'Wait for decision' : steps.at(-1)?.node} label={t.canvas} />}
      </div>
      <p className="now-on">{broken ? t.failed : !workflow ? t.loading : asking ? <>{t.paused} <code>Wait for decision</code></> : <>{t.node} <code>{steps.at(-1)?.node}</code></>}</p>
      <div className="chat">
        <p><strong>{t.needed}</strong> PM-2026-034</p>
        <p>{t.wants}</p>
        <pre lang="en"><code>{`${ACTION.tool}\nseverity: ${ACTION.arguments.severity}\nmessage: ${ACTION.arguments.message}`}</code></pre>
        <div className="row">
          <button type="button" className="btn solid" disabled={!asking} aria-pressed={choice === 'approve'} onClick={() => decide('approve')}>{t.approve}</button>
          <button type="button" className="btn" disabled={!asking} aria-pressed={choice === 'reject'} onClick={() => decide('reject')}>{t.reject}</button>
          <button type="button" className="btn" disabled={!asking} aria-pressed={choice === 'timeout'} onClick={() => decide('timeout')}>{t.ignore}</button>
        </div>
      </div>
      <p className={`verdict ${outcome ? (changed ? 'pass' : 'held') : ''}`} role="status">
        {outcome ? (changed ? t.approved : outcome.decided === 'timed out' ? t.timedOut : t.rejected) : ''}
      </p>
      <div className="row">
        <button type="button" className="btn small" onClick={again} disabled={!outcome}>{t.again}</button>
        <span className="fine">{t.note}</span>
      </div>
    </div>
  );
}
