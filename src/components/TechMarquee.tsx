const MARQUEE_ITEMS = [
  'Artificial Intelligence',
  'Machine Learning',
  'Deep Learning',
  'Python',
  'Java',
  'FastAPI',
  'React.js',
  'PostgreSQL',
  'Git & GitHub',
] as const;

/**
 * Sleek horizontal capability ticker creating a signature architectural transition between Hero and About.
 */
export function TechMarquee() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-stroke/70 bg-surface/40 py-3.5 backdrop-blur-sm"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-bg to-transparent" />

      <div className="animate-marquee flex items-center gap-8">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.18em] text-text/80 uppercase">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent-gradient" />
          </div>
        ))}
      </div>
    </div>
  );
}
