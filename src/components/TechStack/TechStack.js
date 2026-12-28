import React, { memo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { handleCardSpotlight } from '../../hooks/usePortfolioHooks';
import './TechStack.css';

function TechStack({ groups }) {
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
                {group.items.map((item) => (
                  <span key={item} className="stack-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(TechStack);
