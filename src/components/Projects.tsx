import { useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectDetails } from './ProjectDetails';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 border-t border-stroke/60"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 sm:mb-10 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight">
            <span className="text-text">Things I&apos;ve </span>
            <span className="text-accent-gradient">Built</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted">
            Turning ideas into intelligent, practical applications.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={index === 0}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
