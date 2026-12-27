import type { Lang } from './profile';

export interface ProjectSection {
  heading: Record<Lang, string>;
  paragraphs: Record<Lang, string[]>;
}

export interface Project {
  slug: string;
  context: Record<Lang, string>;
  period: string;
  title: Record<Lang, string>;
  shortSummary: Record<Lang, string>;
  sections: ProjectSection[];
  tools: string[];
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
  tools?: string[];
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
      fr: 'Février à avril 2026 (9 semaines)',
      en: 'February to April 2026 (9 weeks)',
    },
    summary: {
      fr: 'Participation au développement d\'une plateforme interne d\'automatisation de tests de non-régression (End-to-End), destinée à améliorer la qualité du logiciel de gestion des risques de Knowllence.',
      en: 'Contributed to an internal end-to-end regression testing platform built to improve the quality of Knowllence\'s risk management software.',
    },
    bullets: {
      fr: [
        'Refonte du moteur de tests avec Pytest et Playwright pour standardiser la collecte, l\'exécution et le suivi des scénarios de test.',
        'Ajout de captures, de traces et d\'une visualisation du navigateur en direct pour faciliter le diagnostic des régressions dans l\'application web en Django et Vue.js.',
        'À partir des divers retours, conception d\'un moteur d\'actions et d\'un prototype No-Code permettant de créer des scénarios sans programmer.',
        'Travail en sprints Scrum, démonstrations des avancées devant l\'équipe et l\'entreprise, puis améliorations selon les retours reçus.',
      ],
      en: [
        'Refactored the test execution engine with Pytest and Playwright to standardize how test scenarios are collected, executed, and tracked.',
        'Added screenshots, execution traces, and live browser viewing in the Django and Vue.js web application to make regressions easier to diagnose.',
        'Based on team feedback, designed an action engine and a No-Code prototype allowing scenarios to be created without writing code.',
        'Worked in Scrum sprints with regular demonstrations to the team and company, iterating based on the feedback received.',
      ],
    },
    tools: ['Python', 'Django', 'Vue.js', 'Pytest', 'Playwright', 'Celery', 'Redis', 'Docker', 'Azure DevOps'],
  },
  {
    id: 'mcdonalds',
    primary: false,
    role: {
      fr: 'Équipier polyvalent en cuisine',
      en: 'Kitchen crew member',
    },
    company: 'McDonald\'s',
    location: 'Pontarlier, Doubs',
    period: {
      fr: 'Juillet à août 2024',
      en: 'July to August 2024',
    },
    summary: {
      fr: 'Travail en équipe à forte cadence. Compétences mobilisées : autonomie, coordination, réactivité et respect des procédures.',
      en: 'Fast-paced teamwork relying on autonomy, coordination, responsiveness, and strict adherence to procedures.',
    },
    bullets: {
      fr: [],
      en: [],
    },
  },
];

