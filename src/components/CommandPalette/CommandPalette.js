import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faCopy,
  faMagnifyingGlass,
  faLayerGroup,
  faCompass,
  faXmark,
  faSun,
  faMoon,
} from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import './CommandPalette.css';

export default function CommandPalette({
  isOpen,
  onClose,
  navItems,
  projects,
  profile,
  onSelectProject,
  onCopy,
  theme,
  onToggleTheme,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const navActions = navItems.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Navigate',
      label: `Go to ${item.label}`,
      sub: `#${item.id}`,
      icon: faCompass,
      run: () => {
        const target = document.getElementById(item.id);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const projectActions = projects.map((proj) => ({
      id: `proj-${proj.id}`,
      group: 'Case Studies',
      label: proj.title,
      sub: `${proj.company} · ${proj.category}`,
      keywords: proj.tech.join(' '),
      icon: faLayerGroup,
      run: () => onSelectProject(proj),
    }));

    const contactActions = [
      {
        id: 'toggle-theme',
        group: 'Quick Actions',
        label: theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode',
        sub: `Current theme: ${theme}`,
        keywords: 'theme dark light mode appearance',
        icon: theme === 'light' ? faMoon : faSun,
        run: () => {
          onToggleTheme();
          onCopy(`Switched to ${theme === 'light' ? 'dark' : 'light'} mode`);
        },
      },
      {
        id: 'copy-email',
        group: 'Quick Actions',
        label: 'Copy Email Address',
        sub: profile.email,
        icon: faCopy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            onCopy(`Copied ${profile.email}`);
          } catch {
            onCopy(`Email: ${profile.email}`);
          }
        },
      },
      {
        id: 'copy-phone',
        group: 'Quick Actions',
        label: 'Copy Phone Number',
        sub: profile.phone,
        icon: faCopy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.phone);
            onCopy(`Copied ${profile.phone}`);
          } catch {
            onCopy(`Phone: ${profile.phone}`);
          }
        },
      },
      {
        id: 'open-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile',
        sub: 'github.com/Chitvan-SoftDev',
        icon: faGithub,
        run: () => window.open(profile.socials.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'open-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        sub: 'linkedin.com/in/chitvan-singhal',
        icon: faLinkedinIn,
        run: () => window.open(profile.socials.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...navActions, ...projectActions, ...contactActions];
  }, [navItems, projects, profile, onSelectProject, onCopy, theme, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((action) => {
      const hay = `${action.label} ${action.sub} ${action.group} ${action.keywords || ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => inputRef.current && inputRef.current.focus(), 40);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(timer);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="palette-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div className="palette-panel" onClick={(e) => e.stopPropagation()}>
        <div className="palette-input-row">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="palette-search-icon" />
          <input
            ref={inputRef}
            type="text"
            className="palette-input"
            placeholder="Search sections, AI projects, tech stack, or actions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search commands"
          />
          <button type="button" className="palette-close" onClick={onClose} aria-label="Close palette">
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <div className="palette-results" role="listbox">
          {filtered.length === 0 ? (
            <div className="palette-empty">No commands match &ldquo;{query}&rdquo;</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`palette-item ${idx === activeIndex ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  item.run();
                  onClose();
                }}
              >
                <span className="palette-item__icon" aria-hidden="true">
                  <FontAwesomeIcon icon={item.icon} />
                </span>
                <span className="palette-item__text">
                  <span className="palette-item__label">{item.label}</span>
                  <span className="palette-item__sub">{item.sub}</span>
                </span>
                <span className="palette-item__group">{item.group}</span>
                <FontAwesomeIcon icon={faArrowRight} className="palette-item__arrow" />
              </button>
            ))
          )}
        </div>

        <div className="palette-footer">
          <span><kbd>↑↓</kbd> Navigate</span>
          <span><kbd>↵</kbd> Select</span>
          <span><kbd>ESC</kbd> Close</span>
        </div>
      </div>
    </div>
  );
}
