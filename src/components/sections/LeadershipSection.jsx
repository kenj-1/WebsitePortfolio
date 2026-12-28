import { leadershipExperiences } from '../../data';
import { ScrollReveal } from '../layout/ScrollReveal';
import TiltCard from '../ui/TiltCard';

export default function LeadershipSection({
  items = leadershipExperiences,
  microLabel = '[ 05 ] // EXPERIENCE & LEADERSHIP',
  title = 'Experience & Leadership',
}) {
  return (
    <section
      className="section leadership-section"
      id="leadership"
      aria-labelledby="leadership-title"
    >
      <div className="container">
        <div className="section-header">
          <ScrollReveal delay={0}>
            <span className="section-micro-label">{microLabel}</span>
            <h2 id="leadership-title" className="section-heading">
              {title}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="section-subtitle">
              Technical direction across academic software architectures, competitive hackathons, and student engineering communities.
            </p>
          </ScrollReveal>
        </div>

        <div className="leadership-grid">
          {items.map((entry, index) => (
            <ScrollReveal
              key={entry.id || entry.title}
              delay={0.25 + index * 0.07}
              className="leadership-grid__item"
            >
              <TiltCard
                as="article"
                className="leadership-card"
                tiltClassName="leadership-card__tilt"
                surfaceClassName="leadership-card__surface card uiverse-3d-card"
                enabled={true}
                intensity={2.2}
                lift={3}
              >
                <div className="leadership-card__header tilt-depth">
                  <div className="leadership-card__meta-row">
                    {entry.orgLogo && (
                      <span className="leadership-card__logo-wrap" aria-hidden="true">
                        <img
                          src={entry.orgLogo}
                          alt={entry.organization || ''}
                          width="42"
                          height="42"
                          loading="lazy"
                        />
                      </span>
                    )}
                    <div className="leadership-card__meta-stack">
                      <span className="leadership-card__badge">{entry.badge || entry.category}</span>
                      <span className="leadership-card__period">{entry.period}</span>
                    </div>
                  </div>
                  <h3 className="leadership-card__role">{entry.role}</h3>
                  <h4 className="leadership-card__title">{entry.title}</h4>
                  <span className="leadership-card__org">{entry.organization}</span>
                </div>
                <ul className="leadership-card__bullets tilt-depth">
                  {entry.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
