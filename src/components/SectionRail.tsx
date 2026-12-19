import { useEffect, useState } from 'react';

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
 * Architectural side-rail chapter indicator synchronized deterministically with scroll position.
 */
export function SectionRail() {
  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveId('contact');
        return;
      }

      const offset = window.innerHeight * 0.35;
      let current: string = CHAPTERS[0].id;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = ch.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      ro.disconnect();
    };
  }, []);

  return (
    <aside
      aria-label="Section index"
      className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col gap-2.5"
    >
      {CHAPTERS.map((ch) => {
        const isActive = activeId === ch.id;
        return (
          <button
            key={ch.id}
            type="button"
            data-active={isActive ? 'true' : 'false'}
            onClick={() => {
              setActiveId(ch.id);
              document.getElementById(ch.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            <span className="h-[2px] w-3 rounded-full bg-stroke transition-all duration-300 group-hover:w-5 group-hover:bg-accent/70 group-data-[active=true]:w-6 group-data-[active=true]:bg-accent-gradient" />
            <span className="font-mono text-[10px] tracking-[0.16em] text-muted/60 uppercase opacity-0 transition-all duration-200 group-hover:opacity-100 group-data-[active=true]:opacity-100 group-data-[active=true]:text-accent">
              {ch.label}
            </span>
          </button>
        );
      })}
    </aside>
  );
}
