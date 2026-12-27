import type { Lang } from './profile';

export interface Project {
  id: string;
  featured: boolean;
  status?: Record<Lang, string>;
  context: Record<Lang, string>;
  period: string;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  highlights?: Record<Lang, string[]>;
  stack: string[];
  githubUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: Record<Lang, string>;
  company: string;
  location: string;
  period: Record<Lang, string>;
  summary: Record<Lang, string>;
  bullets: Record<Lang, string[]>;
  stack?: string[];
  primary: boolean;
}

export const experiences: ExperienceItem[] = [
  {
    id: 'knowllence',
    primary: true,
    role: {
      fr: 'Stagiaire en développement logiciel',
      en: 'Software Engineering Intern',
    },
    company: 'Knowllence',
    location: 'Goux-les-Usiers, Doubs',
    period: {
      fr: 'Février – Avril 2026 (9 semaines)',
      en: 'February – April 2026 (9 weeks)',
    },
    summary: {
      fr: 'Participation au développement d’une plateforme interne d’automatisation de tests de non-régression (End-to-End), destinée à améliorer la qualité du logiciel de gestion des risques de Knowllence.',
      en: 'Contributed to an internal End-to-End regression testing platform designed to improve the software quality of Knowllence’s risk management suite.',
    },
    bullets: {
      fr: [
        'Refonte du moteur de tests avec Pytest et Playwright pour standardiser la collecte, l’exécution et le suivi des scénarios de test.',
        'Ajout de captures d’écran, de traces d’exécution et d’une visualisation du navigateur en direct dans l’application web (Django / Vue.js) afin de faciliter le diagnostic des régressions.',
        'Conception, à partir des retours utilisateurs, d’un moteur d’actions et d’un prototype No-Code permettant de créer des scénarios de test sans programmer.',
        'Travail en sprints Scrum avec démonstrations régulières devant l’équipe et l’entreprise, puis itérations à partir des retours reçus.',
      ],
      en: [
        'Refactored the test execution engine with Pytest and Playwright to standardize test collection, execution, and reporting.',
        'Implemented screenshots, execution traces, and live browser viewing in the web application (Django / Vue.js) to speed up regression diagnosis.',
        'Designed an action engine and a No-Code prototype based on stakeholder feedback so non-developers could author test scenarios.',
        'Worked in Scrum sprints with regular demos to the engineering team and company stakeholders, iterating continuously on feedback.',
      ],
    },
    stack: ['Python', 'Pytest', 'Playwright', 'Django', 'Vue.js', 'Celery', 'Redis', 'Docker', 'Azure DevOps', 'Scrum'],
  },
  {
    id: 'mcdonalds',
    primary: false,
    role: {
      fr: 'Équipier polyvalent en cuisine',
      en: 'Kitchen Crew Member',
    },
    company: 'McDonald’s',
    location: 'Pontarlier, Doubs',
    period: {
      fr: 'Juillet – Août 2024',
      en: 'July – August 2024',
    },
    summary: {
      fr: 'Emploi saisonnier en environnement à forte cadence : travail d’équipe, autonomie, coordination, réactivité et respect strict des procédures.',
      en: 'Seasonal job in a fast-paced environment: teamwork, autonomy, coordination, responsiveness, and strict adherence to procedures.',
    },
    bullets: {
      fr: [],
      en: [],
    },
  },
];

