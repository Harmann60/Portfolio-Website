import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { github, projects } from '../data/portfolio';
import RepoStats from './RepoStats';

function useGallery(track, gallery, filter) {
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
      if (dragged && e.detail) e.preventDefault();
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
  }, [gallery, track, filter]);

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

export default function ProjectsSection({ archive = false }) {
  const track = useRef(null);
  const [gallery, setGallery] = useState(!archive);
  const [filter, setFilter] = useState('All');
  const items = projects.filter(item => filter === 'All' || item.group === filter);
  const { edges, advance } = useGallery(track, gallery && !archive, filter);

  return (
    <section className={archive ? 'work wrap archive' : 'work wrap'} id="projects" aria-labelledby="work-title">
      {!archive && <div className="work-curve" aria-hidden="true" />}
      <div className="work-heading">
        {archive ? <h1 id="work-title">All work<sup>({String(items.length).padStart(2, '0')})</sup></h1>
          : <h2 id="work-title">Selected work<sup>({String(projects.length).padStart(2, '0')})</sup></h2>}
        <div className="modes" role="group" aria-label="Project layout">
          <button className="round" aria-label="Gallery view" aria-pressed={gallery} onClick={() => setGallery(true)}><LayoutGrid /></button>
          <button className="round" aria-label="List view" aria-pressed={!gallery} onClick={() => setGallery(false)}><List /></button>
        </div>
      </div>
      {archive && <div className="filters" role="group" aria-label="Filter projects">
        {['All', ...new Set(projects.map(item => item.group))].map(group =>
          <button key={group} aria-pressed={filter === group} onClick={() => setFilter(group)}>{group}</button>)}
      </div>}
      <ol className={gallery ? 'gallery' : 'index'} ref={track} key={gallery + filter}>
        {items.map((item, index) => (
          <li key={item.id}>
            <a className="project" draggable="false" href={'/work/' + item.slug + '/'}>
              <span className="number">{String(index + 1).padStart(2, '0')}</span>
              <span className="thumb" onPointerMove={gallery ? followPointer : undefined}>
                <img src={'/projects/' + item.id + '.webp'} draggable="false" loading="lazy" alt="" />
                {gallery && <span className="view" aria-hidden="true">View</span>}
              </span>
              <span className="project-name">{item.title}</span>
              <span className="category">
                {item.category}
                {item.githubStats && <RepoStats project={item} />}
              </span>
              <span className="round"><ArrowUpRight strokeWidth={1.5} /></span>
            </a>
          </li>
        ))}
      </ol>
      <div className="work-bottom">
        {!archive ? <a className="inline-link" href="/work/">All work <ArrowUpRight /></a>
         : <a className="inline-link" href={github + '?tab=repositories'}>All repositories <ArrowUpRight /></a>}
        {gallery && !archive && <div className="directions">
          <button className="round" aria-label="Previous project" disabled={edges.start} onClick={() => advance(-1)}><ArrowLeft /></button>
          <button className="round" aria-label="Next project" disabled={edges.end} onClick={() => advance(1)}><ArrowRight /></button>
        </div>}
      </div>
    </section>
  );
}
