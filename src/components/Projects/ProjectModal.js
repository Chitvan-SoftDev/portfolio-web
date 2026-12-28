import React, { useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faXmark,
  faArrowUpRightFromSquare,
  faCircleCheck,
  faDiagramProject,
  faLock,
} from '@fortawesome/free-solid-svg-icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className={`modal-hero project-media--${project.mediaTone}`}>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close case study modal"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>

          <div className="modal-hero__inner">
            <div className={`modal-icon-box modal-icon-box--${project.mediaStyle}`}>
              <img src={project.image} alt={`${project.title} logo`} />
            </div>

            <div className="modal-hero__copy">
              <div className="modal-hero__badges">
                <span className="chip chip--cyan">{project.category}</span>
                <span className="chip">{project.company}</span>
                <span className="chip chip--emerald">{project.badge}</span>
              </div>
              <h3 id="project-modal-title" className="modal-title">
                {project.title}
              </h3>
              <div className="modal-metric">{project.metric}</div>
            </div>
          </div>
        </div>

        <div className="modal-content">
          <div className="modal-block">
            <h4 className="modal-label">Overview</h4>
            <p className="modal-text">{project.description}</p>
          </div>

          <div className="modal-block">
            <h4 className="modal-label">
              <FontAwesomeIcon icon={faDiagramProject} />
              Architecture Flow
            </h4>
            <div className="modal-arch-box">{project.architecture}</div>
          </div>

          <div className="modal-block">
            <h4 className="modal-label">Engineering Highlights</h4>
            <ul className="modal-highlights">
              {project.highlights.map((item) => (
                <li key={item}>
                  <FontAwesomeIcon icon={faCircleCheck} className="modal-highlights__icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-block">
            <h4 className="modal-label">Tech Stack</h4>
            <div className="modal-tags">
              {project.tech.map((tech) => (
                <span key={tech} className="chip chip--indigo">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="modal-footer">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                {project.urlLabel || 'Open Live Project'}
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </a>
            ) : (
              <span className="modal-private-note">
                <FontAwesomeIcon icon={faLock} />
                Proprietary / Internal Platform — No public link
              </span>
            )}

            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
