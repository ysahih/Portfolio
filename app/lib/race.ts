/* A small model of the race billing-service guards against: Stripe delivering
   one event several times at once. Times are milliseconds of simulated work.
   The real thing: src/lib/webhooks/process.ts in github.com/ysahih/billing-service. */

export type Strategy = 'check-first' | 'insert-first';
export type Outcome = 'processed' | 'duplicate' | 'failed';
export type Segment = { kind: 'check' | 'wait' | 'apply'; from: number; to: number };
export type Lane = { id: number; segments: Segment[]; outcome: Outcome; end: number };
export type Race = { lanes: Lane[]; invoices: number; end: number };

const LOOKUP = 14;
const APPLY = 46;

/* Mulberry32, so a given seed always replays the same race. */
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function runRace(strategy: Strategy, { deliveries = 8, seed = 1, crash = false } = {}): Race {
  const next = random(seed);
  const arrivals = Array.from({ length: deliveries }, (_, id) => ({ id, at: Math.round(next() * 60), work: APPLY + Math.round(next() * 24) }));
  const order = [...arrivals].sort((a, b) => a.at - b.at || a.id - b.id);
  const lanes: Lane[] = [];

  if (strategy === 'check-first') {
    // if (!seen(id)) { apply(); markSeen(id) }. The gap between the two is the bug.
    let seenAt = Infinity;
    order.forEach(({ id, at, work }, i) => {
      const read = at + LOOKUP;
      const segments: Segment[] = [{ kind: 'check', from: at, to: read }];
      if (seenAt <= read) return lanes.push({ id, segments, outcome: 'duplicate', end: read });
      const end = read + work;
      segments.push({ kind: 'apply', from: read, to: end });
      const failed = crash && i === 0;
      if (!failed) seenAt = Math.min(seenAt, end);
      return lanes.push({ id, segments, outcome: failed ? 'failed' : 'processed', end });
    });
  } else {
    // INSERT the event id first. The unique index makes every rival wait for
    // the holder: it commits and they lose, or it rolls back and one takes over.
    let freeAt = 0;
    let committed = false;
    order.forEach(({ id, at, work }, i) => {
      const segments: Segment[] = [];
      const start = Math.max(at, freeAt);
      if (start > at) segments.push({ kind: 'wait', from: at, to: start });
      if (committed) {
        const end = start + 3;
        segments.push({ kind: 'check', from: start, to: end });
        return lanes.push({ id, segments, outcome: 'duplicate', end });
      }
      const failed = crash && i === 0;
      const end = start + work;
      segments.push({ kind: 'apply', from: start, to: end });
      freeAt = end;
      committed = !failed;
      return lanes.push({ id, segments, outcome: failed ? 'failed' : 'processed', end });
    });
  }

  lanes.sort((a, b) => a.id - b.id);
  return { lanes, invoices: lanes.filter((l) => l.outcome === 'processed').length, end: Math.max(...lanes.map((l) => l.end)) };
}
