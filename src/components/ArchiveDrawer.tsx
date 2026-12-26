import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Search, X } from 'lucide-react';
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

type FilterOption = 'All' | ProjectCategory;

const filterOptions: FilterOption[] = [
  'All',
  'AI/ML',
  'Full-Stack',
  'Systems & Tools',
];

interface ArchiveDrawerProps {
  open: boolean;
  initialQuery?: string;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ArchiveDrawer({
  open,
  initialQuery = '',
  onClose,
  onSelectProject,
}: ArchiveDrawerProps) {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery(initialQuery);
      setFilter('All');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [initialQuery, open]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return portfolioData.projects.filter((repo) => {
      const catMatch = filter === 'All' || repo.category === filter;
      if (!catMatch) return false;
      if (!q) return true;
      if (q.length === 1) {
        return (
          repo.language?.toLowerCase() === q ||
          repo.tags.some((t) => t.toLowerCase() === q)
        );
      }
      const text = `${repo.title} ${repo.repoName} ${repo.category} ${repo.summary} ${repo.tags.join(' ')} ${repo.language ?? ''}`.toLowerCase();
      return text.includes(q);
    });
  }, [filter, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c0c0d]/80 p-3 sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="All GitHub repositories"
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-rise flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#dfdcd4] bg-white shadow-2xl dark:border-[#2a2a2f] dark:bg-[#141416]"
      >
        {/* Drawer header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#dfdcd4] px-5 py-4 sm:px-7 dark:border-[#26262a]">
          <div>
            <h2 className="font-display text-xl font-semibold tracking-tight text-[#141414] dark:text-[#f5f4f0]">
              GitHub Repository Index
            </h2>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
              {filtered.length} of {portfolioData.projects.length} public repositories from github.com/{portfolioData.githubUsername}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close repository index"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfdcd4] text-stone-600 transition-colors hover:border-stone-400 hover:text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d94120] dark:border-[#2a2a2f] dark:text-stone-400 dark:hover:border-[#ff5a36]/60 dark:hover:text-[#f5f4f0] dark:focus-visible:outline-[#ff5a36]"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        {/* Search & filter controls */}
        <div className="flex flex-col gap-3 border-b border-[#dfdcd4] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-7 dark:border-[#26262a]">
          <div className="relative w-full sm:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-stone-500"
              strokeWidth={1.85}
            />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search repositories or skills..."
              aria-label="Search GitHub repositories"
              className="min-h-9 w-full rounded-lg border border-[#dfdcd4] bg-[#f4f2ee] py-1.5 pr-8 pl-9 text-sm text-[#141414] placeholder:text-stone-400 focus:border-[#d94120] focus:outline-none dark:border-[#26262a] dark:bg-[#0c0c0d] dark:text-[#f5f4f0] dark:placeholder:text-stone-500 dark:focus:border-[#ff5a36]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 -translate-y-1/2 text-stone-400 hover:text-[#141414] dark:text-stone-500 dark:hover:text-[#f5f4f0]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter repositories by category"
            className="flex flex-wrap items-center gap-1"
          >
            {filterOptions.map((opt) => {
              const active = filter === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFilter(opt)}
                  aria-pressed={active}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#d94120] text-white dark:bg-[#ff5a36] dark:text-[#0c0c0d]'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-[#141414] dark:text-stone-400 dark:hover:bg-[#1a1a1e] dark:hover:text-[#f5f4f0]'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable compact repository list */}
        <div className="flex-1 overflow-y-auto px-5 py-2 sm:px-7">
          {filtered.length === 0 ? (
            <p className="py-12 text-center text-sm text-stone-500 dark:text-stone-400">
              No repositories match &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="divide-y divide-[#ebe8e0] dark:divide-[#202024]">
              {filtered.map((repo) => (
                <li
                  key={repo.id}
                  className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProject(repo);
                        }}
                        className="truncate text-left font-display text-[0.98rem] font-semibold text-[#141414] transition-colors hover:text-[#d94120] dark:text-[#f5f4f0] dark:hover:text-[#ff5a36]"
                      >
                        {repo.title}
                      </button>
                      <span className="text-xs text-stone-400 dark:text-stone-500">
                        {[repo.category, repo.language, repo.updated]
                          .filter(Boolean)
                          .join(' · ')}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-stone-600 dark:text-stone-400">
                      {repo.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 text-xs">
                    {repo.liveUrl && (
                      <a
                        href={repo.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#d94120] transition-colors hover:text-[#b73317] dark:text-[#ff5a36] dark:hover:text-[#ff8368]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live</span>
                      </a>
                    )}
                    <a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-stone-600 transition-colors hover:text-[#141414] dark:text-stone-400 dark:hover:text-[#f5f4f0]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Repo</span>
                      <ArrowUpRight className="h-3 w-3 opacity-70" />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
