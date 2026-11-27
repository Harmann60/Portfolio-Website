import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Github, Mail } from 'lucide-react';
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

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center px-6 pt-28 pb-20 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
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
            <span className="font-mono text-xs tracking-widest text-zinc-400">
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
            <span className="text-zinc-400">{PORTFOLIO_DATA.hero.headlineLine2} </span>
            <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
              {PORTFOLIO_DATA.hero.headlineAccent}
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="mt-7 max-w-xl text-base leading-relaxed text-zinc-300/90 sm:text-lg"
          >
            {PORTFOLIO_DATA.hero.description}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="mt-10 flex flex-wrap items-center gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_30px_rgba(129,140,248,0.35)] transition hover:bg-indigo-50"
            >
              <span>Explore Selected Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:border-white/30 hover:bg-white/10"
            >
              <Mail className="h-4 w-4 text-indigo-300" />
              <span>Let&apos;s Talk</span>
            </motion.a>

            <motion.a
              href={PORTFOLIO_DATA.socials.github}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-3.5 text-sm font-medium text-zinc-300 transition hover:border-white/25 hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span className="hidden sm:inline">GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
            </motion.a>
          </motion.div>

          {/* Interactive hint */}
          <motion.div
            variants={itemVariants}
            className="mt-16 flex items-center gap-3 font-mono text-xs text-zinc-500"
          >
            <span className="inline-block h-px w-8 bg-zinc-700" />
            <span>Move cursor or click anywhere to interact with the 3D field</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
