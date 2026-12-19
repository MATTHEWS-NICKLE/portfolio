import { Award, BookOpen, Briefcase, Calendar, Code2, ExternalLink, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  EXPERIENCE_ITEMS,
  HACKATHON_ITEMS,
  JOURNEY_MILESTONES,
  type JourneyMilestone,
} from '../data/journey';

const TYPE_ICON: Record<JourneyMilestone['type'], typeof Award> = {
  experience: Briefcase,
  hackathon: Trophy,
  academic: BookOpen,
  certification: Award,
  project: Code2,
};

export function Journey() {
  return (
    <section
      id="journey"
      className="relative scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 border-t border-stroke/60"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        {/* Experience */}
        <div id="experience" className="scroll-mt-24">
          <div className="mb-6">
            <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight">
              <span className="text-text">Work </span>
              <span className="text-accent-gradient">Experience</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {EXPERIENCE_ITEMS.map((exp) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.38 }}
                className="gradient-border rounded-2xl bg-surface/80 p-5 sm:p-6 backdrop-blur-md transition-all hover:shadow-[0_0_28px_rgba(137,170,204,0.08)]"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-stroke bg-bg text-accent">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base sm:text-lg font-semibold text-text">
                          {exp.role}
                        </h3>
                        <span className="rounded-full border border-accent/35 bg-bg/80 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-accent uppercase">
                          {exp.type}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-accent/95">
                        {exp.organization} · {exp.domain}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-stroke bg-bg/80 px-3 py-1 font-mono text-xs text-accent">
                    <Calendar className="h-3.5 w-3.5" />
                    {exp.duration}
                  </span>
                </div>

                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Hackathons */}
        <div id="hackathons" className="scroll-mt-24">
          <div className="mb-6">
            <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight">
              <span className="text-text">Hackathon </span>
              <span className="text-accent-gradient">Participation</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {HACKATHON_ITEMS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="gradient-border rounded-2xl bg-surface/80 p-5 sm:p-6 backdrop-blur-md transition-all hover:shadow-[0_0_28px_rgba(137,170,204,0.08)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-stroke bg-bg text-accent">
                      <Trophy className="h-5 w-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-text">{item.name}</h3>
                  </div>
                  <span className="rounded-full border border-accent/35 bg-bg/80 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-accent uppercase">
                    {item.status}
                  </span>
                </div>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* My Learning Journey */}
        <div>
          <div className="mb-6">
            <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight">
              <span className="text-text">My Learning </span>
              <span className="text-accent-gradient">Journey</span>
            </h2>
          </div>

          <div className="relative space-y-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[13.5px] top-4 bottom-4 w-[1px] bg-gradient-to-b from-accent/60 via-stroke to-transparent"
            />

            {JOURNEY_MILESTONES.map((item, idx) => {
              const Icon = TYPE_ICON[item.type];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="relative flex items-start gap-4 sm:gap-5"
                >
                  <span className="relative z-10 mt-5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent/60 bg-bg text-accent shadow-[0_0_12px_rgba(137,170,204,0.2)]">
                    <Icon className="h-3.5 w-3.5" />
                  </span>

                  <div className="flex-1 rounded-2xl border border-stroke bg-surface/75 p-4 sm:p-5 transition-colors hover:border-accent/35">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-accent">{item.period}</span>
                      <span className="rounded-full border border-stroke bg-bg/80 px-2.5 py-0.5 text-[10px] tracking-wider text-muted uppercase">
                        {item.type}
                      </span>
                    </div>

                    <h3 className="mt-1.5 text-base sm:text-lg font-semibold text-text">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm text-accent/90">{item.subtitle}</p>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>

                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                      >
                        {item.link.endsWith('.pdf') ? 'View Certificate PDF' : 'View Certificate'}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
