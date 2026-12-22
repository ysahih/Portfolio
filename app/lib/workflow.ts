/* A small runtime for n8n workflow files: enough to execute W2 from
   github.com/ysahih/Sentinel exactly as committed (public/workflows/w2.json).
   Code and IF nodes run the file's own JavaScript. HTTP nodes get scripted
   replies, because there is no Sentinel or Discord behind this page. */

type Json = Record<string, unknown>;
type Node = { name: string; type: string; position: [number, number]; parameters: Json };
type Link = { node: string };
export type Workflow = { nodes: Node[]; connections: Record<string, { main: (Link[] | null)[] }> };
export type Step = { node: string; kind: string; output: Json };
export type Decision = 'approve' | 'reject' | 'timeout';
export type Execution = { steps: Step[]; waiting: boolean };

const START = 'From sheet trigger';
const WAIT = 'Wait for decision';
const MAX_STEPS = 200;

export const ROW = { incident_id: 'PM-2026-034', pack: 'it-ops' };
export const ACTION = {
  tool: 'create_alert',
  arguments: { severity: 'high', message: 'PM-2026-034 skipped step 3 of RB-001 (check recent changes first)' },
};
const ENV = {
  SENTINEL_URL: 'http://api:8000',
  SENTINEL_PUBLIC_URL: 'https://sentinel.example',
  NOTIFY_CHANNEL: 'discord',
  NOTIFY_WEBHOOK_URL: 'https://chat.example/hook',
  INCIDENT_SHEET_ID: 'demo',
  APPROVAL_TIMEOUT_MINUTES: '60',
};
const RUN = { id: 'demo-run', pack: ROW.pack };

export async function loadWorkflow(): Promise<Workflow> {
  const res = await fetch('/workflows/w2.json');
  if (!res.ok) throw new Error(`w2.json: ${res.status}`);
  const file = await res.json();
  return Array.isArray(file) ? file[0] : file;
}

export const kindOf = (n: Pick<Node, 'type'>) => n.type.split('.').pop()!;
export const drawable = (w: Workflow) => w.nodes.filter((n) => kindOf(n) !== 'stickyNote');

function reply(node: string, input: Json, polls: number): Json {
  if (node === 'Start agent run') return { ...RUN, status: 'running' };
  if (node === 'Get run') {
    return polls < 1
      ? { ...RUN, status: 'running' }
      : { ...RUN, status: 'awaiting_approval', pending_action: { ...ACTION, reason: 'The postmortem shows the recent-changes check was skipped.' } };
  }
  if (node === 'Relay decision') {
    const approved = Boolean(input.approved);
    return {
      ...RUN, status: 'completed',
      final: {
        answer: 'Step 3 of RB-001, checking recent changes first, was skipped.',
        changes: [{ step: 2, ...ACTION, outcome: approved ? 'applied' : 'rejected' }],
        evidence: [],
      },
    };
  }
  return { ok: true };
}

/* Runs from the sheet trigger, or resumes a paused execution with a decision. */
export function execute(workflow: Workflow, paused?: Execution, decision?: Decision): Execution {
  const nodes = new Map(workflow.nodes.map((n) => [n.name, n]));
  const steps = [...(paused?.steps ?? [])];
  const runs = (name: string) => steps.filter((s) => s.node === name);

  const evaluate = (body: string, input: Json, runIndex: number) => {
    const lookup = (name: string) => {
      const done = runs(name);
      const at = (i: number) => {
        const step = done.at(i);
        if (!step) throw new Error(`"${name}" has not run`);
        return { json: step.output };
      };
      return { isExecuted: done.length > 0, first: () => at(0), last: () => at(-1) };
    };
    return new Function('$json', '$env', '$', '$execution', '$runIndex', body)(input, ENV, lookup, { resumeUrl: 'https://n8n.example/wait/demo?signature=…' }, runIndex);
  };

  let name: string | undefined = START;
  let input: Json = ROW;
  if (paused) {
    // A chat link resumes the node with the request; the time limit resumes it without one.
    const output: Json = decision === 'timeout' ? {} : { headers: {}, query: { decision } };
    steps.push({ node: WAIT, kind: 'wait', output });
    input = output;
    name = workflow.connections[WAIT].main[0]?.[0]?.node;
  }

  while (name && steps.length < MAX_STEPS) {
    const node: Node | undefined = nodes.get(name);
    if (!node) throw new Error(`unknown node "${name}"`);
    const kind = kindOf(node);
    if (name === WAIT) return { steps, waiting: true };
    let output = input;
    let port = 0;
    if (kind === 'code') output = evaluate(node.parameters.jsCode as string, input, 0).json;
    else if (kind === 'httpRequest') output = reply(name, input, runs(name).length);
    else if (kind === 'if') {
      const tests = (node.parameters.conditions as { conditions: { leftValue: string }[] }).conditions;
      const count = runs(name).length;
      const pass = tests.every((c) => evaluate(`return (${c.leftValue.replace(/^=\{\{|\}\}$/g, '')})`, input, count));
      port = pass ? 0 : 1;
    }
    steps.push({ node: name, kind, output });
    input = output;
    name = workflow.connections[name]?.main[port]?.[0]?.node;
  }
  return { steps, waiting: false };
}

export const outputOf = (run: Execution, node: string) => run.steps.findLast((s) => s.node === node)?.output;

/* Changes that really happened, as opposed to proposed and refused. */
export const applied = (run: Execution) =>
  ((outputOf(run, 'Outcome')?.changes ?? []) as { outcome: string }[]).filter((c) => c.outcome === 'applied').length;
