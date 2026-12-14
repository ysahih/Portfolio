import type { Dictionary } from './en';

/* Dictionnaire français (langue par défaut du site).
   Typographie : espace insécable ( ) avant « : ? ; » et à l'intérieur des guillemets.
   Dans les paragraphes, **texte** est rendu en couleur d'accent. */

const fr: Dictionary = {
  meta: {
    title: 'Youssef Sahih — Software Engineer IA & back-end · Alternance janvier 2027 · Paris',
    description:
      'Software engineer à 42 Paris (RNCP 7), je recherche une alternance de 24 mois dès janvier 2027 en Île-de-France : software engineering, IA, data ou back-end.',
    ogAlt: 'Youssef Sahih — Software Engineer IA & back-end, alternance janvier 2027, Paris',
    ogTagline: 'Alternance de 24 mois · rentrée de janvier 2027 · Paris',
    ogRole: 'Software Engineer · IA & back-end',
    ogLocale: 'fr_FR',
    jobTitle: 'Software Engineer',
  },

  nav: {
    items: {
      home: 'Accueil',
      about: 'À propos',
      skills: 'Compétences',
      experience: 'Expérience',
      projects: 'Projets',
      education: 'Formation',
      contact: 'Contact',
    },
    homeAria: 'Youssef Sahih — retour en haut',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    toLight: 'Passer en mode clair',
    toDark: 'Passer en mode sombre',
    langSwitch: { label: 'EN', aria: 'Read in English', href: '/en', hrefLang: 'en' },
  },

  hero: {
    title: 'Software Engineer — IA & back-end Python',
    availability: 'Recherche une alternance de 24 mois · rentrée de janvier 2027 · Paris / Île-de-France',
    headline:
      'Software engineer avec trois ans d’expérience, dont 26 mois en production. Je construis des back-ends fiables et des outils IA, et je mesure ce que je livre par les tests.',
    stats: [
      { value: '138', label: 'Pull requests fusionnées' },
      { value: '109', label: 'Specs Cypress' },
      { value: '133', label: 'Tests Playwright' },
    ],
    viewWork: 'Voir mes projets',
    resume: {
      primary: 'Télécharger mon CV',
      secondary: 'English résumé',
      secondaryLang: 'en',
    },
  },

  about: {
    title: 'À propos',
    paragraphs: [
      'Software engineer avec trois ans d’expérience. Mon projet principal est **Sentinel**, une plateforme open source de RAG et d’agents IA en Python (FastAPI, pgvector, LangGraph, MCP) : réponses ancrées dans les documents avec citations vérifiées, agents dont les actions attendent une validation humaine, et qualité mesurée sur 80 cas de référence. J’ai aussi construit **Sentra**, un assistant de réunion qui transcrit la voix en local avec whisper.cpp et permet d’interroger les transcriptions via l’API Claude. Côté back-end, **billing-service** gère une facturation Stripe pilotée par webhooks, dont l’idempotence est vérifiée par un test qui envoie 8 webhooks concurrents. Chez **Im’enSe**, éditeur SaaS QHSE belge, d’août 2024 à octobre 2026 : 138 pull requests fusionnées en TypeScript, une couche de données connectée aux API REST, et la responsabilité des tests end-to-end (109 specs Cypress, 133 tests Playwright en CI).',
      'Formé à **1337** (réseau 42) de 2022 à octobre 2026 : programmation système, algorithmique, architecture réseau et apprentissage entre pairs, sans cours magistraux ni formateurs. Depuis novembre 2026, je prépare à **42 Paris** le titre RNCP 39774 « Expert en architecture informatique » (niveau 7). Basé en Île-de-France, je recherche un contrat d’apprentissage de 24 mois à partir de la rentrée de janvier 2027, en software engineering, IA, data ou back-end, au rythme de deux semaines en entreprise et une semaine à l’école.',
    ],
    stats: [
      { value: '3+', label: 'Ans d’expérience' },
      { value: '138', label: 'Pull requests fusionnées' },
      { value: '7', label: 'Langues i18n en production' },
    ],
  },

  skills: {
    title: 'Compétences',
    categories: [
      { label: 'IA & LLM', skills: ['RAG', 'LangGraph', 'MCP', 'Évaluation de LLM', 'Ollama', 'API Gemini', 'Claude Code', 'Claude API', 'whisper.cpp', 'AssemblyAI', 'Intégration de LLM'] },
      { label: 'Backend & systèmes', skills: ['Python', 'FastAPI', 'SQLAlchemy', 'Node.js', 'NestJS', 'Express.js', 'Conception d’API REST', 'WebSockets', 'Socket.io', 'C', 'C++98'] },
      { label: 'Bases de données', skills: ['PostgreSQL', 'pgvector', 'MySQL', 'MongoDB', 'SQL', 'Prisma ORM', 'Modélisation relationnelle'] },
      { label: 'DevOps & CI/CD', skills: ['Git', 'CI/CD', 'Docker', 'Docker Compose', 'Nginx', 'GitHub Actions', 'Vercel', 'Railway', 'Déploiement sur VPS'] },
      { label: 'Tests & outils', skills: ['Cypress', 'Playwright', 'Jest', 'Vitest', 'React Testing Library', 'Mock réseau', 'Fixtures de test', 'Postman', 'Vite', 'Electron', 'Jira', 'Agile/Scrum'] },
      { label: 'Frontend', skills: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5/CSS', 'SCSS', 'Tailwind CSS', 'Design tokens', 'Redux Toolkit', 'RTK Query', 'Formik', 'Yup', 'react-i18next'] },
      { label: 'Authentification & sécurité', skills: ['JWT', 'OAuth 2.0', '2FA', 'Rotation des refresh tokens', 'Gestion de sessions', 'Rate limiting', 'Middleware'] },
      { label: 'Bibliothèques', skills: ['React Router v6', 'TanStack Table', 'Recharts', 'Framer Motion', 'react-dnd', 'dayjs'] },
    ],
  },

  experience: {
    title: 'Expérience professionnelle',
    subtitle: 'Mon parcours professionnel et mes principales réalisations.',
    achievementsLabel: 'Réalisations clés :',
    logoAlt: 'logo',
    items: {
      imense: {
        position: 'Développeur frontend',
        company: 'Im’enSe',
        location: 'Tanger, Maroc',
        period: 'août 2024 – oct. 2026',
        description: 'Développement d’applications web pour le secteur QHSE en React 18 et TypeScript.',
        scale: '138 pull requests fusionnées en 26 mois, sur environ 1 500 fichiers.',
        achievements: [
          'Responsable de la suite de tests end-to-end : 109 specs Cypress couvrant environ un millier d’assertions, exécutées à la fois sur un réseau mocké et sur un backend de développement réel, ainsi qu’une suite Playwright de 133 tests avec mock des routes et sélecteurs par rôle',
          'Fiabilisation du workflow CI Cypress grâce à un groupe de concurrence, pour que les exécutions parallèles ne corrompent plus le backend de test partagé',
          'Conception de la couche de données RTK Query : 13 modules d’API avec invalidation du cache par tags, répartis sur 17 fichiers',
          'Introduction de design tokens en variables CSS dans la configuration Tailwind, devenus le système de couleurs de plus de 450 fichiers de composants',
          'Création d’un ensemble de composants métier à partir de maquettes Figma, sur la base du design system interne — champs de formulaire, badges de statut, cartes KPI et cartes de données — présentés dans une route playground de l’application. Le badge de statut a été intégré à la bibliothèque partagée et repris par six écrans',
          'Développement et maintenance de plus de 30 modules React 18 en production avec TypeScript, Redux Toolkit et RTK Query',
          'Code splitting au niveau des routes, composant d’image en lazy loading avec placeholder flouté, et correction d’une clé de cache qui fusionnait des résultats filtrés en une seule entrée',
          'Résolution de bugs d’ordre d’exécution des hooks non déterministe et de problèmes de timing d’UI optimiste, par une gestion précise du cycle de vie du cache',
          'Travail sur environ 1 500 clés de traduction en 7 langues, 94 hooks personnalisés et 1 538 interfaces typées réparties sur 465 fichiers ; définition des contrats d’API REST et des payloads avec l’équipe backend',
        ],
      },
      freelance: {
        position: 'Développeur web freelance',
        company: 'Indépendant',
        location: 'À distance',
        period: 'déc. 2022 – août 2024',
        description:
          'Applications web pour des clients directs, en solo et à distance, en parallèle du cursus 1337. Du cadrage jusqu’au déploiement. Code propriété des clients, rien de public.',
        scale: '',
        achievements: [],
      },
    },
  },

  projects: {
    title: 'Projets',
    featured: 'À la une',
    filters: {
      all: 'Tous',
      personal: 'Projet personnel',
      web: 'Développement web',
      systems: 'Programmation système',
      devops: 'DevOps',
      graphics: 'Programmation graphique',
      security: 'Sécurité',
    },
    liveDemo: 'Démo',
    challengeLabel: 'Le défi\u00a0:',
    repo: 'GitHub',
    filterAria: 'Filtrer les projets par catégorie',
    items: {
      billing: {
        title: 'billing-service',
        impact: 'Facturation par abonnement Stripe, déployée',
        description:
          'Facturation pilotée par webhooks, où Stripe est la source de vérité et la base de données un modèle de lecture. Idempotence assurée par une contrainte d’unicité sur l’identifiant d’événement, écrite dans la même transaction que le changement d’état. La suite de tests envoie 8 copies du même webhook en parallèle et vérifie qu’une seule est traitée. Un test Playwright couvre le parcours complet, de la page de tarifs à un compte actif via Stripe Checkout.',
        challenge:
          '',
      },
      transcendence: {
        title: 'ft_transcendence — Plateforme multijoueur',
        impact: 'Plateforme de jeu multijoueur en temps réel',
        description:
          'Projet du réseau 42. Architecture full-stack de bout en bout : frontend Next.js, API REST NestJS, backend PostgreSQL/Prisma. Authentification JWT avec OAuth 2.0, 2FA, rotation des refresh tokens, rate limiting et guards. Multijoueur en temps réel avec Socket.io, matchmaking et chat complet avec canaux publics et privés. Conteneurisé avec Docker Compose.',
        challenge:
          'Synchroniser l’état de jeu et le chat en temps réel via Socket.io, derrière une authentification JWT, OAuth 2.0 et 2FA.',
      },
      sentinel: {
        title: 'Sentinel — plateforme RAG & agents IA',
        impact: 'Intelligence documentaire open source à la qualité mesurée',
        description:
          'Répond en français ou en anglais à partir des documents d’une organisation, chaque citation étant vérifiée contre sa source (recherche hybride pgvector + plein texte, fusion par rang). Un agent LangGraph appelle les outils du domaine et suspend les actions d’écriture jusqu’à la validation d’une personne. Les documents arrivent par upload, dossier surveillé ou webhooks signés HMAC, puis sont indexés, extraits et vérifiés contre des règles d’alerte. Les outils sont exposés via un serveur MCP. Les domaines sont des packs (opérations IT, QHSE). Évalué sur 80 cas de référence pour un modèle Qwen local et Gemini en offre gratuite ; coût d’exploitation nul.',
        challenge:
          'Garder un petit modèle local ancré dans les documents : refuser quand ils ne répondent pas, et prouver chaque citation au lieu de faire confiance au modèle.',
      },
      sentra: {
        title: 'Sentra — Intelligence de réunion',
        impact: 'Application desktop d’analyse de réunions par IA',
        description:
          'Application desktop Electron à double pipeline : inférence Whisper locale hors ligne et diarisation cloud via AssemblyAI. Backend Node.js pour le découpage audio, l’orchestration des modèles et le streaming de mises à jour JSON vers l’interface React. API Claude pour un chat de recherche ancré dans la transcription ; packagée avec Electron Builder et CI/CD GitHub Actions.',
        challenge:
          'Faire tourner l’inférence Whisper hors ligne et la diarisation cloud en parallèle, puis diffuser les deux dans une même interface React.',
      },
      irc: {
        title: 'Serveur IRC',
        impact: 'Implémentation d’un serveur IRC multi-clients',
        description:
          'Serveur IRC conforme au protocole, écrit en C++98 sans bibliothèque réseau : sockets bruts, I/O non bloquantes, gestion simultanée de plusieurs clients, état par canal, commandes opérateur et mise en tampon des messages partiels entre deux lectures.',
        challenge:
          'Reconstituer les messages partiels entre lectures non bloquantes pour de nombreux clients à la fois, sans bibliothèque réseau.',
      },
      sash: {
        title: 'Sash — Shell Unix',
        impact: 'Shell de type Bash : pipes, redirections et signaux',
        description:
          'Shell Unix de type Bash écrit en C. Exécution de commandes, built-ins (cd, echo, pwd, export, exit), redirections d’entrée/sortie (<, >, >>, <<), pipelines, expansion des variables d’environnement et gestion des signaux Unix (Ctrl+C / Ctrl+\\ / Ctrl+D).',
        challenge:
          'Reproduire le comportement de Bash pour les pipelines, redirections, heredocs et signaux, en gérant les processus enfants à la main.',
      },
      cve: {
        title: 'CVE Vulnerability Analyzer',
        impact: 'Outil d’analyse des données CVE de la base NVD',
        description:
          'Outil Python qui récupère les données CVE (Common Vulnerabilities and Exposures) depuis la National Vulnerability Database (NVD), les filtre et les traite avec pandas, puis met en avant les descriptions de vulnérabilités pour analyse.',
        challenge:
          'Transformer les réponses brutes de l’API NVD en un jeu de données pandas propre et filtrable.',
      },
      inception: {
        title: 'Inception',
        impact: 'Infrastructure web conteneurisée',
        description:
          'Infrastructure multi-conteneurs Docker avec Nginx, WordPress et MariaDB. Uniquement des Dockerfiles écrits à la main, aucune image préconstruite. TLS via certificats auto-signés.',
        challenge:
          'Construire chaque image à partir d’un Dockerfile écrit à la main et relier Nginx, WordPress et MariaDB en TLS.',
      },
      cub3d: {
        title: 'Cub3D',
        impact: 'Moteur graphique 3D par raycasting',
        description:
          'Raycaster 3D à la première personne en C avec miniLibX. Algorithme DDA pour le rendu des murs, mapping de textures et détection des collisions du joueur.',
        challenge:
          'Implémenter le raycasting DDA et le mapping de textures en C, avec une bibliothèque graphique minimale.',
      },
    },
  },

  education: {
    title: 'Formation',
    subtitle: 'Mon parcours académique et les formations qui ont construit mes compétences.',
    items: [
      {
        school: '42 Paris',
        degree: 'Expert en architecture informatique — titre RNCP de niveau 7 (RNCP 39774)',
        period: 'Depuis nov. 2026',
        location: 'Paris, France',
        description:
          'Préparation du titre RNCP 39774 « Expert en architecture informatique ». Architecture logicielle, systèmes, réseaux, architecture des données. Niveau 14 atteint ; condition d’expérience professionnelle validée ; éligible à un contrat d’apprentissage de 24 mois.',
      },
      {
        school: '1337 Coding School — réseau 42',
        degree: 'Cursus en ingénierie logicielle',
        period: '2022 – oct. 2026',
        location: 'Khouribga, Maroc',
        description:
          'Programmation système et réseau en C/C++, algorithmique, architecture web, bases de données relationnelles. Apprentissage entre pairs, revue de code et évaluation par projets, sans cours magistraux.',
      },
      {
        school: 'Université Chouaïb Doukkali',
        degree: 'Associate’s Degree en études anglaises',
        period: '2022 – 2023',
        location: 'El Jadida, Maroc',
        description: '',
      },
    ],
  },

  contact: {
    title: 'Me contacter',
    subtitle: 'Vous recrutez un alternant pour la rentrée de janvier 2027 ? Échangeons.',
    sendEmail: 'M’envoyer un e-mail',
    infoTitle: 'Coordonnées',
    emailLabel: 'E-mail',
    phoneLabel: 'Téléphone',
    locationLabel: 'Localisation',
    location: 'Île-de-France (Argenteuil, 95)',
    languagesLabel: 'Langues',
    languages: [
      { name: 'Arabe', level: 'langue maternelle' },
      { name: 'Anglais', level: 'courant, langue de travail (C1)' },
      { name: 'Français', level: 'A2, en cours d’apprentissage' },
    ],
    fallback: {
      title: 'Par e-mail ou par téléphone',
      body: 'Le formulaire n’est pas disponible pour le moment. Le plus simple est de me joindre directement\u00a0:',
      call: 'M’appeler',
    },
    connect: 'Me retrouver en ligne',
    form: {
      title: 'Envoyez-moi un message',
      name: 'Nom',
      namePlaceholder: 'Votre nom',
      email: 'E-mail',
      emailPlaceholder: 'vous@exemple.fr',
      subject: 'Objet',
      subjectPlaceholder: 'Objet de votre message',
      message: 'Message',
      messagePlaceholder: 'Votre message…',
      send: 'Envoyer le message',
      sending: 'Envoi en cours…',
      sent: 'Message envoyé !',
      failed: 'Échec de l’envoi',
      errors: {
        nameRequired: 'Le nom est requis',
        emailRequired: 'L’e-mail est requis',
        emailInvalid: 'Adresse e-mail invalide',
        subjectRequired: 'L’objet est requis',
        messageRequired: 'Le message est requis',
      },
      toastFix: 'Merci de corriger les erreurs du formulaire',
      toastSuccess: 'Message envoyé, merci !',
      toastError: 'L’envoi a échoué. Réessayez ou écrivez-moi directement par e-mail.',
    },
  },

  footer: {
    tagline:
      'Software engineer : des back-ends fiables, des outils IA, et les tests qui prouvent qu’ils fonctionnent.',
    quickLinks: 'Liens rapides',
    contact: 'Contact',
    copyright: '© 2026 Youssef Sahih — Software Engineer',
    builtBy: 'Conçu et développé par Youssef Sahih',
    scrollTop: 'Revenir en haut',
  },

  notFound: {
    title: 'Perdu dans l’espace',
    body: 'La page que vous cherchez a peut-être été déplacée, supprimée, ou n’a jamais existé dans cet univers.',
    home: 'Retour à l’accueil',
  },
};

export default fr;
