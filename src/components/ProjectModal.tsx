import { useEffect, useRef } from 'react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, project]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c0c0d]/80 p-4 sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="animate-modal-rise max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#dfdcd4] bg-white shadow-2xl dark:border-[#2a2a2f] dark:bg-[#141416]"
      >
        <div className="relative">
          <ProjectVisual
            project={project}
            loading="eager"
            className="aspect-[16/9] w-full"
          />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-[#0c0c0d]/80 text-white transition-colors hover:bg-[#0c0c0d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5a36]"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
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
                  <span className="font-mono tabular-nums">{project.updated}</span>
                </>
              )}
            </div>
          </div>

          <h3
            id="project-modal-title"
            className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#141414] sm:text-[1.75rem] dark:text-[#f5f4f0]"
          >
            {project.title}
          </h3>

          <ul className="mt-5 space-y-3 text-[0.95rem] leading-relaxed text-stone-700 dark:text-stone-300">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d94120] dark:bg-[#ff5a36]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-stone-600 dark:text-stone-400">
            {project.tags.map((tag, tagIdx) => (
              <span key={tag} className="inline-flex items-center gap-2.5">
                <span>{tag}</span>
                {tagIdx < project.tags.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="text-stone-300 dark:text-stone-700"
                  >
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#dfdcd4] pt-5 dark:border-[#26262a]">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#d94120] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#b73317] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d94120] dark:bg-[#ff5a36] dark:text-[#0c0c0d] dark:hover:bg-[#ff7456] dark:focus-visible:outline-[#ff5a36]"
            >
              <Github className="h-4 w-4" strokeWidth={1.9} />
              <span>View on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#dfdcd4] bg-white px-4 py-2 text-xs font-medium text-[#141414] transition-colors hover:border-[#d94120] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d94120] dark:border-[#2a2a2f] dark:bg-[#1a1a1e] dark:text-[#f5f4f0] dark:hover:border-[#ff5a36]"
              >
                <ExternalLink className="h-4 w-4" strokeWidth={1.9} />
                <span>Open Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
