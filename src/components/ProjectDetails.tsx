import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProjectItem } from '../data/projects';

interface ProjectDetailsProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="gradient-border flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-surface shadow-2xl"
          >
            {/* Fixed Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-stroke/80 bg-surface px-5 py-4 sm:px-8 sm:py-5 shrink-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-semibold text-accent">
                    PROJECT {project.number}
                  </span>
                  <span className="text-stroke">•</span>
                  <span className="text-muted uppercase tracking-wider">{project.category}</span>
                  <span className="text-stroke">•</span>
                  <span className="rounded-full border border-stroke bg-bg px-2.5 py-0.5 text-[11px] text-accent">
                    {project.status}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-xl sm:text-3xl font-semibold text-text leading-tight"
                >
                  {project.title}
                </h3>
                <p className="mt-0.5 font-serif italic text-base sm:text-lg text-accent">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stroke bg-bg text-muted hover:border-accent/50 hover:text-text transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Dedicated Scrollable Body */}
            <div
              ref={scrollBodyRef}
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-5 sm:px-8 sm:py-6 space-y-6 text-sm leading-relaxed text-muted"
            >
              <div>
                <h4 className="text-xs font-semibold tracking-[0.18em] text-text uppercase">
                  Overview
                </h4>
                <p className="mt-2">{project.overview}</p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-stroke bg-bg/70 p-4">
                  <h4 className="text-xs font-semibold tracking-[0.16em] text-text uppercase">
                    Problem Statement
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm">{project.problemStatement}</p>
                </div>
                <div className="rounded-2xl border border-stroke bg-bg/70 p-4">
                  <h4 className="text-xs font-semibold tracking-[0.16em] text-text uppercase">
                    Proposed Solution
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm">{project.proposedSolution}</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-[0.18em] text-text uppercase">
                  System Architecture &amp; Pipeline
                </h4>
                <ol className="mt-3 space-y-2">
                  {project.architectureSummary.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 rounded-xl border border-stroke/80 bg-bg/60 px-3.5 py-2.5 text-xs sm:text-sm"
                    >
                      <span className="font-mono text-xs font-semibold text-accent">
                        0{i + 1}
                      </span>
                      <span className="text-text/90">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-[0.18em] text-text uppercase">
                  Key Capabilities
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs sm:text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-stroke bg-bg/70 p-4">
                  <h4 className="text-xs font-semibold tracking-[0.16em] text-text uppercase">
                    My Contribution
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm">{project.contribution}</p>
                </div>
                <div className="rounded-2xl border border-stroke bg-bg/70 p-4">
                  <h4 className="text-xs font-semibold tracking-[0.16em] text-text uppercase">
                    Challenges &amp; Learning
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm">{project.challengesAndLearning}</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-[0.18em] text-text uppercase">
                  Technology Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-stroke bg-bg px-3 py-1 text-xs font-medium text-text"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Fixed Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stroke/80 bg-surface px-5 py-4 sm:px-8 shrink-0">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-5 py-2.5 text-xs font-semibold text-[#0A0A0A] transition-transform hover:scale-[1.03]"
                >
                  <Github className="h-4 w-4" />
                  View Repository on GitHub
                </a>
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-stroke bg-bg px-5 py-2.5 text-xs font-medium text-text hover:border-accent/50"
                  >
                    <ExternalLink className="h-4 w-4 text-accent" />
                    Live Demonstration
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-stroke bg-bg px-4 py-2 text-xs font-medium text-muted hover:border-accent/50 hover:text-text transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
