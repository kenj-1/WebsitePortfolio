import { portfolioProjects } from '../../data';
import { normalizeCardItem } from '../../utils/assetScanner';
import { ScrollReveal } from '../layout/ScrollReveal';
import ProjectCard from '../ui/ProjectCard';

export default function ProjectsSection({
  items = portfolioProjects,
  microLabel = '[ 02 ] // SHOWCASE',
  title = 'Selected Projects',
  onOpen,
  motionEnabled,
  motionSuspended,
  onAnnounce,
}) {
  const projectList = (Array.isArray(items) ? items : []).map((p, i) =>
    normalizeCardItem(p, i, 'projects'),
  );

  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="section-header">
          <ScrollReveal delay={0}>
            <span className="section-micro-label">{microLabel}</span>
            <h2 id="work-title" className="section-heading">
              {title}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="section-subtitle">
              Selected production and academic software systems engineered with strict OOP principles and verified database states.
            </p>
          </ScrollReveal>
        </div>
        <div className="projects-grid">
          {projectList.map((project, index) => (
            <ScrollReveal
              key={project.id}
              delay={0.25 + index * 0.08}
              className="projects-grid__item"
            >
              <ProjectCard
                project={project}
                featured={false}
                onOpen={onOpen}
                motionEnabled={motionEnabled}
                motionSuspended={motionSuspended}
                onAnnounce={onAnnounce}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
