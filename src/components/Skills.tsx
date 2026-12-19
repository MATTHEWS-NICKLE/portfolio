import { BrainCircuit, Code2, Database, GitBranch, Layout, Server } from 'lucide-react';
import { motion } from 'framer-motion';
import { SKILL_GROUPS, type SkillGroup } from '../data/skills';

const ICON_MAP: Record<SkillGroup['iconName'], typeof Code2> = {
  Code2,
  BrainCircuit,
  Layout,
  Server,
  Database,
  GitBranch,
};

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 border-t border-stroke/60">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-25" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-8 sm:mb-10 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight">
            <span className="text-text">Skills &amp; </span>
            <span className="text-accent-gradient">Technologies</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted">
            Tools, technologies and concepts I use to transform ideas into working applications.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICON_MAP[group.iconName];
            const isOddCount = group.skills.length % 2 === 1;

            return (
              <motion.div
                key={group.id}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
                }}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                whileHover={{ y: -4 }}
                className="gradient-border spotlight-card group flex h-full flex-col justify-start rounded-2xl bg-surface/75 p-5 backdrop-blur-md transition-all hover:bg-surface hover:shadow-[0_0_28px_rgba(137,170,204,0.08)]"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-stroke bg-bg text-accent group-hover:border-accent/40 transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-base font-semibold text-text leading-snug">
                      {group.category}
                    </h3>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-muted">{group.description}</p>
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-2">
                  {group.skills.map((skill, sIdx) => {
                    const spanFull = isOddCount && sIdx === group.skills.length - 1;
                    return (
                      <div
                        key={skill.name}
                        title={skill.context}
                        className={`rounded-xl border border-stroke/80 bg-bg/70 px-3 py-2 transition-colors group-hover:border-accent/25 ${
                          spanFull ? 'col-span-2' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="truncate text-xs font-medium text-text">
                            {skill.name}
                          </span>
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-muted">
                          {skill.context}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
