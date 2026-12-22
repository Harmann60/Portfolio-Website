import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, MapPin, Menu } from 'lucide-react';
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
  return (
    <section className={paused ? 'hero paused' : 'hero'} id="hero" aria-labelledby="name">
      <img src="/himalayas.webp" fetchPriority="high" alt="" className="landscape" />
      <div className="snow" aria-hidden="true" />
      <header className="masthead">
        <a href="#hero" aria-label="Harman Jassal home"><img src="/son.svg" alt="Son Heung-min’s camera celebration" width="58" /></a>
        <nav aria-label="Main">
          {sections.slice(1).map(({ id, label, href }) => (
            <a key={id} href={href}>{label}{id === 'contact' && <ArrowUpRight size={16} />}</a>
          ))}
        </nav>
        <Sound />
        <button className="mobile-menu" aria-label="Open menu" onClick={openMenu}><Menu /></button>
      </header>
      <div className="hero-type">
        <p className="role label">Full-Stack Developer</p>
        <h1 className="title" id="name"><span className="first">Harman</span>{' '}<span className="last">Jassal</span></h1>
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
