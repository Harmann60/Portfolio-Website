import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, LayoutGrid, List, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { github, projects } from '../data/portfolio';

function useGallery(track, gallery) {
  const [edges, setEdges] = useState({ start: true, end: false });
  useLayoutEffect(() => {
    const rail = track.current;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(rail.children, {
        y: gallery ? 55 : 15, opacity: 0, stagger: .06, ease: 'power3.out',
        duration: .75, clearProps: 'opacity,transform',
        scrollTrigger: { trigger: rail, start: 'top 96%', once: true },
      });
    });
    ScrollTrigger.refresh();
    if (!gallery) return () => media.revert();

    function update() {
      const start = rail.scrollLeft <= 2;
      const end = rail.scrollWidth - rail.clientWidth - rail.scrollLeft <= 2;
      setEdges(prev => prev.start === start && prev.end === end ? prev : { start, end });
    }
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    rail.addEventListener('scroll', update);
    // Let touch devices use native swipe and scroll snapping.
    let origin;
    let dragged = false;
    function down(e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      origin = { x: e.clientX, left: rail.scrollLeft };
      dragged = false;
    }
    function move(e) {
      if (!origin || !e.buttons) return;
      const delta = origin.x - e.clientX;
      if (!dragged && Math.abs(delta) < 6) return;
      dragged = true;
      rail.setPointerCapture(e.pointerId);
      rail.classList.add('dragging');
      rail.scrollLeft = origin.left + delta;
    }
    function finish() {
      origin = null;
      rail.classList.remove('dragging');
    }
    function blockDragClick(e) {
      if (dragged && e.detail) e.stopPropagation();
      dragged = false;
    }
    rail.addEventListener('pointerdown', down);
    rail.addEventListener('pointermove', move);
    window.addEventListener('pointerup', finish);
    window.addEventListener('pointercancel', finish);
    rail.addEventListener('click', blockDragClick, true);
    return () => {
      media.revert();
      observer.disconnect();
      rail.removeEventListener('scroll', update);
      rail.removeEventListener('pointerdown', down);
      rail.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', finish);
      window.removeEventListener('pointercancel', finish);
      rail.removeEventListener('click', blockDragClick, true);
    };
  }, [gallery, track]);

  function advance(direction) {
    const rail = track.current;
    const [first, second] = rail.children;
    rail.scrollBy({ left: (second.offsetLeft - first.offsetLeft) * direction,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  return { edges, advance };
}

function followPointer(event) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const image = event.currentTarget;
  const rect = image.getBoundingClientRect();
  const badge = image.querySelector('.view');
  badge.style.left = (event.clientX - rect.left) + 'px';
  badge.style.top = (event.clientY - rect.top) + 'px';
}

export default function ProjectsSection() {
  const dialog = useRef(null);
  const track = useRef(null);
  const [gallery, setGallery] = useState(true);
  const [project, setProject] = useState(null);
  const { edges, advance } = useGallery(track, gallery);
  function show(item) {
    setProject(item);
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }

  return (
    <section className="work wrap" id="projects" aria-labelledby="work-title">
      <div className="work-curve" aria-hidden="true" />
      <div className="work-heading">
        <h2 id="work-title">Selected work<sup>({String(projects.length).padStart(2, '0')})</sup></h2>
        <div className="modes" role="group" aria-label="Project layout">
          <button className="round" aria-label="Gallery view" aria-pressed={gallery} onClick={() => setGallery(true)}><LayoutGrid /></button>
          <button className="round" aria-label="List view" aria-pressed={!gallery} onClick={() => setGallery(false)}><List /></button>
        </div>
      </div>
      <ol className={gallery ? 'gallery' : 'index'} ref={track} key={gallery}>
        {projects.map((item, index) => (
          <li key={item.id}>
            <button className="project" aria-haspopup="dialog" onClick={() => show(item)}>
              <span className="number">{String(index + 1).padStart(2, '0')}</span>
              <span className="thumb" onPointerMove={gallery ? followPointer : undefined}>
                <img src={'./projects/' + item.id + '.webp'} draggable="false" loading="lazy" alt="" />
                {gallery && <span className="view" aria-hidden="true">View</span>}
              </span>
              <span className="project-name">{item.title}</span>
              <span className="category">{item.category}</span>
              <span className="round"><ArrowUpRight strokeWidth={1.5} /></span>
            </button>
          </li>
        ))}
      </ol>
      <div className="work-bottom">
        <a className="inline-link" href={github + '?tab=repositories'}>All repositories <ArrowUpRight /></a>
        {gallery && <div className="directions">
          <button className="round" aria-label="Previous project" disabled={edges.start} onClick={() => advance(-1)}><ArrowLeft /></button>
          <button className="round" aria-label="Next project" disabled={edges.end} onClick={() => advance(1)}><ArrowRight /></button>
        </div>}
      </div>
      <dialog data-lenis-prevent ref={dialog} className="detail" aria-labelledby="project-title"
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="detail-body">
          <button className="round close" aria-label="Close project" onClick={() => dialog.current.close()}><X /></button>
          {project && <>
            <img src={'./projects/' + project.id + '.webp'} alt="" />
            <div className="detail-copy">
              <div className="label">{project.category}</div>
              <h3 id="project-title">{project.title}</h3>
              <p>{project.description}</p>
              <p>{project.detail}</p>
              <p className="tools">{project.tools}</p>
              <div className="actions">
                <a className="inline-link" href={github + '/' + project.repo}>GitHub <ArrowUpRight /></a>
                {project.demo && <a className="inline-link" href={project.demo}>Live site <ArrowUpRight /></a>}
              </div>
            </div>
          </>}
        </div>
      </dialog>
    </section>
  );
}
