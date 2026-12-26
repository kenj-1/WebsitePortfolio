import { portfolioRecognitions } from '../../data';
import { normalizeCardItem } from '../../utils/assetScanner';
import { ScrollReveal } from '../layout/ScrollReveal';
import ProjectCard from '../ui/ProjectCard';

export default function RecognitionsSection({
  items = portfolioRecognitions,
  microLabel = '[ 06 ] // RECOGNITIONS',
  title = 'Awards & Recognitions',
  onOpen,
  motionEnabled,
  motionSuspended,
  onAnnounce,
}) {
  const normalized = (Array.isArray(items) ? items : []).map((a, i) =>
    normalizeCardItem(a, i, 'achievements'),
  );

  return (
    <section
      className="section recognitions-section"
      id="recognitions"
      aria-labelledby="recognitions-title"
    >
      <div className="container">
        <div className="section-header">
          <ScrollReveal delay={0}>
            <span className="section-micro-label">{microLabel}</span>
            <h2 id="recognitions-title" className="section-heading">
              {title}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="section-subtitle">
              Academic honors, scholarship distinctions, and institutional recognition at Cebu Institute of Technology – University.
            </p>
          </ScrollReveal>
        </div>

        <div className="projects-grid recognitions-grid">
          {normalized.map((award, index) => (
            <ScrollReveal
              key={award.id}
              delay={0.25 + index * 0.1}
              className="projects-grid__item"
            >
              <ProjectCard
                project={award}
                featured={false}
                onOpen={onOpen}
                motionEnabled={motionEnabled}
                motionSuspended={motionSuspended}
                onAnnounce={onAnnounce}
                ctaLabel="View award details"
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
