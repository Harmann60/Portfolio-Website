import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolio';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-xs tracking-widest text-indigo-400 uppercase">
            03 // Journey
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Experience &amp; Craft
          </h2>
        </motion.div>

        <div className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-10">
          {PORTFOLIO_DATA.experience.map((item, index) => (
            <motion.div
              key={item.period}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="group relative rounded-3xl border border-white/10 bg-zinc-900/50 p-6 backdrop-blur-xl transition-colors hover:border-indigo-400/30 sm:p-8"
            >
              {/* Timeline node */}
              <span className="absolute top-8 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-indigo-400 bg-zinc-950 sm:-left-[47px]">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 transition-transform group-hover:scale-150" />
              </span>

              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {item.role}
                </h3>
                <span className="w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-indigo-300">
                  {item.period}
                </span>
              </div>

              <p className="mt-1 font-mono text-xs text-zinc-400">{item.company}</p>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                {item.summary}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
