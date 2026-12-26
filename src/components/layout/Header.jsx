import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Arrow from '../ui/Arrow';
import Brand from '../ui/Brand';
import ThemeToggle from './ThemeToggle';
import AmbientEffectsToggle from './AmbientEffectsToggle';

export default function Header({
  navSections = [],
  theme,
  onThemeToggle,
  ambientEnabled,
  onAmbientToggle,
  activeSection,
  onNavigate,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);
  const groupRef = useRef(null);
  const itemRefs = useRef([]);
  const [gliderStyle, setGliderStyle] = useState({ width: 0, offsetLeft: 0, ready: false });

  const links = navSections.map(section => ({
    id: section.id,
    label: section.navLabel,
  }));

  const activeIndex = Math.max(
    0,
    links.findIndex(link => link.id === activeSection),
  );

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    onNavigate?.(id);
  };

  useLayoutEffect(() => {
    const updateGlider = () => {
      const groupEl = groupRef.current;
      const activeEl = itemRefs.current[activeIndex];
      if (!groupEl || !activeEl) return;

      const groupRect = groupEl.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();

      if (activeRect.width === 0) return;

      const activeWidth = Math.round(activeRect.width);
      const activeOffsetLeft = Math.round(activeRect.left - groupRect.left);

      setGliderStyle({
        width: activeWidth,
        offsetLeft: activeOffsetLeft,
        ready: true,
      });
    };

    updateGlider();
    const rafId = requestAnimationFrame(updateGlider);
    const timer = setTimeout(updateGlider, 50);

    if (document.fonts?.ready) {
      document.fonts.ready.then(updateGlider).catch(() => {});
    }

    window.addEventListener('resize', updateGlider);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
      window.removeEventListener('resize', updateGlider);
    };
  }, [activeIndex, links.length]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = event => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="header-wrap">
      <nav className="navigation glass" aria-label="Main navigation">
        <Brand />
        <div
          ref={groupRef}
          className="glass-radio-group"
          role="tablist"
          aria-label="Portfolio sections"
        >
          <div
            className="glass-glider"
            style={{
              width: `${gliderStyle.width}px`,
              transform: `translateX(${gliderStyle.offsetLeft}px)`,
              opacity: gliderStyle.ready ? 1 : 0,
            }}
            aria-hidden="true"
          />
          {links.map((link, idx) => {
            const isActive = activeIndex === idx;
            return (
              <a
                key={link.id}
                ref={el => {
                  itemRefs.current[idx] = el;
                }}
                href={`#${link.id}`}
                className={`glass-radio-item ${isActive ? 'is-active' : ''}`}
                role="tab"
                aria-selected={isActive}
                onClick={e => handleLinkClick(e, link.id)}
              >
                {link.label}
              </a>
            );
          })}
        </div>
        <a
          className="nav-cta"
          href="#contact"
          onClick={e => handleLinkClick(e, 'contact')}
        >
          Let’s connect <Arrow diagonal size={15} />
        </a>
        <div className="appearance-controls" role="group" aria-label="Appearance">
          <ThemeToggle theme={theme} onToggle={onThemeToggle} />
          <AmbientEffectsToggle enabled={ambientEnabled} onToggle={onAmbientToggle} />
        </div>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen(open => !open)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>
      <div
        id="mobile-nav"
        className={`mobile-nav glass ${menuOpen ? 'is-open' : ''}`}
        hidden={!menuOpen}
      >
        {links.map(link => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={e => {
              setMenuOpen(false);
              handleLinkClick(e, link.id);
            }}
          >
            <span>{link.label}</span>
            <Arrow diagonal size={15} />
          </a>
        ))}
      </div>
    </header>
  );
}
