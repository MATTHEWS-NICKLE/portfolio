import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const WORDS = ['Innovate.', 'Engineer.', 'Create.'] as const;

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);
  const [fadingOut, setFadingOut] = useState(false);
  const completedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      const timer = window.setTimeout(() => {
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete();
        }
      }, 100);
      return () => window.clearTimeout(timer);
    }

    // Fast, snappy ~0.9s loading sequence so visitors are never delayed
    const duration = 900;
    let startTime: number | null = null;
    let rafId = 0;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const raw = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - raw, 3);
      const nextProgress = Math.min(100, Math.round(eased * 100));
      setProgress(nextProgress);

      if (raw < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setFadingOut(true);
        window.setTimeout(() => {
          if (!completedRef.current) {
            completedRef.current = true;
            onComplete();
          }
        }, 260);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [onComplete, reducedMotion]);

  const activeWordIndex = progress < 34 ? 0 : progress < 68 ? 1 : 2;
  const formattedCounter = String(progress).padStart(3, '0');

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#050505] px-6 py-8 sm:px-10 sm:py-10 transition-opacity duration-300 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-40" />

      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs font-medium tracking-[0.28em] text-text/80 uppercase">
          MATTHEWS / PORTFOLIO
        </span>
        <button
          type="button"
          onClick={() => {
            if (!completedRef.current) {
              completedRef.current = true;
              onComplete();
            }
          }}
          className="text-xs tracking-wider text-muted hover:text-text transition-colors"
        >
          Skip
        </button>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
          {WORDS.map((word, idx) => {
            const isActive = idx === activeWordIndex;
            const isPast = idx < activeWordIndex;
            return (
              <span
                key={word}
                className={`font-serif italic text-3xl sm:text-5xl transition-all duration-200 ${
                  isActive
                    ? 'text-text scale-105 opacity-100'
                    : isPast
                      ? 'text-accent/70 opacity-60'
                      : 'text-muted/35 opacity-40'
                }`}
              >
                {word}
              </span>
            );
          })}
        </div>
        <p className="mt-3 text-xs tracking-[0.22em] text-muted uppercase">
          AI/ML Engineer &amp; Software Developer
        </p>
      </div>

      <div className="relative z-10 flex flex-col gap-3">
        <div className="flex items-end justify-end">
          <span className="font-mono text-2xl sm:text-3xl font-light tracking-tight text-accent-gradient tabular-nums">
            {formattedCounter}
          </span>
        </div>
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-stroke">
          <div
            className="h-full bg-accent-gradient transition-[width] duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
