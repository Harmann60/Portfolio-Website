import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ExternalLink, Maximize, Menu, Monitor, Pause, Play, Smartphone, X } from 'lucide-react';
import { github, projects, sections } from '../data/portfolio';
import ProjectsSection from './ProjectsSection';
import RepoStats from './RepoStats';
import '../work.css';

function ScreenRecording({ project }) {
  const screen = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [override, setOverride] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const video = screen.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    function sync() {
      if (!visible || document.hidden || !(override ?? !reduced.matches)) video.pause();
      else video.play().catch(() => { /* Playback can still start from the button. */ });
    }
    // Keep the opening frame on screen until the visitor can see the walkthrough.
    const threshold = override ? 0 : Math.min(.65, .7 * window.innerHeight / video.clientHeight);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= threshold;
      sync();
    }, { threshold });
    observer.observe(video);
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reduced.removeEventListener('change', sync);
    };
  }, [override]);

  function toggle() {
    const video = screen.current;
    setOverride(video.paused);
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  function expand() {
    const video = screen.current;
    if (video.requestFullscreen) video.requestFullscreen().catch(() => window.open(video.src, '_blank', 'noopener'));
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    else window.open(video.src, '_blank', 'noopener');
  }

  return (
    <figure className="demo" style={{ '--tint': project.color }}>
      <div className="stage">
        <div className="device">
          <div className="bezel">
            <video ref={screen} aria-label={project.caption} src={'/demos/' + project.id + '.mp4#t=0.01'}
              poster={'/projects/' + project.id + '.webp'} preload="auto" muted loop playsInline onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)} onError={() => setError(true)} />
            {error && <a className="video-error" href={project.demo}>Preview unavailable. Open live site ↗</a>}
          </div>
          <div className="base" />
        </div>
      </div>
      <figcaption>
        <span>{project.caption}</span>
        {!error && <div className="transport">
          <button aria-label={playing ? 'Pause walkthrough' : 'Play walkthrough'} onClick={toggle}>
            {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
          </button>
          <button aria-label="Fullscreen walkthrough" onClick={expand}><Maximize size={18} /></button>
        </div>}
      </figcaption>
    </figure>
  );
}

function LiveDemo({ project }) {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState(false);
  const [loading, setLoading] = useState(true);

  return <>
    <button className="launch" onClick={() => { setOpen(true); dialog.current.showModal(); }}>
      Try live demo <ArrowUpRight size={21} />
    </button>
    <dialog ref={dialog} className="live-demo" aria-label={project.title + ' live demo'} data-lenis-prevent
      onClose={() => { setOpen(false); setPhone(false); setLoading(true); }}>
      <div className="demo-bar">
        <strong>{project.title}</strong>
        <div className="devices">
          <button aria-label="Desktop preview" aria-pressed={!phone} onClick={() => setPhone(false)}><Monitor /></button>
          <button aria-label="Phone preview" aria-pressed={phone} onClick={() => setPhone(true)}><Smartphone /></button>
        </div>
        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-link">Open site <ExternalLink /></a>
        <button aria-label="Close live demo" onClick={() => dialog.current.close()}><X /></button>
      </div>
      {open && loading && <div className="waiting" role="status">Opening {project.title}…</div>}
      {open && <iframe onLoad={() => setLoading(false)} title={project.title + ' interactive website'} className={phone ? 'phone' : ''}
        src={project.demo} referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads" />}
    </dialog>
  </>;
}

function CaseStudy({ project }) {
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  return (
    <article className="case">
      <div className="case-head">
        <div className="trail">
          <a className="inline-link" href="/work/"><ArrowLeft /> All work</a>
          <span>{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
        </div>
        <h1>{project.title}</h1>
        <div className="case-intro">
          <div>
            <p>{project.summary}</p>
            {project.githubStats && <RepoStats project={project} />}
          </div>
          <div className="case-links">
            <a className="inline-link" href={github + '/' + project.repo} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight /></a>
            <LiveDemo project={project} />
          </div>
        </div>
      </div>
      <ScreenRecording project={project} />
      <div className="story">
        <aside>
          <div className="label">Project details</div>
          <h2>{project.category}</h2>
          <p>{project.tools}</p>
          <a href={project.demo} className="inline-link" target="_blank" rel="noopener noreferrer">Visit live site <ArrowUpRight /></a>
        </aside>
        <div>
          <section><h2>The problem</h2><p>{project.problem}</p></section>
          <section><h2>The approach</h2><p>{project.solution}</p><p>{project.insight}</p></section>
          <section><h2>Try it yourself</h2><p>{project.tryIt}</p>
            <a href={project.demo} className="inline-link" target="_blank" rel="noopener noreferrer">Open {project.title} <ArrowUpRight /></a>
          </section>
        </div>
      </div>
      <a className="next-project" href={'/work/' + next.slug + '/'}>
        <div><span className="label">Next project</span><h2>{next.title} <ArrowUpRight strokeWidth={1.4} /></h2></div>
        <span className="next-image"><img src={'/projects/' + next.id + '.webp'} alt="" loading="lazy" /></span>
      </a>
    </article>
  );
}

export default function WorkPage({ project, openMenu }) {
  return <div className="work-page">
    <header className="masthead">
      <a className="wordmark" href="/"><img width="52" src="/son.svg" alt="" />Harman Jassal</a>
      <nav aria-label="Main">
        {sections.slice(1).map(({ id, label, href }) => (
          <a key={id} href={href} aria-current={id === 'projects' ? 'true' : undefined}>{label}{id === 'contact' && <ArrowUpRight size={16} />}</a>
        ))}
      </nav>
      <button className="work-menu" aria-label="Open menu" onClick={openMenu}><Menu /></button>
    </header>
    <main id="content">{project ? <CaseStudy project={project} /> : <ProjectsSection archive />}</main>
  </div>;
}
