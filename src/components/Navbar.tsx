import { useEffect, useRef, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

interface NavbarProps {
  onOpenPalette?: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'education', label: 'Education' },
  { id: 'github', label: 'GitHub' },
] as const;

export function Navbar({ onOpenPalette }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lockUntilRef = useRef<number>(0);

  useEffect(() => {
    const sectionIds = [...NAV_ITEMS.map((item) => item.id), 'contact'];
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      setScrolled(window.scrollY > 24);

      if (Date.now() < lockUntilRef.current) return;

      // If near the very bottom of the page, highlight the last reachable nav/contact section
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection('contact');
        return;
      }

      const offset = Math.min(280, Math.round(window.innerHeight * 0.35));
      let current: string = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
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

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
    lockUntilRef.current = Date.now() + 850;
    const el = document.getElementById(id);
    if (el) {
      const targetTop = id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-40 flex justify-center px-4">
      <nav
        aria-label="Primary navigation"
        className={`w-full max-w-5xl rounded-full transition-all duration-300 ${
          scrolled
            ? 'glass-panel shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
            : 'bg-surface/65 backdrop-blur-md border border-stroke/80'
        }`}
      >
        <div className="flex items-center justify-between px-3 py-2 sm:px-4">
          {/* Left: Circular gradient logo with initials MN */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full"
            aria-label="Matthews Nickle A — Home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-accent-gradient p-[1.5px]">
              <span className="flex h-full w-full items-center justify-center rounded-full bg-bg text-xs font-semibold tracking-wider text-text group-hover:bg-surface transition-colors">
                {PROFILE.initials}
              </span>
            </span>
          </a>

          {/* Middle: Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`relative rounded-full px-2.5 lg:px-3 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                      isActive ? 'text-text' : 'text-muted hover:text-text'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/10"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Quick Jump + Contact button + mobile toggle */}
          <div className="flex items-center gap-2">
            {onOpenPalette && (
              <button
                type="button"
                onClick={onOpenPalette}
                aria-label="Open quick jump menu (Ctrl+K)"
                className="inline-flex items-center gap-1.5 rounded-full border border-stroke bg-bg/75 px-3 py-1.5 text-[11px] font-medium text-muted hover:border-accent/50 hover:text-text transition-colors"
              >
                <Search className="h-3.5 w-3.5 text-accent" />
                <span className="hidden sm:inline">Quick Jump</span>
                <kbd className="hidden md:inline-block rounded bg-surface px-1.5 py-0.5 font-mono text-[9px] text-accent border border-stroke">
                  Ctrl K
                </kbd>
              </button>
            )}

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="hidden sm:inline-flex items-center rounded-full bg-accent-gradient px-4 py-1.5 text-xs font-semibold text-[#0A0A0A] shadow-sm transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stroke bg-surface text-text md:hidden hover:border-accent/50 transition-colors"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-stroke md:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-3">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      activeSection === item.id
                        ? 'bg-white/[0.08] text-text'
                        : 'text-muted hover:bg-white/[0.04] hover:text-text'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('contact');
                  }}
                  className="mt-1 inline-flex items-center justify-center rounded-xl bg-accent-gradient px-4 py-2.5 text-sm font-semibold text-[#0A0A0A]"
                >
                  Contact Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
