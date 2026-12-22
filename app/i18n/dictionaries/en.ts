/* Source of truth for the Dictionary type: fr.ts must have the same shape. */
const en = {
  meta: {
    title: 'Youssef Sahih, software engineer (AI & back-end), apprenticeship January 2027, Paris',
    description:
      'Software engineer at 42 Paris, looking for a 24-month apprenticeship (alternance) from January 2027 in Île-de-France. Run my C raycaster, my citation checker and a webhook race in your browser.',
    ogLocale: 'en_US',
    ogRole: 'Software engineer, AI and back-end',
    ogLine: '24-month apprenticeship from January 2027, Paris',
    ogAlt: 'Youssef Sahih, software engineer, looking for an apprenticeship from January 2027 in Paris',
  },
  nav: {
    label: 'Main', home: 'Youssef Sahih, top of page', skip: 'Skip to content',
    work: 'Work', experience: 'Experience', background: 'Background', contact: 'Contact',
    other: { label: 'Français', href: '/fr', lang: 'fr' },
    theme: 'Switch between light and dark',
  },
  hero: {
    role: 'Software engineer, AI and back-end',
    statement: 'I build back-ends and AI tools, and I ship the tests that prove they work. Three years of experience, 26 months of it in production.',
    cv: 'Download résumé', cvOther: 'CV en français', contact: 'Email me',
    facts: [
      { term: 'Looking for', value: '24-month apprenticeship (alternance)' },
      { term: 'Start', value: 'January 2027' },
      { term: 'Rhythm', value: '2 weeks company, 1 week school' },
      { term: 'Where', value: 'Paris and Île-de-France' },
    ],
  },
  maze: {
    caption: 'This is cub3D, the raycaster I wrote in C with a teammate in 2023. The same source now runs here as WebAssembly, in a maze shaped like my initials.',
    canvas: 'First-person view of a 3D maze, drawn live by a C program',
    play: 'Take the controls', stop: 'Hand back the controls', pause: 'Pause', resume: 'Resume',
    help: 'Arrow keys to turn and move, A and D to sidestep, Esc to stop.',
    forward: 'Move forward', back: 'Move back', left: 'Turn left', right: 'Turn right',
    map: 'Map of the maze: the walls spell Y S',
  },
  work: {
    title: 'Don’t read about my work. Run it.',
    intro: 'Three things I built, each reduced to the part that was hard. Change the inputs and try to break them.',
    code: 'Code', demo: 'Live demo',
  },
  sentinel: {
    title: 'Sentinel checks its own citations',
    body: 'An open-source platform that answers questions from an organisation’s documents, in French or English. The model must quote its source, and every quote is checked against the text before you see it. Its agent can propose changes, but a person approves each one.',
    note: 'The hard part was keeping a small local model honest: making it refuse when the documents don’t answer.',
    results: [
      { value: '80', label: 'reference questions and tasks in the evaluation set' },
      { value: '0.95 to 1.0', label: 'recall@8 with hybrid search' },
      { value: '0.92', label: 'answer accuracy with a local 7B model' },
    ],
    demo: {
      source: 'Source document (fictional company)', quote: 'Quote claimed by the model',
      presets: [
        { label: 'Exact', text: 'the SLO is breached' },
        { label: 'Shortened with …', text: 'SEV1 and SEV2: 100 % … counts against the error budget' },
        { label: 'One number changed', text: 'Planned maintenance announced 14 days in advance is excluded' },
        { label: 'Paraphrased', text: 'Maintenance does not count towards downtime' },
      ],
      ok: 'Verified. The quote is in the source, highlighted above.',
      short: 'Rejected. Too short to prove anything.',
      missing: 'Rejected. The source never says:',
      port: 'The same check as Sentinel’s citations.py, ported to TypeScript.',
    },
  },
  billing: {
    title: 'Eight copies of one webhook, one invoice',
    body: 'Stripe can deliver the same event several times at once. If the code checks first and writes second, several copies slip through the gap. billing-service inserts the event id first, in the same transaction as the change, so the database picks a single winner.',
    note: 'In the repository, a test sends 8 real copies at once to PostgreSQL. This is a model of that race.',
    demo: {
      strategy: 'Strategy', naive: 'Check, then write', safe: 'Insert first',
      crash: 'Crash the first delivery', run: 'Send 8 webhooks again',
      delivery: 'Delivery', processed: 'processed', duplicate: 'duplicate', failed: 'crashed',
      legend: { check: 'looks up the event', wait: 'waits for the lock', apply: 'writes the invoice' },
      one: 'invoice recorded. Correct.', many: 'invoices recorded. The customer is billed several times.',
      chart: 'Timeline of 8 simultaneous deliveries',
    },
  },
  sash: {
    title: 'Sash reads what you type like a shell',
    body: 'A Bash-like Unix shell in C, built as a 42 team project: pipes, redirections, heredocs, variables and signals. Below is its original lexer and syntax analyser, compiled to WebAssembly.',
    demo: {
      input: 'Type a command line',
      presets: ['cat < in.txt | grep "$USER" >> out.txt', 'cat << EOF | wc -l', "echo '$HOME' $HOME", 'ls | | wc', 'echo "unclosed'],
      ok: 'Valid. Sash would run this line.', empty: 'Type a command to see its tokens.', loading: 'Loading the lexer…',
      failed: 'The lexer could not load. Reload the page to try again.',
      types: { space: 'space', pipe: 'pipe', variable: 'variable', word: 'word', quote: 'quote', redirect: 'redirect', heredoc: 'heredoc', wildcard: 'wildcard' },
    },
  },
  checks: {
    title: 'This page tests itself',
    pending: 'Running the checks in your browser…',
    passed: '{ok} of {n} checks passed in your browser, in {ms} ms.',
    failed: '{bad} of {n} checks failed in your browser.',
    body: 'They cover the code behind the demos above, including the cases from Sentinel’s own test file.',
    again: 'Run them again', source: 'Read the checks', show: 'Show every check',
    ok: 'passed', bad: 'failed',
    groups: { citations: 'Citations', webhooks: 'Webhooks', shell: 'Shell', maze: 'Maze' },
  },
  other: {
    title: 'Also built',
    items: {
      sentra: { name: 'Sentra', text: 'Desktop meeting assistant built for a hiring challenge. Transcribes offline with whisper.cpp or in the cloud, then answers questions about the transcripts through Claude.' },
      cub3d: { name: 'cub3D', text: 'The raycaster at the top of this page. Built in C by a team of two.' },
      transcendence: { name: 'ft_transcendence', text: 'Real-time multiplayer Pong with matchmaking, chat, OAuth and two-factor sign-in. Built by a team of four at 1337.' },
      irc: { name: 'IRC server', text: 'Handles many clients at once over raw non-blocking sockets, with no networking library. 42 team project.' },
      inception: { name: 'Inception', text: 'Nginx, WordPress and MariaDB over TLS, each image built from a hand-written Dockerfile.' },
      cve: { name: 'CVE Vulnerability Analyzer', text: 'Pulls vulnerability records from the US national database and turns them into a table you can filter.' },
    },
  },
  experience: {
    title: '26 months in production at Im’enSe',
    place: 'Front-end developer, Belgian QHSE software company. Aug 2024 to Oct 2026, working in English.',
    figures: [
      { value: '138', label: 'pull requests merged after review' },
      { value: '109', label: 'Cypress specs owned' },
      { value: '133', label: 'Playwright tests in CI' },
      { value: '7', label: 'languages in production' },
    ],
    points: [
      { head: 'Owned the end-to-end tests.', text: 'They ran against both a mocked network and a live back-end. I also stopped parallel CI runs from corrupting the shared test data.' },
      { head: 'Built the data layer.', text: '13 RTK Query modules with tag-based cache invalidation, and REST contracts agreed with the back-end team.' },
      { head: 'Introduced design tokens.', text: 'They became the colour system for more than 450 component files.' },
      { head: 'Fixed the bugs that hide.', text: 'A cache key that merged different filtered results, hooks that ran in an unstable order, and optimistic updates that landed too early.' },
      { head: 'Shipped features.', text: 'More than 30 React modules in TypeScript. One of my components was promoted to the shared library.' },
    ],
    before: 'Before that',
    freelance: 'Freelance web developer, Dec 2022 to Aug 2024. Websites and web apps for direct clients, from scoping to deployment, alongside my studies. The code belongs to the clients.',
  },
  background: {
    title: 'Background',
    schools: [
      { name: '42 Paris', when: 'Since Nov 2026', text: 'Preparing “Expert en architecture informatique”, a level 7 title (RNCP 39774). Level 14, internship requirement validated, eligible for a 24-month apprenticeship.' },
      { name: '1337, 42 Network', when: '2022 to Oct 2026', text: 'Khouribga, Morocco. Systems and network programming, algorithms and databases, learned through projects and peer review, with no lectures.' },
      { name: 'Chouaïb Doukkali University', when: '2022 to 2023', text: 'El Jadida, Morocco. DEUG in English studies.' },
    ],
    skillsTitle: 'What I work with',
    skills: [
      { label: 'AI', items: 'RAG, LangGraph, MCP, LLM evaluation, Ollama, Claude API, Gemini API, whisper.cpp' },
      { label: 'Back-end', items: 'Python, FastAPI, SQLAlchemy, Node.js, NestJS, Express, REST, WebSockets, C, C++98' },
      { label: 'Data', items: 'PostgreSQL, pgvector, SQL, Prisma, MySQL, MongoDB' },
      { label: 'Front-end', items: 'TypeScript, React, Next.js, Redux Toolkit, RTK Query, Tailwind CSS, Electron' },
      { label: 'Testing', items: 'Playwright, Cypress, Vitest, Jest, React Testing Library, network mocking' },
      { label: 'Delivery', items: 'Docker, GitHub Actions, Nginx, Vercel, Railway, Linux servers' },
      { label: 'Security', items: 'JWT, OAuth 2.0, two-factor sign-in, refresh token rotation, rate limiting' },
    ],
    languagesTitle: 'Languages',
    languages: [
      { name: 'Arabic', level: 'native' },
      { name: 'English', level: 'C1, working language' },
      { name: 'French', level: 'A2, improving' },
    ],
  },
  contact: {
    title: 'Hiring an apprentice for January 2027?',
    body: 'Write or call. I’m based in Argenteuil (95) and can work anywhere in Île-de-France.',
    form: {
      name: 'Your name', email: 'Your email', subject: 'Subject', message: 'Message',
      send: 'Send message', sending: 'Sending…', sent: 'Message sent. I’ll reply by email.',
      error: 'The message was not sent. Try again, or email me directly.',
    },
  },
  footer: { source: 'Source code of this site' },
  notFound: { title: 'Dead end', body: 'There is no page at this address.', home: 'Back to the start' },
};

export type Dictionary = typeof en;
export default en;
