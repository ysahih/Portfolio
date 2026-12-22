'use client';

import { useState, type FormEvent } from 'react';
import type { Dictionary } from '../i18n/get-dictionary';

export default function ContactForm({ t }: { t: Dictionary['contact']['form'] }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(`${res.status}`);
      form.reset();
      setState('sent');
    } catch {
      setState('error');
    }
  };

  return (
    <form onSubmit={submit}>
      <div className="trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label>{t.name}<input name="name" required maxLength={200} autoComplete="name" /></label>
      <label>{t.email}<input name="email" type="email" required maxLength={320} autoComplete="email" /></label>
      <label className="wide">{t.subject}<input name="subject" required maxLength={200} /></label>
      <label className="wide">{t.message}<textarea name="message" required maxLength={5000} rows={5} /></label>
      <button className="btn solid" disabled={state === 'sending'}>{state === 'sending' ? t.sending : t.send}</button>
      <p role="status">{state === 'sent' ? t.sent : state === 'error' ? t.error : ''}</p>
    </form>
  );
}
