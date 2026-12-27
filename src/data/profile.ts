export type Lang = 'fr' | 'en';

export const siteConfig = {
  name: 'Adrien Tritarelli',
  githubUrl: 'https://github.com/AdrienTritarelli',
  githubHandle: 'AdrienTritarelli',
  linkedinUrl: 'https://www.linkedin.com/in/adrien-tritarelli/',
  emailUni: 'adrien.tritarelli4@etu.univ-lorraine.fr',
  emailPersonal: 'atritarelli@outlook.com',
  cvPdfPath: '/files/CV_Adrien_Tritarelli.pdf',
  profileImage: '/images/profile.jpg',
  lastUpdated: '2026-12-27',
};

export const navLabels: Record<Lang, { home: string; projects: string; experience: string; cv: string }> = {
  fr: {
    home: 'Accueil',
    projects: 'Projets',
    experience: 'Expérience',
    cv: 'CV',
  },
  en: {
    home: 'About',
    projects: 'Projects',
    experience: 'Experience',
    cv: 'CV',
  },
};

export const profileText: Record<
  Lang,
  {
    role: string;
    institution: string;
    location: string;
    uniEmailLabel: string;
    personalEmailLabel: string;
    internshipBadge: string;
    internshipTitle: string;
    internshipDetails: string;
    aboutHeading: string;
    aboutParagraphs: string[];
    focusHeading: string;
    focusItems: { title: string; desc: string }[];
    highlightsHeading: string;
    seeAllProjects: string;
    seeExperience: string;
    seeCv: string;
    footerBuiltWith: string;
    footerUpdated: string;
  }
> = {
  fr: {
    role: 'Étudiant en 3ᵉ année de BUT Informatique — Parcours RA-IL',
    institution: 'IUT Nancy-Charlemagne · Université de Lorraine',
    location: 'Nancy / Pontarlier, France',
    uniEmailLabel: 'Mail universitaire',
    personalEmailLabel: 'Mail personnel',
    internshipBadge: 'Recherche de stage',
    internshipTitle: 'Stage de fin de BUT en informatique (13 semaines)',
    internshipDetails:
      'Du 12 avril au 9 juillet 2027 · Alternance éventuelle après le BUT selon le cursus d’école d’ingénieurs intégré.',
    aboutHeading: 'À propos',
    aboutParagraphs: [
      'Je suis étudiant en 3ᵉ année de BUT Informatique à l’IUT Nancy-Charlemagne (Université de Lorraine), en parcours Réalisation d’Applications : Ingénierie Logicielle (RA-IL).',
      'J’ai choisi ce parcours pour approfondir mes bases en conception logicielle et en informatique théorique — mathématiques, algorithmique, compilation, systèmes répartis et initiation à l’intelligence artificielle — dans l’optique d’une poursuite d’études.',
      'Mon objectif après le BUT est d’intégrer une école d’ingénieurs afin de me former plus en profondeur à la science des données et à la cybersécurité, deux domaines qui m’intéressent particulièrement.',
    ],
    focusHeading: 'Centres d’intérêt académiques',
    focusItems: [
      {
        title: 'Ingénierie logicielle & architecture',
        desc: 'Conception orientée objet, principes SOLID, tests automatisés, architectures distribuées et qualité logicielle.',
      },
      {
        title: 'Informatique théorique & compilation',
        desc: 'Algorithmique, analyse syntaxique et sémantique, typage, génération de code intermédiaire.',
      },
      {
        title: 'Objectifs : Data Science & Cybersécurité',
        desc: 'Initiation à l’IA (RAG, clustering) et programmation système en C, avec l’envie d’approfondir ces domaines en cycle ingénieur.',
      },
    ],
    highlightsHeading: 'Aperçu rapide',
    seeAllProjects: 'Voir tous les projets',
    seeExperience: 'Voir le détail du stage',
    seeCv: 'Consulter le CV complet',
    footerBuiltWith: 'Construit avec Astro · Hébergé sur GitHub Pages',
    footerUpdated: 'Dernière mise à jour',
  },
  en: {
    role: '3rd-Year B.U.T. Computer Science Student — Software Engineering',
    institution: 'IUT Nancy-Charlemagne · University of Lorraine',
    location: 'Nancy / Pontarlier, France',
    uniEmailLabel: 'University email',
    personalEmailLabel: 'Personal email',
    internshipBadge: 'Seeking Internship',
    internshipTitle: 'Final-Year Software Engineering Internship (13 weeks)',
    internshipDetails:
      'April 12 – July 9, 2027 · Open to an apprenticeship afterwards depending on the engineering school program.',
    aboutHeading: 'About',
    aboutParagraphs: [
      'I am a third-year Computer Science student (B.U.T. Informatique) at IUT Nancy-Charlemagne, University of Lorraine, specializing in Software Engineering (RA-IL track).',
      'I chose this track to strengthen my foundations in software design and theoretical computer science — mathematics, algorithms, compilers, distributed systems, and introductory AI — with the goal of pursuing graduate engineering studies.',
      'After my degree, I aim to join a French engineering school (École d’ingénieurs) to specialize in Data Science and Cybersecurity, two fields I am eager to explore in depth.',
    ],
    focusHeading: 'Academic Focus',
    focusItems: [
      {
        title: 'Software Engineering & Architecture',
        desc: 'Object-oriented design, SOLID principles, automated testing, distributed architectures, and software quality.',
      },
      {
        title: 'Theoretical CS & Compilers',
        desc: 'Algorithms, lexical/syntactic analysis, static type checking, and intermediate code translation.',
      },
      {
        title: 'Next Steps: Data Science & Cybersecurity',
        desc: 'Hands-on exposure to AI (RAG, clustering) and systems programming in C, aiming to go further in engineering school.',
      },
    ],
    highlightsHeading: 'Quick Overview',
    seeAllProjects: 'View all projects',
    seeExperience: 'View internship details',
    seeCv: 'View full CV',
    footerBuiltWith: 'Built with Astro · Hosted on GitHub Pages',
    footerUpdated: 'Last updated',
  },
};

