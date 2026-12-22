/* TypeScript port of Sentinel's citation check.
   Original: github.com/ysahih/Sentinel, app/retrieval/citations.py
   It also reports where each part matched, so the page can highlight it. */

const FOLD: Record<string, string> = {
  '\u2018': "'", '\u2019': "'", '\u201c': '"', '\u201d': '"', '\u00ab': '"', '\u00bb': '"',
  '\u2013': '-', '\u2014': '-', '\u2022': ' ',
};
const ELLIPSIS = /\s*(?:\[\.\.\.\]|\.\.\.|…)\s*/;
export const MIN_QUOTE_CHARS = 8;

/* Normalised text plus, for each character, its index in the original. */
function fold(input: string): { text: string; at: number[] } {
  let text = '';
  const at: number[] = [];
  for (let i = 0; i < input.length; i++) {
    if (input[i] === '`') continue;
    if (input[i] === '*' && input[i + 1] === '*') { i++; continue; }
    const c = (FOLD[input[i]] ?? input[i].normalize('NFKC')).toLowerCase();
    for (const ch of c) {
      if (/\s/.test(ch)) {
        if (!text || text.endsWith(' ')) continue;
        text += ' ';
      } else text += ch;
      at.push(i);
    }
  }
  if (text.endsWith(' ')) { text = text.slice(0, -1); at.pop(); }
  return { text, at };
}

export const normalize = (s: string) => fold(s.normalize('NFC')).text;

export type Verdict =
  | { ok: true; ranges: [number, number][] }
  | { ok: false; reason: 'short'; ranges: [number, number][] }
  | { ok: false; reason: 'missing'; part: string; ranges: [number, number][] };

export function checkQuote(quote: string, source: string): Verdict {
  const src = fold(source);
  const parts = quote
    .trim().replace(/^["']+|["']+$/g, '')
    .split(ELLIPSIS)
    .map((p) => normalize(p).replace(/^[ "']+|[ "']+$/g, ''))
    .filter(Boolean);
  const ranges: [number, number][] = [];
  if (parts.reduce((n, p) => n + p.length, 0) < MIN_QUOTE_CHARS) return { ok: false, reason: 'short', ranges };
  let from = 0;
  for (const part of parts) {
    const hit = src.text.indexOf(part, from);
    if (hit < 0) return { ok: false, reason: 'missing', part, ranges };
    from = hit + part.length;
    ranges.push([src.at[hit], src.at[from - 1] + 1]);
  }
  return { ok: true, ranges };
}
