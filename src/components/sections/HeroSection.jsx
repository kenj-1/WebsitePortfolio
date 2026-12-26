import { Layers, Sparkles, Terminal } from 'lucide-react';
import { profile } from '../../data';
import Arrow from '../ui/Arrow';
import AnimatedButton from '../ui/AnimatedButton';
import { ScrollReveal } from '../layout/ScrollReveal';

const BADGE_ICONS = {
  sparkles: Sparkles,
  terminal: Terminal,
  layers: Layers,
};

export default function HeroSection() {
  return (
    <section className="hero-section hero-asym" aria-labelledby="hero-title">
      {/* The Softened Glowing Arc / Backdrop */}
      <div className="hero-eclipse-arc" aria-hidden="true" />

      <div className="container hero-asym-container">
        {/* Left Column: Typography, Subtitle, CTA Buttons, Metrics */}
        <div className="hero-left-col">
          <ScrollReveal delay={0}>
            <p className="hero-producer-label hero-producer-label--left">
              <span className="status-dot" aria-hidden="true" />
              <span>{profile.producerLabel}</span>
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1 id="hero-title" className="hero-headline-asym">
              {profile.heroHeadline}
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.18}>
            <p className="hero-subtitle-asym">{profile.heroSubtitle}</p>
          </ScrollReveal>

          <ScrollReveal delay={0.26} className="hero-actions-left">
            <AnimatedButton
              href="#work"
              text={
                <span className="inline-flex items-center gap-2">
                  View Projects <Arrow diagonal size={16} />
                </span>
              }
            />
            <a className="button button-secondary hero-secondary-btn" href="#hackathons">
              Contests <Arrow diagonal size={15} />
            </a>
          </ScrollReveal>

          {/* Metrics Row matching reference */}
          <ScrollReveal delay={0.34} className="hero-metrics-row">
            {profile.heroStats.map((stat, idx) => (
              <div key={stat.label} className="contents">
                {idx > 0 && <div className="hero-metric-divider" aria-hidden="true" />}
                <div className="hero-metric-item">
                  <span className="hero-metric-val">{stat.value}</span>
                  <span className="hero-metric-label">{stat.label}</span>
                </div>
              </div>
            ))}
          </ScrollReveal>
        </div>

        {/* Right Column: The Portrait Focus with Floating Badges */}
        <div className="hero-right-col">
          <ScrollReveal delay={0.22} className="hero-portrait-stage">
            {/* Orbital Rings & Aura Accent */}
            <div className="hero-orbit-ring hero-orbit-ring--outer" aria-hidden="true" />
            <div className="hero-orbit-ring hero-orbit-ring--inner" aria-hidden="true" />
            <div className="hero-portrait-glow" aria-hidden="true" />

            {/* Floating Badges */}
            {profile.heroBadges.map(badge => {
              const Icon = BADGE_ICONS[badge.icon] || Sparkles;
              return (
                <div
                  key={badge.label}
                  className={`hero-floating-pill hero-floating-pill--${badge.position}`}
                >
                  <span className={`hero-pill-icon hero-pill-icon--${badge.variant}`}>
                    <Icon size={14} />
                  </span>
                  <span className="hero-pill-text">{badge.label}</span>
                </div>
              );
            })}

            {/* Main Floating Portrait Frame */}
            <div className="hero-portrait-frame">
              <img
                src={profile.heroPortrait}
                alt={profile.heroPortraitAlt}
                className="hero-portrait-img"
                loading="eager"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
