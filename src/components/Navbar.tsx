import { useEffect, useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import type { ShowcaseTab } from './ShowcaseHub';

interface NavbarProps {
  theme: 'light' | 'dark';
  activeTab: ShowcaseTab;
  onSelectTab: (tab: ShowcaseTab) => void;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
}

const navTabs: { id: ShowcaseTab; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Technical Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  theme,
  activeTab,
  onSelectTab,
  onToggleTheme,
  onOpenPalette,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (tab: ShowcaseTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
    document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#dfdcd4] bg-[#f4f2ee]/95 backdrop-blur-sm transition-colors duration-200 dark:border-[#26262a] dark:bg-[#0c0c0d]/95">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="font-display whitespace-nowrap shrink-0 text-[1.08rem] font-semibold tracking-tight text-[#141414] transition-colors hover:text-[#d94120] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d94120] dark:text-[#f5f4f0] dark:hover:text-[#ff5a36] dark:focus-visible:outline-[#ff5a36]"
        >
          {portfolioData.brand}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navTabs.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`whitespace-nowrap shrink-0 text-sm font-medium underline-offset-8 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d94120] dark:focus-visible:outline-[#ff5a36] ${
                  isActive
                    ? 'text-[#d94120] underline dark:text-[#ff5a36]'
                    : 'text-stone-600 hover:text-[#141414] hover:underline dark:text-stone-400 dark:hover:text-[#f5f4f0]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Command Palette + Theme toggle + mobile menu */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#dfdcd4] bg-white px-3 text-xs font-medium whitespace-nowrap shrink-0 text-stone-600 transition-colors duration-150 hover:border-stone-400 hover:text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d94120] dark:border-[#2a2a2f] dark:bg-[#141416] dark:text-stone-400 dark:hover:border-stone-600 dark:hover:text-[#f5f4f0] dark:focus-visible:outline-[#ff5a36]"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden font-mono text-[10px] text-stone-400 sm:inline dark:text-stone-500">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#dfdcd4] bg-white text-stone-700 transition-colors duration-150 hover:border-stone-400 hover:text-[#d94120] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d94120] dark:border-[#2a2a2f] dark:bg-[#141416] dark:text-stone-300 dark:hover:border-stone-600 dark:hover:text-[#ff5a36] dark:focus-visible:outline-[#ff5a36]"
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#dfdcd4] bg-white text-stone-700 transition-colors duration-150 hover:border-stone-400 hover:text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d94120] md:hidden dark:border-[#2a2a2f] dark:bg-[#141416] dark:text-stone-300 dark:hover:border-stone-600 dark:hover:text-[#f5f4f0] dark:focus-visible:outline-[#ff5a36]"
          >
            {mobileMenuOpen ? (
              <X className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-[#dfdcd4] bg-[#f4f2ee] px-5 py-4 md:hidden dark:border-[#26262a] dark:bg-[#0c0c0d]"
        >
          <ul className="flex flex-col gap-1">
            {navTabs.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="flex min-h-11 w-full items-center rounded-lg px-2 text-left text-sm font-medium text-stone-700 transition-colors hover:bg-stone-200/70 hover:text-[#141414] dark:text-stone-300 dark:hover:bg-[#1a1a1e] dark:hover:text-[#f5f4f0]"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
