'use client';

export default function ThemeToggle({ label }: { label: string }) {
  const flip = () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    const next = dark ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme-v2', next); } catch { /* private mode: keep it for this page only */ }
  };
  return (
    <button type="button" className="theme" onClick={flip} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" /><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" /></svg>
    </button>
  );
}
