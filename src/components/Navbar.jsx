import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Command, Mountain, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'hero', label: 'Summit' },
  { id: 'about', label: 'Basecamp' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Ascent' },
  { id: 'contact', label: 'Radio' },
];

export default function Navbar({ onOpenCommand, interactive3D, onToggle3D, onNavigate }) {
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

  const handleLinkClick = (e, id) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(`#${id}`);
    }
  };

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
            ? 'border-white/15 bg-slate-950/80 shadow-2xl shadow-sky-500/10 backdrop-blur-xl'
            : 'border-white/10 bg-slate-950/50 backdrop-blur-md'
        }`}
      >
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold tracking-tight text-white transition hover:text-sky-300"
        >
          <Mountain className="h-4 w-4 text-sky-400" />
          <span className="font-display">{PORTFOLIO_DATA.name}</span>
        </a>

        <div className="hidden items-center gap-1 sm:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-sky-400/20 bg-sky-400/10"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="hidden h-4 w-px bg-white/10 sm:block" />

        <button
          type="button"
          onClick={onToggle3D}
          title={interactive3D ? 'Pause 3D mouse tracking' : 'Enable 3D mouse tracking'}
          className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium transition ${
            interactive3D
              ? 'border border-sky-400/30 bg-sky-500/15 text-sky-300'
              : 'border border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span className="hidden md:inline">3D</span>
        </button>

        <button
          type="button"
          onClick={onOpenCommand}
          className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
        >
          <Command className="h-3.5 w-3.5" />
          <span className="hidden font-mono text-[11px] text-slate-400 sm:inline">K</span>
        </button>
      </nav>
    </motion.header>
  );
}