export interface SkillGroup {
  category: Record<Lang, string>;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: { fr: 'Programmation (IUT)', en: 'Programming (University)' },
    items: ['Java', 'PHP', 'JavaScript / TypeScript', 'SQL (Oracle, MySQL)', 'NoSQL (notions)', 'Bash', 'C (bases)'],
  },
  {
    category: { fr: 'Conception & Systèmes', en: 'Design & Systems' },
    items: ['UML', 'Conception orientée objet', 'Principes SOLID', 'Linux', 'Bases réseaux', 'ANTLR4'],
  },
  {
    category: { fr: 'Appris en stage', en: 'Learned During Internship' },
    items: ['Python', 'Django', 'Vue.js', 'Pytest', 'Playwright', 'Celery', 'Redis', 'Docker', 'Azure DevOps'],
  },
  {
    category: { fr: 'Méthodes & Outils', en: 'Methods & Tools' },
    items: ['Git', 'Tests unitaires (JUnit)', 'Méthode agile Scrum', 'CI/CD (notions)'],
  },
];

export const educationList = [
  {
    period: '2024 – 2027',
    degree: {
      fr: 'BUT Informatique — Parcours Ingénierie logicielle (RA-IL)',
      en: 'B.U.T. in Computer Science — Software Engineering Track (RA-IL)',
    },
    school: {
      fr: 'IUT Nancy-Charlemagne, Université de Lorraine — Nancy',
      en: 'IUT Nancy-Charlemagne, University of Lorraine — Nancy, France',
    },
    details: {
      fr: 'Formation en 3 ans axée sur le développement logiciel, les bases de données, les systèmes répartis, l’algorithmique, la compilation et la qualité logicielle.',
      en: '3-year undergraduate degree focused on software engineering, databases, distributed systems, algorithms, compilers, and software quality.',
    },
  },
  {
    period: '2024',
    degree: {
      fr: 'Baccalauréat général — Mention Assez Bien',
      en: 'French General Baccalaureate — Honours (Mention Assez Bien)',
    },
    school: {
      fr: 'Lycée Xavier Marmier — Pontarlier',
      en: 'Lycée Xavier Marmier — Pontarlier, France',
    },
    details: {
      fr: 'Spécialités Mathématiques et Sciences de l’Ingénieur (SI).',
      en: 'Majoring in Mathematics and Engineering Sciences.',
    },
  },
];

export const languagesList = [
  {
    name: { fr: 'Français', en: 'French' },
    level: { fr: 'Langue maternelle', en: 'Native' },
  },
  {
    name: { fr: 'Anglais', en: 'English' },
    level: { fr: 'Niveau B2', en: 'B2 (Upper-Intermediate)' },
  },
  {
    name: { fr: 'Italien', en: 'Italian' },
    level: { fr: 'Niveau B1 à l’oral', en: 'B1 (Spoken)' },
  },
  {
    name: { fr: 'Allemand', en: 'German' },
    level: { fr: 'Ancien niveau B1', en: 'Former B1' },
  },
];

export const interestsList: Record<Lang, string[]> = {
  fr: ['Voyages', 'Culture', 'Sport'],
  en: ['Travel', 'Culture', 'Sports'],
};
