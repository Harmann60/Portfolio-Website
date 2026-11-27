import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function MountainClimbScene() {
  const rootRef = useRef(null);
  const skyGlowRef = useRef(null);
  const moonRef = useRef(null);
  const starsRef = useRef(null);
  const farPeaksRef = useRef(null);
  const midRidgesRef = useRef(null);
  const cloudLeftRef = useRef(null);
  const cloudRightRef = useRef(null);
  const foreRidgeRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const scrollConfig = {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.1,
      };

      // Sky alpenglow shifts from warm basecamp amber/indigo to crisp high-altitude aurora cyan
      gsap.to(skyGlowRef.current, {
        opacity: 0.95,
        yPercent: -15,
        scrollTrigger: scrollConfig,
      });

      // Moon / summit beacon ascends into the night sky as you climb
      gsap.fromTo(
        moonRef.current,
        { y: 120, scale: 0.85, opacity: 0.35 },
        { y: -90, scale: 1.15, opacity: 0.9, scrollTrigger: scrollConfig }
      );

      // Stars become brighter at higher altitude
      gsap.fromTo(
        starsRef.current,
        { opacity: 0.25, y: 20 },
        { opacity: 0.85, y: -60, scrollTrigger: scrollConfig }
      );

      // Far snow-capped peaks (slowest parallax — monumental distance)
      gsap.fromTo(
        farPeaksRef.current,
        { yPercent: 8, scale: 1 },
        { yPercent: -14, scale: 1.07, scrollTrigger: scrollConfig }
      );

      // Mid-range jagged ridges
      gsap.fromTo(
        midRidgesRef.current,
        { yPercent: 14 },
        { yPercent: -26, scrollTrigger: scrollConfig }
      );

      // Drifting cloud/mist banks passing by mid-climb
      gsap.fromTo(
        cloudLeftRef.current,
        { xPercent: -18, yPercent: 25, opacity: 0.15 },
        { xPercent: 18, yPercent: -35, opacity: 0.45, scrollTrigger: scrollConfig }
      );
      gsap.fromTo(
        cloudRightRef.current,
        { xPercent: 18, yPercent: 30, opacity: 0.15 },
        { xPercent: -18, yPercent: -30, opacity: 0.4, scrollTrigger: scrollConfig }
      );

      // Foreground treeline / rocky ridge (fastest parallax — climbing past it)
      gsap.fromTo(
        foreRidgeRef.current,
        { yPercent: 18 },
        { yPercent: -38, scrollTrigger: scrollConfig }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#04070e] via-[#08101d] to-[#06090f]"
    >
      {/* High-altitude aurora / alpenglow */}
      <div
        ref={skyGlowRef}
        className="absolute inset-x-0 -top-24 h-[70vh] opacity-55"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 15%, rgba(56, 189, 248, 0.2), rgba(16, 185, 129, 0.08) 45%, transparent 75%)',
        }}
      />

      {/* Starfield */}
      <svg
        ref={starsRef}
        viewBox="0 0 1440 700"
        className="absolute inset-x-0 top-0 h-[75vh] w-full opacity-40"
        preserveAspectRatio="xMidYMid slice"
      >
        {[
          [120, 80, 1.5], [240, 140, 1], [380, 60, 1.8], [510, 190, 1.1],
          [670, 95, 1.6], [790, 45, 1.2], [920, 160, 1.9], [1080, 75, 1.3],
          [1210, 130, 1.5], [1340, 65, 1.1], [170, 260, 1.2], [440, 290, 1.5],
          [610, 230, 1], [860, 270, 1.4], [1020, 220, 1.7], [1290, 250, 1.2],
          [310, 350, 1.1], [740, 330, 1.3], [1160, 340, 1.5], [90, 410, 1.2],
        ].map(([cx, cy, r], idx) => (
          <circle key={idx} cx={cx} cy={cy} r={r} fill="#e0f2fe" opacity={0.45 + (idx % 4) * 0.14} />
        ))}
      </svg>

      {/* Ascending Moon / Summit Beacon */}
      <div
        ref={moonRef}
        className="absolute top-[16%] right-[14%] h-24 w-24 rounded-full bg-gradient-to-br from-sky-100 via-sky-200/80 to-transparent opacity-60 blur-[1px] shadow-[0_0_80px_rgba(125,211,252,0.35)] sm:h-32 sm:w-32"
      />

      {/* Layer 1: Far Snow-Capped Alpine Peaks */}
      <svg
        ref={farPeaksRef}
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-[-6vh] h-[62vh] w-full"
      >
        <defs>
          <linearGradient id="farPeakGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e3a5f" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#0f172a" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#06090f" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          d="M0 520L0 330L140 230L270 305L430 140L580 265L740 85L910 245L1090 120L1250 250L1370 185L1440 230V520H0Z"
          fill="url(#farPeakGrad)"
        />
        {/* Subtle snow-crest highlights */}
        <path
          d="M430 140L475 182L445 190L405 168ZM740 85L795 142L755 150L705 125ZM1090 120L1140 168L1105 176L1065 148Z"
          fill="#bae6fd"
          opacity="0.24"
        />
      </svg>

      {/* Drifting Mist / Cloud Bank Left */}
      <div
        ref={cloudLeftRef}
        className="absolute bottom-[18vh] -left-24 h-44 w-[65vw] rounded-full bg-gradient-to-r from-sky-200/10 via-slate-300/10 to-transparent blur-3xl"
      />

      {/* Layer 2: Mid-Range Jagged Ridges */}
      <svg
        ref={midRidgesRef}
        viewBox="0 0 1440 460"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-[-10vh] h-[52vh] w-full"
      >
        <defs>
          <linearGradient id="midRidgeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f2537" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#05080f" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          d="M0 460L0 290L185 185L350 270L530 150L690 250L860 165L1030 275L1200 175L1350 240L1440 205V460H0Z"
          fill="url(#midRidgeGrad)"
        />
      </svg>

      {/* Drifting Mist / Cloud Bank Right */}
      <div
        ref={cloudRightRef}
        className="absolute bottom-[10vh] -right-24 h-48 w-[60vw] rounded-full bg-gradient-to-l from-cyan-200/10 via-slate-200/10 to-transparent blur-3xl"
      />

      {/* Layer 3: Foreground Dark Ridge & Treeline Silhouette */}
      <svg
        ref={foreRidgeRef}
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-[-14vh] h-[42vh] w-full"
      >
        <path
          d="M0 360L0 215L120 175L245 235L395 145L550 230L720 165L890 245L1060 155L1230 235L1360 190L1440 220V360H0Z"
          fill="#04070d"
        />
      </svg>
    </div>
  );
}
