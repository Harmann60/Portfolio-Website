import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { motion, useScroll, useSpring } from 'framer-motion';
import Hero3DCanvas from './components/Hero3DCanvas';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BentoAboutSection from './components/BentoAboutSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import CommandPalette from './components/CommandPalette';

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [interactive3D, setInteractive3D] = useState(true);
  const lenisRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Initialize Lenis smooth scrolling
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTarget = useCallback((target) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.3 });
    } else {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#06090f] text-slate-100">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400"
      />

      {/* Alpine Aurora + Midnight Mist Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(56,189,248,0.14),_transparent_50%),radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.08),_transparent_45%)]"
      />
      <div aria-hidden="true" className="noise-overlay pointer-events-none fixed inset-0 z-0" />

      {/* Interactive 3D Alpine Mountain Range */}
      <Hero3DCanvas interactive={interactive3D} />

      {/* Floating Glass Navbar */}
      <Navbar
        onOpenCommand={() => setCommandOpen(true)}
        interactive3D={interactive3D}
        onToggle3D={() => setInteractive3D((v) => !v)}
        onNavigate={scrollToTarget}
      />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection onNavigate={scrollToTarget} />
        <BentoAboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      {/* Cmd+K Quick Command Palette */}
      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        interactive3D={interactive3D}
        onToggle3D={() => setInteractive3D((v) => !v)}
        onNavigate={scrollToTarget}
      />
    </div>
  );
}