export const projects: Project[] = [
  {
    slug: 'assistant-rag',
    context: {
      fr: 'Projet tutoré BUT3, en équipe (en cours)',
      en: 'Year 3 capstone project, team (in progress)',
    },
    period: '2026 - 2027',
    title: {
      fr: 'Assistant documentaire fondé sur le RAG',
      en: 'RAG-based documentary assistant',
    },
    shortSummary: {
      fr: 'Projet tutoré en équipe dont l\'objectif est de concevoir un assistant documentaire combinant recherche documentaire (RAG) et modèle de langage local pour produire des réponses synthétiques fiables, puis de comparer l\'influence des différents paramètres. Pour l\'instant, seul un premier prototype (PoC) a été mis en place.',
      en: 'Team capstone project focused on building a documentary assistant that combines retrieval (RAG) with a local language model to produce concise, grounded answers, then comparing how different parameters affect quality. So far, only an initial prototype (PoC) has been built.',
    },
    sections: [
      {
        heading: { fr: 'Principe et objectif', en: 'Concept and goal' },
        paragraphs: {
          fr: [
            'Ce projet tutoré de 3e année est réalisé en équipe sur les semestres 5 et 6. L\'idée est d\'associer une recherche documentaire (RAG) à un modèle de langage local (LLM) : les passages pertinents extraits des documents sont transmis au modèle, qui s\'appuie uniquement dessus pour formuler une réponse claire et synthétique tout en limitant les hallucinations.',
            'Le véritable objectif du projet est d\'évaluer et de comparer l\'influence des différents paramètres (découpage des textes, recherche, consignes données au modèle, choix du modèle) sur la qualité des réponses obtenues.',
          ],
          en: [
            'This third-year capstone project is carried out in a team across semesters 5 and 6. The idea is to pair document retrieval (RAG) with a local language model (LLM): relevant passages retrieved from the documents are passed to the model, which uses them to generate a clear, concise answer grounded in sources while limiting hallucinations.',
            'The main goal of the project is to evaluate and compare how different settings (text chunking, retrieval, prompting, and model choice) affect answer quality.',
          ],
        },
      },
      {
        heading: { fr: 'Avancement actuel', en: 'Current progress' },
        paragraphs: {
          fr: [
            'La phase de comparaison des paramètres n\'a pas encore commencé. Pour l\'instant, nous avons uniquement mis en place un premier prototype fonctionnel (PoC) sur des fichiers texte afin de vérifier la faisabilité de la chaîne complète, entre recherche dans la base documentaire (ChromaDB) et génération locale via Ollama.',
            'Les tests comparatifs et l\'évaluation des réponses sur un jeu de questions de référence sont prévus pour la suite au semestre 6.',
          ],
          en: [
            'The parameter comparison phase has not started yet. So far, we have only built an initial working prototype (PoC) on text files to verify that the full workflow works end to end, from vector search in ChromaDB to local generation with Ollama.',
            'Comparative experiments and evaluation against a reference set of questions are planned for semester 6.',
          ],
        },
      },
    ],
    tools: ['Python', 'ChromaDB', 'Ollama'],
  },
  {
    slug: 'compilateur-algo',
    context: {
      fr: 'Projet de compilation, S5',
      en: 'Compiler project, S5',
    },
    period: '2026',
    title: {
      fr: 'Compilateur pour un langage algorithmique',
      en: 'Compiler for an algorithmic language',
    },
    shortSummary: {
      fr: 'Réalisation en Java avec ANTLR4 d\'une chaîne de compilation complète traduisant un langage algorithmique structuré vers un langage cible exécutable.',
      en: 'Implementation in Java with ANTLR4 of a compiler pipeline translating a structured algorithmic language into an executable target language.',
    },
    sections: [
      {
        heading: { fr: 'Contexte et objectif', en: 'Context and goal' },
        paragraphs: {
          fr: [
            'Dans le cadre du cours de compilation en 3e année, ce projet consistait à construire étape par étape un compilateur capable de prendre en entrée un programme écrit dans un langage algorithmique (variables, fonctions, structures de contrôle, conversions de types) et de le traduire vers un langage cible (SAlgo).',
          ],
          en: [
            'As part of our third-year compiler course, this project involved building step by step a compiler that takes a program written in a structured algorithmic language (variables, functions, control flow, type casts) and translates it into a target language (SAlgo).',
          ],
        },
      },
      {
        heading: { fr: 'Étapes réalisées', en: 'Main stages' },
        paragraphs: {
          fr: [
            'La grammaire a été décrite avec ANTLR4 afin de produire un arbre syntaxique, puis transformée en arbre syntaxique abstrait (AST) à l\'aide du patron Visiteur.',
            'Des passes successives assurent ensuite la résolution des noms et de la portée des variables, la vérification statique des types avec signalement des erreurs localisées, et enfin la traduction vers le code cible testée sur différents exemples.',
          ],
          en: [
            'The grammar was specified with ANTLR4 to parse source programs into a parse tree, which is then converted into an abstract syntax tree (AST) using the Visitor pattern.',
            'Subsequent passes handle name resolution and lexical scoping, static type checking with location-aware error reporting, and translation into target code validated on several sample programs.',
          ],
        },
      },
    ],
    tools: ['Java', 'ANTLR4'],
  },
  {
    slug: 'application-repartie',
    context: {
      fr: 'SAÉ 4.02, en équipe',
      en: 'Academic team project (SAÉ 4.02)',
    },
    period: '2026',
    title: {
      fr: 'Application répartie et cartographie',
      en: 'Distributed data and mapping application',
    },
    shortSummary: {
      fr: 'Application client-serveur développée en équipe pour consulter et cartographier des données ouvertes ou restreintes, avec un service HTTP en Java et une interface TypeScript avec Leaflet.',
      en: 'Team-built client-server application to browse and map open or restricted datasets, combining a Java HTTP service with a TypeScript and Leaflet interface.',
    },
    sections: [
      {
        heading: { fr: 'Principe du projet', en: 'Project overview' },
        paragraphs: {
          fr: [
            'Cette SAÉ de 2e année avait pour but de concevoir une application répartie permettant de consulter et de visualiser sur une carte des données issues de plusieurs sources, dont certaines accessibles de façon restreinte.',
            'L\'architecture repose sur un service HTTP développé en Java (avec Maven) qui répartit les requêtes vers des services proxy et s\'appuie sur une base de données relationnelle.',
          ],
          en: [
            'This second-year team project focused on designing a distributed application to query and display on an interactive map data coming from multiple sources, including restricted ones.',
            'The backend relies on a Java HTTP service (built with Maven) that dispatches requests to proxy services and connects to a relational database.',
          ],
        },
      },
      {
        heading: { fr: 'Ma contribution', en: 'My contribution' },
        paragraphs: {
          fr: [
            'Au sein de l\'équipe, je me suis occupé de la partie frontend en TypeScript ainsi que de la communication avec le backend depuis le navigateur : appels HTTP sécurisés vers le service Java et ses services proxy, gestion des réponses et des erreurs pour les données ouvertes et restreintes, intégration de la carte interactive avec Leaflet et structuration du code par modules (requêtes, carte, affichage et types).',
          ],
          en: [
            'Within the team, I handled the TypeScript frontend and communication with the backend from the browser: secure HTTP calls to the Java service and its proxy services, response and error handling for open and restricted data, integration of the interactive Leaflet map, and modular code organization for requests, mapping, UI, and shared types.',
          ],
        },
      },
    ],
    tools: ['Java', 'Maven', 'TypeScript', 'Leaflet', 'SQL'],
    githubUrl: 'https://github.com/AdrienTritarelli/cartographie-repartie',
  },
  {
    slug: 'onlyfilms',
    context: {
      fr: 'SAÉ développement web, en équipe',
      en: 'Web development team project (SAÉ)',
    },
    period: '2025',
    title: {
      fr: 'OnlyFilms, plateforme de vidéo à la demande',
      en: 'OnlyFilms, video-on-demand web platform',
    },
    shortSummary: {
      fr: 'Plateforme web de vidéo à la demande réalisée en équipe (PHP, JavaScript, SQL) avec catalogue, comptes utilisateurs, gestion des accès et développement itératif.',
      en: 'Team-built video-on-demand web platform (PHP, JavaScript, SQL) featuring a catalog, user accounts, access control, and iterative development.',
    },
    sections: [
      {
        heading: { fr: 'Contexte et fonctionnalités', en: 'Context and features' },
        paragraphs: {
          fr: [
            'OnlyFilms est une application web réalisée en équipe durant la 2e année de BUT Informatique. Elle propose un catalogue de vidéos, la création et la gestion de comptes utilisateurs ainsi qu\'un contrôle des accès selon les droits.',
            'Le projet a été mené de manière itérative en suivant une démarche agile, en faisant évoluer conjointement l\'interface, la logique serveur et la base de données au fil des séances.',
          ],
          en: [
            'OnlyFilms is a web application built by a student team during the second year of my degree. It includes a video catalog, user account management, and role-based access control.',
            'The project was developed iteratively following an agile workflow, updating the interface, server logic, and database schema together across iterations.',
          ],
        },
      },
    ],
    tools: ['PHP', 'JavaScript', 'SQL', 'Composer'],
    githubUrl: 'https://github.com/AdrienTritarelli/OnlyFilms',
  },
  {
    slug: 'orchestre-gestuel',
    context: {
      fr: 'Projet multimédia, en binôme',
      en: 'Multimedia pair project',
    },
    period: '2026',
    title: {
      fr: 'Orchestre gestuel par webcam',
      en: 'Webcam gesture orchestra',
    },
    shortSummary: {
      fr: 'Instrument de musique dans le navigateur utilisant la détection des mains de Google MediaPipe et la Web Audio API pour jouer une basse et une mélodie avec les deux mains.',
      en: 'Browser-based musical instrument using Google MediaPipe hand tracking and the Web Audio API to play bass and melody with both hands.',
    },
    sections: [
      {
        heading: { fr: 'Présentation', en: 'Overview' },
        paragraphs: {
          fr: [
            'Réalisé en binôme avec Nicolas Claude dans le module Multimédia de 3e année, ce projet transforme la webcam en instrument interactif directement dans le navigateur, sans installation particulière.',
            'Le pincement entre le pouce et l\'index déclenche une note, et la hauteur de la main fait varier la note dans la gamme de Do majeur. Une main contrôle la basse et l\'autre la mélodie, toutes deux pouvant jouer simultanément.',
          ],
          en: [
            'Built in a pair with Nicolas Claude during our third-year Multimedia course, this project turns a standard webcam into an interactive browser instrument.',
            'Pinching the thumb and index finger plays a note, while moving the hand up and down changes the pitch across a C major scale. One hand controls the bass and the other controls the melody, and both can play at the same time.',
          ],
        },
      },
      {
        heading: { fr: 'Principes techniques', en: 'Implementation notes' },
        paragraphs: {
          fr: [
            'La détection des gestes s\'appuie sur Google MediaPipe avec une normalisation de la distance pouce-index et un double seuil pour éviter les déclenchements parasites. La position des mains est lissée pour stabiliser la hauteur des notes, et le son est synthétisé en temps réel avec la Web Audio API.',
          ],
          en: [
            'Gesture detection uses Google MediaPipe with normalized thumb-to-index distance and hysteresis thresholds to avoid accidental triggers. Hand height is smoothed to keep notes stable, and sound is generated in real time with the Web Audio API.',
          ],
        },
      },
    ],
    tools: ['JavaScript', 'Google MediaPipe', 'Web Audio API'],
    githubUrl: 'https://github.com/AdrienTritarelli/orchestre-gestuel',
  },
  {
    slug: 'raytracing-rmi',
    context: {
      fr: 'Programmation répartie, en équipe',
      en: 'Distributed programming team project',
    },
    period: '2026',
    title: {
      fr: 'Raytracing distribué en Java RMI',
      en: 'Distributed raytracing with Java RMI',
    },
    shortSummary: {
      fr: 'Parallélisation du rendu d\'une image 3D en découpant la scène en blocs calculés simultanément par des noeuds distants coordonnés par un serveur central Java RMI.',
      en: 'Parallel 3D rendering achieved by splitting an image into tiles computed concurrently by remote nodes coordinated by a central Java RMI server.',
    },
    sections: [
      {
        heading: { fr: 'Objectif et fonctionnement', en: 'Goal and architecture' },
        paragraphs: {
          fr: [
            'Ce projet de groupe avait pour objectif d\'accélérer le rendu par lancer de rayons (raytracing) en répartissant les calculs sur plusieurs machines.',
            'Le client découpe l\'image en blocs, demande des noeuds de calcul disponibles à un serveur central enregistré dans l\'annuaire RMI, puis lance un thread par bloc pour envoyer les calculs en parallèle et assembler l\'image finale au fur et à mesure.',
          ],
          en: [
            'The goal of this group project was to speed up raytracing by distributing the workload across multiple machines.',
            'The client splits the image into tiles, requests available compute nodes from a central server registered in the RMI registry, and spawns one thread per tile to compute and display the partial images concurrently.',
          ],
        },
      },
    ],
    tools: ['Java', 'Java RMI', 'Threads'],
    githubUrl: 'https://github.com/AdrienTritarelli/raytracing-java-rmi',
  },
  {
    slug: 'detection-biomes',
    context: {
      fr: 'SAÉ en équipe, S4',
      en: 'Academic team project (SAÉ), S4',
    },
    period: '2026',
    title: {
      fr: 'Détection de biomes sur images de planètes',
      en: 'Biome detection on planetary images',
    },
    shortSummary: {
      fr: 'Application Java réalisée en équipe appliquant du traitement d\'image et du clustering pour repérer différentes zones (désert, prairie, glacier, océan) sur des images de planètes.',
      en: 'Team-built Java application using image processing and clustering to identify regions (desert, grassland, glacier, ocean) on planetary images.',
    },
    sections: [
      {
        heading: { fr: 'Présentation', en: 'Overview' },
        paragraphs: {
          fr: [
            'Réalisé en groupe de quatre en 2e année, ce projet applique des méthodes de prétraitement d\'image (flou, découpage en régions) et un algorithme de clustering pour regrouper les zones visuellement proches et associer un biome à chacune.',
            'Les résultats sont produits sous forme d\'images annotées par biome afin de visualiser la répartition des régions détectées.',
          ],
          en: [
            'Completed in a team of four during my second year, this project combines basic image preprocessing (blurring, region extraction) with clustering to group visually similar areas and label each region with a biome.',
            'The output consists of separate images highlighting each detected biome across the planet surface.',
          ],
        },
      },
    ],
    tools: ['Java'],
    githubUrl: 'https://github.com/AdrienTritarelli/SAE_detection_biome',
  },
  {
    slug: 'mbash-systeme',
    context: {
      fr: 'SAÉ 3.03 Système, S3',
      en: 'Systems project (SAÉ 3.03), S3',
    },
    period: '2025 - 2026',
    title: {
      fr: 'Mini-shell mbash et packaging Debian',
      en: 'mbash mini-shell and Debian packaging',
    },
    shortSummary: {
      fr: 'Projet système de 2e année autour de l\'implémentation d\'un mini-interpréteur de commandes en C et de scripts Bash pour la compilation et le packaging Debian sous Linux.',
      en: 'Second-year systems project exploring a minimal command-line shell in C alongside Bash scripts for compilation and Debian packaging on Linux.',
    },
    sections: [
      {
        heading: { fr: 'Contexte et contenu', en: 'Context and scope' },
        paragraphs: {
          fr: [
            'Réalisé dans le cadre de la SAÉ Système en 2e année de BUT Informatique, ce projet m\'a permis de découvrir de manière concrète le fonctionnement d\'un interpréteur de commandes sous Linux et les bases du packaging logiciel.',
            'Le dépôt rassemble le code source du mini-shell mbash en C ainsi que des scripts Bash automatisant la compilation et la génération d\'un paquet Debian (.deb). Ce langage reste une notion découverte en cours que je n\'utilise pas au quotidien.',
          ],
          en: [
            'Completed as part of the second-year Systems project (SAÉ 3.03), this coursework gave me a practical introduction to how a Linux command-line shell works and how software packages are built.',
            'The repository includes the C source code of the mbash mini-shell along with Bash scripts automating compilation and Debian (.deb) packaging. C remains a language I explored during coursework rather than one I use regularly.',
          ],
        },
      },
    ],
    tools: ['C', 'Bash', 'Linux'],
    githubUrl: 'https://github.com/AdrienTritarelli/mini-shell-mbash',
  },
];
