import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flag, Mountain } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const WAYPOINTS = [
  { id: 'hero', label: 'Basecamp', alt: '2,100m', pct: 0 },
  { id: 'about', label: 'Timberline', alt: '4,200m', pct: 25 },
  { id: 'projects', label: 'High Ridge', alt: '6,400m', pct: 55 },
  { id: 'experience', label: 'Icefall', alt: '7,600m', pct: 78 },
  { id: 'contact', label: 'Summit', alt: '8,848m', pct: 100 },
];

export default function ElevationTracker({ onNavigate }) {
  const [altitude, setAltitude] = useState(2100);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const p = Math.min(Math.max(self.progress, 0), 1);
        setProgress(p);
        setAltitude(Math.round(2100 + p * (8848 - 2100)));
      },
    });

    return () => trigger.kill();
  }, []);

  const activeStage =
    progress < 0.2
      ? 'Basecamp'
      : progress < 0.45
        ? 'Timberline'
        : progress < 0.7
          ? 'High Ridge'
          : progress < 0.9
            ? 'Icefall'
            : 'Summit';

  return (
    <aside
      aria-label="Mountain climb elevation tracker"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {/* Live Altimeter Readout */}
      <div className="rounded-2xl border border-white/10 bg-slate-950/75 px-3.5 py-2.5 text-right backdrop-blur-xl">
        <div className="flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-widest text-sky-400">
          {progress >= 0.95 ? <Flag className="h-3 w-3 text-emerald-400" /> : <Mountain className="h-3 w-3" />}
          <span>{activeStage}</span>
        </div>
        <div className="mt-0.5 font-mono text-base font-bold text-white">
          {altitude.toLocaleString()}
          <span className="ml-0.5 text-xs text-slate-400">m</span>
        </div>
      </div>

      {/* Vertical Climb Track */}
      <div className="relative flex h-56 w-10 justify-end pr-3">
        {/* Track rail */}
        <div className="relative h-full w-[2px] rounded-full bg-white/10">
          {/* Climbed fill (bottom to top so it feels like ascending!) */}
          <div
            className="absolute bottom-0 left-0 right-0 rounded-full bg-gradient-to-t from-sky-500 via-cyan-300 to-emerald-300"
            style={{ height: `${Math.max(progress * 100, 4)}%` }}
          />
          {/* Glowing climber marker */}
          <div
            className="absolute left-1/2 h-3 w-3 -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-white bg-sky-400 shadow-[0_0_12px_#38bdf8]"
            style={{ bottom: `${progress * 100}%` }}
          />
        </div>

        {/* Waypoint dots */}
        <div className="absolute inset-y-0 right-6 flex flex-col-reverse justify-between py-0.5">
          {WAYPOINTS.map((wp) => (
            <button
              key={wp.id}
              type="button"
              onClick={() => onNavigate && onNavigate(`#${wp.id}`)}
              title={`${wp.label} (${wp.alt})`}
              className="group flex items-center gap-2 text-right"
            >
              <span className="pointer-events-none rounded bg-slate-900/90 px-1.5 py-0.5 font-mono text-[10px] text-slate-300 opacity-0 transition group-hover:opacity-100">
                {wp.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
