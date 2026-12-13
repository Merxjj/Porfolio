import { useEffect, useRef, useState } from 'react';
import { Award, BadgeCheck, ExternalLink, Github, Linkedin, Maximize2, X } from 'lucide-react';
import { achievements, certifications, profile } from '../data/profile';
import { LeetCodeIcon } from './BrandIcons';

const iconMap = {
  GitHub: <Github size={20} aria-hidden="true" />,
  LeetCode: <LeetCodeIcon size={20} />,
  LinkedIn: <Linkedin size={20} aria-hidden="true" />
};

export default function CodingProfiles() {
  const [selectedCredential, setSelectedCredential] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedCredential) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedCredential]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      setSelectedCredential(null);
    }
  };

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
                  <div style={{ flex: 1 }}>
                    <div className="achievement-title">{item.title}</div>
                    {item.category && (
                      <div className="achievement-category">{item.category}</div>
                    )}
                  </div>
                  {item.image && (
                    <button
                      type="button"
                      className="cert-thumb-btn"
                      onClick={() =>
                        setSelectedCredential({
                          title: item.title,
                          subtitle: item.category,
                          image: item.image
                        })
                      }
                      aria-label={`View full ${item.title}`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="cert-thumb-img"
                        loading="lazy"
                      />
                      <span className="cert-thumb-overlay">
                        <Maximize2 size={14} aria-hidden="true" />
                      </span>
                    </button>
                  )}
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
            <div className="cert-grid">
              {certifications.map((cert) => (
                <article key={cert.id} className="card card-interactive cert-card">
                  {cert.image && (
                    <button
                      type="button"
                      className="cert-preview-btn"
                      onClick={() =>
                        setSelectedCredential({
                          title: cert.title,
                          subtitle: `${cert.issuer} · ${cert.year}`,
                          image: cert.image,
                          url: cert.url
                        })
                      }
                      aria-label={`View full ${cert.title} certificate`}
                    >
                      <img
                        src={cert.image}
                        alt={`${cert.title} certificate preview`}
                        className="cert-preview-img"
                        loading="lazy"
                      />
                      <span className="cert-preview-badge">
                        <Maximize2 size={13} aria-hidden="true" />
                        <span>View Full</span>
                      </span>
                    </button>
                  )}

                  <div className="cert-card-body">
                    <div className="cert-card-top">
                      <div className="achievement-icon-wrap" aria-hidden="true">
                        <BadgeCheck size={18} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div className="achievement-title">{cert.title}</div>
                        <div className="achievement-category">
                          {cert.issuer} &middot; {cert.year}
                        </div>
                      </div>
                    </div>

                    {(cert.image || cert.url) && (
                      <div className="cert-card-actions">
                        {cert.image && (
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() =>
                              setSelectedCredential({
                                title: cert.title,
                                subtitle: `${cert.issuer} · ${cert.year}`,
                                image: cert.image,
                                url: cert.url
                              })
                            }
                          >
                            <Maximize2 size={13} aria-hidden="true" />
                            <span>View Full</span>
                          </button>
                        )}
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
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        className="project-dialog cert-dialog"
        aria-labelledby="cert-dialog-title"
        onCancel={(e) => {
          e.preventDefault();
          setSelectedCredential(null);
        }}
        onClick={handleBackdropClick}
      >
        {selectedCredential && (
          <div>
            <div className="dialog-header">
              <div>
                <div className="project-category">{selectedCredential.subtitle}</div>
                <h3 id="cert-dialog-title" className="project-title" style={{ marginBottom: 0 }}>
                  {selectedCredential.title}
                </h3>
              </div>
              <button
                type="button"
                className="dialog-close"
                aria-label="Close certificate preview"
                onClick={() => setSelectedCredential(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="cert-dialog-body">
              <img
                src={selectedCredential.image}
                alt={selectedCredential.title}
                className="cert-full-img"
              />
            </div>

            <div className="dialog-footer">
              {selectedCredential.url && (
                <a
                  href={selectedCredential.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <span>Verify Original</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ marginLeft: 'auto' }}
                onClick={() => setSelectedCredential(null)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
