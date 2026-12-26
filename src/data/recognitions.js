import cituLogo from '../assets/organizations/citu-logo.png';
import honorSocietyLogo from '../assets/organizations/honor-society.jpeg';
import cssOrgLogo from '../assets/organizations/css.jpeg';

/**
 * Academic awards & recognitions — merged with institutional logo mappings:
 *   - Parangal 2025 Academic Achiever → citu-logo.png
 *   - Dean's Lister (2025-2026)       → honor-society.jpeg
 *   - CCS Honor Roll                  → css.jpeg
 *
 * Set `hidden: true` to hide an entry without deleting it.
 */
export const academicAwards = [
  {
    id: 'parangal-2025-achiever',
    hidden: false,
    name: 'Parangal 2025 Academic Achiever',
    event: 'CIT–U Parangal Academic Convocation',
    organizer: 'Cebu Institute of Technology – University',
    date: '2025',
    type: 'Academic Honor · Recognition',
    category: 'achievements',
    status: 'Awardee',
    role: 'BS Information Technology Scholar',
    context: 'Cebu Institute of Technology – University · Parangal 2025',
    visual: 'achievement',
    orgLogo: cituLogo,
    summary:
      'Recognized at CIT-U Parangal 2025 for outstanding academic performance in the BS Information Technology program.',
    description:
      'Conferred during the university-wide Parangal 2025 convocation ceremony at Cebu Institute of Technology – University in recognition of sustained academic excellence and top-tier rank in the BS Information Technology curriculum.',
    tags: ['Academic Excellence', 'BSIT', 'CIT–U', 'Parangal 2025'],
    bullets: [
      'Honored for exemplary grade-point standing in core programming and information technology coursework.',
      'Balanced rigorous academic workload with active hackathon participation and student organization leadership.',
    ],
    highlights: [
      'Recognized for exemplary grade-point standing in core programming and information technology coursework.',
      'Maintained rigorous dedication to software engineering fundamentals and systems architecture.',
    ],
    techStackContext:
      'Demonstrated theoretical and applied mastery across object-oriented programming, data structures, algorithms, relational database management systems, and software engineering methodologies.',
  },
  {
    id: 'deans-lister-2025-2026',
    hidden: false,
    name: "Dean's Lister (2025-2026)",
    event: 'College of Computer Studies Dean’s List',
    organizer: 'CIT–U College of Computer Studies',
    date: 'AY 2025–2026',
    type: 'Academic Distinction · CCS',
    category: 'achievements',
    status: "Dean's List",
    role: 'BS Information Technology Student',
    context: 'College of Computer Studies · AY 2025–2026',
    visual: 'achievement',
    orgLogo: honorSocietyLogo,
    summary:
      "Named to the College of Computer Studies Dean's List for consistent distinction in coursework.",
    description:
      "Awarded Dean's List standing in the College of Computer Studies at Cebu Institute of Technology – University for sustained superior grade point averages across core engineering subjects.",
    tags: ["Dean's List", 'College of Computer Studies', 'OOP & Systems', 'AY 2025–2026'],
    bullets: [
      'Maintained top-tier academic standing across Java OOP, relational databases, and web application development subjects.',
      'Applied classroom software engineering principles directly to hackathon prototypes and academic games.',
    ],
    highlights: [
      'Maintained top-tier academic standing across Java OOP, relational databases, and web systems.',
      'Demonstrated consistent coursework leadership alongside hackathons and student tech communities.',
    ],
    techStackContext:
      'Sustained top academic marks across rigorous technical coursework including Java, Spring Boot, MySQL, full-stack web development frameworks, and systems integration.',
  },
  {
    id: 'ccs-honor-roll-2025-2026',
    hidden: false,
    name: 'College of Computer Studies Honor Roll',
    event: 'College of Computer Studies Honor Roll',
    organizer: 'CIT–U College of Computer Studies',
    date: 'AY 2025–2026',
    type: 'Academic Honors · CCS',
    category: 'achievements',
    status: 'Honor Roll',
    role: 'BS Information Technology Student',
    context: 'College of Computer Studies · 1st and 2nd Semester',
    visual: 'achievement',
    orgLogo: cssOrgLogo,
    summary:
      'Awarded Honor Roll status for Academic Year 2025-2026 (1st and 2nd Semester).',
    description:
      'Conferred Honor Roll status by the College of Computer Studies for exemplary academic achievement and technical excellence across consecutive semesters of Academic Year 2025–2026.',
    tags: ['Honor Roll', 'College of Computer Studies', 'CIT–U', 'AY 2025–2026'],
    bullets: [
      'Earned Honor Roll distinction across both 1st and 2nd Semesters of Academic Year 2025–2026.',
      'Demonstrated consistent mastery in software engineering, database systems, and computer science fundamentals.',
    ],
    highlights: [
      'Awarded Honor Roll status for Academic Year 2025-2026 (1st and 2nd Semester).',
      'Recognized for sustained technical excellence and mastery of computer studies curriculum.',
    ],
    techStackContext:
      'Demonstrated academic excellence and technical rigour across coursework covering data structures, object-oriented design, web application development, and software design patterns.',
  },
];
