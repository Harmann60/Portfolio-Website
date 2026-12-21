import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, MapPin, Menu } from 'lucide-react';
import gsap from 'gsap';
import { sections } from '../data/portfolio';
import Sound from './Sound';

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit',
});

function LocalTime() {
  const [time, setTime] = useState(() => clock.format(new Date()));
  useEffect(() => {
    const id = setInterval(() => setTime(clock.format(new Date())), 1000);
    return () => clearInterval(id);
  }, []);
  return <time>{time} IST</time>;
}

export default function HeroSection({ openMenu, paused }) {
  const hero = useRef(null);
  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.title span', { yPercent: 105, duration: 1.05, ease: 'power4.out', stagger: 0.09 });
      gsap.from('.role', { y: 8, opacity: 0, duration: 0.75, delay: 0.3 });
    }, hero);
    return () => motion.revert();
  }, []);

  return (
    <section className={paused ? 'hero paused' : 'hero'} id="hero" ref={hero} aria-labelledby="name">
      <img src="./himalayas.webp" fetchPriority="high" alt="" className="landscape" />
      <div className="snow" aria-hidden="true" />
      <header className="masthead">
        <a href="#hero" aria-label="Harman Jassal home"><img src="./peaks.svg" alt="" width="58" /></a>
        <nav aria-label="Main">
          {sections.slice(1).map(({ id, label }) => (
            <a key={id} href={'#' + id}>{label}{id === 'contact' && <ArrowUpRight size={16} />}</a>
          ))}
        </nav>
        <Sound />
        <button className="mobile-menu" aria-label="Open menu" onClick={openMenu}><Menu /></button>
      </header>
      <div className="hero-type">
        <p className="role label">Full-Stack Developer</p>
        <h1 className="title" id="name"><span>Harman</span>{' '}<span>Jassal</span></h1>
      </div>
      <div className="hero-base">
        <div className="location">
          <MapPin size={23} strokeWidth={1.6} />
          <div>Himachal Pradesh, India<LocalTime /></div>
        </div>
        <a href="#projects" className="explore">
          <span>Scroll to explore</span>
          <span className="round"><ArrowDown size={23} strokeWidth={1.5} /></span>
        </a>
      </div>
    </section>
  );
}
