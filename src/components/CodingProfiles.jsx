import { Award, BadgeCheck, ExternalLink, Github, Linkedin } from 'lucide-react';
import { achievements, certifications, profile } from '../data/profile';
import { LeetCodeIcon } from './BrandIcons';

const iconMap = {
  GitHub: <Github size={20} aria-hidden="true" />,
  LeetCode: <LeetCodeIcon size={20} />,
  LinkedIn: <Linkedin size={20} aria-hidden="true" />
};

export default function CodingProfiles() {
  const profileCards = [
    profile.links.github,
    profile.links.leetcode,
    profile.links.linkedin
  ].filter((item) => item?.url);

  return (
    <section id="profiles" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">06 / Profiles &amp; Achievements</span>
          <h2 className="section-title">Coding &amp; Developer Profiles</h2>
          <p className="section-subtitle">
            Explore my repositories, algorithmic problem-solving practice, and professional profile.
          </p>
        </div>

        <div className="profiles-grid">
          {profileCards.map((item) => (
            <article key={item.label} className="card card-interactive profile-card-col">
              <div className="profile-card-top">
                <div className="profile-icon-wrap">{iconMap[item.label]}</div>
                <div>
                  <h3 className="profile-name">{item.label}</h3>
                  <div className="profile-username">@{item.username}</div>
                </div>
              </div>

              <p className="profile-desc">{item.description}</p>

              <div className="profile-card-footer">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  aria-label={`Visit ${item.label} profile`}
                >
                  <span>Visit {item.label}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {achievements.length > 0 && (
          <div className="achievements-block">
            <h3 className="skill-card-title" style={{ marginBottom: '0.85rem' }}>
              Achievements
            </h3>
            <div className="timeline-list">
              {achievements.map((item) => (
                <article key={item.id} className="card achievement-card">
                  <div className="achievement-icon-wrap" aria-hidden="true">
                    <Award size={18} />
                  </div>
                  <div>
                    <div className="achievement-title">{item.title}</div>
                    {item.category && (
                      <div className="achievement-category">{item.category}</div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {certifications.length > 0 && (
          <div className="achievements-block">
            <h3 className="skill-card-title" style={{ marginBottom: '0.85rem' }}>
              Certifications
            </h3>
            <div className="timeline-list">
              {certifications.map((cert) => (
                <article key={cert.id} className="card achievement-card">
                  <div className="achievement-icon-wrap" aria-hidden="true">
                    <BadgeCheck size={18} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="timeline-header" style={{ marginBottom: 0 }}>
                      <div>
                        <div className="achievement-title">{cert.title}</div>
                        <div className="achievement-category">{cert.issuer}</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div className="timeline-meta">{cert.year}</div>
                        {cert.url && (
                          <a
                            href={cert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary btn-sm"
                            aria-label={`Verify ${cert.title} certificate`}
                          >
                            <span>Verify</span>
                            <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
