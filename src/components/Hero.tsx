import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Github,
  Image as ImageIcon,
  Linkedin,
  Terminal,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { MediaFrame, TiltCard } from './MotionPrimitives';

interface HeroProps {
  onViewProjects: () => void;
}

type HeroCardMode = 'artwork' | 'terminal';

const focusPhrases = [
  'Software Development Engineering',
  'AI & Machine Learning',
  'Computer Vision',
  'Retrieval-Augmented Generation',
];

const quickCommands = ['about', 'skills', 'projects', 'education', 'contact'] as const;

interface TerminalEntry {
  id: number;
  command: string;
  lines: string[];
}

function getCommandOutput(raw: string): string[] | 'CLEAR' {
  const cmd = raw.trim().toLowerCase();
  if (cmd === 'clear' || cmd === 'cls') return 'CLEAR';

  if (cmd === 'help' || cmd === '') {
    return [
      'Available commands:',
      '  whoami     — Name, degree, and current focus',
      '  about      — Full About Me summary',
      '  skills     — Grouped technical skills',
      '  projects   — Summary of all 17 GitHub repos',
      '  education  — Degrees, schools, and scores',
      '  contact    — Email, location, and links',
      '  clear      — Clear terminal output',
    ];
  }

  if (cmd === 'whoami') {
    return [
      `${portfolioData.hero.name}`,
      `${portfolioData.hero.subtitle}`,
      `${portfolioData.hero.focus}`,
    ];
  }

  if (cmd === 'about') {
    return [portfolioData.about.description];
  }

  if (cmd === 'skills' || cmd === 'stack') {
    return portfolioData.skills.map(
      (g) => `${g.category}: ${g.items.join(', ')}`
    );
  }

  if (cmd === 'projects' || cmd === 'ls') {
    const featured = portfolioData.projects
      .filter((p) => p.featured)
      .map((p) => `  • ${p.title} (${p.language ?? p.category})`);
    return [
      `${portfolioData.projects.length} public repositories on github.com/${portfolioData.githubUsername}`,
      'Featured:',
      ...featured,
      `Plus ${portfolioData.projects.length - featured.length} more — click "View Projects" to explore all.`,
    ];
  }

  if (cmd === 'education') {
    return portfolioData.education.map(
      (e) => `${e.degree} — ${e.institution} (${e.period}) · ${e.scoreLabel} ${e.score}`
    );
  }

  if (cmd === 'contact') {
    return [
      `Email:    ${portfolioData.contact.email}`,
      `Location: ${portfolioData.contact.location}`,
      `GitHub:   ${portfolioData.contact.github}`,
      `LinkedIn: ${portfolioData.contact.linkedin}`,
    ];
  }

  return [
    `Command not found: ${raw.trim()}`,
    'Type "help" to see available commands.',
  ];
}

