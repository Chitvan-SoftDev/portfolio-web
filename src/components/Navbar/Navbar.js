import React, { memo, useEffect, useRef, useState } from 'react';
import { HashLink as Link } from 'react-router-hash-link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBars,
  faXmark,
  faMagnifyingGlass,
  faArrowUpRightFromSquare,
  faSun,
  faMoon,
} from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import { useScrollSpy } from '../../hooks/usePortfolioHooks';
import './Navbar.css';

function Navbar({
  profile,
  navItems,
  sectionIds,
  onOpenPalette,
  theme,
  onToggleTheme,
}) {
  const isLight = theme === 'light';
  const nextThemeLabel = isLight ? 'Switch to dark mode' : 'Switch to light mode';
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef(null);
  const { activeId, isScrolled } = useScrollSpy(sectionIds, progressRef);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
        <div
          ref={progressRef}
          className="scroll-progress"
          style={{ transform: 'scaleX(0)' }}
          aria-hidden="true"
        />

        <div className="container nav-inner">
          <Link smooth to="#home" className="nav-brand" onClick={closeMenu} aria-label="Chitvan Singhal Home">
            <span className="nav-brand__badge" aria-hidden="true">{profile.initials}</span>
            <span className="nav-brand__text">
              <span className="nav-brand__name">{profile.brandHandle}</span>
              <span className="nav-brand__sub">ai · full-stack</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  smooth
                  to={`#${item.id}`}
                  className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="nav-link__idx">{item.index}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="cmd-trigger"
              onClick={onOpenPalette}
              aria-label="Open command palette"
            >
              <FontAwesomeIcon icon={faMagnifyingGlass} className="cmd-trigger__icon" />
              <span className="cmd-trigger__label">Search</span>
              <kbd className="cmd-trigger__kbd">⌘K</kbd>
            </button>

            <button
              type="button"
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label={nextThemeLabel}
              aria-pressed={isLight}
              title={nextThemeLabel}
            >
              <FontAwesomeIcon icon={isLight ? faMoon : faSun} />
            </button>

            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-icon-btn"
              aria-label="GitHub profile"
            >
              <FontAwesomeIcon icon={faGithub} />
            </a>

            <Link smooth to="#contact" className="btn btn-primary nav-cta">
              Let&apos;s Talk
            </Link>

            <button
              type="button"
              className="nav-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer-backdrop ${menuOpen ? 'is-open' : ''}`}
        onClick={closeMenu}
        aria-hidden={!menuOpen}
      />

      <aside
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer__head">
          <div className="nav-brand">
            <span className="nav-brand__badge" aria-hidden="true">{profile.initials}</span>
            <span className="nav-brand__name">{profile.name}</span>
          </div>
          <button
            type="button"
            className="nav-menu-btn"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <nav className="mobile-drawer__links">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                smooth
                to={`#${item.id}`}
                onClick={closeMenu}
                className={`mobile-nav-link ${isActive ? 'mobile-nav-link--active' : ''}`}
              >
                <span className="nav-link__idx">{item.index}</span>
                <span className="mobile-nav-link__label">{item.label}</span>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="mobile-nav-link__arrow" />
              </Link>
            );
          })}
        </nav>

        <div className="mobile-drawer__footer">
          <button
            type="button"
            className="btn btn-secondary w-full"
            onClick={onToggleTheme}
            aria-label={nextThemeLabel}
          >
            <FontAwesomeIcon icon={isLight ? faMoon : faSun} />
            {isLight ? 'Dark Mode' : 'Light Mode'}
          </button>

          <button
            type="button"
            className="btn btn-secondary w-full"
            onClick={() => {
              closeMenu();
              onOpenPalette();
            }}
          >
            <FontAwesomeIcon icon={faMagnifyingGlass} />
            Quick Search (⌘K)
          </button>

          <div className="mobile-drawer__socials">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <FontAwesomeIcon icon={faGithub} />
              GitHub
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <FontAwesomeIcon icon={faLinkedinIn} />
              LinkedIn
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}

export default memo(Navbar);
