import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

const mask = 'inset(0% 0% 0% 0% round var(--media-radius, 16px))';
const edges = {
  left: 'inset(0% 0% 0% 18% round var(--media-radius, 16px))',
  right: 'inset(0% 18% 0% 0% round var(--media-radius, 16px))',
  bottom: 'inset(9% 0% 17% 0% round var(--media-radius, 16px))',
};

export function pageTransition(page) {
  gsap.fromTo(page, { opacity: .86 }, { opacity: 1, duration: .3, clearProps: 'opacity', ease: 'power2.out' });
}

export function textReveal(lines, options = {}) {
  return gsap.from(lines, { yPercent: 105, duration: .7, stagger: .09, ease: 'power3.out', clearProps: 'transform', ...options });
}

export function cinematicReveal(plate) {
  const scrollTrigger = { trigger: plate, start: 'top 89%', once: true };
  const timeline = gsap.timeline({ scrollTrigger, defaults: { duration: .92, ease: 'power3.out' } });
  const image = plate.querySelector('[data-cinema-image]');
  timeline.fromTo(plate, { clipPath: edges[plate.dataset.innerReveal] ?? edges.bottom }, { clipPath: mask, clearProps: 'clipPath' });
  if (image) timeline.fromTo(image, { scale: 1.08 }, { scale: 1, clearProps: 'transform' }, 0);
  return timeline;
}

export function scrollParallax(target, trigger, distance = 2.5) {
  return gsap.fromTo(target, { yPercent: -distance }, {
    yPercent: distance, ease: 'none', scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: .8 },
  });
}

export function imageAssembly(group, { travel = 0 } = {}) {
  const reverse = getComputedStyle(group).direction === 'rtl' ? -1 : 1;
  const origins = [
    { x: -travel * reverse, y: travel * .2, edge: reverse === 1 ? edges.left : edges.right },
    { x: travel * .22 * reverse, y: travel, edge: edges.bottom },
    { x: travel * reverse, y: -travel * .18, edge: reverse === 1 ? edges.right : edges.left },
  ];
  const timeline = gsap.timeline({ scrollTrigger: { trigger: group, start: 'top 83%', once: true } });
  group.querySelectorAll('[data-assembly-item]').forEach((item, index) => {
    const { x, y, edge } = origins[index % origins.length];
    timeline.fromTo(item, { x, y, clipPath: edge }, {
      x: 0, y: 0, clipPath: mask, clearProps: 'transform,clipPath', duration: 1, ease: 'power3.out',
    }, index * .12);
    const image = item.querySelector('[data-cinema-image]');
    if (image) timeline.fromTo(image, { scale: 1.08 }, { scale: 1, clearProps: 'transform', duration: 1.1, ease: 'power3.out' }, index * .12);
  });
  return timeline;
}

export function organicMotion(target, trigger, { x = 5, y = 8, rotation = 1, phase = 0 } = {}) {
  const channels = [
    gsap.to(target, { x, duration: 2.7 + phase, repeat: -1, yoyo: true, ease: 'sine.inOut', paused: true }),
    gsap.to(target, { y: -y, duration: 3.3 - phase * .22, repeat: -1, yoyo: true, ease: 'sine.inOut', paused: true }),
    gsap.to(target, { rotation, duration: 2.15 + phase * .4, repeat: -1, yoyo: true, ease: 'sine.inOut', paused: true }),
  ];
  channels.forEach((tween, index) => tween.progress((phase + index * .15) % 1));
  return observeMotion(trigger, playing => channels.forEach(tween => tween.paused(!playing)));
}

export function observeMotion(target, update, shouldPlay = () => true, margin = '0px') {
  let inView = false;
  const sync = () => update(inView && !document.hidden && shouldPlay());
  const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); }, { rootMargin: margin });
  observer.observe(target);
  document.addEventListener('visibilitychange', sync);
  return () => {
    observer.disconnect();
    document.removeEventListener('visibilitychange', sync);
  };
}

export function pointerOffset(event, area) {
  const rect = area.getBoundingClientRect();
  if (!rect.width || !rect.height) return { x: 0, y: 0 };
  const clamp = gsap.utils.clamp(-1, 1);
  return { x: clamp((event.clientX - rect.left) / rect.width * 2 - 1), y: clamp((event.clientY - rect.top) / rect.height * 2 - 1) };
}

function pointerTransform(area, target, channels, { duration = .38, onMove, onLeave } = {}) {
  const setters = Object.entries(channels).map(([property, amount]) => [gsap.quickTo(target, property, { duration, ease: 'power3.out' }), amount]);
  function move(event) {
    if (event.pointerType === 'touch') return;
    const { x, y } = pointerOffset(event, area);
    setters.forEach(([set, amount]) => set(amount(x, y)));
    onMove?.();
  }
  function reset() {
    setters.forEach(([set]) => set(0));
    onLeave?.();
  }
  area.addEventListener('pointermove', move);
  area.addEventListener('pointerleave', reset);
  return () => {
    area.removeEventListener('pointermove', move);
    area.removeEventListener('pointerleave', reset);
  };
}

export function magneticButton(area, target, { x = 7, y = 4, ...options } = {}) {
  return pointerTransform(area, target, { x: offset => offset * x, y: (_, offset) => offset * y }, options);
}

export function perspectiveHover(area, target) {
  return pointerTransform(area, target, { rotationY: x => x * 1.65, rotationX: (_, y) => y * -1.35 }, { duration: .55 });
}

export function fullscreenMediaTransition(hero, frame, copy) {
  return gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom bottom', scrub: .55 },
  })
    .to(copy, { autoAlpha: 0, yPercent: -20, duration: .52 }, 0)
    .to(frame, { clipPath: 'inset(9% 6% 9% 6% round 16px)', scale: .98, duration: 1 }, 0)
    .to(frame.querySelector('.work-hero-shade'), { opacity: .25, duration: .72 }, .22);
}

export function infiniteMarquee(track, strip, view, shouldPlay) {
  const duration = () => Math.max(1, strip.getBoundingClientRect().width / 43);
  const tween = gsap.fromTo(track, { xPercent: 0 }, { xPercent: -50, duration: duration(), ease: 'none', repeat: -1, paused: true });
  tween.seek(2);
  let permitted = false;
  const sync = () => tween.paused(!permitted || !shouldPlay());
  const disconnect = observeMotion(view, playing => { permitted = playing; sync(); }, undefined, '100px 0px');
  const resize = new ResizeObserver(() => tween.duration(duration()).progress(tween.progress(), true));
  resize.observe(strip);
  return { sync, dispose: () => { disconnect(); resize.disconnect(); } };
}

export function watchScrollGeometry(page) {
  let frame;
  let disposed = false;
  const refresh = () => {
    if (disposed) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => ScrollTrigger.refresh(true));
  };
  const observer = new ResizeObserver(refresh);
  observer.observe(page);
  page.addEventListener('load', refresh, true);
  window.addEventListener('pageshow', refresh);
  document.fonts.ready.then(refresh);
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    page.removeEventListener('load', refresh, true);
    window.removeEventListener('pageshow', refresh);
  };
}
