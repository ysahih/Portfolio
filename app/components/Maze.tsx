'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Dictionary } from '../i18n/get-dictionary';
import { compile, startMaze, KEYS, MAP, type Exports, type Key, type RGB } from '../lib/wasm';

const TEX = 512;
const CROP = 480; // rows shown around the horizon; hides the engine's own minimap
const WALK = { move: 0.55, turn: 0.022 };
const PLAY = { move: 1.3, turn: 0.045 };

/* A figure of eight around both letters, in map cells. */
const ROUTE = [[7.5, 9.5], [7.5, 1.5], [13.5, 1.5], [13.5, 9.5], [1.5, 9.5], [1.5, 1.5], [7.5, 1.5], [7.5, 9.5], [13.5, 9.5], [13.5, 1.5], [1.5, 1.5], [1.5, 9.5]];

const CODES: Record<string, Key> = {
  ArrowUp: 'forward', KeyW: 'forward', ArrowDown: 'back', KeyS: 'back',
  ArrowLeft: 'left', ArrowRight: 'right', KeyA: 'stepLeft', KeyD: 'stepRight',
};

const LOOKS = {
  light: { floor: [246, 246, 250], ceiling: [246, 183, 60], walls: ['#2437e0', '#1a29b4', '#1422a0', '#3a4df0'], line: '#0f1a86', art: '#f6b73c' },
  dark: { floor: [18, 20, 66], ceiling: [36, 55, 224], walls: ['#f6b73c', '#dd9a1e', '#cc8a10', '#ffc95c'], line: '#8a5a00', art: '#121442' },
} as const;

/* Four walls: two of stone courses, one with the initials, one with the schools.
   cub3D draws a wall cell about four times wider than tall, so these are painted
   on a 1024x256 plane and squeezed. It also mirrors the texture on north- and
   west-facing hits, so those two are flipped here. */
function paintWalls(look: (typeof LOOKS)['light' | 'dark'], font: string) {
  return look.walls.map((base, i) => {
    const c = document.createElement('canvas');
    c.width = c.height = TEX;
    const g = c.getContext('2d', { willReadFrequently: true })!;
    if (i === 0 || i === 2) { g.translate(TEX, 0); g.scale(-1, 1); }
    g.scale(TEX / 1024, TEX / 256);
    g.fillStyle = base;
    g.fillRect(0, 0, 1024, 256);
    g.fillStyle = look.line;
    if (i < 2) {
      for (let row = 0; row < 4; row++) {
        g.fillRect(0, row * 64 - 3, 1024, 6);
        for (let x = row % 2 ? 128 : 0; x <= 1024; x += 256) g.fillRect(x - 4, row * 64, 8, 64);
      }
    } else {
      g.fillRect(0, 0, 1024, 14);
      g.fillRect(0, 230, 1024, 26);
      g.fillStyle = look.art;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `900 ${i === 2 ? 190 : 150}px ${font}`;
      g.fillText(i === 2 ? 'YS' : '1337  42', 512, 130);
    }
    return g.getImageData(0, 0, TEX, TEX).data;
  });
}

