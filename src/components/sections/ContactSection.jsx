import { MapPin } from 'lucide-react';
import { profile, socialLinks } from '../../data';
import Arrow from '../ui/Arrow';
import AnimatedButton from '../ui/AnimatedButton';
import LinkPreview from '../ui/LinkPreview';
import SocialLinks from '../ui/SocialLinks';
import { ScrollReveal } from '../layout/ScrollReveal';

export default function ContactSection({
  microLabel = '[ 07 ] // CONTACT',
  title = 'Contact',
}) {
  return (
    <section className="contact-section container" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div className="contact-inner">
          <div className="contact-main">
            <div className="contact-intro">
              <ScrollReveal delay={0}>
                <span className="section-micro-label">{microLabel}</span>
                <h2 id="contact-title">{title}</h2>
              </ScrollReveal>
              <ScrollReveal delay={0.12}>
                <p>{profile.contactSubtitle}</p>
                <div className="contact-actions">
                  <LinkPreview
                    variant="contact"
                    icon="mail"
                    title="Email"
                    value={profile.email}
                    bio="Best channel for internship opportunities and formal inquiries."
                    ctaHint="Send email"
                  >
                    <AnimatedButton
                      href={`mailto:${profile.email}`}
                      text={
                        <span className="inline-flex items-center gap-2">
                          Email me <Arrow diagonal size={16} />
                        </span>
                      }
                    />
                  </LinkPreview>
                  <LinkPreview
                    variant="social"
                    href={profile.telegramUrl}
                    platform="Telegram"
                    icon="telegram"
                    title={profile.name}
                    handle="@dkenjjj"
                    accentColor="#26A5E4"
                    bio="Direct message for internships, hackathon collaborations, or quick tech chats."
                    ctaHint="Open Telegram"
                  >
                    <a
                      className="button button-secondary"
                      href={profile.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Telegram <Arrow diagonal size={15} />
                    </a>
                  </LinkPreview>
                  <LinkPreview
                    variant="pdf"
                    href={profile.resume.url}
                    title={profile.resume.downloadName}
                    pdfConfig={profile.resume}
                  >
                    <a
                      className="resume-download-btn"
                      href={profile.resume.url}
                      download={profile.resume.downloadName}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Download Kenji's Resume (PDF)"
                    >
                      <span>Download Resume</span>
                      <svg
                        viewBox="0 0 256 256"
                        height="32"
                        width="38"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M74.34 85.66a8 8 0 0 1 11.32-11.32L120 108.69V24a8 8 0 0 1 16 0v84.69l34.34-34.35a8 8 0 0 1 11.32 11.32l-48 48a8 8 0 0 1-11.32 0ZM240 136v64a16 16 0 0 1-16 16H32a16 16 0 0 1-16-16v-64a16 16 0 0 1 16-16h52.4a4 4 0 0 1 2.83 1.17L111 145a24 24 0 0 0 34 0l23.8-23.8a4 4 0 0 1 2.8-1.2H224a16 16 0 0 1 16 16m-40 32a12 12 0 1 0-12 12a12 12 0 0 0 12-12"
                          fill="currentColor"
                        />
                      </svg>
                    </a>
                  </LinkPreview>
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal delay={0.45} className="contact-details">
              <div className="contact-field">
                <span>Email</span>
                <a href={`mailto:${profile.email}`}>
                  <span>{profile.email}</span>
                  <Arrow diagonal size={15} />
                </a>
              </div>
              <div className="contact-field contact-phone">
                <span>Cell / Telegram</span>
                <a href={profile.phoneUrl} aria-label={`Call Kenji at ${profile.phone}`}>
                  <span>{profile.phone}</span>
                  <Arrow diagonal size={15} />
                </a>
              </div>
              <div className="contact-location">
                <MapPin size={15} aria-hidden="true" />
                <span>{profile.location}</span>
              </div>
              <SocialLinks links={socialLinks} />
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
