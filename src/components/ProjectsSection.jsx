import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Sparkles, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

function TiltProjectCard({ project, index, onSelect }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 8,
      rotateY: x * 8,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 0.18s ease-out',
      }}
      onClick={() => onSelect(project)}
      className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/60 p-7 backdrop-blur-xl transition-colors hover:border-white/25"
    >
      {/* Ambient gradient backdrop */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-40 transition-opacity duration-500 group-hover:opacity-80`}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 font-mono text-[11px] text-zinc-200">
            {project.category}
          </span>
          <span className="font-mono text-xs text-zinc-400">{project.year}</span>
        </div>

        <h3 className="font-display mt-6 text-2xl font-bold text-white transition-colors group-hover:text-indigo-200 sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300/90">{project.tagline}</p>
      </div>

      <div className="relative z-10 mt-8">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-medium text-zinc-300">
          <span className="inline-flex items-center gap-1.5 text-indigo-300 group-hover:underline">
            <Sparkles className="h-3.5 w-3.5" />
            View Case Study
          </span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const categories = ['All', ...new Set(PORTFOLIO_DATA.projects.map((p) => p.category))];
  const filteredProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="relative z-10 px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-widest text-indigo-400 uppercase">
              02 // Selected Work
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Featured Projects
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-indigo-400/40 bg-indigo-500/20"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setActiveProject}
            />
          ))}
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 p-7 shadow-2xl sm:p-9"
            >
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${activeProject.gradient} opacity-60`}
              />

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 z-20 rounded-full border border-white/10 bg-black/50 p-2 text-zinc-300 transition hover:border-white/30 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative z-10">
                <div className="flex items-center gap-3 font-mono text-xs text-indigo-300">
                  <span>{activeProject.category}</span>
                  <span>•</span>
                  <span>{activeProject.year}</span>
                </div>

                <h3 className="font-display mt-3 text-3xl font-bold text-white">
                  {activeProject.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {activeProject.description}
                </p>

                <div className="mt-6">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Key Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                  >
                    <Github className="h-4 w-4" />
                    Source Code
                  </a>
                  <a
                    href={activeProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-indigo-50"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Preview
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
