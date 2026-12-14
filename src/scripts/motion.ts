import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initMotion() {
  if (reduce) return;

  const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -72 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  // Pause smooth scroll while a modal dialog is open.
  new MutationObserver(() => (document.querySelector('dialog[open]') ? lenis.stop() : lenis.start()))
    .observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });

  // Reveal on scroll. Anything already above the fold (e.g. after an anchor jump) shows at once,
  // so content can never be left invisible.
  const items = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  const sweep = () => {
    for (const el of items) if (!el.classList.contains('in') && el.getBoundingClientRect().top < innerHeight * 0.92) el.classList.add('in');
  };
  document.documentElement.classList.add('motion');
  sweep();
  addEventListener('scroll', sweep, { passive: true });
  addEventListener('hashchange', sweep);

  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const end = +el.dataset.count!;
    const o = { v: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: () => gsap.to(o, { v: end, duration: 1.6, ease: 'power3.out', onUpdate: () => (el.textContent = String(Math.round(o.v))) }),
    });
  });
}
