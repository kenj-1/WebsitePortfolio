import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getEnabledSections, getNavSections } from './config/sections';
import { portfolioProjects, techJourney } from './data';
import AmbientBackground from './components/layout/AmbientBackground';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import LiveStatus from './components/layout/LiveStatus';
import HeroSection from './components/sections/HeroSection';
import ProjectDialog from './components/ui/ProjectDialog';

export default function App() {
  const enabledSections = useMemo(() => getEnabledSections(), []);
  const navSections = useMemo(() => getNavSections(enabledSections), [enabledSections]);
  const defaultSectionId = navSections[0]?.id || 'about';

  const [selectedProject, setSelectedProject] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [techModalOpen, setTechModalOpen] = useState(false);
  const projectTriggerRef = useRef(null);

  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  );
  const [ambientEnabled, setAmbientEnabled] = useState(() => {
    try {
      return localStorage.getItem('kenji-portfolio-ambient') !== 'off';
    } catch {
      return true;
    }
  });
  const [themeChosen, setThemeChosen] = useState(() => {
    try {
      return ['light', 'dark'].includes(localStorage.getItem('kenji-portfolio-theme'));
    } catch {
      return false;
    }
  });

  const [activeSection, setActiveSection] = useState(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const hashId = window.location.hash.replace('#', '');
      if (navSections.some(section => section.id === hashId)) return hashId;
    }
    return defaultSectionId;
  });

  const isNavigatingRef = useRef(false);
  const navigatingTimerRef = useRef(null);
  const anyModalOpen = Boolean(selectedProject) || techModalOpen;

  const announce = useCallback(message => {
    setStatusMessage(message || '');
  }, []);

  useEffect(() => {
    if (themeChosen || !window.matchMedia) return undefined;
    const preference = window.matchMedia('(prefers-color-scheme: dark)');
    const syncTheme = () => setTheme(preference.matches ? 'dark' : 'light');
    syncTheme();
    if (preference.addEventListener) preference.addEventListener('change', syncTheme);
    else preference.addListener(syncTheme);
    return () => {
      if (preference.removeEventListener) preference.removeEventListener('change', syncTheme);
      else preference.removeListener(syncTheme);
    };
  }, [themeChosen]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#02030a' : '#f0f0f0');
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.effects = ambientEnabled ? 'on' : 'off';
  }, [ambientEnabled]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setThemeChosen(true);
    setTheme(nextTheme);
    announce(`Switched to ${nextTheme} mode.`);
    try {
      localStorage.setItem('kenji-portfolio-theme', nextTheme);
    } catch {
      /* Keep the current session usable when storage is unavailable. */
    }
  };

  const toggleAmbient = () => {
    const nextEnabled = !ambientEnabled;
    setAmbientEnabled(nextEnabled);
    announce(`Decorative effects turned ${nextEnabled ? 'on' : 'off'}.`);
    try {
      localStorage.setItem('kenji-portfolio-ambient', nextEnabled ? 'on' : 'off');
    } catch {
      /* Keep the current session usable when storage is unavailable. */
    }
  };

  const openProject = useCallback((project, trigger) => {
    if (trigger) projectTriggerRef.current = trigger;
    setSelectedProject(project);
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
    window.requestAnimationFrame(() => {
      if (projectTriggerRef.current?.isConnected) {
        projectTriggerRef.current.focus({ preventScroll: true });
      }
    });
  }, []);

  useEffect(() => {
    const sectionIds = navSections.map(section => section.id);
    const sectionEls = sectionIds
      .map(id => document.getElementById(id))
      .filter(Boolean);

    if (sectionEls.length === 0) return undefined;

    const firstId = sectionIds[0];
    const lastId = sectionIds[sectionIds.length - 1];
    let ticking = false;

    const handleScroll = () => {
      if (isNavigatingRef.current || ticking) return;

      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const scrollY = window.scrollY;
        if (scrollY < 200) {
          setActiveSection(firstId);
          return;
        }
        if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 70) {
          setActiveSection(lastId);
          return;
        }

        const headerLine = 160;
        let matchedId = null;
        for (const el of sectionEls) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= headerLine && rect.bottom > headerLine) {
            matchedId = el.id;
            break;
          }
        }
        if (matchedId) {
          setActiveSection(matchedId);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (navigatingTimerRef.current) clearTimeout(navigatingTimerRef.current);
    };
  }, [navSections]);

  const handleNavigate = useCallback(id => {
    setActiveSection(id);
    isNavigatingRef.current = true;
    if (navigatingTimerRef.current) clearTimeout(navigatingTimerRef.current);
    navigatingTimerRef.current = setTimeout(() => {
      isNavigatingRef.current = false;
    }, 900);

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', `#${id}`);
    }
  }, []);

  const renderSection = section => {
    const SectionComponent = section.component;
    const commonProps = {
      microLabel: section.formattedMicroLabel,
      title: section.title,
    };

    switch (section.id) {
      case 'about':
        return <SectionComponent key={section.id} {...commonProps} effectsEnabled={ambientEnabled} />;
      case 'work':
      case 'hackathons':
      case 'recognitions':
        return (
          <SectionComponent
            key={section.id}
            {...commonProps}
            onOpen={openProject}
            motionEnabled={ambientEnabled}
            motionSuspended={anyModalOpen}
            onAnnounce={announce}
          />
        );
      case 'skills':
        return (
          <SectionComponent
            key={section.id}
            {...commonProps}
            items={techJourney}
            projectItems={portfolioProjects}
            effectsEnabled={ambientEnabled}
            onModalChange={setTechModalOpen}
            onSelectProject={openProject}
          />
        );
      default:
        return <SectionComponent key={section.id} {...commonProps} />;
    }
  };

  return (
    <>
      <LiveStatus message={statusMessage} />
      <AmbientBackground enabled={ambientEnabled} theme={theme} suspended={anyModalOpen} />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header
        navSections={navSections}
        theme={theme}
        onThemeToggle={toggleTheme}
        ambientEnabled={ambientEnabled}
        onAmbientToggle={toggleAmbient}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />
      <main id="main">
        <div id="top" />
        <HeroSection theme={theme} effectsEnabled={ambientEnabled} modalOpen={anyModalOpen} />
        {enabledSections.map(renderSection)}
      </main>
      <Footer />
      <ProjectDialog
        project={selectedProject}
        onClose={closeProject}
        effectsEnabled={ambientEnabled}
        onAnnounce={announce}
      />
    </>
  );
}
