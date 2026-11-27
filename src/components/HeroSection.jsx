import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Github, Mail, Mountain } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroSection({ onNavigate }) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 pb-28 sm:px-10 lg:px-16"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Status / Eyebrow */}
          <motion.div variants={itemVariants} className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PORTFOLIO_DATA.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-widest text-sky-300/80">
              <Mountain className="h-3.5 w-3.5" />
              {PORTFOLIO_DATA.hero.eyebrow}
            </span>
          </motion.div>

          {/* Bold Editorial Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl leading-[0.98] font-extrabold tracking-tight text-white sm:text-7xl lg:text-[5.25rem]"
          >
            {PORTFOLIO_DATA.hero.headlineLine1}
            <br />
            <span className="text-slate-400">{PORTFOLIO_DATA.hero.headlineLine2} </span>
            <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
              {PORTFOLIO_DATA.hero.headlineAccent}
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="mt-7 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
          >
            {PORTFOLIO_DATA.hero.description}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="mt-10 flex flex-wrap items-center gap-4">
            <motion.a
              href="#projects"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('#projects');
                }
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_32px_rgba(56,189,248,0.32)] transition hover:bg-sky-50"
            >
              <span>Explore Summit Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </motion.a>

            <motion.a
              href="#contact"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('#contact');
                }
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:border-white/30 hover:bg-white/10"
            >
              <Mail className="h-4 w-4 text-sky-300" />
              <span>Basecamp Radio</span>
            </motion.a>

            <motion.a
              href={PORTFOLIO_DATA.socials.github}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-3.5 text-sm font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span className="hidden sm:inline">GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
            </motion.a>
          </motion.div>

          {/* Interactive hint */}
          <motion.div
            variants={itemVariants}
            className="mt-16 flex items-center gap-3 font-mono text-xs text-slate-400"
          >
            <span className="inline-block h-px w-8 bg-sky-400/50" />
            <span>Scroll with Lenis or move cursor to glide across the 3D alpine ridges</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Layered Foreground Mountain Silhouette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 240"
          fill="none"
          preserveAspectRatio="none"
          className="h-28 w-full sm:h-40 lg:h-48"
        >
          <path
            d="M0 240L0 170L160 110L310 165L520 75L710 155L920 55L1140 145L1310 95L1440 140V240H0Z"
            fill="rgba(15, 23, 42, 0.55)"
          />
          <path
            d="M0 240L0 195L210 135L420 190L640 105L860 180L1060 90L1280 175L1440 130V240H0Z"
            fill="rgba(6, 9, 15, 0.9)"
          />
        </svg>
      </div>
    </section>
  );
}
