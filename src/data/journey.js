import cLogo from '../assets/tech/c.webp';
import javaLogo from '../assets/tech/java.webp';
import htmlLogo from '../assets/tech/html.webp';
import cssLogo from '../assets/tech/css.webp';
import javascriptLogo from '../assets/tech/javascript.webp';
import tailwindLogo from '../assets/tech/tailwind-css.webp';
import figmaLogo from '../assets/tech/figma.webp';
import pythonLogo from '../assets/tech/python.webp';
import reactLogo from '../assets/tech/react.webp';
import sqlLogo from '../assets/tech/sql.webp';
import supabaseLogo from '../assets/tech/supabase.webp';
import springBootLogo from '../assets/tech/spring-boot.png';
import notionLogo from '../assets/tech/notion.png';

// Highlighted milestones per year in the Technical Journey.
export const journeyMilestones = {
  2025: {
    id: 'milestone-2025-version-control',
    year: 2025,
    title: 'Version Control & Collaboration',
    content:
      'Version Control & Collaboration: Mastered Git and GitHub, enabling seamless team collaboration, branching strategies, and CI/CD foundations for complex software projects.',
  },
};

// Years are when learning began, not proficiency levels or end dates.
// Set `hidden: true` to hide an entry without removing it.
export const techJourney = [
  {
    id: 'c',
    hidden: false,
    year: 2024,
    name: 'C',
    category: 'Programming language',
    logo: cLogo,
    summary: 'Started learning C in 2024.',
    learningPoints: [],
    applications: [],
    relatedProjectIds: [],
  },
  {
    id: 'git-github',
    hidden: false,
    year: 2025,
    name: 'Version Control & Collaboration',
    category: 'Git & GitHub · 2025 Milestone',
    logo: null,
    isMilestone: true,
    summary:
      'Version Control & Collaboration: Mastered Git and GitHub, enabling seamless team collaboration, branching strategies, and CI/CD foundations for complex software projects.',
    learningPoints: [
      'Mastered Git and GitHub workflows for multi-developer academic and hackathon repositories.',
      'Applied structured branching strategies, pull request reviews, and conflict resolution.',
      'Established CI/CD foundations for complex software projects.',
    ],
    applications: [
      'Version Control & Collaboration: Mastered Git and GitHub, enabling seamless team collaboration, branching strategies, and CI/CD foundations for complex software projects.',
    ],
    relatedProjectIds: [
      'encantadia-echoes-of-the-gems',
      'encantadia-turn-of-the-gems',
      'medfinds',
      'empathtune-android',
      'empathtune-web',
    ],
  },
  {
    id: 'java',
    hidden: false,
    year: 2025,
    name: 'Java',
    category: 'Programming language',
    logo: javaLogo,
    summary: 'Used with Swing and JDBC in the Encantadia game projects.',
    learningPoints: [],
    applications: [
      'Encantadia: Echoes of the Gems uses Java, Swing, and JDBC for a graphical fighting & RPG game.',
      'Encantadia: Turn of the Gems uses Java OOP and file I/O for a modular console strategy game.',
    ],
    relatedProjectIds: ['encantadia-echoes-of-the-gems', 'encantadia-turn-of-the-gems'],
  },
  {
    id: 'html',
    hidden: false,
    year: 2025,
    name: 'HTML',
    category: 'Markup language',
    logo: htmlLogo,
    summary: 'Page structure for this portfolio.',
    learningPoints: [],
    applications: ['This portfolio uses HTML for its page structure.'],
    relatedProjectIds: [],
  },
  {
    id: 'css',
    hidden: false,
    year: 2025,
    name: 'CSS',
    category: 'Style sheet language',
    logo: cssLogo,
    summary: 'Responsive styles and themes in this portfolio.',
    learningPoints: [],
    applications: ['This portfolio uses CSS for responsive layouts and light and dark themes.'],
    relatedProjectIds: [],
  },
  {
    id: 'javascript',
    hidden: false,
    year: 2025,
    name: 'JavaScript',
    category: 'Programming language',
    logo: javascriptLogo,
    summary: 'Interactions in this portfolio.',
    learningPoints: [],
    applications: ['This portfolio uses JavaScript for its interactive components.'],
    relatedProjectIds: [],
  },
  {
    id: 'tailwind-css',
    hidden: false,
    year: 2025,
    name: 'Tailwind CSS',
    category: 'CSS framework',
    logo: tailwindLogo,
    summary: 'Part of this portfolio’s styling setup.',
    learningPoints: [],
    applications: ['Tailwind CSS is configured in this portfolio’s Vite setup.'],
    relatedProjectIds: [],
  },
  {
    id: 'figma',
    hidden: false,
    year: 2025,
    name: 'Figma',
    category: 'Design tool',
    logo: figmaLogo,
    summary: 'Used for HCI simulations in MedFinds and UI slicing in EmpathTune.',
    learningPoints: [],
    applications: [
      'Designed complex, highly functional Figma simulations driven by strict HCI principles for MedFinds.',
    ],
    relatedProjectIds: ['medfinds', 'empathtune-android'],
  },
  {
    id: 'notion',
    hidden: false,
    year: 2025,
    name: 'Notion',
    category: 'Productivity & Documentation',
    logo: notionLogo,
    summary:
      'Documentation, sprint tracking, and project organization across academic and hackathon workflows.',
    learningPoints: [
      'Engineered structured knowledge bases, product documentation, and database schemas for software projects.',
      'Organized sprint roadmaps, kanban pipelines, and design specs for hackathon builds.',
    ],
    applications: [
      'Used for project planning, feature specifications, and team knowledge bases across software projects.',
    ],
    relatedProjectIds: ['medfinds', 'empathtune-web', 'nagaalaga-mobile'],
  },
  {
    id: 'python',
    hidden: false,
    year: 2026,
    name: 'Python',
    category: 'Programming language',
    logo: pythonLogo,
    summary: 'Listed in EmpathTune and ExcelLent stacks.',
    learningPoints: [],
    applications: [],
    relatedProjectIds: ['empathtune-web', 'excellent'],
  },
  {
    id: 'react',
    hidden: false,
    year: 2026,
    name: 'React',
    category: 'UI library',
    logo: reactLogo,
    summary: 'Component UI in this portfolio.',
    learningPoints: [],
    applications: ['This portfolio uses React for its components and dialogs.'],
    relatedProjectIds: [],
  },
  {
    id: 'sql',
    hidden: false,
    year: 2026,
    name: 'SQL',
    category: 'Query language',
    logo: sqlLogo,
    summary: 'Started learning SQL in 2026.',
    learningPoints: [],
    applications: [],
    relatedProjectIds: [],
  },
  {
    id: 'supabase',
    hidden: false,
    year: 2026,
    name: 'Supabase',
    category: 'Backend platform',
    logo: supabaseLogo,
    logoScale: 1.35,
    summary: 'Backend database & auth platform in EmpathTune (Web Development).',
    learningPoints: [],
    applications: [
      'Used in EmpathTune (Web Development) for backend database management alongside Google OAuth.',
    ],
    relatedProjectIds: ['empathtune-web'],
  },
  {
    id: 'spring-boot',
    hidden: false,
    year: 2026,
    name: 'Spring Boot',
    category: 'Java framework',
    logo: springBootLogo,
    summary: 'Started learning Spring Boot in 2026.',
    learningPoints: [],
    applications: [],
    relatedProjectIds: [],
  },
];
