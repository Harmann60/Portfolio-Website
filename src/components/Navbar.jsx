import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Command, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onOpenCommand, interactive3D, onToggle3D }) {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = NAV_ITEMS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 160) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveSection(offsets[0].id);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-0 right-0 z-40 flex justify-center px-4"
    >
      <nav
        className={`flex items-center gap-2 rounded-full border px-3 py-2 transition-all duration-300 ${
          scrolled
            ? 'border-white/15 bg-zinc-950/80 shadow-2xl shadow-indigo-500/10 backdrop-blur-xl'
            : 'border-white/10 bg-zinc-950/50 backdrop-blur-md'
        }`}
      >
        <a
          href="#hero"
          className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold tracking-tight text-white transition hover:text-indigo-300"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8]" />
          <span className="font-display">{PORTFOLIO_DATA.name}</span>
        </a>

        <div className="hidden items-center gap-1 sm:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white/10 border border-white/10"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="h-4 w-px bg-white/10 hidden sm:block" />

        <button
          type="button"
          onClick={onToggle3D}
          title={interactive3D ? 'Pause 3D mouse tracking' : 'Enable 3D mouse tracking'}
          className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium transition ${
            interactive3D
              ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-400/30'
              : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span className="hidden md:inline">3D</span>
        </button>

        <button
          type="button"
          onClick={onOpenCommand}
          className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
        >
          <Command className="h-3.5 w-3.5" />
          <span className="hidden sm:inline font-mono text-[11px] text-zinc-400">K</span>
        </button>
      </nav>
    </motion.header>
  );
}