const themeNow = () => {
  const set = document.documentElement.dataset.theme;
  if (set === 'light' || set === 'dark') return set;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export default function Maze({ t }: { t: Dictionary['maze'] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const dot = useRef<SVGGElement>(null);
  const engine = useRef<Exports | null>(null);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<'walk' | 'play' | 'paused'>('walk');
  const modeRef = useRef(mode);
  const drawRef = useRef<() => void>(() => {});
  const goal = useRef(0);

  const change = useCallback((next: typeof mode) => {
    const e = engine.current;
    if (e) {
      Object.values(KEYS).forEach((k) => e.key(k, 0));
      const s = next === 'play' ? PLAY : WALK;
      e.speed(s.move, s.turn);
      if (next === 'walk') {
        // Resume the tour from the nearest corner that can be reached in a straight line.
        const [x, y] = [e.x(), e.y()];
        const open = (a: number[], b: number[]) => {
          for (let i = 0; i <= 60; i++) {
            const px = a[0] + ((b[0] - a[0]) * i) / 60, py = a[1] + ((b[1] - a[1]) * i) / 60;
            for (const o of [-0.2, 0.2]) if (MAP[Math.floor(py + o)][Math.floor(px + o)] === '1' || MAP[Math.floor(py - o)][Math.floor(px + o)] === '1') return false;
          }
          return true;
        };
        const seen = ROUTE.findIndex((p) => open([x, y], p));
        goal.current = seen;
      }
    }
    modeRef.current = next;
    setMode(next);
  }, []);

  useEffect(() => {
    const el = canvas.current!;
    const g = el.getContext('2d', { alpha: false })!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mod: WebAssembly.Module | null = null;
    let raf = 0, last = 0, visible = true, dead = false;
    let image: ImageData | null = null;

    const draw = () => {
      const e = engine.current;
      if (!e) return;
      const [w, h] = [e.width(), e.height()];
      if (!image || image.data.buffer !== e.memory.buffer) {
        image = new ImageData(new Uint8ClampedArray(e.memory.buffer as ArrayBuffer, e.pixels(), w * h * 4), w, h);
      }
      g.putImageData(image, -Math.round((w - el.width) / 2), -Math.round((h - el.height) / 2));
      dot.current?.setAttribute('transform', `translate(${e.x()} ${e.y()}) rotate(${(e.angle() * 180) / Math.PI})`);
    };
    drawRef.current = draw;

    const fit = () => {
      const { clientWidth: cw, clientHeight: ch } = el;
      if (!cw || !ch) return;
      const width = Math.min(1040, Math.round((CROP * cw) / ch));
      el.width = width;
      el.height = Math.round((width * ch) / cw);
      draw();
    };

    /* The tour presses the same keys a player would. */
    const steer = (e: Exports) => {
      if (goal.current < 0) { change('paused'); return; }
      const [gx, gy] = ROUTE[goal.current];
      const dx = gx - e.x(), dy = gy - e.y();
      if (Math.hypot(dx, dy) < 0.04) { goal.current = (goal.current + 1) % ROUTE.length; return; }
      const off = Math.atan2(Math.sin(Math.atan2(dy, dx) - e.angle()), Math.cos(Math.atan2(dy, dx) - e.angle()));
      e.key(KEYS.right, off > WALK.turn ? 1 : 0);
      e.key(KEYS.left, off < -WALK.turn ? 1 : 0);
      e.key(KEYS.forward, Math.abs(off) < 0.05 ? 1 : 0);
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const e = engine.current;
      if (!e || !visible || modeRef.current === 'paused' || now - last < 31) return;
      last = now;
      try {
        if (modeRef.current === 'walk') steer(e);
        e.frame();
        draw();
      } catch (err) {
        console.error('cub3D stopped', err);
        cancelAnimationFrame(raf);
      }
    };

    const start = () => {
      if (!mod) return;
      const look = LOOKS[themeNow()];
      const font = getComputedStyle(document.body).fontFamily;
      image = null;
      engine.current = startMaze(mod, { floor: look.floor as unknown as RGB, ceiling: look.ceiling as unknown as RGB, walls: paintWalls(look, font) });
      goal.current = 0;
      change(modeRef.current);
      engine.current.frame();
      draw();
    };

    const size = new ResizeObserver(fit);
    size.observe(el);
    const seen = new IntersectionObserver(([x]) => { visible = x.isIntersecting; });
    seen.observe(el);
    const theme = new MutationObserver(start);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    Promise.all([compile('cub3d'), document.fonts.ready])
      .then(([m]) => {
        if (dead) return;
        mod = m;
        if (reduced) modeRef.current = 'paused';
        start();
        setReady(true);
        raf = requestAnimationFrame(loop);
      })
      .catch((err) => console.error('cub3D could not start', err));

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      size.disconnect(); seen.disconnect(); theme.disconnect();
      engine.current = null;
    };
  }, [change]);

  const press = (key: Key, down: boolean) => engine.current?.key(KEYS[key], down ? 1 : 0);

  useEffect(() => {
    if (mode !== 'play') return;
    const on = (down: boolean) => (ev: KeyboardEvent) => {
      if (down && ev.code === 'Escape') return change('paused');
      const key = CODES[ev.code];
      if (!key || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      ev.preventDefault();
      press(key, down);
    };
    const [dn, up] = [on(true), on(false)];
    const release = () => Object.keys(KEYS).forEach((k) => press(k as Key, false));
    addEventListener('keydown', dn);
    addEventListener('keyup', up);
    addEventListener('blur', release);
    canvas.current?.scrollIntoView({ block: 'nearest' });
    return () => { removeEventListener('keydown', dn); removeEventListener('keyup', up); removeEventListener('blur', release); };
  }, [mode, change]);

  const pad = (key: Key, label: string, d: string) => (
    <button
      type="button" className={`pad pad-${key}`} aria-label={label}
      onPointerDown={(ev) => { ev.currentTarget.setPointerCapture(ev.pointerId); press(key, true); }}
      onPointerUp={() => press(key, false)} onPointerCancel={() => press(key, false)} onLostPointerCapture={() => press(key, false)}
      onContextMenu={(ev) => ev.preventDefault()}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
    </button>
  );

  return (
    <div className="maze" data-mode={mode} data-ready={ready || undefined}>
      <canvas ref={canvas} role="img" aria-label={t.canvas} />
      <svg className="map" viewBox={`0 0 ${MAP[0].length} ${MAP.length}`} role="img" aria-label={t.map}>
        {MAP.flatMap((row, y) => [...row].map((c, x) => (c === '1' ? <rect key={`${x}-${y}`} x={x} y={y} width="1.03" height="1.03" /> : null)))}
        <g ref={dot} className="me" transform="translate(1.5 9.5)"><path d="M.75 0-.5.5-.2 0-.5-.5Z" /></g>
      </svg>
      {mode === 'play' && (
        <div className="pads">
          {pad('left', t.left, 'M15 5 8 12l7 7')}
          {pad('forward', t.forward, 'M5 15l7-7 7 7')}
          {pad('back', t.back, 'M5 9l7 7 7-7')}
          {pad('right', t.right, 'M9 5l7 7-7 7')}
        </div>
      )}
      {ready && (
          <div className="row maze-buttons">
            <button type="button" className="btn solid" onClick={() => change(mode === 'play' ? 'walk' : 'play')}>{mode === 'play' ? t.stop : t.play}</button>
            {mode !== 'play' && <button type="button" className="btn" onClick={() => change(mode === 'paused' ? 'walk' : 'paused')}>{mode === 'paused' ? t.resume : t.pause}</button>}
          </div>
      )}
      <p className="caption">{mode === 'play' ? t.help : t.caption}</p>
    </div>
  );
}
