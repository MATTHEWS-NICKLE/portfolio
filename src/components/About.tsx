import { Cpu, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

export function About() {
  const snapshotItems = PROFILE.compactPanel.filter((item) => item.label !== 'NAME');

  return (
    <section id="about" className="relative scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 sm:mb-10">
          <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight">
            <span className="text-text">Beyond the </span>
            <span className="text-accent-gradient">Code</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Personal Introduction & Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3.5 text-sm sm:text-base leading-relaxed text-muted">
              {PROFILE.aboutParagraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="rounded-2xl border border-stroke bg-surface/65 p-4 sm:p-5 backdrop-blur-md">
              <div className="flex items-center gap-2 text-xs tracking-[0.18em] text-accent uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Engineering Philosophy</span>
              </div>
              <p className="mt-1.5 font-serif italic text-xl sm:text-2xl text-text">
                “{PROFILE.tagline}”
              </p>
            </div>
          </motion.div>

          {/* Right: Futuristic Profile Summary Panel (Name shown once cleanly) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="lg:col-span-5 flex"
          >
            <div className="gradient-border relative flex w-full flex-col justify-between overflow-hidden rounded-3xl bg-surface/80 p-5 sm:p-6 backdrop-blur-md">
              <div className="pointer-events-none absolute inset-0 bg-tech-dots opacity-35" />

              <div className="relative z-10 flex items-center justify-between gap-3 border-b border-stroke/80 pb-4">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.18em] text-accent uppercase">
                    Profile Snapshot
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-text">{PROFILE.fullName}</h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-stroke bg-bg text-accent">
                  <Cpu className="h-5 w-5" />
                </div>
              </div>

              <div className="relative z-10 my-5 grid grid-cols-2 gap-3">
                {snapshotItems.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-stroke/85 bg-bg/75 px-3.5 py-3"
                  >
                    <p className="text-[10px] font-medium tracking-[0.18em] text-muted uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm font-semibold text-text">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="relative z-10 rounded-xl border border-stroke/80 bg-bg/70 px-4 py-3 text-xs leading-relaxed text-muted">
                Specializing in Artificial Intelligence &amp; Machine Learning with hands-on
                experience building FastAPI backends, PostgreSQL databases, and React applications.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
