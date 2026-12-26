import { profile, recognition } from '../../data';
import { ScrollReveal } from '../layout/ScrollReveal';

export default function EducationSection({ title = 'Education & Academic Background' }) {
  return (
    <section className="section education-section" id="education" aria-labelledby="education-title">
      <div className="container">
        <div className="section-header">
          <ScrollReveal delay={0}>
            <h2 id="education-title" className="section-heading">
              {title}
            </h2>
          </ScrollReveal>
        </div>
        <div className="education-layout">
          <ScrollReveal delay={0.3} className="education-details">
            <span className="fact-label">Education</span>
            <h3>{profile.degree}</h3>
            <p>{profile.school}</p>
            <span className="education-period">{profile.graduation}</span>
          </ScrollReveal>
          <ScrollReveal delay={0.4} className="recognition-list">
            <span className="fact-label">Summary of Honors</span>
            <ul>
              {recognition.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
