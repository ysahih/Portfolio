import Image from 'next/image';
import type { ReactNode } from 'react';
import Maze from '../components/Maze';
import CitationCheck from '../components/CitationCheck';
import Approval from '../components/Approval';
import WebhookRace from '../components/WebhookRace';
import ShellLexer from '../components/ShellLexer';
import SelfTest from '../components/SelfTest';
import ThemeToggle from '../components/ThemeToggle';
import ContactForm from '../components/ContactForm';
import { PERSON, PROJECTS, OTHER } from '../data/links';
import { getDictionary, type Dictionary } from '../i18n/get-dictionary';
import type { Locale } from '../i18n/config';

type Labels = Dictionary['work'];

function Links({ t, repo, demo, name }: { t: Labels; repo: string; demo?: string; name: string }) {
  return (
    <p className="row links">
      {demo && <a className="btn solid" href={demo}>{t.demo}<span className="sr"> {name}</span></a>}
      <a className="btn" href={repo}>{t.code}<span className="sr"> {name}</span></a>
    </p>
  );
}

function Case({ t, id, copy, demo, children }: {
  t: Labels;
  id: 'sentinel' | 'automation' | 'billing' | 'sash';
  copy: { title: string; body: string; note?: string };
  demo: ReactNode;
  children?: ReactNode;
}) {
  const p = PROJECTS[id];
  return (
    <article className={`band case ${id}`} id={id}>
      <div className="copy">
        <h3>{copy.title}</h3>
        <p>{copy.body}</p>
        {copy.note && <p>{copy.note}</p>}
        {children}
        {p.stack.length > 1 && <p className="stack">{p.stack.join(', ')}</p>}
        <Links t={t} repo={p.repo} demo={'demo' in p ? p.demo : undefined} name={id} />
      </div>
      {demo}
    </article>
  );
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Locale; // the layout has already refused anything else
  const t = getDictionary(lang);
  const other = lang === 'fr' ? 'en' : 'fr';
  // Read at build time: without a Resend key the form is left out, so nobody
  // meets a form that cannot deliver.
  const hasForm = Boolean(process.env.RESEND_API_KEY);

  return (
    <>
      <a className="skip" href="#main">{t.nav.skip}</a>
      <header className="top">
        <a className="mark" href="#top" aria-label={t.nav.home}>YS</a>
        <nav aria-label={t.nav.label}>
          <a href="#work">{t.nav.work}</a>
          <a href="#experience">{t.nav.experience}</a>
          <a href="#background">{t.nav.background}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <a className="lang" href={t.nav.other.href} lang={t.nav.other.lang} hrefLang={t.nav.other.lang}>{t.nav.other.label}</a>
        <ThemeToggle label={t.nav.theme} />
      </header>

      <main id="main">
        <section className="hero" id="top">
          <Maze t={t.maze} />
          <div className="intro">
            <h1>{PERSON.name}</h1>
            <Image className="photo" src={PERSON.photo} alt="" width={200} height={200} priority sizes="160px" />
            <div className="lead">
              <p className="role">{t.hero.role}</p>
              <p>{t.hero.statement}</p>
              <p className="row">
                <a className="btn solid" href={PERSON.cv[lang].href} download={PERSON.cv[lang].file}>{t.hero.cv}</a>
                <a className="btn" href={`mailto:${PERSON.email}`}>{t.hero.contact}</a>
                <a className="btn plain" href={PERSON.cv[other].href} download={PERSON.cv[other].file} lang={other} hrefLang={other}>{t.hero.cvOther}</a>
              </p>
            </div>
            <dl className="facts">
              {t.hero.facts.map((f) => <div key={f.term}><dt>{f.term}</dt><dd>{f.value}</dd></div>)}
            </dl>
          </div>
        </section>

        <section id="work" aria-labelledby="work-title">
          <div className="band open">
            <h2 id="work-title">{t.work.title}</h2>
            <p>{t.work.intro}</p>
          </div>
          <Case t={t.work} id="sentinel" copy={t.sentinel} demo={<CitationCheck t={t.sentinel.demo} />}>
            <dl className="results">
              {t.sentinel.results.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
            </dl>
          </Case>
          <Case t={t.work} id="automation" copy={t.automation} demo={<Approval t={t.automation.demo} />} />
          <Case t={t.work} id="billing" copy={t.billing} demo={<WebhookRace t={t.billing.demo} />} />
          <Case t={t.work} id="sash" copy={t.sash} demo={<ShellLexer t={t.sash.demo} />} />
        </section>

        <section className="band self" id="checks" aria-labelledby="checks-title">
          <h2 id="checks-title">{t.checks.title}</h2>
          <div><SelfTest t={t.checks} source={`${PERSON.source}/blob/master/app/lib/checks.ts`} /></div>
        </section>

        <section className="band others" aria-labelledby="others-title">
          <h2 id="others-title">{t.other.title}</h2>
          <ul>
            {OTHER.map((id) => (
              <li key={id}>
                <h3><a href={PROJECTS[id].repo}>{t.other.items[id].name}</a></h3>
                <p>{t.other.items[id].text}</p>
                <p className="stack">{PROJECTS[id].stack.join(', ')}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="band job" id="experience" aria-labelledby="job-title">
          <div className="job-head">
            <h2 id="job-title">{t.experience.title}</h2>
            <p>{t.experience.place}</p>
          </div>
          <dl className="figures">
            {t.experience.figures.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
          </dl>
          <ul className="points">
            {t.experience.points.map((p) => <li key={p.head}><h3>{p.head}</h3><p>{p.text}</p></li>)}
            <li><h3>{t.experience.before}</h3><p>{t.experience.freelance}</p></li>
          </ul>
        </section>

        <section className="band back" id="background" aria-labelledby="back-title">
          <div>
            <h2 id="back-title">{t.background.title}</h2>
            <ol className="schools">
              {t.background.schools.map((s) => <li key={s.name}><h3>{s.name}</h3><p className="when">{s.when}</p><p>{s.text}</p></li>)}
            </ol>
          </div>
          <div>
            <h2>{t.background.skillsTitle}</h2>
            <dl className="skills">
              {t.background.skills.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.items}</dd></div>)}
              <div><dt>{t.background.languagesTitle}</dt><dd>{t.background.languages.map((l) => (l.level ? `${l.name} (${l.level})` : l.name)).join(', ')}</dd></div>
            </dl>
          </div>
        </section>

        <section className="band contact" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">{t.contact.title}</h2>
          <p>{t.contact.body}</p>
          <p className="reach">
            <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
            <a href={PERSON.telHref}>{PERSON.tel}</a>
          </p>
          {hasForm && <ContactForm t={t.contact.form} />}
          <p className="row">
            <a className="btn solid" href={PERSON.cv[lang].href} download={PERSON.cv[lang].file}>{t.hero.cv}</a>
            <a className="btn" href={PERSON.linkedin}>LinkedIn</a>
            <a className="btn" href={PERSON.github}>GitHub</a>
            <a className="btn" href={PERSON.x}>X</a>
          </p>
        </section>
      </main>
      <footer className="band foot">
        <span>© 2026 {PERSON.name}</span>
        <a href={PERSON.source}>{t.footer.source}</a>
      </footer>
    </>
  );
}
