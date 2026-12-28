import React, { memo, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare, faCircleCheck } from '@fortawesome/free-solid-svg-icons';
import { handleCardSpotlight } from '../../hooks/usePortfolioHooks';
import './Architecture.css';

function Architecture({ stages, projects, onSelectProject }) {
  const [activeId, setActiveId] = useState(stages[0].id);
  const activeStage = stages.find((s) => s.id === activeId) || stages[0];
  const linkedProjects = activeStage.relatedProjects
    .map((pid) => projects.find((p) => p.id === pid))
    .filter(Boolean);

  return (
    <section id="architecture" className="section arch-section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">03 // Systems Blueprint</span>
          <h2 className="section-title">
            How I ship <span className="gradient-text">AI pipelines</span> to production
          </h2>
          <p className="section-subtitle">
            An interactive breakdown of the four layers behind my AI and automation work — from raw data collection through vector search and multi-cloud deployment.
          </p>
        </div>

        <div className="arch-shell">
          <div className="arch-steps" role="tablist" aria-label="AI pipeline architecture stages">
            {stages.map((stage) => {
              const isSelected = stage.id === activeId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`arch-step ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setActiveId(stage.id)}
                >
                  <span className="arch-step__num">{stage.step}</span>
                  <span className="arch-step__icon" aria-hidden="true">
                    <FontAwesomeIcon icon={stage.icon} />
                  </span>
                  <span className="arch-step__meta">
                    <span className="arch-step__title">{stage.shortTitle}</span>
                    <span className="arch-step__stack">{stage.stack.slice(0, 2).join(' · ')}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="arch-panel surface-card"
            role="tabpanel"
            aria-label={activeStage.title}
            onMouseMove={handleCardSpotlight}
          >
            <div className="arch-panel__header">
              <div className="arch-panel__kicker">
                STAGE {activeStage.step} / 0{stages.length}
              </div>
              <h3 className="arch-panel__title">{activeStage.title}</h3>
              <p className="arch-panel__summary">{activeStage.summary}</p>
            </div>

            <div className="arch-panel__grid">
              <div>
                <div className="arch-panel__label">Key Engineering Deliverables</div>
                <ul className="arch-deliverables">
                  {activeStage.deliverables.map((item) => (
                    <li key={item}>
                      <FontAwesomeIcon icon={faCircleCheck} className="arch-deliverables__icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="arch-panel__side">
                <div className="arch-panel__label">Core Tools</div>
                <div className="arch-tags">
                  {activeStage.stack.map((tech) => (
                    <span key={tech} className="chip chip--cyan">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="arch-panel__label arch-panel__label--spaced">
                  Applied In Projects
                </div>
                <div className="arch-linked-projects">
                  {linkedProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      className="arch-project-btn"
                      onClick={() => onSelectProject(proj)}
                    >
                      <span>{proj.shortTitle}</span>
                      <span className="arch-project-btn__co">{proj.company}</span>
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="arch-project-btn__icon" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(Architecture);
