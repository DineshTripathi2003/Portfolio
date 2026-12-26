import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolioData';
import type { ShowcaseTab } from './ShowcaseHub';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onSelectTab: (tab: ShowcaseTab) => void;
  onOpenArchive: (initialQuery?: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

interface PaletteItem {
  id: string;
  group: 'Views' | 'Projects (GitHub)' | 'Actions';
  label: string;
  meta: string;
  searchText: string;
  onExecute: () => void;
  icon: 'nav' | 'repo' | 'github' | 'linkedin' | 'download' | 'theme' | 'copy';
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onSelectTab,
  onOpenArchive,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const viewDefs: { id: string; tab: ShowcaseTab; label: string; meta: string }[] = [
      { id: 'tab-projects', tab: 'projects', label: 'Projects', meta: `All ${portfolioData.projects.length} GitHub repos` },
      { id: 'tab-skills', tab: 'skills', label: 'Technical Skills', meta: 'Languages, ML/DL & CS core' },
      { id: 'tab-education', tab: 'education', label: 'Education', meta: 'Degrees & schools' },
      { id: 'tab-contact', tab: 'contact', label: 'Contact', meta: 'Email & social links' },
    ];
    const viewItems: PaletteItem[] = viewDefs.map((v) => ({
      id: v.id,
      group: 'Views',
      label: `Switch to ${v.label}`,
      meta: v.meta,
      searchText: `tab view section switch ${v.label} ${v.meta}`,
      icon: 'nav',
      onExecute: () => {
        onSelectTab(v.tab);
        onClose();
        document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const actionItems: PaletteItem[] = [
      {
        id: 'action-archive',
        group: 'Actions',
        label: `Browse all ${portfolioData.projects.length} GitHub repositories`,
        meta: 'Archive',
        searchText: 'all repos github archive index search browse',
        icon: 'github',
        onExecute: () => {
          onClose();
          onOpenArchive('');
        },
      },
      {
        id: 'action-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
        meta: 'Theme',
        searchText: 'theme dark light mode toggle appearance',
        icon: 'theme',
        onExecute: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: copied ? 'Email copied to clipboard' : 'Copy email address',
        meta: portfolioData.contact.email,
        searchText: `copy email contact ${portfolioData.contact.email}`,
        icon: 'copy',
        onExecute: async () => {
          try {
            await navigator.clipboard.writeText(portfolioData.contact.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
          } catch {
            // Ignore clipboard errors in restricted browsers
          }
        },
      },
      {
        id: 'action-resume',
        group: 'Actions',
        label: 'Download Resume (PDF)',
        meta: 'PDF',
        searchText: 'resume cv download pdf',
        icon: 'download',
        onExecute: () => {
          const anchor = document.createElement('a');
          anchor.href = portfolioData.hero.resumeUrl;
          anchor.download = portfolioData.hero.resumeFileName;
          anchor.click();
          onClose();
        },
      },
      {
        id: 'action-github',
        group: 'Actions',
        label: 'Open GitHub Profile',
        meta: portfolioData.githubUsername,
        searchText: 'github profile repos source code',
        icon: 'github',
        onExecute: () => {
          window.open(portfolioData.contact.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'action-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        meta: 'LinkedIn',
        searchText: 'linkedin profile social network',
        icon: 'linkedin',
        onExecute: () => {
          window.open(portfolioData.contact.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    const projectItems: PaletteItem[] = portfolioData.projects.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Projects (GitHub)',
      label: project.title,
      meta: [project.category, project.language].filter(Boolean).join(' · '),
      searchText: `${project.title} ${project.repoName} ${project.category} ${project.summary} ${project.tags.join(' ')} ${project.language ?? ''}`,
      icon: 'repo',
      onExecute: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    return [...viewItems, ...actionItems, ...projectItems];
  }, [copied, onClose, onOpenArchive, onSelectProject, onSelectTab, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return items;
    return items.filter((item) =>
      `${item.label} ${item.meta} ${item.searchText}`.toLowerCase().includes(trimmed)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIdx(0);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => inputRef.current?.focus(), 10);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIdx((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIdx((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (event.key === 'Enter' && filtered[activeIdx]) {
        event.preventDefault();
        filtered[activeIdx].onExecute();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIdx, filtered, onClose, open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  if (!open) return null;

  const groupedOrder: PaletteItem['group'][] = [
    'Views',
    'Actions',
    'Projects (GitHub)',
  ];

  const renderIcon = (icon: PaletteItem['icon']) => {
    switch (icon) {
      case 'theme':
        return theme === 'dark' ? (
          <Sun className="h-4 w-4" strokeWidth={1.8} />
        ) : (
          <Moon className="h-4 w-4" strokeWidth={1.8} />
        );
      case 'copy':
        return copied ? (
          <Check className="h-4 w-4 text-[#d94120] dark:text-[#ff5a36]" strokeWidth={2} />
        ) : (
          <Copy className="h-4 w-4" strokeWidth={1.8} />
        );
      case 'download':
        return <Download className="h-4 w-4" strokeWidth={1.8} />;
      case 'github':
        return <Github className="h-4 w-4" strokeWidth={1.8} />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4" strokeWidth={1.8} />;
      default:
        return <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />;
    }
  };

  let flatCursor = -1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0c0c0d]/75 px-4 pt-[12vh] sm:px-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-rise w-full max-w-xl overflow-hidden rounded-2xl border border-[#dfdcd4] bg-white shadow-2xl dark:border-[#2a2a2f] dark:bg-[#141416]"
      >
        <div className="flex items-center gap-3 border-b border-[#dfdcd4] px-4 py-3.5 dark:border-[#26262a]">
          <Search
            className="h-4 w-4 shrink-0 text-stone-400 dark:text-stone-500"
            strokeWidth={1.9}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Switch view, search ${portfolioData.projects.length} repos, or run an action...`}
            className="w-full bg-transparent text-sm text-[#141414] placeholder:text-stone-400 focus:outline-none dark:text-[#f5f4f0] dark:placeholder:text-stone-500"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-stone-500 transition-colors hover:bg-stone-100 hover:text-[#141414] dark:text-stone-400 dark:hover:bg-[#1a1a1e] dark:hover:text-[#f5f4f0]"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-stone-500 dark:text-stone-400">
              No matches found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            groupedOrder.map((groupName) => {
              const groupItems = filtered.filter((item) => item.group === groupName);
              if (groupItems.length === 0) return null;

              return (
                <div key={groupName} className="mb-2 last:mb-0">
                  <p className="px-3 pt-2 pb-1 text-[11px] font-semibold tracking-[0.04em] text-stone-400 dark:text-stone-500">
                    {groupName}
                  </p>
                  {groupItems.map((item) => {
                    flatCursor += 1;
                    const idx = flatCursor;
                    const isActive = idx === activeIdx;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIdx(idx)}
                        onClick={item.onExecute}
                        className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                          isActive
                            ? 'bg-[#d94120]/10 text-[#141414] dark:bg-[#ff5a36]/12 dark:text-[#f5f4f0]'
                            : 'text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-[#1a1a1e]'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={`shrink-0 ${
                              isActive
                                ? 'text-[#d94120] dark:text-[#ff5a36]'
                                : 'text-stone-400 dark:text-stone-500'
                            }`}
                          >
                            {renderIcon(item.icon)}
                          </span>
                          <span className="truncate font-medium">{item.label}</span>
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-stone-400 dark:text-stone-500">
                          {item.meta}
                        </span>
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#dfdcd4] px-4 py-2 text-[11px] text-stone-400 dark:border-[#26262a] dark:text-stone-500">
          <span>Use arrow keys to navigate, Enter to select</span>
          <span className="font-mono">Esc</span>
        </div>
      </div>
    </div>
  );
}
