import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { ensureGsapRegistered, gsap } from '../animations/gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { NeuralBackdrop } from './NeuralBackdrop';

interface HeroProps {
  ready: boolean;
}

const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.links.email)}&su=${encodeURIComponent('Portfolio Inquiry — Matthews Nickle A')}`;

export function Hero({ ready }: HeroProps) {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLElement | null>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Defer background video hydration until after initial paint so landing is instant
    const timer = window.setTimeout(() => setVideoReady(true), 450);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  useEffect(() => {
    if (!ready || reducedMotion || !rootRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-name', { opacity: 0, y: 16, duration: 0.45 })
        .from('.hero-role', { opacity: 0, y: 12, duration: 0.38 }, '-=0.28')
        .from('.hero-desc', { opacity: 0, y: 12, duration: 0.38 }, '-=0.26')
        .from('.hero-cta-row', { opacity: 0, y: 12, duration: 0.38 }, '-=0.24')
        .from('.hero-social', { opacity: 0, y: 10, stagger: 0.04, duration: 0.32 }, '-=0.22')
        .from('.hero-portrait', { opacity: 0, scale: 0.96, duration: 0.55 }, '-=0.45');

      if (scrollIndicatorRef.current) {
        gsap.to(scrollIndicatorRef.current, {
          y: 6,
          duration: 1.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [ready, reducedMotion]);

  // Subtle 3D perspective tilt on portrait stage for desktop
  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isMobile || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    stageRef.current.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  };

  const handleStageLeave = () => {
    if (!stageRef.current) return;
    stageRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };

  const showVideo = !reducedMotion && !isMobile && videoReady;

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden pt-24 pb-16 px-4 sm:px-6 lg:px-10"
    >
      {/* Background: Cinematic video + interactive neural constellation + dark readability overlay */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {showVideo ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            aria-hidden="true"
            className="h-full w-full object-cover opacity-25 scale-105"
          >
            <source src={PROFILE.links.heroVideo} type="video/mp4" />
          </video>
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_top_right,rgba(78,133,191,0.2),transparent_60%)]" />
        )}

        <div className="absolute inset-0 bg-tech-grid opacity-55" />
        <NeuralBackdrop />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/85 via-bg/55 to-bg" />
        <div className="absolute right-[10%] top-[42%] h-[460px] w-[460px] -translate-y-1/2 rounded-full bg-accent/15 blur-[140px]" />
      </div>

      {/* Full-width Split Landing Layout */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left Side: Name (mixed white/blue), Role, Details, Explore My Work & Resume */}
        <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="hero-name font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.08]">
            <span className="text-text">MATTHEWS </span>
            <span className="text-accent-gradient">NICKLE A</span>
          </h1>
          <div className="hero-name mt-3 h-[2px] w-20 rounded-full bg-accent-gradient opacity-80" />

          <div className="hero-role mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-sm sm:text-base text-text/90 font-medium">
            <span>{PROFILE.title}</span>
            <span className="text-muted hidden sm:inline">·</span>
            <div className="relative inline-flex h-7 min-w-[205px] items-center justify-center overflow-hidden rounded-full border border-stroke bg-surface/80 px-3 text-xs sm:text-sm text-accent">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.roles[roleIndex]}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="whitespace-nowrap font-medium"
                >
                  {PROFILE.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="hero-desc mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-muted">
            {PROFILE.heroDescription}
          </p>

          {/* Pixel-aligned Primary CTAs */}
          <div className="hero-cta-row mt-7 grid w-full max-w-[430px] grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-accent-gradient px-6 text-sm font-semibold leading-none text-[#0A0A0A] shadow-[0_0_24px_rgba(137,170,204,0.22)] transition-opacity hover:opacity-95"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={PROFILE.links.resumePdf}
              download="Matthews_Nickle_Resume.pdf"
              className="group flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-accent/45 bg-surface/85 px-6 text-sm font-semibold leading-none text-text backdrop-blur-md transition-colors hover:border-accent hover:bg-surface"
            >
              <Download className="h-4 w-4 shrink-0 text-accent" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="hero-social inline-flex items-center gap-2 rounded-full border border-stroke bg-surface/70 px-4 py-2 text-xs text-muted transition-colors hover:border-accent/50 hover:text-text"
            >
              <Github className="h-3.5 w-3.5 text-accent" />
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="hero-social inline-flex items-center gap-2 rounded-full border border-stroke bg-surface/70 px-4 py-2 text-xs text-muted transition-colors hover:border-accent/50 hover:text-text"
            >
              <Linkedin className="h-3.5 w-3.5 text-accent" />
              LinkedIn
            </a>
            <a
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email Matthews Nickle A"
              className="hero-social inline-flex items-center gap-2 rounded-full border border-stroke bg-surface/70 px-4 py-2 text-xs text-muted transition-colors hover:border-accent/50 hover:text-text"
            >
              <Mail className="h-3.5 w-3.5 text-accent" />
              Email Me
            </a>
          </div>
        </div>

        {/* Right Side: Interactive Architectural Blueprint Stage + Crystal-Clear Portrait Cutout */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
          style={{ transition: 'transform 0.25s ease-out' }}
          className="hero-portrait order-1 lg:order-2 lg:col-span-6 relative flex items-end justify-center"
        >
          {/* Architectural corner brackets & tech HUD frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 inset-y-4 sm:inset-x-12 sm:inset-y-6 rounded-3xl border border-white/[0.05] bg-scanlines"
          >
            <span className="absolute -left-px -top-px h-5 w-5 rounded-tl-3xl border-l-2 border-t-2 border-accent/70" />
            <span className="absolute -right-px -top-px h-5 w-5 rounded-tr-3xl border-r-2 border-t-2 border-accent/70" />
            <span className="absolute -bottom-px -left-px h-5 w-5 rounded-bl-3xl border-b-2 border-l-2 border-accent/70" />
            <span className="absolute -bottom-px -right-px h-5 w-5 rounded-br-3xl border-b-2 border-r-2 border-accent/70" />
            <span className="absolute top-3 left-4 font-mono text-[9px] tracking-[0.22em] text-accent/75 uppercase">
              SYS // AI · ML · SDE
            </span>
          </div>

          {/* Rotating subtle dashed orbital ring behind subject */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[310px] w-[310px] sm:h-[400px] sm:w-[400px] lg:h-[460px] lg:w-[460px] rounded-full border border-dashed border-accent/25 animate-spin-slow"
          />

          {/* Steel-blue atmospheric rim aura strictly behind person */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/2 h-72 w-72 sm:h-96 sm:w-96 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(137,170,204,0.34)_0%,rgba(78,133,191,0.14)_48%,transparent_75%)] blur-2xl"
          />

          <img
            src={PROFILE.links.profileImage}
            alt="Matthews Nickle A"
            fetchPriority="high"
            decoding="async"
            className="relative z-10 h-[320px] sm:h-[410px] lg:h-[520px] xl:h-[560px] w-auto object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.85)] select-none"
          />
        </div>
      </div>

      {/* Bottom-center scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted/75"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 text-accent" />
      </div>
    </section>
  );
}
