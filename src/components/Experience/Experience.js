import React, { memo, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowUpRightFromSquare,
  faChevronDown,
  faLocationDot,
  faCalendarDays,
} from '@fortawesome/free-solid-svg-icons';
import { handleCardSpotlight } from '../../hooks/usePortfolioHooks';
import './Experience.css';

function Experience({ items }) {
  const [selectedId, setSelectedId] = useState(items[0].id);
  const [expandedMobileId, setExpandedMobileId] = useState(items[0].id);

  const activeRole = items.find((item) => item.id === selectedId) || items[0];

  const renderLogo = (item) => (
    <div className={`exp-logo-wrap exp-logo-wrap--${item.logoStyle}`}>
      <img src={item.logo} alt={`${item.company} logo`} loading="lazy" decoding="async" />
    </div>
  );

  return (
    <section id="experience" className="section exp-section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">05 // Career Timeline</span>
          <h2 className="section-title">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            4+ years scaling from MERN foundations and Intel automation tooling to architecting concurrent AI pipelines and cloud backends at Trackzio.
          </p>
        </div>

        {/* Desktop Interactive Timeline */}
        <div className="exp-desktop">
          <div className="exp-rail" role="tablist" aria-label="Work experience companies">
            {items.map((item) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`exp-rail-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setSelectedId(item.id)}
                >
                  <span
                    className={`exp-rail-dot ${item.isCurrent ? 'exp-rail-dot--live' : ''}`}
                    aria-hidden="true"
                  />
                  <span className="exp-rail-meta">
                    <span className="exp-rail-company">{item.company}</span>
                    <span className="exp-rail-role">{item.role}</span>
                    <span className="exp-rail-tenure">{item.tenure}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <article
            className="exp-detail surface-card"
            role="tabpanel"
            aria-label={`${activeRole.role} at ${activeRole.company}`}
            onMouseMove={handleCardSpotlight}
          >
            <div className="exp-detail__header">
              <div className="exp-detail__heading">
                <div className="exp-detail__badges">
                  <span className={`chip ${activeRole.isCurrent ? 'chip--emerald' : 'chip--cyan'}`}>
                    <FontAwesomeIcon icon={faCalendarDays} />
                    {activeRole.tenure}
                  </span>
                  <span className="chip">
                    <FontAwesomeIcon icon={faLocationDot} />
                    {activeRole.location}
                  </span>
                </div>
                <h3 className="exp-detail__role">{activeRole.role}</h3>
                <div className="exp-detail__company-row">
                  <span className="exp-detail__company">{activeRole.company}</span>
                  {activeRole.website && (
                    <a
                      href={activeRole.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="exp-detail__link"
                    >
                      Visit site
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                    </a>
                  )}
                </div>
              </div>
              {renderLogo(activeRole)}
            </div>

            <p className="exp-detail__summary">{activeRole.summary}</p>

            <div className="exp-detail__metrics">
              {activeRole.metrics.map((metric) => (
                <span key={metric} className="chip chip--indigo">
                  {metric}
                </span>
              ))}
            </div>

            <ul className="exp-detail__list">
              {activeRole.highlights.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>

            <div className="exp-detail__skills">
              {activeRole.skills.map((skill) => (
                <span key={skill} className="chip">
                  {skill}
                </span>
              ))}
            </div>
          </article>
        </div>

        {/* Mobile Expandable Timeline */}
        <div className="exp-mobile">
          {items.map((item) => {
            const isOpen = expandedMobileId === item.id;
            return (
              <div key={item.id} className={`exp-mob-card surface-card ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="exp-mob-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`exp-mob-panel-${item.id}`}
                  onClick={() => setExpandedMobileId(isOpen ? null : item.id)}
                >
                  <span
                    className={`exp-rail-dot ${item.isCurrent ? 'exp-rail-dot--live' : ''}`}
                    aria-hidden="true"
                  />
                  <span className="exp-mob-heading">
                    <span className="exp-mob-role">{item.role}</span>
                    <span className="exp-mob-company">
                      {item.company} · {item.tenure}
                    </span>
                  </span>
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className={`exp-mob-chevron ${isOpen ? 'is-rotated' : ''}`}
                  />
                </button>

                <div
                  id={`exp-mob-panel-${item.id}`}
                  className={`exp-mob-collapse ${isOpen ? 'is-open' : ''}`}
                >
                  <div className="exp-mob-body">
                    <div className="exp-mob-top">
                      {renderLogo(item)}
                      <div className="exp-mob-meta">
                        <span className="chip">
                          <FontAwesomeIcon icon={faLocationDot} />
                          {item.location}
                        </span>
                        {item.website && (
                          <a
                            href={item.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="exp-detail__link"
                          >
                            Website
                            <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                          </a>
                        )}
                      </div>
                    </div>

                    <p className="exp-detail__summary">{item.summary}</p>

                    <ul className="exp-detail__list">
                      {item.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>

                    <div className="exp-detail__skills">
                      {item.skills.map((skill) => (
                        <span key={skill} className="chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default memo(Experience);
