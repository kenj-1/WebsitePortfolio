import { FolderGit2 } from 'lucide-react';
import { portfolioContests } from '../../data';
import { normalizeCardItem } from '../../utils/assetScanner';
import { ScrollReveal } from '../layout/ScrollReveal';
import ProjectCard from '../ui/ProjectCard';

export default function ContestsSection({
  items = portfolioContests,
  microLabel = '[ 03 ] // CONTESTS',
  title = 'Hackathons & Competitions',
  onOpen,
  motionEnabled,
  motionSuspended,
  onAnnounce,
}) {
  const normalized = (Array.isArray(items) ? items : []).map((c, i) =>
    normalizeCardItem(c, i, 'hackathons'),
  );

  return (
    <section
      className="section hackathons-section"
      id="hackathons"
      aria-labelledby="hackathons-title"
    >
      <div className="container">
        <div className="hackathons-header-row">
          <div className="section-header">
            <ScrollReveal delay={0}>
              <span className="section-micro-label">{microLabel}</span>
              <h2 id="hackathons-title" className="section-heading">
                {title}
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.12}>
              <p className="section-subtitle">
                Rapid-prototyped competition builds, civic healthtech solutions, and logistics automation challenges.
              </p>
            </ScrollReveal>
          </div>
          <div className="scan-manifest-pill" aria-label="Local asset scanner summary">
            <FolderGit2 size={15} aria-hidden="true" />
            <span>
              Scanned <strong>{normalized.length}</strong> competition builds
            </span>
          </div>
        </div>

        <div className="projects-grid hackathons-grid">
          {normalized.map((contest, index) => (
            <ScrollReveal
              key={contest.id}
              delay={0.25 + index * 0.08}
              className="projects-grid__item"
            >
              <ProjectCard
                project={contest}
                featured={false}
                onOpen={onOpen}
                motionEnabled={motionEnabled}
                motionSuspended={motionSuspended}
                onAnnounce={onAnnounce}
                ctaLabel="View hackathon details"
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
