import { useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import useMotion from './useMotion';
import WorkPage from './components/WorkPage';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import CommandPalette from './components/CommandPalette';

export default function App({ work, project }) {
  useMotion();
  const menu = useRef(null);
  const [away, setAway] = useState(false);
  const [paused, setPaused] = useState(false);
  const openMenu = () => menu.current.showModal();

  // The browser can resolve the fragment before React has mounted the homepage.
  useEffect(() => {
    const id = location.hash.slice(1);
    if (!id) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setAway(!entry.isIntersecting));
    observer.observe(document.querySelector('.masthead'));
    function shortcut(event) {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k') return;
      event.preventDefault();
      if (menu.current.open) menu.current.close();
      else if (!document.querySelector('dialog[open]')) {
        openMenu();
        menu.current.querySelector('input').focus();
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => {
      observer.disconnect();
      window.removeEventListener('keydown', shortcut);
    };
  }, []);

  return (
    <>
      <a className="skip" href={work ? "#content" : "#projects"}>Skip to content</a>
      <div className="reading-progress" aria-hidden="true" />
      {work ? <WorkPage project={project} openMenu={openMenu} /> : <main>
        <HeroSection openMenu={openMenu} paused={paused} />
        <ProjectsSection />
        <section className="about wrap" id="about" aria-labelledby="about-title">
          <h2 className="label" id="about-title">About me</h2>
          <div>
            <p className="intro">I grew up in Himachal Pradesh. Now I study computer science at Symbiosis Institute of Technology in Pune.</p>
            <div className="bio">
              <p>I like working on problems close to home. With ReLink, that meant asking how a road crew could get a village connected to a hospital sooner. With SIT Student Kit, it meant helping first-years find their way around my campus.</p>
              <p>I build interfaces in React and write APIs in Python and Node.js. When I’m away from web projects, I’m usually solving a problem in C++ or watching Tottenham play. The logo is a nod to Son Heung-min’s camera celebration.</p>
            </div>
          </div>
        </section>
      </main>}
      <ContactSection />
      {away && <button className="floating round" onClick={openMenu} aria-label="Open menu"><Menu /></button>}
      <CommandPalette menu={menu} paused={paused} onPause={work ? undefined : () => setPaused(!paused)} />
    </>
  );
}
