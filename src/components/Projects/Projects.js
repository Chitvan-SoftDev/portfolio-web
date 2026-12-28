import React, { memo, useMemo, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBuilding, faRotateLeft } from '@fortawesome/free-solid-svg-icons';
import ProjectCard from './ProjectCard';
import './Projects.css';

function Projects({ projects, categories, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeCompany, setActiveCompany] = useState('All');

  const companies = useMemo(() => {
    return ['All', ...new Set(projects.map((p) => p.company))];
  }, [projects]);

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length };
    projects.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchCat = activeCategory === 'All' || project.category === activeCategory;
      const matchComp = activeCompany === 'All' || project.company === activeCompany;
      return matchCat && matchComp;
    });
  }, [projects, activeCategory, activeCompany]);

  const resetFilters = () => {
    setActiveCategory('All');
    setActiveCompany('All');
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">04 // Selected Work</span>
          <h2 className="section-title">
            Production systems &amp; <span className="gradient-text">AI applications</span>
          </h2>
          <p className="section-subtitle">
            From live Play Store AI identifiers powered by DINOv2 and vector databases to high-traffic e-commerce platforms and internal Intel automation tools. Click any card for architecture details.
          </p>
        </div>

        <div className="projects-toolbar">
          <div className="filter-pills" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-pill ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  <span>{cat}</span>
                  <span className="filter-pill__count">{categoryCounts[cat] || 0}</span>
                </button>
              );
            })}
          </div>

          <label className="company-select-wrap">
            <FontAwesomeIcon icon={faBuilding} className="company-select-icon" aria-hidden="true" />
            <span className="sr-only">Filter by company</span>
            <select
              className="company-select"
              value={activeCompany}
              onChange={(e) => setActiveCompany(e.target.value)}
            >
              {companies.map((company) => (
                <option key={company} value={company}>
                  {company === 'All' ? 'All Companies' : company}
                </option>
              ))}
            </select>
          </label>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenModal={onSelectProject}
              />
            ))}
          </div>
        ) : (
          <div className="projects-empty surface-card">
            <p>No projects match this filter combination.</p>
            <button type="button" className="btn btn-secondary" onClick={resetFilters}>
              <FontAwesomeIcon icon={faRotateLeft} />
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default memo(Projects);
