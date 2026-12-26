import heroPortraitImg from '../assets/me/image_7ee6a3.jpg';

// Single resume config — bump `version` after regenerating `public/Kenji_Resume.pdf`
// from `docs/resume/Balili_Resume.docx` to bust browser & Vercel caches.
export const resume = {
  fileName: 'Balili_Resume.pdf',
  downloadName: 'Dirk_Kenji_Balili_Resume.pdf',
  version: '2026-12-26',
};

const RESUME_URL = `${import.meta.env.BASE_URL}${resume.fileName}?v=${encodeURIComponent(resume.version)}`;

export const profile = {
  name: 'Dirk Kenji Balili',
  shortName: 'Kenji',
  brandMark: 'k',
  brandSubtitle: 'PERSONAL PORTFOLIO',
  producerLabel: 'A Kenji Balili Production',
  heroHeadline: 'Website Portfolio',
  heroSubtitle:
    'Crafting captivating digital experiences through engineering and design. Software developer & product builder specializing in intelligent interfaces and scalable architectures.',
  heroPortrait: heroPortraitImg,
  heroPortraitAlt: 'Dirk Kenji Balili mirror portrait',
  heroStats: [
    { value: '15+', label: 'Projects Built' },
    { value: '3+', label: 'Hackathons' },
    { value: '1.15', label: 'CIT–U GPA' },
  ],
  heroBadges: [
    { icon: 'sparkles', variant: 'cyan', position: 'top-left', label: 'React & UI/UX' },
    { icon: 'terminal', variant: 'amber', position: 'middle-right', label: 'Python & Systems' },
    { icon: 'layers', variant: 'purple', position: 'bottom-left', label: 'Product Design' },
  ],
  email: 'dirkkenjibalili27@gmail.com',
  phone: '09562908527',
  phoneUrl: 'tel:+639562908527',
  telegramUrl: 'https://t.me/dkenjjj',
  location: 'Cebu City, Philippines',
  school: 'Cebu Institute of Technology – University',
  degree: 'BS Information Technology',
  graduation: 'Expected May 2028',
  introduction:
    'I’m an Information Technology student at CIT–U, building software projects and contributing to student communities.',
  aboutBio:
    'I am Dirk Kenji Balili, a BSIT Student passionate about life and the things I enjoy. I am endlessly intrigued by building things and pushing the boundaries of what I can create. Outside of coding, I usually enjoy playing guitar, watching movies, and listening to music. Despite being naturally introverted, I want to expose myself to the outside world to see what I am capable of and contribute to things that matter. I truly enjoy building myself up and will keep trying, despite any obstacles, to succeed.',
  funFacts: [
    {
      number: '01.',
      text: 'I enjoy playing guitar, gaming, watching movies, reading books, listening to music, and traveling.',
    },
    {
      number: '02.',
      text: "Currently enjoying Django, Python, and React. I'm also actively exploring AI with Gemini, Astra, and GPT-3.",
    },
    {
      number: '03.',
      text: "I get cold easily (hence the jackets!), fall asleep fast but wake up just as quickly, and I'm soft-spoken with a soft spot for others—including AI, so I always say 'please' and 'thank you'. I can get distracted, but I always find my way back into focus.",
    },
  ],
  aboutHighlights: [
    'CIT–U Academic Achiever',
    'Dean’s Lister 2025–2026',
    'Hackathon Builder',
  ],
  contactSubtitle:
    'Available for software engineering internships, technical collaborations, and student community initiatives.',
  resume: {
    ...resume,
    url: RESUME_URL,
  },
  resumeUrl: RESUME_URL,
  resumeFilename: resume.downloadName,
};

// Optional fallback portrait slots retained for ProfileCardStack compatibility.
export const heroPhotos = [
  { id: 'portrait-one', src: '', alt: '', objectPosition: 'center' },
  { id: 'portrait-two', src: '', alt: '', objectPosition: 'center' },
  { id: 'portrait-three', src: '', alt: '', objectPosition: 'center' },
];

export const recognition = [
  'Parangal 2025 Academic Achiever',
  "Dean's Lister (2025-2026)",
  'College of Computer Studies Honor Roll',
];

export const socialLinks = [
  {
    platform: 'GitHub',
    label: 'Kenji on GitHub',
    url: 'https://github.com/kenj-1',
    icon: 'github',
    previewType: 'github',
    handle: '@kenj-1',
    accentColor: '#8b5cf6',
    previewBio:
      'Open-source repositories, hackathon builds, Java OOP systems, and full-stack web apps.',
    ctaHint: 'Open GitHub',
  },
  {
    platform: 'LinkedIn',
    label: 'Kenji on LinkedIn',
    url: 'https://www.linkedin.com/in/dirk-kenji-balili-1a74873ab/',
    icon: 'linkedin',
    previewType: 'social',
    handle: 'linkedin.com/in/dirk-kenji-balili',
    accentColor: '#0A66C2',
    previewBio:
      'BSIT Student at CIT–U · Student Leader & Developer building thoughtful software.',
    ctaHint: 'Open LinkedIn',
  },
  {
    platform: 'Telegram',
    label: 'Message Kenji on Telegram',
    url: profile.telegramUrl,
    icon: 'telegram',
    previewType: 'social',
    handle: '@dkenjjj',
    accentColor: '#26A5E4',
    previewBio:
      'Direct message for internships, hackathon collaborations, or quick tech chats.',
    ctaHint: 'Open Telegram',
  },
  {
    platform: 'Instagram',
    label: 'Kenji on Instagram',
    url: 'https://www.instagram.com/okdirkyy/',
    icon: 'instagram',
    previewType: 'social',
    handle: '@okdirkyy',
    accentColor: '#E1306C',
    previewBio: 'Campus snapshots, creative moments, guitar, and life outside the IDE.',
    ctaHint: 'Open Instagram',
  },
  {
    platform: 'Facebook',
    label: 'Kenji on Facebook',
    url: 'https://web.facebook.com/coachkrid/',
    icon: 'facebook',
    previewType: 'social',
    handle: 'facebook.com/coachkrid',
    accentColor: '#1877F2',
    previewBio: 'Community involvement, org updates, and everyday student life in Cebu.',
    ctaHint: 'Open Facebook',
  },
  {
    platform: 'Email',
    label: 'Email Kenji',
    url: `mailto:${profile.email}`,
    icon: 'mail',
    previewType: 'contact',
    handle: profile.email,
    accentColor: '#D97757',
    previewBio: 'Best channel for internship opportunities and formal inquiries.',
    ctaHint: 'Send email',
  },
  {
    platform: 'Phone',
    label: 'Call Kenji',
    url: profile.phoneUrl,
    icon: 'phone',
    previewType: 'contact',
    handle: profile.phone,
    accentColor: '#D97757',
    previewBio: 'Available via call, SMS, or Telegram during Cebu daytime hours.',
    ctaHint: 'Call or message',
  },
];