export function Hero({ onViewProjects }: HeroProps) {
  const { hero, about, contact } = portfolioData;
  const marqueeSequence = [...hero.marqueeItems, ...hero.marqueeItems];

  // Smooth typewriter rotating through core focus areas
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typedText, setTypedText] = useState(focusPhrases[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  // Dual interactive right-column showcase card: Artwork | Terminal
  const [cardMode, setCardMode] = useState<HeroCardMode>('artwork');
  const [terminalInput, setTerminalInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 1,
      command: 'whoami',
      lines: [
        `${hero.name} · M.E. CSE @ Thapar Institute`,
        'Type "help" or click a command below to inspect my profile.',
      ],
    },
  ]);
  const entryCounter = useRef(2);
  const terminalEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTypedText(focusPhrases[0]);
      return;
    }

    const currentPhrase = focusPhrases[phraseIdx];
    let delay = isDeleting ? 34 : 62;

    if (!isDeleting && typedText === currentPhrase) {
      delay = 1900;
    } else if (isDeleting && typedText === '') {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText === currentPhrase) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setPhraseIdx((prev) => (prev + 1) % focusPhrases.length);
      } else {
        setTypedText(
          isDeleting
            ? currentPhrase.slice(0, typedText.length - 1)
            : currentPhrase.slice(0, typedText.length + 1)
        );
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isDeleting, phraseIdx, typedText]);

  useEffect(() => {
    if (cardMode === 'terminal') {
      terminalEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [cardMode, history]);

  const runCommand = (raw: string) => {
    const result = getCommandOutput(raw);
    if (result === 'CLEAR') {
      setHistory([]);
      return;
    }
    const id = entryCounter.current++;
    setHistory((prev) => [...prev, { id, command: raw.trim() || 'help', lines: result }]);
  };

  const handleTerminalSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!terminalInput.trim()) return;
    runCommand(terminalInput);
    setTerminalInput('');
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#dfdcd4] dark:border-[#26262a]"
    >
      <div
        aria-hidden="true"
        className="drafting-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black_25%,transparent_80%)]"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 pt-11 pb-10 sm:px-8 sm:pt-14 sm:pb-12">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Name + Rotating Focus Typewriter + Resume About Me + CTAs */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-xs tracking-[0.04em] text-[#d94120] dark:text-[#ff5a36]">
                {contact.location} · Open to SDE &amp; AI/ML roles
              </p>

              <h1 className="mt-3.5 font-display text-[clamp(2.85rem,5.8vw,4.9rem)] leading-[1.0] font-bold tracking-[-0.04em] text-[#141414] dark:text-[#f5f4f0]">
                {hero.name}
              </h1>

              {/* Smooth interactive typewriter focus line */}
              <p
                className="mt-3.5 flex min-h-[1.75rem] items-center font-mono text-sm font-medium text-stone-700 sm:text-[0.98rem] dark:text-stone-300"
                aria-label={`Focus: ${focusPhrases[phraseIdx]}`}
              >
                <span className="text-[#d94120] dark:text-[#ff5a36]">&gt;&nbsp;</span>
                <span>{typedText}</span>
                <span
                  aria-hidden="true"
                  className="animate-caret ml-0.5 inline-block h-[1.1em] w-[2px] bg-[#d94120] dark:bg-[#ff5a36]"
                />
              </p>

              {/* About Me placed directly beneath the name (exact resume wording) */}
              <div className="mt-6 max-w-2xl border-t border-[#dfdcd4] pt-5 dark:border-[#26262a]">
                <h2 className="font-mono text-[11px] font-medium tracking-[0.06em] text-stone-500 dark:text-stone-400">
                  {about.heading}
                </h2>
                <p className="mt-2.5 text-[0.96rem] leading-[1.72] text-stone-700 sm:text-[1.01rem] dark:text-stone-300">
                  {about.description}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onViewProjects}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#d94120] px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#c03517] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d94120] dark:bg-[#ff5a36] dark:text-[#0c0c0d] dark:hover:bg-[#ff7354] dark:focus-visible:outline-[#ff5a36]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>

              <a
                href={hero.resumeUrl}
                download={hero.resumeFileName}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 text-[#141414] transition-all duration-150 hover:-translate-y-0.5 hover:border-stone-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d94120] dark:border-[#34343a] dark:bg-[#141416] dark:text-[#f5f4f0] dark:hover:border-stone-500 dark:focus-visible:outline-[#ff5a36]"
              >
                <Download className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <div className="flex items-center gap-1 sm:ml-2">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap shrink-0 text-stone-700 transition-colors hover:text-[#d94120] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d94120] dark:text-stone-300 dark:hover:text-[#ff5a36] dark:focus-visible:outline-[#ff5a36]"
                >
                  <Github className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" strokeWidth={2} aria-hidden="true" />
                </a>

                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap shrink-0 text-stone-700 transition-colors hover:text-[#d94120] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d94120] dark:text-stone-300 dark:hover:text-[#ff5a36] dark:focus-visible:outline-[#ff5a36]"
                >
                  <Linkedin className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Dual Interactive Showcase Card (Artwork | Interactive Terminal) */}
          <div className="flex flex-col lg:col-span-5">
            <TiltCard className="group flex flex-1 flex-col rounded-2xl border border-[#dfdcd4] bg-white dark:border-[#26262a] dark:bg-[#141416]">
              <div className="flex h-full flex-col">
                {cardMode === 'artwork' ? (
                  <MediaFrame
                    src={hero.image}
                    alt={hero.imageAlt}
                    fallbackTitle={hero.name}
                    loading="eager"
                    className="aspect-[4/3] w-full flex-1 lg:aspect-auto lg:min-h-[340px]"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div
                    onClick={() => inputRef.current?.focus()}
                    className="flex min-h-[340px] flex-1 cursor-text flex-col bg-[#0e0e10] p-4 font-mono text-xs text-stone-200 sm:p-5"
                  >
                    <div className="flex items-center justify-between border-b border-[#26262a] pb-2.5 text-[11px] text-stone-400">
                      <span>dinesh@thapar: ~</span>
                      <span>Interactive Shell</span>
                    </div>

                    <div className="mt-3 flex-1 space-y-3 overflow-y-auto pr-1 text-[11.5px] leading-relaxed">
                      {history.map((entry) => (
                        <div key={entry.id}>
                          <p className="text-[#ff5a36]">
                            <span className="text-stone-500">~ $ </span>
                            {entry.command}
                          </p>
                          <div className="mt-1 space-y-0.5 text-stone-300">
                            {entry.lines.map((line, i) => (
                              <p key={i} className="whitespace-pre-wrap break-words">
                                {line}
                              </p>
                            ))}
                          </div>
                        </div>
                      ))}
                      <div ref={terminalEndRef} />
                    </div>

                    {/* Quick clickable commands */}
                    <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#26262a] pt-3">
                      {quickCommands.map((cmd) => (
                        <button
                          key={cmd}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            runCommand(cmd);
                          }}
                          className="rounded-md border border-[#2c2c32] bg-[#16161a] px-2 py-1 text-[10.5px] text-stone-300 transition-colors hover:border-[#ff5a36] hover:text-[#ff5a36]"
                        >
                          {cmd}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          runCommand('clear');
                        }}
                        className="rounded-md border border-[#2c2c32] bg-[#16161a] px-2 py-1 text-[10.5px] text-stone-400 transition-colors hover:border-stone-500 hover:text-white"
                      >
                        clear
                      </button>
                    </div>

                    <form
                      onSubmit={handleTerminalSubmit}
                      className="mt-2.5 flex items-center gap-1.5 border-t border-[#26262a] pt-2.5"
                    >
                      <span className="shrink-0 text-[#ff5a36]">~ $</span>
                      <input
                        ref={inputRef}
                        type="text"
                        value={terminalInput}
                        onChange={(e) => setTerminalInput(e.target.value)}
                        placeholder='type "help" and hit Enter'
                        aria-label="Terminal command input"
                        className="w-full bg-transparent text-[11.5px] text-[#f5f4f0] placeholder:text-stone-600 focus:outline-none"
                      />
                    </form>
                  </div>
                )}

                {/* Card footer mode toggle */}
                <div className="flex items-center justify-between gap-4 border-t border-[#dfdcd4] px-4 py-2.5 text-xs text-stone-600 dark:border-[#26262a] dark:text-stone-400">
                  <span className="font-mono text-[11px] tabular-nums">
                    {portfolioData.projects.length} GitHub repos · M.E. CSE
                  </span>

                  <div
                    role="group"
                    aria-label="Hero showcase mode"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#dfdcd4] bg-[#f4f2ee] p-0.5 dark:border-[#2a2a2f] dark:bg-[#0e0e10]"
                  >
                    <button
                      type="button"
                      onClick={() => setCardMode('artwork')}
                      aria-pressed={cardMode === 'artwork'}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                        cardMode === 'artwork'
                          ? 'bg-[#141414] text-white dark:bg-[#f5f4f0] dark:text-[#0c0c0d]'
                          : 'text-stone-600 hover:text-[#141414] dark:text-stone-400 dark:hover:text-[#f5f4f0]'
                      }`}
                    >
                      <ImageIcon className="h-3 w-3" />
                      <span>Visual</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCardMode('terminal')}
                      aria-pressed={cardMode === 'terminal'}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                        cardMode === 'terminal'
                          ? 'bg-[#d94120] text-white dark:bg-[#ff5a36] dark:text-[#0c0c0d]'
                          : 'text-stone-600 hover:text-[#141414] dark:text-stone-400 dark:hover:text-[#f5f4f0]'
                      }`}
                    >
                      <Terminal className="h-3 w-3" />
                      <span>Terminal</span>
                    </button>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Verified Profile Facts Strip (full width beneath hero split, zero card-in-card clutter) */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#dfdcd4] pt-7 md:grid-cols-4 dark:border-[#26262a]">
          {about.facts.map((fact) => (
            <div key={fact.label}>
              <p className="font-display text-2xl font-bold tracking-tight tabular-nums text-[#141414] sm:text-[1.7rem] dark:text-[#f5f4f0]">
                {fact.value}
              </p>
              <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                {fact.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Crisp minimal marquee strip */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-[#dfdcd4] bg-white/80 py-3 dark:border-[#26262a] dark:bg-[#111113]"
      >
        <div className="marquee-track items-center gap-8 text-xs font-medium tracking-[0.05em] text-stone-500 dark:text-stone-400">
          {marqueeSequence.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="text-[#d94120] dark:text-[#ff5a36]">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
