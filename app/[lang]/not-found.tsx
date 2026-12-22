'use client';

import { useParams } from 'next/navigation';
import en from '../i18n/dictionaries/en';
import fr from '../i18n/dictionaries/fr';

export default function NotFound() {
  const lang = useParams()?.lang === 'en' ? 'en' : 'fr';
  const t = (lang === 'en' ? en : fr).notFound;
  return (
    <main className="lost">
      <h1>{t.title}</h1>
      <p>{t.body}</p>
      <a className="btn solid" href={`/${lang}`}>{t.home}</a>
    </main>
  );
}
