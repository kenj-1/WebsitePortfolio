import excellent640 from '../assets/projects/excellent-home-640.webp';
import excellent1280 from '../assets/projects/excellent-home-1280.webp';
import encantadiaBattle640 from '../assets/projects/encantadia-battle-640.webp';
import encantadiaBattle1280 from '../assets/projects/encantadia-battle-1280.webp';

/**
 * Showcase projects — single source of truth merging baseline details with
 * project folder metadata. Set `hidden: true` to hide an entry without deleting it.
 */
export const projects = [
  {
    id: 'encantadia-echoes-of-the-gems',
    assetFolder: 'encantadia-echoes-of-the-gems',
    hidden: false,
    name: 'Encantadia: Echoes of the Gems',
    type: 'Game development · 2D Fighting & RPG',
    status: 'Java Swing & JDBC',
    visual: 'game',
    primaryImage: 'encantadia-output-3.jpeg',
    image: encantadiaBattle640,
    imageSrcSet: `${encantadiaBattle640} 640w, ${encantadiaBattle1280} 1280w`,
    imageSizes: '(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 560px',
    imageWidth: 1280,
    imageHeight: 684,
    imageAlt:
      'Encantadia: Echoes of the Gems Java Swing pixel-art battle screen and Tower of Trials interface',
    role: 'Team Leader',
    context: 'Academic Object-Oriented Programming Project',
    summary:
      'An interactive Java Swing fighting game built with strict OOP principles and JDBC state management.',
    description:
      "Encantadia: Echoes of the Gems is an interactive fighting game featuring custom Java Swing screens, elemental Sang'gre abilities, a 7-tier Tower of Trials gauntlet, and JDBC-backed state persistence.",
    tags: ['Java', 'Java Swing', 'JDBC', 'OOP', 'State Management'],
    repoUrl: 'https://github.com/kenj-1/OOP2JAVAGAMEPROJECT.git',
    bullets: [
      'Interactive fighting game',
      'Applied OOP concepts',
      'Built Java Swing screens',
    ],
    highlights: [
      'Interactive fighting game',
      'Applied OOP concepts',
      'Built Java Swing screens',
    ],
    techStackContext:
      'Utilized Java Database Connectivity (JDBC) for robust state management and Java Swing for GUI rendering. Led the team in structuring complex game logic using strict Object-Oriented Programming (OOP) principles.',
    galleryCaptions: {
      'encantadia-output-3.jpeg': 'Turn-based graphical battle arena with elemental skill controls',
      'encantadia-output-1.jpeg': 'Encantadia: Echoes of the Gems main title screen',
      'encantadia-output-2.jpeg': 'Tower of Trials 7-warrior progression ladder',
      'encantadia-team.png':
        'Development team: Mary Claire Lauron, Dirk Kenji Balili, Tyrone Pascual, and Elan Sheremak Baul',
    },
  },
  {
    id: 'encantadia-turn-of-the-gems',
    assetFolder: 'encantadia-turn-of-the-gems',
    hidden: false,
    name: 'Encantadia: Turn of the Gems',
    type: 'Game development · Console Strategy',
    status: 'Java CLI Game',
    visual: 'game',
    primaryImage: 'encantadia-output-1.png',
    imageAlt:
      'Encantadia: Turn of the Gems Java console battle screen showing elemental skills, damage rolls, and cooldowns',
    role: 'Developer / Team Member',
    context: 'CIT–U 2nd Year Java OOP Project',
    summary:
      'A modular Java-based game integrating custom ASCII art and native file I/O structures.',
    description:
      'Encantadia: Turn of the Gems is an object-oriented Java console battle game featuring custom ASCII character art, native file I/O state handling, elemental damage ranges, and three distinct combat modes.',
    tags: ['Java', 'OOP', 'File I/O', 'ASCII Art', 'Modular Architecture'],
    repoUrl: 'https://github.com/kenj-1/OOP-Final-Project-.git',
    bullets: ['Java-based game', 'Integrated ASCII art', 'Managed file structures'],
    highlights: ['Java-based game', 'Integrated ASCII art', 'Managed file structures'],
    techStackContext:
      'Applied foundational OOP concepts to build a modular Java game architecture, utilizing native file I/O for state handling and custom ASCII asset rendering.',
    galleryCaptions: {
      'encantadia-output-1.png':
        'Turn-based elemental combat engine with skill cooldowns and damage calculation',
      'encantadia-output-2.png':
        'Typewriter narrative prologue and interactive fate selection screen',
      'encantadia-output-3.png':
        "Quest mode selector and Lair of the Sang'gres character roster",
      'encantadia-turnofthegems-team.jpg':
        'Classroom presentation of Encantadia: Turn of the Gems at CIT–U',
    },
  },
  {
    id: 'medfinds',
    assetFolder: 'medfinds',
    hidden: false,
    name: 'MedFinds',
    type: 'Healthcare & HCI Simulation',
    status: 'Figma & HCI Prototype',
    visual: 'document',
    primaryImage: 'medfinds-preview (1).png',
    imageAlt:
      'MedFinds mobile healthcare interface for locating verified pharmacy medicine inventory',
    role: 'Team Leader',
    context: 'CIT–U Human-Computer Interaction Project',
    summary:
      'A medicine-finding simulation built with complex functional Figma components and psychological HCI principles.',
    description:
      'MedFinds is a healthcare medicine-finding simulation engineered to optimize medical accessibility through psychological human-machine interaction and complex functional Figma components.',
    tags: ['Figma', 'HCI Principles', 'UI/UX Simulation', 'Medical Accessibility'],
    demoUrl:
      'https://www.figma.com/design/7budAr0OWWmDh5aptqSuPk/MedFinds?node-id=0-1&t=23I84adWQvFW6AtQ-1',
    demoLabel: 'View Figma Prototype',
    bullets: [
      'Medicine-finding simulation',
      'Applied psychological human-machine interaction',
      'Built complex functional components',
    ],
    highlights: [
      'Medicine-finding simulation',
      'Applied psychological human-machine interaction',
      'Built complex functional components',
    ],
    techStackContext:
      'Designed complex, highly functional Figma simulations driven by strict Human-Computer Interaction (HCI) principles to optimize the user journey for medical accessibility.',
    galleryCaptions: {
      'medfinds-preview (1).png': 'MedFinds medicine discovery and pharmacy location preview',
      'medfinds-frames.png': 'Complete user flow wireframes and pharmacy directory views',
      'medfinds-frames-1.png': 'Prescription checkout and digital dosage confirmation screens',
    },
  },
  {
    id: 'empathtune-android',
    assetFolder: 'empathtune-mobile-development',
    hidden: false,
    name: 'EmpathTune (Android Studio)',
    type: 'Mobile Development · Native Android',
    status: 'Android Studio Build',
    visual: 'music',
    primaryImage: 'empathtune-development.png',
    imageAlt:
      'EmpathTune Android Studio native mobile application development and Spotify API integration',
    role: 'Mobile Developer',
    context: 'Native Android & Spotify API Integration',
    summary:
      'A native Android application featuring proper UI slicing, LLM prompting libraries, and physical phone hosting.',
    description:
      'EmpathTune (Android Studio) is a native Android mobile build integrating the Spotify API for music data, proper XML/Kotlin UI slicing, prebuilt LLM prompting libraries, and third-party device hosting for real-world usability testing.',
    tags: ['Android Studio', 'Kotlin', 'Spotify API', 'LLM Prompting', 'Mobile UI'],
    repoUrl: 'https://github.com/kenj-1/EmpathTuneApplication.git',
    bullets: [
      'Android phone hosting',
      'Proper UI slicing',
      'Utilized prebuilt libraries for LLM prompting',
    ],
    highlights: [
      'Android phone hosting',
      'Proper UI slicing',
      'Utilized prebuilt libraries for LLM prompting',
    ],
    techStackContext:
      'Engineered a native Android application using Android Studio, integrating the Spotify API for music data and configuring third-party device hosting for real-world usability testing.',
    galleryCaptions: {
      'empathtune-development.png':
        'Android Studio native build running on physical Samsung device with SpotifyAuthManager',
      'empathtune-dashboard.jpg': 'Mobile authentication and Spotify/Google integration screen',
      'empathtune-login.jpg': 'Mood prompt interface and real-time track player',
      'empathtune-mobile-figma.png': 'Mobile UI slicing reference and screen hierarchy in Figma',
    },
  },
  {
    id: 'empathtune-web',
    assetFolder: 'empathtune-web-development',
    hidden: false,
    name: 'EmpathTune (Web Development)',
    type: 'Fullstack Web · Music & NLP',
    status: 'in-development',
    visual: 'music',
    primaryImage: 'empathtune-output (1).png',
    imageAlt:
      'EmpathTune Web dashboard featuring NLP mood prompts, Supabase database, and Google OAuth',
    role: 'Fullstack Developer',
    context: 'Fullstack Web Transition · Supabase & OAuth',
    summary:
      'Fullstack web platform utilizing NLP prompts to foster human connection through shared music taste.',
    description:
      'EmpathTune (Web Development) transitions the EmpathTune experience to the web, combining Supabase backend database management, Google OAuth authentication, and NLP API integrations to connect people via music taste.',
    tags: ['Supabase', 'Google OAuth', 'NLP API', 'Fullstack Web', 'Django / Python'],
    bullets: [
      'Web transition',
      'NLP prompts for human connection via music taste',
    ],
    highlights: [
      'Web transition',
      'NLP prompts for human connection via music taste',
    ],
    techStackContext:
      'Architected a secure web application utilizing Supabase for backend database management and integrated Google OAuth for secure, seamless user authentication. Leveraged NLP API integrations to simulate human connection.',
  },
  {
    id: 'excellent',
    assetFolder: 'excellent',
    linkedContestId: 'oltek-hackathon',
    hidden: false,
    name: 'Excellent - Oltek',
    type: 'Automation & productivity',
    status: 'Hackathon project',
    visual: 'document',
    image: excellent640,
    imageSrcSet: `${excellent640} 640w, ${excellent1280} 1280w`,
    imageSizes: '(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 560px',
    imageWidth: 1280,
    imageHeight: 566,
    imageAlt:
      'ExcelLent web interface showing PDF, Word, CSV, and TXT to Excel conversion tools',
    role: 'Full-Stack & Document Pipeline Builder',
    summary: 'Turning documents into organized spreadsheets, with less manual work.',
    description:
      'ExcelLent is a hackathon project that explores converting PDF, CSV, DOCX, and TXT files into formatted Excel workbooks.',
    tags: ['Django REST', 'Python', 'Next.js'],
    context: 'Logistics Automation Challenge',
    repoUrl: 'https://github.com/kenj-1/Oltek.git',
    bullets: [
      'Mastered data parsing',
      'Implemented technical Python workflows',
      'Bulk multi-format processing with ZIP output',
    ],
    highlights: [
      'Mastered data parsing.',
      'Implemented technical Python workflows.',
      'Bulk multi-format processing with ZIP output.',
    ],
    techStackContext:
      'Engineered backend solutions utilizing advanced Python architectures. Implemented robust data parsing algorithms and structured technical workflows to optimize data processing.',
  },
];
