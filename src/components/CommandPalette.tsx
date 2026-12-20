import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Compass,
  Download,
  FileCode2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Search,
  Trophy,
  User,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface PaletteItem {
  id: string;
  label: string;
  hint: string;
  group: 'Navigate' | 'Projects' | 'Actions';
  icon: typeof Compass;
  href?: string;
  external?: boolean;
  download?: boolean;
}

const GMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.links.email)}&su=${encodeURIComponent('Portfolio Inquiry — Matthews Nickle A')}`;

const ITEMS: PaletteItem[] = [
  { id: 'nav-home', label: 'Home', hint: 'Landing & Overview', group: 'Navigate', icon: Compass, href: '#home' },
  { id: 'nav-about', label: 'Beyond the Code', hint: 'Introduction & Snapshot', group: 'Navigate', icon: User, href: '#about' },
  { id: 'nav-skills', label: 'Technical Skills', hint: 'Python, Java, AI/ML, FastAPI, React', group: 'Navigate', icon: Code2, href: '#skills' },
  { id: 'nav-projects', label: 'Featured Projects', hint: 'PulseOps, DocPriv, H.I.R.E., AI Career Copilot', group: 'Navigate', icon: FileCode2, href: '#projects' },
  { id: 'nav-exp', label: 'Work Experience', hint: '8 Queens · AI & ML Intern (July 2026)', group: 'Navigate', icon: Briefcase, href: '#experience' },
  { id: 'nav-hack', label: 'Hackathons', hint: 'Smart India & MSME Hackathons', group: 'Navigate', icon: Trophy, href: '#hackathons' },
  { id: 'nav-edu', label: 'Education & Credentials', hint: 'CGPA 8.7 · NPTEL & Coursera Certificates', group: 'Navigate', icon: GraduationCap, href: '#education' },
  { id: 'nav-gh', label: 'GitHub & Open Source', hint: 'Live public repositories', group: 'Navigate', icon: Github, href: '#github' },
  ...PROJECTS.map((p) => ({
    id: `proj-${p.id}`,
    label: p.title,
    hint: p.accentLabel,
    group: 'Projects' as const,
    icon: FileCode2,
    href: p.githubUrl,
    external: true,
  })),
  {
    id: 'act-resume',
    label: 'Download Resume (PDF)',
    hint: 'Matthews_Nickle_Resume.pdf',
    group: 'Actions',
    icon: Download,
    href: PROFILE.links.resumePdf,
    download: true,
  },
  {
    id: 'act-email',
    label: 'Email Matthews',
    hint: PROFILE.links.email,
    group: 'Actions',
    icon: Mail,
    href: GMAIL_URL,
    external: true,
  },
  {
    id: 'act-linkedin',
    label: 'LinkedIn Profile',
    hint: 'Open in new tab',
    group: 'Actions',
    icon: Linkedin,
    href: PROFILE.links.linkedin,
    external: true,
  },
  {
    id: 'act-github',
    label: 'GitHub Profile',
    hint: 'github.com/MATTHEWS-NICKLE',
    group: 'Actions',
    icon: Github,
    href: PROFILE.links.github,
    external: true,
  },
];

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ITEMS;
    return ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const executeItem = (item: PaletteItem) => {
    onClose();
    if (!item.href) return;
    if (item.href.startsWith('#')) {
      const target = document.querySelector(item.href);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (item.download) {
      const a = document.createElement('a');
      a.href = item.href;
      a.download = 'Matthews_Nickle_Resume.pdf';
      a.click();
      return;
    }
    if (item.external) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        executeItem(filtered[activeIndex]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-[14vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="gradient-border w-full max-w-xl overflow-hidden rounded-2xl bg-surface/95 shadow-[0_24px_80px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            {/* Search Bar */}
            <div className="flex items-center gap-3 border-b border-stroke px-4 py-3.5 bg-bg/60">
              <Search className="h-4 w-4 shrink-0 text-accent" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Jump to projects, skills, experience, resume..."
                className="flex-1 bg-transparent text-sm text-text placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick jump"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-stroke bg-bg text-muted hover:text-text"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[340px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-xs text-muted">
                  No matching sections or actions found.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => executeItem(item)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        isSelected ? 'bg-accent/15 text-text' : 'text-muted hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                            isSelected
                              ? 'border-accent/50 bg-bg text-accent'
                              : 'border-stroke bg-bg/80 text-muted'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs sm:text-sm font-medium text-text">
                            {item.label}
                          </p>
                          <p className="truncate text-[11px] text-muted">{item.hint}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="hidden sm:inline font-mono text-[10px] tracking-wider text-muted/80 uppercase">
                          {item.group}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-accent/80" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-stroke bg-bg/70 px-4 py-2 text-[10px] font-mono text-muted">
              <span>↑↓ Navigate · ↵ Open</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
