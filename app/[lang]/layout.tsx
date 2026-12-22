import '../globals.css';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import { locales, isLocale, SITE_URL, type Locale } from '../i18n/config';
import { getDictionary } from '../i18n/get-dictionary';
import { PERSON } from '../data/links';

// One variable family, width and weight axes: wide for titles, normal for text.
const archivo = localFont({
  src: '../fonts/archivo.woff2',
  weight: '100 900',
  variable: '--archivo',
  display: 'swap',
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6b73c' },
    { media: '(prefers-color-scheme: dark)', color: '#2437e0' },
  ],
};

// Applies a saved theme before first paint. Without one, the system decides.
const THEME = `try{var t=localStorage.getItem('theme-v2');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

// Only /fr and /en exist; any other first segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  const url = `${SITE_URL}/${lang}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    authors: [{ name: PERSON.name }],
    alternates: {
      canonical: url,
      languages: {
        fr: `${SITE_URL}/fr`,
        en: `${SITE_URL}/en`,
        'x-default': `${SITE_URL}/fr`,
      },
    },
    openGraph: {
      type: 'profile',
      url,
      siteName: PERSON.name,
      locale: meta.ogLocale,
      alternateLocale: lang === 'fr' ? ['en_US'] : ['fr_FR'],
      title: meta.title,
      description: meta.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
    icons: {
      icon: '/logo-128.png',
      apple: '/logo-128.png',
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: segment } = await params;
  if (!isLocale(segment)) notFound();
  const lang: Locale = segment;
  const dict = getDictionary(lang);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PERSON.name,
    url: `${SITE_URL}/${lang}`,
    image: `${SITE_URL}${PERSON.photo}`,
    description: dict.meta.description,
    jobTitle: 'Software Engineer',
    address: { '@type': 'PostalAddress', addressLocality: 'Argenteuil', postalCode: '95100', addressCountry: 'FR' },
    email: PERSON.email,
    telephone: PERSON.telHref.slice(4),
    knowsLanguage: ['ar', 'en', 'fr'],
    affiliation: { '@type': 'EducationalOrganization', name: '42 Paris' },
    alumniOf: { '@type': 'EducationalOrganization', name: '1337 Coding School (42 Network)' },
    sameAs: [
      'https://github.com/ysahih',
      'https://www.linkedin.com/in/youssef-sahih/',
      'https://x.com/uc3f02',
    ],
    knowsAbout: ['Python', 'FastAPI', 'PostgreSQL', 'RAG', 'LLM agents', 'TypeScript', 'React', 'Playwright', 'C'],
  };

  return (
    <html lang={lang} className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
