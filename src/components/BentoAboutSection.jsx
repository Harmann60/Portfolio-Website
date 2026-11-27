import { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Clock, Compass, Cpu, Layers, MapPin, Zap } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { PORTFOLIO_DATA } from '../data/portfolio';

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1100;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * value);
      setCount(start);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-display text-4xl font-extrabold text-white sm:text-5xl">
      {count}
      <span className="text-indigo-400">{suffix}</span>
    </span>
  );
}

function LiveClock({ timezone }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setTime(new Date().toLocaleTimeString());
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [timezone]);

  return <span className="font-mono text-lg font-semibold text-white">{time}</span>;
}

export default function BentoAboutSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', ...new Set(PORTFOLIO_DATA.techStack.map((t) => t.category))];

  return (
    <section id="about" className="relative z-10 px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs tracking-widest text-sky-400 uppercase">
              01 // Basecamp &amp; Capabilities
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Crafted for high altitude.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-400">
            A quick snapshot of how I think, what I build with, and where I focus my energy.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {/* Card 1: Bio (Span 4) */}
          <SpotlightCard
            className="md:col-span-4 p-7 sm:p-9"
            spotlightColor="rgba(129, 140, 248, 0.2)"
          >
            <div className="flex h-full flex-col justify-between gap-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-300">
                  <Zap className="h-3.5 w-3.5 text-indigo-400" />
                  {PORTFOLIO_DATA.role}
                </span>
                <span className="font-mono text-xs text-zinc-500">{PORTFOLIO_DATA.handle}</span>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                  {PORTFOLIO_DATA.bento.bioTitle}
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {PORTFOLIO_DATA.bento.bioDescription}
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: Location & Live Clock (Span 2) */}
          <SpotlightCard
            className="md:col-span-2 p-7"
            spotlightColor="rgba(56, 189, 248, 0.2)"
            delay={0.08}
          >
            <div className="flex h-full flex-col justify-between gap-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300">
                  <MapPin className="h-4 w-4" />
                  {PORTFOLIO_DATA.location}
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
              </div>

              <div className="my-2 flex items-center justify-center">
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-sky-400/25 bg-sky-500/5">
                  <div className="absolute inset-2 animate-spin rounded-full border border-dashed border-sky-400/30 [animation-duration:18s]" />
                  <Clock className="h-7 w-7 text-sky-300" />
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Local Time
                </p>
                <LiveClock timezone={PORTFOLIO_DATA.timezone} />
              </div>
            </div>
          </SpotlightCard>

          {/* Card 3: Stats (Span 2) */}
          <SpotlightCard
            className="md:col-span-2 p-7"
            spotlightColor="rgba(52, 211, 153, 0.18)"
            delay={0.12}
          >
            <div className="flex h-full flex-col justify-between gap-6">
              <div className="flex items-center gap-2 font-mono text-xs text-emerald-300">
                <Cpu className="h-4 w-4" />
                <span>TELEMETRY</span>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 md:grid-cols-1">
                {PORTFOLIO_DATA.bento.stats.map((stat) => (
                  <div key={stat.label} className="flex items-baseline justify-between border-b border-white/5 pb-3 last:border-none last:pb-0">
                    <span className="text-xs text-zinc-400">{stat.label}</span>
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Card 4: Tech Stack Interactive + Marquee (Span 4) */}
          <SpotlightCard
            className="md:col-span-4 p-7 sm:p-8"
            spotlightColor="rgba(192, 132, 252, 0.18)"
            delay={0.16}
          >
            <div className="flex h-full flex-col justify-between gap-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-mono text-xs text-purple-300">
                  <Layers className="h-4 w-4" />
                  <span>TECH STACK</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                        activeCategory === cat
                          ? 'bg-purple-500/25 text-purple-200 border border-purple-400/40'
                          : 'bg-white/5 text-zinc-400 border border-white/5 hover:text-zinc-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filterable interactive pills */}
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_DATA.techStack.map((tech) => {
                  const highlighted =
                    activeCategory === 'All' || tech.category === activeCategory;
                  return (
                    <span
                      key={tech.name}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all duration-300 ${
                        highlighted
                          ? 'border-white/15 bg-white/10 text-white shadow-sm'
                          : 'border-white/5 bg-white/[0.02] text-zinc-600 opacity-50'
                      }`}
                    >
                      {tech.name}
                    </span>
                  );
                })}
              </div>

              {/* Infinite Marquee Strip */}
              <div className="relative overflow-hidden rounded-xl border border-white/5 bg-black/30 py-2.5">
                <div className="animate-marquee gap-6 px-4 font-mono text-[11px] text-zinc-400">
                  {[...PORTFOLIO_DATA.techStack, ...PORTFOLIO_DATA.techStack].map((t, idx) => (
                    <span key={`${t.name}-${idx}`} className="flex items-center gap-2 whitespace-nowrap">
                      <span className="h-1 w-1 rounded-full bg-indigo-400" />
                      {t.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 5: Currently Exploring (Span 2) */}
          <SpotlightCard
            className="md:col-span-2 p-7"
            spotlightColor="rgba(251, 191, 36, 0.16)"
            delay={0.2}
          >
            <div className="flex items-center gap-2 font-mono text-xs text-amber-300">
              <Compass className="h-4 w-4" />
              <span>CURRENTLY EXPLORING</span>
            </div>
            <ul className="mt-5 space-y-3">
              {PORTFOLIO_DATA.bento.currentlyExploring.map((topic) => (
                <li
                  key={topic}
                  className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-3.5 py-2.5 text-sm text-zinc-200"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  {topic}
                </li>
              ))}
            </ul>
          </SpotlightCard>

          {/* Card 6: Engineering Principles (Span 4) */}
          <SpotlightCard
            className="md:col-span-4 p-7 sm:p-8"
            spotlightColor="rgba(129, 140, 248, 0.18)"
            delay={0.24}
          >
            <div className="font-mono text-xs text-indigo-300">DESIGN &amp; ENGINEERING PRINCIPLES</div>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PORTFOLIO_DATA.bento.principles.map((p, i) => (
                <div
                  key={p.title}
                  className="rounded-2xl border border-white/10 bg-black/25 p-4 transition hover:border-indigo-400/30"
                >
                  <span className="font-mono text-[11px] text-indigo-400">0{i + 1}</span>
                  <h4 className="mt-2 font-display text-base font-bold text-white">{p.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{p.detail}</p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
