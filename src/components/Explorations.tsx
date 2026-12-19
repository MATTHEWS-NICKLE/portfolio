import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface ExplorationCard {
  id: string;
  title: string;
  tag: string;
  description: string;
  visualType: 'vector' | 'ocr' | 'neural' | 'sandbox';
  offsetClass: string;
}

const EXPLORATIONS: ExplorationCard[] = [
  {
    id: 'tfidf-vector',
    title: 'TF-IDF Semantic Matching',
    tag: 'AI / NLP Concept',
    description:
      'Exploring cosine similarity over high-dimensional term vectors combined with explicit skill-overlap weighting for transparent job ranking.',
    visualType: 'vector',
    offsetClass: 'lg:translate-y-0',
  },
  {
    id: 'local-ocr',
    title: 'Local OCR Preprocessing',
    tag: 'Computer Vision',
    description:
      'Adaptive thresholding, bilateral denoising, and deskewing with OpenCV before local Tesseract text extraction—keeping documents off third-party clouds.',
    visualType: 'ocr',
    offsetClass: 'lg:translate-y-5',
  },
  {
    id: 'neural-arch',
    title: 'Applied Deep Learning & APIs',
    tag: 'Systems Exploration',
    description:
      'Bridging Python ML workflows with asynchronous FastAPI endpoints and relational PostgreSQL schemas for real-world responsiveness.',
    visualType: 'neural',
    offsetClass: 'lg:translate-y-0',
  },
  {
    id: 'privacy-sandbox',
    title: 'UUID Sandbox Isolation',
    tag: 'Security & Privacy',
    description:
      'Ephemeral per-request directories with binary magic-byte checks and scheduled auto-purging to protect user files.',
    visualType: 'sandbox',
    offsetClass: 'lg:translate-y-5',
  },
];

function ExplorationVisual({ type }: { type: ExplorationCard['visualType'] }) {
  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-stroke bg-bg/95 p-4">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(137,170,204,0.16),transparent_70%)]" />

      {type === 'vector' && (
        <svg viewBox="0 0 220 120" className="relative z-10 h-full w-full" aria-hidden="true">
          <line x1="25" y1="95" x2="195" y2="95" stroke="#334155" strokeWidth="1" />
          <line x1="25" y1="95" x2="25" y2="18" stroke="#334155" strokeWidth="1" />
          <line x1="25" y1="95" x2="155" y2="30" stroke="#89AACC" strokeWidth="2.2" />
          <line
            x1="25"
            y1="95"
            x2="180"
            y2="55"
            stroke="#4E85BF"
            strokeWidth="2.2"
            strokeDasharray="4 3"
          />
          <circle cx="155" cy="30" r="4.5" fill="#89AACC" />
          <circle cx="180" cy="55" r="4.5" fill="#4E85BF" />
          <text x="115" y="23" fill="#CBD5E1" fontSize="9" fontFamily="monospace">
            cos(θ) similarity
          </text>
        </svg>
      )}

      {type === 'ocr' && (
        <svg viewBox="0 0 220 120" className="relative z-10 h-full w-full" aria-hidden="true">
          <defs>
            <marker
              id="ocr-arrow-marker"
              markerWidth="6"
              markerHeight="6"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L6,3 L0,6 Z" fill="#89AACC" />
            </marker>
          </defs>
          <rect x="24" y="20" width="64" height="80" rx="6" fill="#141414" stroke="#475569" />
          <line x1="34" y1="36" x2="78" y2="36" stroke="#64748B" strokeWidth="3" />
          <line x1="34" y1="50" x2="72" y2="50" stroke="#64748B" strokeWidth="3" />
          <line x1="34" y1="64" x2="76" y2="64" stroke="#64748B" strokeWidth="3" />
          <path
            d="M96 60 L122 60"
            stroke="#89AACC"
            strokeWidth="2"
            markerEnd="url(#ocr-arrow-marker)"
          />
          <rect x="130" y="20" width="66" height="80" rx="6" fill="#0f172a" stroke="#89AACC" />
          <line x1="140" y1="36" x2="186" y2="36" stroke="#89AACC" strokeWidth="2" />
          <line x1="140" y1="50" x2="180" y2="50" stroke="#89AACC" strokeWidth="2" />
          <line x1="140" y1="64" x2="184" y2="64" stroke="#4E85BF" strokeWidth="2" />
          <text x="140" y="88" fill="#89AACC" fontSize="8" fontFamily="monospace">
            TESSERACT
          </text>
        </svg>
      )}

      {type === 'neural' && (
        <svg viewBox="0 0 220 120" className="relative z-10 h-full w-full" aria-hidden="true">
          {[30, 60, 90].map((y1) =>
            [25, 60, 95].map((y2) => (
              <line
                key={`${y1}-${y2}`}
                x1="45"
                y1={y1}
                x2="110"
                y2={y2}
                stroke="#475569"
                strokeWidth="1.1"
              />
            )),
          )}
          {[25, 60, 95].map((y1) =>
            [40, 80].map((y2) => (
              <line
                key={`b-${y1}-${y2}`}
                x1="110"
                y1={y1}
                x2="175"
                y2={y2}
                stroke="#4E85BF"
                strokeOpacity="0.8"
                strokeWidth="1.3"
              />
            )),
          )}
          {[30, 60, 90].map((y) => (
            <circle key={`l1-${y}`} cx="45" cy={y} r="5" fill="#1E293B" stroke="#89AACC" />
          ))}
          {[25, 60, 95].map((y) => (
            <circle key={`l2-${y}`} cx="110" cy={y} r="5" fill="#1E293B" stroke="#89AACC" />
          ))}
          {[40, 80].map((y) => (
            <circle key={`l3-${y}`} cx="175" cy={y} r="5" fill="#89AACC" />
          ))}
        </svg>
      )}

      {type === 'sandbox' && (
        <svg viewBox="0 0 220 120" className="relative z-10 h-full w-full" aria-hidden="true">
          <rect
            x="42"
            y="18"
            width="136"
            height="84"
            rx="10"
            fill="#111827"
            stroke="#89AACC"
            strokeDasharray="5 3"
          />
          <rect x="62" y="34" width="96" height="52" rx="6" fill="#0A0A0A" stroke="#475569" />
          <text
            x="110"
            y="57"
            textAnchor="middle"
            fill="#89AACC"
            fontSize="9"
            fontFamily="monospace"
          >
            UUID_SANDBOX
          </text>
          <text
            x="110"
            y="72"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="8"
            fontFamily="monospace"
          >
            AUTO-PURGE: 30m
          </text>
        </svg>
      )}

      <span className="absolute bottom-2.5 right-3 rounded-full border border-stroke bg-surface/90 px-2 py-0.5 text-[9px] font-mono text-muted uppercase">
        Illustrative Diagram
      </span>
    </div>
  );
}

