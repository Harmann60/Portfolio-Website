import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Copy, Github, Search, Sparkles, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export default function CommandPalette({
  isOpen,
  onClose,
  onToggle3D,
  interactive3D,
  onNavigate,
}) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  const jumpTo = (id) => {
    onClose();
    if (onNavigate) {
      onNavigate(`#${id}`);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const actions = [
    { id: 'hero', label: 'Go to Summit (Home)', group: 'Navigate', run: () => jumpTo('hero') },
    { id: 'about', label: 'Go to Basecamp & Bento Grid', group: 'Navigate', run: () => jumpTo('about') },
    { id: 'projects', label: 'Go to Summit Works (Projects)', group: 'Navigate', run: () => jumpTo('projects') },
    { id: 'experience', label: 'Go to The Ascent (Experience)', group: 'Navigate', run: () => jumpTo('experience') },
    { id: 'contact', label: 'Go to Basecamp Radio (Contact)', group: 'Navigate', run: () => jumpTo('contact') },
    {
      id: 'copy-email',
      label: copied ? 'Email Copied!' : `Copy Email (${PORTFOLIO_DATA.email})`,
      group: 'Actions',
      icon: Copy,
      run: async () => {
        try {
          await navigator.clipboard.writeText(PORTFOLIO_DATA.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          // ignore
        }
      },
    },
    {
      id: 'toggle-3d',
      label: interactive3D ? 'Pause 3D Mouse Tracking' : 'Enable 3D Mouse Tracking',
      group: 'Actions',
      icon: Sparkles,
      run: () => {
        onToggle3D();
        onClose();
      },
    },
    {
      id: 'github',
      label: 'Open GitHub Profile',
      group: 'Links',
      icon: Github,
      run: () => {
        window.open(PORTFOLIO_DATA.socials.github, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or section..."
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-6 text-center text-xs text-slate-500">No matching commands.</p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon || ArrowRight;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm text-slate-200 transition hover:bg-white/10 hover:text-white"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-sky-400" />
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">{item.group}</span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
