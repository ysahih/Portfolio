import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { locales, isLocale } from '../i18n/config';
import { getDictionary } from '../i18n/get-dictionary';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateImageMetadata({ params }: { params: { lang: string } | Promise<{ lang: string }> }) {
  const segment = (await params).lang;
  const lang = isLocale(segment) ? segment : 'fr';
  return [{ id: 'og', size, contentType, alt: getDictionary(lang).meta.ogAlt }];
}

const [YELLOW, BLUE, DEEP, PAPER, INK] = ['#f6b73c', '#2437e0', '#1422a0', '#f6f6fa', '#121442'];

/* The corridor from the hero: ceiling, floor and walls drawn in perspective. */
export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const segment = (await params).lang;
  const lang = isLocale(segment) ? segment : 'fr';
  const { meta } = getDictionary(lang);
  const font = readFileSync(join(process.cwd(), 'app/fonts/archivo-black.woff'));

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: PAPER, color: INK, fontFamily: 'Archivo' }}>
        <svg width="1200" height="330" viewBox="0 0 1200 330" style={{ position: 'absolute', top: 0, left: 0 }}>
          <rect width="1200" height="180" fill={YELLOW} />
          <path d="M0 0 430 130V230L0 330Z" fill={BLUE} />
          <path d="M1200 0 770 130V230L1200 330Z" fill={DEEP} />
          <path d="M430 130H540V230H430ZM660 130H770V230H660Z" fill={DEEP} />
          <path d="M540 150H660V210H540Z" fill={BLUE} />
        </svg>
        <div style={{ position: 'absolute', left: 64, bottom: 52, display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 126, letterSpacing: -5, lineHeight: 1 }}>Youssef Sahih</div>
          <div style={{ fontSize: 38, marginTop: 22 }}>{meta.ogRole}</div>
          <div style={{ fontSize: 30, marginTop: 10, color: BLUE }}>{meta.ogLine}</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Archivo', data: font, weight: 400 }] }
  );
}
