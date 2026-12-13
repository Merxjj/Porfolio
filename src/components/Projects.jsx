import { useEffect, useRef, useState } from 'react';
import { ExternalLink, FileText, Github, X } from 'lucide-react';
import { projects } from '../data/projects';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      setSelectedProject(null);
    }
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">03 / Projects</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Selected applications spanning backend APIs, full-stack web platforms, and computer vision.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="card card-interactive project-card">
              <div>
                <div className="project-category">{project.category}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.shortDescription}</p>

                <ul className="project-tech" aria-label={`${project.title} technologies`}>
                  {project.technologies.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setSelectedProject(project)}
                >
                  <FileText size={14} aria-hidden="true" />
                  <span>View Project Overview</span>
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                    aria-label={`${project.title} GitHub repository`}
                  >
                    <Github size={14} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                    aria-label={`${project.title} live demo`}
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
        onCancel={(e) => {
          e.preventDefault();
          setSelectedProject(null);
        }}
        onClick={handleBackdropClick}
      >
        {selectedProject && (
          <div>
            <div className="dialog-header">
              <div>
                <div className="project-category">{selectedProject.category}</div>
                <h3 id="project-dialog-title" className="project-title" style={{ marginBottom: 0 }}>
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="dialog-close"
                aria-label="Close project overview"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="dialog-body">
              <div>
                <div className="dialog-section-label">Problem Statement</div>
                <p className="dialog-section-text">{selectedProject.details.problem}</p>
              </div>

              <div>
                <div className="dialog-section-label">Solution &amp; Approach</div>
                <p className="dialog-section-text">{selectedProject.details.solution}</p>
              </div>

              {selectedProject.details.features?.length > 0 && (
                <div>
                  <div className="dialog-section-label">Key Features &amp; Architecture</div>
                  <ul className="timeline-bullets" style={{ marginTop: '0.35rem' }}>
                    {selectedProject.details.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <div className="dialog-section-label">Implementation Details</div>
                <p className="dialog-section-text">{selectedProject.details.implementation}</p>
              </div>

              <div>
                <div className="dialog-section-label">Technical Challenges</div>
                <p className="dialog-section-text">{selectedProject.details.challenges}</p>
              </div>

              <div>
                <div className="dialog-section-label">Technology Stack</div>
                <ul className="project-tech" style={{ marginTop: '0.45rem' }}>
                  {selectedProject.technologies.map((tech) => (
                    <li key={tech} className="tag tag-accent">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="dialog-footer">
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <Github size={14} aria-hidden="true" />
                  <span>View on GitHub</span>
                </a>
              )}

              {selectedProject.demoUrl && (
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ marginLeft: 'auto' }}
                onClick={() => setSelectedProject(null)}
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
