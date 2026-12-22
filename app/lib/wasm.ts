/* Loads the C programs built by wasm/build.sh. */

const cache = new Map<string, Promise<WebAssembly.Module>>();

export function compile(name: 'cub3d' | 'sash') {
  let mod = cache.get(name);
  if (!mod) {
    mod = fetch(`/wasm/${name}.wasm`)
      .then((r) => { if (!r.ok) throw new Error(`${name}.wasm: ${r.status}`); return r.arrayBuffer(); })
      .then((b) => WebAssembly.compile(b));
    mod.catch(() => cache.delete(name));
    cache.set(name, mod);
  }
  return mod;
}

class Parked extends Error {}

type Fn = (...args: number[]) => number;
export type Exports = Record<string, Fn> & { memory: WebAssembly.Memory };

export function boot(mod: WebAssembly.Module): Exports {
  const imports: WebAssembly.Imports = {};
  for (const { module, name } of WebAssembly.Module.imports(mod)) {
    const fn =
      name === 'park' ? () => { throw new Parked(); }
      : name === 'proc_exit' ? (code: number) => { throw new Error(`exit(${code})`); }
      : () => 0;
    (imports[module] ??= {})[name] = fn;
  }
  const e = new WebAssembly.Instance(mod, imports).exports as unknown as Exports;
  (e as Partial<Exports>)._initialize?.();
  return e;
}

const bytes = (e: Exports) => new Uint8Array(e.memory.buffer);

function write(e: Exports, ptr: number, text: string, max: number) {
  const b = new TextEncoder().encode(text).slice(0, max - 1);
  bytes(e).set(b, ptr);
  bytes(e)[ptr + b.length] = 0;
}

function readString(e: Exports, ptr: number) {
  const mem = bytes(e);
  return new TextDecoder().decode(mem.subarray(ptr, mem.indexOf(0, ptr)));
}

/* Sash: every line gets a fresh process, like the real thing after a crash. */
const TYPES = ['space', 'pipe', 'variable', 'word', 'quote', 'quote', 'redirect', 'redirect', 'redirect', 'heredoc'] as const;
export type TokenType = (typeof TYPES)[number] | 'wildcard';
export type Lexed = { tokens: { type: TokenType; text: string }[]; ok: boolean; error: string };

export function lex(mod: WebAssembly.Module, line: string): Lexed {
  const e = boot(mod);
  write(e, e.line(), line, 1024);
  const tokens: Lexed['tokens'] = [];
  for (let node = e.lex(); node; node = e.next()) {
    tokens.push({ type: TYPES[e.type()] ?? 'wildcard', text: readString(e, e.text()) });
  }
  const checker = boot(mod);
  write(checker, checker.line(), line, 1024);
  checker.lex();
  const ok = Boolean(checker.check());
  return { tokens, ok, error: readString(checker, checker.err()).trim() };
}

/* cub3D: a maze whose walls spell Y and S. */
export const MAP = [
  '111111111111111',
  '100000000000001',
  '101000100111101',
  '101000101000001',
  '100101001000001',
  '100010000111001',
  '100010000000101',
  '100010000000101',
  '100010001111001',
  '1E0000000000001',
  '111111111111111',
];
export const KEYS = { forward: 0, stepLeft: 1, back: 2, stepRight: 3, left: 4, right: 5 } as const;
export type Key = keyof typeof KEYS;
export type RGB = [number, number, number];

export function startMaze(mod: WebAssembly.Module, look: { floor: RGB; ceiling: RGB; walls: Uint8ClampedArray[] }): Exports {
  const e = boot(mod);
  look.walls.forEach((w, i) => bytes(e).set(w, e.texture(i)));
  write(e, e.map(), `NO 0\nSO 1\nWE 2\nEA 3\nF ${look.floor}\nC ${look.ceiling}\n\n${MAP.join('\n')}\n`, 4096);
  try { e.start(); } catch (err) { if (!(err instanceof Parked)) throw err; }
  return e;
}
