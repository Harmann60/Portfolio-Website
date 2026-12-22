import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, SplitText);

function scrollEngine() {
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: { duration: 1.1 } });
  const tick = time => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  lenis.on('scroll', ScrollTrigger.update);

  // Keep the document still while a native dialog scrolls, including mid-glide.
  const lock = new MutationObserver(() => {
    if (document.querySelector('dialog[open]')) lenis.stop();
    else lenis.start();
  });
  document.querySelectorAll('dialog').forEach(dialog => {
    lock.observe(dialog, { attributeFilter: ['open'] });
  });
  return () => {
    lock.disconnect();
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}

function heroMotion() {
  const name = SplitText.create('.title > span', { type: 'chars', aria: 'none' });
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from(name.chars, { yPercent: 112, rotation: 6, duration: 1.1, stagger: .035 }, 0)
    .from('.role', { y: 14, opacity: 0, duration: .8 }, .2)
    .from('.hero-base', { y: 16, opacity: 0, duration: .9, clearProps: 'transform,opacity' }, .45);

  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  })
    .to('.first', { xPercent: -60, duration: .55 }, 0)
    .to('.last', { xPercent: 60, duration: .55 }, 0)
    .to('.hero-type', { opacity: 0, duration: .34 }, 0)
    .to('.landscape', { scale: 1.32, yPercent: 5, transformOrigin: '50% 82%', duration: 1 }, 0)
    .to('.snow', { yPercent: 24, duration: 1 }, 0)
    .to('.hero-base > *', { yPercent: -36, duration: .4 }, 0)
    .to('.work-curve', { scaleY: 1, duration: .4 }, 0)
    .to('.work-curve', { scaleY: 0, duration: .6 }, .4);
}

function editorialMotion() {
  gsap.from('.work-heading h2', {
    yPercent: 50, opacity: 0, ease: 'power2.out',
    scrollTrigger: { trigger: '.work-heading', start: 'top 98%', end: 'top 68%', scrub: true },
  });
  const intro = SplitText.create('.intro', { type: 'words' });
  gsap.from(intro.words, {
    color: '#7c8ea1', stagger: .1, ease: 'none',
    scrollTrigger: { trigger: '.intro', start: 'top 88%', end: 'bottom 54%', scrub: true },
  });
  gsap.from('.bio p', {
    y: 30, stagger: .12, opacity: 0, duration: .9, ease: 'power3.out',
    scrollTrigger: { trigger: '.bio', start: 'top 96%', once: true },
  });
  gsap.from('footer h2', {
    yPercent: 58, opacity: 0, ease: 'power2.out',
    scrollTrigger: { trigger: 'footer', start: 'top 95%', end: 'clamp(top 46%)', scrub: true },
  });
}

function workMotion() {
  gsap.from('.work-page h1', { y: 48, opacity: 0, duration: .78, ease: 'power4.out' });
  if (!document.querySelector('.demo')) return;
  gsap.from('.demo', { y: 42, opacity: 0, duration: .85, delay: .12, ease: 'power3.out', clearProps: 'transform,opacity' });
  gsap.fromTo('.device', { scale: .94 }, {
    scale: 1, ease: 'none',
    scrollTrigger: { trigger: '.demo', start: 'top 70%', end: 'top 12%', scrub: true },
  });
  gsap.utils.toArray('.story section').forEach(section => {
    gsap.from(section, { y: 26, opacity: 0, duration: .75, ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 96%', once: true } });
  });
  gsap.from('.next-project img', {
    scale: 1.25, ease: 'none',
    scrollTrigger: { trigger: '.next-project', start: 'top bottom', end: 'clamp(bottom 65%)', scrub: true },
  });
}

export default function useMotion() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const destroy = scrollEngine();
      if (document.querySelector('.hero')) {
        heroMotion();
        editorialMotion();
      } else {
        workMotion();
      }
      gsap.to('.reading-progress', {
        scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true },
      });
      return destroy;
    });
    return () => media.revert();
  }, []);
}
