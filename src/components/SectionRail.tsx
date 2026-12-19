import { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '../animations/gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

const CHAPTERS = [
  { id: 'home', label: '01 · Intro' },
  { id: 'about', label: '02 · About' },
  { id: 'skills', label: '03 · Skills' },
  { id: 'projects', label: '04 · Builds' },
  { id: 'journey', label: '05 · Journey' },
  { id: 'education', label: '06 · Education' },
  { id: 'github', label: '07 · GitHub' },
  { id: 'contact', label: '08 · Contact' },
] as const;

/**
 * Architectural side-rail chapter indicator unique to this portfolio.
 * Displays active section progress on large screens without cluttering the viewport.
 */
export function SectionRail() {
  const reducedMotion = useReducedMotion();
  const railRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !railRef.current) return;
    ensureGsapRegistered();

    const buttons = Array.from(railRef.current.querySelectorAll<HTMLButtonElement>('[data-rail-id]'));
    const triggers: ScrollTrigger[] = [];

    for (const btn of buttons) {
      const id = btn.dataset.railId;
      if (!id) continue;
      const target = document.getElementById(id);
      if (!target) continue;

      const st = ScrollTrigger.create({
        trigger: target,
        start: 'top 52%',
        end: 'bottom 48%',
        onToggle: (self) => {
          btn.dataset.active = self.isActive ? 'true' : 'false';
        },
      });
      triggers.push(st);
    }

    return () => {
      for (const st of triggers) st.kill();
    };
  }, [reducedMotion]);

  return (
    <aside
      ref={railRef}
      aria-label="Section index"
      className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col gap-2.5"
    >
      {CHAPTERS.map((ch) => (
        <button
          key={ch.id}
          type="button"
          data-rail-id={ch.id}
          data-active={ch.id === 'home' ? 'true' : 'false'}
          onClick={() => document.getElementById(ch.id)?.scrollIntoView({ behavior: 'smooth' })}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="h-[2px] w-3 rounded-full bg-stroke transition-all duration-300 group-hover:w-5 group-hover:bg-accent/70 group-data-[active=true]:w-6 group-data-[active=true]:bg-accent-gradient" />
          <span className="font-mono text-[10px] tracking-[0.16em] text-muted/60 uppercase opacity-0 transition-all duration-200 group-hover:opacity-100 group-data-[active=true]:opacity-100 group-data-[active=true]:text-accent">
            {ch.label}
          </span>
        </button>
      ))}
    </aside>
  );
}

// Keep gsap import referenced for tree-shaking consistency
void gsap;
