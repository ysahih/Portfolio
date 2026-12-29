import type { Dictionary } from './en';

/* Dictionnaire français, langue par défaut du site.
   "~" devient une espace insécable (avant : ; ? ! % et dans les guillemets). */
const raw: Dictionary = {
  meta: {
    title: 'Youssef Sahih, développeur full-stack et IA, alternance janvier à avril 2027, Paris',
    description:
      'Développeur full-stack et IA à 42 Paris, je cherche une alternance de 24 mois, début de janvier à avril 2027, en Île-de-France. Essayez mon moteur 3D en C, mon vérificateur de citations et mes webhooks concurrents dans votre navigateur.',
    ogLocale: 'fr_FR',
    ogRole: 'Développeur full-stack et IA',
    ogLine: 'Alternance de 24 mois, début de janvier à avril 2027, Paris',
    ogAlt: 'Youssef Sahih, développeur full-stack et IA, cherche une alternance, début de janvier à avril 2027, à Paris',
  },
  nav: {
    label: 'Principale', home: 'Youssef Sahih, haut de page', skip: 'Aller au contenu',
    work: 'Projets', experience: 'Expérience', background: 'Parcours', contact: 'Contact',
    other: { label: 'English', href: '/en', lang: 'en' },
    theme: 'Passer du thème clair au thème sombre',
  },
  hero: {
    role: 'Développeur full-stack et IA',
    statement: 'Je construis des applications entières, de l’interface à la base de données. Je crée et j’évalue aussi des agents LLM en Python. Je livre les tests qui prouvent que tout fonctionne. Trois ans d’expérience, dont 26 mois en production.',
    cv: 'Télécharger mon CV', cvOther: 'English résumé', contact: 'M’écrire',
    facts: [
      { term: 'Je cherche', value: 'Une alternance de 24 mois' },
      { term: 'Début', value: 'De janvier à avril 2027' },
      { term: 'Rythme', value: '2 semaines en entreprise, 1 semaine à l’école' },
      { term: 'École', value: 'Sans frais, 42 Paris est gratuite' },
      { term: 'Lieu', value: 'Paris et Île-de-France' },
    ],
  },
  maze: {
    caption: 'Voici cub3D, le moteur 3D que j’ai écrit en C avec un coéquipier en 2023. Le même code source tourne ici en WebAssembly, dans un labyrinthe en forme de mes initiales.',
    canvas: 'Vue à la première personne d’un labyrinthe 3D, dessinée en direct par un programme en C',
    play: 'Prendre les commandes', stop: 'Rendre les commandes', pause: 'Pause', resume: 'Reprendre',
    help: 'Flèches pour tourner et avancer, Q et D pour les pas de côté, Échap pour arrêter.',
    forward: 'Avancer', back: 'Reculer', left: 'Tourner à gauche', right: 'Tourner à droite',
    map: 'Plan du labyrinthe~: les murs forment les lettres Y et S',
  },
  work: {
    title: 'Ne lisez pas mes projets. Lancez-les.',
    intro: 'Quatre réalisations, réduites chacune à leur partie difficile. Changez les entrées et essayez de les mettre en défaut.',
    code: 'Code', demo: 'Démo en ligne',
  },
  sentinel: {
    title: 'Sentinel vérifie ses propres citations',
    body: 'Une plateforme open source qui répond aux questions à partir des documents d’une organisation, en français ou en anglais. Le modèle doit citer sa source, et chaque citation est comparée au texte avant d’être affichée. Son agent peut proposer des modifications, mais une personne valide chacune d’elles.',
    note: 'Le plus difficile~: garder un petit modèle local honnête, et le faire refuser quand les documents ne répondent pas.',
    results: [
      { value: '80', label: 'questions et tâches de référence dans le jeu d’évaluation' },
      { value: '0,95 à 1,0', label: 'de rappel@8 en recherche hybride' },
      { value: '0,92', label: 'd’exactitude des réponses avec un modèle local 7B' },
    ],
    demo: {
      source: 'Document source (entreprise fictive)', quote: 'Citation donnée par le modèle',
      presets: [
        { label: 'Exacte', text: 'the SLO is breached' },
        { label: 'Abrégée avec …', text: 'SEV1 and SEV2: 100 % … counts against the error budget' },
        { label: 'Un chiffre modifié', text: 'Planned maintenance announced 14 days in advance is excluded' },
        { label: 'Paraphrasée', text: 'Maintenance does not count towards downtime' },
      ],
      ok: 'Vérifiée. La citation est dans la source, surlignée ci-dessus.',
      short: 'Refusée. Trop courte pour prouver quoi que ce soit.',
      missing: 'Refusée. La source ne dit jamais~:',
      port: 'La même vérification que citations.py dans Sentinel, portée en TypeScript.',
    },
  },
  automation: {
    title: 'L’agent demande. Vous décidez.',
    body: 'Quatre workflows n8n relient Sentinel à une boîte mail, un tableur, la messagerie de l’équipe et un résumé hebdomadaire. Dans celui-ci, un incident lance l’agent, et tout ce qu’il veut modifier attend une personne. Ici, cette personne, c’est vous.',
    note: 'n8n est auto-hébergé et utilise deux jetons aux droits séparés. Sans réponse, c’est non~: l’action est refusée après 60 minutes.',
    demo: {
      canvas: 'Le workflow n8n, avec le chemin déjà parcouru en surbrillance',
      loading: 'Chargement du workflow…', failed: 'Le workflow n’a pas pu être chargé. Rechargez la page pour réessayer.',
      paused: 'En pause sur', node: 'En cours',
      needed: 'Validation demandée pour l’incident', wants: 'L’agent veut faire cette modification~:',
      approve: 'Approuver', reject: 'Refuser', ignore: 'Ne pas répondre',
      approved: 'Alerte créée, parce que vous l’avez approuvée.',
      rejected: 'Rien n’a changé. Le refus a été enregistré.',
      timedOut: 'Rien n’a changé. Sans réponse après 60 minutes, le workflow a refusé.',
      again: 'Relancer',
      note: 'La page exécute le fichier du workflow tel qu’il est dans le dépôt. Les réponses de Sentinel sont simulées.',
    },
  },
  billing: {
    title: 'Huit copies d’un webhook, une seule facture',
    body: 'Stripe peut livrer le même événement plusieurs fois en même temps. Si le code vérifie d’abord et écrit ensuite, plusieurs copies passent entre les deux. billing-service insère d’abord l’identifiant de l’événement, dans la même transaction que la modification~: la base de données désigne un seul gagnant.',
    note: 'Dans le dépôt, un test envoie 8 vraies copies en même temps à PostgreSQL. Ceci est un modèle de cette course.',
    demo: {
      strategy: 'Stratégie', naive: 'Vérifier, puis écrire', safe: 'Insérer d’abord',
      crash: 'Faire planter la première livraison', run: 'Renvoyer 8 webhooks',
      delivery: 'Livraison', processed: 'traitée', duplicate: 'doublon', failed: 'plantée',
      legend: { check: 'cherche l’événement', wait: 'attend le verrou', apply: 'écrit la facture' },
      one: 'facture enregistrée. Correct.', many: 'factures enregistrées. Le client est facturé plusieurs fois.',
      chart: 'Chronologie de 8 livraisons simultanées',
    },
  },
  sash: {
    title: 'Sash lit vos commandes comme un shell',
    body: 'Un shell Unix de type Bash en C, projet d’équipe à 42~: pipes, redirections, heredocs, variables et signaux. Voici son analyseur lexical et syntaxique d’origine, compilé en WebAssembly.',
    demo: {
      input: 'Tapez une ligne de commande',
      presets: ['cat < in.txt | grep "$USER" >> out.txt', 'cat << EOF | wc -l', "echo '$HOME' $HOME", 'ls | | wc', 'echo "non fermé'],
      ok: 'Valide. Sash exécuterait cette ligne.', empty: 'Tapez une commande pour voir ses éléments.', loading: 'Chargement de l’analyseur…',
      failed: 'L’analyseur n’a pas pu être chargé. Rechargez la page pour réessayer.',
      types: { space: 'espace', pipe: 'pipe', variable: 'variable', word: 'mot', quote: 'guillemet', redirect: 'redirection', heredoc: 'heredoc', wildcard: 'joker' },
    },
  },
  checks: {
    title: 'Cette page se teste elle-même',
    pending: 'Vérifications en cours dans votre navigateur…',
    passed: '{ok} vérifications sur {n} réussies dans votre navigateur, en {ms} ms.',
    failed: '{bad} vérifications sur {n} ont échoué dans votre navigateur.',
    body: 'Elles couvrent le code des démos ci-dessus, avec les cas du fichier de tests de Sentinel.',
    again: 'Les relancer', source: 'Lire les vérifications', show: 'Afficher toutes les vérifications',
    ok: 'réussi', bad: 'échoué',
    groups: { citations: 'Citations', webhooks: 'Webhooks', shell: 'Shell', maze: 'Labyrinthe', automation: 'Workflow n8n' },
  },
  other: {
    title: 'Autres projets',
    items: {
      sentra: { name: 'Sentra', text: 'Assistant de réunion pour ordinateur, réalisé pour un défi de recrutement. Transcrit hors ligne avec whisper.cpp ou dans le cloud, puis répond aux questions sur les transcriptions avec Claude.' },
      cub3d: { name: 'cub3D', text: 'Le moteur 3D en haut de cette page. Écrit en C, à deux.' },
      transcendence: { name: 'ft_transcendence', text: 'Pong multijoueur en temps réel~: matchmaking, chat, OAuth et double authentification. Réalisé à quatre à 1337.' },
      irc: { name: 'Serveur IRC', text: 'Gère de nombreux clients à la fois sur des sockets non bloquants, sans bibliothèque réseau. Projet d’équipe à 42.' },
      inception: { name: 'Inception', text: 'Nginx, WordPress et MariaDB en TLS, chaque image construite à partir d’un Dockerfile écrit à la main.' },
      cve: { name: 'CVE Vulnerability Analyzer', text: 'Récupère les fiches de vulnérabilités de la base nationale américaine et en fait un tableau filtrable.' },
    },
  },
  experience: {
    title: '26 mois en production chez Im’enSe',
    place: 'Développeur front-end chez un éditeur belge de logiciels QHSE. Août 2024 à octobre 2026, en anglais.',
    figures: [
      { value: '138', label: 'pull requests fusionnées après revue' },
      { value: '109', label: 'specs Cypress sous ma responsabilité' },
      { value: '133', label: 'tests Playwright en CI' },
      { value: '7', label: 'langues en production' },
    ],
    points: [
      { head: 'Responsable des tests end-to-end.', text: 'Exécutés sur un réseau simulé et sur un vrai back-end. J’ai aussi empêché les exécutions parallèles en CI de corrompre les données de test partagées.' },
      { head: 'Couche de données.', text: '13 modules RTK Query avec invalidation du cache par tags, et des contrats REST définis avec l’équipe back-end.' },
      { head: 'Design tokens.', text: 'Ils sont devenus le système de couleurs de plus de 450 fichiers de composants.' },
      { head: 'Les bugs qui se cachent.', text: 'Une clé de cache qui mélangeait des résultats filtrés, des hooks à l’ordre instable et des mises à jour optimistes trop précoces.' },
      { head: 'Des fonctionnalités livrées.', text: 'Plus de 30 modules React en TypeScript. Un de mes composants a rejoint la bibliothèque partagée.' },
    ],
    before: 'Avant cela',
    freelance: 'Développeur web freelance, décembre 2022 à août 2024. Sites et applications pour des clients directs, du cadrage au déploiement, en parallèle de mes études. Le code appartient aux clients.',
  },
  background: {
    title: 'Parcours',
    schools: [
      { name: '42 Paris', when: 'Depuis nov. 2026', text: 'Préparation du titre «~Expert en architecture informatique~», niveau 7 (RNCP 39774). Niveau 14, expérience professionnelle validée, éligible à une alternance de 24 mois.' },
      { name: '1337, réseau 42', when: '2022 à oct. 2026', text: 'Khouribga, Maroc. Programmation système et réseau, algorithmique et bases de données, par projets et revue entre pairs, sans cours magistraux.' },
      { name: 'Université Chouaïb Doukkali', when: '2019 à 2022', text: 'El Jadida, Maroc. DEUG d’études anglaises.' },
      { name: 'Baccalauréat', when: '2019', text: 'Sciences Physiques (PC).' },
    ],
    skillsTitle: 'Mes outils',
    skills: [
      { label: 'IA', items: 'RAG, LangGraph, MCP, n8n, évaluation de LLM, Ollama, API Claude, API Gemini, whisper.cpp' },
      { label: 'Back-end', items: 'Python, FastAPI, SQLAlchemy, Node.js, NestJS, Express, REST, WebSockets, C, C++98' },
      { label: 'Données', items: 'PostgreSQL, pgvector, SQL, Prisma, MySQL, MongoDB' },
      { label: 'Front-end', items: 'TypeScript, React, Next.js, Redux Toolkit, RTK Query, Tailwind CSS, Electron' },
      { label: 'Tests', items: 'Playwright, Cypress, Vitest, Jest, React Testing Library, simulation du réseau' },
      { label: 'Livraison', items: 'Docker, GitHub Actions, Nginx, Vercel, Railway, serveurs Linux' },
      { label: 'Sécurité', items: 'JWT, OAuth 2.0, double authentification, rotation des refresh tokens, rate limiting' },
    ],
    languagesTitle: 'Langues',
    languages: [
      { name: 'Arabe', level: 'langue maternelle' },
      { name: 'Anglais', level: 'C1, langue de travail' },
      { name: 'Français', level: '' },
    ],
  },
  contact: {
    title: 'Vous recrutez un alternant pour début 2027~?',
    body: 'Écrivez-moi ou appelez-moi. J’habite à Argenteuil (95) et je peux travailler partout en Île-de-France.',
    form: {
      name: 'Votre nom', email: 'Votre e-mail', subject: 'Objet', message: 'Message',
      send: 'Envoyer le message', sending: 'Envoi en cours…', sent: 'Message envoyé. Je vous répondrai par e-mail.',
      error: 'Le message n’a pas été envoyé. Réessayez, ou écrivez-moi directement par e-mail.',
    },
  },
  footer: { source: 'Code source de ce site' },
  notFound: { title: 'Cul-de-sac', body: 'Il n’y a pas de page à cette adresse.', home: 'Revenir au départ' },
};

const nbsp = <T,>(v: T): T =>
  (typeof v === 'string' ? v.replace(/~/g, '\u00a0')
  : Array.isArray(v) ? v.map(nbsp)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, nbsp(x)]))
  : v) as T;

export default nbsp(raw);
