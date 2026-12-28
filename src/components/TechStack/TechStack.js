import React, { memo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { handleCardSpotlight } from '../../hooks/usePortfolioHooks';
import './TechStack.css';

const normalizeSkill = (name) => {
  const cleaned = name.trim().toLowerCase();
  if (cleaned === 'express.js') return 'express';
  if (cleaned === 'html5') return 'html';
  if (cleaned === 'css3') return 'css';
  if (cleaned === 'rest apis' || cleaned === 'restful apis') return 'rest-api';
  if (cleaned === 'php ci' || cleaned === 'php (codeigniter)') return 'php-codeigniter';
  return cleaned;
};

function TechStack({ groups, experience, projects }) {
  const countUsage = (skillName) => {
    const target = normalizeSkill(skillName);
    const matchText = (list) => list.some((item) => normalizeSkill(item) === target);

    const roleHits = experience.filter((exp) => matchText(exp.skills)).length;
    const projectHits = projects.filter((proj) => matchText(proj.tech)).length;
    return { roleHits, projectHits };
  };

  return (
    <section className="section stack-section" aria-labelledby="stack-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">05b // Engineering Toolkit</span>
          <h2 id="stack-heading" className="section-title">
            Production <span className="gradient-text">tech stack</span>
          </h2>
          <p className="section-subtitle">
            Technologies deployed across real production systems, mobile AI backends, enterprise portals, and automation platforms.
          </p>
        </div>

        <div className="stack-grid">
          {groups.map((group) => (
            <div
              key={group.id}
              className={`surface-card stack-card stack-card--${group.tone}`}
              onMouseMove={handleCardSpotlight}
            >
              <div className="stack-card__head">
                <span className={`stack-card__icon stack-card__icon--${group.tone}`} aria-hidden="true">
                  <FontAwesomeIcon icon={group.icon} />
                </span>
                <h3 className="stack-card__title">{group.title}</h3>
              </div>

              <div className="stack-items">
                {group.items.map((item) => {
                  const { projectHits } = countUsage(item);
                  return (
                    <span key={item} className="stack-pill">
                      <span>{item}</span>
                      {projectHits > 0 && (
                        <span
                          className="stack-pill__count"
                          title={`Used across ${projectHits} showcased project${projectHits > 1 ? 's' : ''}`}
                        >
                          {projectHits}
                        </span>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(TechStack);
