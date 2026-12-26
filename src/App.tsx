/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { ArchiveDrawer } from './components/ArchiveDrawer';
import { CommandPalette } from './components/CommandPalette';
import { Hero } from './components/Hero';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ShowcaseHub, type ShowcaseTab } from './components/ShowcaseHub';
import { portfolioData, type ProjectItem } from './data/portfolioData';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('projects');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [archiveQuery, setArchiveQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenArchive = (initialQuery = '') => {
    setArchiveQuery(initialQuery);
    setArchiveOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#f4f2ee] text-[#141414] transition-colors duration-200 dark:bg-[#0c0c0d] dark:text-[#f5f4f0]">
      <div
        aria-hidden="true"
        className="surface-grain pointer-events-none fixed inset-0 z-30 opacity-75"
      />
      <ScrollProgressBar />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#d94120] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white dark:focus:bg-[#ff5a36] dark:focus:text-[#0c0c0d]"
      >
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onToggleTheme={handleToggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main id="main-content">
        <Hero
          onViewProjects={() => {
            setActiveTab('projects');
            document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
        <ShowcaseHub
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          onSelectProject={setSelectedProject}
          onOpenArchive={handleOpenArchive}
        />
      </main>

      <footer className="border-t border-[#dfdcd4] py-7 dark:border-[#26262a]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-3 px-5 text-xs text-stone-500 sm:flex-row sm:items-center sm:px-8 dark:text-stone-400">
          <p>
            © {new Date().getFullYear()} {portfolioData.brand} · Press{' '}
            <kbd className="font-mono text-[#141414] dark:text-stone-300">⌘K</kbd>{' '}
            to jump anywhere
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium text-stone-600 transition-colors hover:text-[#d94120] dark:text-stone-400 dark:hover:text-[#ff5a36]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={2} />
          </a>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ArchiveDrawer
        open={archiveOpen}
        initialQuery={archiveQuery}
        onClose={() => setArchiveOpen(false)}
        onSelectProject={setSelectedProject}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onSelectTab={setActiveTab}
        onOpenArchive={handleOpenArchive}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
