/**
 * Hackathons & Competitions — single source of truth merged from
 * hackathon folder metadata. Set `hidden: true` to hide an entry.
 */
export const contests = [
  {
    id: 'regional-nagacity-hackathon',
    assetFolder: 'regional-nagacity-hackathon',
    hidden: false,
    name: 'Nagaalaga',
    event: 'Regional Naga City Hackathon',
    organizer: 'Naga City Civic & Health Innovation',
    date: '2026',
    type: 'Hackathon / Contest · Civic HealthTech',
    status: 'Semi-Finalist',
    visual: 'document',
    team: 'CIT–U Student Builders',
    role: 'Data Analyst',
    context: 'Regional Naga City Hackathon · Semi-Finalist',
    primaryImage: 'nagaalaga-website.png',
    imageAlt:
      'Nagaalaga maternal health web portal welcoming mothers and connecting barangay health centers',
    summary:
      'Civic maternal health platform that reached the Semi-Finals through rigorous quality control and app performance tracking.',
    description:
      'Developed for the Regional Naga City Hackathon, Nagaalaga is a web and mobile maternal health platform connecting barangay mothers with health centers and obstetricians, backed by structured quality control and performance telemetry.',
    tags: [
      'Data Analysis',
      'Quality Control',
      'Performance Tracking',
      'Civic HealthTech',
      'Semi-Finalist',
    ],
    bullets: [
      'Reached Semi-Finals',
      'Ensured quality control',
      'Tracked app performance data',
    ],
    highlights: [
      'Reached Semi-Finals',
      'Ensured quality control',
      'Tracked app performance data',
    ],
    repoUrl: 'https://github.com/CodeWithAdrianJames/NAGAalaga.git',
    techStackContext:
      'Led data tracking and performance documentation. Established strict quality control metrics and data records that drove the team to the semi-finals of a competitive hackathon.',
    galleryCaptions: {
      'nagaalaga-website.png':
        "Nagaalaga web portal landing page — 'Your Partner in Maternal Health'",
      'nagaalaga-output.png':
        'Bicol Access Health Centrum obstetrician directory and consultation status dashboard',
      'nagaalaga-mobile.png': 'Mobile-first barangay maternal care onboarding interface',
      'nagaalaga-team.jpg':
        'CIT–U Nagaalaga hackathon team at Cebu Institute of Technology – University',
    },
  },
  {
    id: 'oltek-hackathon',
    assetFolder: 'oltek-hackathon',
    hidden: false,
    name: 'ExcelLent — Logistics Automation Challenge',
    event: 'From Paper to Data: Logistics Automation Challenge',
    organizer: 'Oltek Solutions Corp.',
    date: 'March 23, 2026',
    type: 'Hackathon · Logistics Automation',
    status: 'Certificate of Participation',
    visual: 'document',
    team: 'Team Commit-Mint',
    role: 'Full-Stack & Document Pipeline Builder',
    context: 'Oltek Solutions Corp. Hackathon · March 2026',
    primaryImage: 'excellent-frontend.png',
    imageAlt:
      'ExcelLent web interface converting PDF, Word, CSV, and TXT logistics files into structured Excel spreadsheets',
    summary:
      'Local-first document extraction pipeline turning complex shipping contracts and PDFs into structured multi-sheet Excel workbooks.',
    description:
      "Built during the 'From Paper to Data: Logistics Automation Challenge' organized by Oltek Solutions Corp. ExcelLent automates the extraction of multi-thousand-row freight contracts, trade lanes, and container rate tables from unstructured PDF, DOCX, CSV, and TXT documents into formatted Excel reports.",
    tags: ['Django REST', 'Python', 'Next.js', 'Data Extraction', 'Excel Automation'],
    bullets: [
      'Mastered data parsing',
      'Implemented technical Python workflows',
      'Extracted 2,172+ structured trade-lane and container tariff rows from complex freight PDF contracts',
    ],
    highlights: [
      'Mastered data parsing.',
      'Implemented technical Python workflows.',
      'Extracted 2,172+ structured trade-lane and container tariff rows from complex freight PDF contracts into formatted .xlsx reports.',
    ],
    repoUrl: 'https://github.com/kenj-1/Oltek.git',
    techStackContext:
      'Engineered backend solutions utilizing advanced Python architectures. Implemented robust data parsing algorithms and structured technical workflows to optimize data processing.',
    galleryCaptions: {
      'excellent-frontend.png':
        'ExcelLent conversion suite for PDF, Word, CSV, and TXT to Excel',
      'excellent-output.png':
        'Extracted 2,172-row freight contract report in Excel (ATL0347N25-Contract)',
      'oltek-hackathon-pic.jpg':
        'Team Commit-Mint with Certificates of Participation at the Oltek Logistics Automation Challenge',
    },
  },
];
