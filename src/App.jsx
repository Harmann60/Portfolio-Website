import { useEffect, useState } from 'react';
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

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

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
    <div className="relative min-h-screen overflow-x-hidden bg-[#050508] text-zinc-100">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-indigo-500 via-sky-400 to-purple-500"
      />

      {/* Ambient radial gradient glow + subtle grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(99,102,241,0.14),_transparent_50%),radial-gradient(ellipse_at_bottom_left,_rgba(56,189,248,0.09),_transparent_50%)]"
      />
      <div aria-hidden="true" className="noise-overlay pointer-events-none fixed inset-0 z-0" />

      {/* Interactive Three.js 3D Scene */}
      <Hero3DCanvas interactive={interactive3D} />

      {/* Floating Glass Navbar */}
      <Navbar
        onOpenCommand={() => setCommandOpen(true)}
        interactive3D={interactive3D}
        onToggle3D={() => setInteractive3D((v) => !v)}
      />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection />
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
      />
    </div>
  );
}