export const projects: Project[] = [
  // --- PROJETS PHARES ---
  {
    id: 'rag-assistant',
    featured: true,
    status: { fr: 'En cours (S5 – S6)', en: 'In progress (S5 – S6)' },
    context: { fr: 'Projet tutoré BUT3 · Équipe', en: 'Capstone Project (Year 3) · Team' },
    period: '2026 – 2027',
    title: {
      fr: 'Assistant documentaire fondé sur le RAG',
      en: 'RAG-Based Documentary Assistant',
    },
    summary: {
      fr: 'Projet exploratoire en équipe autour des systèmes Retrieval-Augmented Generation (RAG) : associer recherche documentaire vectorielle et génération par un modèle de langage local, puis mesurer l’impact des paramètres et comparer plusieurs architectures.',
      en: 'Exploratory team project on Retrieval-Augmented Generation (RAG) systems: combining vector-based document retrieval with local LLM generation, benchmarking parameters, and comparing architectures.',
    },
    highlights: {
      fr: [
        'Pipeline d’ingestion documentaire (découpage en segments, calcul d’embeddings et indexation vectorielle avec ChromaDB).',
        'Recherche Top-K et génération locale via Ollama (qwen3.5:9b) avec traçabilité des passages sources.',
        'Mise en place d’un journal d’exécutions et d’un jeu de référence pour évaluer et comparer les architectures RAG au semestre 6.',
      ],
      en: [
        'Document ingestion pipeline (text chunking, embedding computation, and vector indexing with ChromaDB).',
        'Top-K retrieval paired with local LLM inference via Ollama (qwen3.5:9b) with source passage attribution.',
        'Execution logging and benchmark dataset setup to evaluate and compare multiple RAG architectures in semester 6.',
      ],
    },
    stack: ['Python', 'RAG', 'ChromaDB', 'Ollama', 'LLM', 'YAML'],
  },
  {
    id: 'compiler-antlr4',
    featured: true,
    context: { fr: 'Projet de Compilation · S5', en: 'Compiler Engineering Project · S5' },
    period: '2026',
    title: {
      fr: 'Compilateur complet (Algo → SAlgo)',
      en: 'Full Compiler Pipeline (Algo → SAlgo)',
    },
    summary: {
      fr: 'Conception et implémentation d’une chaîne de compilation complète en Java avec ANTLR4, traduisant un langage algorithmique structuré (fonctions, structures de contrôle, variables locales/globales, conversions de types) vers un langage cible exécutable.',
      en: 'Design and implementation of an end-to-end compiler pipeline in Java with ANTLR4, translating a structured algorithmic language (functions, control flow, scoping, type casts) into an executable target language.',
    },
    highlights: {
      fr: [
        'Définition de la grammaire (Algo.g4) et construction de l’arbre syntaxique abstrait (AST) via le patron Visiteur.',
        'Résolution des noms et gestion des environnements de portées (Binder), suivie d’une vérification statique des types (Typechecker) avec remontée d’erreurs localisées.',
        'Traduction vers le langage intermédiaire .salgo (Translator) et validation sur une suite de programmes de test.',
      ],
      en: [
        'Grammar specification (Algo.g4) and Abstract Syntax Tree (AST) construction using the Visitor pattern.',
        'Name resolution and lexical scope management (Binder), followed by static type checking (Typechecker) with source-located error reporting.',
        'Translation to the .salgo target language (Translator) validated against a suite of test programs.',
      ],
    },
    stack: ['Java', 'ANTLR4', 'AST', 'Visitor Pattern', 'Type Checking'],
  },
  {
    id: 'distributed-map-app',
    featured: true,
    context: { fr: 'SAÉ 4.02 · Équipe · S4', en: 'Academic Project (SAÉ 4.02) · Team · S4' },
    period: '2026',
    title: {
      fr: 'Application répartie, accès aux données & cartographie',
      en: 'Distributed Data Access & Mapping Application',
    },
    summary: {
      fr: 'Application client-serveur développée en équipe pour consulter et cartographier des données ouvertes et restreintes. Un service HTTP en Java répartit les requêtes vers des services proxy et une base de données, relié à une interface cartographique interactive.',
      en: 'Team-built client-server application to query and map open and restricted datasets. A Java HTTP service dispatches requests across proxy services and a SQL database, paired with an interactive map frontend.',
    },
    highlights: {
      fr: [
        'Service HTTP en Java (Maven) orchestrant la répartition des appels vers plusieurs services proxy et l’accès aux données SQL.',
        'Interface web modulaire en TypeScript (esbuild, Leaflet) structurée par responsabilités (carte, requêtes HTTP, affichage, types).',
      ],
      en: [
        'Java HTTP service (Maven) routing requests across proxy services and a relational database.',
        'Modular TypeScript frontend (esbuild, Leaflet) cleanly separated into map, HTTP client, UI, and shared type modules.',
      ],
    },
    stack: ['Java', 'Maven', 'HTTP / Proxies', 'TypeScript', 'Leaflet', 'SQL'],
  },
  {
    id: 'onlyfilms-vod',
    featured: true,
    context: { fr: 'SAÉ Dev Web · Équipe · S3', en: 'Web Development Project (SAÉ) · Team · S3' },
    period: '2025',
    title: {
      fr: 'OnlyFilms — Plateforme web de vidéo à la demande',
      en: 'OnlyFilms — Video-on-Demand Web Platform',
    },
    summary: {
      fr: 'Plateforme web de vidéo à la demande développée en équipe selon une démarche agile itérative : gestion du catalogue, comptes utilisateurs, authentification, contrôle des accès et sécurité applicative.',
      en: 'Team-built video-on-demand web platform developed iteratively with agile practices: media catalog, user accounts, authentication, access control, and web security.',
    },
    highlights: {
      fr: [
        'Architecture PHP (Composer) connectée à une base relationnelle SQL avec gestion des sessions et des droits d’accès.',
        'Évolution progressive de l’interface, de la logique applicative et du schéma de données au fil des itérations.',
      ],
      en: [
        'PHP backend (Composer) backed by a relational SQL database with session handling and role-based access control.',
        'Iterative delivery evolving UI, application logic, and database schema across sprints.',
      ],
    },
    stack: ['PHP', 'Composer', 'JavaScript', 'SQL', 'Agile'],
    githubUrl: 'https://github.com/AdrienTritarelli/OnlyFilms',
  },

  // --- AUTRES PROJETS ACADÉMIQUES ---
  {
    id: 'mbash-system',
    featured: false,
    context: { fr: 'SAÉ 3.03 Système · S3', en: 'Systems Project (SAÉ 3.03) · S3' },
    period: '2025 – 2026',
    title: {
      fr: 'Mini-shell mbash & packaging système',
      en: 'mbash Mini-Shell & System Packaging',
    },
    summary: {
      fr: 'Implémentation en C d’un mini-interpréteur de commandes (mbash) accompagné de scripts d’automatisation de compilation et de création de paquet Debian (.deb) sous Linux.',
      en: 'C implementation of a lightweight command-line shell (mbash) alongside Bash automation scripts for compilation and Debian (.deb) packaging on Linux.',
    },
    stack: ['C', 'Linux', 'Bash', 'Système'],
    githubUrl: 'https://github.com/AdrienTritarelli/SAE3.03_Systeme__mbash_et_serveur',
  },
  {
    id: 'distributed-raytracing',
    featured: false,
    context: { fr: 'Programmation répartie · Équipe · S4', en: 'Distributed Computing · Team · S4' },
    period: '2026',
    title: {
      fr: 'Raytracing parallèle distribué en Java RMI',
      en: 'Distributed Parallel Raytracing with Java RMI',
    },
    summary: {
      fr: 'Parallélisation du rendu d’une scène 3D par découpage de l’image en blocs envoyés en parallèle (threads) à des nœuds de calcul distants via un serveur central Java RMI.',
      en: 'Parallelized 3D raytracing by splitting scenes into image tiles dispatched concurrently via multithreading to remote compute nodes managed by a central Java RMI server.',
    },
    stack: ['Java', 'Java RMI', 'Multithreading'],
    githubUrl: 'https://github.com/IanisPocachard/Projet_Raytracing',
  },
  {
    id: 'biome-detection',
    featured: false,
    context: { fr: 'SAÉ IA & Image · Équipe · S4', en: 'AI & Image Processing (SAÉ) · Team · S4' },
    period: '2026',
    title: {
      fr: 'Détection de biomes par clustering',
      en: 'Planetary Biome Detection via Clustering',
    },
    summary: {
      fr: 'Application Java de traitement d’images (flou, extraction de régions) et de clustering permettant d’identifier automatiquement différents biomes (désert, glacier, prairie, océan…) sur des images de planètes.',
      en: 'Java image processing and clustering application that segments and classifies planetary surface biomes (desert, glacier, grassland, ocean, etc.).',
    },
    stack: ['Java', 'Clustering', 'Traitement d’image'],
    githubUrl: 'https://github.com/AdrienTritarelli/SAE_detection_biome',
  },
  {
    id: 'gesture-orchestra',
    featured: false,
    context: { fr: 'Multimédia · Binôme · S5', en: 'Multimedia · Pair Project · S5' },
    period: '2026',
    title: {
      fr: 'Orchestre gestuel — Synthétiseur par webcam',
      en: 'Gesture Orchestra — Webcam Synthesizer',
    },
    summary: {
      fr: 'Instrument polyphonique dans le navigateur combinant Google MediaPipe (suivi des deux mains et détection normalisée du pincement pouce-index) et Web Audio API pour jouer basse et mélodie en temps réel.',
      en: 'Browser-based polyphonic instrument combining Google MediaPipe hand tracking (normalized pinch detection and smoothing) with the Web Audio API to play bass and melody in real time.',
    },
    stack: ['JavaScript', 'Google MediaPipe', 'Web Audio API'],
  },
];
