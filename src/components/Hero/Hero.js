import React, { memo, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { HashLink as Link } from 'react-router-hash-link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faCopy,
  faEnvelope,
  faLocationDot,
} from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import PipelineVisualizer from './PipelineVisualizer';
import { useReducedMotion } from '../../hooks/usePortfolioHooks';
import './Hero.css';

const RoleCycler = memo(function RoleCycler({ roles, prefersReduced }) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [prefersReduced, roles.length]);

  return (
    <span key={roleIndex} className="hero-role-text">
      {roles[roleIndex]}
    </span>
  );
});

function Hero({ profile, onCopy }) {
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 20,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      onCopy(`Copied ${profile.email}`);
    } catch {
      onCopy(`Email: ${profile.email}`);
    }
  };

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-status-row hero-anim">
              <span className="hero-status-pill">
                <span className="pulse-dot" aria-hidden="true" />
                <span>{profile.statusText}</span>
              </span>
              <span className="hero-location">
                <FontAwesomeIcon icon={faLocationDot} />
                {profile.location}
              </span>
            </div>

            <h1 className="hero-name hero-anim">
              Chitvan <span className="gradient-text">Singhal</span>
            </h1>

            <div className="hero-role-row hero-anim" aria-live="polite">
              <span className="hero-role-prefix">&gt;_</span>
              <RoleCycler roles={profile.roles} prefersReduced={prefersReduced} />
            </div>

            <p className="hero-summary hero-anim">{profile.summary}</p>

            <div className="hero-cta-row hero-anim">
              <Link smooth to="#projects" className="btn btn-primary">
                Explore Selected Work
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
              <Link smooth to="#contact" className="btn btn-secondary">
                Get in Touch
              </Link>
            </div>

            <div className="hero-socials hero-anim">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <FontAwesomeIcon icon={faGithub} />
                <span>GitHub</span>
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <FontAwesomeIcon icon={faLinkedinIn} />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                className="social-pill"
                onClick={handleCopyEmail}
              >
                <FontAwesomeIcon icon={faEnvelope} />
                <span>{profile.email}</span>
                <FontAwesomeIcon icon={faCopy} className="social-pill__copy" />
              </button>
            </div>
          </div>

          <div className="hero-visual hero-anim">
            <PipelineVisualizer profile={profile} onCopy={onCopy} />
          </div>
        </div>

        <div className="hero-stats hero-anim" aria-label="Career highlights">
          {profile.highlights.map((stat) => (
            <div key={stat.label} className="hero-stat">
              <div className="hero-stat__value">
                <span>{stat.value}</span>
                {stat.unit && <span className="hero-stat__unit">{stat.unit}</span>}
              </div>
              <div className="hero-stat__label">{stat.label}</div>
              <div className="hero-stat__detail">{stat.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Hero);
