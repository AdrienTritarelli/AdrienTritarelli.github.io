export type Lang = 'fr' | 'en';

export const siteConfig = {
  name: 'Adrien Tritarelli',
  institutionShort: 'IUT Nancy-Charlemagne',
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
    location: string;
    uniEmailLabel: string;
    personalEmailLabel: string;
    internshipTitle: string;
    internshipDetails: string;
    aboutHeading: string;
    aboutParagraphs: string[];
    seeProjects: string;
    seeExperience: string;
    seeCv: string;
    footerBuiltWith: string;
    footerUpdated: string;
  }
> = {
  fr: {
    role: 'Étudiant en 3e année de BUT Informatique (RA-IL)',
    location: 'Nancy, France',
    uniEmailLabel: 'Mail universitaire',
    personalEmailLabel: 'Mail personnel',
    internshipTitle: 'Recherche de stage de fin de BUT (13 semaines)',
    internshipDetails:
      'Du 12 avril au 9 juillet 2027, avec alternance éventuelle après le BUT selon le cursus intégré.',
    aboutHeading: 'À propos',
    aboutParagraphs: [
      'Je suis étudiant en 3e année de BUT Informatique à l\'IUT Nancy-Charlemagne (Université de Lorraine), en parcours Réalisation d\'Applications : Ingénierie Logicielle (RA-IL).',
      'J\'ai choisi ce parcours pour approfondir mes connaissances en conception logicielle et en informatique théorique (mathématiques, algorithmique, compilation, initiation à l\'IA), dans la perspective d\'une poursuite d\'études.',
      'Après mon BUT, j\'aimerais intégrer une école d\'ingénieurs afin de me former à la science des données et à la cybersécurité, deux domaines qui m\'intéressent mais que je souhaite encore découvrir et étudier en profondeur.',
    ],
    seeProjects: 'Projets sélectionnés',
    seeExperience: 'Expérience',
    seeCv: 'Curriculum Vitae',
    footerBuiltWith: 'Construit avec Astro, hébergé sur GitHub Pages',
    footerUpdated: 'Dernière mise à jour',
  },
  en: {
    role: '3rd-year B.U.T. Computer Science student (RA-IL)',
    location: 'Nancy, France',
    uniEmailLabel: 'University email',
    personalEmailLabel: 'Personal email',
    internshipTitle: 'Seeking a final-year internship (13 weeks)',
    internshipDetails:
      'From April 12 to July 9, 2027, open to an apprenticeship afterwards depending on the engineering school program.',
    aboutHeading: 'About',
    aboutParagraphs: [
      'I am a third-year Computer Science student (B.U.T. Informatique) at IUT Nancy-Charlemagne, University of Lorraine, in the Software Engineering track (RA-IL).',
      'I chose this track to build stronger foundations in software design and theoretical computer science (mathematics, algorithms, compilers, introductory AI), with the goal of continuing into an engineering degree.',
      'After graduating, I would like to join a French engineering school to study data science and cybersecurity, two fields that interest me and that I am eager to learn in depth.',
    ],
    seeProjects: 'Selected work',
    seeExperience: 'Experience',
    seeCv: 'Curriculum Vitae',
    footerBuiltWith: 'Built with Astro, hosted on GitHub Pages',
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
    items: ['Java', 'PHP', 'JavaScript/TypeScript', 'SQL (Oracle, MySQL)', 'NoSQL (notions)', 'Bash', 'C (bases)'],
  },
  {
    category: { fr: 'Conception, systèmes', en: 'Design and systems' },
    items: ['UML', 'conception orientée objet', 'Linux', 'bases réseaux', 'principes SOLID'],
  },
  {
    category: { fr: 'Appris en stage', en: 'Learned during internship' },
    items: ['Python', 'Django', 'Vue.js', 'Playwright', 'Celery', 'Redis', 'Docker', 'Azure DevOps'],
  },
  {
    category: { fr: 'Méthodes et outils', en: 'Methods and tools' },
    items: ['Git', 'tests unitaires (JUnit)', 'méthode agile Scrum', 'CI/CD (notions)'],
  },
];

export const educationList = [
  {
    period: '2024 à 2027',
    degree: {
      fr: 'BUT Informatique, parcours Ingénierie logicielle',
      en: 'B.U.T. in Computer Science, Software Engineering track',
    },
    school: {
      fr: 'IUT Nancy-Charlemagne, Université de Lorraine',
      en: 'IUT Nancy-Charlemagne, University of Lorraine',
    },
    details: {
      fr: 'Formation en 3 ans en développement logiciel, bases de données, systèmes répartis, algorithmique et compilation.',
      en: 'Three-year undergraduate degree covering software development, databases, distributed systems, algorithms, and compilers.',
    },
  },
  {
    period: '2024',
    degree: {
      fr: 'Baccalauréat général, mention assez bien',
      en: 'French General Baccalaureate, honours (mention assez bien)',
    },
    school: {
      fr: 'Lycée Xavier Marmier, Pontarlier',
      en: 'Lycée Xavier Marmier, Pontarlier',
    },
    details: {
      fr: 'Spécialités mathématiques et Sciences de l\'Ingénieur (SI).',
      en: 'Specializations in mathematics and engineering sciences.',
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
    level: { fr: 'Niveau B2', en: 'B2' },
  },
  {
    name: { fr: 'Italien', en: 'Italian' },
    level: { fr: 'B1 à l\'oral', en: 'B1 (spoken)' },
  },
  {
    name: { fr: 'Allemand', en: 'German' },
    level: { fr: 'Ancien niveau B1', en: 'Former B1' },
  },
];

export const interestsList: Record<Lang, string[]> = {
  fr: ['Voyages', 'culture', 'sport'],
  en: ['Travel', 'culture', 'sports'],
};
