import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Github,
  Layers,
  LayoutGrid,
  Linkedin,
  List,
  Mail,
  MapPin,
  Search,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { SpotlightCard, TiltCard } from './MotionPrimitives';
import { ProjectVisual } from './ProjectVisual';

export type ShowcaseTab = 'projects' | 'skills' | 'education' | 'contact';
type CategoryFilter = 'All' | ProjectCategory;
type ViewMode = 'bento' | 'index' | 'deck';

interface ShowcaseHubProps {
  activeTab: ShowcaseTab;
  onChangeTab: (tab: ShowcaseTab) => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenArchive: (initialQuery?: string) => void;
}

const tabs: { id: ShowcaseTab; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Technical Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const languageColors: Record<string, string> = {
  'Jupyter Notebook': '#ff5a36',
  Python: '#3b82f6',
  JavaScript: '#eab308',
  TypeScript: '#0ea5e9',
  C: '#94a3b8',
  Other: '#78716c',
};

const skillIcons = [Code2, Sparkles, Database, Cpu, Wrench];

const categoryFilters: CategoryFilter[] = [
  'All',
  'AI/ML',
  'Full-Stack',
  'Systems & Tools',
];

function getBentoSpan(index: number, total: number, isUnfilteredAll: boolean): string {
  if (isUnfilteredAll && total === 17) {
    // Curated asymmetric rhythm for all 17 projects:
    // Row 1: 2 flagship photo cards (6 + 6 = 12)
    if (index < 2) return 'md:col-span-6 lg:col-span-6';
    // Row 2: 3 flagship photo cards (4 + 4 + 4 = 12)
    if (index < 5) return 'md:col-span-6 lg:col-span-4';
    // Row 3: 2 standout 2026 systems/AI cards (6 + 6 = 12)
    if (index < 7) return 'md:col-span-6 lg:col-span-6';
    // Row 4: 2 standout 2026 research cards (6 + 6 = 12)
    if (index < 9) return 'md:col-span-6 lg:col-span-6';
    // Rows 5-6: 8 GitHub repos in crisp 4-up poster tiles (3 x 4 = 12 each row)
    return 'md:col-span-6 lg:col-span-3';
  }

  // Dynamic gap-free bento spans when filtered or searched
  if (total === 1) return 'md:col-span-12';
  if (total === 2) return 'md:col-span-6';
  if (total === 3) return 'md:col-span-4';
  if (total === 4) return 'md:col-span-6';
  if (total === 5) return index < 2 ? 'md:col-span-6' : 'md:col-span-4';
  if (total === 8) return index < 2 ? 'md:col-span-6' : 'md:col-span-4';
  return 'md:col-span-6 lg:col-span-4';
}

export function ShowcaseHub({
  activeTab,
  onChangeTab,
  onSelectProject,
  onOpenArchive,
}: ShowcaseHubProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const [languageFilter, setLanguageFilter] = useState<string | null>(null);
  const [projectQuery, setProjectQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('bento');
  const [deckProjectId, setDeckProjectId] = useState<string>(
    portfolioData.projects[0].id
  );
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const previewCardRef = useRef<HTMLDivElement | null>(null);
  const [copied, setCopied] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      All: portfolioData.projects.length,
      'AI/ML': 0,
      'Full-Stack': 0,
      'Systems & Tools': 0,
    };
    for (const p of portfolioData.projects) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  // Computed live from the real 17 GitHub repositories
  const languageStats = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of portfolioData.projects) {
      const key = p.language ?? 'Other';
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({
        name,
        count,
        color: languageColors[name] ?? languageColors.Other,
      }))
      .sort((a, b) => b.count - a.count);
  }, []);

  const visibleProjects = useMemo(() => {
    const q = projectQuery.trim().toLowerCase();
    return portfolioData.projects.filter((p) => {
      const catMatch = categoryFilter === 'All' || p.category === categoryFilter;
      if (!catMatch) return false;
      const langKey = p.language ?? 'Other';
      if (languageFilter && langKey !== languageFilter) return false;
      if (!q) return true;
      const haystack = `${p.title} ${p.repoName} ${p.category} ${p.summary} ${p.tags.join(' ')} ${p.language ?? ''} ${p.updated ?? ''}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [categoryFilter, languageFilter, projectQuery]);

  const isUnfilteredAll =
    categoryFilter === 'All' && !languageFilter && projectQuery.trim() === '';

  useEffect(() => {
    if (!visibleProjects.some((p) => p.id === deckProjectId)) {
      if (visibleProjects[0]) {
        setDeckProjectId(visibleProjects[0].id);
      }
    }
  }, [deckProjectId, visibleProjects]);

  const deckIndex = Math.max(
    0,
    visibleProjects.findIndex((p) => p.id === deckProjectId)
  );
  const deckProject = visibleProjects[deckIndex] ?? visibleProjects[0];

  const handlePrevDeck = () => {
    if (visibleProjects.length <= 1) return;
    const prevIdx = (deckIndex - 1 + visibleProjects.length) % visibleProjects.length;
    setDeckProjectId(visibleProjects[prevIdx].id);
  };

  const handleNextDeck = () => {
    if (visibleProjects.length <= 1) return;
    const nextIdx = (deckIndex + 1) % visibleProjects.length;
    setDeckProjectId(visibleProjects[nextIdx].id);
  };

  const handleIndexMouseMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    const card = previewCardRef.current;
    if (!card) return;
    const cardW = 340;
    const offsetX = event.clientX + 26 + cardW > window.innerWidth ? -cardW - 24 : 26;
    const offsetY = Math.max(16, Math.min(window.innerHeight - 280, event.clientY - 120));
    card.style.transform = `translate3d(${event.clientX + offsetX}px, ${offsetY}px, 0)`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="showcase" className="scroll-mt-16 py-12 sm:py-16">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Clean Tab Bar */}
        <div className="flex flex-col gap-4 border-b border-[#dfdcd4] pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-[#26262a]">
          <div
            role="tablist"
            aria-label="Portfolio sections"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-[#dfdcd4] bg-white p-1 dark:border-[#26262a] dark:bg-[#141416]"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onChangeTab(tab.id)}
                  className={`min-h-9 rounded-lg px-4 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d94120] dark:focus-visible:outline-[#ff5a36] ${
                    isActive
                      ? 'bg-[#141414] text-white dark:bg-[#f5f4f0] dark:text-[#0c0c0d]'
                      : 'text-stone-600 hover:text-[#141414] dark:text-stone-400 dark:hover:text-[#f5f4f0]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onOpenArchive('')}
            className="inline-flex min-h-9 w-fit items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 text-stone-700 transition-colors hover:text-[#d94120] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d94120] dark:text-stone-300 dark:hover:text-[#ff5a36] dark:focus-visible:outline-[#ff5a36]"
          >
            <Github className="h-3.5 w-3.5" strokeWidth={1.9} />
            <span>Quick search all {portfolioData.projects.length} repos</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" strokeWidth={2} />
          </button>
        </div>

        {/* Active Panel */}
        <div className="mt-8">
          {/* PROJECTS TAB — Creative 3-Mode Exhibition of ALL 17 GitHub Repositories */}
          {activeTab === 'projects' && (
            <div role="tabpanel" aria-label="Projects" className="animate-stage-fade">
              {/* Heading + Mode Switcher + Search + Category Filter */}
              <div className="mb-7 flex flex-col gap-5">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-[#141414] sm:text-3xl dark:text-[#f5f4f0]">
                      All {portfolioData.projects.length} GitHub Projects
                    </h2>
                    <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                      Every public repository from{' '}
                      <a
                        href={portfolioData.contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#d94120] underline decoration-[#d94120]/40 underline-offset-4 hover:decoration-[#d94120] dark:text-[#ff5a36] dark:decoration-[#ff5a36]/40 dark:hover:decoration-[#ff5a36]"
                      >
                        github.com/{portfolioData.githubUsername}
                      </a>
                      . Switch between Bento gallery, hover-preview Index, and Spotlight deck.
                    </p>
                  </div>

                  {/* Creative View Switcher */}
                  <div
                    role="group"
                    aria-label="Project layout view"
                    className="inline-flex w-fit items-center gap-1 rounded-lg border border-[#dfdcd4] bg-white p-1 dark:border-[#26262a] dark:bg-[#141416]"
                  >
                    {[
                      { id: 'bento' as ViewMode, label: 'Bento', Icon: LayoutGrid },
                      { id: 'index' as ViewMode, label: 'Index', Icon: List },
                      { id: 'deck' as ViewMode, label: 'Deck', Icon: Layers },
                    ].map(({ id, label, Icon }) => {
                      const active = viewMode === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            setHoveredProject(null);
                            setViewMode(id);
                          }}
                          aria-pressed={active}
                          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                            active
                              ? 'bg-[#141414] text-white dark:bg-[#f5f4f0] dark:text-[#0c0c0d]'
                              : 'text-stone-600 hover:text-[#141414] dark:text-stone-400 dark:hover:text-[#f5f4f0]'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" strokeWidth={1.9} />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Category filters + inline live search */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div
                    role="group"
                    aria-label="Filter projects by category"
                    className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-[#dfdcd4] bg-white p-1 dark:border-[#26262a] dark:bg-[#141416]"
                  >
                    {categoryFilters.map((opt) => {
                      const active = categoryFilter === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setCategoryFilter(opt)}
                          aria-pressed={active}
                          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                            active
                              ? 'bg-[#d94120] text-white dark:bg-[#ff5a36] dark:text-[#0c0c0d]'
                              : 'text-stone-600 hover:text-[#141414] dark:text-stone-400 dark:hover:text-[#f5f4f0]'
                          }`}
                        >
                          <span>{opt}</span>
                          <span
                            className={`font-mono text-[10px] tabular-nums ${
                              active
                                ? 'text-white/80 dark:text-[#0c0c0d]/70'
                                : 'text-stone-400 dark:text-stone-500'
                            }`}
                          >
                            {categoryCounts[opt]}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative w-full sm:max-w-xs">
                    <Search
                      className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-stone-500"
                      strokeWidth={1.85}
                    />
                    <input
                      type="text"
                      value={projectQuery}
                      onChange={(e) => setProjectQuery(e.target.value)}
                      placeholder="Filter by name, language, or topic..."
                      aria-label="Filter projects"
                      className="min-h-10 w-full rounded-lg border border-[#dfdcd4] bg-white py-1.5 pr-8 pl-9 text-sm text-[#141414] placeholder:text-stone-400 focus:border-[#d94120] focus:outline-none dark:border-[#26262a] dark:bg-[#141416] dark:text-[#f5f4f0] dark:placeholder:text-stone-500 dark:focus:border-[#ff5a36]"
                    />
                    {projectQuery && (
                      <button
                        type="button"
                        onClick={() => setProjectQuery('')}
                        aria-label="Clear filter"
                        className="absolute top-1/2 right-2.5 -translate-y-1/2 text-stone-400 hover:text-[#141414] dark:text-stone-500 dark:hover:text-[#f5f4f0]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Live GitHub Language Distribution Filter Bar (real repo counts) */}
                <div className="rounded-xl border border-[#dfdcd4] bg-white px-4 py-3 dark:border-[#26262a] dark:bg-[#141416]">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-500 dark:text-stone-400">
                    <span className="font-medium text-[#141414] dark:text-[#f5f4f0]">
                      Repository languages
                    </span>
                    {languageFilter ? (
                      <button
                        type="button"
                        onClick={() => setLanguageFilter(null)}
                        className="font-medium text-[#d94120] hover:underline dark:text-[#ff5a36]"
                      >
                        Showing {languageFilter} · Clear
                      </button>
                    ) : (
                      <span>Click a language to filter</span>
                    )}
                  </div>

                  <div className="mt-2.5 flex h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-[#232328]">
                    {languageStats.map((stat) => {
                      const pct = (stat.count / portfolioData.projects.length) * 100;
                      const isDimmed = languageFilter !== null && languageFilter !== stat.name;
                      return (
                        <button
                          key={stat.name}
                          type="button"
                          title={`${stat.name}: ${stat.count} repos`}
                          aria-label={`Filter by ${stat.name} (${stat.count} repositories)`}
                          onClick={() =>
                            setLanguageFilter((prev) => (prev === stat.name ? null : stat.name))
                          }
                          className={`h-full transition-opacity duration-150 ${
                            isDimmed ? 'opacity-25 hover:opacity-60' : 'opacity-100'
                          }`}
                          style={{ width: `${pct}%`, backgroundColor: stat.color }}
                        />
                      );
                    })}
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px]">
                    {languageStats.map((stat) => {
                      const active = languageFilter === stat.name;
                      return (
                        <button
                          key={stat.name}
                          type="button"
                          onClick={() =>
                            setLanguageFilter((prev) => (prev === stat.name ? null : stat.name))
                          }
                          className={`inline-flex items-center gap-1.5 transition-colors ${
                            active
                              ? 'font-semibold text-[#141414] underline decoration-[#d94120] underline-offset-4 dark:text-[#f5f4f0] dark:decoration-[#ff5a36]'
                              : 'text-stone-600 hover:text-[#141414] dark:text-stone-400 dark:hover:text-[#f5f4f0]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: stat.color }}
                          />
                          <span>{stat.name}</span>
                          <span className="font-mono tabular-nums text-stone-400 dark:text-stone-500">
                            {stat.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Empty state */}
              {visibleProjects.length === 0 ? (
                <div className="rounded-2xl border border-[#dfdcd4] bg-white px-6 py-16 text-center dark:border-[#26262a] dark:bg-[#141416]">
                  <p className="text-sm text-stone-600 dark:text-stone-400">
                    No projects match the current filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setProjectQuery('');
                      setCategoryFilter('All');
                      setLanguageFilter(null);
                    }}
                    className="mt-4 inline-flex min-h-9 items-center rounded-lg bg-[#d94120] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#b73317] dark:bg-[#ff5a36] dark:text-[#0c0c0d]"
                  >
                    Reset filters
                  </button>
                </div>
              ) : viewMode === 'bento' ? (
                /* MODE 1: Asymmetric Creative Bento Gallery displaying ALL 17 repositories */
                <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
                  {visibleProjects.map((project, idx) => {
                    const spanClass = getBentoSpan(
                      idx,
                      visibleProjects.length,
                      isUnfilteredAll
                    );
                    const isCompactPoster =
                      isUnfilteredAll && visibleProjects.length === 17 && idx >= 9;
                    const isHeroPoster =
                      project.featured && idx < 2 && isUnfilteredAll;

                    if (isHeroPoster) {
                      return (
                        <TiltCard
                          key={project.id}
                          className={`${spanClass} group rounded-2xl border border-[#dfdcd4] bg-[#111113] dark:border-[#26262a]`}
                        >
                          <article className="relative flex aspect-[16/10] w-full flex-col justify-end overflow-hidden text-left">
                            <div className="pointer-events-none absolute inset-0">
                              <ProjectVisual
                                project={project}
                                loading="eager"
                                className="h-full w-full"
                                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                              />
                            </div>
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0c0d]/94 via-[#0c0c0d]/46 to-transparent"
                            />
                            <button
                              type="button"
                              onClick={() => onSelectProject(project)}
                              aria-label={`Inspect ${project.title}`}
                              className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#ff5a36]"
                            />
                            <div className="pointer-events-none relative z-20 flex flex-col gap-2 p-6 sm:p-7">
                              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tabular-nums text-stone-300">
                                <span className="text-[#ff5a36]">{project.index}</span>
                                <span aria-hidden="true">·</span>
                                <span>{project.category}</span>
                                {project.language && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span>{project.language}</span>
                                  </>
                                )}
                                {project.updated && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span>{project.updated}</span>
                                  </>
                                )}
                              </div>
                              <h3 className="font-display text-2xl leading-tight font-bold tracking-tight text-[#f5f4f0] sm:text-[1.75rem]">
                                {project.title}
                              </h3>
                              <p className="line-clamp-2 max-w-xl text-sm leading-relaxed text-stone-300">
                                {project.summary}
                              </p>
                              <div className="pointer-events-auto mt-2 flex items-center gap-4 text-xs font-medium text-[#f5f4f0]">
                                <button
                                  type="button"
                                  onClick={() => onSelectProject(project)}
                                  className="inline-flex items-center gap-1 underline decoration-[#ff5a36] underline-offset-4 transition-colors hover:text-[#ff5a36]"
                                >
                                  <span>Explore highlights</span>
                                  <ArrowUpRight className="h-3.5 w-3.5 text-[#ff5a36]" />
                                </button>
                                <a
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-stone-300 transition-colors hover:text-[#ff5a36]"
                                >
                                  <Github className="h-3.5 w-3.5" />
                                  <span>GitHub</span>
                                </a>
                              </div>
                            </div>
                          </article>
                        </TiltCard>
                      );
                    }

                    return (
                      <TiltCard
                        key={project.id}
                        className={`${spanClass} group flex flex-col rounded-2xl border border-[#dfdcd4] bg-white dark:border-[#26262a] dark:bg-[#141416]`}
                      >
                        <div className="flex h-full flex-col">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            aria-label={`Inspect ${project.title}`}
                            className="block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#d94120] dark:focus-visible:outline-[#ff5a36]"
                          >
                            <ProjectVisual
                              project={project}
                              className={
                                isCompactPoster
                                  ? 'aspect-[16/10] w-full'
                                  : 'aspect-[16/9] w-full'
                              }
                              imgClassName="group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                            />
                          </button>

                          <div
                            className={`flex flex-1 flex-col justify-between ${
                              isCompactPoster ? 'p-4' : 'p-5 sm:p-6'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
                                <span className="truncate">
                                  <span className="text-[#d94120] dark:text-[#ff5a36]">
                                    {project.index}
                                  </span>{' '}
                                  · {project.category}
                                  {project.language && !isCompactPoster
                                    ? ` · ${project.language}`
                                    : ''}
                                </span>
                                {project.updated && (
                                  <span className="shrink-0">{project.updated}</span>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() => onSelectProject(project)}
                                className="mt-2 block text-left"
                              >
                                <h3
                                  className={`font-display font-semibold tracking-tight text-[#141414] transition-colors group-hover:text-[#d94120] dark:text-[#f5f4f0] dark:group-hover:text-[#ff5a36] ${
                                    isCompactPoster
                                      ? 'text-[0.98rem] leading-snug'
                                      : 'text-lg leading-snug sm:text-[1.18rem]'
                                  }`}
                                >
                                  {project.title}
                                </h3>
                              </button>

                              <p
                                className={`mt-1.5 text-stone-600 dark:text-stone-400 ${
                                  isCompactPoster
                                    ? 'line-clamp-2 text-xs leading-relaxed'
                                    : 'line-clamp-2 text-[0.88rem] leading-relaxed'
                                }`}
                              >
                                {project.summary}
                              </p>
                            </div>

                            <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#ebe8e0] pt-3.5 text-xs dark:border-[#242428]">
                              <div className="flex items-center gap-3">
                                <a
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-medium text-stone-700 transition-colors hover:text-[#d94120] dark:text-stone-300 dark:hover:text-[#ff5a36]"
                                >
                                  <Github className="h-3.5 w-3.5" strokeWidth={1.85} />
                                  <span>Code</span>
                                </a>
                                {project.liveUrl && (
                                  <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 font-medium text-[#d94120] transition-colors hover:underline dark:text-[#ff5a36]"
                                  >
                                    <ExternalLink className="h-3.5 w-3.5" />
                                    <span>Live</span>
                                  </a>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() => onSelectProject(project)}
                                className="inline-flex items-center gap-0.5 font-medium text-stone-500 transition-colors hover:text-[#141414] dark:text-stone-400 dark:hover:text-[#f5f4f0]"
                              >
                                <span>Details</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </TiltCard>
                    );
                  })}
                </div>
              ) : viewMode === 'index' ? (
                /* MODE 2: Editorial Studio Index with Cursor-Following Visual Preview Card */
                <div
                  className="relative overflow-hidden rounded-2xl border border-[#dfdcd4] bg-white dark:border-[#26262a] dark:bg-[#141416]"
                  onMouseMove={handleIndexMouseMove}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  <div className="hidden grid-cols-12 gap-4 border-b border-[#dfdcd4] px-6 py-3 font-mono text-[11px] text-stone-500 sm:grid dark:border-[#26262a] dark:text-stone-400">
                    <span className="col-span-6">Project</span>
                    <span className="col-span-2">Category</span>
                    <span className="col-span-2">Language</span>
                    <span className="col-span-2 text-right">Year / Link</span>
                  </div>

                  <ul className="divide-y divide-[#ebe8e0] dark:divide-[#202024]">
                    {visibleProjects.map((project) => (
                      <li
                        key={project.id}
                        onMouseEnter={() => setHoveredProject(project)}
                        className="group transition-colors hover:bg-[#f4f2ee] dark:hover:bg-[#1b1b1f]"
                      >
                        <div className="grid grid-cols-1 items-center gap-2 px-5 py-4 sm:grid-cols-12 sm:gap-4 sm:px-6">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="flex min-w-0 items-baseline gap-3 text-left sm:col-span-6"
                          >
                            <span className="shrink-0 font-mono text-xs tabular-nums text-[#d94120] dark:text-[#ff5a36]">
                              {project.index}
                            </span>
                            <span className="min-w-0">
                              <span className="block truncate font-display text-base font-semibold tracking-tight text-[#141414] transition-colors group-hover:text-[#d94120] dark:text-[#f5f4f0] dark:group-hover:text-[#ff5a36]">
                                {project.title}
                              </span>
                              <span className="block truncate text-xs text-stone-500 sm:hidden dark:text-stone-400">
                                {[project.category, project.language, project.updated]
                                  .filter(Boolean)
                                  .join(' · ')}
                              </span>
                            </span>
                          </button>

                          <span className="hidden text-xs text-stone-600 sm:col-span-2 sm:block dark:text-stone-400">
                            {project.category}
                          </span>

                          <span className="hidden truncate text-xs text-stone-600 sm:col-span-2 sm:block dark:text-stone-400">
                            {project.language ?? project.tags[0] ?? '—'}
                          </span>

                          <div className="flex items-center justify-start gap-3 text-xs sm:col-span-2 sm:justify-end">
                            {project.updated && (
                              <span className="hidden font-mono tabular-nums text-stone-400 md:inline dark:text-stone-500">
                                {project.updated}
                              </span>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-medium text-[#d94120] hover:underline dark:text-[#ff5a36]"
                              >
                                <span>Live</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-stone-700 transition-colors hover:text-[#d94120] dark:text-stone-300 dark:hover:text-[#ff5a36]"
                            >
                              <Github className="h-3.5 w-3.5" />
                              <span>Repo</span>
                              <ArrowUpRight className="h-3 w-3 opacity-70" />
                            </a>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Floating desktop preview card following mouse */}
                  <div
                    ref={previewCardRef}
                    aria-hidden="true"
                    className={`pointer-events-none fixed top-0 left-0 z-40 hidden w-[340px] overflow-hidden rounded-xl border border-[#2a2a2f] bg-[#141416] shadow-2xl transition-opacity duration-150 lg:block ${
                      hoveredProject ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {hoveredProject && (
                      <>
                        <ProjectVisual
                          project={hoveredProject}
                          className="aspect-[16/9] w-full"
                        />
                        <div className="p-4">
                          <p className="font-mono text-[10px] tabular-nums text-[#ff5a36]">
                            {hoveredProject.index} · {hoveredProject.category}
                            {hoveredProject.language ? ` · ${hoveredProject.language}` : ''}
                          </p>
                          <p className="mt-1 font-display text-sm font-semibold text-[#f5f4f0]">
                            {hoveredProject.title}
                          </p>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-400">
                            {hoveredProject.summary}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                /* MODE 3: Interactive Spotlight Deck Carousel covering ALL 17 projects */
                deckProject && (
                  <div
                    className="space-y-4"
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight') {
                        e.preventDefault();
                        handleNextDeck();
                      } else if (e.key === 'ArrowLeft') {
                        e.preventDefault();
                        handlePrevDeck();
                      }
                    }}
                  >
                    <SpotlightCard className="rounded-2xl border border-[#dfdcd4] bg-white dark:border-[#26262a] dark:bg-[#141416]">
                      <div
                        key={deckProject.id}
                        className="animate-stage-fade grid grid-cols-1 lg:grid-cols-12"
                      >
                        <div className="lg:col-span-7">
                          <ProjectVisual
                            project={deckProject}
                            loading="eager"
                            className="aspect-[16/10] h-full w-full lg:aspect-auto lg:min-h-[380px]"
                          />
                        </div>

                        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                          <div>
                            <div className="flex items-center justify-between gap-3 font-mono text-xs tabular-nums text-stone-500 dark:text-stone-400">
                              <span>
                                <span className="text-[#d94120] dark:text-[#ff5a36]">
                                  {deckProject.index}
                                </span>{' '}
                                / {String(visibleProjects.length).padStart(2, '0')} ·{' '}
                                {deckProject.category}
                              </span>
                              {deckProject.updated && <span>{deckProject.updated}</span>}
                            </div>

                            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#141414] sm:text-[1.8rem] dark:text-[#f5f4f0]">
                              {deckProject.title}
                            </h3>

                            <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                              {deckProject.summary}
                            </p>

                            <ul className="mt-5 space-y-2 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                              {deckProject.highlights.slice(0, 3).map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d94120] dark:bg-[#ff5a36]"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>

                            <p className="mt-5 text-xs font-medium text-stone-500 dark:text-stone-400">
                              {deckProject.tags.join(' · ')}
                            </p>
                          </div>

                          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#ebe8e0] pt-5 dark:border-[#26262a]">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <a
                                href={deckProject.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#d94120] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#b73317] dark:bg-[#ff5a36] dark:text-[#0c0c0d] dark:hover:bg-[#ff7354]"
                              >
                                <Github className="h-4 w-4" />
                                <span>GitHub</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                              {deckProject.liveUrl && (
                                <a
                                  href={deckProject.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#dfdcd4] px-3.5 py-2 text-xs font-medium text-[#141414] hover:border-[#d94120] dark:border-[#34343a] dark:text-[#f5f4f0] dark:hover:border-[#ff5a36]"
                                >
                                  <ExternalLink className="h-3.5 w-3.5" />
                                  <span>Live</span>
                                </a>
                              )}
                            </div>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={handlePrevDeck}
                                aria-label="Previous project"
                                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfdcd4] text-stone-700 hover:border-stone-500 dark:border-[#2a2a2f] dark:text-stone-300 dark:hover:border-stone-500"
                              >
                                <ArrowLeft className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={handleNextDeck}
                                aria-label="Next project"
                                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfdcd4] text-stone-700 hover:border-stone-500 dark:border-[#2a2a2f] dark:text-stone-300 dark:hover:border-stone-500"
                              >
                                <ArrowRight className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>

                    {/* Full 17-item interactive selector filmstrip */}
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
                      {visibleProjects.map((project) => {
                        const isSelected = project.id === deckProject.id;
                        return (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => setDeckProjectId(project.id)}
                            aria-current={isSelected ? 'true' : undefined}
                            className={`flex flex-col rounded-xl border p-2.5 text-left transition-all ${
                              isSelected
                                ? 'border-[#d94120] bg-[#d94120]/8 dark:border-[#ff5a36] dark:bg-[#ff5a36]/12'
                                : 'border-[#dfdcd4] bg-white hover:border-stone-400 dark:border-[#26262a] dark:bg-[#141416] dark:hover:border-stone-600'
                            }`}
                          >
                            <span
                              className={`font-mono text-[10px] tabular-nums ${
                                isSelected
                                  ? 'text-[#d94120] dark:text-[#ff5a36]'
                                  : 'text-stone-400 dark:text-stone-500'
                              }`}
                            >
                              {project.index} · {project.updated ?? project.category}
                            </span>
                            <span className="mt-1 truncate text-xs font-medium text-[#141414] dark:text-[#f5f4f0]">
                              {project.title}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )
              )}
            </div>
          )}

          {/* TECHNICAL SKILLS TAB — Interactive Bento Matrix */}
          {activeTab === 'skills' && (
            <div role="tabpanel" aria-label="Technical Skills" className="animate-stage-fade">
              <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#141414] sm:text-3xl dark:text-[#f5f4f0]">
                    Technical Skills
                  </h2>
                  <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                    Click any underlined skill to jump directly to matching GitHub repositories.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
                {portfolioData.skills.map((group, idx) => {
                  const Icon = skillIcons[idx % skillIcons.length];
                  return (
                    <TiltCard
                      key={group.category}
                      className={`rounded-2xl border border-[#dfdcd4] bg-white p-6 dark:border-[#26262a] dark:bg-[#141416] ${
                        idx < 3 ? 'md:col-span-2' : 'md:col-span-3'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-display text-lg font-semibold tracking-tight text-[#141414] dark:text-[#f5f4f0]">
                          {group.category}
                        </h3>
                        <Icon
                          className="h-4 w-4 text-[#d94120] dark:text-[#ff5a36]"
                          strokeWidth={1.85}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-2.5 border-t border-stone-100 pt-4 text-[0.95rem] font-medium text-stone-700 dark:border-[#26262a] dark:text-stone-300">
                        {group.items.map((item, itemIdx) => {
                          const normalized = item.toLowerCase();
                          const matchCount = portfolioData.projects.filter((p) => {
                            if (item.length === 1) {
                              return (
                                (p.language?.toLowerCase() === normalized) ||
                                p.tags.some((t) => t.toLowerCase() === normalized)
                              );
                            }
                            const escaped = normalized.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                            const pattern = new RegExp(`\\b${escaped}\\b`, 'i');
                            return pattern.test(
                              `${p.title} ${p.summary} ${p.tags.join(' ')} ${p.language ?? ''}`
                            );
                          }).length;
                          return (
                            <span
                              key={item}
                              className="inline-flex items-center gap-2.5"
                            >
                              {matchCount > 0 ? (
                                <button
                                  type="button"
                                  onClick={() => onOpenArchive(item)}
                                  title={`View ${matchCount} matching GitHub ${matchCount === 1 ? 'repo' : 'repos'}`}
                                  className="inline-flex items-baseline gap-1 underline decoration-stone-300 underline-offset-4 transition-colors hover:text-[#d94120] hover:decoration-[#d94120] dark:decoration-stone-700 dark:hover:text-[#ff5a36] dark:hover:decoration-[#ff5a36]"
                                >
                                  <span>{item}</span>
                                  <span className="font-mono text-[10px] tabular-nums text-stone-400 no-underline dark:text-stone-500">
                                    ({matchCount})
                                  </span>
                                </button>
                              ) : (
                                <span>{item}</span>
                              )}
                              {itemIdx < group.items.length - 1 && (
                                <span
                                  aria-hidden="true"
                                  className="text-stone-300 dark:text-stone-700"
                                >
                                  ·
                                </span>
                              )}
                            </span>
                          );
                        })}
                      </div>
                    </TiltCard>
                  );
                })}
              </div>
            </div>
          )}

          {/* EDUCATION TAB — Degrees & Schools */}
          {activeTab === 'education' && (
            <div role="tabpanel" aria-label="Education" className="animate-stage-fade">
              <div className="mb-6">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#141414] sm:text-3xl dark:text-[#f5f4f0]">
                  Education
                </h2>
                <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                  Degrees and schooling from Class X through postgraduate study.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {portfolioData.education.map((edu) => (
                  <TiltCard
                    key={edu.id}
                    className="rounded-2xl border border-[#dfdcd4] bg-white p-7 sm:p-8 dark:border-[#26262a] dark:bg-[#141416]"
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between font-mono text-xs tabular-nums text-stone-500 dark:text-stone-400">
                          <span>{edu.period}</span>
                          {edu.note && (
                            <span className="text-[#d94120] dark:text-[#ff5a36]">
                              {edu.note}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#141414] dark:text-[#f5f4f0]">
                          {edu.degree}
                        </h3>
                        <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
                          {edu.institution}
                        </p>
                      </div>

                      <div className="mt-8 flex items-baseline justify-between border-t border-stone-100 pt-5 dark:border-[#26262a]">
                        <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                          {edu.scoreLabel}
                        </span>
                        <span className="font-display text-4xl font-bold tabular-nums text-[#141414] dark:text-[#f5f4f0]">
                          {edu.score}
                        </span>
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </div>
          )}

          {/* CONTACT TAB */}
          {activeTab === 'contact' && (
            <div role="tabpanel" aria-label="Contact" className="animate-stage-fade">
              <SpotlightCard className="rounded-2xl border border-[#dfdcd4] bg-white p-7 sm:p-10 dark:border-[#26262a] dark:bg-[#141416]">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-5">
                    <h2 className="font-display text-3xl font-bold tracking-tight text-[#141414] dark:text-[#f5f4f0]">
                      Let&apos;s Connect
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                      {portfolioData.contact.intro}
                    </p>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="divide-y divide-[#dfdcd4] border-t border-b border-[#dfdcd4] dark:divide-[#26262a] dark:border-[#26262a]">
                      <div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
                        <a
                          href={`mailto:${portfolioData.contact.email}`}
                          className="inline-flex items-center gap-2.5 text-base font-medium text-[#141414] transition-colors hover:text-[#d94120] dark:text-[#f5f4f0] dark:hover:text-[#ff5a36]"
                        >
                          <Mail className="h-4 w-4 shrink-0 text-[#d94120] dark:text-[#ff5a36]" />
                          <span className="break-all">{portfolioData.contact.email}</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex min-h-9 w-fit items-center gap-1.5 rounded-lg border border-[#dfdcd4] bg-[#f4f2ee] px-3.5 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-stone-400 dark:border-[#2e2e34] dark:bg-[#1c1c20] dark:text-stone-200 dark:hover:border-stone-500"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#d94120] dark:text-[#ff5a36]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy email</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center gap-2.5 py-4 text-sm text-stone-700 dark:text-stone-300">
                        <MapPin className="h-4 w-4 shrink-0 text-stone-500 dark:text-stone-400" />
                        <span>{portfolioData.contact.location}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-6 py-4 text-sm font-medium">
                        <a
                          href={portfolioData.contact.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-stone-700 hover:text-[#d94120] dark:text-stone-300 dark:hover:text-[#ff5a36]"
                        >
                          <Github className="h-4 w-4" />
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                        </a>
                        <a
                          href={portfolioData.contact.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-stone-700 hover:text-[#d94120] dark:text-stone-300 dark:hover:text-[#ff5a36]"
                        >
                          <Linkedin className="h-4 w-4" />
                          <span>LinkedIn</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                        </a>
                        <a
                          href={portfolioData.hero.resumeUrl}
                          download={portfolioData.hero.resumeFileName}
                          className="inline-flex items-center gap-1.5 text-stone-700 hover:text-[#d94120] dark:text-stone-300 dark:hover:text-[#ff5a36]"
                        >
                          <Download className="h-4 w-4" />
                          <span>Resume</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
