import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useScroll, useSpring } from 'framer-motion';
import MountainClimbScene from './components/MountainClimbScene';
import ElevationTracker from './components/ElevationTracker';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BentoAboutSection from './components/BentoAboutSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import CommandPalette from './components/CommandPalette';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const lenisRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Sync Lenis smooth scroll with GSAP ScrollTrigger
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

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTarget = useCallback((target) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.35 });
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

      {/* Subtle grain overlay */}
      <div aria-hidden="true" className="noise-overlay pointer-events-none fixed inset-0 z-[1]" />

      {/* GSAP ScrollTrigger Multi-Layer Mountain Climb Scene */}
      <MountainClimbScene />

      {/* Live Altimeter / Climb Progress HUD */}
      <ElevationTracker onNavigate={scrollToTarget} />

      {/* Floating Glass Navbar */}
      <Navbar
        onOpenCommand={() => setCommandOpen(true)}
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
        onNavigate={scrollToTarget}
      />
    </div>
  );
}
