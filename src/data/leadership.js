import awsOrgLogo from '../assets/organizations/aws-wildquacc.jpeg';
import citSsgLogo from '../assets/organizations/cit-ssg.jpeg';
import cssOrgLogo from '../assets/organizations/css.jpeg';
import gdgocLogo from '../assets/organizations/gdgoc-citu.jpeg';
import honorSocietyLogo from '../assets/organizations/honor-society.jpeg';
import redCrossLogo from '../assets/organizations/red-cross-youth.jpeg';

/**
 * Organization Leadership & Experience entries.
 * Set `hidden: true` to hide an entry without deleting it.
 */
export const leadershipExperiences = [
  {
    id: 'cit-ssg-pr',
    hidden: false,
    role: 'Committee on Public Relations',
    title: 'Supreme Student Government',
    organization: 'CIT University - Supreme Student Government',
    orgLogo: citSsgLogo,
    period: 'Sep 19, 2026 — Present · 1 month',
    badge: 'Student Government',
    category: 'Executive Council',
    bullets: [
      'Spearhead university-wide public relations initiatives and official communications for the Supreme Student Government.',
      'Coordinate student council announcements, cross-departmental media releases, and campus public outreach.',
    ],
  },
  {
    id: 'css-pr-head',
    hidden: false,
    role: 'Committee Head',
    title: 'Committee on Public Relations',
    organization: "CIT University Computer Students' Society",
    orgLogo: cssOrgLogo,
    period: 'Jun 2026 — Present · 4 months',
    badge: 'Department Leadership',
    category: 'Student Leadership & Outreach',
    bullets: [
      'Lead digital marketing strategy, technical publication deliverables, and media communications across the student body.',
      'Direct PR campaigns for departmental general assemblies, academic seminars, and coding workshops.',
    ],
  },
  {
    id: 'gdgoc-hr-evaluator',
    hidden: false,
    role: 'Human Resources - Member Evaluator',
    title: 'Human Resources Division',
    organization: 'Google Developer Groups on Campus CIT-U',
    orgLogo: gdgocLogo,
    period: 'Jun 2026 — Present · 4 months',
    badge: 'Developer Community',
    category: 'Tech Community Leadership',
    bullets: [
      'Conduct applicant screenings, credential evaluations, and structured onboarding for prospective student developers.',
      'Assess member performance and facilitate collaborative technical sessions, workshops, and study jams.',
    ],
  },
  {
    id: 'aws-wildquacc-ops',
    hidden: false,
    role: 'Assistant Operations Head',
    title: 'Operations Department',
    organization: 'AWS Student Builder Group - WildQuacc',
    orgLogo: awsOrgLogo,
    period: 'Jan 2026 — Present · 9 months',
    badge: 'Cloud Community',
    category: 'Cloud Builder Community',
    bullets: [
      'Supervise operational logistics, seminar materials, and event coordination for campus AWS builder workshops.',
      'Streamline event scheduling, workshop venue resources, and cloud certification study cohorts.',
    ],
  },
  {
    id: 'cit-honor-society-member',
    hidden: false,
    role: 'Committee on Member Success and Scholarships Member',
    title: 'Member Success & Scholarships',
    organization: 'CIT University Honor Society',
    orgLogo: honorSocietyLogo,
    period: 'Sep 2025 — Present · 1 year, 1 month',
    badge: 'Academic Honor Society',
    category: 'Scholastic Leadership',
    bullets: [
      'Support scholarship applicant evaluation, peer mentoring, and academic retention initiatives for university scholars.',
      'Facilitate honor society development programs and student leadership excellence workshops.',
    ],
  },
  {
    id: 'red-cross-youth-cebu',
    hidden: false,
    role: 'DRMC & TC',
    title: 'Disaster Risk Management & Care · Training Committee',
    organization: 'Red Cross Youth - Cebu Chapter',
    orgLogo: redCrossLogo,
    period: 'Active Member / Volunteer',
    badge: 'Humanitarian Service',
    category: 'Civic & Emergency Service',
    bullets: [
      'Active volunteer serving in Disaster Risk Management and Care (DRMC) and Training Committee (TC) operations.',
      'Assist in community emergency preparedness, youth first-aid training programs, and humanitarian outreach.',
    ],
  },
];

export const experiences = leadershipExperiences;
