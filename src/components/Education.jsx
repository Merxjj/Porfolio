import { education } from '../data/education';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">05 / Education</span>
          <h2 className="section-title">Academic Background</h2>
        </div>

        <div className="timeline-list">
          {education.map((edu) => (
            <article key={edu.id} className="card">
              <div className="timeline-header">
                <div>
                  <h3 className="timeline-role">{edu.degree}</h3>
                  <div className="timeline-org">{edu.institution}</div>
                </div>
                <div className="timeline-meta">
                  {edu.status}
                  {edu.cgpa ? ` · CGPA: ${edu.cgpa}` : ''}
                </div>
              </div>

              {edu.coursework?.length > 0 && (
                <div style={{ marginTop: '1rem' }}>
                  <div className="highlight-label" style={{ marginBottom: '0.5rem' }}>
                    Relevant Coursework
                  </div>
                  <ul className="project-tech" style={{ marginTop: 0 }}>
                    {edu.coursework.map((course) => (
                      <li key={course} className="tag">
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
