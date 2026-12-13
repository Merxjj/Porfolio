import { ArrowUpRight } from 'lucide-react';
import { experiences } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">04 / Experience</span>
          <h2 className="section-title">Experience</h2>
        </div>

        {experiences.length > 0 ? (
          <div className="timeline-list">
            {experiences.map((exp) => (
              <article key={exp.id} className="card">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">{exp.position}</h3>
                    <div className="timeline-org">
                      {exp.company}
                      {exp.location ? ` · ${exp.location}` : ''}
                    </div>
                  </div>
                  <div className="timeline-meta">{exp.duration}</div>
                </div>

                {exp.responsibilities?.length > 0 && (
                  <ul className="timeline-bullets">
                    {exp.responsibilities.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}

                {exp.technologies?.length > 0 && (
                  <ul className="project-tech" aria-label="Technologies used">
                    {exp.technologies.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="card empty-state-card">
            <div>
              <h3 className="empty-state-title">
                Open to SDE &amp; Backend Engineering Internships
              </h3>
              <p className="empty-state-desc">
                Currently focused on strengthening DSA in Java, backend architecture, and full-stack
                projects. Confirmed internship and work entries can be added in{' '}
                <code>src/data/experience.js</code>.
              </p>
            </div>
            <a href="#contact" className="btn btn-secondary btn-sm">
              <span>Get in Touch</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
