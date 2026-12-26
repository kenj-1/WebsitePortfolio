import AboutSection from '../components/sections/AboutSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import ContestsSection from '../components/sections/ContestsSection';
import TechJourney from '../components/sections/TechJourney';
import LeadershipSection from '../components/sections/LeadershipSection';
import RecognitionsSection from '../components/sections/RecognitionsSection';
import EducationSection from '../components/sections/EducationSection';
import ContactSection from '../components/sections/ContactSection';

/**
 * Master section registry — single source of truth for:
 *   1. Section render order inside `<main>`
 *   2. Visibility toggling (`enabled`)
 *   3. Auto-computed monospace numbering (`[ 01 ] // LABEL`, etc.)
 *   4. Navbar tabs & dynamic `.glass-glider` scroll synchronization (`showInNav`)
 */
export const SECTIONS = [
  {
    id: 'about',
    navLabel: 'About',
    microLabel: 'ABOUT',
    title: 'About Me',
    component: AboutSection,
    enabled: true,
    showInNav: true,
    numbered: true,
  },
  {
    id: 'work',
    navLabel: 'Projects',
    microLabel: 'SHOWCASE',
    title: 'Selected Projects',
    component: ProjectsSection,
    enabled: true,
    showInNav: true,
    numbered: true,
  },
  {
    id: 'hackathons',
    navLabel: 'Contests',
    microLabel: 'CONTESTS',
    title: 'Hackathons & Competitions',
    component: ContestsSection,
    enabled: true,
    showInNav: true,
    numbered: true,
  },
  {
    id: 'skills',
    navLabel: 'Journey',
    microLabel: 'JOURNEY',
    title: 'Technical Journey',
    component: TechJourney,
    enabled: true,
    showInNav: true,
    numbered: true,
  },
  {
    id: 'leadership',
    navLabel: 'Leadership',
    microLabel: 'EXPERIENCE & LEADERSHIP',
    title: 'Experience & Leadership',
    component: LeadershipSection,
    enabled: true,
    showInNav: true,
    numbered: true,
  },
  {
    id: 'recognitions',
    navLabel: 'Awards',
    microLabel: 'RECOGNITIONS',
    title: 'Awards & Recognitions',
    component: RecognitionsSection,
    enabled: true,
    showInNav: true,
    numbered: true,
  },
  {
    id: 'education',
    navLabel: 'Education',
    microLabel: 'EDUCATION',
    title: 'Education & Academic Background',
    component: EducationSection,
    enabled: true,
    showInNav: false,
    numbered: false,
  },
  {
    id: 'contact',
    navLabel: 'Contact',
    microLabel: 'CONTACT',
    title: 'Contact',
    component: ContactSection,
    enabled: true,
    showInNav: true,
    numbered: true,
  },
];

export function getEnabledSections() {
  let num = 0;
  return SECTIONS.filter(section => section.enabled !== false).map(section => {
    if (section.numbered === false) {
      return {
        ...section,
        sectionNumber: null,
        formattedMicroLabel: null,
      };
    }
    num += 1;
    const padded = String(num).padStart(2, '0');
    return {
      ...section,
      sectionNumber: padded,
      formattedMicroLabel: `[ ${padded} ] // ${section.microLabel}`,
    };
  });
}

export function getNavSections(enabledSections = getEnabledSections()) {
  return enabledSections.filter(section => section.showInNav !== false);
}
