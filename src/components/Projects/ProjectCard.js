import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare, faExpand } from '@fortawesome/free-solid-svg-icons';
import { handleCardSpotlight } from '../../hooks/usePortfolioHooks';

export default function ProjectCard({ project, onOpenModal }) {
  const maxTags = 4;
  const visibleTech = project.tech.slice(0, maxTags);
  const extraCount = project.tech.length - maxTags;

  return (
    <article
      className={`surface-card project-card ${project.featured ? 'project-card--featured' : ''}`}
      onMouseMove={handleCardSpotlight}
    >
      <div
        className={`project-media project-media--${project.mediaTone} project-media--${project.mediaStyle}`}
        onClick={() => onOpenModal(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenModal(project);
          }
        }}
        aria-label={`Inspect case study for ${project.title}`}
      >
        <div className="project-media__badges">
          <span className={`chip ${project.featured ? 'chip--cyan' : ''}`}>
            {project.category}
          </span>
          <span className={`project-badge ${project.url ? 'project-badge--live' : ''}`}>
            {project.url && <span className="pulse-dot project-badge__dot" aria-hidden="true" />}
            {project.badge}
          </span>
        </div>

        <div className="project-media__visual">
          {project.mediaStyle === 'light-badge' ? (
            <div className="project-logo-plate">
              <img src={project.image} alt={`${project.title} logo`} loading="lazy" decoding="async" />
            </div>
          ) : (
            <img
              src={project.image}
              alt={`${project.title} logo`}
              loading="lazy"
              decoding="async"
              className={`project-img project-img--${project.mediaStyle}`}
            />
          )}
        </div>
      </div>

      <div className="project-body">
        <div className="project-meta-row">
          <span className="project-company">{project.company}</span>
          <span className="project-metric">{project.metric}</span>
        </div>

        <h3 className="project-title">
          <button
            type="button"
            className="project-title-btn"
            onClick={() => onOpenModal(project)}
          >
            {project.title}
          </button>
        </h3>

        <p className="project-summary">{project.summary}</p>

        <div className="project-tags">
          {visibleTech.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
          {extraCount > 0 && <span className="chip">+{extraCount}</span>}
        </div>

        <div className="project-actions">
          <button
            type="button"
            className="btn btn-secondary project-btn"
            onClick={() => onOpenModal(project)}
          >
            <FontAwesomeIcon icon={faExpand} />
            Case Study
          </button>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost project-link"
              aria-label={`${project.urlLabel || 'Open project'} for ${project.title}`}
            >
              Live
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
