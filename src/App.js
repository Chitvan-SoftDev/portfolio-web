import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';

import {
  PROFILE,
  EXPERTISE,
  PIPELINE_STAGES,
  PROJECTS,
  EXPERIENCE,
  STACK_GROUPS,
  PROJECT_CATEGORIES,
  NAV_ITEMS,
} from './data/portfolioData';

import {
  useFinePointer,
  useReducedMotion,
  useTheme,
} from './hooks/usePortfolioHooks';

import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Expertise from './components/Expertise/Expertise';
import Architecture from './components/Architecture/Architecture';
import Projects from './components/Projects/Projects';
import ProjectModal from './components/Projects/ProjectModal';
import Experience from './components/Experience/Experience';
import TechStack from './components/TechStack/TechStack';
import CommandPalette from './components/CommandPalette/CommandPalette';
import ContactFooter from './components/ContactFooter/ContactFooter';
import Toast from './components/Toast/Toast';
import CustomCursor from './components/CustomCursor/CustomCursor';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isDesktop, setIsDesktop] = useState(false);
  const toastTimerRef = useRef(null);

  const isFinePointer = useFinePointer();
  const prefersReduced = useReducedMotion();
  const { theme, toggleTheme } = useTheme();

  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);

  useEffect(() => {
    const checkViewport = () => setIsDesktop(window.innerWidth >= 1024);
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSelectedProject(null);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2600);
  }, []);

  const handleOpenPalette = useCallback(() => setPaletteOpen(true), []);
  const handleClosePalette = useCallback(() => setPaletteOpen(false), []);
  const handleSelectProject = useCallback((project) => setSelectedProject(project), []);
  const handleCloseProject = useCallback(() => setSelectedProject(null), []);

  const basename = process.env.PUBLIC_URL || '';

  return (
    <BrowserRouter basename={basename}>
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <div className="ambient-backdrop" aria-hidden="true">
          <div className="ambient-grid" />
          <div className="ambient-orb ambient-orb--cyan" />
          <div className="ambient-orb ambient-orb--indigo" />
          <div className="ambient-orb ambient-orb--bottom" />
        </div>

        <Navbar
          profile={PROFILE}
          navItems={NAV_ITEMS}
          sectionIds={sectionIds}
          onOpenPalette={handleOpenPalette}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content" className="main-content">
          <Hero profile={PROFILE} onCopy={showToast} />
          <div className="section-divider" aria-hidden="true" />
          <Expertise items={EXPERTISE} />
          <div className="section-divider" aria-hidden="true" />
          <Architecture
            stages={PIPELINE_STAGES}
            projects={PROJECTS}
            onSelectProject={handleSelectProject}
          />
          <div className="section-divider" aria-hidden="true" />
          <Projects
            projects={PROJECTS}
            categories={PROJECT_CATEGORIES}
            onSelectProject={handleSelectProject}
          />
          <div className="section-divider" aria-hidden="true" />
          <Experience items={EXPERIENCE} />
          <TechStack
            groups={STACK_GROUPS}
            experience={EXPERIENCE}
            projects={PROJECTS}
          />
          <div className="section-divider" aria-hidden="true" />
          <ContactFooter
            profile={PROFILE}
            navItems={NAV_ITEMS}
            onCopy={showToast}
          />
        </main>

        <ProjectModal project={selectedProject} onClose={handleCloseProject} />

        <CommandPalette
          isOpen={paletteOpen}
          onClose={handleClosePalette}
          navItems={NAV_ITEMS}
          projects={PROJECTS}
          profile={PROFILE}
          onSelectProject={handleSelectProject}
          onCopy={showToast}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <Toast message={toastMessage} />

        {isDesktop && isFinePointer && !prefersReduced && (
          <CustomCursor theme={theme} />
        )}
      </div>
    </BrowserRouter>
  );
}
