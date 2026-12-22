import { checkQuote, normalize } from './citations';
import { runRace } from './race';
import { applied, execute, loadWorkflow, outputOf, type Decision } from './workflow';
import { compile, lex, startMaze, KEYS } from './wasm';

/* The checks this page runs on itself, in the visitor's browser. */
export type Group = 'citations' | 'webhooks' | 'shell' | 'maze' | 'automation';
export type Check = { group: Group; name: string; ok: boolean };

/* Same source and cases as Sentinel's tests/unit/retrieval/test_citations.py */
const SOURCE =
  'Les points d’ancrage sont contrôlés par un organisme compétent ' +
  'tous les 24 mois ; les dates de contrôle sont consignées dans le registre.\n\n' +
  'Revert the configuration change: `cfgctl rollback pgw-config` — takes 3 minutes.';
const VALID = [
  "Les points d'ancrage sont contrôlés par un organisme compétent",
  'LES POINTS D’ANCRAGE   sont contrôlés',
  '"tous les 24 mois"',
  "Les points d'ancrage ... tous les 24 mois",
  "Les points d'ancrage … consignées dans le registre",
  'cfgctl rollback pgw-config - takes 3 minutes',
];
const INVALID = ['tous les 12 mois', "registre ... Les points d'ancrage", '24 mois', '', '...'];

export async function runChecks(): Promise<Check[]> {
  const out: Check[] = [];
  const check = (group: Group, name: string, test: () => boolean) => {
    let ok = false;
    try { ok = test(); } catch { /* a throw is a failure */ }
    out.push({ group, name, ok });
  };

  for (const q of VALID) check('citations', `accepts ${JSON.stringify(q)}`, () => checkQuote(q, SOURCE).ok);
  for (const q of INVALID) check('citations', `rejects ${JSON.stringify(q)}`, () => !checkQuote(q, SOURCE).ok);
  check('citations', 'folds quotes, dashes and markdown', () => normalize('  «A»—**b**\n`c` ') === '"a"-b c');

  const seeds = Array.from({ length: 200 }, (_, i) => i);
  check('webhooks', 'insert-first: 200 races of 8, one invoice each', () => seeds.every((seed) => runRace('insert-first', { seed }).invoices === 1));
  check('webhooks', 'insert-first: still one invoice when the first delivery crashes', () => seeds.every((seed) => runRace('insert-first', { seed, crash: true }).invoices === 1));
  check('webhooks', 'check-first really is broken: it double-processes', () => seeds.some((seed) => runRace('check-first', { seed }).invoices > 1));

  const w2 = await loadWorkflow().catch(() => null);
  const changes = (d: Decision) => {
    if (!w2) throw new Error('no workflow');
    const paused = execute(w2);
    if (!paused.waiting || outputOf(paused, 'Relay decision')) throw new Error('acted before asking');
    return applied(execute(w2, paused, d));
  };
  check('automation', 'stops and asks before anything changes, then applies an approval', () => changes('approve') === 1);
  check('automation', 'changes nothing after a rejection', () => changes('reject') === 0);
  check('automation', 'treats silence as a rejection', () => changes('timeout') === 0);

  const sash = await compile('sash').catch(() => null);
  const line = (s: string) => { if (!sash) throw new Error('no wasm'); return lex(sash, s); };
  check('shell', 'splits a pipeline: ls -l | wc', () => line('ls -l | wc').tokens.filter((t) => t.type === 'pipe').length === 1);
  check('shell', 'finds a variable inside double quotes', () => line('echo "hi $USER"').tokens.some((t) => t.type === 'variable' && t.text === 'USER'));
  check('shell', 'keeps $ literal inside single quotes', () => line("echo '$USER'").tokens.every((t) => t.type !== 'variable'));
  check('shell', 'rejects a trailing pipe', () => !line('ls |').ok);
  check('shell', 'rejects an unclosed quote', () => !line('echo "hi').ok);

  const cub = await compile('cub3d').catch(() => null);
  const maze = () => {
    if (!cub) throw new Error('no wasm');
    const wall = new Uint8ClampedArray(512 * 512 * 4).fill(200);
    return startMaze(cub, { floor: [1, 2, 3], ceiling: [4, 5, 6], walls: [wall, wall, wall, wall] });
  };
  check('maze', 'parses the map and finds the player', () => { const m = maze(); return m.x() === 1.5 && m.y() === 9.5; });
  check('maze', 'paints the ceiling with the colour from the map file', () => {
    const m = maze(); m.frame();
    const p = m.pixels() + 4 * 600;
    return new Uint8Array(m.memory.buffer, p, 3).join() === '4,5,6';
  });
  check('maze', 'will not walk through a wall', () => {
    const m = maze(); m.speed(8, 0.05); m.key(KEYS.back, 1);
    for (let i = 0; i < 12; i++) m.frame();
    return m.x() > 1;
  });
  return out;
}
