import React, { memo, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { handleCardSpotlight, useReducedMotion } from '../../hooks/usePortfolioHooks';
import './Expertise.css';

gsap.registerPlugin(ScrollTrigger);

function Expertise({ items }) {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.expertise-card', {
        y: 26,
        opacity: 0,
        duration: 0.68,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section id="expertise" className="section expertise-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">02 // Core Capabilities</span>
          <h2 className="section-title">
            Where <span className="gradient-text">AI engineering</span> meets production software
          </h2>
          <p className="section-subtitle">
            Bridging machine learning pipelines, resilient backend infrastructure, and intuitive front-end interfaces — engineered end-to-end for speed and reliability.
          </p>
        </div>

        <div className="expertise-grid">
          {items.map((item) => (
            <article
              key={item.id}
              className={`surface-card expertise-card expertise-card--${item.accent}`}
              onMouseMove={handleCardSpotlight}
            >
              <div className="expertise-card__top">
                <span className={`expertise-icon expertise-icon--${item.accent}`} aria-hidden="true">
                  <FontAwesomeIcon icon={item.icon} />
                </span>
                <span className="expertise-index">{item.index}</span>
              </div>

              <div className="expertise-card__body">
                <h3 className="expertise-card__title">{item.title}</h3>
                <p className="expertise-card__tagline">{item.tagline}</p>
                <p className="expertise-card__desc">{item.description}</p>
              </div>

              <div className="expertise-card__footer">
                <div className="expertise-chips">
                  {item.capabilities.map((cap) => (
                    <span key={cap} className="chip">
                      {cap}
                    </span>
                  ))}
                </div>
                <div className={`expertise-metric expertise-metric--${item.accent}`}>
                  {item.metric}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Expertise);
