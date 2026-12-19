import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import { motion } from 'framer-motion';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, featured = false, onSelect }: ProjectCardProps) {
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -4 }}
      className={`gradient-border spotlight-card group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-surface/80 p-6 sm:p-7 backdrop-blur-md transition-colors hover:bg-surface ${
        featured ? 'lg:col-span-2' : ''
      }`}
    >
      {/* Subtle pattern & corner glow */}
      <div className="pointer-events-none absolute inset-0 bg-tech-dots opacity-30 transition-opacity group-hover:opacity-45" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-accent/10 blur-3xl transition-opacity group-hover:bg-accent/15" />

      <div className="relative z-10 flex flex-1 flex-col">
        {/* Header row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-accent">{project.number}</span>
            <span className="h-3 w-[1px] bg-stroke" />
            <span className="text-[11px] font-medium tracking-wider text-muted uppercase">
              {project.category}
            </span>
          </div>
          <span className="rounded-full border border-stroke bg-bg/80 px-3 py-1 text-[11px] font-medium text-accent">
            {project.status}
          </span>
        </div>

        {/* Visual architectural preview banner */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-stroke/90 bg-bg/90 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-muted">
            <span className="flex items-center gap-1.5 text-text/85">
              <Layers className="h-3.5 w-3.5 text-accent shrink-0" />
              {project.accentLabel}
            </span>
            <span className="text-accent/80">{project.subtitle}</span>
          </div>

          {/* Pipeline preview grid */}
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {project.architectureSummary.slice(0, 3).map((step, i) => (
              <div
                key={i}
                className="flex items-start gap-2 rounded-lg border border-stroke bg-surface/75 px-3 py-2 text-[11px] text-muted"
              >
                <span className="mt-0.5 font-mono text-[10px] font-semibold text-accent shrink-0">
                  0{i + 1}
                </span>
                <span className="line-clamp-2 leading-snug">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Title & description */}
        <h3 className="mt-6 text-2xl sm:text-3xl font-semibold tracking-tight text-text group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.shortDescription}</p>

        {/* Tech badges */}
        <div className="mt-auto pt-5 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-stroke bg-bg/75 px-2.5 py-1 text-[11px] font-medium text-text/85"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stroke/80 pt-5">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-transform hover:scale-[1.03] active:scale-[0.98]"
        >
          View Details
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>

        <div className="flex items-center gap-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-stroke bg-bg/80 px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-text"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-stroke bg-bg/80 px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-text"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
