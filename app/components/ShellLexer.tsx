'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Dictionary } from '../i18n/get-dictionary';
import { compile, lex } from '../lib/wasm';

export default function ShellLexer({ t }: { t: Dictionary['sash']['demo'] }) {
  const [line, setLine] = useState(t.presets[0]);
  const [mod, setMod] = useState<WebAssembly.Module | null>(null);
  const [broken, setBroken] = useState(false);

  useEffect(() => { compile('sash').then(setMod, () => setBroken(true)); }, []);

  const result = useMemo(() => {
    if (!mod || !line.trim()) return null;
    try { return lex(mod, line); } catch { return null; }
  }, [mod, line]);

  return (
    <div className="shell">
      <label htmlFor="cmd">{t.input}</label>
      <div className="prompt">
        <span aria-hidden="true">sash-1.2$</span>
        <input id="cmd" value={line} onChange={(e) => setLine(e.target.value)} maxLength={300} spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" />
      </div>
      <div className="row presets">
        {t.presets.map((p) => <button key={p} type="button" className="btn small code" aria-pressed={line === p} onClick={() => setLine(p)}>{p}</button>)}
      </div>
      <ol className="tokens">
        {result?.tokens.filter((k) => k.type !== 'space').map((k, i) => (
          <li key={i} className={k.type}><code>{k.type === 'variable' ? `$${k.text}` : k.text}</code><span>{t.types[k.type]}</span></li>
        ))}
      </ol>
      <p className={`verdict ${result ? (result.ok ? 'pass' : 'fail') : ''}`} role="status">
        {result ? (result.ok ? t.ok : <code>{result.error}</code>) : broken ? t.failed : mod ? t.empty : t.loading}
      </p>
    </div>
  );
}
