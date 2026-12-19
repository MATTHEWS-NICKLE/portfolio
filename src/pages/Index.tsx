import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { TechMarquee } from '../components/TechMarquee';

const AmbientCursor = lazy(() =>
  import('../components/AmbientCursor').then((m) => ({ default: m.AmbientCursor })),
);
const SectionRail = lazy(() =>
  import('../components/SectionRail').then((m) => ({ default: m.SectionRail })),
);
const About = lazy(() => import('../components/About').then((m) => ({ default: m.About })));
const Skills = lazy(() => import('../components/Skills').then((m) => ({ default: m.Skills })));
const Projects = lazy(() => import('../components/Projects').then((m) => ({ default: m.Projects })));
const Journey = lazy(() => import('../components/Journey').then((m) => ({ default: m.Journey })));
const Explorations = lazy(() =>
  import('../components/Explorations').then((m) => ({ default: m.Explorations })),
);
const Education = lazy(() =>
  import('../components/Education').then((m) => ({ default: m.Education })),
);
const GitHubProfile = lazy(() =>
  import('../components/GitHubProfile').then((m) => ({ default: m.GitHubProfile })),
);
const Contact = lazy(() => import('../components/Contact').then((m) => ({ default: m.Contact })));
const Footer = lazy(() => import('../components/Footer').then((m) => ({ default: m.Footer })));
const PortfolioAssistant = lazy(() =>
  import('../components/PortfolioAssistant').then((m) => ({ default: m.PortfolioAssistant })),
);
const CommandPalette = lazy(() =>
  import('../components/CommandPalette').then((m) => ({ default: m.CommandPalette })),
);

export function Index() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Top scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-accent-gradient"
      />

      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      <main>
        <Hero ready />
        <TechMarquee />

        <Suspense fallback={<div className="h-32" />}>
          <div className="section-auto">
            <About />
          </div>
          <div className="section-auto">
            <Skills />
          </div>
          <div className="section-auto">
            <Projects />
          </div>
          <div className="section-auto">
            <Journey />
          </div>
          <div className="section-auto">
            <Explorations />
          </div>
          <div className="section-auto">
            <Education />
          </div>
          <div className="section-auto">
            <GitHubProfile />
          </div>
          <div className="section-auto">
            <Contact />
          </div>
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
        <AmbientCursor />
        <SectionRail />
        <PortfolioAssistant />
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      </Suspense>
    </div>
  );
}
