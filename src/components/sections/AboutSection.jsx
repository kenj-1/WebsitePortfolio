import { profile } from '../../data';
import { ScrollReveal } from '../layout/ScrollReveal';
import AboutMeGallery from './AboutMeGallery';

export default function AboutSection({
  microLabel = '[ 01 ] // ABOUT',
  title = 'About Me',
  effectsEnabled = true,
}) {
  return (
    <section className="section container about-section" id="about" aria-labelledby="about-title">
      <div className="about-layout">
        <div className="about-bio">
          <div className="section-header about-header">
            <ScrollReveal delay={0}>
              <span className="section-micro-label">{microLabel}</span>
              <h2 id="about-title" className="section-heading">
                {title}
              </h2>
            </ScrollReveal>
          </div>
          <div className="about-content">
            <ScrollReveal delay={0.18}>
              <p className="about-bio-text">{profile.aboutBio}</p>
            </ScrollReveal>

            {/* Fun Facts Sub-grid */}
            <ScrollReveal delay={0.3} className="fun-facts-grid">
              {profile.funFacts.map(fact => (
                <div className="fun-fact-card" key={fact.number}>
                  <span className="text-[#D97757] font-bold shrink-0">{fact.number}</span>
                  <span>{fact.text}</span>
                </div>
              ))}
            </ScrollReveal>

            <ScrollReveal delay={0.4} className="about-highlights">
              {profile.aboutHighlights.map(chip => (
                <span className="about-chip" key={chip}>
                  {chip}
                </span>
              ))}
            </ScrollReveal>
          </div>
        </div>

        {/* Interactive Photo Slider / Gallery */}
        <ScrollReveal delay={0.3} className="about-gallery-wrap">
          <AboutMeGallery effectsEnabled={effectsEnabled} />
        </ScrollReveal>
      </div>
    </section>
  );
}