export function Explorations() {
  const [activeCard, setActiveCard] = useState<ExplorationCard | null>(null);

  useEffect(() => {
    if (!activeCard) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCard(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCard]);

  return (
    <section
      id="explorations"
      className="relative scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 border-t border-stroke/60 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 sm:mb-10 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight">
            <span className="text-text">Curiosity Beyond </span>
            <span className="text-accent-gradient">Projects</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted">
            Illustrative technical concepts, system patterns, and engineering ideas behind my builds.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 lg:pb-8">
          {EXPLORATIONS.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className={`gradient-border group relative flex h-full flex-col rounded-3xl bg-surface/80 p-4 transition-all hover:shadow-[0_0_28px_rgba(137,170,204,0.08)] ${card.offsetClass}`}
            >
              <div className="relative">
                <ExplorationVisual type={card.visualType} />
                <button
                  type="button"
                  onClick={() => setActiveCard(card)}
                  aria-label={`Inspect ${card.title}`}
                  className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-stroke bg-bg/85 text-muted opacity-90 transition-colors hover:border-accent/50 hover:text-text"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-4 flex-1 px-1">
                <span className="text-[10px] font-medium tracking-[0.18em] text-accent uppercase">
                  {card.tag}
                </span>
                <h3 className="mt-1 text-base font-semibold text-text">{card.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{card.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeCard && (
              <motion.div
                role="dialog"
                aria-modal="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveCard(null)}
                className="fixed inset-0 z-[100] flex h-[100dvh] w-screen items-center justify-center bg-black/80 p-4 backdrop-blur-md"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onClick={(e) => e.stopPropagation()}
                  className="gradient-border w-full max-w-xl rounded-3xl bg-surface p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-medium tracking-[0.18em] text-accent uppercase">
                      {activeCard.tag}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveCard(null)}
                      aria-label="Close lightbox"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-stroke bg-bg text-muted hover:text-text"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <ExplorationVisual type={activeCard.visualType} />
                  <h3 className="mt-5 text-xl font-semibold text-text">{activeCard.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{activeCard.description}</p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
